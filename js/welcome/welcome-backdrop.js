import { WELCOME_SELECTORS } from '../constants/welcome-selectors.js';
import { portfolioPanels } from '../data/portfolio-panels.js';
import { clearWelcomeTone, syncWelcomeTone } from './welcome-tone.js';

export function applyBackdropPanel(backdrop, panel) {
    backdrop.style.transition = 'background-color 0.38s ease';
    backdrop.style.backgroundColor = panel.backdropStyle;
    if (panel.backdropImage) {
        backdrop.style.setProperty('--backdrop-image', `url(${panel.backdropImage})`);
        backdrop.style.setProperty('--backdrop-size', panel.backdropSize ?? 'cover');
        backdrop.style.setProperty('--backdrop-position', panel.backdropPosition ?? 'center');
        backdrop.style.setProperty('--backdrop-image-opacity', panel.backdropImageOpacity ?? 1);
        backdrop.setAttribute('data-has-image', '');
    } else {
        backdrop.removeAttribute('data-has-image');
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
    clearWelcomeTone();
}
