---
version: 1
slug: "app-page-jsx"
primary_target: "app/page.jsx"
related_targets: []
---

# Surface: Nova product page (/)

Mode: Persuade. Audience: a shoe brand's product and e-commerce team judging Nova as a pitch, usually on a laptop or projector in a bright meeting room; secondary, runners on phones. Action: pick colorway and size, then "Notify me at launch" (email draft; not for sale). Proof: the live 3D model, chapter camera views, concept specs (labelled as concept). Constraints: PRODUCT.md; NB concept disclaimer stays; fast static page.

## Direction contract

THESIS: Nova as a real product page. The live 3D shoe on a pale studio panel is a configurator; a white buy column beside it, one ink action, a sticky buy bar.

OWN-WORLD: White page, near-black ink, and a pale warm studio panel behind the shoe whose tone follows the colorway. Barlow Condensed uppercase for headlines and figures, Barlow for body and labels. Pill actions and controls, 10px option cells, hairline rules. Every action and selected state is ink; the shoe and swatch chips are the only colour. No accent, gradients or glass; only the sticky bar and toast float.

STORY: Visitor sees the shoe live on the studio panel with the price and options beside it. They tap "Midsole" and the camera flies to the foam; they turn the shoe with the arrow buttons or by dragging, pick a colorway (the panel tone shifts) and a size, and tap "Notify me at launch". Scrolling through upper, midsole and fit, the sticky bar keeps the action in reach, and the page ends on a launch call to action.

FIRST VIEWPORT: Left ~59%: the studio panel with "NOVA" in its top-left corner, chapter progress top-right, the live shoe centred, and turn buttons around a pill of part views (Upper, Midsole, Heel, Outsole) along the bottom. Right: price, summary, colour swatch cards, size grid, a full-width ink pill "Notify me at launch", and three quick specs.

FORM: Interactive 3D Configurator (ui-ux-pro-max landing pattern) in a studio product-shot world, chosen through ui-ux-pro-max and unslop at the user's request; replaces Metro Tiles (seed:c93ecc323d46e555).

Signature interaction: part views fly the camera to that part of the shoe; scrolling on hands the camera back to the chapter view. Drag, the turn buttons and the arrow keys spin the shoe with inertia. Motion grammar: camera flights, the studio panel tone fading with the colorway, the sticky bar sliding up; nothing else enters.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
