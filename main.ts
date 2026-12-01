import { writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Electric toothbrush, 2026: a vibrating handle that buzzed for exactly two minutes, its head replaced every three months and stored upright in a glass by the sink.";

// The entry must be a single placard line: fail loudly instead of writing
// an empty or over-long text.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `ENTRY_TEXT must be 1-280 characters, got ${ENTRY_TEXT.length}`,
  );
}

// This program's own directory, derived from import.meta.url — never from
// process.cwd() or a relative path.
const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (typeof outputDir !== "string" || outputDir.length === 0) {
  throw new Error("MAKEFUN_OUTPUT_DIR environment variable is not set");
}

// A relative output directory resolves against the script's own directory,
// never against the working directory. Absolute paths are used as given.
const resolvedOutputDir = isAbsolute(outputDir)
  ? outputDir
  : join(scriptDir, outputDir);
const outputPath = join(resolvedOutputDir, "entry.txt");

// The only write this program ever performs, and only inside
// MAKEFUN_OUTPUT_DIR. The output directory itself is never deleted.
writeFileSync(outputPath, ENTRY_TEXT, "utf8");
