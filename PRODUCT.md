# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: a shoe brand's product, e-commerce and brand team reviewing Nova as a pitch, a proposed direction for how a running-shoe product page could work. They judge whether the page sells a shoe better than their current product detail pages, and whether the idea is buildable.

Secondary: runners who land on the live site, who need to understand the shoe, choose a colorway and size, and know it is not on sale.

## Product Purpose

Nova is an independent concept product page for a New Balance running shoe. It shows that a live 3D model can do the job of a product photo set: the shoe stays on screen while the details scroll, the camera moves to the part of the shoe each detail describes, and colorways recolour the model in place.

Success: a brand reviewer leaves convinced the 3D-led page explains the product more clearly than static photography, and that it loads fast enough to ship.

## Positioning

The 3D model is the product page, not a hero decoration. Every chapter is tied to a camera view of the real shoe, and configuration (colorway) happens on the model itself.

## Operating Context

Reviewed in a browser, often shared as a link in a pitch or presented on a laptop in a meeting; also opened on phones. Deployed as a static Next.js site on Vercel at https://nova-woad-gamma.vercel.app.

## Capabilities and Constraints

- Next.js 16 App Router, React Three Fiber, drei, three.js; plain CSS. Static prerendered page.
- One GLB model (New Balance 997 from Sketchfab, Draco-compressed, about 550 KB) with four materials: Sole, Outer, Laces, Inner. Colorways are tints over the existing textures, so they can darken or hue-shift but not lighten the base.
- Three colorways: Sea Salt, Phantom, Solar Orange. US Men's sizes 7 to 13.
- Not for sale. The only action is a launch-notification email draft to hello@nova-concept.dev.
- Content lives in `src/product.js`; camera waypoints in `src/experience/scenes.js`.
- Performance is a requirement: minimal JS, canvas paused off-screen, optimised images and self-hosted fonts.

## Brand Commitments

- Nova is presented as an independent New Balance concept, with the non-affiliation disclaimer kept on the page and in the README.
- The 3D model and photography show New Balance branding; that stays as is.

## Evidence on Hand

- 3D model: `public/sneaker-optimized.glb`.
- Photography: `src/assets/side.jpg`, `bottom.jpg`, `light.jpg`, `dark.jpg` (same grey shoe on different sets; not colorway shots).
- Specs (weight, drop, stack) are concept figures, not measured; the page must say so.
- No reviews, ratings, customer quotes, sales figures or press. Do not fabricate any.

## Product Principles

1. The shoe is always on screen; content serves the model, not the other way round.
2. Every claim on the page points at a visible part of the shoe.
3. Honest about being a concept: no fake commerce, reviews or availability.
4. Fast to load on a laptop or phone; performance is part of the pitch.

## Accessibility & Inclusion

Keyboard-operable colorway, size and chapter controls; respects prefers-reduced-motion; WCAG AA contrast.
