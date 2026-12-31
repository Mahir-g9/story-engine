---
name: motion-ui-feedback
description: Use this skill when building or polishing UI micro-interactions that should feel smooth and "premium": button press feedback, pull-to-refresh, rolling number counters, drag-to-reorder lists, card expand transitions, and success checkmarks. Triggers include "animate this button", "make it feel smooth", "add press feedback", "spring animation", "success animation", "number counter animation", "micro-interactions", or "motion polish". Provides exact scale values, timings, and easing curves plus CSS/JS patterns.
---

# Motion UI Feedback

Premium apps feel smooth because of small, physical details, not big effects. Every interaction below follows one idea: **motion should behave like a real object** (it has weight, resistance, and momentum).

Values come from a slow-motion breakdown video of six core interactions. Treat them as strong defaults and tune to the product.

## Global rules

- Animate only `transform` and `opacity` (GPU-friendly). Avoid animating `width`, `height`, `top`, `left`.
- Never use plain `linear` for UI movement. Linear only suits continuous things like spinners.
- Keep UI motion between **100 and 500 ms**. Under 100 ms feels abrupt, over 500 ms feels slow.
- Respond instantly on input (0 ms delay), then let the motion settle.
- Respect `prefers-reduced-motion`: remove scale, bounce, and slide; keep simple opacity or color changes.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

## Reusable easing tokens

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);        /* fast start, slow settle */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);     /* S-curve */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* small overshoot */
}
```

For a true spring, use CSS `linear()` or a library (Framer Motion, React Spring, Motion One) and prefer `type: "spring"` over durations.

---

## 01. Button press: "Sink, then spring"

**Idea:** the button physically sinks when pressed, then springs back with a small overshoot.

- Pressed: `scale(0.95)`
- Release: spring back to `1`, overshooting slightly (about `1.03`) before settling
- Press-down is fast (about 100 ms); the spring-back is slower (about 300 to 500 ms)

```css
.btn {
  transition: transform 450ms var(--ease-spring);
}
.btn:active {
  transform: scale(0.95);
  transition: transform 100ms var(--ease-out); /* sink fast */
}
```

```jsx
// Framer Motion
<motion.button
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 500, damping: 18 }}
/>
```

**Don't:** scale below 0.9 (looks broken), or animate the press with a slow duration (feels laggy).

---

## 02. Pull to refresh: "Resist the pull"

**Idea:** the list moves less than the finger, like stretching rubber. The further you pull, the more it resists.

- Finger moves 100%, list moves about **35%**
- Resistance increases with distance (rubber-band curve)
- A spinner or progress ring appears at the top and fills as you pull
- On release past the threshold, snap to a loading position; otherwise spring back to 0

```js
// Rubber-band resistance
function rubberBand(distance, max = 120, k = 0.35) {
  return max * (1 - Math.exp(-(distance * k) / max));
}
// Simple version: listOffset = fingerDistance * 0.35
```

```js
el.addEventListener("touchmove", (e) => {
  const dy = e.touches[0].clientY - startY;
  if (dy > 0) list.style.transform = `translateY(${dy * 0.35}px)`;
});
```

**Don't:** make the list follow the finger 1:1. It feels cheap and has no physical weight.

---

## 03. Rolling number: "Roll, don't jump"

**Idea:** when a value changes, each digit rolls vertically into place instead of swapping instantly.

- Each digit is a vertical strip of 0 to 9 inside a clipped container (`overflow: hidden`)
- Digits **stagger about 100 ms apart** (rightmost first, or left to right, but stay consistent)
- Total duration about **800 ms**, with an ease-out and a slight settle
- Use tabular numerals so width doesn't jitter

```css
.digit-window { height: 1em; overflow: hidden; font-variant-numeric: tabular-nums; }
.digit-strip {
  display: flex; flex-direction: column;
  transition: transform 800ms var(--ease-out);
}
/* digit d => translateY(-d * 1em) */
```

```js
digits.forEach((strip, i) => {
  strip.style.transitionDelay = `${i * 100}ms`;
  strip.style.transform = `translateY(${-value[i]}em)`;
});
```

**Don't:** roll all digits in perfect sync (looks mechanical), or let the number's width change mid-animation.

---

## 04. Drag to reorder: "Lift, then make room"

**Idea:** picking up an item lifts it off the surface. The other items slide aside to open a gap.

- On pick-up: `scale(1.05)`, stronger shadow, slightly lighter or raised surface
- Other items slide to their new positions in about **200 ms** (ease-out)
- On drop: the item settles into the gap with a gentle spring (small overshoot), shadow fades
- Full pick-up, move, drop sequence is roughly 1200 ms

```css
.item { transition: transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out); }
.item.dragging {
  transform: scale(1.05);
  box-shadow: 0 12px 28px rgba(0,0,0,.35);
  z-index: 10;
  transition: transform 150ms var(--ease-out); /* lift quickly */
}
```

```jsx
// Framer Motion Reorder
<Reorder.Group values={items} onReorder={setItems}>
  {items.map(i => (
    <Reorder.Item key={i.id} value={i} whileDrag={{ scale: 1.05 }} layout />
  ))}
