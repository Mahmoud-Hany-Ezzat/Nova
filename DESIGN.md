---
name: Nova
description: A concept road-running shoe shown as a real product page. The live 3D shoe sits on a pale studio panel beside a white buy column, with one black action.
colors:
  paper: "#ffffff"
  studio-sea-salt: "#eeece7"
  studio-phantom: "#e3e2df"
  studio-solar: "#f2e7dd"
  ink: "#141210"
  ink-soft: "#57534e"
  line: "#dedbd5"
  fill: "#f4f2ee"
  error: "#b42318"
typography:
  headline:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "clamp(52px, 6.5vw, 96px)"
    fontWeight: 600
    lineHeight: 0.9
  title:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "clamp(40px, 4vw, 60px)"
    fontWeight: 600
    lineHeight: 0.95
  figure:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  control: "10px"
  panel: "14px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(80px, 10vw, 136px)"
components:
  primary-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "56px"
  option:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  option-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
---

# Nova

## Overview

Nova is a concept daily trainer pitched to a shoe brand. The page follows the 3D configurator pattern: the live shoe is the hero, and price, colour, size and the main action sit beside it. On desktop the shoe sits on a pale studio panel pinned on the left; the buy column and three chapters scroll on the right and move the camera. Named turn buttons and four part views (upper, midsole, heel, outsole) work alongside drag and the arrow keys. Once the main button scrolls away, a sticky bar keeps the price and action in reach.

**North Star: "The Studio Shot".** The page should look like a photo shoot with an order form beside it. The shoe supplies the only colour.

## Colors

### Primary

Near-black ink `#141210` on white. Every action and every selected state is ink: the main button, the selected size, the active part view, the selected swatch's outline.

### Neutral

The studio panel behind the shoe is warm paper that changes tone with the colorway: `#eeece7` for Sea Salt, `#e3e2df` for Phantom and `#f2e7dd` for Solar Orange. Secondary text is `#57534e` (7.4:1 on white). Hairlines are `#dedbd5`.

### Named Rules

**The Shoe Is the Colour.** Swatch chips are the only coloured marks besides the 3D shoe itself. The page adds no accent of its own.

## Typography

Barlow Condensed, uppercase and semibold, for headlines, and medium weight for figures (price, quick specs). Barlow sets body text and labels. Both are self-hosted by next/font.

### Hierarchy

- Headline: section titles and the launch headline, 52–96px.
- Title: chapter titles, 40–60px.
- Figure: price and quick specs, 30–44px, medium.
- Body: 17–18px, line-height 1.55–1.6, tabular numbers.
- Label: 13–15px medium for legends, controls and captions.

## Layout

Desktop: the studio panel takes 1.45 parts and the buy column 1 part. The panel holds the name in its top-left corner, the chapter progress list in its top-right corner, and the turn and part-view controls along its bottom edge. Below 900px the panel pins to the top half of the screen, the controls stretch across its bottom, and the progress list is hidden.

## Elevation & Depth

Mostly flat. Only the sticky buy bar and the toast float, with one soft shadow. Depth otherwise comes from the 3D shoe and its contact shadow.

## Shapes

Pill shapes for actions and the part-view control, 10px corners for options, 14px for photos and the toast, circles for the turn buttons and swatch chips.

## Components

### Primary button

A 56px ink pill with white 17px medium text. Hover lightens it to `#37322d`; press scales it to 0.985.

### Options

Colour swatches are bordered cards with a round chip and the name; the selected one gets a 2px ink outline. Sizes are bordered cells that fill with ink when chosen.

### Stage controls

Two 44px round turn buttons on either side of a pill-shaped part-view control. The active part fills with ink. Choosing it again, or scrolling on, hands the camera back to the chapters.

### Sticky buy bar

An ink pill showing name, colour and size, price and a white "Notify me" button. It slides up once the main button has scrolled above the viewport and sits over the buy column on desktop.

## Do's and Don'ts

### Do:

- Let the shoe carry the colour; keep the page ink, white and warm paper.
- Give every drag interaction a button or key alternative.
- Keep the main action in reach on every scroll position.

### Don't:

- Add an accent colour, gradients or glass.
- Use more than one filled action in view at a time, the sticky bar aside.
- Write claims the specs can't back.
