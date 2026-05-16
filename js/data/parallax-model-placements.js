/**
 * Parallax 3D model placements. Each entry mounts one or more GLB floaters into a target container.
 *
 * @typedef {object} ParallaxModelDef
 * @property {string} id Unique id for this instance.
 * @property {string} src GLB path (e.g. ./3d/MODEL.glb).
 * @property {string} [floaterX] Horizontal anchor (CSS length).
 * @property {string} [floaterY] Vertical anchor (CSS length).
 * @property {number} [speed] Parallax speed on the wrap (default 0.5).
 * @property {number} [fit] In-frame scale multiplier (data-model-fit).
 * @property {number} [rotateX] Scroll rotation factor on X.
 * @property {number} [rotateY] Scroll rotation factor on Y.
 * @property {number} [rotateZ] Scroll rotation factor on Z.
 * @property {string} [hostWidth] CSS width for .parallax-model-host.
 * @property {number} [zIndex] Stacking order for overlapping floaters.
 *
 * @typedef {object} ParallaxModelPlacement
 * @property {string} target Container selector (e.g. #character-main).
 * @property {ParallaxModelDef[]} models Models to mount inside the target.
 */

/** @type {ParallaxModelPlacement[]} */
export const parallaxModelPlacements = [
    {
        target: '#character-main',
        models: [
            {
                id: 'coffee-1',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '4vw',
                floaterY: '68vh',
                speed: -1.12,
                fit: 1.05,
                rotateX: 0.15,
                rotateY: 2.1,
                hostWidth: 'clamp(5.5rem, 12vw, 10rem)',
                zIndex: 4,
            },
            {
                id: 'coffee-2',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '18vw',
                floaterY: '78vh',
                speed: -1.22,
                fit: 1.1,
                rotateX: 0.18,
                rotateY: 2.3,
                hostWidth: 'clamp(6rem, 13vw, 11rem)',
                zIndex: 5,
            },
            {
                id: 'coffee-3',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '34vw',
                floaterY: '86vh',
                speed: -1.33,
                fit: 1.15,
                rotateX: 0.2,
                rotateY: 2.5,
                hostWidth: 'clamp(6.5rem, 14vw, 12rem)',
                zIndex: 6,
            },
            {
                id: 'coffee-4',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '52vw',
                floaterY: '72vh',
                speed: -1.44,
                fit: 1.12,
                rotateX: 0.22,
                rotateY: 2.7,
                hostWidth: 'clamp(6rem, 13vw, 11rem)',
                zIndex: 5,
            },
            {
                id: 'coffee-5',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '68vw',
                floaterY: '82vh',
                speed: -1.55,
                fit: 1.08,
                rotateX: 0.19,
                rotateY: 2.4,
                hostWidth: 'clamp(5.75rem, 12.5vw, 10.5rem)',
                zIndex: 4,
            },
            {
                id: 'coffee-6',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '82vw',
                floaterY: '90vh',
                speed: -1.68,
                fit: 1.02,
                rotateX: 0.16,
                rotateY: 2.2,
                hostWidth: 'clamp(5.25rem, 11vw, 9.5rem)',
            },
        ],
    },
];
