---
name: realistic-3d-video
description: "Produces believable 3D renders, stills and video through a strict 8-stage pipeline (model → base colour → texture → shading → lighting → atmosphere → weather → post-processing). Use whenever the user asks for a 3D render, 3D animation, 3D video, or says a 3D result looks flat, plastic, fake, or AI-generated."
---

# Realistic 3D Video Pipeline

## Why this skill exists

Most AI-generated 3D looks wrong because everything is attempted in a single
pass: geometry, colour, texture, light and effects all guessed at once. The
result is plastic, over-saturated, floating in a void, with no atmosphere and
crushed contrast.

The fix is not a better prompt. The fix is **order**.

Build the scene the way a real 3D artist does — one layer at a time, each layer
verified before the next one is allowed to touch it.

## The rule

> **Eight stages. In order. Never merged. Never skipped.**
> Do not advance until the current stage passes its check.
> If stage N is wrong, fix stage N — never compensate in stage N+1.

When working with a generative image/video model rather than a 3D package,
"one stage" means **one separate pass over the same seed and composition**,
changing only that stage's variable.

---

## Stage 1 — Model (real shapes)

**Goal:** correct silhouette and proportions. Nothing else exists yet.

- Block out primary forms first, then secondary, then tertiary detail.
- Match real-world scale and real-world proportion. A door is 2.0 m. A chair
  seat is 0.45 m. Get these right before anything else.
- Check silhouette alone: if it reads correctly as a black shape, the model is good.
- Avoid: perfect symmetry, perfectly sharp edges, mathematically clean surfaces.
  Real objects have imperfect bevels, wear and slight asymmetry.

**Pass check:** Does the untextured, unlit silhouette read as the real object?

---

## Stage 2 — Base colour (flat colour only)

**Goal:** assign flat, untextured albedo to each material zone.

- One flat colour per material. No gradients, no noise, no detail.
- Colour must be the *base* colour, not the lit colour. Desaturate toward reality —
  real surfaces are far less saturated than people assume.
- Separate every material zone: metal, wood, fabric, skin, glass, ground.
- Avoid: pure white, pure black, and full-saturation primaries. All three read as fake.

**Pass check:** Viewed flat and unlit, does every material read as a distinct
surface with believable base colour?

---

## Stage 3 — Texture

**Goal:** add surface variation — this is where realism starts.

- Roughness variation, dirt, scratches, edge wear, dust in crevices, uneven dye.
- Every real surface is uneven. Add low-frequency variation (large blotches)
  and high-frequency variation (micro-grain) separately.
- Wear goes where hands, feet and weather actually touch — edges, corners,
  handles, thresholds.
- Avoid: uniform noise across the whole surface, and textures that tile visibly.

**Pass check:** Does the surface look touched by the world, not printed?

---

## Stage 4 — Shading

**Goal:** define how each material responds to light.

- Set roughness, specular, metallic, subsurface, transmission per material.
- Roughness is almost never 0 or 1. Most real surfaces sit between 0.3 and 0.8.
- Glass, water, skin and fabric need real subsurface / transmission behaviour.
- Avoid: plastic-looking everything. That plastic look is usually roughness too
  low and specular too high.

**Pass check:** Lit by a single neutral light, do materials read as their real
substance — wood as wood, steel as steel, skin as skin?

---

## Stage 5 — Lighting

**Goal:** one motivated light source, correctly shaped.

- Decide the light source before placing lights: overcast sky, low sun, window,
  streetlamp, fluorescent interior.
- Use one key light with a physically plausible size. Small light = hard shadow.
  Big light = soft shadow. Match the source.
- Add bounce/fill only where real light would bounce. Do not fill everything.
- Shadows must have softness falloff and contact shadow at the ground plane.
- Avoid: flat even illumination, multiple conflicting light directions, and
  objects that appear to float because nothing touches the ground.

**Pass check:** Can you tell where the light is coming from, and does every
shadow agree with it?

---

