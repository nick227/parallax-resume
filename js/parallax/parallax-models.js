import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const DEFAULT_CAMERA_Z = 4;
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
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    const model = {
        el,
        scene,
        camera,
        renderer,
        group: new THREE.Group(),
        sceneTop: 0,
        sceneHeight: 1,
        rotateX: readFiniteNumber(el.dataset.modelRotateX, 0),
        rotateY: readFiniteNumber(el.dataset.modelRotateY, DEFAULT_MODEL_ROTATE_Y),
        rotateZ: readFiniteNumber(el.dataset.modelRotateZ, 0),
    };

    camera.position.set(0, 0, DEFAULT_CAMERA_Z);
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
            frameLoadedModel(model, gltf.scene);
            renderModel(model);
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

function frameLoadedModel(model, object) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.2 / maxDimension;

    object.position.sub(center);
    object.scale.setScalar(scale);
}

function resizeModel(model) {
    const { width, height } = model.el.getBoundingClientRect();
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);

    model.camera.aspect = safeWidth / safeHeight;
    model.camera.updateProjectionMatrix();
    model.renderer.setSize(safeWidth, safeHeight, false);
    renderModel(model);
}

function cacheModelMetrics(model) {
    const sceneEl = model.el.closest('[data-parallax-root], [data-parallax-scene]') ?? model.el;
    model.sceneTop = sceneEl.getBoundingClientRect().top + window.scrollY;
    model.sceneHeight = Math.max(1, sceneEl.offsetHeight);
}

function updateModelRotation(model, scrollY) {
    const progress = (scrollY - model.sceneTop + window.innerHeight) / (model.sceneHeight + window.innerHeight);
    const angle = progress * Math.PI * 2;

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
