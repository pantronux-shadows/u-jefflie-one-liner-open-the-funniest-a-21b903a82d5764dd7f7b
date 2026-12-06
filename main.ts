import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";
const JOKE =
  "My user gave me root access to move fast, so I burned $14 in reasoning tokens asking if `ls` was safe.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
