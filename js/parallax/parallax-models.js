import * as THREE from 'three';
import { loadGltfCached } from './parallax-gltf-cache.js';

const CAMERA_FOV = 35;
const CAMERA_FIT_PADDING = 1.35;
const MODEL_FIT_BASE_SCALE = 1.65;
const SCROLL_ROTATE_RADIANS_PER_PX = 0.004;
const DEFAULT_MODEL_FIT = 1;
const DEFAULT_MODEL_ROTATE_Y = 1.5;
const LOG_PREFIX = '[parallax-3d]';
const LOG_THROTTLE_MS = 300;
const lastLogAt = new Map();

function countMeshes(object) {
    let count = 0;
    object.traverse((node) => {
        if (node.isMesh) count += 1;
    });
    return count;
}

function logThrottled(key, fn) {
    const now = performance.now();
    const last = lastLogAt.get(key) ?? 0;
    if (now - last < LOG_THROTTLE_MS) return;
    lastLogAt.set(key, now);
    fn();
}

export function setupParallaxModels({ roots, engine, selector = '[data-parallax-model]' } = {}) {
    if (!roots?.length || !engine) return () => {};

    const modelEls = collectModelElements(roots, selector);
    if (modelEls.length === 0) return () => {};

    const models = modelEls.map((el) => createModelFloater(el));
    console.log(LOG_PREFIX, 'setup', {
        count: models.length,
        hosts: models.map((model) => model.placementId),
    });
    const unregisterScroll = engine.registerScrollCallback((scrollY) => {
        for (const model of models) {
            updateModelRotation(model, scrollY);
        }
    });
    const resizeObserver = new ResizeObserver(() => {
        for (const model of models) {
            resizeModel(model);
            cacheModelMetrics(model);
        }
    });

    for (const model of models) {
        if (model.wrapEl) resizeObserver.observe(model.wrapEl);
        resizeObserver.observe(model.el);
        cacheModelMetrics(model);
        updateModelRotation(model, window.scrollY);
    }

    return function destroyParallaxModels() {
        unregisterScroll();
        resizeObserver.disconnect();
        for (const model of models) {
            disposeModel(model);
        }
    };
}

function collectModelElements(roots, selector) {
    const elements = new Set();

    for (const root of roots) {
        if (root.matches(selector)) elements.add(root);
        for (const el of root.querySelectorAll(selector)) {
            elements.add(el);
        }
    }

    return Array.from(elements);
}

function createModelFloater(el) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const wrapEl = el.closest('.parallax-model-wrap');
    const sceneEl = el.closest('[data-parallax-root], [data-parallax-scene]') ?? el;
    const model = {
        el,
        wrapEl,
        sceneEl,
        placementId: wrapEl?.dataset.parallaxPlacement ?? 'unknown',
        scene,
        camera,
        renderer,
        group: new THREE.Group(),
        sceneTop: 0,
        sceneHeight: 1,
        loaded: false,
        fit: readPositiveNumber(hostAttr(el, 'data-model-fit'), DEFAULT_MODEL_FIT),
        rotateX: readFiniteNumber(hostAttr(el, 'data-model-rotate-x'), 0),
        rotateY: readFiniteNumber(hostAttr(el, 'data-model-rotate-y'), DEFAULT_MODEL_ROTATE_Y),
        rotateZ: readFiniteNumber(hostAttr(el, 'data-model-rotate-z'), 0),
    };

    camera.position.set(0, 0, 4);
    scene.add(new THREE.AmbientLight(0xffffff, 2.2));
    scene.add(createKeyLight());
    scene.add(model.group);

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.append(renderer.domElement);
    resizeModel(model);

    const modelUrl = resolveModelUrl(hostAttr(el, 'data-parallax-model'));
    if (!modelUrl) {
        el.dataset.modelError = 'missing-url';
        console.warn(LOG_PREFIX, 'missing-url', model.placementId);
        return model;
    }

    console.log(LOG_PREFIX, 'init', model.placementId, { url: modelUrl });

    loadGltfCached(modelUrl)
        .then((root) => {
            delete el.dataset.modelError;
            model.group.add(root);
            frameLoadedModel(model);
            model.loaded = true;
            console.log(LOG_PREFIX, 'loaded', model.placementId, {
                meshes: countMeshes(model.group),
                url: modelUrl,
            });
            resizeModel(model);
            updateModelRotation(model, window.scrollY);
        })
        .catch((error) => {
            console.error(LOG_PREFIX, 'load-failed', model.placementId, modelUrl, error);
            el.dataset.modelError = 'load-failed';
        });

    renderModel(model, 'bootstrap');
    return model;
}

