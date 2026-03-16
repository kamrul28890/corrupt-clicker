# Image Prompt Pack

This file is specifically for photo-based image generation.

Workflow assumption:

- you find a free photo on the internet
- you use that image as the base/reference image
- you apply the prompt below in Gemini or another image model
- you export the result as a game asset

## Best Workflow

1. Choose a clean base photo with simple lighting and a readable pose.
2. For Rahim, use the same base person across tier variants so he looks like the same character.
3. Generate the output in a square format when possible.
4. Save portraits and scene art as PNG or WebP.
5. Save icons as PNG with transparent background first. SVG is optional later.

## Important Rules

- Keep all characters fictional and composite.
- Do not make Rahim resemble a real politician.
- Use stylized editorial illustration, not photorealism.
- Keep faces readable and expressions strong.
- Prefer chest-up or half-body portraits for character images.
- Prefer transparent or plain backgrounds.

## Global Style Block

Append this style language to most prompts:

"Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, fictional Bangladeshi urban setting influence, no text, no watermark, no photorealism, no resemblance to real politicians."

## Global Negative Prompt

Use this when the image model supports negative prompts:

"no text, no watermark, no logo, no photorealistic face, no extra fingers, no deformed hands, no blurry cluttered background, no cinematic darkness hiding the face, no resemblance to any real politician"

## Current Production Images

These are the images most worth generating now.

### `assets/portraits/rahim_t1.png`

Use as base photo:

- a young Bangladeshi or South Asian man
- chest-up or half-body
- neutral or slightly serious expression
- simple background
- no sunglasses
- not too fashionable

Prompt:

"Use the source photo only as face structure and pose reference. Transform the person into Rahim Mia at tier 1, a poor but sharp fictional Bangladeshi street struggler. Medium brown skin, dark slightly messy hair, expressive clever eyes, faded check lungi, worn short-sleeve shirt, barefoot or worn sandals if visible, light stubble, dusty Dhaka street mood, subtle pleading energy on the surface but calculation underneath, chest-up or half-body portrait, transparent or plain background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, fictional Bangladeshi urban setting influence, no text, no watermark, no photorealism, no resemblance to real politicians."

### `assets/portraits/rahim_t2.png`

Use as base photo:

- ideally the same base man as tier 1
- slightly more active or confident pose is okay
- simple background

Prompt:

"Use the source photo only as face structure and pose reference. Transform the person into Rahim Mia at tier 2, a fictional Bangladeshi street entrepreneur. Keep him clearly the same man as tier 1, but more confident and more energetic. Medium brown skin, dark hair slightly tidier, cheap printed shirt with sleeves rolled up, plastic sandals if visible, sling bag or market-goods energy, hints of pirated DVDs or fake sunglasses near him, lively street seller confidence, chest-up or half-body portrait, plain or transparent background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, fictional Bangladeshi urban setting influence, no text, no watermark, no photorealism, no resemblance to real politicians."

### `assets/portraits/rahim_t3.png`

Use as base photo:

- ideally the same base man as tier 1 and tier 2
- cleaner posture and calmer expression preferred

Prompt:

"Use the source photo only as face structure and pose reference. Transform the person into Rahim Mia at tier 3, a fictional Bangladeshi small-business owner who is trying to look respectable. Keep him clearly the same man as earlier, but now cleaner, better groomed, and more self-important. Medium brown skin, dark combed hair, clean collared shirt, cheap watch, pen in pocket, ledger notebook or receipt book, confident negotiation-ready expression, chest-up or half-body portrait, plain or transparent background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, fictional Bangladeshi urban setting influence, no text, no watermark, no photorealism, no resemblance to real politicians."

### `assets/portraits/local_mastaan.png`

Use as base photo:

- South Asian adult man
- smug or confrontational expression
- broad or swaggering pose works well

Prompt:

"Use the source photo as pose and face reference. Transform the person into a fictional local mastaan from a Bangladeshi neighborhood, small-time thug confidence, cheap swagger, intimidating but not glamorous, shirt partly open or cheap local tough-guy fashion, maybe umbrella or chain or mobile phone as visual cue, chest-up or half-body portrait, slight sneer, plain or transparent background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, no text, no watermark, no photorealism."

