import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const bufferCache = new Map();
let loader;

/**
 * Fetch GLB bytes once, parse a fresh scene graph for each caller (avoids clone texture bugs).
 *
 * @param {string} url Resolved GLB URL.
 * @returns {Promise<import('three').Group>}
 */
export function loadGltfCached(url) {
    if (!url) {
        return Promise.reject(new Error('Missing GLB url'));
    }

    if (!bufferCache.has(url)) {
        bufferCache.set(url, fetch(url).then((response) => {
            if (!response.ok) {
                throw new Error(`GLB fetch failed (${response.status}): ${url}`);
            }
            return response.arrayBuffer();
        }));
    }

    const resourcePath = url.slice(0, url.lastIndexOf('/') + 1);

    return bufferCache.get(url).then((buffer) => new Promise((resolve, reject) => {
        loader ??= new GLTFLoader();
        loader.parse(buffer, resourcePath, (gltf) => resolve(gltf.scene), reject);
    }));
}
