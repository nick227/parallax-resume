import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const bufferCache = new Map();
let loader;

/**
 * Fetch GLB bytes once, parse a fresh scene graph for each caller.
 *
 * @param {string} url Resolved GLB URL.
 * @returns {Promise<import('three').Group>}
 */
export async function loadGltfCached(url) {
    if (!url) {
        throw new Error('Missing GLB url');
    }

    if (!bufferCache.has(url)) {
        bufferCache.set(url, fetch(url).then((response) => {
            if (!response.ok) {
                throw new Error(`GLB fetch failed (${response.status}): ${url}`);
            }
            return response.arrayBuffer();
        }));
    }

    const buffer = await bufferCache.get(url);
    const resourcePath = url.slice(0, url.lastIndexOf('/') + 1);

    loader ??= new GLTFLoader();
    const gltf = await loader.parseAsync(buffer, resourcePath);

    if (!gltf?.scene) {
        throw new Error(`GLTF has no scene: ${url}`);
    }

    return gltf.scene;
}
