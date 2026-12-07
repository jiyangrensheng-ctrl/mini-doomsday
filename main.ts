// One-line entry (Doomsday): writes the final line to entry.txt, deterministically, no network, no randomness.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(O, { recursive: true });
writeFileSync(join(O, 'entry.txt'), "The world ends on a Tuesday, because even the apocalypse has the decency not to ruin a weekend." + '\n');
