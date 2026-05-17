import { parallaxModelPlacements } from '../data/parallax-model-placements.js';
import { createParallaxEngine } from './parallax-engine.js';
import { createParallaxBackdropController } from './parallax-backdrop.js';
import { buildAndInitializeSceneStates, createSceneStateUpdater } from './parallax-scene-state.js';
import { mountParallaxModelsFromConfig } from './mount-parallax-models.js';
import { restoreBackdropForActiveItem } from '../welcome/welcome-backdrop.js';

const DEFAULTS = {
    rootSelector: '.layout-parallax, [data-parallax-root]',
    sceneSelector: '[data-parallax-scene]',
    itemSelector: '[data-parallax]',
    backdropSelector: '.layout-backdrop',
    backdropWaypointSelector: '[data-backdrop-color]',
    welcomeSelector: '.layout-welcome',
    animationSelector: '[data-parallax], [data-enter], [data-exit]',
    modelSelector: '[data-parallax-model]',
    // Trigger when the scene reaches 55% of the viewport height.
    stateBoundary: 0.55,
    // Use an 8% buffer to avoid enter/exit flicker around the trigger line.
    stateHysteresis: 0.08,
    enterPreset: 'fade-up',
    exitPreset: 'fade-down',
};

/**
 * Wire parallax motion, scene states, and optional backdrop behavior for DOM roots.
 *
 * @param {object} [options]
 * @param {string} [options.rootSelector] Root selector to scan.
 * @param {string} [options.sceneSelector] Scene selector for stateful sections.
 * @param {string} [options.itemSelector] Moving item selector.
 * @param {object} [options.engine] Optional parallax engine instance.
 * @param {object} [options.backdropController] Optional backdrop controller instance.
 * @returns {(() => void)|undefined} Destroy function when roots are found.
 */
export function setupParallax(options = {}) {
    const config = { ...DEFAULTS, ...options };
    const placements = config.modelPlacements ?? parallaxModelPlacements;
    const roots = Array.from(document.querySelectorAll(config.rootSelector));
    const backdropEl = document.querySelector(config.backdropSelector);
    const welcomeEl = document.querySelector(config.welcomeSelector);

    if (roots.length === 0) return;

    const unmountConfiguredModels = placements.length > 0
        ? mountParallaxModelsFromConfig(placements)
        : () => {};
    const engine = config.engine ?? createParallaxEngine(config.engineOptions);
    const backdropController = config.backdropController ?? createParallaxBackdropController();
    const sceneEls = collectScenes(roots, config.sceneSelector);
    const backdropWaypoints = collectBackdropWaypoints(roots, config.backdropWaypointSelector);
    const hasBackdrop = Boolean(backdropEl && backdropWaypoints.length > 0);
    const unregisterBackdropScroll = hasBackdrop
        ? engine.registerScrollCallback(backdropController.updateBackdropColor)
        : () => {};
    const sceneStates = buildAndInitializeSceneStates(sceneEls, config);
    const updateSceneStates = createSceneStateUpdater(sceneStates);
    const unregisterSceneStates = sceneStates.length > 0
        ? engine.registerScrollCallback(updateSceneStates)
        : () => {};
    let isDestroyed = false;
    let destroyParallaxModels = () => {};

    if (hasParallaxModels(roots, config.modelSelector)) {
        void import('./parallax-models.js').then(({ setupParallaxModels }) => {
            if (isDestroyed) return;

            const destroyModels = setupParallaxModels({
                roots,
                engine,
                selector: config.modelSelector,
            });

            destroyParallaxModels = destroyModels;
        });
    }

    if (hasBackdrop) {
        backdropController.initParallaxBackdropWaypoints(backdropEl, backdropWaypoints);
    }

    requestAnimationFrame(() => {
        if (isDestroyed) return;

        if (hasBackdrop) backdropController.cacheWaypointPositions();
        for (const root of roots) {
            registerRootItems(root, roots, config, engine);
        }
        engine.cacheScenePositions();
    });

    updateSceneStates(window.scrollY);

    const resizeObserver = new ResizeObserver(() => {
        if (isDestroyed) return;

        engine.cacheScenePositions();
        if (hasBackdrop) backdropController.cacheWaypointPositions();
        updateSceneStates(window.scrollY);
    });
    roots.forEach((root) => resizeObserver.observe(root));

    const backdropObserver = hasBackdrop
        ? createBackdropObserver(backdropEl, welcomeEl, backdropWaypoints, backdropController)
        : null;

    return function destroy() {
        isDestroyed = true;
        resizeObserver.disconnect();
        backdropObserver?.disconnect();
        unregisterBackdropScroll();
        unregisterSceneStates();
        destroyParallaxModels();
        unmountConfiguredModels();
        engine.destroyParallax();
    };
}

