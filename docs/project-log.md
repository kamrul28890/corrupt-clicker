# Project Log

## 2026-03-15

### Source Audit

- Read the legacy Python prototype and confirmed it only covers a tiny click-and-income loop.
- Re-read `gamedesigndocument.txt` after it was updated and treated it as the creative source of truth.
- Re-used `technicaloutline.txt` as the systems and architecture reference.
- Checked the inspiration repo `nullism/clickingbad` for architecture context before planning the browser implementation.

### Decisions

- Keep the Python files as historical reference for now.
- Build the actual game as a browser-based static app.
- Start with a vertical slice for tiers 1-3 instead of trying to implement all 12 tiers at once.
- Keep documentation in-repo so design, technical planning, and implementation stay aligned.
- Use fictional and composite satire rather than naming real politicians directly.

### Created Documentation

- `README.md`
- `docs/game-design-plan.md`
- `docs/technical-implementation-plan.md`
- `docs/how-to-play.md`
- `docs/asset-checklist.md`
- `docs/asset-art-direction.md`
- `docs/image-prompt-pack.md`
- `docs/project-log.md`
- `assets/README.md`

### Implementation Starting Point

- Scaffolded a browser entry point and shared styles.
- Implemented save/load, economy state, clicking, passive income, tier progression, and early events.
- Seeded the game with the first three tiers from the design document.
- Added asset folders for portraits, icons, audio, and textures.

### Asset Needs

Useful next-drop assets from the user:

- Rahim portraits for tiers 1-3
- click, alert, and tier-up SFX
- small business icons
- optional caricature portraits for key NPCs

### Notes

- The design and technical source files currently include some encoding artifacts when read in the terminal. The new implementation files stay ASCII-safe.
- The root README now explains how to run the prototype and where the planning docs live.
- The asset checklist is now detailed enough to gather art and audio in batches.
- The asset art-direction guide now describes Rahim, NPCs, icons, prompts, file formats, and sound-source suggestions.
- The image prompt pack now gives copy-paste prompts for photo-based generation workflows.

### Asset Integration Update

- Added a resize pipeline in `scripts/resize-assets.ps1` to generate lighter web-ready art copies under `assets/web`.
- Wired tier portraits, business visuals, and event visuals into the browser prototype UI.
- Integrated the user-provided art currently available for Rahim tiers 1-3, six early businesses, and three event portraits.
- Logged current trial-run status and remaining phase-one gaps in `docs/phase-one-readiness.md`.

### Tier 4 Slice Update

- Fixed browser-side button targeting so business purchases now trigger reliably.
- Added Fear as a live resource in the simulation and UI.
- Added the first Phase 2 playable slice with Tier 4 content, network hires, new events, and a jail overlay.
- Recorded the scope of this pass in docs/phase-two-slice.md.

### Input Reliability Fix

- Traced unreliable Buy and Pay buttons to UI rerenders replacing interactive card buttons every 100ms during the simulation loop.
- Switched delegated business, upgrade, people, and event actions to press-first handling so the action fires before a repaint can cancel the click.
- Added simple section render caching in the UI so tab panels only redraw when their actual content changes, reducing DOM churn and improving responsiveness.

### Tier 5 And Ownership UI Update

- Made business card ownership counts much clearer with explicit bought-count badges and next-purchase labels.
- Extended Phase 2 with a playable Tier 5 slice: new tier data, businesses, upgrades, people, events, and ticker headlines.
- Updated docs/phase-two-slice.md to reflect Tier 4-5 progress instead of only the first Tier 4 slice.
- Added docs/tier-six-plan.md as the active next implementation target for black money, laundering, and ACC pressure.
- Updated docs/technical-implementation-plan.md so Milestone 2 now reflects current status and immediate next steps.

### Remaining Tiers Roadmap And Tier 6 Implementation

- Authored docs/remaining-tiers-plan.md to convert the late-game idea into a production roadmap for Tiers 6-12.
- Implemented Tier 6: The Union Boss in js/data.js with new businesses, laundry fronts, upgrades, people, events, and ticker headlines.
- Extended the simulation with black money, laundering throughput, ACC pressure, generic cost handling, and richer event effects in js/game.js.
- Expanded the UI with black money, laundering, and connections resource cards, a new Laundry tab, and an ACC pressure meter.
- Updated README.md, docs/phase-two-slice.md, docs/tier-six-plan.md, and docs/technical-implementation-plan.md so the written record matches the new playable state.
- Verified syntax for all JS files and ran a Tier 6 simulation sanity check covering snapshot load, laundry purchase, click output, and goal visibility.

### Tier 7 Election And Office Slice

- Rechecked the remaining-tier roadmap and kept Tier 7 as the first Phase 3 target.
- Extended js/data.js to add Tier 7, its businesses, people, upgrades, events, ticker headlines, and the first election definition.
- Expanded js/game.js with election state, office-held unlocks, generic multi-resource costs for upgrades and people, campaign actions, and office-aware goal tracking.
- Expanded js/ui.js and index.html with a new Office tab, election rendering, locked-state business cards, and multi-resource purchase labels.
- Updated README.md, docs/technical-implementation-plan.md, docs/remaining-tiers-plan.md, and added docs/tier-seven-plan.md so the written record matches the new playable state.
- Verified syntax with node --check for js/data.js, js/game.js, and js/ui.js.
- Ran a Tier 7 simulation sanity test covering campaign start, office victory, goal-state updates, and office-gated unlocks.