## Stage 6 — Atmosphere and fog

**Goal:** give the scene depth and air.

- Add distance fog / haze matched to the environment (humid, dusty, smoky, clear).
- Atmospheric perspective: distant objects lose contrast and shift toward the
  sky's colour. This single step removes most of the "floating in a void" look.
- Add volumetric detail where light passes through air — dust motes, god rays,
  haze around the light source.
- Avoid: uniform grey fog that flattens the whole frame. Fog must have a
  near-to-far gradient.

**Pass check:** Does the image have visible depth layers — foreground, midground,
background — separated by air?

---

## Stage 7 — Weather and environment detail

**Goal:** put the scene inside a place and a moment.

- Choose one condition: rain, sun, snow, wind, dust, overcast, heat shimmer.
- Weather must *interact*: wet surfaces darken and gain reflections, rain makes
  ripples and streaks, wind bends and carries debris, sun casts hard shadows.
- Add small environmental storytelling: puddles, footprints, steam, leaves.
- Avoid: weather that does not touch the geometry. If it doesn't affect the
  surfaces, it isn't weather — it's a filter.

**Pass check:** Does the environment visibly act on the objects in the scene?

---

## Stage 8 — Post-processing (final balance)

**Goal:** make the whole frame read as one photograph.

- Set exposure first, then contrast, then colour.
- **Contrast must be balanced, not crushed.** Hold detail in both shadows and
  highlights. Avoid pure black and pure white unless artistically justified.
- Black point slightly lifted, white point slightly pulled — like real film.
- Colour grade toward one coherent palette. Slight desaturation of non-key colours.
- Add lens behaviour: subtle bloom on highlights, mild chromatic aberration,
  vignette, film grain. All of it *subtle*.
- Final check at 100% and at thumbnail size. If it only looks good at one, rebalance.

**Pass check:** Squint at the frame. Does it read as a single captured moment
of a real place, with detail retained in both the darkest and brightest areas?

---

## Anti-patterns — reject and rebuild

If any of these appear, go back to the stage that caused it:

| Symptom | Stage to fix |
| --- | --- |
| Plastic-looking surfaces | 4 — roughness too low |
| Object floats in a void | 5 — missing contact shadow / 6 — missing haze |
| Flat, even lighting | 5 — no single key light |
| Over-saturated, toy-like colour | 2 — base colour |
| Uniform noise everywhere | 3 — texture |
| Grey flat fog | 6 — fog has no gradient |
| Rain/fog that doesn't touch surfaces | 7 — weather not interacting |
| Crushed blacks, blown highlights | 8 — contrast balance |
| Wrong proportions or scale | 1 — model |

## Delivery checklist

Before returning any result, confirm all eight:

- [ ] 1 Model — silhouette reads correctly
- [ ] 2 Base colour — flat, desaturated, materials separated
- [ ] 3 Texture — surface variation, edge wear, no visible tiling
- [ ] 4 Shading — materials respond as their real substance
- [ ] 5 Lighting — one motivated source, consistent shadows, contact shadows
- [ ] 6 Atmosphere — near/mid/far depth separated by air
- [ ] 7 Weather — environment visibly acts on geometry
- [ ] 8 Post — balanced contrast, detail held in shadows and highlights

## Reporting format

When delivering, state which stage was completed and its pass check, e.g.:

~~~text
1 Model ......... done — silhouette verified
2 Base colour ... done — 6 material zones, desaturated
3 Texture ....... done — wear on edges and thresholds
4 Shading ....... done — roughness 0.4–0.75, no plastic
5 Lighting ...... done — single low sun, soft contact shadows
6 Atmosphere .... done — haze gradient, depth layers visible
7 Weather ....... done — wet surfaces, puddle reflections
8 Post .......... done — blacks lifted, highlights held, light grain
~~~

Never claim a stage is done without the check. If a stage cannot be completed
with the available tooling, say so explicitly and stop — do not silently skip
ahead and compensate later.
