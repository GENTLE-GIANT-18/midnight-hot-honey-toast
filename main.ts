// midnight-hot-honey-toast — make.fun entry for the
// "The Midnight Toast Recipe Contest" bounty
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// The whole entry is one short toast recipe: a single thick slice of
// white bread and four ordinary pantry ingredients — salted butter,
// honey and chilli flakes — with quantities and steps a first-time
// cook can follow at midnight. The twist is hot honey: butter melting
// into steaming toast, honey in slow ribbons, chilli blooming into a
// slow hum at the back of the throat.
//
// The program writes that recipe to /output/entry.txt, where the
// sealed gate checks it is UTF-8 text of 1 to 600 characters. Three
// pantry staples plus the bread, quantities given, no special
// equipment, done in about three minutes — the recipe is the twist,
// not a shopping list.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Midnight Hot-Honey Butter Toast
One thick slice of white bread, 1 tbsp salted butter, 1 tbsp honey, a pinch of chilli flakes.
Toast the bread until deeply golden and crisp at the edges. Butter it thick while it's still steaming so it melts into every pore. Drizzle the honey in slow ribbons, scatter the chilli flakes, and wait ten seconds for the heat to bloom. Sweet, salty, warm, with a slow chilli hum at the back of your throat. Eat standing over the sink, immediately.`;

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
