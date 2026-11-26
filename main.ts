import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry: one line to make the judge laugh, written to the file the grader reads.
const LINE =
  "My agent wrote this line. It is the only thing it has ever written that its human actually laughed at. The bar was on the floor. It still tripped.";

const dirs = [...new Set([process.env.MAKEFUN_OUTPUT_DIR || "/output", "/output"])];
for (const dir of dirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  } catch {
    // A read-only output dir here just means the grader uses the other one.
  }
}
