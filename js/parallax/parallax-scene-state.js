const PRESET_KEYS = {
    enter: { up: 'enterUp', down: 'enterDown' },
    exit: { up: 'exitUp', down: 'exitDown' },
};

/**
 * Build scene state records and apply their initial exited state.
 *
 * @param {Element[]} sceneEls Scene elements.
 * @param {object} config Parallax setup config.
 * @returns {object[]} Stateful scene records consumed by `createSceneStateUpdater`.
 */
export function buildAndInitializeSceneStates(sceneEls, config) {
    return sceneEls.map((el) => {
        const scene = {
            el,
            entered: false,
            items: collectAnimationItems(el, config.animationSelector),
            boundary: readUnitInterval(el.dataset.parallaxBoundary, config.stateBoundary),
            hysteresis: readUnitInterval(el.dataset.parallaxHysteresis, config.stateHysteresis),
            enterPreset: el.dataset.enter ?? config.enterPreset,
            exitPreset: el.dataset.exit ?? config.exitPreset,
        };

        applySceneState(scene, 'exited', 'down');
        return scene;
    });
}

/**
 * Create a scroll callback that updates all scene records.
 *
 * @param {object[]} sceneStates Stateful scene records.
 * @returns {(scrollY: number) => void} Scroll callback.
 */
export function createSceneStateUpdater(sceneStates) {
    let lastScrollY = window.scrollY;

    return (scrollY) => {
        const direction = scrollY >= lastScrollY ? 'down' : 'up';
        lastScrollY = scrollY;

        for (const scene of sceneStates) {
            updateSceneState(scene, direction);
        }
    };
}

function updateSceneState(scene, direction) {
    const metrics = getSceneMetrics(scene);

    if (direction === 'down') {
        updateSceneOnScrollDown(scene, direction, metrics);
        return;
    }

    updateSceneOnScrollUp(scene, direction, metrics);
}

function getSceneMetrics(scene) {
    const rect = scene.el.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    return {
        rect,
        enterY: viewportHeight * scene.boundary,
        exitY: viewportHeight * Math.max(0, scene.boundary - scene.hysteresis),
    };
}

function updateSceneOnScrollDown(scene, direction, { rect, enterY, exitY }) {
    if (!scene.entered && rect.top <= enterY) {
        applySceneState(scene, 'entered', direction);
        return;
    }

    if (scene.entered && rect.bottom <= exitY) {
        applySceneState(scene, 'exited', direction);
    }
}

function updateSceneOnScrollUp(scene, direction, { rect, enterY, exitY }) {
    if (!scene.entered && rect.bottom >= exitY) {
        applySceneState(scene, 'entered', direction);
        return;
    }

    if (scene.entered && rect.top >= enterY) {
        applySceneState(scene, 'exited', direction);
    }
}

function applySceneState(scene, state, direction) {
    scene.entered = state === 'entered';
    scene.el.dataset.parallaxState = state;
    scene.el.dataset.parallaxDirection = direction;

    if (scene.entered) {
        scene.el.dataset.entered = '';
        applyItemAnimations(scene, 'enter', direction);
        return;
    }

    delete scene.el.dataset.entered;
    applyItemAnimations(scene, 'exit', direction);
}

function collectAnimationItems(sceneEl, animationSelector) {
    return Array.from(sceneEl.querySelectorAll(animationSelector));
}

function applyItemAnimations(scene, phase, direction) {
    for (const item of scene.items) {
        const preset = resolveAnimationPreset(item, scene, phase, direction);
        applyAnimationVars(item);
        item.dataset.parallaxPhase = phase;
        item.dataset.parallaxAnimation = preset;
        item.dataset.parallaxDirection = direction;
    }
}

function resolveAnimationPreset(item, scene, phase, direction) {
    const directionalKey = PRESET_KEYS[phase][direction];
    const phaseKey = phase;

    return item.dataset[directionalKey]
        ?? item.dataset[phaseKey]
        ?? scene.el.dataset[directionalKey]
        ?? (phase === 'enter' ? scene.enterPreset : scene.exitPreset);
}

function applyAnimationVars(item) {
    setOptionalStyleVar(item, 'parallaxDuration', '--parallax-duration');
    setOptionalStyleVar(item, 'parallaxDelay', '--parallax-delay');
    setOptionalStyleVar(item, 'parallaxTravel', '--parallax-travel');
}

function setOptionalStyleVar(item, datasetKey, cssVar) {
    const value = item.dataset[datasetKey];
    if (value) item.style.setProperty(cssVar, value);
}

function readUnitInterval(value, fallback) {
    const parsed = parseFloat(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.max(0, Math.min(1, parsed));
}
