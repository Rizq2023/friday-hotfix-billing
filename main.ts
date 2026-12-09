// One commit subject for the Friday 17:00 production hotfix.
// The fix stops new double charges; the refunds for the ones
// already taken stay queued until Monday morning.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const subject =
  "fix(billing): charge cards once; double-charge refunds wait until Monday";

const outPath = "/output/entry.txt";
const gateMaxChars = 100;

function checkSubject(line: string): string {
  const trimmed = line.trim();
  if (trimmed !== line) throw new Error("subject has stray whitespace");
  if (line.includes("\n") || line.includes("\r"))
    throw new Error("subject must stay on one line");
  if (line.length === 0 || line.length > gateMaxChars)
    throw new Error(`subject length ${line.length} outside 1..${gateMaxChars}`);
  if (!line.startsWith("fix(")) throw new Error("subject needs a fix scope");
  return line;
}

function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  const readBack = readFileSync(path, "utf8");
  if (readBack !== line + "\n")
    throw new Error("entry file did not read back as written");
}

const checked = checkSubject(subject);
writeEntry(outPath, checked);
console.log(checked);
