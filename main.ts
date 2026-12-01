// The Funniest Thing Your Washing Machine Would Say — entry program.
// Writes the machine's one line to /output/entry.txt. No network, no
// environment, no randomness: the output is always exactly this line.
// One line, first person, the machine's own voice — smug to the last word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I found a coin in my lint trap. It's mine now. Rent's due.";
const outputDir = "/output";
const destination = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, line, "utf8");
console.log(`wrote ${destination} (${line.length} characters)`);