function hasParallaxModels(roots, selector) {
    return roots.some((root) => root.matches(selector) || root.querySelector(selector));
}

function createBackdropObserver(backdropEl, welcomeEl, backdropWaypoints, backdropController) {
    const visibleBackdropRoots = new Set();
    const observer = new IntersectionObserver((entries) => {
        syncVisibleBackdropRoots(entries, visibleBackdropRoots);
        handleBackdropVisibility(visibleBackdropRoots, backdropEl, welcomeEl, backdropController);
    }, { threshold: 0.05 });

    backdropWaypoints.forEach((waypoint) => observer.observe(waypoint.el));
    return observer;
}

function syncVisibleBackdropRoots(entries, visibleBackdropRoots) {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            visibleBackdropRoots.add(entry.target);
        } else {
            visibleBackdropRoots.delete(entry.target);
        }
    }
}

function handleBackdropVisibility(visibleBackdropRoots, backdropEl, welcomeEl, backdropController) {
    if (visibleBackdropRoots.size > 0) {
        backdropController.claimBackdrop();
        backdropController.updateBackdropColor(window.scrollY);
        return;
    }

    backdropController.releaseBackdrop();
    if (welcomeEl && isElementInViewport(welcomeEl)) {
        restoreBackdropForActiveItem(backdropEl);
    }
}

function collectScenes(roots, sceneSelector) {
    return collectElements(roots, sceneSelector);
}

function collectBackdropWaypoints(roots, selector) {
    return collectElements(roots, selector, buildBackdropWaypoint);
}

function buildBackdropWaypoint(el) {
    return {
        el,
        color: el.dataset.backdropColor,
        transitionMs: readFiniteNumber(el.dataset.backdropTransition, 600),
    };
}

function collectElements(roots, selector, mapper = (el) => el) {
    const results = new Set();

    for (const root of roots) {
        if (root.matches(selector)) results.add(mapper(root));

        for (const el of root.querySelectorAll(selector)) {
            results.add(mapper(el));
        }
    }

    return Array.from(results);
}

function registerRootItems(root, roots, config, engine) {
    for (const item of collectElements([root], config.itemSelector)) {
        registerItem(item, roots, config, engine);
    }
}

function registerItem(el, roots, config, engine) {
    if (el.hasAttribute('data-parallax-model')) return;

    applyFloaterVars(el);
    engine.registerParallaxItem(el, {
        axis: el.getAttribute('data-axis') ?? 'y',
        sceneEl: findSceneEl(el, roots, config.sceneSelector),
    });
}

function findSceneEl(el, roots, sceneSelector) {
    const scene = el.closest(sceneSelector);
    if (scene) return scene;
    return roots.find((root) => root.contains(el)) ?? null;
}

function applyFloaterVars(el) {
    setOptionalStyleVarFromAttr(el, 'data-floater-left', '--floater-left');
    setOptionalStyleVarFromAttr(el, 'data-floater-top', '--floater-top');
    setOptionalStyleVarFromAttr(el, 'data-floater-x', '--floater-x');
    setOptionalStyleVarFromAttr(el, 'data-floater-y', '--floater-y');
    setOptionalStyleVar(el, 'floaterZ', '--floater-z');
    setOptionalStyleVar(el, 'floaterRotateX', '--floater-rotate-x');
    setOptionalStyleVar(el, 'floaterRotateY', '--floater-rotate-y');
    setOptionalStyleVar(el, 'floaterRotateZ', '--floater-rotate-z');
    setOptionalStyleVar(el, 'floaterScale', '--floater-scale');
}

function setOptionalStyleVar(item, datasetKey, cssVar) {
    const value = item.dataset[datasetKey];
    if (value) item.style.setProperty(cssVar, value);
}

function setOptionalStyleVarFromAttr(item, attr, cssVar) {
    const value = item.getAttribute(attr);
    if (value) item.style.setProperty(cssVar, value);
}

function readFiniteNumber(value, fallback) {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
}
