import { mkdirSync, writeFileSync } from "node:fs";

// FINAL: a sharper human proof — a small, specific, embarrassing memory
// no AI would bother to invent, delivered in one breath.
const entry =
  "I burned my toast, cried about it, ate it anyway, and apologized to the toaster like it had feelings and I had betrayed it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
