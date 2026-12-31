# 3D Texture: Make a Three.js Game Look Realistic

Don't ask for "make it realistic". Ask for these 6 things, one prompt at a time.
Same game, same car, only the rendering changes.

The six techniques and their effects come from the video. The prompt wording and implementation notes are added to make them usable.

## 1. Procedural instancing
**Effect:** thousands of copies build a full street (the video shows 2,000).

**Prompt:**
> Build the street with procedural instancing. Use THREE.InstancedMesh for windows, buildings, lamps and road details, up to about 2,000 instances, with random height, color and spacing. Keep gameplay unchanged.

## 2. PBR textures
**Effect:** bricks, rust, and scratches on the car.

**Prompt:**
> Switch to PBR materials (MeshStandardMaterial / MeshPhysicalMaterial). Generate canvas textures for bricks, rust and car scratches, with matching roughness, metalness and normal maps. Add an environment map so metal reflects light.

## 3. Planar reflections
**Effect:** the road looks like a mirror.

**Prompt:**
> Make the road a wet mirror using planar reflections (Three.js Reflector), blended with a dark asphalt layer. Vary the roughness to create puddles.

At this stage the video says the scene still looks "dead". Steps 4 to 6 fix that.

## 4. Emissive bloom
**Effect:** every sign and window lights up.

**Prompt:**
> Give signs, windows, headlights and tail lights emissive materials. Add UnrealBloomPass through EffectComposer, with a threshold so only light sources glow.

## 5. Volumetric light
**Effect:** visible light beams in the air.

**Prompt:**
> Add volumetric light beams from street lamps and headlights using additive transparent cones with soft fading edges, plus light fog.

## 6. Color grading
**Effect:** a movie-like look, controlled by shadows, mids and highlights.

**Prompt:**
> Add a final color grading shader pass with separate controls for shadows, mids and highlights. Use ACES filmic tone mapping, teal shadows, warm highlights and a slight vignette.

## Rules for every step
- Change only the visuals, not the controls, physics or game logic.
- Keep it smooth on mobile: cap pixel ratio at 2 and use a half-resolution reflection and bloom.
