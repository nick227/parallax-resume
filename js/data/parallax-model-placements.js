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
                fit: 1.05,
                rotateX: 0.9,
                rotateY: 0.9,
                hostWidth: 'min(28rem, 42vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-2',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '2vw',
                floaterY: '70vh',
                speed: -1,
                fit: 1.1,
                rotateX: 0.9,
                rotateY: 0.59,
                hostWidth: 'min(28rem, 42vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-3',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '36vw',
                floaterY: '50vh',
                speed: -2.33,
                fit: 1.15,
                rotateX: 0.2,
                rotateY: 0.9,
                hostWidth: 'min(30rem, 44vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-4',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '52vw',
                floaterY: '82vh',
                speed: -1.44,
                fit: 1.12,
                rotateX: 0.22,
                rotateY: 0.9,
                hostWidth: 'min(28rem, 42vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-5',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '68vw',
                floaterY: '62vh',
                speed: -1.55,
                fit: 1.08,
                rotateX: 0.19,
                rotateY: 0.39,
                hostWidth: 'min(28rem, 42vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-6',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterX: '1vw',
                floaterY: '85vh',
                speed: -1.68,
                fit: 1.02,
                rotateX: 0.16,
                rotateY: 0.49,
                hostWidth: 'min(26rem, 40vw)',
                zIndex: 0,
            },
        ],
    },
];
