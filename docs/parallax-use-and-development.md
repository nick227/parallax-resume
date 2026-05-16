# Parallax Use And Development

This document describes the current parallax system: how to use it in static HTML, how the scroll state works, and how to extend it safely.

## Mental Model

The parallax system has three independent jobs:

- Move elements at scroll-relative speeds.
- Toggle entry and exit animation states when a scene crosses a viewport boundary.
- Optionally claim the shared `.layout-backdrop` and transition its color.

A section can use all three, or only the pieces it needs.

## Files

- `js/parallax/setup-parallax.js`
  Coordinates DOM scanning, scene state, animation presets, and optional backdrop ownership.

- `js/parallax/parallax-engine.js`
  Applies scroll-based transforms to `[data-parallax]` elements.

- `js/parallax/parallax-backdrop.js`
  Controls backdrop waypoints for sections with `data-backdrop-color`.

- `src/css/parallax.css`
  Defines layout helpers and animation presets.

- `src/css/parallax-floaters.css`
  Defines reusable floater presentation, anchors, and future 3D floater styles.

## Basic Example

```html
<section
    class="layout-parallax"
    data-parallax-scene
    data-parallax-boundary="0.55"
    data-parallax-hysteresis="0.08"
    data-enter="fade-up"
    data-exit="fade-down"
    data-backdrop-color="#0b0f1a"
    data-backdrop-transition="600"
>
    <div class="parallax-up">
        <h2 data-parallax data-speed="0.55">NICHOLAS JAY RIOS</h2>
        <h2 data-parallax data-speed="0.55">ENGINEERING</h2>
        <p data-parallax data-speed="0.78">Twenty years delivering infrastructure.</p>
    </div>
</section>
```

## Data Attributes

### Root And Scene

`data-parallax-root`

Marks an additional root container. By default, `setupParallax()` scans `.layout-parallax` and `[data-parallax-root]`.

`data-parallax-scene`

Marks a scene. Scenes are used for boundary state, entry/exit animations, and item position calculations.

### Motion

`data-parallax`

Marks an element that should move on scroll.

`data-speed`

Controls scroll speed. Values below `1` move more slowly than normal page scroll.

```html
<div data-parallax data-speed="0.7"></div>
```

`data-axis`

Controls movement axis.

Supported values:

- `y` default
- `x`
- `xy`

```html
<div data-parallax data-axis="x" data-speed="0.7"></div>
```

### Boundary State

`data-parallax-boundary`

Controls where the scene enters/exits, as a viewport ratio. `0.55` means 55% down the viewport.

```html
<section data-parallax-scene data-parallax-boundary="0.55">
```

`data-parallax-hysteresis`

Adds a buffer around the boundary to prevent flicker when scrolling slowly near the trigger line.

```html
<section data-parallax-scene data-parallax-hysteresis="0.08">
```

Runtime state attributes added by JS:

- `data-parallax-state="entered"` or `"exited"`
- `data-parallax-direction="up"` or `"down"`
- `data-entered` when entered, removed when exited

`data-entered` is kept for compatibility with existing CSS. New code should prefer `data-parallax-state`.

### Entry And Exit Presets

Scene-level defaults:

```html
<section data-parallax-scene data-enter="fade-up" data-exit="fade-down">
```

Element-level overrides:

```html
<h2 data-parallax data-enter="slide-left" data-exit="fade">ENGINEERING</h2>
```

Direction-specific overrides:

```html
<h2
    data-parallax
    data-enter-down="fade-up"
    data-enter-up="fade-down"
    data-exit-down="fade-up"
    data-exit-up="fade-down"
>
    Direction-aware
</h2>
```

Preset resolution order:

1. Element direction-specific value, such as `data-enter-down`.
2. Element phase value, such as `data-enter`.
3. Scene direction-specific value, such as `data-enter-down`.
4. Scene phase default, such as `data-enter`.
5. JS defaults.

Current presets:

- `fade`
- `fade-up`
- `fade-down`
- `slide-left`
- `slide-right`
- `zoom`

Runtime item attributes added by JS:

- `data-parallax-phase="enter"` or `"exit"`
- `data-parallax-animation="<preset>"`
- `data-parallax-direction="up"` or `"down"`

### Animation Tuning

Use these on animated items:

```html
<h2
    data-parallax
    data-parallax-duration="1.2s"
    data-parallax-delay="0.15s"
    data-parallax-travel="48px"
>
    Tuned motion
</h2>
```

