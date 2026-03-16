# Tier 11 Plan: The Minister

## Status

First playable slice implemented in the browser prototype on 2026-03-16.

## Fantasy

Rahim reaches cabinet rank and learns that the real machinery of power is no longer street muscle or parliamentary arithmetic. It is the state paperwork pipeline itself: transfers, approvals, allocations, gazettes, and quiet administrative sabotage.

Tier 11 should feel like command over the invisible plumbing of the regime. The fantasy is no longer simply extracting money. It is deciding which files move, which projects stall, which districts receive favor, and which enemies discover that the bureaucracy has quietly turned against them.

## Core Systems

- `Bureaucratic Control` becomes a live late-game stability meter.
- A one-time ministry portfolio choice shapes the economic profile of the tier.
- Repeatable ministry actions convert cash and influence into institutional leverage.
- Tier 11 content pushes existing pressure layers into a more interlocked endgame loop.

## Playable Slice Included

- Tier 11 businesses, people, upgrades, events, and ticker headlines
- Ministry portfolio selection in a dedicated `Ministry` tab
- Repeatable ministry actions with usage tracking and scaling late-game utility
- Bureaucratic-control meter in the right-column status stack
- Goal support for ministry-held and bureaucratic-control thresholds

## Ministry Portfolios

### Power And Energy Ministry

High-revenue allocation fantasy focused on grids, fuel, imports, and emergency approvals.

### Local Government Ministry

District favor-trading fantasy focused on roads, drainage, ward funding, and patronage reach.

### Relief And Disaster Ministry

Crisis-leverage fantasy focused on emergency stock, flood response budgets, and donor optics.

### Telecom And ICT Ministry

Narrative-and-data fantasy focused on licensing, platform pressure, surveillance procurement, and digital contracts.

## Ministry Actions

- `Transfer Hostile Secretary`: lowers bureaucratic friction by reshaping the chain of command.
- `Release Targeted Allocation`: spends money to buy short-term coalition and regional breathing room.
- `Weaponize State Media`: converts ministry reach into media-pressure suppression.
- `Freeze Procurement Probe`: uses political cover to blunt institutional escalation.

## Verification Record

- `node --check js/data.js`
- `node --check js/game.js`
- `node --check js/ui.js`
- `node --check js/main.js`
- Headless Tier 11 simulation covering committee persistence, ministry selection, control gain, business purchase, and ministry action usage

## Follow-On Work

- Balance bureaucratic-control drift against Tier 8-10 pressure systems during real browser playtests.
- Add Tier 11 art prompts and icon placeholders once the next asset batch is ready.
- Carry the cabinet-era pressure model into Tier 12 legacy scoring and final endings.
