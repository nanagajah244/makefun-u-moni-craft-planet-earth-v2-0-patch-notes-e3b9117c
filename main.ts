import { mkdirSync, writeFileSync } from "node:fs";

// Planet Earth v2.0 patch note — one line, deterministic, no I/O outside /output.
// Tightened: "a night" reads cleaner than "per night" and saves a character.
const entry =
  "Fixed: humans now require eight hours of sleep a night. The four-hour workaround was never supported and stops working at age 30.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
