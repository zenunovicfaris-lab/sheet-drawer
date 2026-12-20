// Empties out/ with a few tries: on Windows a virus scanner can hold a file for a moment and stop the build.
import fs from "node:fs";
fs.rmSync("out", { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
