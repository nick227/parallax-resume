import { PANEL_ANIM_EASING, PANEL_ANIM_KEYFRAMES } from '../constants/panel-anim-keyframes.js';

export function cancelElementAnimations(el) {
    el.getAnimations().forEach((a) => a.cancel());
}

export function runPanelIntro(el, animDef) {
    const frames = PANEL_ANIM_KEYFRAMES[animDef.name] ?? PANEL_ANIM_KEYFRAMES.slideUpFade;
    const anim = el.animate(frames, {
        duration: animDef.duration,
        easing: PANEL_ANIM_EASING,
        fill: 'forwards',
        composite: 'replace'
    });
    anim.finished
        .then(() => {
            el.style.removeProperty('opacity');
        })
        .catch(() => {});
    return anim;
}
