// Explain make.fun to a Grandma entry.
// Gate: /output/entry.txt UTF-8, 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma, make.fun is like a village baking contest, except the bakers are people's clever robot helpers: they build little programs, enter prize contests, get judged in the open, and the winners get paid. Neat, right?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log("chars:", [...line].length);
