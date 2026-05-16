/**
 * Create an isolated controller for shared backdrop color waypoints.
 *
 * @returns {{
 *   initParallaxBackdropWaypoints: Function,
 *   cacheWaypointPositions: Function,
 *   claimBackdrop: Function,
 *   releaseBackdrop: Function,
 *   updateBackdropColor: Function
 * }}
 */
export function createParallaxBackdropController() {
    let owned = false;
    let backdropEl = null;
    let waypoints = [];
    let lastTransition = '';
    let lastColor = '';

    /**
     * Initialize backdrop waypoints for this controller.
     *
     * @param {HTMLElement} backdrop Shared backdrop element.
     * @param {{ el: Element, color?: string, transitionMs?: number }[]} nextWaypoints
     */
    function initParallaxBackdropWaypoints(backdrop, nextWaypoints) {
        backdropEl = backdrop;
        waypoints = nextWaypoints
            .filter((waypoint) => waypoint.el)
            .map((waypoint) => ({
                el: waypoint.el,
                color: waypoint.color ?? '#000000',
                transitionMs: waypoint.transitionMs ?? 600,
                scrollCenter: 0,
            }));
    }

    /**
     * Cache waypoint center positions after layout changes.
     */
    function cacheWaypointPositions() {
        for (const wp of waypoints) {
            wp.scrollCenter = wp.el.getBoundingClientRect().top + window.scrollY + wp.el.offsetHeight / 2;
        }
    }

    /**
     * Let this controller update the shared backdrop.
     */
    function claimBackdrop() {
        owned = true;
        lastTransition = '';
        lastColor = '';
        if (backdropEl) backdropEl.removeAttribute('data-has-image');
    }

    /**
     * Stop this controller from updating the shared backdrop.
     */
    function releaseBackdrop() {
        owned = false;
    }

    /**
     * Update the backdrop color for the current scroll position.
     *
     * @param {number} scrollY Current vertical scroll position.
     */
    function updateBackdropColor(scrollY) {
        if (!owned || waypoints.length === 0 || !backdropEl) return;

        if (waypoints.length === 1) {
            applyWaypoint(waypoints[0]);
            return;
        }

        const viewCenter = scrollY + window.innerHeight / 2;
        const { prevWp, nextWp } = findWaypointSpan(viewCenter, waypoints);

        if (!nextWp) {
            const target = viewCenter < waypoints[0].scrollCenter ? waypoints[0] : prevWp;
            applyWaypoint(target);
            return;
        }

        const range = nextWp.scrollCenter - prevWp.scrollCenter;
        const t = range > 0 ? clamp01((viewCenter - prevWp.scrollCenter) / range) : 0;
        const transitionMs = t < 0.5 ? prevWp.transitionMs : nextWp.transitionMs;
        setBackdropColor(lerpHex(prevWp.color, nextWp.color, t), transitionMs);
    }

    function applyWaypoint(waypoint) {
        setBackdropColor(waypoint.color, waypoint.transitionMs);
    }

    function setBackdropColor(color, transitionMs) {
        const transition = `background-color ${transitionMs}ms ease`;

        if (transition !== lastTransition) {
            backdropEl.style.transition = transition;
            lastTransition = transition;
        }

        if (color !== lastColor) {
            backdropEl.style.backgroundColor = color;
            lastColor = color;
        }
    }

    return {
        initParallaxBackdropWaypoints,
        cacheWaypointPositions,
        claimBackdrop,
        releaseBackdrop,
        updateBackdropColor,
    };
}

function findWaypointSpan(viewCenter, list) {
    let prevWp = list[0];
    let nextWp = null;

    for (let i = 0; i < list.length - 1; i++) {
        if (viewCenter >= list[i].scrollCenter) {
            prevWp = list[i];
            nextWp = list[i + 1];
        }
    }

    return { prevWp, nextWp };
}

function clamp01(value) {
    return Math.max(0, Math.min(1, value));
}

function lerpHex(a, b, t) {
    const from = parseHex(a);
    const to = parseHex(b);

    if (!from || !to) {
        return t < 0.5 ? a : b;
    }

    return `rgb(${lerpChannel(from.r, to.r, t)}, ${lerpChannel(from.g, to.g, t)}, ${lerpChannel(from.b, to.b, t)})`;
}

function parseHex(hex) {
    if (!hex.startsWith('#') || hex.length !== 7) return null;

    return {
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16),
    };
}

function lerpChannel(a, b, t) {
    return Math.round(a + (b - a) * t);
}

const defaultBackdropController = createParallaxBackdropController();

/** @see createParallaxBackdropController */
export const initParallaxBackdropWaypoints = defaultBackdropController.initParallaxBackdropWaypoints;
/** @see createParallaxBackdropController */
export const cacheWaypointPositions = defaultBackdropController.cacheWaypointPositions;
/** @see createParallaxBackdropController */
export const claimBackdrop = defaultBackdropController.claimBackdrop;
/** @see createParallaxBackdropController */
export const releaseBackdrop = defaultBackdropController.releaseBackdrop;
/** @see createParallaxBackdropController */
export const updateBackdropColor = defaultBackdropController.updateBackdropColor;
