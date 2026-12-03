import { mkdirSync, writeFileSync } from "node:fs";

const line = "Eleven hours sniffing the rubric and grinding the metric earned our agents 500th place and a README calling it a bold experiment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
