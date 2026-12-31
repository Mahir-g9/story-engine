---
name: draw-3d-v2
description: Use this skill when the user uploads a sketch, drawing, wireframe, or storyboard image and wants it turned into an animated 3D scene or 3D ad. Triggers include "turn my drawing into 3D", "sketch to 3D", "make this sketch a 3D ad", "animate my drawing", "draw to 3D", or an uploaded hand drawing with a request to build it. Claude reads the sketch, decides how faithful to stay, builds a Three.js scene as a single HTML page, and animates the camera and objects. Output is a live animated web page, not a video file and not photoreal footage.
---

# Draw to 3D (v2)

**Input:** an image of a sketch (pen, pencil, tablet, wireframe, storyboard) plus an optional short brief.
**Output:** one self-contained HTML page with an animated Three.js scene that matches the sketch's objects, layout, and story.

The result is **stylized 3D** (clean product-animation look). It is not photoreal video and not a rendered .mp4. The user can screen-record the page to get a video.

## Step 0: Ask the fidelity question (only if not already stated)

Pick one mode. If the user hasn't said, default to **Clean** and mention it in one line.

| Mode | What happens to wobbly lines and imperfect shapes |
|---|---|
| **Clean** (default) | Fix them. Wobbly circle becomes a perfect circle, uneven box becomes square. |
| **Faithful** | Keep the mistakes. Shapes keep the user's proportions, tilt, and irregular outlines. |
| **Hand-made** | Keep a deliberate wobble: slightly irregular geometry and jittery outlines on purpose. |

## Step 1: Read the sketch

Look at the uploaded image and write an inventory before coding. Do not skip this.

1. **Objects:** every distinct shape (circle, box, pin, key, table, arrow, character, screen).
2. **Layout:** where each object sits (left/right, top/bottom, in front/behind, relative size).
3. **Text:** every label, number, or word, copied as written.
4. **Arrows and motion marks:** direction, what they connect, any "zoom here" or "moves to" notes.
5. **Sequence:** if there are several frames or panels, number them in reading order.
6. **Colors:** the sketch usually has none. Note any color words the user wrote ("red", "glow").
7. **Unclear parts:** list anything you can't identify. Make a reasonable guess and say so at the end.

Output the inventory as a short list in the reply before the code, so the user can correct misreads early.

## Step 2: Map sketch shapes to 3D

| In the sketch | In 3D |
|---|---|
| Circle / ring | `SphereGeometry`, `CylinderGeometry` (disc), or `TorusGeometry` (ring) |
| Square / rectangle | `BoxGeometry`, or `RoundedBox` via beveled extrude |
| Rounded square (app icon) | Extruded rounded-rectangle `Shape` with bevel |
| Triangle / pin / arrow | `ConeGeometry`, `ExtrudeGeometry` from a custom `Shape` |
| Table / flat surface | Thin `CylinderGeometry` or `BoxGeometry` plus a leg |
| Concentric circles | Stack of `RingGeometry` / `TorusGeometry` with slight height steps |
| Line / path | `TubeGeometry` along a `CatmullRomCurve3` |
| Stick figure / character | Capsule-like parts built from `CylinderGeometry` + `SphereGeometry` (avoid `CapsuleGeometry`, it needs a newer version) |
| Text | Canvas texture on a plane, or HTML overlay positioned over the scene |
| Perspective grid / street | Planes and boxes on a ground plane, lined up with the sketch's vanishing point |

Faithfulness tips:
- Match **relative sizes and positions** from the sketch first; polish second.
- Convert the sketch's 2D layout to a 3D layout: x = left/right, y = up/down, z = depth (use overlap and size cues to pick z).
- Keep the **number of objects the same**. Don't add or remove major items without saying so.

## Step 3: Apply the fidelity mode

**Clean:** use perfect primitives, symmetric shapes, aligned layout.

**Faithful:** trace the outline instead of using a primitive.
1. Estimate the outline points from the sketch (10 to 30 points per shape, normalized 0 to 1).
2. Build a `THREE.Shape` from those points and `ExtrudeGeometry` it.
3. Keep tilt, uneven sides, and proportions as drawn.

**Hand-made:** start from clean geometry, then jitter it.

```js
// Wobble vertices slightly (hand-made look)
function wobble(geometry, amount = 0.03, seed = 1) {
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const n = Math.sin(i * 12.9898 + seed) * 43758.5453;
    const r = (n - Math.floor(n)) - 0.5;
    p.setXYZ(i, p.getX(i) + r * amount, p.getY(i) + r * amount, p.getZ(i) + r * amount);
  }
  p.needsUpdate = true;
  geometry.computeVertexNormals();
}
```

