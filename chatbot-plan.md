# Scripted Character Navigator Plan

## Goal

Build a fast, scripted character navigator for `#character-main`. This should feel closer to interacting with an NPC than chatting with an assistant: a compact staged encounter with a visible character, one current line of dialogue, and persistent choice buttons.

Do not position this as an open-ended character. There is no textarea and no free typing. The user advances by choosing from supplied options.

The tone should be funny, weird, and portfolio-relevant: helpful enough to guide someone through Nick's work, but strange enough to feel memorable.

## High-Level UX

The character navigator occupies the `layout-character` section as a sticky stage while the user scrolls through that section. The content stack is:

1. Avatar stage
2. Output panel
3. Prompt suggestion buttons

The character presents one message at a time. Most nodes show one message and then buttons. Some nodes can briefly stream multiple messages in sequence for comedic timing, such as:

```text
I can explain the architecture.
Wait.
I should not say "architecture" that intensely.
Anyway: it is mostly practical systems thinking with fewer haunted spreadsheets.
```

While the character is "talking" or stepping through a message stream, prompt buttons are disabled. The previous buttons stay visible during talking. The button area should never disappear; disabled buttons stay visible with a waiting state, then get replaced by the next node's options.

## POC Scope

Keep the first version small. The goal is to prove the feel of the interaction, not build a huge conversation tree.

Start with:

```text
intro
systems
ai
shipping
contact
restart
```

Each node can have 1-3 messages and 2-3 choices. Avoid deep nesting at first. Most branches should return to a central hub quickly.

## File Structure

Recommended files:

```text
js/character-navigator/setup-character-navigator.js
js/character-navigator/character-config.js
js/character-navigator/character-render.js
```

Keep the HTML output mostly raw and convenient inside the renderer. This is a portfolio feature, not a generalized chat platform, so clarity and speed matter more than abstraction. Do not add a sprite-specific module in the POC.

`src/main.js` should import and call `setupCharacterNavigator()`.

## Initial Markup

`#character-main` already exists:

```html
<section id="character-main" class="layout-character layout" aria-label="Experience sections">
    <!-- populated by js/character-navigator/setup-character-navigator.js -->
</section>
```

The JS renderer can populate:

```html
<div class="character-shell">
    <div class="character-stage" aria-live="polite">
        <div class="character-avatar" data-action="ponder"></div>
        <div class="character-output">
            <p class="character-output__message"></p>
        </div>
        <div class="character-options" aria-label="Character choices"></div>
    </div>
</div>
```

## Conversation Config

Store the POC conversation tree in `js/character-navigator/character-config.js`. Each node should be small and explicit.

Keep timing in the config file, not hardcoded in the renderer:

```js
export const characterTiming = {
    messageEnterMs: 180,
    minMessageHoldMs: 900,
    maxMessageHoldMs: 1600,
    perCharacterMs: 26,
    betweenMessagesMs: 240,
    buttonUnlockMs: 220
};
```

First-pass config:

```js
export const characterConfig = {
    startNode: 'intro',
    nodes: {
        intro: {
            action: 'ponder',
            messages: [
                'Welcome. I am the small square in charge of suspiciously convenient navigation.',
                'Pick a door. One of them contains engineering judgment.'
            ],
            options: [
                { label: 'Show systems', next: 'systems' },
                { label: 'Explain AI', next: 'ai' },
                { label: 'Can Nick ship?', next: 'shipping' }
            ]
        },

        systems: {
            action: 'nod',
            messages: [
                'Nick likes systems that fail politely.',
                'That sounds like a joke. It is also most of software engineering.'
            ],
            options: [
                { label: 'Explain AI', next: 'ai' },
                { label: 'Can he ship?', next: 'shipping' },
                { label: 'Start over', next: 'intro' }
            ]
        },

        ai: {
            action: 'exclaim',
            messages: [
                'The trick is not making AI sound smart.',
                'The trick is building the room it cannot knock over.'
            ],
            options: [
                { label: 'Show systems', next: 'systems' },
                { label: 'Can he ship?', next: 'shipping' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        shipping: {
            action: 'laugh',
            messages: [
                'Can he ship? Yes.',
                'Sometimes with a spreadsheet nearby making threatening eye contact.'
            ],
            options: [
                { label: 'Show systems', next: 'systems' },
                { label: 'Explain AI', next: 'ai' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        contact: {
            action: 'idle',
            messages: [
                'You can email Nick.',
                'I will remain here and continue being a square with responsibilities.'
            ],
            options: [
                { label: 'Email Nick', href: 'mailto:nicholas.jay.rios@gmail.com' },
                { label: 'Start over', next: 'intro' }
            ]
        }
    }
};
```

The important part is odd rhythm and useful routing, not lore volume.

Node fields:

