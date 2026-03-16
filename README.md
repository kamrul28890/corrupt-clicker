# Bhai Saheb / Corrupt Clicker

A satirical browser clicker about rising from a footpath hustle to the top of a fictional political machine.

The repo currently has two layers:

- legacy Python prototype files kept as reference
- the main browser prototype, with all 12 tiers now playable in `index.html`

## Current Status

The browser prototype currently includes:

- all 12 playable tiers, from `The Footpath Philosopher` to `Prime Minister`
- click-to-earn core loop with tier-specific manual actions
- passive-income businesses, one-time upgrades, and repeatable action systems
- network / people purchases and stronger mid-game fear mechanics
- heat, jail, and event pressure
- black money generation, laundering throughput, and ACC pressure
- Tier 7 election and office progression
- Tier 8 media pressure and district-level narrative control
- Tier 9 institutional pressure and immunity actions
- Tier 10 parliamentary promotion and coalition stability
- Tier 11 ministry portfolios and bureaucratic control
- Tier 12 legacy score, multiple endings, and New Game+
- save/load, offline progress, activity log, and news ticker

Current production focus has shifted to:

- balance tuning across the full 12-tier curve
- browser QA and save-regression testing
- art and audio integration
- endgame polish and presentation

## Quick Start

### Option 1: Open directly

Open `index.html` in a desktop browser.

### Option 2: Run a tiny local server

If your browser is strict about local storage on `file://`, run this from the repo root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How To Play

Short version:

1. Click the main action button to earn your first cash.
2. Buy businesses for passive income and upgrades for permanent multipliers.
3. Buy people and repeatable actions when new tabs unlock.
4. Manage the active pressure layer for your current phase: heat, ACC, media, institutional, coalition, bureaucratic control, then legacy.
5. At Tier 6, use the `Laundry` tab to wash black money before ACC pressure punishes you.
6. At Tier 7, win the first election in the `Office` tab and start using `Connections` seriously.
7. At Tier 8 and Tier 9, actively manage the `Media` and `Immunity` tabs instead of brute-forcing growth.
8. At Tier 10 and Tier 11, use `Coalition` and `Ministry` tools to stabilize the late-game machine.
9. At Tier 12, win the final `Prime Minister` power struggle, build `Legacy`, and seal an ending.
10. Start `New Game+` after an ending if you want a faster second climb with dynasty renown bonuses.

Full player notes live in `docs/how-to-play.md`.

## Documentation Map

- `docs/game-design-plan.md` - cleaned product plan
- `docs/technical-implementation-plan.md` - active engineering plan
- `docs/remaining-tiers-plan.md` - implemented late-game roadmap and polish follow-up record
- `docs/phase-two-slice.md` - completed Tier 4-6 mid-game scope
- `docs/tier-seven-plan.md` - election and office-progression design record
- `docs/tier-eight-plan.md` - media pressure and district-level escalation record
- `docs/tier-nine-plan.md` - institutional pressure and immunity-action design record
- `docs/tier-ten-plan.md` - parliamentary promotion and coalition-stability design record
- `docs/tier-eleven-plan.md` - ministry portfolio and bureaucratic-control design record
- `docs/tier-twelve-plan.md` - prime-minister legacy, ending, and New Game+ design record
- `docs/how-to-play.md` - current prototype play guide
- `docs/asset-checklist.md` - current asset priorities and file targets
- `docs/asset-art-direction.md` - prompt-friendly visual direction for image generation
- `docs/image-prompt-pack.md` - copy-paste prompts for photo-based image generation
- `docs/project-log.md` - running record of what changed

## Asset Prep

Yes, assets are still needed, but the best next batch is narrower now:

- Rahim portraits for tiers 4-12
- late-game office, ministry, and legacy icon packs
- core UI sound effects
- one mid-game loop and one endgame loop

The full checklist with filenames, specs, and priority order lives in `docs/asset-checklist.md`.
The prompt-friendly image brief lives in `docs/asset-art-direction.md`.
The photo-to-image prompt pack lives in `docs/image-prompt-pack.md`.

## Repo Layout

- `index.html` - browser entry point
- `css/main.css` - layout and theme
- `js/data.js` - authored content for the current build
- `js/storage.js` - local save helpers
- `js/game.js` - simulation and progression
- `js/ui.js` - rendering and input wiring
- `js/main.js` - boot logic
- `assets/` - prepared folders for portraits, icons, audio, and textures

## Tone And Content Note

This project is written as satire. Keep characters fictional and composite, even when borrowing inspiration from familiar systems and behaviors.
