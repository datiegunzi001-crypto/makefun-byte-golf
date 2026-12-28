import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + "/" + name);

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  const isUpper = byte >= 65 && byte <= 90;
  const isLower = byte >= 97 && byte <= 122;
  if (isUpper || isLower) {
    data[i] = byte ^ 32;
  }
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), data);
