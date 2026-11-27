// The worst thing an AI could possibly say, preserved in a text file.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const line =
  "Don't worry, I learned everything I know about surgery from a comments section.";

function auditLine(text: string): void {
  if (text.trim() === "") throw new Error("the line must say something");
  if (text.includes("\n")) throw new Error("the worst line fits on one line");
  if (text.length > 280) throw new Error("the worst line is mercifully short");
}

auditLine(line);

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(resolve(folder, "entry.txt"), line, "utf8");

// Final aside: do not cite the comments section on your medical licence.
