# Corrupt Clicker Technical Implementation Plan

## Current Repo Assessment

The repository currently contains:

- A small Python prototype: `main.py`, `game_loop.py`, `state.py`, `upgrades.py`, `events.py`, `constants.py`
- A full browser prototype: `index.html`, `css/`, `js/`, `assets/`, and `docs/`
- A full creative design source: `gamedesigndocument.txt`
- A large technical outline: `technicaloutline.txt`

The Python prototype is still useful as a concept seed, but the real game implementation is now the browser build. The web prototype currently covers all 12 tiers and is the active product surface for further work.

## Technical Direction

- Runtime: static browser app
- Stack: HTML, CSS, plain JavaScript
- Persistence: `localStorage`
- No backend
- No framework requirement
- No build step required during development

This direction is now implemented. The remaining work is about balance, polish, assets, and QA rather than platform choice.

## Implementation Philosophy

1. Start with a vertical slice, not the entire 12-tier game.
2. Keep data-driven content separate from simulation logic.
3. Preserve save compatibility with explicit versioning and migration hooks.
4. Keep the UI responsive and readable before adding more systems.
5. Document decisions as we go so content expansion stays coherent.

## Initial Runtime Structure

The first playable slice used a small flat structure:

- `index.html`
- `css/main.css`
- `js/data.js`
- `js/storage.js`
- `js/game.js`
- `js/ui.js`
- `js/main.js`

This structure has held up well enough that the current build still uses it. If the project grows much further, JavaScript can still be split into deeper folders such as `engine/`, `systems/`, `ui/`, and `data/`.

## Planned State Shape

The runtime state should include:

- Meta: version, start time, last tick, last save
- Progression: current tier, unlocked tiers
- Economy: cash, total cash earned, passive cash per second
- Social: influence, public support, fear, connections
- Risk: heat / scrutiny, black money, pending event, timed modifiers
- Ownership: businesses, upgrades, bought people, achievements
- Presentation: activity log, current ticker text

Not every field had to be active in the first slice, but the save schema needed room for them. That decision paid off as the later systems landed.

## First Playable Slice

Historical scope:

- Full browser scaffold
- Save/load and offline earnings
- Tiers 1-3 playable
- Data-driven businesses and upgrades
- Manual click action that changes by tier
- Passive income loop
- Early threat events
- News ticker
- Activity log
- Roadmap view for later tiers

## System Breakdown

### `js/data.js`

Holds authored content for:

- tier metadata
- business definitions
- upgrade definitions
- event definitions
- ticker templates
- long-term roadmap labels

### `js/storage.js`

Responsibilities:

- serialize save
- deserialize save
- merge save with defaults
- apply save version migrations
- compute offline earnings
- hard reset support

### `js/game.js`

Responsibilities:

- own mutable state
- run the tick loop
- apply clicks
- calculate passive economy
- unlock tiers
- trigger and resolve events
- add activity-log entries
- expose actions to the UI layer

### `js/ui.js`

Responsibilities:

- cache DOM elements
- bind click handlers
- render resources, cards, and roadmaps
- render event prompts and option buttons
- manage ticker animation
- spawn floating text

### `js/main.js`

Responsibilities:

- boot order
- DOM-ready wiring
- start the game loop
- start ticker rotation

## Data Conventions

- Every content item needs a stable `id`.
- Costs and outputs should be plain numeric fields.
- Descriptions and flavor text should be authored in data, not hard-coded in the engine.
- Future localization should be possible by extending content entries rather than rewriting the engine.

## Save Strategy

- Save key should include a version suffix.
- State should be serialized in JSON and optionally base64-encoded.
- Load path must tolerate missing fields from older saves.
- Reset should be explicit and confirmed by the user.

## Performance Notes

The project does not need aggressive optimization yet, but a few guardrails matter:

- Recalculate expensive economy totals only when ownership changes or timed effects change.
- Keep render work lightweight.
- Cap offline earnings to avoid huge load spikes.
- Limit visible log history and ticker queues.

## Milestone Plan

### Milestone 0: Foundation

- Documentation cleanup
- Browser scaffold
- Save/load
- Tick loop
- Basic render pipeline

### Milestone 1: Tiers 1-3

- Author early-tier content
- Purchase flow for businesses and upgrades
- Early event system
- Tier transitions
- Polish first-session pacing

### Milestone 2: Tiers 4-6

Status: core slice complete. Tiers 4-6 are now playable, including black money, laundering, ACC pressure, jail, and stronger mid-game events.

- Fear and support mechanics
- Henchmen / people v1
- political-entry content for Tier 5
- Black money and laundering
- ACC pressure and Tier 6 escalation
- Jail and stronger threat escalation

### Milestone 3: Tiers 7-10

Status: complete. Tier 7 election/office, Tier 8 media pressure, Tier 9 institutional pressure/immunity, and Tier 10 parliamentary coalition systems are playable.

- Elections and office promotion
- Media pressure
- Institutional and coalition pressure layers
- Larger event library

### Milestone 4: Tiers 11-12

Status: complete. Tier 11 ministry/bureaucratic-control systems and Tier 12 prime-minister legacy/endings/New Game+ are now playable.

- Cabinet / ministry systems
- Endings
- Legacy score
- New Game+

### Milestone 5: Release Polish

Status: next active milestone.

- Audio
- Art pass
- balance pass
- single-file build output
- README and screenshots

## Testing and Verification

Near-term verification:

- JavaScript syntax checks
- manual browser smoke test
- save/load smoke test
- offline progression smoke test
- tier-unlock sanity test

Longer-term verification:

- deterministic economy tests for cost curves
- save migration fixtures
- scripted balance snapshots for early progression

## Documentation Workflow

To keep a clear record in-repo:

- `gamedesigndocument.txt` remains the raw creative source
- `technicaloutline.txt` remains the legacy deep technical source
- `docs/game-design-plan.md` is the cleaned product-facing synthesis
- `docs/technical-implementation-plan.md` is the active engineering plan
- `docs/tier-twelve-plan.md` records the Tier 12 endgame design slice
- `docs/project-log.md` records what changed and why

## Asset Integration Plan

When assets arrive, integrate them in this order:

1. late-tier Rahim portraits
2. UI sound effects
3. office, ministry, and legacy icon packs
4. named NPC portraits
5. music loops and ending presentation art

All assets should have stable file names and documented placeholders so code can reference them before final art is ready.

## Immediate Next Steps

- Browser-playtest Tier 10-12 balance, especially coalition, bureaucratic-control, and legacy drift
- Regression-test ending resolution, save/load, offline progression, and New Game+ resets
- Continue dropping in late-tier portraits, icons, and audio as assets arrive
- Expand endgame presentation polish once the numbers feel stable
