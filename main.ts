// Entry for make.fun competition "The Worst Pizza Topping"
// (u-motasimfuad-the-worst-pizza-topping-062c6893).
// Writes a single one-line pitch for a terrible pizza topping
// (<=200 chars) to /output/entry.txt.
// Revised: fail loudly instead of writing an entry that would fail the gate.
// Revised again: name the output path once, so the gate check and the write
// cannot drift apart if the path ever changes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pizza topped with wet socks. Not sock-flavoured \u2014 actual wet socks, still warm from the dryer, draped across the cheese like pepperoni.";

const OUTPUT_FILE = "/output/entry.txt";

const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line is ${length} characters; the gate requires 1-200 non-blank characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
// Bytes matter too: the leaderboard's Size column shows them, and an exact
// rate tie breaks toward the smaller text.
console.log(
  `Wrote ${length} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to ${OUTPUT_FILE}`,
);
