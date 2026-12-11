import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "By late 2027 agents will ship better everyday apps, because they will test ten thousand boring edge cases overnight while humans still argue about the onboarding font.");
