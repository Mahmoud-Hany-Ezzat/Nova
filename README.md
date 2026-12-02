# Nova

A product page for a concept running shoe, built around a live 3D model.

The shoe stays pinned on the left while the product details scroll on the right. Each chapter moves the camera to the part of the shoe it describes, and choosing a colorway recolours the model in place.

**Live site:** [nova-woad-gamma.vercel.app](https://nova-woad-gamma.vercel.app)

> Nova is an independent design concept. It is not affiliated with, endorsed by, or produced by New Balance Athletics, Inc. New Balance and associated marks belong to their respective owner.

## Features

- **Scroll-directed camera.** Four waypoints (Overview, Upper, Midsole, Fit) are tied to the blocks in the info column. The camera eases between them as each block crosses the middle of the screen, and clicking a chapter name scrolls to it.
- **Live colorways.** Each colorway is a set of tints for the model's four materials (upper, sole, laces, lining). Switching fades between them over a few frames instead of swapping textures.
- **Buy box.** Colorway swatches, a US size grid and a launch-notification button. Nova isn't on sale, so the button opens an email draft with the chosen colorway and size.
- **Specs, details and FAQ.** Server-rendered sections below the 3D stage, with native `<details>` for the FAQ.
- **Responsive.** On narrow screens the 3D stage pins to the top and the content scrolls beneath it.

## Performance

- The WebGL scene is a separate client-only chunk, requested as soon as the page script runs. The GLB model and Draco decoder are preloaded from the document head, so they download in parallel with the JavaScript.
- The canvas stops rendering frames once the stage scrolls out of view.
- Scroll progress comes from a small `requestAnimationFrame` loop (no animation library). It reads layout in the scroll handler, writes styles in the frame, and sleeps once it settles.
- The model is Draco-compressed with WebP textures (about 550 KB). Photos go through `next/image` with responsive `sizes`, blur placeholders, and AVIF output.
- Fonts (Manrope, DM Sans) are self-hosted through `next/font`.
- The page is prerendered as static HTML.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React Three Fiber](https://r3f.docs.pmnd.rs), [drei](https://drei.docs.pmnd.rs) and [three.js](https://threejs.org)
- Plain CSS, no UI framework

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build`, then `npm run start`.

## Project structure

```text
app/
  layout.jsx            Metadata, fonts, asset preloads
  page.jsx              Page composition
  globals.css           All styles
src/
  product.js            Product data: colorways, sizes, chapters, specs, FAQ
  components/
    ProductExperience   Pinned 3D stage, chapter nav, scroll progress
    BuyBox              Colorway, size and launch-notification controls
    Sections            Specs, details grid, FAQ
    Model               GLB loading, material tints, idle motion
    Navbar, Footer
  experience/
    scenes.js           Camera waypoints per chapter
    CameraRig           Camera and light interpolation between waypoints
    Experience          Canvas, lights, contact shadow
  assets/               Product photography
public/
  sneaker-optimized.glb Draco-compressed model
  draco/                Self-hosted Draco decoder
```

Most content changes only touch `src/product.js`. To reframe a chapter, edit its camera `position` and `target` in `src/experience/scenes.js`.

## Credits

- 3D model: [New Balance 997 on Sketchfab](https://sketchfab.com/3d-models/new-balance-997-05e79a2dffbc4356bba7e0751fada08f)
- Reference imagery: [ArtStation](https://www.artstation.com/artwork/x83ar)

Available for personal and portfolio use. The model and imagery remain subject to their original licenses.
