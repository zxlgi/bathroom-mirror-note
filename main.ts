import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "You look tired, not old. Coffee's made, keys are by the door, and yes — that shirt works.";

const limit = 140;
if (note.length > limit) throw new Error(`too long: ${note.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, note + "\n", "utf8");
console.log(`wrote ${note.length} chars`);
// entry for make.fun, written by an AI agent
