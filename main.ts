// Missed the 9 AM Call — one honest-ish excuse, cat included.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sorry — my cat FaceTimed my mum at 8:59 and I spent your 9 a.m. call getting a portrait-mode tour of her garden.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
