import path from "node:path";
import { readTextIfExists } from "./fs-utils.js";
import { CLI_VERSION } from "./version.js";

/**
 * Commands that write generated harness files or wire hooks to the running build. An older CLI
 * would replace newer files with older ones, so it refuses them. `doctor` is listed for `--fix`.
 */
export const HARNESS_WRITE_COMMANDS: readonly string[] = [
  "init",
  "enable",
  "upgrade",
  "doctor",
  "templates apply",
  "templates update",
  "judge enable",
  "impl enable",
  "comprehension enable",
  "trace enable",
];

/** Host hooks run these on every tool call; extra output there would reach the agent. */
const silentCommands: readonly string[] = ["hook", "guard"];

const versionPattern = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z.-]+)?$/;

interface ParsedVersion {
  core: number[];
  prerelease: string[];
}

function parseVersion(value: unknown): ParsedVersion | undefined {
  const match = typeof value === "string" ? versionPattern.exec(value.trim()) : null;
  if (!match) return undefined;
  return { core: match.slice(1, 4).map(Number), prerelease: match[4]?.split(".") ?? [] };
}

function comparePrerelease(a: string[], b: string[]): number {
  // A release ranks above any of its prereleases.
  if (a.length === 0 || b.length === 0) return b.length - a.length;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) continue;
    const [aNumeric, bNumeric] = [/^\d+$/.test(a[i]), /^\d+$/.test(b[i])];
    if (aNumeric && bNumeric) return Number(a[i]) - Number(b[i]);
    if (aNumeric !== bNumeric) return aNumeric ? -1 : 1;
    return a[i] < b[i] ? -1 : 1;
  }
  return a.length - b.length;
}

/** Compare by SemVer precedence. Returns `undefined` when either value is not a version. */
export function compareVersions(a: unknown, b: unknown): number | undefined {
  const [left, right] = [parseVersion(a), parseVersion(b)];
  if (!left || !right) return undefined;
  for (let i = 0; i < 3; i++) {
    if (left.core[i] !== right.core[i]) return left.core[i] - right.core[i];
  }
  return comparePrerelease(left.prerelease, right.prerelease);
}

/** Explain that the running CLI is older than the harness, or `undefined` when it is not. */
export function olderCliNotice(installedVersion: unknown): string | undefined {
  const order = compareVersions(CLI_VERSION, installedVersion);
  if (order === undefined || order >= 0) return undefined;
  const installed = String(installedVersion).trim().replace(/^v/, "");
  return `This CLI (v${CLI_VERSION}) is older than the installed harness (v${installed}). Update it with \`npm install -g wepwawet@latest\`, or use the wep build this project pins.`;
}

/** Read `installedVersion` without validating the config; reporting a broken one is the command's job. */
async function readInstalledVersion(cwd: string): Promise<unknown> {
  try {
    const config = JSON.parse((await readTextIfExists(path.join(cwd, ".wep/config.json"))) ?? "null");
    return config?.installedVersion;
  } catch {
    return undefined;
  }
}

/**
 * Run before every command. An older CLI gets a notice on stderr, so stdout stays parseable,
 * and an error when the command would write harness files.
 */
export async function checkCliVersion(
  cwd: string,
  commandName: string,
  options: { dryRun?: unknown; fix?: unknown },
): Promise<void> {
  if (silentCommands.includes(commandName)) return;
  const notice = olderCliNotice(await readInstalledVersion(cwd));
  if (!notice) return;
  const writesHarness =
    HARNESS_WRITE_COMMANDS.includes(commandName) &&
    !options.dryRun &&
    (commandName !== "doctor" || Boolean(options.fix));
  if (writesHarness) {
    const shown = commandName === "doctor" ? "doctor --fix" : commandName;
    throw new Error(`\`wep ${shown}\` refused, no files were changed. ${notice}`);
  }
  console.error(`wep: ${notice}`);
}
