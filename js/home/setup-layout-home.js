const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const FADE_STEPS = [
    ['slow', 0.72],
    ['headline', 0.92],
    ['medium', 1.15],
    ['quick', 1.48],
    ['faster', 1.72],
];

export function setupLayoutHome() {
    const home = document.querySelector('.home');

    if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    let ticking = false;

    const updateScrollProgress = () => {
        const rect = home.getBoundingClientRect();
        const progress = clamp(-rect.top / (rect.height * 0.72), 0, 1.15);
        home.style.setProperty('--home-scroll', progress.toFixed(4));

        for (const [name, speed] of FADE_STEPS) {
            const fadeProgress = clamp(progress * speed, 0, 1);
            home.style.setProperty(`--home-fade-${name}`, (1 - fadeProgress).toFixed(4));
            home.style.setProperty(`--home-y-${name}`, `${(-88 * fadeProgress).toFixed(2)}px`);
            home.style.setProperty(`--home-scale-${name}`, (1 - (fadeProgress * 0.035)).toFixed(4));
        }

        const accentProgress = clamp(progress, 0, 1);
        home.style.setProperty('--home-accent-nick-y', `${(-180 * accentProgress).toFixed(2)}px`);
        home.style.setProperty('--home-accent-nick-x', `${(-22 * accentProgress).toFixed(2)}px`);
        home.style.setProperty('--home-accent-builder-y', `${(-230 * accentProgress).toFixed(2)}px`);
        home.style.setProperty('--home-accent-builder-x', `${(28 * accentProgress).toFixed(2)}px`);

        ticking = false;
    };

    const requestUpdate = () => {
        if (ticking) {
            return;
        }

        ticking = true;
        requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
}
