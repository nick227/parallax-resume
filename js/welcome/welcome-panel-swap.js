import { applyPanelContent } from './welcome-panel-content.js';
import { cancelElementAnimations, runPanelIntro } from './element-animations.js';

const IDLE_CLASS = 'idle';

const FADE_OUT_KEYFRAMES = [
    { opacity: 1 },
    { opacity: 0 }
];

const FADE_OUT_OPTIONS = Object.freeze({
    duration: 200,
    easing: 'ease-in',
    fill: 'forwards'
});

function fadePanelsOut(leftEl, rightEl) {
    return Promise.all([
        leftEl.animate(FADE_OUT_KEYFRAMES, FADE_OUT_OPTIONS).finished,
        rightEl.animate(FADE_OUT_KEYFRAMES, FADE_OUT_OPTIONS).finished
    ]);
}

function panelsAreVisuallyHidden(leftEl, rightEl) {
    if (leftEl.classList.contains(IDLE_CLASS) && rightEl.classList.contains(IDLE_CLASS)) {
        return true;
    }
    const lo = parseFloat(getComputedStyle(leftEl).opacity);
    const ro = parseFloat(getComputedStyle(rightEl).opacity);
    return lo < 0.02 && ro < 0.02;
}

export function swapWelcomePanels(leftEl, rightEl, panel) {
    cancelElementAnimations(leftEl);
    cancelElementAnimations(rightEl);
    leftEl.style.removeProperty('opacity');
    rightEl.style.removeProperty('opacity');

    const runIntro = () => {
        applyPanelContent(leftEl, rightEl, panel);
        leftEl.classList.remove(IDLE_CLASS);
        rightEl.classList.remove(IDLE_CLASS);
        leftEl.style.opacity = '0';
        rightEl.style.opacity = '0';
        void leftEl.offsetWidth;
        runPanelIntro(leftEl, panel.leftAnimation);
        runPanelIntro(rightEl, panel.rightAnimation);
    };

    if (panelsAreVisuallyHidden(leftEl, rightEl)) {
        runIntro();
        return;
    }

    fadePanelsOut(leftEl, rightEl).then(runIntro).catch(() => {});
}
