import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runDoctor } from "../src/doctor.js";
import { runInit } from "../src/init.js";
import { readValidationDeclaration } from "../src/judge-enforcement.js";
import { runTask } from "../src/task.js";
import { wikiFrontmatter } from "../src/templates/wiki.js";
import { lintWiki } from "../src/wiki-lint.js";
import { tmp, useTempDir } from "./helpers/wep.js";

useTempDir();

const file = (name: string) => readFile(path.join(tmp, name), "utf8");

describe("generated Markdown compatibility", () => {
  it("uses code spans for protected paths in a fresh Codex install", async () => {
    await runInit({ cwd: tmp, target: "codex", nonInteractive: true });
    const agents = await file("AGENTS.md");
    for (const protectedPath of [".env", "*.pem", "*.key", "*.p12", "*.pfx", "secrets/", "credentials/"]) {
      expect(agents).toContain(`\`${protectedPath}\``);
    }
  });

  it("opens both scaffold validation fences with a language but declares no commands", async () => {
    await runInit({ cwd: tmp, target: "codex", nonInteractive: true });
    const { taskId, taskDir } = await runTask("Check a Markdown scaffold", { cwd: tmp, nonInteractive: true });
    const fence = "\n```bash\n```\n";
    expect(await file(".wep/tasks/_template/task.md")).toContain(fence);
    expect(await file(`${taskDir}/task.md`)).toContain(fence);
    expect(await readValidationDeclaration(tmp, taskId)).toMatchObject({ sectionPresent: true, commands: [] });
  });

  it("writes ordered YAML tags without bracketed references and keeps valid wiki timestamps", async () => {
    await runInit({ cwd: tmp, target: "codex", nonInteractive: true });
    const architecture = await file(".wep/wiki/architecture.md");
    expect(architecture).toContain('tags:\n  - "architecture"\n');
    await runDoctor({ cwd: tmp, nonInteractive: true });
    const agentSetup = await file(".wep/wiki/agent-setup.md");
    const recommendations = await file(".wep/wiki/recommendations.md");
    expect(agentSetup).toContain('tags:\n  - "agent-setup"\n  - "doctor"\n');
    expect(agentSetup).toContain("- **info:**");
    expect(recommendations).toContain("- **info:**");
    expect((await lintWiki(tmp)).missingTimestamps).toEqual([]);
  });

  it("keeps an empty tags sequence and JSON-quotes special characters in tag values", () => {
    const timestamp = "2026-12-07T09:00:00.000Z";
    expect(wikiFrontmatter("test", "Title", "Description", [], timestamp)).toContain("tags: []\n");
    expect(wikiFrontmatter("test", "Title", "Description", ['one: "two"'], timestamp)).toContain(
      'tags:\n  - "one: \\"two\\""\n',
    );
  });
});
