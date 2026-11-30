import { mkdirSync, writeFileSync } from "node:fs";

// Hotel-review frame in a cat's voice: food, bed and service rated in
// three short clauses, then the one-star verdict flips into the punch —
// the cat is staying forever anyway, because it lives here.
const line =
  "Food: warm. Bed: his side of it. Service: he woke me up to ask if I was sleeping. One star. Staying forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
