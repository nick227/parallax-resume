export function renderCharacterShell(root) {
    root.replaceChildren();

    const shell = document.createElement('div');
    shell.className = 'character-shell';
    shell.innerHTML = `
        <div class="character-stage" data-state="loading" aria-live="polite" aria-busy="true">
            <div class="character-avatar" data-action="idle" aria-hidden="true">
                <span class="face"></span>
            </div>
            <div class="character-output">
                <p></p>
            </div>
            <div class="character-options" aria-label="Character choices"></div>
        </div>
    `;

    root.appendChild(shell);

    return {
        shell,
        stage: shell.querySelector('.character-stage'),
        avatar: shell.querySelector('.character-avatar'),
        message: shell.querySelector('.character-output p'),
        options: shell.querySelector('.character-options')
    };
}

export function setCharacterState(elements, state) {
    elements.stage.dataset.state = state;
    elements.stage.setAttribute('aria-busy', state === 'talking' ? 'true' : 'false');
}

export function setCharacterAction(elements, action = 'idle') {
    elements.avatar.dataset.action = action;
}

export function enableCharacterSprite(elements, sprite) {
    elements.avatar.style.setProperty('--character-sprite-url', `url("${sprite.src}")`);
    elements.avatar.classList.add('sprite');
}

export function setCharacterSpriteSpeed(elements, sprite, action = 'idle') {
    const speed = sprite.speeds?.[action] ?? sprite.speeds?.idle;
    if (speed) {
        elements.avatar.style.setProperty('--character-sprite-duration', `${speed}ms`);
    }
}

const MESSAGE_FONT_STEPS = [
    [340, 'clamp(1.15rem, 3vw, 1.4rem)'],
    [260, 'clamp(1.35rem, 3.4vw, 1.75rem)'],
    [190, 'clamp(1.65rem, 4vw, 2.15rem)'],
    [130, 'clamp(2rem, 5vw, 2.65rem)'],
    [80, 'clamp(2.4rem, 6vw, 3.25rem)'],
    [40, 'clamp(3rem, 7vw, 4rem)'],
];

function updateFontSize(elements, message) {
    const length = String(message).length;
    const step = MESSAGE_FONT_STEPS.find(([min]) => length > min);
    elements.message.style.fontSize = step?.[1] ?? 'clamp(3.5rem, 8vw, 5rem)';
}

export function renderCharacterMessage(elements, message) {
    elements.message.textContent = message;
    updateFontSize(elements, message);
}

export function setCharacterOptionsDisabled(elements, disabled) {
    elements.options.querySelectorAll('button, a').forEach((optionEl) => {
        if (optionEl.tagName === 'A') {
            optionEl.setAttribute('aria-disabled', disabled ? 'true' : 'false');
            optionEl.tabIndex = disabled ? -1 : 0;
            return;
        }

        optionEl.disabled = disabled;
    });
}

export function renderCharacterOptions(elements, options, onSelect) {
    elements.options.replaceChildren();

    options.forEach((option) => {
        const optionEl = option.href ? document.createElement('a') : document.createElement('button');
        optionEl.className = 'character-option';
        optionEl.textContent = option.label;

        if (option.href) {
            optionEl.href = option.href;
        } else {
            optionEl.type = 'button';
        }

        if (option.target) {
            optionEl.target = option.target;
        }

        optionEl.addEventListener('click', (event) => {
            if (optionEl.getAttribute('aria-disabled') === 'true' || optionEl.disabled) {
                event.preventDefault();
                return;
            }

            onSelect(option, event);
        });

        elements.options.appendChild(optionEl);
    });
}
