import './input.css';
import { setupLayoutHome } from '../js/home/setup-layout-home.js';
import { setupShrinkingHeader } from '../js/header/setup-shrinking-header.js';

setupLayoutHome();
setupShrinkingHeader();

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
        { setupWelcomePage },
        { setupParallax },
    ] = await Promise.all([
        import('../js/character-navigator/setup-character-navigator.js'),
        import('../js/welcome/setup-welcome-page.js'),
        import('../js/parallax/setup-parallax.js'),
    ]);

    setupWelcomePage();
    setupCharacterNavigator();
    setupParallax();
}

bootDeferred();
