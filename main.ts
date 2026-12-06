const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = "In 2027, AI-guided robots will recover the first gold from the Merchant Royal — deep learning will pay in hard currency.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
