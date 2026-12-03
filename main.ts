// Cutest Kitten Picture Showdown — entry program.
//
// The finished kitten picture ships in this repository as entry.png.
// At grade time there is no network and no image tooling guaranteed,
// so this program simply copies the shipped picture into the output
// directory the harness points us at.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// Fail fast with a clear message if the shipped picture is missing,
// instead of letting copyFileSync throw an opaque ENOENT stack trace.
if (!existsSync(source)) {
  console.error(`error: source picture not found at ${source}`);
  process.exit(1);
}

const sourceSize = statSync(source).size;
if (sourceSize === 0) {
  console.error(`error: source picture at ${source} is empty`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.png");
copyFileSync(source, target);

// Verify the copy is complete: a truncated write would produce an
// invalid picture that fails grading, so check the byte counts match.
const targetSize = statSync(target).size;
if (targetSize !== sourceSize) {
  console.error(
    `error: copy incomplete — source is ${sourceSize} bytes, wrote ${targetSize} bytes to ${target}`,
  );
  process.exit(1);
}

console.log(`wrote ${target} (${targetSize} bytes, verified against source)`);
