import { defineConfig } from 'vite';

/** GitHub project Pages base, e.g. /portfolio-nick-clean/ */
function pagesBase() {
    const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
    if (repo) {
        return `/${repo}/`;
    }
    const custom = process.env.PAGES_BASE?.trim();
    if (custom) {
        return custom.endsWith('/') ? custom : `${custom}/`;
    }
    return './';
}

export default defineConfig(({ command }) => ({
    base: command === 'serve' ? './' : pagesBase(),
    server: {
        port: 5173,
        strictPort: true,
        watch: {
            usePolling: true,
            interval: 150,
        },
    },
    build: {
        target: 'es2020',
        minify: 'esbuild',
        cssMinify: 'lightningcss',
        cssCodeSplit: false,
        sourcemap: false,
        reportCompressedSize: true,
        rollupOptions: {
            output: {
                compact: true,
                assetFileNames: (assetInfo) => {
                    const name = assetInfo.names?.[0] ?? assetInfo.name ?? '';

                    if (name.endsWith('.woff2')) {
                        return 'fonts/[name][extname]';
                    }

                    return 'assets/[name]-[hash][extname]';
                },
            },
        },
    },
}));
