# Godawan Design System

**Godawan** — artisan single malt, distilled in Alwar, Rajasthan. "Born and nurtured in Rajasthan." The brand is named for the Godawan (Great Indian Bustard), Rajasthan's critically endangered state bird; every bottle contributes to its conservation. Brand descriptor: **The Spirit of the Desert**.

Products/surfaces represented: the single malt range (Series 01–04, e.g. "Rich & Rounded"), packaging, social media, and brand touch points. No website, app or codebase was supplied.

## Sources
- `uploads/Godawan Brand Guidelines.pdf` — 26 pages, image-only (design principles, primary KBAs: wordmark, bird, Colours of the Desert, KBA grid; secondary KBAs: craft illustration, 6-row barley pattern, provenance stamp).
- `uploads/Godawan Copy Glossary.pdf` (08.22) — tone of voice, core stories, yes/no glossary.
- `uploads/Godawan LOGO1_Dark 2.png`, `uploads/Godawan bird.png`.
- Fonts: Beaurencourt FY (Light, Regular), Trade Gothic LT family (Light → Bold No.2, Condensed No.18, Bold Condensed No.20, Extended, obliques).
- **Not received:** `Godawan Tool Kit_revised_04.10.22-2.pdf` (listed in the brief but absent from uploads).

---

## CONTENT FUNDAMENTALS
- **British English.** flavour, honouring, centre, colour.
- **First person plural.** "We", "our". The brand is "us"; never speak of Godawan in third person. Address the reader directly ("you") where natural.
- **Active, premium, not flowery.** Engaging, dynamic verbs; confident closing CTA.
- **Never loud or boastful.** No exclamation marks. No "Cheers". Avoid: perfection, amazing, astounding, best.
- **Length.** Social posts 15–20 words, centred on one core story; talking about ourselves up to 30–35. Copy on visuals: 4–5 words max.
- **Casing.** Headlines and labels in uppercase condensed caps; script accents in sentence/lower case ("artisan whisky", "Summary"); body in sentence case.
- **No emoji.**
- **Vocabulary (YES):** Single Malt; Artisan single malt; The Spirit of the Desert; Born and nurtured in Rajasthan; Singularly exceptional environment; Exquisitely crafted; A nurturing spirit; A mark of our heritage; Fierce devotion to our roots; Slow-trickle distilled from locally sourced six-row barley; Uniquely matured at temperatures often reaching 100°F; Finished in special casks selectively curated with Indian botanicals; Incredible depths of flavour; Meticulously handcrafted; Made with care & purpose.
- **Avoid (NO):** whisky/whiskey (as descriptor), Indian single malt, Desert malt/Desert whisky, Intimidating, Environmental conservation, Our cause, "An incredible depth of flavour".
- **Core stories:** The Spirit · The Land · The Ingredients · The Mark of Our Heritage · Our Difference · Our Liquid · Our Sustainable Beliefs.
- Examples:
  - "Our single malts are slow-trickle distilled from locally-sourced barley. And you can trace every bottle of Godawan to a barley farm or a cluster of barley farms."
  - "Serve with a dash of sparkling water and a garnish of dried orange. Then enjoy."
  - On visual: "A legacy of craftsmanship" · "The art of quiet appreciation" · "Made for moments of beauty".

