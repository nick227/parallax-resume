/** Keyframes for Web Animations API — names match portfolio panel animation names */
export const PANEL_ANIM_KEYFRAMES = {
    slideUpFade: [
        { opacity: 0, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'none' }
    ],
    revealRight: [
        { opacity: 0, transform: 'translateX(28px)' },
        { opacity: 1, transform: 'none' }
    ],
    floatIn: [
        { opacity: 0, transform: 'translateY(12px) scale(0.96)' },
        { opacity: 1, transform: 'none' }
    ],
    fadeScale: [
        { opacity: 0, transform: 'scale(0.92)' },
        { opacity: 1, transform: 'none' }
    ],
    rotateSoft: [
        { opacity: 0, transform: 'rotate(-4deg) translateY(16px)' },
        { opacity: 1, transform: 'none' }
    ],
    slideLeftFade: [
        { opacity: 0, transform: 'translateX(-28px)' },
        { opacity: 1, transform: 'none' }
    ],
    stackRise: [
        { opacity: 0, transform: 'translateY(40px) scale(0.88)' },
        { opacity: 1, transform: 'none' }
    ],
    contentPop: [
        { opacity: 0, transform: 'scale(0.85)' },
        { opacity: 1, transform: 'none' }
    ],
    panIn: [
        { opacity: 0, transform: 'translateX(-18%)' },
        { opacity: 1, transform: 'none' }
    ],
    imageReveal: [
        { opacity: 0, transform: 'scale(1.06)' },
        { opacity: 1, transform: 'none' }
    ],
    driftUp: [
        { opacity: 0, transform: 'translateY(36px)' },
        { opacity: 1, transform: 'none' }
    ],
    fadeLift: [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none' }
    ],
    timelineSweep: [
        { opacity: 0, transform: 'translateX(-22px) skewX(-2deg)' },
        { opacity: 1, transform: 'none' }
    ],
    gridPulse: [
        { opacity: 0, transform: 'scale(0.94)' },
        { opacity: 0.65, transform: 'scale(1.02)' },
        { opacity: 1, transform: 'none' }
    ],
    boardShuffle: [
        { opacity: 0, transform: 'rotate(3deg) translateY(10px)' },
        { opacity: 1, transform: 'none' }
    ],
    orbitIn: [
        { opacity: 0, transform: 'rotate(-8deg) scale(0.94)' },
        { opacity: 1, transform: 'none' }
    ],
    principleLock: [
        { opacity: 0, transform: 'scale(1.08)' },
        { opacity: 1, transform: 'none' }
    ],
    sparkDrift: [
        { opacity: 0, transform: 'translate(10px, 18px)' },
        { opacity: 1, transform: 'none' }
    ],
    terminalGlow: [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' }
    ],
    gallerySnap: [
        { opacity: 0, transform: 'scale(0.9)' },
        { opacity: 1, transform: 'none' }
    ]
};

export const PANEL_ANIM_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