### `assets/portraits/vat_inspector.png`

Use as base photo:

- South Asian adult man
- office-worker or bureaucratic face works well
- neutral shirt and simple pose preferred

Prompt:

"Use the source photo as pose and face reference. Transform the person into a fictional Bangladeshi VAT inspector, tidy shirt, bureaucratic haircut, suspicious smile, clipboard or file folder in hand, officious but slightly slippery personality, chest-up or half-body portrait, plain or transparent background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, no text, no watermark, no photorealism."

### `assets/portraits/competitor_rival.png`

Use as base photo:

- South Asian adult man
- irritated or insecure expression works well

Prompt:

"Use the source photo as pose and face reference. Transform the person into a fictional local business rival, insecure but aggressive, trying too hard to look powerful, cheap businessman clothing, tense jaw, annoyed expression, slightly petty energy rather than true authority, chest-up or half-body portrait, plain or transparent background. Stylized digital illustration for a satirical political clicker game, editorial illustration feel, slightly exaggerated but humane, strong silhouette, clean readable shapes, medium-detail rendering, no text, no watermark, no photorealism."

## Early Business Icon Prompts

For icons, it is completely fine to generate PNG first. We can use PNG icons in the prototype.

Prompt pattern for all icons:

"Transform the reference into a clean game icon with transparent background, bold silhouette, simple stylized illustration, readable at small size, limited color palette, no text, no watermark, not photorealistic, suitable for a satirical clicker game UI."

### `assets/icons/sympathetic_auntie.png`

Base photo idea:

- older South Asian woman
- or a bowl of food plus an older woman reference

Prompt:

"Transform the reference into a clean game icon of a sympathetic auntie figure for a satirical clicker game, older Bangladeshi woman, kind but slightly scolding face, food bowl or purse as a prop, warm and readable silhouette, transparent background, simple stylized illustration, readable at small size, no text, no watermark, not photorealistic."

### `assets/icons/rickshaw_parking.png`

Base photo idea:

- a rickshaw front, wheel, or parked rickshaw

Prompt:

"Transform the reference into a clean game icon of a Dhaka rickshaw parking spot, focus on colorful rickshaw front or wheel silhouette, simple stylized illustration, bold readable shape, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/beggar_network.png`

Base photo idea:

- three standing figures
- or coins and silhouettes

Prompt:

"Transform the reference into a clean game icon representing a beggar network, three simplified human figures with coin or bowl cues, satirical but readable, strong silhouette, transparent background, simple stylized illustration, no text, no watermark, not photorealistic."

### `assets/icons/pirated_dvds.png`

Base photo idea:

- DVD stack
- cheap plastic sleeves

Prompt:

"Transform the reference into a clean game icon of pirated DVDs, stack of discs in cheap sleeves, slightly scrappy market feel, strong silhouette, transparent background, simple stylized illustration, no text, no watermark, not photorealistic."

### `assets/icons/fake_sunglasses.png`

Base photo idea:

- oversized sunglasses

Prompt:

"Transform the reference into a clean game icon of fake market sunglasses, oversized flashy frames, cheap luxury vibe, strong silhouette, transparent background, simple stylized illustration, no text, no watermark, not photorealistic."

### `assets/icons/herbal_chaa.png`

Base photo idea:

- tea cup, kettle, or steaming street tea glass

Prompt:

"Transform the reference into a clean game icon of herbal chaa, steaming tea glass or kettle with street-stall personality, simple stylized illustration, strong readable silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/mobile_topup.png`

Base photo idea:

- cheap mobile phone, recharge card, keypad phone, or SIM card pack

Prompt:

"Transform the reference into a clean game icon of mobile top-up reselling, simple phone and recharge-card visual, bold silhouette, transparent background, simple stylized illustration, no text, no watermark, not photorealistic."

### `assets/icons/agarbatti.png`

Base photo idea:

- incense sticks or incense smoke

Prompt:

"Transform the reference into a clean game icon of agarbatti incense, bundle of incense sticks with curling smoke, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/grocery_shop.png`

Base photo idea:

- small shop front
- hanging goods
- scale or jars

Prompt:

"Transform the reference into a clean game icon of a tiny neighborhood grocery shop, small storefront with hanging goods or shop scale, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/phone_repair.png`

Base photo idea:

- opened phone, screwdriver, repair bench

Prompt:

"Transform the reference into a clean game icon of secondhand phone repair, opened mobile phone with small repair tool, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/tiffin_delivery.png`

Base photo idea:

- stacked tiffin carrier
- lunchbox carrier

Prompt:

"Transform the reference into a clean game icon of tiffin delivery, stacked metal tiffin carrier with motion or delivery feel, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/tuition_center.png`

Base photo idea:

- chalkboard, exercise book, or student desk

Prompt:

"Transform the reference into a clean game icon of a tuition center, chalkboard and notebook or study setup, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

### `assets/icons/sand_brick.png`

Base photo idea:

- stack of bricks, sand pile, or construction materials

Prompt:

"Transform the reference into a clean game icon of sand and brick supply, stacked bricks with construction-material feel, simple stylized illustration, strong silhouette, transparent background, no text, no watermark, not photorealistic."

## Optional Texture Image Prompts

### `assets/textures/paper_grain.png`

Prompt:

"Create a subtle paper grain texture for a game UI, cream paper surface, light organic grain, very low contrast, seamless feel, no text, no objects, usable as a soft background texture."

### `assets/textures/newsprint_pattern.png`

Prompt:

"Create a subtle newsprint texture for a satirical newspaper-inspired game UI, faint print grain and paper imperfection, low contrast, seamless feel, no text, no headlines, usable as a soft background texture."

## Future Rahim Portrait Backlog

These are not urgent, but if you want to work ahead, use these filenames and prompt directions.

### `assets/portraits/rahim_t4.png`

Prompt direction:

"Rahim as a fictional local enforcer, louder body language, rough authority, darker local tough-guy styling, more intimidating posture, still clearly the same man."

### `assets/portraits/rahim_t5.png`

Prompt direction:

"Rahim as a fictional party cadre, rally energy, party scarf or badge, slogan-shouting confidence, political street operator, still clearly the same man."

### `assets/portraits/rahim_t6.png`

Prompt direction:

"Rahim as a fictional union boss, broader posture, cheap wealth signals, rings, phones, more intimidating and comfortable with power, still clearly the same man."

### `assets/portraits/rahim_t7.png`

Prompt direction:

"Rahim as a fictional elected local chairman, office authority, cheap suit or panjabi, local-government confidence, still clearly the same man."

### `assets/portraits/rahim_t8.png`

Prompt direction:

"Rahim as a fictional district power broker, better tailoring, more polished status, sunglasses or motorcade-adjacent swagger, still clearly the same man."

### `assets/portraits/rahim_t9.png`

Prompt direction:

"Rahim as a fictional regional godfather, expensive formal wear, guarded expression, heavy status energy, still clearly the same man."

### `assets/portraits/rahim_t10.png`

Prompt direction:

"Rahim as a fictional member of parliament, white panjabi, ceremonial polish, national-level confidence, still clearly the same man."

### `assets/portraits/rahim_t11.png`

Prompt direction:

"Rahim as a fictional minister, elite bureaucratic aura, reading glasses optional, total comfort inside power, still clearly the same man."

### `assets/portraits/rahim_t12.png`

Prompt direction:

"Rahim as a fictional prime minister, calm insulated authority, formal regalia or pristine white formal clothing, flag-backdrop energy, still clearly the same man."

## Practical Note On File Types

For your workflow:

- portraits: PNG or WebP is perfect
- icons: PNG with transparent background is totally acceptable for now
- JPEG is okay for source photos, but final exports should preferably be PNG or WebP
- SVG is best only for clean vector icons, but you do not need to generate SVG to move forward