```text
action: idle | laugh | ponder | exclaim | nod | glitch
messages: string[]
options: { label: string, next?: string, href?: string, action?: string }[]
onEnter?: optional behavior key for special effects
```

Per-message avatar overrides are useful, but should come later. The POC only needs node-level avatar behavior:

```js
action: 'ponder',
messages: [...]
```

When the sprite sheet arrives later, expand the avatar config only where needed:

```js
avatar: {
    emotion: 'curious',
    action: 'ponder'
}
```

## Conversation Branches

Start with a few memorable branches:

```text
intro
systems
ai
shipping
contact
restart
```

Example branch ideas:

```text
Systems:
"Nick likes systems that fail politely. Very Midwestern. Very useful."

AI:
"The trick is not making the model sound smart. The trick is building the room it cannot knock over."

Shipping:
"Can he ship? Yes. Sometimes with a spreadsheet nearby making threatening eye contact."

Contact:
"You can email him. I will stay here and continue being a square with responsibilities."
```

Each branch should loop back to useful options, not dead-end. Always provide at least two choices, ideally three.

## Option Types

Support three option outcomes from the start:

```text
next: route to another node
href: open a link such as mailto
action: run a small local behavior if needed later
```

Minimum contact example:

```js
options: [
    { label: 'Email Nick', href: 'mailto:nicholas.jay.rios@gmail.com' },
    { label: 'Start over', next: 'intro' }
]
```

## Avatar Placeholder First

Do not start with the sprite sheet. Start with a colored square/avatar placeholder and make the conversation feel good first.

POC avatar requirements:

```text
One CSS-drawn avatar block
Changes color, tilt, scale, or face marks based on data-action
No external image request
No sprite timing complexity
Fast to iterate while writing dialogue
```

Possible placeholder states:

```text
idle: calm square
ponder: tilted square with small dot/line face
laugh: bouncing rounded square
exclaim: sharp scale-up with bright accent
nod: tiny vertical bob
glitch: quick skew or color flicker
```

Example:

```css
.character-avatar {
    width: 150px;
    height: 150px;
    border-radius: 28px;
    background: #10b981;
}

.character-avatar[data-action="ponder"] {
    rotate: -4deg;
    background: #facc15;
}
```

## Later Avatar Sprite Sheet

Only add this after the NPC interaction feels good.

Use one sprite sheet for performance and predictable rendering.

Recommended sheet:

```text
Frame size: 192 x 192 px
Columns: 8
Rows: 8
Total canvas: 1536 x 1536 px
Format: PNG or WebP with transparency
Pixel density: create at 2x if desired, but render CSS size around 160-220px
```

Suggested row map:

```text
Row 0: idle breathing, 8 frames
Row 1: blink, 8 frames
Row 2: happy / smile, 8 frames
Row 3: laugh, 8 frames
Row 4: ponder, 8 frames
Row 5: exclaim / surprised, 8 frames
Row 6: focused / talk loop, 8 frames
Row 7: glitch / weird flourish, 8 frames
```

CSS can animate by shifting `background-position` with `steps(8)`.

Example:

```css
.character-avatar {
    width: 192px;
    height: 192px;
    background-image: url("/assets/character-avatar.webp");
    background-size: 1536px 1536px;
}

.character-avatar[data-action="laugh"] {
    animation: character-avatar-row 720ms steps(8) infinite;
    background-position-y: -576px;
}
```

Implementation note: since each row has 8 frames at 192px, row offsets are:

```text
0px, -192px, -384px, -576px, -768px, -960px, -1152px, -1344px
```

## Avatar Behavior

The avatar should react to state changes:

```text
Idle: calm placeholder
Talking: node-level action
Funny node: laugh
Question node: ponder
Unexpected answer: exclaim
Restart: wave or nod
```

Use a small helper:

```text
setAvatar(action)
returnToIdleIfNeeded()
```

Per-message avatar overrides can be added later if the copy needs stronger comedic timing. They are not part of the POC.

## Message Timing

No real streaming is needed at first. Simulate it with one-message-at-a-time sequencing.

Do not animate individual letters yet. Do not fake typing yet. Keep output structurally boring and make the timing/copy carry the comedy.

Preferred rhythm:

```text
message appears
brief pause
next message appears
brief pause
buttons update
```

Recommended defaults:

```text
Message enter delay: 180ms
Per-message hold: 900-1600ms depending on length
Between streamed messages: 240ms
Button unlock delay after final message: 220ms
```

While talking:

```text
character-stage[data-state="talking"]
buttons disabled
aria-busy="true"
avatar action = current node action
```

When ready:

```text
character-stage[data-state="ready"]
buttons enabled
aria-busy="false"
avatar action = idle or node-specific idle
```

## Button Rules

Buttons should always be present visually.

When talking:

