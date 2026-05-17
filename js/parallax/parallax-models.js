import * as THREE from 'three';
import { loadGltfCached } from './parallax-gltf-cache.js';

const CAMERA_FOV = 35;
const CAMERA_FIT_PADDING = 2.05;
/** Extra vertical frustum room — tall cups were clipping at the lid after scroll tilt. */
const CAMERA_FIT_VERTICAL_BOOST = 1.22;
const MODEL_FIT_BASE_SCALE = 1.65;
const SCROLL_ROTATE_RADIANS_PER_PX = 0.004;
const DEFAULT_MODEL_FIT = 1;
const DEFAULT_MODEL_ROTATE_Y = 1.5;

export function setupParallaxModels({ roots, engine, selector = '[data-parallax-model]' } = {}) {
    if (!roots?.length || !engine) return () => {};

    const modelEls = collectModelElements(roots, selector);
    if (modelEls.length === 0) return () => {};

    const models = modelEls.map((el) => createModelFloater(el));
    const modelByEl = new Map(models.map((m) => [m.el, m]));
    let renderRafId = null;
    let isDestroyed = false;

    function scheduleRender() {
        if (isDestroyed) return;
        if (renderRafId != null) return;
        renderRafId = requestAnimationFrame(() => {
            renderRafId = null;
            if (isDestroyed) return;
            for (const model of models) {
                if (!model.disposed && model.active) renderModel(model);
            }
        });
    }

    const unregisterScroll = engine.registerScrollCallback((scrollY) => {
        for (const model of models) {
            updateModelRotation(model, scrollY);
        }
        scheduleRender();
    });
    const resizeObserver = new ResizeObserver(() => {
        if (isDestroyed) return;

        for (const model of models) {
            if (model.disposed) continue;
            resizeModel(model);
            cacheModelMetrics(model);
        }
    });
    const visibilityObserver = new IntersectionObserver((entries) => {
        if (isDestroyed) return;

        for (const entry of entries) {
            const model = modelByEl.get(entry.target);
            if (!model || model.disposed) continue;
            model.active = entry.isIntersecting;
            if (model.active) scheduleRender();
        }
    }, { rootMargin: '200px 0px 200px 0px' });

    for (const model of models) {
        if (model.wrapEl) resizeObserver.observe(model.wrapEl);
        resizeObserver.observe(model.el);
        visibilityObserver.observe(model.el);
        cacheModelMetrics(model);
        updateModelRotation(model, window.scrollY);
    }
    scheduleRender();

    return function destroyParallaxModels() {
        isDestroyed = true;
        if (renderRafId != null) {
            cancelAnimationFrame(renderRafId);
            renderRafId = null;
        }
        unregisterScroll();
        visibilityObserver.disconnect();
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
        disposed: false,
        active: false,
        boundsRadius: 0,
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
        return model;
    }

    loadGltfCached(modelUrl)
        .then((root) => {
            if (model.disposed) return;
            delete el.dataset.modelError;
            model.group.add(root);
            frameLoadedModel(model);
            model.loaded = true;
            updateModelRotation(model, window.scrollY);
            resizeModel(model);
        })
        .catch(() => {
            if (model.disposed) return;
            el.dataset.modelError = 'load-failed';
        });

    renderModel(model);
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
        return;
    }

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z) || 1;

    for (const child of model.group.children) {
        child.position.sub(center);
    }

    model.group.scale.setScalar((MODEL_FIT_BASE_SCALE * model.fit) / maxDimension);
    fitCameraToGroup(model, { recenter: true });
}

/**
 * @param {object} model
 * @param {{ recenter?: boolean }} [options] Recenter only on load; rotation passes use current tilted bounds.
 */
function fitCameraToGroup(model, { recenter = false } = {}) {
    model.group.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(model.group);
    if (box.isEmpty()) return;

    if (recenter) {
        const center = box.getCenter(new THREE.Vector3());
        if (center.lengthSq() > 1e-8) {
            model.group.position.sub(center);
            model.group.updateMatrixWorld(true);
            box.setFromObject(model.group);
        }
    }

    const center = box.getCenter(new THREE.Vector3());
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, 0.001);
    model.boundsRadius = radius;

    const aspect = Math.max(model.camera.aspect, 0.01);
    const vFovRad = (model.camera.fov * Math.PI) / 180;
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);

    const distanceV = (radius / Math.sin(vFovRad / 2)) * CAMERA_FIT_PADDING * CAMERA_FIT_VERTICAL_BOOST;
    const distanceH = (radius / Math.sin(hFovRad / 2)) * CAMERA_FIT_PADDING;
    const distance = Math.max(distanceV, distanceH);

    model.camera.position.set(center.x, center.y, center.z + distance);
    model.camera.lookAt(center);
    model.camera.near = Math.max(0.01, distance / 100);
    model.camera.far = distance * 20;
    model.camera.updateProjectionMatrix();
}

function resizeModel(model) {
    const { width, height } = model.el.getBoundingClientRect();
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);

    model.camera.aspect = safeWidth / safeHeight;
    if (model.loaded && model.boundsRadius > 0) {
        fitCameraToGroup(model, { recenter: false });
    } else {
        model.camera.updateProjectionMatrix();
    }
    model.renderer.setSize(safeWidth, safeHeight, false);
    renderModel(model);
}

function cacheModelMetrics(model) {
    model.sceneTop = model.sceneEl.getBoundingClientRect().top + window.scrollY;
    model.sceneHeight = Math.max(1, model.sceneEl.offsetHeight);
    if (model.wrapEl) {
        const prev = model.wrapEl.style.transform;
        if (prev) model.wrapEl.style.transform = '';
        const rect = model.wrapEl.getBoundingClientRect();
        if (prev) model.wrapEl.style.transform = prev;
        model.wrapNaturalCenter = rect.top + window.scrollY + rect.height / 2;
        model.wrapSpeed = readFiniteNumber(model.wrapEl.getAttribute('data-speed'), 0.5);
    }
}

function updateModelRotation(model, scrollY) {
    const halfVh = window.innerHeight / 2;
    const itemCenter = model.wrapNaturalCenter != null
        ? model.wrapNaturalCenter + (scrollY + halfVh - model.wrapNaturalCenter) * (model.wrapSpeed - 1)
        : model.sceneTop + model.sceneHeight / 2;
    const relativeY = scrollY + halfVh - itemCenter;
    const angle = relativeY * SCROLL_ROTATE_RADIANS_PER_PX;

    model.group.rotation.x = angle * model.rotateX;
    model.group.rotation.y = angle * model.rotateY;
    model.group.rotation.z = angle * model.rotateZ;

    if (model.loaded && model.boundsRadius > 0) {
        fitCameraToGroup(model, { recenter: false });
    }
}

function renderModel(model) {
    model.renderer.render(model.scene, model.camera);
}

function disposeModel(model) {
    model.disposed = true;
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