Supported tuning attributes:

- `data-parallax-duration`
- `data-parallax-delay`
- `data-parallax-travel`

These write CSS variables:

- `--parallax-duration`
- `--parallax-delay`
- `--parallax-travel`

### Backdrop

`data-backdrop-color`

Marks a backdrop waypoint and sets the shared backdrop color while the section is active.

```html
<section data-parallax-scene data-backdrop-color="#0b0f1a">
```

`data-backdrop-transition`

Sets the backdrop transition duration in milliseconds.

```html
<section data-backdrop-transition="600">
```

Backdrop is optional. A section can use `[data-parallax]` motion without backdrop attributes.

## Common Patterns

### Motion Only

Use this when you want a single element to drift without affecting background state.

```html
<section data-parallax-root>
    <div data-parallax data-speed="0.75">Floating item</div>
</section>
```

### Multiple Floaters

Use `data-floater-x` and `data-floater-y` to place motion-only floaters at different positions inside a tall parent.

```html
<section data-parallax-root>
    <div
        class="parallax-floater"
        data-parallax
        data-speed="-1.33"
        data-floater-x="8vw"
        data-floater-y="95vh"
        data-enter="none"
        data-exit="none"
    >one</div>

    <div
        class="parallax-floater"
        data-parallax
        data-speed="-1.8"
        data-floater-x="55vw"
        data-floater-y="180vh"
        data-enter="none"
        data-exit="none"
    >two</div>
</section>
```

Supported floater attributes:

- `data-floater-x`
- `data-floater-y`
- `data-floater-z`
- `data-floater-rotate-x`
- `data-floater-rotate-y`
- `data-floater-rotate-z`
- `data-floater-scale`
- `data-floater-anchor="bottom-right"` or `"center"`
- `data-floater-3d`

These write CSS variables in `src/css/parallax-floaters.css`, keeping floater presentation separate from the parallax engine.

### Scene Animation Only

Use this when elements should enter/exit but not parallax-drift.

```html
<section data-parallax-scene data-enter="zoom" data-exit="fade">
    <h2 data-enter>Animated heading</h2>
</section>
```

### Full Immersive Scene

Use this when you want motion, entry/exit, and shared backdrop color.

```html
<section
    class="layout-parallax"
    data-parallax-scene
    data-enter="fade-up"
    data-exit="fade-down"
    data-backdrop-color="#111827"
>
    <div class="parallax-up">
        <h2 data-parallax data-speed="0.55">Headline</h2>
        <p data-parallax data-speed="0.78">Supporting copy</p>
    </div>
</section>
```

## Development Notes

### Adding A Preset

Add CSS in `src/css/parallax.css`.

Each preset needs an entered state and an exited state.

```css
[data-parallax-phase="enter"][data-parallax-animation="tilt-in"] {
    opacity: var(--parallax-enter-opacity);
    translate: 0 0;
    scale: var(--parallax-scale-in);
    rotate: 0deg;
}

[data-parallax-phase="exit"][data-parallax-animation="tilt-in"] {
    opacity: var(--parallax-exit-opacity);
    translate: 0 var(--parallax-travel);
    scale: var(--parallax-scale-out);
    rotate: -3deg;
}
```

If the preset uses new transform-like properties, add them to the transition list under `[data-parallax-animation]`.

### Adding A New Motion Axis

Update `js/parallax/parallax-engine.js`.

The current axes are:

- `x`
- `y`
- `xy`

New axis logic belongs in the engine tick where transforms are written.

### Changing Boundary Behavior

Update `updateSceneState()` in `js/parallax/setup-parallax.js`.

Keep the hysteresis buffer. Without it, scenes can flicker between `entered` and `exited` when the trigger line sits near a scene edge.

### Keeping Reuse Clean

Prefer declarative attributes over one-off class selectors.

Good:

```html
<h2 data-parallax data-enter="slide-left" data-exit="fade"></h2>
```

Avoid hardcoding behavior to a specific page class unless the style is truly page-specific.

## Performance Notes

- One shared `IntersectionObserver` tracks parallax items.
- Scene metrics are cached and refreshed on resize.
- Backdrop updates have a fast path for one waypoint.
- Animation work is mostly CSS transitions after JS toggles state attributes.

Avoid adding per-frame DOM queries or `getBoundingClientRect()` calls outside the existing scene state and cache flows.

## Build Verification

After changing parallax JS or CSS:

```bash
npm run build
npm run build:css
```
