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
        if (!target) continue;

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

    setDataAttr(wrap, 'data-speed', model.speed);
    setDataAttr(wrap, 'data-floater-left', model.floaterLeft);
    setDataAttr(wrap, 'data-floater-top', model.floaterTop);
    setDataAttr(wrap, 'data-floater-x', model.floaterX);
    setDataAttr(wrap, 'data-floater-y', model.floaterY);

    const host = document.createElement('div');
    host.className = 'parallax-model-host';
    setDataAttr(host, 'data-parallax-model', model.src);
    setDataAttr(host, 'data-model-fit', model.fit);
    setDataAttr(host, 'data-model-rotate-x', model.rotateX);
    setDataAttr(host, 'data-model-rotate-y', model.rotateY);
    setDataAttr(host, 'data-model-rotate-z', model.rotateZ);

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

function setDataAttr(el, name, value) {
    if (value === undefined || value === null || value === '') return;
    el.setAttribute(name, String(value));
}
