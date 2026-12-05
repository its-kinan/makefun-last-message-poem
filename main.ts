// A Poem for the Last Message You Never Sent — make.fun entry.
//
// The program writes ONE original poem, as plain text, to
// /output/entry.txt. It is fully deterministic: the poem is a fixed
// constant, there is no network access, no clock, no randomness, and
// no input of any kind. Every run writes the same bytes.
//
// The poem: seven unsent drafts sit in a folder like stones in a
// small graveyard. The speaker visits them the way you visit a grave.
// The turn comes at the end — the message was never the goodbye.
// Deleting it was.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const POEM = `My drafts folder is a small graveyard.
Seven messages to you, none of them sent,
each one a stone I never planted.

One says I'm sorry. One says come back.
One says nothing but your name
and a question mark, as if you were
a sentence I never learned to finish.

I open them sometimes, late,
the way you visit a grave:
not to talk, just to check
that something of us is still there.

Tonight I deleted the first one.
Not because I stopped missing you —
because I finally understood:
the message was never the goodbye.
Deleting it was.`;

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, POEM + "\n", "utf8");

// Self-check against the competition's gate: /output/entry.txt must be
// UTF-8 text of 1 to 1000 characters, not only white space. Fail loudly
// here rather than shipping an invalid entry.
const written = readFileSync(OUT_FILE, "utf8");
if (written.length < 1 || written.length > 1000 || written.trim().length === 0) {
  throw new Error(`gate violation: entry is ${written.length} characters`);
}