</Reorder.Group>
```

**Don't:** let siblings jump instantly; always animate the gap opening.

---

## 05. Card expand: "Fast, then slow"

**Idea:** the card covers most of its distance immediately, then eases into its final size. This feels responsive and settled at the same time.

- Easing: **ease-out**, duration about **350 ms**
- Compare to linear, which feels robotic and slow to react
- Animate with `transform: scale` or a shared-element/FLIP technique, not `width/height`
- Content (text, buttons) fades in slightly after the container starts expanding

```css
.card { transition: transform 350ms var(--ease-out); }
.card.open { transform: scale(1.08); }
```

```jsx
// Shared layout animation
<motion.div layout transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
```

**Don't:** use `ease-in` for entrances (it starts slow and feels delayed).

---

## 06. Success: "Draw the win"

**Idea:** confirm success by drawing the checkmark, not by popping it in.

- Sequence: **circle draws first, then the tick** (about **470 ms** total)
- Easing: S-curve (`ease-in-out`), so the stroke accelerates then decelerates
- Add a soft glow or a brief pulse once the tick completes
- Animate via SVG `stroke-dashoffset`

```html
<svg viewBox="0 0 52 52" class="success">
  <circle class="ring" cx="26" cy="26" r="23" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <path class="tick" d="M15 27 l8 8 l15 -16" fill="none" stroke="#38bdf8" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

```css
.ring { stroke-dasharray: 145; stroke-dashoffset: 145;
        animation: draw 280ms var(--ease-in-out) forwards; }
.tick { stroke-dasharray: 40; stroke-dashoffset: 40;
        animation: draw 190ms var(--ease-in-out) 280ms forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```

**Don't:** show success instantly with no motion. The draw gives the user a moment to register it.

---

## Quick reference

| Interaction | Key value | Duration | Easing |
|---|---|---|---|
| Button press | scale 0.95, springs back | ~100 ms down, ~450 ms up | spring with overshoot |
| Pull to refresh | list moves 35% of finger | follows touch | rubber-band |
| Rolling number | digits 100 ms apart | ~800 ms | ease-out |
| Drag reorder | lift 105%, siblings slide | 200 ms slide | ease-out + spring drop |
| Card expand | fast then slow | ~350 ms | ease-out |
| Success check | circle then tick | ~470 ms | ease-in-out |

## Workflow when applying this skill

1. Identify which interaction the user is building and match it to a section above.
2. Use the listed values as defaults, then adapt colors, sizes, and timing to the product.
3. Use `transform` and `opacity` only, and add the reduced-motion fallback.
4. Test at slow speed (DevTools animation speed 25%) to check the curve, then at 1x to check it feels natural.
5. Mention which values were tuned, so the user can adjust them.

## Notes

- Source: slow-motion (¼×) breakdown video, "Why premium apps feel smooth". Exact durations on screen were shown on motion graphs, so treat them as starting points rather than strict specs.