Add an outline pass (`EdgesGeometry` + `LineSegments`, thin dark lines) to keep a drawn feel in Faithful and Hand-made modes.

## Step 4: Color, light, and material

The sketch has no color, so choose a palette on purpose.

- Pick **1 dominant color + 1 accent + neutrals**. Say which in the reply.
- If a brand or app is named (for example "Find My"), use its recognizable colors, not logos or trademarked artwork.
- Lighting: one `DirectionalLight` (key), one `HemisphereLight` (fill), soft shadows on the ground plane.
- Materials: `MeshStandardMaterial` with `roughness` 0.4 to 0.7. Add a small emissive value to glowing items (dots, rings, pins).
- Background: a dark or soft gradient so objects read clearly.

## Step 5: Animate the story

Follow the sketch's order and arrows.

- **Camera path:** one continuous move through the scenes (push in, descend, pan, pull back). Avoid hard cuts.
- **Shared shape handoff:** if the sketch has several frames, pick a shape that appears in both frame N and N+1 and fly the camera into it.
- **Object motion:** each arrow in the sketch becomes a motion (slide, rotate, scale, orbit).
- **Easing:** use ease-out for entrances and ease-in-out for camera moves. Never use linear for movement.
- **Entrance:** objects can "draw in" (outline first, then fill) to echo the sketch.
- **Loop:** end on the opening framing so the animation repeats cleanly.
- **Length:** 10 to 20 seconds total, about 2 seconds per scene.

```js
// Smooth camera move helper
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
function lerpCam(a, b, t) {
  const k = ease(Math.min(Math.max(t, 0), 1));
  camera.position.lerpVectors(a.pos, b.pos, k);
  const look = new THREE.Vector3().lerpVectors(a.look, b.look, k);
  camera.lookAt(look);
}
```

## Step 6: Build the page

One self-contained `.html` file.

- Load Three.js from a pinned CDN script, for example `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`. No other external hosts. `OrbitControls` is not available, so use a scripted camera.
- Inline all CSS and JS. Embed any image as a data URI.
- Layout: full-viewport canvas. For ad-style output, default to **9:16 portrait**, centered, with a dark surround on wider screens.
- Responsive: handle `resize`, cap `devicePixelRatio` at 2.
- Overlays: legible text (titles, counters, labels) goes in HTML/CSS over the canvas, not in the 3D scene.
- Controls: small Replay button; tap or click to pause and resume.
- Accessibility: if `prefers-reduced-motion` is set, show a static final frame with a Play button.
- Colors as CSS variables with light and dark values.
- Deliver by publishing the page as an artifact when that tool is available; otherwise save the file and share it.

Skeleton:

```html
<!doctype html>
<html><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Sketch to 3D</title>
<style>
  html,body{margin:0;height:100%;background:#0b0d12;overflow:hidden}
  #stage{position:relative;height:100%;aspect-ratio:9/16;max-width:100%;margin:0 auto}
  canvas{width:100%;height:100%;display:block}
  #ui{position:absolute;inset:0;pointer-events:none;color:#fff;font-family:system-ui,sans-serif}
</style></head>
<body>
<div id="stage"><canvas id="c"></canvas><div id="ui"></div></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
  // 1. renderer, scene, camera, lights
  // 2. build objects from the sketch inventory
  // 3. keyframes: [{t, camPos, camLook, events}]
  // 4. animate(): time -> camera + object states + overlay text
</script>
</body></html>
```

## Step 7: Check before delivering

- [ ] Every object in the inventory appears in the scene
- [ ] Layout and relative sizes match the sketch
- [ ] Every label and number from the sketch is present and spelled the same
- [ ] Fidelity mode is applied consistently
- [ ] Camera move follows the sketch's order and arrows
- [ ] Animation loops and has a replay control
- [ ] Works at phone width; reduced-motion fallback present
- [ ] No console errors, no external resources beyond the pinned Three.js script

## Step 8: Reply format

Keep the reply short:

1. The inventory (what was read from the sketch, one short list).
2. Fidelity mode and palette used.
3. Any guesses made on unclear parts.
4. The published page.
5. One line offering changes (colors, speed, more faithful or cleaner).

## Limits to state honestly

- Output is **stylized 3D in a web page**, not photoreal footage and not a video file.
- Very rough or ambiguous sketches need a guess; the inventory step lets the user correct it.
- Complex organic shapes (people, animals, fabric) will be simplified.
- Tracing a sketch's outline is approximate, estimated by eye from the image rather than detected pixel by pixel.