### Tier 8 Media Pressure Slice

- Extended js/data.js with Tier 8 businesses, people, upgrades, events, ticker headlines, and repeatable media-response actions.
- Expanded js/game.js with media pressure state, drift logic, media-action costs and usage tracking, media-aware goals, and event gating tied to press attention.
- Expanded index.html, css/main.css, and js/ui.js with a new Media tab, a media-pressure meter, and district-story suppression cards.
- Updated README.md, docs/remaining-tiers-plan.md, docs/technical-implementation-plan.md, and added docs/tier-eight-plan.md so the written record matches the new playable slice.
- Verified syntax with node --check for js/data.js, js/game.js, js/ui.js, and js/main.js.
- Ran Tier 8 simulations covering media-action availability, media-pressure growth, and pressure reduction after using a media-control action.

### Tier 9 Institutional Pressure Slice

- Extended js/data.js with Tier 9 authored content: divisional businesses, elite fixers, upgrades, regional crisis events, immunity actions, and new ticker headlines.
- Expanded js/game.js with institutional pressure as a live threat meter, immunity-action costs and usage tracking, institutional-pressure-aware goal checks, and new event gating tied to regional overreach.
- Expanded index.html and js/ui.js with a new Immunity tab, an institutional-pressure meter, and repeatable high-cost cover actions.
- Fixed Tier 9 authored-string syntax issues in js/data.js and re-ran syntax checks after the content landed.
- Verified syntax with node --check for js/data.js, js/game.js, js/ui.js, and js/main.js.
- Ran a Tier 9 simulation covering action availability, institutional-pressure growth in a live late-game economy, and pressure reduction after using an immunity action.

### Tier 10 Parliamentary Coalition Slice

- Extended `js/data.js` with Tier 10 authored content: parliamentary businesses, committee choices, coalition actions, MP election data, late-game events, and new ticker headlines.
- Expanded `js/game.js` with coalition stability state, committee selection, coalition action costs and usage tracking, promotion-aware office progression, and coalition-goal support.
- Cleaned and expanded `js/ui.js`, `index.html`, and `css/main.css` so the prototype now exposes a working `Coalition` tab, coalition status card, committee selection, and MP-promotion-aware office UI.
- Fixed Tier 10 authored-string syntax issues in `js/data.js` during verification and re-ran syntax checks after the content landed.
- Verified syntax with `node --check` for `js/data.js`, `js/game.js`, `js/ui.js`, and `js/main.js`.
- Ran a Tier 10 simulation covering promotion from `Upazila Chairman` into the MP race, coalition activation after winning the MP seat, committee selection persistence, and coalition stability gains from repeatable coalition actions.

### Tier 11 Ministry And Bureaucratic Control Slice

- Extended `js/data.js` with Tier 11 authored content: ministry businesses, cabinet bureaucrats, upgrades, national-pressure events, ministry portfolios, repeatable ministry actions, and new ticker headlines.
- Expanded `js/game.js` with bureaucratic control as a live late-game meter, ministry selection state, ministry action costs and usage tracking, ministry-aware goal support, and stronger pressure interactions tied to control drift.
- Fixed a late-game runtime gap so selected committee effects now apply correctly alongside the new ministry-choice effects.
- Expanded `index.html`, `js/ui.js`, and `css/main.css` so the prototype now exposes a working `Ministry` tab, a bureaucratic-control status card, ministry portfolio selection, and repeatable cabinet actions.
- Updated `README.md`, `docs/remaining-tiers-plan.md`, `docs/technical-implementation-plan.md`, and added `docs/tier-eleven-plan.md` so the written record matches the new playable slice.
- Verified syntax with `node --check` for `js/data.js`, `js/game.js`, `js/ui.js`, and `js/main.js`.
- Ran a Tier 11 simulation covering committee persistence, ministry selection, bureaucratic-control initialization, Tier 11 business purchase, and ministry action usage.

### Tier 12 Legacy, Endings, And New Game+ Slice

- Extended `js/data.js` with Tier 12 authored content: prime-minister businesses, late-game people, upgrades, events, ticker headlines, the `Prime Minister Power Struggle`, four repeatable legacy actions, and four ending definitions.
- Expanded `js/game.js` with legacy score drift, legacy-aware unlock and goal checks, ending preview/finalization, dynasty renown carryover, New Game+ reset flow, and tolerant hydration for new endgame state fields.
- Expanded `index.html`, `js/ui.js`, and `css/main.css` so the prototype now exposes a working `Legacy` tab, a legacy meter in the right-column status stack, ending previews, previous-ending history, and a `Begin New Game+` action after sealing an ending.
- Updated `README.md`, `docs/how-to-play.md`, `docs/remaining-tiers-plan.md`, `docs/technical-implementation-plan.md`, and added `docs/tier-twelve-plan.md` so the written record matches the full 12-tier playable state.
- Verified syntax with `node --check` for `js/data.js`, `js/game.js`, `js/ui.js`, and `js/main.js`.
- Ran a Tier 12 simulation covering the final office race, legacy-action usage, ending resolution, and New Game+ reset with dynasty-renown carryover.
