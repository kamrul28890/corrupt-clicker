# Tier 12 Plan: Prime Minister

## Status

First playable slice implemented in the browser prototype on 2026-03-16.

## Fantasy

Rahim reaches the top office and the fantasy shifts one last time. The game is no longer about whether he can seize power. It is about whether power can still be shaped into legitimacy, dynasty, or collapse before history closes the file.

Tier 12 should feel less like a victory lap and more like a final moral pressure chamber. Rahim is rich, connected, feared, and institutionally dangerous already. The interesting question is what kind of state he leaves behind once the chair is finally his.

## Core Systems

- A final office race, `Prime Minister Power Struggle`, decides whether Rahim captures the top chair.
- `Legacy Score` becomes a live endgame meter with passive drift and action-based swings.
- Tier 12 businesses can now improve or damage legacy over time instead of only making number-go-up easier.
- Repeatable legacy actions let the player trade short-term stability against long-term historical judgment.
- Endings resolve from the actual state of the machine, not from a single flavor-only choice.
- `New Game+` resets the climb while preserving ending history and granting dynasty-renown bonuses.

## Playable Slice Included

- Tier 12 businesses, people, upgrades, events, and ticker headlines
- `Legacy` tab with ending preview, action cards, and previous-ending history
- legacy meter in the right-column status stack
- four repeatable legacy actions with scaling costs
- four implemented ending outcomes
- `Begin New Game+` flow after sealing an ending

## Prime Minister Power Struggle

The final office race is intentionally louder and more expensive than the earlier elections.

- Office race name: `Prime Minister Power Struggle`
- Rival: `Speaker Rahman`
- Office reward: `Prime Minister`
- Campaign actions include coalition summits, district-chairman airlifts, donor reassurance, and the `Night of Long Calls`

This race should feel like every previous political system collapsing into one last visible knife fight: coalition arithmetic, donor nerves, bureaucratic pressure, and public optics all matter at once.

## Legacy Actions

- `National Reconciliation Speech`: raises legacy and support, but lowers fear and annoys allies
- `Commission of Inquiry Theater`: raises legacy while cooling institutional and media pressure, at some bureaucratic cost
- `Dynasty Entrenchment Drive`: hardens power quickly, but damages legacy and public feeling
- `Monument and Memoir Push`: strong legacy gain with softer optics and slight media relief

These actions are meant to feel meaningfully different, not merely reskinned resource dumps.

## Ending Set

- `State Builder`
- `Velvet Autocrat`
- `Dynasty Machine`
- `Collapse and Exile`

The ending system reads the actual final state: legacy score, pressure profile, support, coalition stability, bureaucratic control, fear, black money, and connections all matter.

## Verification Record

- `node --check js/data.js`
- `node --check js/game.js`
- `node --check js/ui.js`
- `node --check js/main.js`
- Headless Tier 12 simulation covering prime-minister campaign start, legacy action usage, ending resolution, and New Game+ reset flow

## Follow-On Work

- Balance legacy drift against Tier 10-11 systems during longer browser playtests.
- Add endgame portraits, institution icons, and legacy-flavored art once the next asset batch is ready.
- Improve ending presentation with richer epilogue copy, art, and audio once the numbers settle.
