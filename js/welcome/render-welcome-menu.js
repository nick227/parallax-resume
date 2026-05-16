import { WELCOME_SELECTORS } from '../constants/welcome-selectors.js';
import { portfolioPanelKeys } from '../data/portfolio-panels.js';

export function renderWelcomeMenu(panels) {
    const ul = document.querySelector(WELCOME_SELECTORS.menuList);
    if (!ul) {
        return;
    }

    ul.replaceChildren();

    let index = 0;
    for (const id of portfolioPanelKeys) {
        const panel = panels[id];
        if (!panel) {
            continue;
        }
        index += 1;
        const li = document.createElement('li');
        li.dataset.key = id;
        li.style.setProperty('--i', String(index));
        li.textContent = panel.menuLabel;
        ul.appendChild(li);
    }
}
