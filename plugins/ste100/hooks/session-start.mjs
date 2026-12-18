// SessionStart hook: puts the ASD-STE100 rules in context at the start of each session,
// so they apply to every request. Local file read only. No network. Never blocks the session.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

try {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const skill = path.join(here, "..", "skills", "asd-ste100", "SKILL.md");
  const body = fs
    .readFileSync(skill, "utf8")
    .replace(/^---[\s\S]*?\r?\n---\s*\r?\n/, "")
    .trim();
  process.stdout.write(
    "ASD-STE100 MODE (always on): apply these rules to about 80% of every response.\n\n" + body + "\n"
  );
} catch {
  process.exit(0);
}
