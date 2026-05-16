import { registerScrollCallback } from '../parallax/parallax-engine.js';

const HEADER_SELECTOR = '[data-shrinking-header]';
const REDUCED_CLASS = 'reduced';
const HEADER_CONTROLLER_KEY = '__portfolioShrinkingHeaderDestroy';

export function setupShrinkingHeader() {
    window[HEADER_CONTROLLER_KEY]?.();

    const headerEl = document.querySelector(HEADER_SELECTOR);
    if (!headerEl) return () => {};

    let lastScrollY = window.scrollY;

    const resetScrollReference = () => {
        lastScrollY = window.scrollY;
    };

    headerEl.classList.remove(REDUCED_CLASS);
    requestAnimationFrame(resetScrollReference);
    window.addEventListener('load', resetScrollReference, { once: true });

    const handleScroll = (scrollY) => {
        const delta = scrollY - lastScrollY;
        lastScrollY = scrollY;

        if (delta === 0) return;

        headerEl.classList.toggle(REDUCED_CLASS, delta > 0);
    };

    const unregisterScroll = registerScrollCallback(handleScroll);

    const destroy = () => {
        unregisterScroll();
        window.removeEventListener('load', resetScrollReference);
        headerEl.classList.remove(REDUCED_CLASS);
        if (window[HEADER_CONTROLLER_KEY] === destroy) {
            delete window[HEADER_CONTROLLER_KEY];
        }
    };

    window[HEADER_CONTROLLER_KEY] = destroy;

    return destroy;
}
