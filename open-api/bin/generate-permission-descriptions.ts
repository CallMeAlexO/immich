#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';

const [specPath, outputPath] = process.argv.slice(2);
const spec = JSON.parse(readFileSync(specPath, 'utf8'));
const permissionMap = {};

for (const path of Object.values(spec.paths)) {
  for (const entry of Object.values(path)) {
    const permission = entry['x-immich-permission'];
    const summary = entry['summary'];
    if (!permission) continue;
    permissionMap[permission] ||= [];
    permissionMap[permission].push(summary);
  }
}

writeFileSync(
  outputPath,
  `export const permissionDescriptions: Record<string, string[]> = ${JSON.stringify(permissionMap, null, 2)};\n`,
);
