const DEFAULT_ROOT_MARGIN = '200px 0px 200px 0px';
const DEFAULT_XY_MULTIPLIER = 0.4;

/**
 * Create an isolated parallax engine instance.
 *
 * The default exports at the bottom of this module use one shared instance for
 * existing app code. New callers can use this factory when they need an
 * independent item registry, observer, and scroll callback set.
 *
 * @param {object} [options]
 * @param {string} [options.rootMargin] IntersectionObserver root margin for active scenes/items.
 * @param {number} [options.xyMultiplier] Horizontal multiplier for `data-axis="xy"` motion.
 * @returns {{
 *   registerParallaxItem: Function,
 *   registerScrollCallback: Function,
 *   cacheScenePositions: Function,
 *   destroyParallax: Function
 * }}
 */
export function createParallaxEngine({
    rootMargin = DEFAULT_ROOT_MARGIN,
    xyMultiplier = DEFAULT_XY_MULTIPLIER,
} = {}) {
    const items = [];
    const itemsByObservedElement = new Map();
    const sceneMetrics = new Map();
    const scrollCallbacks = new Set();
    let rafId = null;
    let itemObserver = null;
    let isListening = false;
    let lastScrollY = window.scrollY;
    let forceNextTick = true;

    /**
     * Register one element for scroll-relative movement.
     *
     * @param {Element} el Element to transform.
     * @param {object} [options]
     * @param {number} [options.speed=0.5] Relative scroll speed. Values below 1 move opposite scroll.
     * @param {'x'|'y'|'xy'} [options.axis='y'] Movement axis.
     * @param {Element|null} [options.sceneEl=null] Scene used for position calculations and visibility.
     */
    function registerParallaxItem(el, { axis = 'y', sceneEl = null } = {}) {
        const normalizedAxis = normalizeAxis(axis);
        const entry = {
            el,
            speed: readItemSpeed(el),
            axis: normalizedAxis,
            sceneEl,
            sceneTop: 0,
            sceneHeight: 0,
            spanTop: 0,
            spanHeight: 0,
            itemCenterOffset: 0,
            useItemCenter: el.classList.contains('parallax-model-wrap')
                || el.classList.contains('parallax-floater')
                || el.classList.contains('side-scroll-effect'),
            fullWidthSpan: readFullWidthSpan(el, normalizedAxis),
            active: false,
        };
        const observedEl = sceneEl ?? el;

        ensureItemObserver();
        const observedItems = itemsByObservedElement.get(observedEl) ?? [];
        observedItems.push(entry);
        itemsByObservedElement.set(observedEl, observedItems);
        itemObserver.observe(observedEl);
        items.push(entry);
        startListening();
        requestTick(true);
    }

    /**
     * Register a callback that runs when scroll position changes.
     *
     * @param {(scrollY: number) => void} fn Callback invoked with `window.scrollY`.
     * @returns {() => void} Unregister callback.
     */
    function registerScrollCallback(fn) {
        if (typeof fn !== 'function') return () => {};

        scrollCallbacks.add(fn);
        startListening();
        requestTick(true);

        return () => {
            scrollCallbacks.delete(fn);
            stopIfIdle();
        };
    }

    /**
     * Cache scene top/height metrics for registered parallax items.
     *
     * Call after layout changes or resizes so the engine can avoid repeated
     * geometry reads during scroll ticks.
     */
    function cacheScenePositions() {
        sceneMetrics.clear();

        for (const item of items) {
            if (item.sceneEl) {
                let metrics = sceneMetrics.get(item.sceneEl);
                if (!metrics) {
                    metrics = {
                        top: item.sceneEl.getBoundingClientRect().top + window.scrollY,
                        height: item.sceneEl.offsetHeight,
                    };
                    sceneMetrics.set(item.sceneEl, metrics);
                }

                item.sceneTop = metrics.top;
                item.sceneHeight = metrics.height;
                item.itemCenterOffset = item.useItemCenter
                    ? getItemCenterOffset(item, metrics.top)
                    : metrics.height / 2;
            }

            if (item.fullWidthSpan) {
                const spanEl = item.el.closest('.side-scroll-effect-container') ?? item.sceneEl;
                if (spanEl) {
                    const spanRect = spanEl.getBoundingClientRect();
                    item.spanTop = spanRect.top + window.scrollY;
                    item.spanHeight = Math.max(1, spanEl.offsetHeight);
                }
            }
        }

        requestTick(true);
    }

    /**
     * Disconnect observers, remove listeners, and clear this engine instance.
     */
    function destroyParallax() {
        itemObserver?.disconnect();
        itemObserver = null;
        items.length = 0;
        itemsByObservedElement.clear();
        sceneMetrics.clear();
        scrollCallbacks.clear();
        stopListening();
        if (rafId != null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function ensureItemObserver() {
        if (itemObserver) return;

        itemObserver = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                const observedItems = itemsByObservedElement.get(entry.target);
                if (!observedItems) continue;

                for (const item of observedItems) {
                    item.active = entry.isIntersecting;
                }
            }

            requestTick(true);
        }, { rootMargin, threshold: 0 });
    }

    function startListening() {
        if (isListening) return;

        window.addEventListener('scroll', requestTick, { passive: true });
        isListening = true;
    }

    function stopIfIdle() {
        if (items.length === 0 && scrollCallbacks.size === 0) {
            stopListening();
        }
    }

    function stopListening() {
        if (!isListening) return;

        window.removeEventListener('scroll', requestTick);
        isListening = false;
    }

    function requestTick(force = false) {
        forceNextTick ||= force === true;
        if (rafId == null) rafId = requestAnimationFrame(tick);
    }

    function tick() {
        rafId = null;

        const currentScrollY = window.scrollY;
        if (!forceNextTick && currentScrollY === lastScrollY) {
            return;
        }

        forceNextTick = false;
        lastScrollY = currentScrollY;
        updateParallaxItems(currentScrollY);

        for (const callback of scrollCallbacks) {
            callback(currentScrollY);
        }
    }

    function updateParallaxItems(scrollY) {
        const halfVh = window.innerHeight / 2;

        for (const item of items) {
            if (!item.active) continue;

            if (item.axis === 'x' && item.fullWidthSpan) {
                item.el.style.transform = `translateX(${computeViewportWidthTranslateX(item, scrollY)}px)`;
                continue;
            }

            const speed = item.speed;
            const itemCenter = item.useItemCenter
                ? item.sceneTop + item.itemCenterOffset
                : item.sceneTop + item.sceneHeight / 2;
            const relativeY = scrollY + halfVh - itemCenter;
            const offset = relativeY * (speed - 1);

            if (item.axis === 'x') {
                item.el.style.transform = buildParallaxTransform(item, `translateX(${offset}px)`);
            } else if (item.axis === 'xy') {
                item.el.style.transform = buildParallaxTransform(item, `translate(${offset * xyMultiplier}px, ${offset}px)`);
            } else {
                item.el.style.transform = buildParallaxTransform(item, `translateY(${offset}px)`);
            }
        }
    }

    return {
        registerParallaxItem,
        registerScrollCallback,
        cacheScenePositions,
        destroyParallax,
    };
}

