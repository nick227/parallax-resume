import { characterAvatarSprite, characterConfig, characterTiming } from './character-config.js';
import {
    enableCharacterSprite,
    renderCharacterMessage,
    renderCharacterOptions,
    renderCharacterShell,
    setCharacterAction,
    setCharacterOptionsDisabled,
    setCharacterSpriteSpeed,
    setCharacterState
} from './character-render.js';
import { resolvePublicAssetUrl } from '../utils/asset-url.js';

const wait = (ms) => new Promise((resolve) => {
    window.setTimeout(resolve, ms);
});

function getSpriteSrc(sprite) {
    const src = resolvePublicAssetUrl(sprite.src);

    if (!sprite.version) {
        return src;
    }

    const separator = src.includes('?') ? '&' : '?';
    return `${src}${separator}v=${encodeURIComponent(sprite.version)}`;
}

function getMessageHoldMs(message) {
    const timed = characterTiming.minMessageHoldMs + (message.length * characterTiming.perCharacterMs);
    return Math.min(timed, characterTiming.maxMessageHoldMs);
}

function loadCharacterSprite(sprite) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const src = getSpriteSrc(sprite);
        image.addEventListener('load', () => resolve({ ...sprite, src }), { once: true });
        image.addEventListener('error', reject, { once: true });
        image.src = src;
    });
}

function shouldUseCharacterSprite() {
    const params = new URLSearchParams(window.location.search);
    return characterAvatarSprite.enabled && params.get('characterSprite') !== 'off';
}

function whenCharacterNearViewport(callback) {
    const section = document.getElementById('character-main');

    if (!section) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
            return;
        }

        observer.disconnect();
        callback();
    }, { rootMargin: '200px 0px' });

    observer.observe(section);
}

export function setupCharacterNavigator() {
    const root = document.querySelector('[data-character-mount]');

    if (!root) {
        return;
    }

    const elements = renderCharacterShell(root);
    if (shouldUseCharacterSprite()) {
        whenCharacterNearViewport(() => {
            loadCharacterSprite(characterAvatarSprite)
                .then((sprite) => enableCharacterSprite(elements, sprite))
                .catch(() => {});
        });
    }

    const state = {
        currentNodeId: characterConfig.startNode,
        isTalking: false
    };

    const enterNode = async (nodeId) => {
        const node = characterConfig.nodes[nodeId];

        if (!node || state.isTalking) {
            return;
        }

        state.currentNodeId = nodeId;
        state.isTalking = true;
        setCharacterState(elements, 'talking');
        setCharacterOptionsDisabled(elements, true);
        setCharacterAction(elements, node.action);
        setCharacterSpriteSpeed(elements, characterAvatarSprite, node.action);

        for (const message of node.messages) {
            await wait(characterTiming.messageEnterMs);
            renderCharacterMessage(elements, message);
            await wait(getMessageHoldMs(message));
            await wait(characterTiming.betweenMessagesMs);
        }

        renderCharacterOptions(elements, node.options, handleOptionSelect);
        await wait(characterTiming.buttonUnlockMs);
        state.isTalking = false;
        setCharacterState(elements, 'ready');
        setCharacterOptionsDisabled(elements, false);
    };

    const handleOptionSelect = (option, event) => {
        if (option.href) {
            return;
        }

        event.preventDefault();

        if (option.next) {
            enterNode(option.next);
            return;
        }

        if (option.action === 'restart') {
            enterNode(characterConfig.startNode);
        }
    };

    enterNode(characterConfig.startNode);
}
