---
name: Nova
description: A concept road-running shoe released like a 1960s French pop single, with a live 3D cover star.
colors:
  sleeve-tangerine: "#fe5800"
  sleeve-beige: "#f6d6b3"
  sleeve-turquoise: "#00c7c3"
  deep-brown-ink: "#3a1f16"
  brown-ink-soft: "#5a3426"
  label-off-white: "#fff8ee"
  label-muted: "#7a5244"
  cover-white: "#ffffff"
  error-red: "#a3241b"
typography:
  display:
    fontFamily: "Bagel Fat One, system-ui, sans-serif"
    fontSize: "clamp(88px, 13vw, 210px)"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bagel Fat One, system-ui, sans-serif"
    fontSize: "clamp(52px, 7vw, 96px)"
    fontWeight: 400
    lineHeight: 0.9
  title:
    fontFamily: "Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.4vw, 50px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Semi Condensed, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.1em"
rounded:
  pill: "999px"
  card: "24px"
spacing:
  gutter: "clamp(20px, 4vw, 64px)"
  nav-height: "64px"
  control-gap: "6px"
  field-gap: "22px"
components:
  button-primary:
    backgroundColor: "{colors.deep-brown-ink}"
    textColor: "{colors.label-off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "58px"
  button-primary-hover:
    backgroundColor: "{colors.brown-ink-soft}"
  button-outline:
    textColor: "{colors.deep-brown-ink}"
    rounded: "{rounded.pill}"
    padding: "9px 20px"
  button-outline-hover:
    backgroundColor: "{colors.deep-brown-ink}"
    textColor: "{colors.label-off-white}"
  option-pill:
    textColor: "{colors.deep-brown-ink}"
    rounded: "{rounded.pill}"
    height: "44px"
  option-pill-selected:
    backgroundColor: "{colors.deep-brown-ink}"
    textColor: "{colors.label-off-white}"
  label-card:
    backgroundColor: "{colors.label-off-white}"
    textColor: "{colors.deep-brown-ink}"
    rounded: "{rounded.card}"
    padding: "clamp(24px, 2.6vw, 36px)"
  track-row-playing:
    backgroundColor: "{colors.deep-brown-ink}"
    textColor: "{colors.label-off-white}"
    rounded: "{rounded.pill}"
    padding: "6px 14px 6px 10px"
---

# Design System: Nova

## Overview

**Creative North Star: "The Pop Single"**

Nova is presented like a 1960s French pop single. Each colorway is a pressing with its own flat, saturated sleeve colour, and the 3D shoe is the cover star: large, cropped by the edge of the stage, and set against the colour with nothing between them. The fat, rounded logotype sits huge on the cover, the chapters are the tracklist, and the buy panel is the off-white printed label.

One colour owns the entire page at a time and belongs to the selected pressing. Switching colorway cross-fades the whole ground, every page region at once, along with the shoe's own tint. Everything else is deep brown ink and off-white. The density is a record sleeve's: a few large things, set confidently, with plenty of flat colour between them.

**Key Characteristics:**
- One flat sleeve colour per pressing, covering the whole page and cross-fading on change
- A fine, warm paper grain over every region, as if offset-printed on matte stock
- A fat rounded logotype for the name and section titles only
- Narrow grotesque caps for tracklists, labels and specs; sentence case for reading
- Rounded pills for every control; off-white rounded label cards for dense content

## Colors

A three-pressing palette of flat sleeve colours, with one brown ink and one off-white doing all the other work.

### Primary
- **Tangerine Sleeve** (sleeve-tangerine): the Sea Salt pressing's ground and the page's default. It is also the theme colour.
- **Warm Beige Sleeve** (sleeve-beige): the Phantom pressing's ground; the dark grey shoe reads strongly against it.
- **Turquoise Sleeve** (sleeve-turquoise): the Solar Orange pressing's ground, the complement of the orange shoe.

### Neutral
- **Deep Brown Ink** (deep-brown-ink): all reading text on every ground, rules, the primary button, selected options, and the playing track row.
- **Soft Brown Ink** (brown-ink-soft): summary text inside label cards and the primary button's hover.
- **Label Off-White** (label-off-white): label cards, the text on brown fills, and the footer's text.
- **Label Muted** (label-muted): secondary text inside label cards: spec terms, fine print, the price note.
- **Cover White** (cover-white): the logotype and section titles on the tangerine ground only.

### Named Rules
**The One Sleeve Rule.** The page has exactly one ground colour at a time, set by the selected pressing through `html[data-colorway]`. Nothing else on the page is a saturated colour except the shoe.

**The Legible Pressing Rule.** Every ground must keep deep brown ink at 4.5:1 or better, and every logotype colour at 3:1 or better as large text. That is why the logotype is white on tangerine and brown on beige and turquoise. A new pressing chooses its ground against this rule before anything else.

## Typography

