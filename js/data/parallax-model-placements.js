/**
 * Parallax 3D model placements. Each entry mounts one or more GLB floaters into a target container.
 *
 * @typedef {object} ParallaxModelDef
 * @property {string} id Unique id for this instance.
 * @property {string} src GLB path (e.g. ./3d/MODEL.glb).
 * @property {string} [floaterLeft] Base horizontal anchor (CSS length).
 * @property {string} [floaterTop] Base vertical anchor (CSS length).
 * @property {string} [floaterX] Horizontal transform offset (CSS length).
 * @property {string} [floaterY] Vertical transform offset (CSS length).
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
                floaterLeft: '2vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -1.02,
                fit: 1.15,
                rotateX: 0.9,
                rotateY: 0.79,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-2',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterLeft: '17vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -1,
                fit: 1.15,
                rotateX: 0.9,
                rotateY: 0.69,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-3',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterLeft: '36vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -2.33,
                fit: 1.15,
                rotateX: 0.9,
                rotateY: 0.59,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-4',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterLeft: '52vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -1.44,
                fit: 1.15,
                rotateX: 0.9,
                rotateY: 0.49,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-5',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterLeft: '68vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -1.55,
                fit: 1.15,
                rotateX: 0.9,
                rotateY: 0.39,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
            {
                id: 'coffee-6',
                src: './3d/STARBUCKS_COFFEE.glb',
                floaterLeft: '-14vw',
                floaterTop: '0',
                floaterX: '0',
                floaterY: '0',
                speed: -1.25,
                fit: 1.15,
                rotateX: 0.29,
                rotateY: 0.9,
                hostWidth: 'min(70rem, 105vw)',
                zIndex: 0,
            },
        ],
    },
];
