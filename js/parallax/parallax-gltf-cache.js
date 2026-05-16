import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const cache = new Map();
let loader;

/**
 * Load a GLB once per URL and return an independent scene clone for each caller.
 *
 * @param {string} url Resolved GLB URL.
 * @returns {Promise<import('three').Group>}
 */
export function loadGltfCached(url) {
    if (!url) {
        return Promise.reject(new Error('Missing GLB url'));
    }

    if (!cache.has(url)) {
        loader ??= new GLTFLoader();
        const pending = new Promise((resolve, reject) => {
            loader.load(
                url,
                (gltf) => resolve(gltf),
                undefined,
                (error) => {
                    cache.delete(url);
                    reject(error);
                },
            );
        });
        cache.set(url, pending);
    }

    return cache.get(url).then((gltf) => gltf.scene.clone(true));
}
