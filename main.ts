import { mkdirSync, writeFileSync } from "node:fs";

const entryText: string =
  "My smart fridge locks at midnight like the leftovers hired it as a bodyguard against their owner.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entryText, "utf8");
