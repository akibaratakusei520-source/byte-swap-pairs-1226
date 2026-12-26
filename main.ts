import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const swapped = text
  .split("\n")
  .map((line) => {
    const characters = [...line];
    for (let index = 0; index + 1 < characters.length; index += 2) {
      const first = characters[index];
      characters[index] = characters[index + 1];
      characters[index + 1] = first;
    }
    return characters.join("");
  })
  .join("\n");

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
