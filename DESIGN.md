---
name: Uptime Monitor
description: Self-hosted uptime monitoring, read at a glance from a phone.
colors:
  brand-indigo: "#4f46e5"
  brand-indigo-deep: "#4338ca"
  brand-indigo-bright: "#6366f1"
  brand-indigo-soft: "#eef2ff"
  status-up: "#10b981"
  status-down: "#f43f5e"
  status-degraded: "#f59e0b"
  status-pending: "#38bdf8"
  status-paused: "#a1a1aa"
  danger: "#e11d48"
  paper: "#fafafa"
  surface: "#ffffff"
  hairline: "#e4e4e7"
  well: "#f4f4f5"
  ink: "#18181b"
  ink-muted: "#71717a"
  ink-faint: "#a1a1aa"
  night: "#09090b"
  night-surface: "#18181b"
  night-hairline: "#27272a"
  night-ink: "#f4f4f5"
typography:
  page-title:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  stat:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  card-title:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
  micro:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  mono:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brand-indigo}"
    textColor: "{colors.surface}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.brand-indigo-deep}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.paper}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
  badge:
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  status-dot:
    rounded: "{rounded.full}"
    size: "10px"
---

# Design System: Uptime Monitor

## Overview

**Creative North Star: "The Pocket Status Board"**

The app is a status board you carry in your pocket. Most of the time it is opened on a phone seconds after an alert, so every screen answers three questions before anything else: what is down, since when, and has it recovered. The board stays calm. Neutral zinc surfaces and thin hairlines hold dense, technical information without shouting, and the only strong colour comes from status: green when up, red when down, amber when degraded. One indigo accent marks what you can act on.

Calm and dense at the same time. Pack information tightly (12px labels, 14px body, tabular figures, monospace for identifiers), but let neutral space and quiet surfaces carry it, so a full screen still reads as orderly. Precision comes from exact numbers and consistent rhythm, not decoration.

This is not a Grafana-style NOC wall. No dark neon panels, no screens full of competing charts, no glowing accents. Charts are there to support a decision and are shown one at a time, where they answer a question.

**Key Characteristics:**
- Status colour is the loudest thing on any screen, and it always means a state.
- Neutral zinc surfaces, hairline borders, almost no shadow.
- Compact type with tabular figures. Monospace for hashes, SHAs and raw values.
- Phone-first: the page title states the situation ("1 down, 1 degraded"), 16px inputs on iOS, 44px touch targets, safe-area padding, bottom-sheet modals, stacked actions.
- Light and dark themes are equal citizens. Every colour has a dark counterpart.

## Colors

A neutral zinc board with one indigo accent and a strict traffic-light status vocabulary. Canonical values are Tailwind 4's default `zinc`, `indigo` (exposed as `brand-*`), `emerald`, `rose`, `amber` and `sky` palettes; the hex codes above are their sRGB equivalents.

