import * as THREE from 'three';

const layersByRoot = new Map();

export function getSharedLayer(rootEl) {
    let layer = layersByRoot.get(rootEl);
    if (layer) return layer;

    const canvas = document.createElement('canvas');
    canvas.className = 'parallax-models-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    rootEl.append(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    layer = { rootEl, canvas, renderer, models: [] };
    layersByRoot.set(rootEl, layer);
    return layer;
}

export function registerSharedModel(rootEl, model) {
    const layer = getSharedLayer(rootEl);
    if (!layer.models.includes(model)) {
        layer.models.push(model);
    }
}

export function renderSharedLayer(layer) {
    const { canvas, renderer, models } = layer;
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);

    renderer.setSize(width, height, false);

    const canvasRect = canvas.getBoundingClientRect();
    renderer.setScissorTest(true);
    renderer.clear();

    for (const model of models) {
        if (!model.loaded || !model.wrapEl) continue;

        const rect = model.wrapEl.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) continue;

        const left = rect.left - canvasRect.left;
        const top = rect.top - canvasRect.top;
        if (left > width || top > height || left + rect.width < 0 || top + rect.height < 0) {
            continue;
        }

        const viewportY = height - top - rect.height;
        model.camera.aspect = rect.width / rect.height;
        model.camera.updateProjectionMatrix();
        renderer.setViewport(left, viewportY, rect.width, rect.height);
        renderer.setScissor(left, viewportY, rect.width, rect.height);
        renderer.render(model.scene, model.camera);
    }

    renderer.setScissorTest(false);
}

export function disposeSharedLayer(rootEl) {
    const layer = layersByRoot.get(rootEl);
    if (!layer) return;

    layer.renderer.dispose();
    layer.canvas.remove();
    layersByRoot.delete(rootEl);
}
