---
name: Nova
description: A concept road-running shoe shown as a metro screen. Black ground, flat tiles, giant light lowercase, and a live 3D shoe you open part by part.
colors:
  black-ground: "#000000"
  white-ink: "#ffffff"
  muted-ink: "#9a9a9a"
  tile: "#1f1f1f"
  tile-hover: "#2b2b2b"
  rule: "#2a2a2a"
  accent-sea-salt-cyan: "#00bde3"
  accent-phantom-magenta: "#e6007e"
  accent-solar-lime: "#a4e600"
  on-accent: "#000000"
  error: "#ff6b5e"
typography:
  display:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "clamp(180px, 30vw, 460px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "clamp(64px, 9vw, 140px)"
    fontWeight: 300
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "clamp(36px, 3.6vw, 54px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Open Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  none: "0px"
spacing:
  tile-gap: "6px"
  gutter: "clamp(20px, 4vw, 64px)"
  section: "clamp(80px, 10vw, 140px)"
components:
  tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.white-ink}"
    rounded: "{rounded.none}"
  tile-selected:
    backgroundColor: "{colors.accent-sea-salt-cyan}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
  primary-button:
    backgroundColor: "{colors.accent-sea-salt-cyan}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
    height: "64px"
    padding: "0 20px"
---

# Nova

## Overview

Nova is a concept daily trainer pitched to a shoe brand. The page is built like a metro screen: a black ground, white ink and flat square tiles, with no chrome. The name runs giant and light across the stage and off its right edge, and the live 3D shoe sits in front of it. Four part tiles (upper, midsole, heel, outsole) are the doors into the shoe. Pressing one flies the camera to that part and floods the tile with the accent.

**North Star: "The Metro Screen".** Typography and flat colour do all the work. Nothing is decorated, and only live states get colour.

## Colors

### Primary

One accent at a time, and it belongs to the selected colorway, the way a phone's theme colour does: cyan `#00bde3` for Sea Salt, magenta `#e6007e` for Phantom, lime `#a4e600` for Solar Orange. The accent fills selected tiles, the main buttons, the open FAQ icon and the launch headline. Text on an accent is always black (4.6:1 or better).

### Neutral

Pure black ground, white ink, muted grey `#9a9a9a` for secondary text (7.4:1 on black), and two tile greys (`#1f1f1f` at rest, `#2b2b2b` on hover). Hairline rules are `#2a2a2a`.

### Named Rules

**One Accent.** A screen shows one accent. Changing the colorway changes it everywhere at once.
**Colour Means Live.** Only selected, pressed or call-to-action elements get the accent. Static content stays black, white and grey.

## Typography

Open Sans, self-hosted by next/font, in three weights: Light 300 for every headline, Regular 400 for reading, and Semibold 600 for small labels. Headlines, labels and tile text are lowercase.

### Hierarchy

- Display: the name on the stage, 180–460px Light, cropped by the stage edge.
- Headline: section titles and the launch headline, 64–140px Light.
- Title: chapter titles, 36–54px Light.
- Body: 17–19px Regular, line-height 1.55–1.6, tabular numbers.
- Label: 13–15px Semibold for legends and small captions.

### Named Rules

**Light Is Loud.** Size, not weight, makes a headline. Headlines never go bolder than 300.

## Layout

On desktop the stage is pinned on the left and the buy column scrolls on the right. Chapters scroll beneath the buy box and drive the camera. The chapter pivot (overview, upper, midsole, fit) sits bottom-right of the stage, with the current chapter in white. Below 900px the stage pins to the top half of the screen and the part tiles form a row along its bottom edge.

## Elevation & Depth

Flat. No shadows, gradients, glass or glow. The only depth on the page is the 3D shoe and its contact shadow.

### Named Rules

**No Chrome.** Tiles have no border, radius or shadow.

## Shapes

Every shape is square: tiles, buttons, swatches, captions. Tiles sit 6px apart.

## Components

### Tiles

Flat `#1f1f1f` squares. Hover lifts the grey a step. Pressing tilts the tile toward the finger (up to 7°) and scales it to 0.97. A selected tile floods with the accent and its text turns black.

### Part tiles

Four 108px tiles on the stage (56px tall on mobile). Each one flies the camera to a fixed view of that part and holds the shoe at its resting turn. Pressing the same tile again, or scrolling on, hands the camera back to the chapters.

### Buttons

The main buttons are 64px accent bars with lowercase 22px text and a square-capped arrow on the right.

### Navigation

A black bar with a hairline rule underneath: the lowercase "nova" wordmark, muted lowercase links, and an accent "notify me" tile.

## Do's and Don'ts

### Do:

- Keep headlines Light and lowercase, and let size carry them.
- Use the accent only for live states and calls to action.
- Keep black text on the accent.

### Don't:

- Add rounded corners, borders, shadows or gradients to tiles.
- Use more than one accent on a screen.
- Add icons where a word will do; arrows and the FAQ plus are the only glyphs.
