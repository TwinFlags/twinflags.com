---
version: 1
name: TwinFlags
description: "A near-black, product-first canvas for TwinFlags (the Celluloid Suite and Project ManyWays). Adapted from the Linear DESIGN.md in VoltAgent/awesome-design-md: one dark canvas, a four-step gray surface ladder, hairline borders, tight negative tracking on display type, and a single chromatic accent: TwinFlags gold (#D2AE60), the color of the twin-flags mark. App screenshots do the heavy lifting; the chrome stays quiet."

colors:
  primary: "#D2AE60"        # TwinFlags gold, from the logo mark
  on-primary: "#0B0A07"
  primary-hover: "#E2C27C"
  primary-focus: "#D2AE60"
  ink: "#F7F8F8"
  ink-muted: "#D0D6E0"
  ink-subtle: "#8A8F98"
  ink-tertiary: "#62666D"
  canvas: "#08090A"
  surface-1: "#101113"
  surface-2: "#16171A"
  surface-3: "#1B1C1F"
  hairline: "#23252A"
  hairline-strong: "#2E3036"
  success: "#27A644"        # status dots only

typography:
  family-sans: "Inter, -apple-system, 'SF Pro Display', system-ui, sans-serif"
  family-mono: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace"
  display-xl: { size: "clamp(44px, 6.4vw, 80px)", weight: 600, lineHeight: 1.05, tracking: "-0.04em" }
  display-lg: { size: "clamp(34px, 4.4vw, 56px)", weight: 600, lineHeight: 1.08, tracking: "-0.035em" }
  display-md: { size: "clamp(30px, 3.6vw, 44px)", weight: 600, lineHeight: 1.12, tracking: "-0.03em" }
  card-title: { size: 20px, weight: 500, lineHeight: 1.25, tracking: "-0.02em" }
  body-lg:    { size: 18px, weight: 400, lineHeight: 1.55, tracking: "-0.01em" }
  body:       { size: 16px, weight: 400, lineHeight: 1.55 }
  body-sm:    { size: 14px, weight: 400, lineHeight: 1.5 }
  caption:    { size: 12px, weight: 400, lineHeight: 1.4 }
  button:     { size: 14px, weight: 500 }
  eyebrow:    { size: 13px, weight: 500, tracking: "0.02em" }

rounded: { xs: 4px, sm: 6px, md: 8px, lg: 12px, xl: 16px, pill: 9999px }
spacing: { base: 4px, card: 24px, section: 120px, container: 1200px }
---

## Overview

TwinFlags makes calm, precise tools: the Celluloid Suite for filmmakers and Project ManyWays for classrooms. The site should feel like the apps: quiet, exact, and out of the way. This system is adapted from Linear's marketing system, rebranded around the TwinFlags mark.

- **One dark canvas.** Every page sits on `canvas` (#08090A). No white sections, no light mode.
- **One accent.** TwinFlags gold (`primary`) appears only on the logo mark, the single primary button in a view, focus rings and the occasional emphasized word. Never as a section or card fill.
- **Gray does the rest.** Hierarchy comes from the surface ladder (`surface-1` to `surface-3`) and 1px `hairline` borders, not from color or shadow.
- **Screenshots are the protagonist.** App UI sits in `surface-1` panels with `rounded.xl` corners and a hairline border.
- **App icons and the ManyWays mark keep their own colors.** They are product artwork, like screenshots. Interface chrome (badges, buttons, tabs, eyebrows) never borrows their colors.

## Colors

| Token | Value | Use |
|---|---|---|
| primary | #D2AE60 | Logo mark, the one primary CTA per view, focus ring, rare emphasis |
| on-primary | #0B0A07 | Text on gold buttons (dark text keeps contrast on gold) |
| primary-hover | #E2C27C | Hovered primary button |
| canvas | #08090A | Page background |
| surface-1 | #101113 | Cards, screenshot panels, inputs |
| surface-2 | #16171A | Secondary buttons, selected tabs, badges, hovered cards |
| surface-3 | #1B1C1F | Menus, nested panels |
| hairline | #23252A | Card borders, dividers |
| hairline-strong | #2E3036 | Button borders, selected tab borders |
| ink | #F7F8F8 | Headlines, emphasized body |
| ink-muted | #D0D6E0 | Nav links, badge text |
| ink-subtle | #8A8F98 | Body copy, captions, footer |
| ink-tertiary | #62666D | Footnotes, tickers, disabled |
| success | #27A644 | "Out now" status dot only |

## Typography

Inter (400/500/600) replaces Linear's proprietary sans. Display type runs at 600 with negative tracking (about -4% at hero size); body stays at 400. No 700+ weights. Mono is reserved for screenplay and slate-style tickers.

## Components

- **button-primary**: `primary` background, `on-primary` text, 14px/500, 8px radius, 40–44px tall, 0 16px padding. Hover lifts to `primary-hover`. At most one per view.
- **button-secondary**: `surface-2` background, `ink` text, 1px `hairline-strong` border, same shape.
- **button-tertiary**: text only, `ink-muted`, arrow suffix.
- **card**: `surface-1`, 1px `hairline`, `rounded.lg` 12px, 24px padding. Hover: border goes to `hairline-strong`, no lift, no glow.
- **screenshot-panel**: `surface-1`, 1px `hairline`, `rounded.xl` 16px, 24px padding.
- **badge / status pill**: `surface-2`, `ink-muted`, 12px, pill radius, 2px 8px; a 6px `success` dot for "Out now", `ink-tertiary` dot for "Coming soon".
- **segmented tabs**: pill tabs; default `ink-subtle` on transparent, selected `surface-2` + `ink` + `hairline-strong` border.
- **eyebrow**: 13px/500, `ink-subtle`, optional leading gold 6px dot.
- **top-nav**: canvas, 64px tall, gold mark + wordmark left, links in `ink-muted`, one secondary button right.
- **footer**: canvas, hairline top rule, `ink-subtle` 14px.

## Do

- Use gold once per view. If two buttons sit together, one is primary and the rest are secondary.
- Separate sections with space (120px) and hairlines, not with color blocks or rounded white panels.
- Keep motion subtle: fades and short rises. No colored glows.

## Don't

- Don't add a second accent (no per-app greens, purples or ambers in the chrome).
- Don't use gradients, spotlight cards or colored shadows.
- Don't pill-round CTAs or set display type above 600.
- Don't copy Linear's name, logo or lavender: this is the TwinFlags brand.
