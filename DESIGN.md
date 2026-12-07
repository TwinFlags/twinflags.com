---
version: 2
name: TwinFlags
description: "Dark, product-first chrome for TwinFlags (the Celluloid Suite and Project ManyWays). Adapted from the Raycast DESIGN.md in VoltAgent/awesome-design-md: the marketing page reads like the apps themselves. Near-black canvas, a faint surface ladder, hairline borders, Inter with ss03, a white primary button, floating app windows and a command-palette hero. The one signature moment is a band of diagonal TwinFlags-gold stripes across the top of each hero."

colors:
  primary: "#FFFFFF"          # the primary button: white, black text
  primary-pressed: "#E8E8E8"
  on-primary: "#000000"
  ink: "#F4F4F6"
  body: "#CDCDCD"
  mute: "#9C9C9D"
  ash: "#6A6B6C"
  stone: "#434345"
  canvas: "#07080A"
  surface: "#0D0D0D"
  surface-elevated: "#101111"
  surface-card: "#121212"
  hairline: "#242728"
  hairline-soft: "rgba(255,255,255,0.08)"
  hairline-strong: "rgba(255,255,255,0.16)"
  gold: "#D2AE60"             # TwinFlags mark
  stripe-start: "#F6D98E"     # hero stripe band, light end
  stripe-end: "#7A5418"       # hero stripe band, deep end
  live: "#59D499"             # "Out now" dot only
  key-bg-start: "#1A1A1A"
  key-bg-end: "#0D0D0D"

typography:
  family: "Inter, -apple-system, 'SF Pro Display', system-ui, sans-serif"
  features: '"calt", "kern", "liga", "ss03"'
  mono: "'JetBrains Mono', ui-monospace, Menlo, monospace"
  display-xl: { size: "clamp(48px, 7.4vw, 96px)", weight: 600, lineHeight: 1.02, tracking: "-0.03em" }
  display-lg: { size: "clamp(36px, 4.8vw, 64px)", weight: 600, lineHeight: 1.08, tracking: "-0.025em" }
  heading:    { size: 20px, weight: 500, lineHeight: 1.4, tracking: "0.01em" }
  body-lg:    { size: 18px, weight: 400, lineHeight: 1.6 }
  body:       { size: 16px, weight: 400, lineHeight: 1.6 }
  body-sm:    { size: 14px, weight: 400, lineHeight: 1.6 }
  caption:    { size: 12px, weight: 400, lineHeight: 1.5, tracking: "0.03em" }
  button:     { size: 14px, weight: 500, tracking: "0.01em" }

rounded: { xs: 4px, sm: 6px, md: 8px, lg: 10px, xl: 16px, full: 9999px }
spacing: { card: 24px, section: 160px, container: 1200px }
---

## Overview

The TwinFlags site should feel like opening one of the apps. Following Raycast's lead, the marketing page *is* the product: real app screens float in glass-edged windows, and the hero is a command palette for the whole Celluloid Suite. Everything sits on one continuous near-black canvas.

- **One dark mode.** `canvas` from top to bottom. No white sections.
- **White is the action color.** The primary button is a white, 8px-radius button with black text. Everything else is monochrome.
- **Gold is the brand moment, not a button color.** TwinFlags gold appears in the logo, in the diagonal **stripe band** at the top of each hero, and in a soft glow under hero windows. The stripe band is used once per page.
- **Hairlines, not shadows, on cards.** Cards step up the surface ladder (`surface` → `surface-elevated` → `surface-card`) with 1px `hairline` borders. Floating app windows are the one place depth is allowed.
- **Product color lives in product art.** App icons, app screenshots and the ManyWays butterfly keep their own colors. Chrome never borrows them.

## Signature components

- **stripe-band**: three to five long diagonal bars (about -18°) in a `stripe-start` → `stripe-end` gradient, blurred slightly at the edges and fading into the canvas. Top of the hero only.
- **app-window**: a floating window frame with macOS traffic-light dots, a title, a 1px `hairline-strong` border, `rounded.xl`, and a gold-tinted glow beneath. Holds a real screenshot.
- **command-palette**: `surface` card, `rounded.xl`, a search row ("Search the Celluloid Suite…"), rows with a 20px app icon, a label, a quiet subtitle and a keycap shortcut at the right. The active row lifts to `surface-card`. The footer shows `⌘ K` and `↵` keycaps.
- **keycap**: 20px tall, `rounded.xs`, 12px text, `key-bg-start` → `key-bg-end` gradient, 1px `hairline`, inset top highlight.
- **button-primary**: white, black text, 14px/500, 8px radius, 40px tall.
- **button-secondary**: transparent with a 1px `hairline-strong` border, white text. Hover fills `surface-elevated`.
- **pill-tabs**: segmented control on `surface`; the active pill is `surface-card` with white text.
- **bento tile**: `surface`, 1px `hairline`, `rounded.lg`–`xl`, 24–28px padding, product art bleeding off one edge.
- **badge**: `surface-elevated`, 12px, 4px radius; a 6px `live` dot for "Out now", an `ash` dot for "Coming soon".

## Typography

Inter with `font-feature-settings: "calt","kern","liga","ss03"` site-wide (the ss03 alternate `g`). Display runs at 600 with light negative tracking; body and buttons sit at 0 to +0.01em. Mono is for screenplay tickers and shot labels.

## Do

- Keep one white primary button per view. Use secondary buttons for the rest.
- Lead every app section with a big, real screenshot in an app-window.
- Use keycaps for shortcuts and app-palette hints.

## Don't

- Don't use gold as a button fill or text color in body copy.
- Don't repeat the stripe band below the hero.
- Don't add drop shadows to cards, or pad cards beyond 28px.
- Don't use Raycast's name, logo, red stripes or command copy. This is the TwinFlags brand.