### Primary
- **Brand Indigo** (#4f46e5): primary buttons, switches when on, the active tab underline, the logo tile. It is the colour of *things you act on*.
- **Brand Indigo Deep** (#4338ca): hover state of primary buttons; brand badge text in light mode.
- **Brand Indigo Bright** (#6366f1): focus rings, the response-time line and its area fill, selection tint (at 25%).
- **Brand Indigo Soft** (#eef2ff): background of empty-state icon tiles and brand badges (dark mode: indigo at 10% alpha).

### Status
- **Up Green** (#10b981): status dot for *up*. Text and badges use emerald-600/700 in light mode and emerald-300/400 in dark mode.
- **Down Red** (#f43f5e): status dot for *down*, incident bands on charts (at 20%), *ongoing* incident labels.
- **Degraded Amber** (#f59e0b): status dot and badge for *degraded*.
- **Pending Sky** (#38bdf8): a monitor that hasn't reported yet.
- **Paused Gray** (#a1a1aa, zinc-600 in dark mode): paused monitors.
- **Danger Red** (#e11d48): destructive buttons, error toasts, required-field asterisks and field errors.

### Neutral
- **Paper** (#fafafa) / **Night** (#09090b): page background.
- **Surface** (#ffffff) / **Night Surface** (#18181b, cards at 60% alpha): cards, modals, inputs.
- **Hairline** (#e4e4e7) / **Night Hairline** (#27272a): card borders (often at 80%), input rings, dividers (zinc-100 inside cards).
- **Well** (#f4f4f5): segmented-control tracks, inline code, ghost hover.
- **Ink** (#18181b) / **Night Ink** (#f4f4f5): primary text.
- **Ink Muted** (#71717a): descriptions, secondary metadata, help text (zinc-400 in dark mode).
- **Ink Faint** (#a1a1aa): chart axis labels, timestamps, build info, placeholders.

### Named Rules
**The Status Owns Colour Rule.** Green, red and amber mean up, down and degraded, nothing else. Never use them for decoration, category coding or emphasis. Red appears elsewhere only for destructive actions and errors.

**The One Accent Rule.** Indigo is the only non-status colour. It marks interaction (primary action, focus, selection, active state) and the response-time data line. A second brand hue is not allowed.

**The Quiet Swatch Rule.** Project swatches sit right next to status dots, so they come from a palette that can't be mistaken for a status or the accent: slate #475569 (default), cyan #0e7490, purple #9333ea, fuchsia #c026d3, pink #db2777, stone #78716c. Never green, amber, red, sky or indigo.

## Typography

**Sans:** Inter is named first in the stack (`Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`), but no font file is shipped or loaded, so in practice the platform UI font renders (SF Pro on iPhone and Mac). That's intentional for a self-contained image with a strict CSP.
**Mono:** `ui-monospace, SF Mono, JetBrains Mono, Menlo, monospace`, for commit SHAs, textareas (keys, scripts, headers), inline code and raw values.

### Hierarchy
- **Page title** (600, 24px, tight tracking −0.025em): one per page in `PageHeader`, truncated on one line. On the dashboard it is the status sentence itself, never a greeting.
- **Stat** (600, 24px, tight tracking, tabular figures): the dashboard's summary numbers.
- **Card title** (600, 14px): `CardHeader` titles and section headings inside cards; modal titles go up to 16px.
- **Body** (400, 14px, line-height 20px): list rows, descriptions, dialog text. Inputs are 16px on phones and 14px from `sm` up, to stop iOS from zooming in.
- **Label** (500, 12px): stat labels, badges, field help and errors, segmented controls, small buttons.
- **Micro** (400, 11px, tabular figures): chart axes and build info.
- **Guide prose** (`.prose-guide`): h2 20px/600, h3 16px/600, paragraphs at 28px line-height in Ink Muted.

**The Answer First Rule.** On a monitoring screen, the largest text answers "what is down, and for how long". A row that is down or degraded says so in words with its duration ("Down for 2h 14m · since 09:12"), not only with a coloured dot or the age of the last check.

**The Tabular Figures Rule.** Every number that updates or is compared (counts, percentages, milliseconds, axis ticks) uses `tabular-nums`, so values don't jitter when they refresh.

## Layout

- **Shell:** a fixed 256px sidebar from `lg` (1024px) up. Below that, a sticky 56px top bar with a slide-in drawer (288px, max 85vw). Both are translucent with a backdrop blur over the page.
- **Content:** centred, max width 1280px; padding 16px (safe-area aware) on phones, 24px from `sm`, 32px from `lg`; vertical padding 24px, 40px on desktop.
- **Breakpoints:** `sm` 640px (side-by-side headers, desktop input size), `lg` 1024px (sidebar), `xl` 1280px (dashboard's 2/3 + 1/3 split).
- **Grids:** dashboard stat tiles appear from `sm` (2 columns, 4 from `lg`, 16px gaps); on phones they collapse into one tappable line of counts under the title. Main sections use 24px gaps. Grid cells that hold lists get `min-w-0` so long content never widens the page.
- **Rhythm:** a 4px base. Card padding 16–20px; card headers 20px by 16px; list rows 20px by 12px; 24px under the page header.
- **Density:** compact by default. Lists put name, status, heartbeat bar and latency on one row on desktop; on phones they wrap but stay scannable.
- **Phones:** touch targets are at least 44px tall (buttons, segmented controls, search, nav items, menu); `PageHeader` action buttons stretch to full width; tab strips and filters scroll horizontally without a scrollbar (`no-scrollbar`); modals become bottom sheets (max 92dvh) with safe-area padding at the bottom.

## Elevation & Depth

Nearly flat. Surfaces stand apart through background tone (Paper → Surface) and hairline borders, not shadow. Shadows exist only where something floats above the page.

**Shadow Vocabulary**
- `shadow-xs` (`0 1px 2px rgb(0 0 0 / 0.05)`): resting cards, secondary buttons, inputs, a barely-there lift.
- `shadow-sm` (`0 1px 3px rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): primary and danger buttons, the selected segment of a segmented control, the logo tile (tinted indigo at 30%).
- `shadow-lg` (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): toasts, chart tooltips.
- `shadow-2xl` (`0 25px 50px -12px rgb(0 0 0 / 0.25)`): modals and the mobile drawer.
- Scrims: zinc-950 at 40% with a small backdrop blur behind modals and the drawer.

**The Flat Board Rule.** Something resting on the page never gets more than `shadow-xs`. Larger shadows are only for things that float (toasts, tooltips, dialogs, drawers).

## Shapes

Soft, consistent rounding that gets larger with the size of the element:
- **6px:** badges, inline code, segments inside a segmented control.
- **8px:** buttons, inputs, selects, nav items, chart tooltips, icon tiles.
- **12px:** toasts, guide code blocks, the account box in the sidebar.
- **16px:** cards, modals (top corners only when shown as a bottom sheet on phones), empty-state icon tiles.
- **Full:** status dots, switches.

Borders are 1px hairlines. Inputs and secondary buttons use an inset ring instead of a border, so focus can thicken it to 2px indigo without shifting the layout. Heartbeat bars are rows of thin rounded bars with a 2–3px gap.

## Components

### Buttons
Compact, quiet and specific. Height 40px (`md`) or 32px (`sm`), 8px radius, medium weight, an optional 16px lucide icon with an 8px gap; icon-only buttons are 40px square (36px from `sm`).
- **Primary:** Brand Indigo on white text, `shadow-sm`; hover Brand Indigo Deep; disabled at 50% opacity.
- **Secondary (default):** Surface with an inset Hairline ring and `shadow-xs`; hover Paper (zinc-800 in dark mode).
- **Ghost:** no background, Ink Muted text; hover Well background and Ink text.
- **Danger:** Danger Red, only for confirming a destructive action.
- **Loading:** a spinner replaces the icon and the button is disabled. Disabled buttons use `cursor-not-allowed` and 60% opacity.

### Inputs
Surface with an inset 1px Hairline ring and `shadow-xs`, 8px radius, 40px high, 12px horizontal padding. Focus: a 2px Brand Indigo Bright ring, no outline. Textareas are monospace. Selects use an inline chevron. Password fields have a show/hide toggle. `Field` puts a 14px medium label above, and 12px help (Ink Muted) or an error (Danger) below.

### Switch
44px by 24px track, Brand Indigo when on and Well when off, with a white 20px knob. The label and description sit on the left and stay clickable.

### Cards
16px radius, a 1px Hairline border at 80%, Surface background (Night Surface at 60% in dark mode), `shadow-xs`. `CardHeader` has a 14px semibold title, an optional 12px description and actions on the right, above a zinc-100 divider.

### Badges and status
- **Badge:** 6px radius, 12px medium text, 2px by 8px padding, a tinted background with an inset ring in one tone (zinc, brand, green, red, amber).
- **StatusDot:** a 10px circle in the status colour, with the status also given as screen-reader text. Only *down* dots send out a slow pulse ring (2s); a calm board doesn't move.
- **StatusBadge:** a badge in the matching tone with a 6px static dot and the localised label.

### Navigation
Sidebar items have a 16px icon, 14px medium text and an 8px radius. The active item gets a 4% ink wash (6% white in dark mode), with no colour bar. Tabs are underlined: a 2px Brand Indigo underline on the active tab, muted text on the others, horizontally scrollable on phones. The theme switch is a three-option segmented control (light / system / dark) with icons only.

### Heartbeat Bar (signature)
The board's core glyph. A row of the latest 30 checks as thin vertical bars, 28px tall, coloured by status, so a glance tells the recent story. It goes in monitor rows and on monitor detail pages. Below `md` a compact variant (12 checks, 20px tall, 56px wide) stays on every active row: the signature is never dropped on the phone.

### Monitor row
Status dot, name with a small mono type tag (11px, normal case) and a "TLS 9 d" badge when the certificate expires soon. Down and degraded rows add a status line in rose-700 / amber-700 (400 in dark mode) with the duration and start time, then the translated check message, allowed to wrap to three lines so the host, port or code stays readable. Healthy rows keep a single truncated metadata line.

### Stat tiles
Neutral zinc icon tiles. Only the *Down* tile takes a status tint, and only when its count is above zero (rose for down, amber when only degraded); it then becomes a button that shows the problems. Captions explain the number ("1 paused", "Average, all monitors").

### Response-time chart
An SVG area chart: a Brand Indigo Bright line with a soft gradient fill, horizontal zinc grid lines, 11px tabular axis labels in Ink Faint, Down Red bands at 20% where checks failed, and a dark tooltip that inverts in dark mode. One chart per view, with range presets (1h, 6h, 12h and longer).

### Feedback
- **Modal:** a bottom sheet on phones and centred from `sm` (max 512px, or 672px for `lg`). It slides up in 200ms, the footer actions stack in reverse order on phones, and Escape closes it.
- **Toast:** at the bottom, centred on phones and bottom-right on desktop. Success is ink-inverted (zinc-900 on light, white on dark) for 3.5s; errors are Danger Red for 7s.
- **EmptyState:** a 48px Brand Indigo Soft icon tile, a 14px semibold title, an optional description and an action.
- **QueryError:** an EmptyState in a card with a CloudOff icon and a Retry button.

## Do's and Don'ts

### Do:
- **Do** show what is down, since when, and whether it recovered first on every monitoring screen, and check it at phone width (390px).
- **Do** keep status colours (#10b981 up, #f43f5e down, #f59e0b degraded) strictly for status. Use emerald/rose/amber 700 for small text in light mode and 400 in dark mode.
- **Do** use `tabular-nums` on every changing number and monospace for SHAs, keys and raw values.
- **Do** keep things compact: 14px body, 12px labels, 16–20px card padding. Rely on neutral space and hairlines (#e4e4e7 / #27272a) to keep a dense screen calm.
- **Do** give every colour and surface a dark-mode counterpart, and check both themes.
- **Do** use 16px inputs on phones, safe-area utilities (`safe-x`, `pt-safe`, `pb-safe`) and bottom-sheet modals.
- **Do** keep motion short and functional (150ms fade, 200ms slide-up) and respect `prefers-reduced-motion`.

### Don't:
- **Don't** build a Grafana-style NOC wall: no dark neon panels, no glowing accents, no screens of competing charts.
- **Don't** use green, red or amber decoratively, or add a second accent colour next to indigo.
- **Don't** put more than `shadow-xs` on anything resting on the page; heavier shadows are only for toasts, tooltips, modals and drawers.
- **Don't** load web fonts or assets from a CDN. The strict CSP and the self-contained image rule them out.
- **Don't** add inline scripts or inline event handlers that the CSP would block.
- **Don't** pulse anything except *down* status dots.
- **Don't** use a greeting or decoration as a page title where the status could go.
