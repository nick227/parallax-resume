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
                floaterY: '60vh',
                speed: -1.02,
                fit: 0.95,
                rotateX: 0.12,
                rotateY: 0.45,
                hostWidth: 'clamp(5.5rem, 12vw, 10rem)',
                zIndex: 4,
            },
            {
                id: 'coffee-2',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '2vw',
                floaterY: '70vh',
                speed: -1,
                fit: 0.96,
                rotateX: 0.12,
                rotateY: 0.35,
                hostWidth: 'clamp(6rem, 13vw, 11rem)',
                zIndex: 5,
            },
            {
                id: 'coffee-3',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '36vw',
                floaterY: '50vh',
                speed: -2.33,
                fit: 0.94,
                rotateX: 0.1,
                rotateY: 0.5,
                hostWidth: 'clamp(6.5rem, 14vw, 12rem)',
                zIndex: 6,
            },
            {
                id: 'coffee-4',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '52vw',
                floaterY: '82vh',
                speed: -1.44,
                fit: 0.95,
                rotateX: 0.14,
                rotateY: 0.48,
                hostWidth: 'clamp(6rem, 13vw, 11rem)',
                zIndex: 5,
            },
            {
                id: 'coffee-5',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '68vw',
                floaterY: '62vh',
                speed: -1.55,
                fit: 0.97,
                rotateX: 0.11,
                rotateY: 0.32,
                hostWidth: 'clamp(5.75rem, 12.5vw, 10.5rem)',
                zIndex: 4,
            },
            {
                id: 'coffee-6',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '1vw',
                floaterY: '85vh',
                speed: -1.68,
                fit: 0.98,
                rotateX: 0.1,
                rotateY: 0.4,
                hostWidth: 'clamp(5.25rem, 11vw, 9.5rem)',
                zIndex: 3,
            },
        ],
    },
];
