# How To Play The Current Prototype

## What Is Playable Right Now

The browser prototype now supports the full 12-tier climb:

1. The Footpath Philosopher
2. The Street Entrepreneur
3. The Micro-Businessman
4. The Mastaan
5. The Party Cadre
6. The Union Boss
7. The Upazila Chairman
8. The District Heavy
9. The Divisional Godfather
10. The Member Of Parliament
11. The Minister
12. Prime Minister

This is a complete playable alpha, not just a vertical slice. The whole arc is present, but balance, art, audio, and polish are still evolving.

## Starting The Game

- Open `index.html` in a desktop browser.
- If `file://` causes storage issues, run `python -m http.server 8000` and open `http://localhost:8000`.
- Your progress auto-saves during play and again when the tab is hidden or closed.

## Main Controls And Tabs

- Main action button: manual income and tier flavor actions
- `Businesses`: passive-income generators and long-term economy scaling
- `Upgrades`: one-time permanent bonuses
- `Network`: people / fixers / henchmen once mid-game systems unlock
- `Laundry`: black-money washing and ACC management from Tier 6 onward
- `Office`: election campaigns and office promotion at Tiers 7, 10, and 12
- `Media`: pressure control and scandal suppression from Tier 8 onward
- `Immunity`: elite cover actions from Tier 9 onward
- `Coalition`: parliamentary alliance maintenance from Tier 10 onward
- `Ministry`: portfolio choice and ministry actions from Tier 11 onward
- `Legacy`: endgame score, ending preview, and New Game+ from Tier 12 onward
- `Roadmap`: high-level progression overview
- `Save` / `Reset`: manual persistence and full local wipe

## Core Loop

1. Click the main action button to earn your first cash.
2. Buy businesses so money continues to grow while you focus on threats.
3. Buy upgrades and people to improve income, protection, and pressure control.
4. Watch the current active risk meter, because every phase adds a new way to lose momentum.
5. Resolve event cards quickly. Ignored pressure usually compounds into worse penalties.
6. Hit the current tier goals shown on the left panel to unlock the next tier.

## What The Main Stats Mean

- `Cash`: your main spendable currency
- `Cash / sec`: passive income from owned businesses
- `Influence`: political reach and soft power
- `Public support`: popularity, optics, and mass goodwill
- `Fear`: intimidation and local obedience
- `Connections`: elite access, bureaucratic shortcuts, and cover
- `Black money`: dirty income that must be laundered before it becomes safe
- `Street heat`: early-game trouble and visibility
- `ACC pressure`: investigation risk created by dirty money and poor laundering
- `Media pressure`: scandal visibility and narrative blowback
- `Institutional pressure`: higher-level state concern and system pushback
- `Coalition stability`: how loyal your parliamentary bloc remains
- `Bureaucratic control`: how much the state machine obeys you instead of resisting
- `Legacy score`: endgame historical verdict meter

## How The Pressure Layers Escalate

- Tiers 1-5 mostly teach `Heat`, local events, and cash survival.
- Tier 6 adds `Black Money`, `Laundry`, and `ACC Pressure`.
- Tier 7 makes `Connections` and elections mandatory.
- Tier 8 adds `Media Pressure`.
- Tier 9 adds `Institutional Pressure`.
- Tier 10 adds `Coalition Stability`.
- Tier 11 adds `Bureaucratic Control`.
- Tier 12 adds `Legacy Score` and ending conditions.

## Phase-By-Phase Advice

### Tiers 1-3

- Click aggressively early, because manual income matters more than it ever will again.
- Buy cheap passive businesses quickly instead of hoarding cash.
- Keep some reserve money for nuisance events.
- By Tier 3, influence matters enough that pure cash scaling is not enough.

### Tiers 4-6

- Fear and support start mattering, so pure greed becomes less stable.
- Buy people when they unlock. They are not flavor only.
- Once Tier 6 starts, do not ignore `Laundry`. Black money is powerful, but unchecked ACC pressure will punish you.
- A clean ratio that looks merely acceptable in the early Tier 6 window can still become dangerous later.

### Tiers 7-10

- At Tier 7, win office before trying to brute-force your way through locked content.
- Use `Connections` as a strategic resource, not just a number to stockpile.
- Tier 8 and Tier 9 are much smoother if you actively spend on `Media` and `Immunity` actions.
- At Tier 10, coalition upkeep is part of your economy. If you ignore it, growth elsewhere stops mattering.

### Tiers 11-12

- Pick a ministry that supports your current weaknesses, not just your highest-number fantasy.
- Use ministry actions to keep pressure layers from stacking on top of each other.
- At Tier 12, legacy becomes the final tension. Some actions make ruling easier while making the ending harsher.
- Do not seal the ending immediately unless you like your current preview. You can keep pushing the score and pressure profile first.

## Elections, Endings, And New Game+

- Tier 7 introduces the first election.
- Tier 10 promotes Rahim to `Member Of Parliament`.
- Tier 12 unlocks the `Prime Minister Power Struggle`.
- After winning the top office, the `Legacy` tab becomes the final control room.
- Legacy actions can raise or lower your score while also affecting support, fear, coalition stability, and pressure.
- When you are satisfied with the current projected outcome, use `Seal legacy`.
- After an ending is locked, `Begin New Game+` resets the climb while preserving ending history and awarding dynasty renown bonuses.

## Saving And Offline Progress

- The game auto-saves every 30 seconds.
- It also saves when the page is hidden or closed.
- Offline gains are capped and reduced for balance.
- Save data lives in your local browser storage.
- Reset removes the local save and starts from Tier 1.

## Useful Playtest Questions

- Does each new tier add a real decision, or only bigger numbers?
- Do the pressure meters feel readable when several are active at once?
- Does the Tier 6 laundering loop feel understandable?
- Do the Tier 7, Tier 10, and Tier 12 office battles feel worth the buildup?
- Are ministry and legacy actions strong enough to feel exciting without trivializing the endgame?
