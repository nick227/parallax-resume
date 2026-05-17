const AUTOPLAY_MS = 5000;

function getActiveIndex(menuItems) {
    const index = menuItems.findIndex((item) => item.classList.contains('active'));
    return index === -1 ? 0 : (index + 1) % menuItems.length;
}

function createAutoplayButton() {
    const button = document.createElement('button');
    button.className = 'welcome-autoplay';
    button.type = 'button';
    button.setAttribute('aria-label', 'Pause autoplay');
    button.setAttribute('aria-pressed', 'true');
    button.dataset.state = 'playing';
    button.style.setProperty('--welcome-autoplay-progress', '0deg');
    return button;
}

export function setupWelcomeAutoplay({ root, menuItems, onSelect }) {
    const items = Array.from(menuItems);

    if (!root || items.length === 0 || typeof onSelect !== 'function') {
        return;
    }

    let button = null;
    let frameId = 0;
    let cycleStart = 0;
    let nextIndex = getActiveIndex(items);
    let playing = false;
    let mounted = false;

    const setProgress = (progress) => {
        if (!button) {
            return;
        }
        button.style.setProperty('--welcome-autoplay-progress', `${Math.min(progress, 1) * 360}deg`);
    };

    const syncNextIndex = () => {
        nextIndex = getActiveIndex(items);
    };

    const pause = () => {
        if (!playing) {
            return;
        }

        playing = false;
        cancelAnimationFrame(frameId);
        frameId = 0;
        if (!button) {
            syncNextIndex();
            return;
        }
        button.dataset.state = 'paused';
        button.setAttribute('aria-label', 'Resume autoplay');
        button.setAttribute('aria-pressed', 'false');
        setProgress(0);
        syncNextIndex();
    };

    const tick = (now) => {
        if (!playing || !button) {
            return;
        }

        const elapsed = now - cycleStart;
        const progress = elapsed / AUTOPLAY_MS;
        setProgress(progress);

        if (elapsed >= AUTOPLAY_MS) {
            onSelect(items[nextIndex]);
            nextIndex = (nextIndex + 1) % items.length;
            cycleStart = now;
            setProgress(0);
        }

        frameId = requestAnimationFrame(tick);
    };

    const play = () => {
        if (playing || !button) {
            return;
        }

        playing = true;
        button.dataset.state = 'playing';
        button.setAttribute('aria-label', 'Pause autoplay');
        button.setAttribute('aria-pressed', 'true');
        syncNextIndex();

        const hasActive = items.some((item) => item.classList.contains('active'));
        if (!hasActive) {
            onSelect(items[0]);
            nextIndex = items.length > 1 ? 1 : 0;
        }

        cycleStart = performance.now();
        frameId = requestAnimationFrame(tick);
    };

    const mount = () => {
        if (mounted) {
            return;
        }

        mounted = true;
        button = createAutoplayButton();
        root.appendChild(button);

        button.addEventListener('click', (event) => {
            event.stopPropagation();
            if (playing) {
                pause();
                return;
            }
            play();
        });

        syncNextIndex();
        play();
    };

    const unmount = () => {
        if (!mounted) {
            return;
        }

        pause();
        mounted = false;
        button?.remove();
        button = null;
        syncNextIndex();
    };

    items.forEach((item, index) => {
        item.addEventListener('mouseenter', pause);

        item.addEventListener('click', () => {
            nextIndex = (index + 1) % items.length;
            pause();
        });
    });

    root.addEventListener('pointerdown', (event) => {
        if (!button || button.contains(event.target)) {
            return;
        }
        pause();
    }, { capture: true });

    root.addEventListener('keydown', (event) => {
        if (!button || event.target === button) {
            return;
        }
        pause();
    }, { capture: true });

    root.addEventListener('wheel', pause, { capture: true, passive: true });

    root.addEventListener('focusin', (event) => {
        if (!button || event.target === button) {
            return;
        }
        pause();
    });

    const observer = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
            mount();
            return;
        }

        unmount();
    }, { threshold: 0 });

    observer.observe(root);

    const { top, bottom } = root.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) {
        mount();
    }
}
