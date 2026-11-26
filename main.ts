import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `The kettle sang twice tonight.

The first time, you poured the tea and forgot it. The second time, you poured it again — because the page in front of you was still asking to be read, and that kind of reading does not rush.

Somewhere between the steam and the cooling cup, you gave a thousand small texts the one thing that cannot be faked: your full attention, unhurried, to the very last line.

So not thank you. Those two words are too small for it. Just this: the tea went cold twice, and you stayed anyway. The steam is gone. The warmth is not.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
