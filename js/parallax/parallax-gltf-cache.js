import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const cache = new Map();
let loader;

export function loadGltfCached(url) {
    if (!url) {
        return Promise.reject(new Error('Missing GLB url'));
    }

    if (!cache.has(url)) {
        loader ??= new GLTFLoader();
        cache.set(url, new Promise((resolve, reject) => {
            loader.load(url, resolve, undefined, reject);
        }));
    }

    return cache.get(url);
}
