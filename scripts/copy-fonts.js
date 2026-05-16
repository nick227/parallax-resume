import { cpSync, mkdirSync } from 'node:fs';

const source = 'public/fonts';
const targets = ['css/fonts', 'src/css/fonts'];

for (const target of targets) {
    mkdirSync(target, { recursive: true });
    cpSync(source, target, { recursive: true, force: true });
}
