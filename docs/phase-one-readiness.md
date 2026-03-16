# Phase One Readiness

Last updated: 2026-03-15

## Trial-Ready Now

The current browser prototype is ready for a first visual trial run with:

- tier 1-3 gameplay loop
- save/load and offline progress
- Rahim tier portraits for tiers 1-3
- business art for `sympathetic_auntie`, `rickshaw_parking`, `beggar_network`, `pirated_dvds`, `fake_sunglasses`, and `herbal_chaa`
- event art for `local_mastaan`, `vat_inspector`, and `competitor_fire`
- automatic web copies generated into `assets/web`

## Still Needed For A Fuller Phase-One Pass

These are the remaining useful assets for the first three tiers:

### Missing business art

- `mobile_topup`
- `agarbatti`
- `grocery_shop`
- `phone_repair`
- `tiffin_delivery`
- `tuition_center`
- `sand_brick`

### Audio not integrated yet

The game runs without sound right now, but these are the next sound assets worth preparing:

- `click_coin.ogg`
- `buy_business.ogg`
- `buy_upgrade.ogg`
- `event_alert.ogg`
- `tier_up.ogg`
- `save_blip.ogg`
- `music_early_loop.ogg`

### Optional polish assets

- `paper_grain.png`
- `newsprint_pattern.png`

## Asset Pipeline

Original generated files can stay large in `assets/portraits`.
The playable build should use resized copies in `assets/web`.

To refresh the web copies after adding new art, run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/resize-assets.ps1
```

Current resize targets:

- portraits -> max 512x768
- business art -> max 256x256
- event art -> max 480x480

## How To Trial Run

Because the prototype is a static browser app, the simplest run path is:

1. Open `index.html` in a browser.
2. Click to earn cash, buy early businesses, and confirm portraits and art render correctly.
3. Watch tier progression from tier 1 to tier 3.
4. Trigger or wait for event cards and confirm event art appears.

If you want a local server instead of opening the file directly, a simple option is:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Recommended Next Asset Batch

The highest-value next batch is:

1. `mobile_topup`
2. `agarbatti`
3. `grocery_shop`
4. `phone_repair`
5. `tiffin_delivery`

That will fill the most noticeable remaining gaps in tier 2 and tier 3.