```text
Existing buttons remain visible
Buttons disabled
Buttons can show reduced opacity or a small waiting shimmer
No layout collapse
```

When the next node is ready:

```text
Replace options in place
Enable buttons
Focus the first new option only if keyboard interaction initiated the choice
```

Option labels should be short and punchy:

```text
Explain AI
Show systems
Be stranger
Contact Nick
Start over
```

## State Machine

Recommended state:

```js
const state = {
    currentNodeId: config.startNode,
    isTalking: false,
    currentOptions: [],
    lastInputMode: 'pointer'
};
```

Flow:

```text
setupCharacterNavigator()
render shell
enterNode(startNode)
disable options
set avatar action
show full messages in sequence
render next options or link/actions
enable options
on option click -> route, link, or action
```

POC behavior to lock in:

```text
1. Intro loads.
2. Buttons appear after intro messages.
3. User clicks a button.
4. Same buttons stay visible but disabled.
5. Avatar changes action.
6. One to three messages appear in sequence.
7. New buttons replace old buttons.
8. Buttons re-enable.
```

## Styling Direction

The widget should feel bold but not card-heavy.

Recommended visual language:

```text
Full-width section band
Sticky centered stack
Large avatar area
Single strong output bubble/panel
Dense, easy-to-scan option buttons
High contrast
Slightly odd accent shapes
No textarea chrome
```

The shell can sit inside `.layout-character`, but avoid a nested-card feeling. Use an unframed stage or one purposeful panel.

NPC feel matters more than chat UI conventions. Avoid message history, user bubbles, bot bubbles, avatars beside every line, and typing fields.

## Specific Design

The character section should feel like a deliberate stop between the home hero and the portfolio menu: a strange little terminal shrine, not a support chat popup.

Layout:

```text
Full-height `layout-character` band
Sticky character stage centered in the viewport
Avatar above output
Output directly below avatar
Options in a compact row/grid below output
No side-by-side chat columns
No floating bottom-right chat launcher
```

Visual tone:

```text
Bold, graphic, high-contrast
Slightly playful but still portfolio-polished
More arcade/NPC dialogue box than SaaS chat widget
Simple shapes, strong spacing, readable type
Useful first, weird second
```

Avatar:

```text
Start as a large colored square or rounded block
Use CSS-only face/details if needed
Action changes should be readable at a glance
The square can tilt, bob, squash, brighten, or jitter
It should feel alive without needing final art
```

Output:

```text
One visible message at a time
Large enough to feel like dialogue, not microcopy
No scrolling transcript
No user message bubbles
No typing indicator
Message changes should be clean swaps with timing
```

Buttons:

```text
Buttons are the controller
They should be chunky, readable, and fast to scan
Previous buttons remain in place while disabled
Disabled state should feel like "the character is answering", not a broken UI
New buttons replace old buttons only after the final message in a node
```

Suggested first-pass composition:

```text
Background: full-width dark or near-black band with one bright accent color
Avatar: 150-190px square centered above the output
Output: wide dialogue block, max-width around 48-60rem
Options: 2-3 buttons, wrapping cleanly on mobile
Motion: avatar action + message swap only
```

Avoid:

```text
Chat history
Textarea
Send icon
Message bubbles alternating left/right
Generic assistant language
Excessive decorative cards
Large conversation tree before the core loop feels good
```

## Accessibility

Important details:

```text
Output uses aria-live="polite"
Stage sets aria-busy while talking
Buttons are real <button> elements
Disabled buttons remain visible but non-interactive
Respect prefers-reduced-motion by disabling avatar animation and message motion
Keyboard users can tab through options
Do not auto-focus every new option after pointer clicks
```

## Performance

Keep it light:

```text
No avatar image request in the POC
No chat API request
No textarea
No markdown parser
No large framework
Only render the current message and current options
Use CSS placeholder animation first
No typing effect in the POC
```

When the sprite sheet is added later, keep it to one request and avoid canvas.

## Implementation Phases

1. Build static shell renderer for `#character-main`.
2. Add small local character config and node traversal.
3. Add disabled/talking state while preserving previous buttons.
4. Add message stream sequencing for a few funny beats.
5. Add CSS placeholder avatar actions.
6. Tune the NPC copy until the interaction feels good.
7. Add responsive layout and reduced-motion handling.
8. Test keyboard, mobile tap flow, and scroll behavior.
9. Later: replace placeholder avatar with sprite sheet.

## Open Questions

```text
Should the character navigator replace the current welcome menu as primary navigation, or act as an additional guided experience?
Should options trigger the existing welcome panels, or stay self-contained?
Should contact actions open mail/GitHub directly, or first route through a final scripted bot message?
After the POC works, should the final avatar be hand-drawn, AI-generated, or sprite-sheet polished from the CSS placeholder?
```
