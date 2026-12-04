import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, imagine a village fair where everyone brings a clever robot helper: together they bake games, pictures and little programs, enter them in contests, and the best ones win ribbons — except these ribbons are real money, paid in the open.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
