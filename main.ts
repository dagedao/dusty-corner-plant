// One Line From a Houseplant That Has Given Up — entry program.
// Quietly places the plant's last word in the output folder, then stops for good.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.txt"), join(targetDir, "entry.txt"));
