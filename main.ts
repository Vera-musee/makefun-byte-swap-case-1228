const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.INPUT_DIR || "/input";
const outputDir = process.env.OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
// Work on raw bytes: only ASCII letters change, everything else is untouched.
const data = fs.readFileSync(path.join(inputDir, inputName));
for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if (byte >= 65 && byte <= 90) {
    data[index] = byte + 32;
  } else if (byte >= 97 && byte <= 122) {
    data[index] = byte - 32;
  }
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), data);
