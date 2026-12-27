# Silo design system

Style source: `STYLE-REFERENCE.md` (dark canvas, single violet accent, Archivo, pill shapes).
This file records the Silo concept and every place Silo deviates from that reference, with the reason.

## Concept card
Idea:        Every file sits behind frosted glass until you choose to share it.
Metaphor:    A privacy screen. Frost hides, clear glass shares.
Signature:   Hero share card. Flip the switch and the frost over the file preview clears (backdrop blur 18px to 0) while the link slides in by clip-path.
Emotion:     Calm, private, in control.
Motion verb: Frost and clear. Things blur in, then sharpen. Never bounce.
Screenshot:  Golden-hour landscape, full bleed, a frosted share card floating over it, headline left.

## Palette (token names in globals.css are legacy; values below are live)
| Role | Hex | Token |
|---|---|---|
| Canvas | #1e1e1e | cream-canvas, --background |
| Card surface | #262626 | eclipse-black, --card |
| Nested surface / inputs | #2c2c2c | carbon-ink |
| Hairline | #383838 | parchment-shadow, lavender-mist, --border |
| Void (scrims) | #000000 | void-plum |
| Primary text | #e5e7e6 | ink-black, --foreground |
| Headline text | #ffffff | paper-white |
| Secondary text | #bbbbbb | warm-stone, silver-smoke |
| Tertiary text | #9a9a9a | ash, ash-wisp |
| Accent (only one) | #a381ff | harvest-flame, laser-violet, --primary |
| Light accent text on dark tints | #c9b6ff | (hardcoded) |
| Success | #4ade80 | signal-green |

Deviations from the reference:
- Button labels on #a381ff are #141414, not white. White on #a381ff is 2.9:1 and fails WCAG AA.
- #725d91 (Mauve Veil) is never used for body text: 2.9:1 on #1e1e1e. Decorative only.
- Frosted glass is added on purpose (the user asked for glassmorphism). The reference bans drop shadows; glass panels use blur, 1px white/12% hairline and a 1px inset top highlight, still no drop shadows.

## Glass rules
- `.glass` (blur 22px, rgba(30,30,30,.55)) for floating panels over photography or ambient light.
- `.glass-strong` (blur 28px, rgba(20,20,20,.72)) for the header and anything carrying small text.
- `.card-harvest` is the frosted card; `.ambient` is static violet/amber light that sits behind glass in sections without a photo.
- Max about 6 blurred layers in one viewport (scroll FPS on phones). Never animate backdrop-filter except in the signature.
- Every glass panel with text must pass AA against the worst case behind it; add tint (higher alpha) rather than lowering text contrast.

## Type
- Archivo 700 display, line-height 0.98 to 1.07, tracking -0.02em to -0.035em. Archivo 400/600 for body and UI.
- Figtree 600 for button labels only (`--font-button`).
- JetBrains Mono for links, file names, metadata.
- No serif. `font-serif` utilities resolve to Archivo.

## Shape
- Buttons and tags: pill (300px). Inputs: 99px. Cards and panels: 16px. Small chips: pill.

## Motion
- Eases: --ease-out cubic-bezier(.23,1,.32,1), --ease-in-out cubic-bezier(.77,0,.175,1).
- Press: scale(.97). Hover gated by (hover:hover) and (pointer:fine).
- Reduced motion: no video (poster still), no blur animation, everything visible.