function buildParallaxTransform(item, scrollTransform) {
    if (!item.el.classList.contains('parallax-model-wrap')) return scrollTransform;

    return [
        'translate3d(var(--floater-x, 0), var(--floater-y, 0), var(--floater-z, 0))',
        scrollTransform,
        'rotateX(var(--floater-rotate-x, 0deg))',
        'rotateY(var(--floater-rotate-y, 0deg))',
        'rotateZ(var(--floater-rotate-z, 0deg))',
        'scale(var(--floater-scale, 1))',
    ].join(' ');
}

function getItemCenterOffset(item, sceneTop) {
    const previousTransform = item.el.style.transform;
    if (previousTransform) item.el.style.transform = '';

    const rect = item.el.getBoundingClientRect();
    const itemTop = rect.top + window.scrollY;

    if (previousTransform) item.el.style.transform = previousTransform;

    return itemTop - sceneTop + rect.height / 2;
}

function readFiniteNumber(value, fallback) {
    const parsed = typeof value === 'number' ? value : parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function readItemSpeed(el) {
    return readFiniteNumber(el.getAttribute('data-speed'), 0.5);
}

function readFullWidthSpan(el, axis) {
    if (axis !== 'x') return false;

    const span = el.getAttribute('data-parallax-span');
    if (span === 'viewport') return true;
    if (span === 'speed') return false;

    return el.classList.contains('side-scroll-effect');
}

/**
 * Map scroll through the span band so translateX ends with the element's left edge at viewport x=0.
 *
 * @param {object} item
 * @param {number} scrollY
 */
function computeViewportWidthTranslateX(item, scrollY) {
    const spanTop = item.spanTop || item.sceneTop;
    const spanHeight = item.spanHeight || item.sceneHeight;
    const scrollRange = Math.max(1, spanHeight + window.innerHeight);
    const progress = clamp((scrollY + window.innerHeight - spanTop) / scrollRange, 0, 1);
    const travel = measureXTravelPx(item);

    return -progress * travel;
}

/**
 * Pixels from the element's rest position (translateX 0) to viewport x=0.
 * Uses current layout left so `left: 100%`, padding, and scroll position stay accurate.
 *
 * @param {object} item
 */
function measureXTravelPx(item) {
    const transform = item.el.style.transform;
    const matrix = new DOMMatrixReadOnly(transform === '' ? 'none' : transform);
    const translateX = matrix.m41;
    const viewportLeft = item.el.getBoundingClientRect().left - translateX;

    return Math.max(0, viewportLeft);
}

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function normalizeAxis(axis) {
    return axis === 'x' || axis === 'xy' ? axis : 'y';
}

const defaultEngine = createParallaxEngine();

/** @see createParallaxEngine */
export const registerParallaxItem = defaultEngine.registerParallaxItem;
/** @see createParallaxEngine */
export const registerScrollCallback = defaultEngine.registerScrollCallback;
/** @see createParallaxEngine */
export const cacheScenePositions = defaultEngine.cacheScenePositions;
/** @see createParallaxEngine */
export const destroyParallax = defaultEngine.destroyParallax;
