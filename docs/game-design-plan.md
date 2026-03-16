# Corrupt Clicker Game Design Plan

## Overview

- Working title: `Corrupt Clicker`
- Campaign title: `Bhai Saheb: From Footpath to Fonobhaban`
- Genre: satirical incremental / clicker game
- Platform: desktop-first browser game with offline-friendly local save
- Core fantasy: rise from a broke street hustler to the peak of state power by balancing hustle, patronage, intimidation, bribery, laundering, media control, and public image

## Design Intent

The project should feel funny, sharp, and mechanically rich without becoming unreadable. The player is meant to laugh at the absurdity, feel the tension of growing risk, and steadily unlock more complex systems as Rahim Mia climbs the ladder.

Three design goals shape the whole game:

1. Escalation: every few tiers should meaningfully change what the player is managing, not just the numbers.
2. Readability: even when the economy becomes large, the player should always understand what is generating money, what is generating danger, and what to do next.
3. Satirical distance: the game should use fictional names and composite archetypes rather than target real people directly.

## Creative Guardrails

- The world is inspired by familiar political and bureaucratic patterns, but the cast should remain fictional and composite.
- The humor should punch up at systems, incentives, and hypocrisy, not at vulnerable people.
- The tone can be ridiculous, but the mechanics must stay legible and fair.
- The game should never require real-money spending or manipulative timers.
- Player-facing content should remain suitable for satire, not propaganda.

## Player Experience

The player journey should feel like this:

1. Scrappy survival through manual clicking.
2. First taste of passive income and petty corruption.
3. Expansion into organized intimidation and local influence.
4. Transition from street power to party power and elected office.
5. State capture, global scrutiny, and endgame legacy choices.

## Core Loop

1. Click to generate immediate resources.
2. Spend on businesses, upgrades, and people.
3. Increase passive income and unlock new mechanics.
4. Manage rising heat, investigations, and public-image problems.
5. Complete tier goals to reach the next rung of power.

## Resource Model

| Resource | Purpose | First meaningful use |
| --- | --- | --- |
| Cash / Taka | Primary spend currency | Tier 1 |
| Influence | Political progression and unlocks | Tier 3 |
| Public Support | Elections, optics, legitimacy | Tier 4-5 |
| Fear | Boosts coercive systems but raises blowback | Tier 4 |
| Black Money | High-risk income that must be laundered | Tier 6 |
| Connections | Elite shortcuts and institutional control | Tier 7+ |
| Legacy Score | Endgame score / moral branch pressure | Tier 12 |

## Progression Arc

### Chapter 1: Survival Hustle

- Tier 1: The Footpath Philosopher
- Tier 2: The Street Entrepreneur
- Tier 3: The Micro-Businessman

Focus:

- Clicking, passive income, simple random threats, first upgrade chains
- Establish Rahim's personality and the game's humor

### Chapter 2: Local Muscle

- Tier 4: The Mastaan
- Tier 5: The Party Cadre
- Tier 6: The Union Boss

Focus:

- Fear vs support tension
- Henchmen and local political patronage
- Black money and laundering begin

### Chapter 3: Elected Corruption

- Tier 7: The Upazila Chairman
- Tier 8: The District Heavy
- Tier 9: The Divisional Godfather

Focus:

- Election mini-games
- Bureaucratic capture
- Media pressure, audits, NGO scrutiny, major contracts

### Chapter 4: State Capture

- Tier 10: The Member of Parliament
- Tier 11: The Minister

Focus:

- Coalition maintenance
- International actors
- Ministry-level wealth extraction and institutional shielding

### Chapter 5: Apex and Consequence

- Tier 12: Prime Minister

Focus:

- Final election
- Legacy vs greed
- Multiple endings and New Game+

## System Pillars

### Clicking

- Each tier changes the primary click verb so the fantasy keeps evolving.
- Clicks should remain relevant even in late game through bursts, elections, and event responses.

### Businesses

- Every tier introduces a new economic layer with themed passive-income sources.
- Businesses should have identities, flavor, and different risk profiles, not just bigger numbers.

### Upgrades

- Upgrades should provide clear fantasy and mechanical meaning: click boosts, passive multipliers, threat reduction, unlocks, and special interactions.
- Most upgrades should be one-time purchases for readability.

### Threat and Heat

- Early game uses local heat and harassment.
- Mid game evolves into formal scrutiny and ACC pressure.
- Threat escalation should come from player behavior, especially high-risk income and poor laundering.

### People / Network

- Buying people should feel like expanding a corruption web.
- Each person must have a clear mechanical role and a humorous bio.
- Portrait cards and category grouping are important for readability and payoff.

### Laundering

- Laundering is the central counterweight to black-money generation.
- The player should visibly understand the white vs black ratio at all times once this system unlocks.

### Elections

- Elections are pacing spikes, not background math.
- They should briefly push the player back into an active click challenge with preparatory strategy.

### News Ticker and Flavor

- The ticker is both atmosphere and feedback.
- Headlines should react to tier, systems, and scandal level.
- Flavor text should keep the satire human and specific.

### Jail and Failure Pressure

- Failure should sting but not hard-stop progression.
- Jail, raids, shutdowns, and seizures should be temporary setbacks or partial losses, not run-ending punishments.

### Endings

- Endings should reward different playstyles:
- greed ending
- dynasty ending
- reform ending
- public-adoration ending

## UI / UX Direction

- Desktop-first, three-column layout.
- Left: portrait, click action, immediate resources.
- Center: businesses, upgrades, network, laundry, achievements, roadmap.
- Right: threat meters, current event, log, major status summaries.
- Bottom: continuous news ticker.

Visual direction:

- Forest green, cream, saffron, and warning red.
- Newspaper-meets-poster aesthetic.
- Character portrait evolves noticeably every few tiers.
- UI should feel bold and satirical, not generic dashboard software.

## Audio Direction

- Tier bands should have distinct background music moods.
- Short, readable SFX matter more than a huge soundtrack early on.
- Audio should reinforce satire without becoming annoying during long idle sessions.

## Scope Strategy

The game is too large to implement all at once. The practical production path is:

1. Build a polished vertical slice for tiers 1-3.
2. Add the threat, fear, and support layer for tiers 4-6.
3. Add elections, people, and media systems for tiers 7-10.
4. Finish ministries, endgame, endings, and New Game+.

## Content and Asset Wishlist

Priority assets for the next production pass:

- 3 placeholder Rahim portraits for tiers 1-3
- Business icons for early-game businesses
- 3-5 short UI SFX: click, upgrade, threat alert, tier-up, save
- 1 looping early-game music track
- Optional caricature portraits for key people cards

## Success Criteria

The project is on track when:

- The first three tiers are fully playable and funny.
- Save/load and offline progress are dependable.
- The player always has a clear goal.
- The satire lands through flavor, not just labels.
- New content can be added mostly by editing data rather than engine code.

## Open Design Questions

- How far should the game lean into fictional parties versus generic labels?
- Should the player choose a party during the first run or unlock that choice later?
- How punishing should jail and major threat failures be in practice?
- How much late-game inflation or number-abbreviation complexity is acceptable?
