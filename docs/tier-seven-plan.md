# Tier Seven Plan

Last updated: 2026-03-15

Status: first playable slice implemented in the prototype. This doc is the design and engineering record for the Tier 7 office systems now in code.

## Objective

Tier 7 should be the point where Rahim stops being adjacent to office and starts using elected legitimacy as a revenue engine. The player should feel the difference between being feared and being formally recognized.

## Systems Activated

### Election Framework

- Tier 7 introduces the first playable election loop.
- The player starts a campaign from the `Office` tab.
- The campaign is a short live contest between Rahim support and rival support.
- The player can spend cash, black money, and connections on campaign actions.
- The player can also use repeated canvassing clicks to grind out a final margin.

### Office-Held Unlocks

- Some Tier 7 businesses, people, and upgrades stay locked until Rahim wins the chair.
- This makes the election matter mechanically instead of only narratively.
- The locked content becomes available immediately after victory.

### Connections As A Spend Resource

- Connections are no longer just a side stat.
- Tier 7 campaign actions and selected hires and upgrades now consume connections directly.
- This sets up later tiers where elite access matters more than raw cash.

## Content Pack In The Current Slice

- Tier 7: `The Upazila Chairman`
- 5 Tier 7 businesses
- 2 Tier 7 laundering fronts
- 4 Tier 7 people
- 5 Tier 7 upgrades
- 4 Tier 7 events
- 1 full election definition
- 3 Tier 7 ticker headlines

## UI Changes

- Added an `Office` tab in the center panel.
- Added campaign status cards, support meters, and election action buttons.
- Added locked-state rendering for office-gated businesses, people, upgrades, and fronts.
- Goal rendering now supports boolean progress like `Hold office`.

## Verification Goals

- A Tier 7 save should load without breaking older save fields.
- The election should start cleanly and resolve to either win or loss.
- Winning the election should unlock office-gated content immediately.
- Connections costs should work in upgrades, people, and campaign actions.
- Tier 7 goals should correctly track office victory and election wins.

## Next Follow-Up

- Balance the Tier 7 campaign pacing in a real browser playthrough.
- Add Tier 8 media pressure as the next major threat layer.
- Give later office tiers stronger recurring uses for connections.
