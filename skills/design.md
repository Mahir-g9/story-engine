# Design System (`design.md`)

## Core Principles
- **Clarity & Minimalism**: Follow a "less is more" rule. Every element must earn its place with a clear, purposeful function—no decorative filler or UI clutter.
- **Strategic Visual Impact**: Maximize focal strength through sparse, intentional composition rather than dense detail.
- **Geometric Simplicity**: Favor clean primitives, balanced proportions, and generous negative space so marks, icons, and layouts stay legible at small scales.
- **High-Contrast Aesthetics (Context-Dependent)**: Use high-contrast palettes and layered glow/bloom effects where energy and neon readability call for it (e.g., arcade/game assets like *Neon Dash*). For muted, editorial, or hand-drawn scenes, swap glow for crisp value separation and restrained contrast.
- **Technical Precision**: Specify concrete styles, color roles, tolerances, and rendering constraints instead of vague adjectives.

## Visual & Layout Rules
- **Hierarchy**: Establish one primary focal subject per frame before secondary props or labels.
- **Spacing & Negative Space**: Leave breathing room around edges and clusters; treat empty space as an active structural element.
- **Typography**: Pair clean sans-serif UI/display type with strict size steps and high legibility across viewports.

## Surface & Color Modes
- **Dark / Arcade Mode**: Deep dark backgrounds, razor-sharp foreground contrast, selective emissive accents, and controlled glow layers.
- **Flat / Minimalist Mode**: Cohesive, desaturated or high-legibility fills without accidental drop shadows or competing borders.

## Asset & Icon Standards
- **Scalability Check**: Verify icons and emblems at small sizes first; drop micro-strokes that merge or clip.
- **Consistency**: Reuse shared tokens (stroke weights, corner radii, contrast ratios) across screens, sprites, and exports.

## Prompting & Handoff Spec
When requesting or generating assets, define:
1. **Subject & Role** (what it is and what it does)
2. **Style & Mode** (minimal flat, dark UI, high-contrast glow, etc.)
3. **Technical Constraints** (aspect ratio, resolution, stroke/radius rules, target runtime)
4. **Exclusions** (no clutter, no off-palette effects, no unrequested chrome)
