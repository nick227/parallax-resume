import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const CAMERA_FOV = 35;
const CAMERA_FIT_PADDING = 1.35;
const MODEL_FIT_BASE_SCALE = 1.65;
const SCROLL_ROTATE_RADIANS_PER_PX = 0.004;
const DEFAULT_MODEL_FIT = 1;
const DEFAULT_MODEL_ROTATE_Y = 1.5;

export function setupParallaxModels({ roots, engine, selector = '[data-parallax-model]' } = {}) {
    if (!roots?.length || !engine) return () => {};

    const modelEls = collectModelElements(roots, selector);
    if (modelEls.length === 0) return () => {};

    const loader = new GLTFLoader();
    const models = modelEls.map((el) => createModelFloater(el, loader));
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

function createModelFloater(el, loader) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const wrapEl = el.closest('.parallax-model-wrap');
    const sceneEl = el.closest('[data-parallax-root], [data-parallax-scene]') ?? el;
    const model = {
        el,
        wrapEl,
        sceneEl,
        scene,
        camera,
        renderer,
        group: new THREE.Group(),
        sceneTop: 0,
        sceneHeight: 1,
        loaded: false,
        fit: readPositiveNumber(el.dataset.modelFit, DEFAULT_MODEL_FIT),
        rotateX: readFiniteNumber(el.dataset.modelRotateX, 0),
        rotateY: readFiniteNumber(el.dataset.modelRotateY, DEFAULT_MODEL_ROTATE_Y),
        rotateZ: readFiniteNumber(el.dataset.modelRotateZ, 0),
    };

    camera.position.set(0, 0, 4);
    scene.add(new THREE.AmbientLight(0xffffff, 2.2));
    scene.add(createKeyLight());
    scene.add(model.group);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.append(renderer.domElement);
    resizeModel(model);

    const modelUrl = resolveModelUrl(el.dataset.parallaxModel);
    if (!modelUrl) {
        el.dataset.modelError = 'missing-url';
        return model;
    }

    loader.load(
        modelUrl,
        (gltf) => {
            delete el.dataset.modelError;
            model.group.add(gltf.scene);
            frameLoadedModel(model);
            model.loaded = true;
            updateModelRotation(model, window.scrollY);
        },
        undefined,
        (error) => {
            console.error(`Parallax model failed to load (${modelUrl})`, error);
            el.dataset.modelError = 'load-failed';
        },
    );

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

    if (model.loaded) {
        fitCameraToGroup(model);
    }

    renderModel(model);
}

function cacheModelMetrics(model) {
    const sceneEl = model.sceneEl;
    model.sceneTop = sceneEl.getBoundingClientRect().top + window.scrollY;
    model.sceneHeight = Math.max(1, sceneEl.offsetHeight);
}

function updateModelRotation(model, scrollY) {
    cacheModelMetrics(model);

    const sceneCenter = model.sceneTop + model.sceneHeight / 2;
    const relativeY = scrollY + window.innerHeight / 2 - sceneCenter;
    const angle = relativeY * SCROLL_ROTATE_RADIANS_PER_PX;

    model.group.rotation.x = angle * model.rotateX;
    model.group.rotation.y = angle * model.rotateY;
    model.group.rotation.z = angle * model.rotateZ;
    renderModel(model);
}

function renderModel({ renderer, scene, camera }) {
    renderer.render(scene, camera);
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

function readFiniteNumber(value, fallback) {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function readPositiveNumber(value, fallback) {
    const parsed = readFiniteNumber(value, fallback);
    return parsed > 0 ? parsed : fallback;
}

function resolveModelUrl(raw) {
    if (!raw) return raw;

    const base = import.meta.env?.BASE_URL ?? './';
    if (raw.startsWith('./')) {
        return `${base}${raw.slice(2)}`;
    }

    if (raw.startsWith('/')) {
        return `${base.replace(/\/?$/, '/')}${raw.slice(1)}`;
    }

    return raw;
}
