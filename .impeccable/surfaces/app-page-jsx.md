---
version: 1
slug: "app-page-jsx"
primary_target: "app/page.jsx"
related_targets: []
---

# Surface: Nova product page (/)

Mode: Persuade. Audience: a shoe brand's product and e-commerce team judging Nova as a pitch, usually on a laptop or projector in a bright meeting room; secondary, runners on phones. Action: pick colorway and size, then "Notify me at launch" (email draft; not for sale). Proof: the live 3D model, chapter camera views, concept specs (labelled as concept). Constraints: PRODUCT.md; NB concept disclaimer stays; fast static page.

## Direction contract

THESIS: Nova as a metro screen: black ground, flat colour tiles, giant light lowercase cropped off the edge, and no chrome, so type and tiles are the interface. The live 3D shoe is the hero, and the tiles beside it are the doors into its parts. Refuses the white sports-brand PDP grid and the dark neon "premium" hero (no glow, no gradients, no glass).

OWN-WORLD: Pure black ground everywhere. White ink, set in Open Sans: Light for giant lowercase headlines that run off the right edge, Regular for body, Semibold only for small labels. Flat square-cornered tiles, dark grey at rest, with no borders, bevels, shadows or gradients. One accent colour owns every live state, and it belongs to the selected colorway, like a phone's theme accent: cyan for Sea Salt, magenta for Phantom, lime for Solar Orange. Selection floods a tile with the accent, with black text on it. Tiles tilt toward the pointer when pressed.

STORY: Visitor sees "nova" huge and cropped, the shoe large and live, and part tiles beside it. They tap "midsole" and the camera flies to the foam while the tile floods accent. They drag to spin, read upper, midsole and fit as they scroll, pick a colorway (and the accent changes everywhere) and a size, then tap "notify me at launch".

FIRST VIEWPORT: Left ~58%: black stage, giant lowercase "nova" cropped off the stage's right edge at the top, the shoe beneath it, draggable, and a row of four square part tiles (upper, midsole, heel, outsole) along the bottom. Right: the buy column on black: price, summary, three pressing tiles, size tile grid, and a full-width accent tile "notify me at launch" with an arrow, then concept specs.

FORM: Metro Tiles (catalogue challenger digital-design-canon-metro-typographic-tiles, chosen by the user from round 2); seed:c93ecc323d46e555.

Signature interaction: part tiles fly the camera to that part of the shoe and flood with the accent; scrolling on releases the focus back to the chapter view. Drag spins the shoe with inertia. Motion grammar: camera flights, tile press tilt, accent cross-fade on colorway change; nothing else enters.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
