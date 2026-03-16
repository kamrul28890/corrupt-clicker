# Tier 10 Plan: The Member Of Parliament

## Status

Implemented as a first playable slice on 2026-03-15.

## Fantasy

Rahim reaches parliament and discovers that national politics is less about speeches and more about vote counts, committee access, and very expensive reassurance.

## Core Systems

- MP promotion campaign layered on top of the existing office/election framework
- Coalition Stability as a live late-game upkeep meter
- Committee choice fork with different late-game bonuses
- Repeatable coalition actions that trade money, pressure, and support for parliamentary control
- Tier 10 parliament and diplomatic events tied to coalition health

## Playable Slice Included

- Tier 10 authored businesses, people, upgrades, events, ticker headlines, and election definition
- promotion path from `Upazila Chairman` to `Member of Parliament`
- `Coalition` tab with committee selection and repeatable coalition moves
- coalition stability status card in the right column
- office UI updated to show promotion targeting instead of only first-office capture
- coalition stability goal support for tier progression

## Committee Forks

- `Budget Oversight Committee`: strongest clean-cash scaling, but worsens ally greed
- `Foreign Affairs Committee`: best pressure reduction and connection growth
- `Energy and Infrastructure Committee`: best dirty-money upside and project scaling

## Coalition Actions

- `District Patronage Distribution`
- `Whip Vote Discipline`
- `Embassy Reassurance Circuit`
- `Committee Favor Swap`

These are intentionally repeatable and cost-scaled so coalition control feels like upkeep rather than a one-time unlock.

## Verification Record

- `node --check` passed for `js/data.js`, `js/game.js`, `js/ui.js`, and `js/main.js`
- headless simulation confirmed:
  - Tier 10 promotion can start from an `Upazila Chairman` save
  - MP campaign enters the `campaigning` state correctly
  - coalition systems activate after winning the MP seat
  - all 4 coalition actions and all 3 committee choices appear
  - committee selection persists and coalition actions raise stability

## Follow-On Work

- balance coalition drift, action costs, and committee bonuses in-browser
- add Tier 10 portrait and parliament/diplomat icon assets
- build Tier 11 ministry systems on top of the now-stable office, pressure, and coalition framework