## VISUAL FOUNDATIONS
- **Colour — Colours of the Desert.** Light Sandstone `#EEE2D3` dominates (the vastness of the desert); Desert Sandstone `#E2B889` adds warmth (logo band, ribbons); **Teal `#179B97`** is the single vibrant pop (headings, script accents, small areas); grey `#9DA2A7` and black as slivers. Proportion bar ≈ 60 / 25 / 8 / 4 / 3. Series variants pair a muted base with one pop: 02 dusty pink + orange, 03 sage + magenta, 04 stone + blue.
- **Type.** Trade Gothic Bold Condensed No.20 in wide-tracked caps for headlines and labels; Trade Gothic LT for body; Beaurencourt FY copperplate script for accents, always paired after a condensed headline ("KBA GUIDELINES *Colours of the Desert*", "OUR PRIMARY KBAS / *Summary*"). The GODAWAN wordmark is a handcrafted logotype — use the PNG, never typeset it.
- **Signature heading:** grey/teal condensed caps + teal script on the same line or stacked.
- **Backgrounds.** Warm paper `#F0E7E0` with a faint linen/laid-paper texture and hairline horizontal rules. No gradients. Full-bleed photography appears in collages.
- **Imagery.** Warm, sun-lit Rajasthan: sandstone arches, stepwells, dunes, artisans' hands, turbans in vivid red, barley fields, whisky glass in hard light with long shadows. Warm, high-sun, slightly matte; pops of teal/red from life. Arranged as tight collage grids with thin paper gutters.
- **Illustration.** Hand-tinted engraving of the bustard (with barley stalk) inside the "BORN AND NURTURED IN RAJASTHAN" ring; craft illustrations inspired by Rajasthani stone engraving (line-art florals, embossed tone-on-tone); 6-row barley border pattern; teal provenance stamp ("Alwar Distillery Rajasthan · Slow trickle distilled · Exotic cask curation"). Never recolour, stretch, crop through, or repeat on one surface.
- **Line of origin.** The wordmark always sits on a sandstone band (the "line of origin"), either bleeding infinitely to the edge or cropped to the lockup.
- **Labels.** Square sandstone ribbons with white condensed caps pin the corners of panels.
- **Corners.** Square everywhere (radius 0). Only tags/pills and radio/switch are round.
- **Borders.** Hairline 1px warm grey, or 1px ink for inputs/outline buttons. Thin frames around image panels.
- **Shadows.** Essentially flat. A soft warm shadow only for floating UI (dialog, toast).
- **Cards.** No radius, no border by default, sandstone/paper/ink fills; image zooms 3% on hover.
- **Motion.** Slow, calm fades and eases (`cubic-bezier(.22,.61,.36,1)`, 150/300/700ms). No bounce.
- **Hover.** Ink buttons lighten slightly; outline buttons invert; text links shift to teal/ink; images zoom subtly. **Press:** 1px downward nudge, no scale.
- **Transparency/blur.** Only an ink scrim (55%) behind dialogs. No glassmorphism.
- **Layout.** Generous whitespace, wide left text column + right image panels (landscape spreads), 12-col grid, 1200px container, 96–144px section rhythm.

## ICONOGRAPHY
The guidelines define no icon set; the brand relies on illustration, the seal, and typography. No icon font, SVG sprite or emoji. Unicode is limited to ✓ / ✕ for correct/incorrect usage and × for close. If UI icons are required, use **Lucide** (CDN) at 1.25px stroke in ink — this is a substitution, flagged.

## Index
- `styles.css` — imports `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`.
- `fonts/` — Beaurencourt FY + Trade Gothic LT binaries.
- `assets/` — `logo-lockup.png` (trimmed), `logo-lockup-fullres.png`, `logo-seal.png`, `logo-wordmark.png`, `godawan-bird-illustration.png`.
- `guidelines/` — foundation specimen cards (Type, Colors, Spacing, Brand).
- `components/` — React primitives (below).
- `ui_kits/website/` — illustrative brand website (see its README disclaimer).
- `SKILL.md` — agent skill entry point.

## Components
- core: **Button**, **Eyebrow**, **Ribbon**, **Tag**
- forms: **Input**, **Select**, **Checkbox**, **Radio**, **Switch**
- content: **Card**, **ProductCard**, **Quote**
- navigation: **Tabs**
- feedback: **Dialog**, **Toast**, **Tooltip**

No source defined a component inventory (guidelines only), so this is a standard set sized to a premium spirits brand. Ribbon and Eyebrow come directly from guideline motifs.
