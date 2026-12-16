import { readdir } from "node:fs/promises";

/**
 * Thrown when a short task ID names more than one capsule directory.
 *
 * Two branches cut from the same base both allocate the next number, so after the merge
 * `TASK-005-login` and `TASK-005-export` sit side by side with no Git conflict. Every piece
 * of local state is keyed by the short ID, so picking one of them would hand one capsule's
 * approvals, logs and records to the other. Callers that otherwise treat a read failure as
 * "absent" rethrow this error, so the ambiguity is never reported as a missing capsule.
 */
export class AmbiguousTaskIdError extends Error {
  constructor(
    readonly taskId: string,
    readonly directories: readonly string[],
  ) {
    super(
      `${taskId} matches ${directories.length} task capsules: ${directories.join(", ")}. ` +
        `Two branches allocated the same task number. ${renumberInstructions(taskId)}`,
    );
    this.name = "AmbiguousTaskIdError";
  }
}

/** How to resolve a shared number by hand; shared by the resolver error and the Doctor finding. */
export function renumberInstructions(taskId: string): string {
  return `Renumber one capsule: rename its directory to an unused number, update the ID in its task.md heading, and move its local state (.wep/local/approved-commands/${taskId}.json, .wep/local/impl/${taskId}/, .wep/local/comprehension/${taskId}/) only if that state belongs to the renamed capsule. Run \`wep doctor\` to list every shared number.`;
}

/** The short `TASK-NNN` ID a capsule directory name starts with, or undefined. */
export function shortTaskIdOf(directory: string): string | undefined {
  return /^(TASK-\d+)(?:-|$)/.exec(directory)?.[1];
}

async function capsuleDirectories(tasksRoot: string): Promise<string[]> {
  const entries = await readdir(tasksRoot, { withFileTypes: true }).catch(() => []);
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

/**
 * Resolve a task argument to one capsule directory name under `tasksRoot`.
 *
 * An exact directory name that is not a bare short ID names that capsule. Otherwise the argument
 * matches the directory equal to it or starting with it plus `-`; more than one match throws
 * {@link AmbiguousTaskIdError}, and none returns undefined.
 */
export async function resolveCapsuleDirectory(tasksRoot: string, taskId: string): Promise<string | undefined> {
  const directories = await capsuleDirectories(tasksRoot);
  if (!/^TASK-\d+$/.test(taskId) && directories.includes(taskId)) return taskId;
  const matches = directories.filter((dir) => dir === taskId || dir.startsWith(`${taskId}-`));
  if (matches.length > 1) throw new AmbiguousTaskIdError(taskId, matches);
  return matches[0];
}

/** Every short task ID that two or more capsule directories share, with those directories. */
export async function findSharedTaskIds(tasksRoot: string): Promise<Array<{ taskId: string; directories: string[] }>> {
  const byId = new Map<string, string[]>();
  for (const dir of await capsuleDirectories(tasksRoot)) {
    const taskId = shortTaskIdOf(dir);
    if (taskId) byId.set(taskId, [...(byId.get(taskId) ?? []), dir]);
  }
  return [...byId]
    .filter(([, directories]) => directories.length > 1)
    .map(([taskId, directories]) => ({ taskId, directories }))
    .sort((a, b) => Number(a.taskId.slice(5)) - Number(b.taskId.slice(5)) || a.taskId.localeCompare(b.taskId));
}
