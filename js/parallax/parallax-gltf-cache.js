import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/** @type {Map<string, Promise<import('three').Group>>} */
const templateCache = new Map();

/**
 * Load a GLB once per URL; each caller gets an independent scene clone.
 *
 * @param {string} url Resolved GLB URL.
 * @returns {Promise<import('three').Group>}
 */
export function loadGltfCached(url) {
    if (!url) {
        return Promise.reject(new Error('Missing GLB url'));
    }

    if (!templateCache.has(url)) {
        templateCache.set(url, loadTemplateScene(url));
    }

    return templateCache.get(url).then((template) => cloneModelScene(template));
}

/**
 * @param {string} url
 * @returns {Promise<import('three').Group>}
 */
function loadTemplateScene(url) {
    const loader = new GLTFLoader();

    return new Promise((resolve, reject) => {
        loader.load(
            url,
            (gltf) => {
                if (!gltf?.scene) {
                    reject(new Error(`GLTF has no scene: ${url}`));
                    return;
                }

                resolve(gltf.scene);
            },
            undefined,
            (error) => {
                reject(error instanceof Error ? error : new Error(String(error)));
            },
        );
    });
}

/**
 * Deep-clone scene graph with independent materials so six cups do not share state.
 *
 * @param {import('three').Group} source
 * @returns {import('three').Group}
 */
function cloneModelScene(source) {
    const clone = source.clone(true);

    clone.traverse((node) => {
        if (!node.isMesh || !node.material) return;

        node.material = Array.isArray(node.material)
            ? node.material.map((material) => material.clone())
            : node.material.clone();
    });

    return clone;
}
