import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { doctorCiFailed } from "../src/cli/shared.js";
import { runCompile } from "../src/compile.js";
import { runDoctor } from "../src/doctor.js";
import { runHook } from "../src/hook/index.js";
import { runTraceReport } from "../src/hook/report.js";
import { resolveImplTaskId } from "../src/impl.js";
import { runInit } from "../src/init.js";
import { approveTaskValidationCommands } from "../src/judge-enforcement.js";
import { findTaskDirectory, removeTask, runTask, showTask } from "../src/task.js";
import { tmp, useTempDir } from "./helpers/wep.js";

useTempDir();

const LOGIN = "TASK-001-fix-login-regression";
const EXPORT = "TASK-001-fix-export-regression";

/**
 * Two capsules that share a number, as after merging two branches that each allocated
 * TASK-001 from the same base. The directories differ only by slug, so Git never conflicts.
 */
async function sharedNumberFixture(target: "codex" | "claude" = "codex"): Promise<void> {
  await runInit({ cwd: tmp, target, nonInteractive: true });
  const login = await runTask("Fix login regression", { cwd: tmp, nonInteractive: true });
  const exporter = await runTask("Fix export regression", { cwd: tmp, nonInteractive: true });
  expect(login.taskDir).toBe(`.wep/tasks/${LOGIN}`);
  await rename(path.join(tmp, exporter.taskDir), path.join(tmp, ".wep/tasks", EXPORT));
  const taskFile = path.join(tmp, ".wep/tasks", EXPORT, "task.md");
  await writeFile(taskFile, (await readFile(taskFile, "utf8")).replace("TASK-002", "TASK-001"), "utf8");
}

function expectAmbiguityError(error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  expect(message).toContain("TASK-001");
  expect(message).toContain(LOGIN);
  expect(message).toContain(EXPORT);
  expect(message).toMatch(/renumber/i);
}

async function rejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }
  throw new Error("Expected the call to reject.");
}

describe("task IDs shared by two capsules", () => {
  it("AC-1: refuses an ambiguous short ID instead of returning the first capsule", async () => {
    await sharedNumberFixture();

    expectAmbiguityError(await rejection(findTaskDirectory(tmp, "TASK-001")));
    expectAmbiguityError(await rejection(showTask(tmp, "TASK-001")));
    expectAmbiguityError(await rejection(removeTask(tmp, "TASK-001", { cwd: tmp, dryRun: true })));
    expectAmbiguityError(await rejection(runCompile("TASK-001", { cwd: tmp, target: "codex", dryRun: true })));
  });

  it("AC-2: still resolves an exact capsule directory name", async () => {
    await sharedNumberFixture();

    expect(await findTaskDirectory(tmp, LOGIN)).toBe(`.wep/tasks/${LOGIN}`);
    expect((await showTask(tmp, EXPORT)).files["task.md"]).toContain("Fix export regression");
    await expect(runCompile(LOGIN, { cwd: tmp, target: "codex", dryRun: true })).resolves.toBeDefined();
  });

  it("AC-3: impl refuses the short ID and the full name when the number is shared", async () => {
    await sharedNumberFixture();

    expectAmbiguityError(await rejection(resolveImplTaskId(tmp, "TASK-001")));
    expectAmbiguityError(await rejection(resolveImplTaskId(tmp, LOGIN)));
  });

  it("AC-4: the judge's capsule resolution reports the same ambiguity error", async () => {
    await sharedNumberFixture();

    expectAmbiguityError(
      await rejection(approveTaskValidationCommands(tmp, "TASK-001", { approve: async () => true })),
    );
  });

  it("AC-5: the trace report does not throw and leaves capsule completeness unset", async () => {
    await sharedNumberFixture("claude");
    const { runTraceEnable } = await import("../src/hook/install.js");
    await runTraceEnable({ cwd: tmp, nonInteractive: true });
    const payload = (extra: Record<string, unknown> = {}) =>
      JSON.stringify({ session_id: "s-1", cwd: "/anywhere", ...extra });
    await runHook("SessionStart", payload(), tmp);
    await runHook(
      "PreToolUse",
      payload({ tool_name: "Read", tool_input: { file_path: `.wep/tasks/${LOGIN}/task.md` } }),
      tmp,
    );
    const edit = { tool_name: "Edit", tool_use_id: "edit", tool_input: { file_path: "src/a.ts" } };
    await runHook("PreToolUse", payload(edit), tmp);
    await runHook("PostToolUse", payload({ ...edit, tool_result: { exit_code: 0 } }), tmp);
    await runHook("SessionEnd", payload(), tmp);

    const report = await runTraceReport({ cwd: tmp, nonInteractive: true });

    expect(report.sessions[0]?.capsuleId).toBe("TASK-001");
    expect(report.sessions[0]?.capsuleComplete).toBeUndefined();
  });

  it("AC-6: doctor reports a shared number as one error and fails --ci", async () => {
    await sharedNumberFixture();

    const result = await runDoctor({ cwd: tmp, nonInteractive: true });

    const findings = result.suggestions.filter((s) => s.text.includes(LOGIN) && s.text.includes(EXPORT));
    expect(findings).toHaveLength(1);
    expect(findings[0]?.severity).toBe("error");
    expect(findings[0]?.text).toContain("TASK-001");
    expect(findings[0]?.text).toMatch(/renumber/i);
    expect(findings[0]?.text).toContain(".wep/local/approved-commands/TASK-001.json");
    expect(doctorCiFailed(result)).toBe(true);
  });

  it("AC-6: doctor reports no shared-number error when every number is unique", async () => {
    await runInit({ cwd: tmp, target: "codex", nonInteractive: true });
    await runTask("Fix login regression", { cwd: tmp, nonInteractive: true });
    await runTask("Fix export regression", { cwd: tmp, nonInteractive: true });

    const result = await runDoctor({ cwd: tmp, nonInteractive: true });

    expect(result.suggestions.some((s) => /renumber/i.test(s.text))).toBe(false);
  });
});
