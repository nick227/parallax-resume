import { WELCOME_SELECTORS } from '../constants/welcome-selectors.js';
import { portfolioPanels } from '../data/portfolio-panels.js';
import { renderWelcomeMenu } from './render-welcome-menu.js';
import { applyBackdropPanel } from './welcome-backdrop.js';
import { swapWelcomePanels } from './welcome-panel-swap.js';
import { setupWelcomeAutoplay } from './welcome-autoplay.js';
import { syncWelcomeTone } from './welcome-tone.js';

export function setupWelcomePage() {
    renderWelcomeMenu(portfolioPanels);

    const backdrop = document.querySelector(WELCOME_SELECTORS.layoutBackdrop);
    const leftEl = document.querySelector(WELCOME_SELECTORS.leftPanel);
    const rightEl = document.querySelector(WELCOME_SELECTORS.rightPanel);
    const menuItems = document.querySelectorAll(WELCOME_SELECTORS.menuItem);

    if (!backdrop || !leftEl || !rightEl || menuItems.length === 0) {
        return;
    }

    const hoverSelectsPanels = window.matchMedia('(hover: hover) and (pointer: fine)');

    const activateBackdropItem = (li, panel) => {
        document.querySelector(`${WELCOME_SELECTORS.menuItem}.active`)?.classList.remove('active');
        li.classList.add('active');
        menuItems.forEach((item) => { item.style.color = panel.menuFontColor; });
        applyBackdropPanel(backdrop, panel);
        syncWelcomeTone(panel);
    };

    const selectMenuItem = (li) => {
        const key = li.dataset.key;
        const panel = portfolioPanels[key];
        if (!panel) {
            return;
        }

        activateBackdropItem(li, panel);
        swapWelcomePanels(leftEl, rightEl, panel);
    };

    menuItems.forEach((li) => {
        li.addEventListener('mouseenter', () => {
            if (hoverSelectsPanels.matches) {
                selectMenuItem(li);
                return;
            }

            const key = li.dataset.key;
            const panel = portfolioPanels[key];
            if (panel) {
                activateBackdropItem(li, panel);
            }
        });

        li.addEventListener('click', () => {
            if (!hoverSelectsPanels.matches) {
                selectMenuItem(li);
            }
        });
    });

    setupWelcomeAutoplay({
        root: document.querySelector('#welcome-main'),
        menuItems,
        onSelect: selectMenuItem
    });
}
