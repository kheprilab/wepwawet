import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildProgram, main } from "../src/cli.js";
import { runDoctor } from "../src/doctor.js";
import { runInit } from "../src/init.js";
import { HARNESS_WRITE_COMMANDS, compareVersions } from "../src/version-check.js";
import { CLI_VERSION } from "../src/version.js";

// The hook commands read stdin, which the test runner owns.
vi.mock("../src/cli/shared.js", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../src/cli/shared.js")>()),
  readStdin: async () => "",
}));

const NEWER = "999.0.0";
const NOTICE = "older than the installed harness";

let tmp: string;
let previousCwd: string;
let previousExitCode: typeof process.exitCode;

beforeEach(async () => {
  tmp = await mkdtemp(path.join(os.tmpdir(), "wep-version-test-"));
  previousCwd = process.cwd();
  previousExitCode = process.exitCode;
  process.chdir(tmp);
});

afterEach(async () => {
  process.chdir(previousCwd);
  process.exitCode = previousExitCode;
  vi.restoreAllMocks();
  await rm(tmp, { recursive: true, force: true });
});

async function install(installedVersion?: unknown): Promise<void> {
  await runInit({ cwd: tmp, target: "claude", nonInteractive: true });
  const file = path.join(tmp, ".wep/config.json");
  const config = JSON.parse(await readFile(file, "utf8"));
  config.installedVersion = installedVersion;
  await writeFile(file, `${JSON.stringify(config, null, 2)}\n`, "utf8");
}

/** Run the CLI and keep both streams, in the order they were written. */
async function run(...args: string[]) {
  const events: Array<{ stream: "out" | "err"; text: string }> = [];
  vi.spyOn(console, "log").mockImplementation((text: unknown = "") => {
    events.push({ stream: "out", text: String(text) });
  });
  const toStderr = (text: unknown = "") => {
    events.push({ stream: "err", text: String(text) });
  };
  vi.spyOn(console, "error").mockImplementation(toStderr);
  vi.spyOn(console, "warn").mockImplementation(toStderr);
  let error: Error | undefined;
  try {
    await main(["node", "wep", ...args]);
  } catch (caught) {
    error = caught as Error;
  } finally {
    vi.restoreAllMocks();
  }
  const read = (stream: string) =>
    events
      .filter((event) => event.stream === stream)
      .map((event) => event.text)
      .join("\n");
  return { events, out: read("out"), err: read("err"), error };
}

