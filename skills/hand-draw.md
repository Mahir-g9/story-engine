# Hand-Draw Character Style (Shorts Skill)

## Purpose
Reusable character and scene style guide for generating 9:16 vertical Shorts (HTML5 Canvas 2D + headless Node.js / Puppeteer / Playwright) with an organic, slightly imperfect ("বেকা টেরা") hand-drawn 2D-over-3D look rather than stiff vector graphics.

## Technical Contract
- **DOM**: Minimal single-file HTML (`body > canvas` only, no UI chrome or extra wrappers).
- **Canvas**: `360x640` (9:16 vertical), scaled cleanly for preview and headless capture.
- **Deterministic Time Hook**: Expose `window.__setTime(seconds)` so frame capture is repeatable across any action or pose.
- **Crash Guard**: Wrap `render(t)` in `try/catch` with a visible diagnostic canvas fallback instead of silent blank frames.

## Color Palette
- **Background / Room**: Sage wall `#C8D7C8`, wainscot `#B8C9B8`, trim `#9FB19F`.
- **Props / Framed Art**: Wood `#7D5336` / `#5D3C25`, sky `#CFE6F2`, sea `#5D9BB8`, sun `#D96D49`.
- **Character**: Skin `#A46B4C`, shadow `#8E593D`, hair `#1D1816`, shirt `#ECECE6`, shirt shade `#DADAD1`, ink `#1F1B18`.
- **3D Table / Cloth**: Base `#F4EFE4`, bevel `#E5DEC9`, floral accents `#C84B3C`, `#E2A83B`, `#6F9368`.

## Rendering & Rigging Rules
1. **Outer-Only Silhouette Compositing**: Render the body mask into an offscreen `silCanvas`, paint interior fills in `fillCanvas` with zero seam lines, stamp the outer ink halo, and draw facial micro-details on top.
2. **Painter's Order (Back to Front)**: Background/props -> chair & resting limbs -> torso/clothing & sleeves -> neck & head -> active foreground limbs/hands (so gestures always pass in front of the chest).
3. **Sleeve-Anchored Joints**: Keep limb pivots seated inside sleeve cuffs with rounded joint caps so poses stay connected during motion.
4. **Organic Line Boil ("বেকা টেরা")**: Subdivide contours with `wobblyLine()` (small normal offsets faded at endpoints) and pair with a hidden SVG `<filter id="ink-wobble">` (`feTurbulence` + `feDisplacementMap`), stepping `seed` around 5–6 fps.
5. **Micro-Motion**: Layer subtle breathing, head tilt, lagged joint phases, gaze drift, blinking, and mouth/expression changes over any base pose (waving, pointing, talking, reacting).

## Prompting Template for New Shorts
- **Subject & Pose**: [Character age/build, current action, hand/arm placement relative to chest/props]
- **Camera & Framing**: 9:16 vertical, waist-up or seated at perspective table, room/prop backdrop
- **Expression & Timing**: [Blink cadence, gaze target, brow/mouth state, loop duration & FPS]
- **Constraints**: Keep `hand-draw.md` palette, outer-only silhouette, sleeve-anchored joints, 6 fps line boil, and `window.__setTime(seconds)`.

## Headless Capture Example
```js
await page.setViewport({ width: 360, height: 640, deviceScaleFactor: 1 });
for (let i = 0; i < 60; i++) {
  await page.evaluate((t) => window.__setTime(t), i / 30);
  await page.screenshot({ path: `frame_${String(i).padStart(3, '0')}.png` });
}
```
