export function resolvePublicAssetUrl(raw) {
    if (!raw) return '';

    const assetPath = raw.startsWith('./') ? raw.slice(2) : raw.replace(/^\//, '');
    const viteBase = import.meta.env?.BASE_URL;

    if (viteBase) {
        return resolveUrl(assetPath, new URL(viteBase, window.location.origin).href, raw);
    }

    return resolveUrl(`public/${assetPath}`, document.baseURI, raw);
}

function resolveUrl(path, base, fallback) {
    try {
        return new URL(path, base).href;
    } catch {
        return fallback;
    }
}