async function fileContents(): Promise<Record<string, string>> {
  const entries = await readdir(tmp, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
  return Object.fromEntries(await Promise.all(files.sort().map(async (file) => [file, await readFile(file, "utf8")])));
}

describe("compareVersions", () => {
  it("orders versions by SemVer precedence", () => {
    const ascending = [
      "0.9.0",
      "0.10.0",
      "1.0.0-alpha",
      "1.0.0-alpha.1",
      "1.0.0-alpha.beta",
      "1.0.0-beta.2",
      "1.0.0-beta.11",
      "1.0.0-rc.1",
      "1.0.0",
      "1.0.1",
    ];
    for (let i = 1; i < ascending.length; i++) {
      expect(compareVersions(ascending[i - 1], ascending[i])).toBeLessThan(0);
      expect(compareVersions(ascending[i], ascending[i - 1])).toBeGreaterThan(0);
    }
  });

  it("treats build metadata as equal and refuses to guess about anything else", () => {
    expect(compareVersions("1.2.3+a", "1.2.3+b")).toBe(0);
    for (const value of ["", "latest", "1.2", undefined, 3]) {
      expect(compareVersions("1.2.3", value)).toBeUndefined();
    }
  });
});

describe("older CLI notice", () => {
  it.each([["status"], ["task", "list"], ["judge", "status"], ["config", "show"], ["doctor"]])(
    "comes before the output of: %s %s",
    async (...args) => {
      await install(NEWER);
      const { events, error } = await run(...args.filter(Boolean));

      expect(error).toBeUndefined();
      expect(events[0].stream).toBe("err");
      expect(events[0].text).toContain(NOTICE);
      expect(events[0].text).toContain(`v${CLI_VERSION}`);
      expect(events[0].text).toContain(`v${NEWER}`);
      expect(events[0].text).toContain("npm install -g wepwawet@latest");
      expect(events[0].text).toContain("pins");
    },
  );

  it("comes before an unrelated failure", async () => {
    await install(NEWER);
    const { events, error } = await run("judge", "snapshot", "TASK-404");
    expect(events[0].text).toContain(NOTICE);
    expect(error).toBeDefined();
  });

  it("keeps --json output parseable", async () => {
    await install(NEWER);
    const { out, err } = await run("status", "--json");
    expect(err).toContain(NOTICE);
    expect(() => JSON.parse(out)).not.toThrow();
  });

  it.each([[CLI_VERSION], ["0.0.1"], ["not-a-version"], [undefined], [7]])(
    "stays silent when installedVersion is %s",
    async (version) => {
      await install(version);
      expect((await run("status")).err).not.toContain(NOTICE);
    },
  );

  it("stays silent without a usable config", async () => {
    expect((await run("status")).err).not.toContain(NOTICE);
    await mkdir(path.join(tmp, ".wep"), { recursive: true });
    for (const content of ["{ broken", "null"]) {
      await writeFile(path.join(tmp, ".wep/config.json"), content, "utf8");
      const { err, error } = await run("status");
      expect(err).not.toContain(NOTICE);
      expect(error?.message ?? "").not.toContain(NOTICE);
    }
  });

  it.each([["hook", "SessionStart"], ["guard"]])("stays silent for the internal command: %s", async (...args) => {
    await install(NEWER);
    const { events, error } = await run(...args.filter(Boolean));
    expect(error).toBeUndefined();
    expect(events).toEqual([]);
  });
});

describe("older CLI writes", () => {
  const writes: string[][] = [
    ["init", "--target", "codex"],
    ["init", "--target", "claude", "--force"],
    ["enable", "judge"],
    ["upgrade"],
    ["doctor", "--fix"],
    ["templates", "apply", "company-base"],
    ["templates", "update", "company-base"],
    ["judge", "enable"],
    ["impl", "enable"],
    ["comprehension", "enable"],
    ["trace", "enable"],
  ];

  it.each(writes.map((args) => [args.join(" "), args] as const))("refuses `wep %s`", async (_name, args) => {
    await install(NEWER);
    const before = await fileContents();
    const { error, out } = await run(...args);

    expect(error?.message).toContain(NOTICE);
    expect(error?.message).toContain("npm install -g wepwawet@latest");
    expect(out).toBe("");
    expect(await fileContents()).toEqual(before);
  });

  it("only prints the notice with --dry-run", async () => {
    await install(NEWER);
    const before = await fileContents();
    for (const args of writes.filter((entry) => entry[0] !== "templates")) {
      const { err, error } = await run(...args, "--dry-run");
      expect(err).toContain(NOTICE);
      expect(error?.message ?? "").not.toContain("refused");
      expect(error?.message ?? "").not.toContain("wep upgrade");
    }
    expect(await fileContents()).toEqual(before);
  });

  it("covers only commands that exist", () => {
    for (const name of HARNESS_WRITE_COMMANDS) {
      let command: ReturnType<typeof buildProgram> | undefined = buildProgram();
      for (const part of name.split(" ")) command = command?.commands.find((entry) => entry.name() === part);
      expect(command, name).toBeDefined();
    }
  });

  it("still upgrades an older harness", async () => {
    await install("0.0.1");
    const { error } = await run("upgrade");
    expect(error).toBeUndefined();
    const config = JSON.parse(await readFile(path.join(tmp, ".wep/config.json"), "utf8"));
    expect(config.installedVersion).toBe(CLI_VERSION);
  });
});

describe("doctor version advice", () => {
  const advice = async () =>
    (await runDoctor({ cwd: tmp, nonInteractive: true })).suggestions
      .map((suggestion) => suggestion.text)
      .filter((text) => text.includes(`v${CLI_VERSION}`))
      .join("\n");

  it("points at the CLI when the CLI is older", async () => {
    await install(NEWER);
    expect(await advice()).toContain("npm install -g wepwawet@latest");
    expect(await advice()).not.toContain("wep upgrade");
  });

  it("points at the harness when the harness is older", async () => {
    await install("0.0.1");
    expect(await advice()).toContain("wep upgrade");
  });
});
