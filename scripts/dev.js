import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import './sync-3d.js';

const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';

const env = {
    ...process.env,
    CHOKIDAR_USEPOLLING: process.env.CHOKIDAR_USEPOLLING ?? 'true',
    CHOKIDAR_INTERVAL: process.env.CHOKIDAR_INTERVAL ?? '150',
};

const spawnNpm = (args) =>
    spawn(npmCommand, args, {
        env,
        stdio: 'inherit',
        // Windows: .cmd is not a PE executable; spawn without shell yields EINVAL.
        shell: isWindows,
    });

const vite = spawnNpm(['run', 'dev:vite', '--', ...process.argv.slice(2)]);

let lastSnapshot = snapshotWatchedFiles();
let buildRunning = false;
let buildQueued = false;
let debounceTimer = null;

runCssBuild();

const watcher = setInterval(() => {
    const nextSnapshot = snapshotWatchedFiles();

    if (nextSnapshot !== lastSnapshot) {
        lastSnapshot = nextSnapshot;
        queueCssBuild();
    }
}, Number(process.env.CSS_POLL_INTERVAL ?? 500));

function queueCssBuild() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => runCssBuild(), 120);
}

function runCssBuild() {
    if (buildRunning) {
        buildQueued = true;
        return;
    }

    buildRunning = true;
    const startedAt = new Date().toLocaleTimeString();
    console.log(`[css] rebuilding at ${startedAt}`);

    const build = spawnNpm(['run', 'build:css']);

    build.on('exit', (code) => {
        buildRunning = false;

        if (code && code !== 0) {
            console.error(`[css] build failed with code ${code}`);
        }

        if (buildQueued) {
            buildQueued = false;
            runCssBuild();
        }
    });
}

function snapshotWatchedFiles() {
    const files = [
        'index.html',
        ...listFiles('src', ['.css', '.js']),
        ...listFiles('js', ['.js']),
    ];

    return files
        .map((file) => {
            try {
                const stat = statSync(file);
                return `${file}:${stat.mtimeMs}:${stat.size}`;
            } catch {
                return `${file}:missing`;
            }
        })
        .join('|');
}

function listFiles(dir, extensions) {
    let entries = [];

    try {
        entries = readdirSync(dir, { withFileTypes: true });
    } catch {
        return [];
    }

    const files = [];

    for (const entry of entries) {
        const path = join(dir, entry.name);

        if (entry.isDirectory()) {
            files.push(...listFiles(path, extensions));
            continue;
        }

        if (extensions.some((extension) => entry.name.endsWith(extension))) {
            files.push(path);
        }
    }

    return files;
}

function shutdown(code = 0) {
    clearInterval(watcher);
    clearTimeout(debounceTimer);

    if (!vite.killed) {
        vite.kill();
    }

    process.exit(code);
}

vite.on('exit', (code, signal) => {
    if (signal) {
        return;
    }

    shutdown(code ?? 0);
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
