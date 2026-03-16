# Tier Eight Plan

Last updated: 2026-03-15

Status: first playable slice implemented in the prototype. This doc is the design and engineering record for the Tier 8 media-pressure systems now in code.

## Objective

Tier 8 should make the district press feel like a real gameplay force. Rahim is no longer only managing police, rivals, and auditors; he now has to manage cameras, talk shows, local editors, and the cost of burying a story.

## Systems Activated

### Media Pressure

- Tier 8 introduces `Media Pressure` as a live right-column threat meter.
- District businesses now contribute to a slow narrative-risk drift.
- Heat, ACC pressure, and weak story control can push the meter upward faster.
- Tier goals can now require keeping media pressure under a cap.

### Repeatable Media Actions

- The new `Media` tab exposes repeatable crisis-response actions.
- Actions scale in cost with repeated use, so buying silence stays possible but gets expensive.
- Current actions let the player buy front-page silence, flood timelines with relief optics, spin cable coverage, or bury one scandal with another.

### Media-Gated Events

- Tier 8 events now trigger off media-pressure thresholds instead of only heat or ACC pressure.
- This creates visible escalation from mild district exposes to high-pressure viral footage.
- The player can reduce pressure proactively or wait and absorb public-support damage later.

## Content Pack In The Current Slice

- Tier 8: `The District Heavy`
- 5 Tier 8 businesses
- 5 Tier 8 upgrades
- 4 Tier 8 people
- 4 Tier 8 investigative or broadcast events
- 4 repeatable media-response actions
- 3 Tier 8 ticker headlines

## UI Changes

- Added a `Media` tab in the center panel.
- Added a `Media Pressure` meter to the right-column threat stack.
- Added media action cards with usage counts and scaling costs.
- Extended business rate tags so district projects can show press-risk generation.

## Verification Goals

- A Tier 8 save should load cleanly even if older saves never had media fields.
- District businesses should contribute visible media-pressure drift over time.
- Media actions should spend the right currencies, increment usage count, and lower pressure when expected.
- Tier 8 events should only unlock once the relevant media thresholds are reached.
- Tier goals should track media-pressure caps correctly.

## Next Follow-Up

- Balance Tier 8 pressure growth and action costs in a real browser playthrough.
- Add Tier 8 portraits and press-related icons when assets are ready.
- Build Tier 9 regional-crisis systems on top of the new media-pressure foundation.
