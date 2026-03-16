# Asset Checklist

This list is ordered by current production priority for the playable 12-tier browser prototype.

For prompt-friendly visual descriptions, see `docs/asset-art-direction.md`.
For copy-paste photo-to-image prompts, see `docs/image-prompt-pack.md`.

## Priority 1: Prepare Next

### 1. Rahim portraits for tiers 4-12

Needed files:

- `assets/portraits/rahim_t4.png`
- `assets/portraits/rahim_t5.png`
- `assets/portraits/rahim_t6.png`
- `assets/portraits/rahim_t7.png`
- `assets/portraits/rahim_t8.png`
- `assets/portraits/rahim_t9.png`
- `assets/portraits/rahim_t10.png`
- `assets/portraits/rahim_t11.png`
- `assets/portraits/rahim_t12.png`

Recommended spec:

- 1024x1024 or larger
- transparent background preferred
- bust or half-body framing
- consistent camera angle and placement across the full set
- export format: PNG or WebP

Visual direction:

- Tier 4-5: local enforcer and party machine confidence
- Tier 6-7: organized power, union muscle, and elected-office polish
- Tier 8-10: district-to-national operator, sharper tailoring, heavier entourage energy
- Tier 11-12: cabinet-to-state-leader presentation, composed and dangerous rather than flashy

### 2. Core UI sound effects

Needed files:

- `assets/audio/click_coin.ogg`
- `assets/audio/buy_business.ogg`
- `assets/audio/buy_upgrade.ogg`
- `assets/audio/event_alert.ogg`
- `assets/audio/tier_up.ogg`
- `assets/audio/save_blip.ogg`

Recommended spec:

- OGG or WAV
- 44.1 kHz
- short and punchy
- most under 1 second

### 3. Music loops

Needed files:

- `assets/audio/music_early_loop.ogg`
- `assets/audio/music_mid_loop.ogg`
- `assets/audio/music_endgame_loop.ogg`

Recommended spec:

- 60 to 120 seconds
- loop-friendly start and end
- restrained enough to sit under frequent clicking
- early mood: melancholy, sly, street-level
- mid mood: busier, more political, more swagger
- endgame mood: ceremonial, tense, and slightly ominous

## Priority 2: Prepare Soon

### Late-game icon batches

Prepare these families next:

- laundry-front icons for Tier 6
- office / election icons for Tier 7 and Tier 10
- media / newspaper / district project icons for Tier 8
- immunity / institution / elite-fixer icons for Tier 9
- committee / parliament / diplomat icons for Tier 10
- ministry / bureaucracy icons for Tier 11
- legacy / monument / state-institution icons for Tier 12

Recommended spec:

- SVG preferred
- PNG is acceptable if SVG is not practical
- 256x256 minimum for raster exports
- transparent background
- strong silhouette first, detail second

### Event art or portraits

Useful files:

- `assets/portraits/local_mastaan.png`
- `assets/portraits/vat_inspector.png`
- `assets/portraits/competitor_rival.png`
- `assets/portraits/principal_secretary_mahira.png`
- `assets/portraits/security_adviser_khaled.png`
- `assets/portraits/dynasty_strategist_sumaiya.png`
- `assets/portraits/chief_whip_hannan.png`

These can be caricature-style and do not need to be realistic.

### UI texture helpers

Useful files:

- `assets/textures/paper_grain.png`
- `assets/textures/newsprint_pattern.png`

These are optional polish assets for the cream/newspaper presentation.

## Priority 3: Nice To Have Later

- ending-panel illustrations
- special office-background art for Tier 10-12
- alternate business icons for repeated late-game content packs
- more named NPC portraits across the network, coalition, and ministry layers

## Writing / Flavor Assets

Not file-based, but useful to prepare:

- more click flavor lines for tiers 7-12
- more ticker headlines for tiers 8-12
- short satirical bios for late-game people cards
- ending epilogue text variants

## Style Guidance

Aim for:

- caricature or satirical realism, not photorealism
- strong shapes that still read at small sizes
- consistency between portraits and icons
- a warm green / cream / saffron / red visual family

## If You Want To Send Assets In Batches

Best next batch:

1. `rahim_t4` through `rahim_t12`
2. `click_coin`, `event_alert`, `tier_up`, `buy_business`, `buy_upgrade`, `save_blip`
3. one small late-game icon pack for either `office`, `ministry`, or `legacy`

That batch will make the biggest visible difference across the fully playable build.
