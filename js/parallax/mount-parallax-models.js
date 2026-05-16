/**
 * Mount parallax 3D model DOM from config before setupParallax scans the page.
 *
 * @param {import('../data/parallax-model-placements.js').ParallaxModelPlacement[]} placements
 * @returns {() => void} Removes all nodes this mount created.
 */
export function mountParallaxModelsFromConfig(placements) {
    const mounted = [];

    for (const placement of placements) {
        const target = document.querySelector(placement.target);
        if (!target) {
            console.warn(`[parallax-models] Target not found: ${placement.target}`);
            continue;
        }

        for (const model of placement.models) {
            mounted.push(mountModel(target, model));
        }
    }

    return function unmountParallaxModels() {
        for (const node of mounted) {
            node.remove();
        }
    };
}

function mountModel(target, model) {
    const wrap = document.createElement('div');
    wrap.className = 'parallax-model-wrap';
    wrap.dataset.parallaxPlacement = model.id;
    wrap.dataset.parallax = '';
    wrap.dataset.enter = 'none';
    wrap.dataset.exit = 'none';

    setDataAttribute(wrap, 'speed', model.speed);
    setDataAttribute(wrap, 'floaterX', model.floaterX);
    setDataAttribute(wrap, 'floaterY', model.floaterY);

    const host = document.createElement('div');
    host.className = 'parallax-model-host';
    setDataAttribute(host, 'parallaxModel', model.src);
    setDataAttribute(host, 'modelFit', model.fit);
    setDataAttribute(host, 'modelRotateX', model.rotateX);
    setDataAttribute(host, 'modelRotateY', model.rotateY);
    setDataAttribute(host, 'modelRotateZ', model.rotateZ);

    if (model.hostWidth) {
        host.style.width = model.hostWidth;
    }

    if (model.zIndex !== undefined) {
        wrap.style.zIndex = String(model.zIndex);
    }

    wrap.append(host);
    target.append(wrap);
    return wrap;
}

function setDataAttribute(el, key, value) {
    if (value === undefined || value === null || value === '') return;
    el.dataset[key] = String(value);
}
