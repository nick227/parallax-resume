import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = join('public', '3d');
const targetDir = '3d';

if (!existsSync(sourceDir)) {
    process.exit(0);
}

mkdirSync(targetDir, { recursive: true });

for (const name of readdirSync(sourceDir)) {
    if (name.startsWith('.')) continue;
    cpSync(join(sourceDir, name), join(targetDir, name), { force: true });
}
