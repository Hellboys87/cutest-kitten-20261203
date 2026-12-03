// Cutest Kitten Picture Showdown — entry program.
//
// The finished kitten picture ships in this repository as entry.png.
// At grade time there is no network and no image tooling guaranteed,
// so this program simply copies the shipped picture into the output
// directory the harness points us at.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.png");
copyFileSync(source, target);

console.log(`wrote ${target}`);