**Display Font:** Bagel Fat One (with system-ui)
**Body Font:** Barlow Semi Condensed (with system-ui)

**Character:** A bubbly, heavy sleeve logotype paired with a narrow, plain grotesque, much like a record's cover lettering against its printed tracklist.

### Hierarchy
- **Display** (400, clamp(88px, 13vw, 210px), 0.85): the product name on the cover, and nowhere else.
- **Headline** (400, clamp(52px, 7vw, 96px), 0.9): section titles (Specifications, Details, Questions).
- **Title** (700, clamp(34px, 3.4vw, 50px), 1, uppercase): chapter titles set straight on the sleeve colour.
- **Body** (400, 17px, 1.55, tabular figures): reading text; 19px in chapters, kept to about 480px wide.
- **Label** (600–700, 12–15px, 0.08–0.1em tracking, uppercase): tracklist rows, navigation, field legends, spec terms, the primary button.

### Named Rules
**The Logotype Is Rare Rule.** Bagel Fat One sets the name, the price and section titles. It never sets a sentence, a button or a label.

## Layout

On desktop the product section is a two-column grid: the cover stage takes about 58% (1.4fr) and stays pinned under the 64px navigation. The column on the right holds the label card and then the three chapters, each about one screen tall, so scrolling plays the tracklist. Page gutters are clamp(20px, 4vw, 64px).

Below 900px the cover pins across the top at 46% of the viewport height, and the tracklist becomes a single row of four pills along its bottom edge. Chapters scroll underneath, and progress is measured from the middle of the visible area below the cover. Sections below the product (specs, details, questions) are full-width, separated by 2px brown rules, with a two-column head (title, then a short lede) that stacks on phones.

## Elevation & Depth

Flat. Depth comes from the 3D shoe and its soft brown contact shadow on the printed ground, never from the interface. Cards and pills sit flat on the sleeve colour with no shadow. The one exception is the transient toast, which floats with a soft brown ambient shadow (`0 16px 32px -18px rgba(58, 31, 22, 0.6)`).

### Named Rules
**The Printed Surface Rule.** Interface parts are printed on the sleeve, not lifted off it. Add a shadow only to something that genuinely floats above the page, like a toast.

## Shapes

Two shapes do everything: the full pill (999px) for every control, and the rounded label card (24px) for dense content and photographs. Rules are 2px solid deep brown. Option pills use a 2px border in 28%-opacity brown, which turns solid brown when hovered or selected.

## Components

### Buttons
- **Shape:** full pill (999px).
- **Primary:** deep brown fill with off-white uppercase label text, full width, 58px tall. It is the only filled button on the page ("Notify me at launch").
- **Hover / Focus:** the fill lightens to soft brown, and the button shrinks slightly (0.985) while pressed. Focus shows a 3px brown outline offset by 3px.
- **Outline:** a 2px brown pill with uppercase text (the navigation "Notify me"), which fills brown on hover.

### Chips
- **Style:** pressing pills show a 24px colour dot and the pressing's name; size pills are 44px tall in a six-column grid (four on phones).
- **State:** a selected pill fills deep brown with off-white text. Unselected pills keep only the light brown border.

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** label off-white with deep brown text.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Internal Padding:** clamp(24px, 2.6vw, 36px).

### Navigation
- **Style:** a sticky 64px bar in the current sleeve colour, with a 2px brown bottom rule. The wordmark is in Bagel Fat One. Links are uppercase tracked labels that gain a 2px brown underline on hover. On phones the links collapse behind a menu toggle.

### Tracklist
The chapters, numbered like the tracklist on a sleeve. Each row is a pill button with a track number and an uppercase title. The playing track (the chapter currently in view) is the only filled row: deep brown with off-white text. Clicking a row scrolls its chapter to the reading line.

### Cover Stage
A transparent WebGL canvas over the sleeve colour. Visitors can drag the shoe horizontally to spin it; a released flick coasts, slows, then eases back to the chapter's camera view. The left and right arrow keys nudge it the same way. Vertical swipes still scroll the page on touch screens. Changing pressing cross-fades the ground colour over 0.7s and lerps the shoe's material tints at the same time.

## Do's and Don'ts

### Do:
- **Do** give each new colorway its own flat sleeve colour, and check it against the Legible Pressing Rule before using it.
- **Do** keep all reading text in deep brown ink, at 17px or larger.
- **Do** use the pill for every control and the 24px label card for every dense block.
- **Do** keep motion to the camera's chase, the spin, and the pressing cross-fade; respect prefers-reduced-motion by removing the fades and smooth scrolling.

### Don't:
- **Don't** add a second saturated colour to a page; only the shoe may carry one.
- **Don't** set Bagel Fat One below headline size or use it for running text, buttons or labels.
- **Don't** put labels or kickers above headings; the heading speaks for itself.
- **Don't** add shadows to cards or pills; they are printed on the sleeve.
