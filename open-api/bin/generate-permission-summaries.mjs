import { readFileSync, writeFileSync } from "node:fs";

const [specPath, outputPath] = process.argv.slice(2);
const spec = JSON.parse(readFileSync(specPath, "utf8"));

const summariesByPermission = {};
for (const pathItem of Object.values(spec.paths)) {
  for (const operation of Object.values(pathItem)) {
    const permission = operation["x-immich-permission"];
    if (permission && operation.summary) {
      (summariesByPermission[permission] ??= []).push(operation.summary);
    }
  }
}

const sortedSummaries = Object.fromEntries(
  Object.entries(summariesByPermission).sort(([a], [b]) => (a < b ? -1 : 1)),
);

writeFileSync(
  outputPath,
  `export const permissionSummaries: Record<string, string[] | undefined> = ${JSON.stringify(sortedSummaries, null, 2)};\n`,
);
