import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Six years on warm, and you still measure the water with your finger. I am not a rice cooker anymore. I am a witness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
