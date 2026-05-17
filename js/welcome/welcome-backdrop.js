import { WELCOME_SELECTORS } from '../constants/welcome-selectors.js';
import { portfolioPanels } from '../data/portfolio-panels.js';
import { clearWelcomeTone, syncWelcomeTone } from './welcome-tone.js';

export function applyBackdropPanel(backdrop, panel) {
    const welcomeEl = document.querySelector('#welcome-main');

    backdrop.style.transition = 'background-color 0.38s ease';
    backdrop.style.backgroundColor = panel.backdropStyle;
    welcomeEl?.style.setProperty('--welcome-backdrop-color', panel.backdropStyle);

    if (panel.backdropImage) {
        backdrop.style.setProperty('--backdrop-image', `url(${panel.backdropImage})`);
        backdrop.style.setProperty('--backdrop-size', panel.backdropSize ?? 'cover');
        backdrop.style.setProperty('--backdrop-position', panel.backdropPosition ?? 'center');
        backdrop.style.setProperty('--backdrop-image-opacity', panel.backdropImageOpacity ?? 1);
        backdrop.setAttribute('data-has-image', '');
        welcomeEl?.style.setProperty('--welcome-backdrop-image', `url(${panel.backdropImage})`);
        welcomeEl?.style.setProperty('--welcome-backdrop-size', panel.backdropSize ?? 'cover');
        welcomeEl?.style.setProperty('--welcome-backdrop-position', panel.backdropPosition ?? 'center');
        welcomeEl?.style.setProperty('--welcome-backdrop-image-opacity', panel.backdropImageOpacity ?? 1);
        welcomeEl?.setAttribute('data-has-backdrop-image', '');
    } else {
        backdrop.removeAttribute('data-has-image');
        welcomeEl?.style.removeProperty('--welcome-backdrop-image');
        welcomeEl?.removeAttribute('data-has-backdrop-image');
    }
}

export function restoreBackdropForActiveItem(backdrop) {
    const active = document.querySelector(`${WELCOME_SELECTORS.menuItem}.active`);
    if (active) {
        const key = active.dataset.key;
        const panel = portfolioPanels[key];
        if (panel) {
            applyBackdropPanel(backdrop, panel);
            syncWelcomeTone(panel);
            return;
        }
    }
    backdrop.style.transition = 'background-color 0.38s ease';
    backdrop.style.backgroundColor = '';
    backdrop.removeAttribute('data-has-image');
    const welcomeEl = document.querySelector('#welcome-main');
    welcomeEl?.style.removeProperty('--welcome-backdrop-color');
    welcomeEl?.style.removeProperty('--welcome-backdrop-image');
    welcomeEl?.style.removeProperty('--welcome-backdrop-size');
    welcomeEl?.style.removeProperty('--welcome-backdrop-position');
    welcomeEl?.style.removeProperty('--welcome-backdrop-image-opacity');
    welcomeEl?.removeAttribute('data-has-backdrop-image');
    clearWelcomeTone();
}