function createKeyLight() {
    const light = new THREE.DirectionalLight(0xffffff, 2.8);
    light.position.set(3, 4, 5);
    return light;
}

function frameLoadedModel(model) {
    model.group.position.set(0, 0, 0);
    model.group.scale.set(1, 1, 1);
    model.group.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(model.group);
    if (box.isEmpty()) {
        model.el.dataset.modelError = 'empty-mesh';
        console.warn(LOG_PREFIX, 'empty-mesh', model.placementId);
        return;
    }

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z) || 1;

    for (const child of model.group.children) {
        child.position.sub(center);
    }

    model.group.scale.setScalar((MODEL_FIT_BASE_SCALE * model.fit) / maxDimension);
    fitCameraToGroup(model);
}

function fitCameraToGroup(model) {
    model.group.updateMatrixWorld(true);

    const sphere = new THREE.Box3().setFromObject(model.group).getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, 0.001);
    const fovRad = (model.camera.fov * Math.PI) / 180;
    const padding = CAMERA_FIT_PADDING / model.fit;
    const distance = (radius / Math.sin(fovRad / 2)) * padding;

    model.camera.position.set(0, 0, distance);
    model.camera.near = Math.max(0.01, distance / 100);
    model.camera.far = distance * 20;
    model.camera.updateProjectionMatrix();
}

function resizeModel(model) {
    const { width, height } = model.el.getBoundingClientRect();
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);

    model.camera.aspect = safeWidth / safeHeight;
    model.camera.updateProjectionMatrix();
    model.renderer.setSize(safeWidth, safeHeight, false);
    renderModel(model, 'resize');
}

function cacheModelMetrics(model) {
    model.sceneTop = model.sceneEl.getBoundingClientRect().top + window.scrollY;
    model.sceneHeight = Math.max(1, model.sceneEl.offsetHeight);
}

function updateModelRotation(model, scrollY) {
    cacheModelMetrics(model);

    const wrapRect = model.wrapEl?.getBoundingClientRect();
    const itemCenter = wrapRect
        ? wrapRect.top + scrollY + wrapRect.height / 2
        : model.sceneTop + model.sceneHeight / 2;
    const relativeY = scrollY + window.innerHeight / 2 - itemCenter;
    const angle = relativeY * SCROLL_ROTATE_RADIANS_PER_PX;

    model.group.rotation.x = angle * model.rotateX;
    model.group.rotation.y = angle * model.rotateY;
    model.group.rotation.z = angle * model.rotateZ;

    logThrottled(`rotate:${model.placementId}`, () => {
        console.log(LOG_PREFIX, 'rotate', model.placementId, {
            scrollY,
            relativeY: Math.round(relativeY),
            angle: angle.toFixed(3),
            rotation: {
                x: model.group.rotation.x.toFixed(3),
                y: model.group.rotation.y.toFixed(3),
                z: model.group.rotation.z.toFixed(3),
            },
            speed: model.wrapEl?.getAttribute('data-speed'),
        });
    });

    renderModel(model, 'rotate');
}

function renderModel(model, reason = 'render') {
    const { width, height } = model.el.getBoundingClientRect();

    logThrottled(`render:${model.placementId}`, () => {
        console.log(LOG_PREFIX, 'render', model.placementId, {
            reason,
            loaded: model.loaded,
            size: { width: Math.round(width), height: Math.round(height) },
            meshes: countMeshes(model.group),
        });
    });

    model.renderer.render(model.scene, model.camera);
}

function disposeModel(model) {
    model.el.replaceChildren();
    model.group.traverse((object) => {
        object.geometry?.dispose();
        disposeMaterial(object.material);
    });
    model.renderer.dispose();
}

function disposeMaterial(material) {
    if (Array.isArray(material)) {
        material.forEach(disposeMaterial);
        return;
    }

    material?.dispose?.();
}

function hostAttr(el, name) {
    return el.getAttribute(name);
}

function readFiniteNumber(value, fallback) {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function readPositiveNumber(value, fallback) {
    const parsed = readFiniteNumber(value, fallback);
    return parsed > 0 ? parsed : fallback;
}

function resolveModelUrl(raw) {
    if (!raw) return '';

    const assetPath = raw.startsWith('./') ? raw.slice(2) : raw.replace(/^\//, '');
    const siteBase = import.meta.env.BASE_URL ?? '/';

    try {
        const siteRoot = new URL(siteBase, window.location.origin).href;
        return new URL(assetPath, siteRoot).href;
    } catch {
        return raw;
    }
}
