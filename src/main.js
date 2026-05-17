import './input.css';
import { setupLayoutHome } from '../js/home/setup-layout-home.js';
import { setupShrinkingHeader } from '../js/header/setup-shrinking-header.js';
import { setupWelcomePage } from '../js/welcome/setup-welcome-page.js';

setupLayoutHome();
setupShrinkingHeader();
setupWelcomePage();

function bootDeferred() {
    const run = () => {
        void loadDeferredModules();
    };

    if ('requestIdleCallback' in window) {
        requestIdleCallback(run, { timeout: 2000 });
        return;
    }

    window.setTimeout(run, 0);
}

async function loadDeferredModules() {
    const [
        { setupCharacterNavigator },
        { setupParallax },
    ] = await Promise.all([
        import('../js/character-navigator/setup-character-navigator.js'),
        import('../js/parallax/setup-parallax.js'),
    ]);

    setupCharacterNavigator();
    setupParallax();
}

bootDeferred();
