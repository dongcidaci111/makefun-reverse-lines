import { globSync, readFileSync, writeFileSync } from "fs";

const [input] = globSync("/input/*");
const text = readFileSync(input, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
const answer = lines.map(line => [...line].reverse().join("") + "\n");
writeFileSync(input.replace("input", "output").replace(".in", ".out"),
  answer.join(""));
