import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text = "Next week: one green candle makes your wallet feel rich, one red makes it wise, gas makes it honest.";

process.umask(0o022);
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const outputFile = outputDir + "/entry.txt";
writeFileSync(outputFile, text + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputFile, 0o644);
