---
name: 2d-world-video-v2
description: Use this skill when the user gives any topic, idea, story, scenario, or script and wants a narrated-style animated short video built as one self-playing HTML page to screen-record. Covers two formats: (A) story episodes with a character, cliffhanger, and "follow for part 2" ending (zombie, survival, mystery, history, workplace, any genre) and (B) second-person "you have X days / X dollars, survive" simulations with a HUD and an A/B choice ending. Also works for explainers ("what if all oxygen disappeared"), dialogue scenes, and shop or book scenes. Output is flat-vector 2D scenes with a moving camera, word-by-word captions, and in-world labels. NOT kinetic text on a plain background.
---

# 2D World Video v2

**Input:** a topic, idea, or script (any genre).
**Output:** one self-contained `.html` file that autoplays a flat-vector 2D animated video: scenes, characters, props, camera moves, word-by-word captions, label tags, and (for simulations) a HUD. The user screen-records, trims, and uploads.

Built from two reference videos: a narrated zombie-story episode ("You Outlast, Ep. 4, Part 1/3") and a second-person "150 days until the heat" survival simulation. Both are voiced narration over illustrated scenes.

## The two rules

1. **Show it, don't write it.** Every sentence of narration must have something on screen that moves and illustrates it (a character, a prop, a place, a meter). Words on screen are only captions, tiny labels, and the title.
2. **Captions carry the voice.** The viewer reads along, one word highlighted at a time, as if someone is narrating.

## Pick the format

| Format | Use for | Signature |
|---|---|---|
| **A. Story episode** | fiction, history moments, case stories, "a day in the life" | Third-person narration, one main character, episode badge, cliffhanger, "FOLLOW FOR PART 2" |
| **B. Survival / decision sim** | "you have 150 days and $1M", business or life scenarios, "what would you do" | Second-person narration ("You..."), HUD counters, spending and stats, A/B choice ending |
| **C. Explainer** | "what if...", science, how things work | Camera dives from world to molecule/inside; chain reactions; flows and meters |

If unclear, choose A for stories, B for "you" scenarios, C for questions.

## Step 1: Write the narration (this is the script)

The narration *is* the video. Write it first, then design visuals for each sentence.

Style rules:
- **Short, punchy sentences.** 4 to 12 words. One fact or action each.
- **Concrete details** over adjectives ("his hand shakes when he pours," "a scratch. Not deep. Deep enough.").
- **Escalation:** each beat raises stakes. Use turns like "Until suddenly..." and reveal beats.
- **Format A:** open with a cold hook (a striking image: one man, a shopping cart, 300 zombies behind him). Then a title card. Then the story. End on a cliffhanger line.
- **Format B:** open with the doom headline ("The world will burn in 150 days."), state the budget and companion, spend in steps, hit a crisis, end with the choice.
- **Format C:** hook question, normal world, the change, consequences in order, surprising payoff.
- Length: 45 to 90 seconds for shorts, up to 150 seconds for long form. About **2.5 words per second** of narration.
- Numbers: keep consistent and add up (budgets and counters must be math-correct).

## Step 2: Shot list (one row per sentence or two)

```
# | time | narration line | what we SEE | camera | label tag / HUD change
```

Rules:
- A new visual or camera move every **2 to 4 seconds**; never hold a static picture more than 3 seconds.
- Vary shot types: wide establishing, medium, close-up face, prop close-up, cutaway cross-section, map/diagram, inventory/note card.
- A label tag appears for each new noun that matters (see Step 4).
- Reaction close-ups for emotion (sweat drop, wide eyes, shaking hand).

## Step 3: Visual style (flat vector, thick friendly outlines)

Pick one palette per video, 6 to 8 colors, and stay in it.

**Muted story palette (Format A):** desaturated greys, olive, slate, cream paper, one danger red, amber for highlights. Add a **dark vignette** and soft glow from light sources (fires, windows).
**Vibrant sim palette (Format B):** warm gradient sky (orange to red), sandy ground, teal and green accents for UI pills, dark navy for HUD boxes.

Drawing rules (all built from shapes in code; no external art):
- **Characters:** big round head, dot eyes, tiny mouth, simple hat or hair as identity, cylinder or rounded-rect body. One signature accessory per character (cap, hard hat, hat + dog, thermos). Two or three poses: idle, walk, panic/shake. Close-up version of the face for emotion shots.
- **Companions:** a dog or sidekick that reacts (wags, sleeps, stands alert).
- **Places:** layered backgrounds (sky, skyline, ground, buildings) with a sun/moon, light haze, subtle ground details.
- **Cutaways:** cross-section views (underground tanks, building floors, control room) with simple animated parts (pumps, fill levels, blinking lights).
- **Props as icons:** thermometer, shopping cart, radio, cameras grid, cabinet, solar panels, tanks, cars. Each is a reusable draw function.
- **Crowds:** instance 20 to 300 small figures with random offsets and slight bobbing.
- Thick dark outlines on hero objects; flat fills; soft shadow ellipses under characters.

## Step 4: Labels, HUD, and captions

### Captions (always on)
- Position: lower third, centered, above the bottom 15% (platform buttons overlay the very bottom).
- 1 or 2 lines, **3 to 7 words visible at a time**, swapping as the narration moves on.
- Font: heavy rounded sans (Google Fonts "Lilita One", "Baloo 2", or "Poppins" 800 with system fallback). White text with a thick dark outline (`-webkit-text-stroke` or layered `text-shadow`).
- **Word-by-word highlight:** the current word turns amber/yellow (story style) or key numbers and danger words turn red/orange (sim style).
- Format A may use ALL CAPS with the active word highlighted; Format B uses sentence case.

### Label tags (in-world, 1 to 4 words)
- **Paper tag:** cream rectangle, slight rotation (-3 to 3 degrees), dark or red bold caps, soft shadow ("LAST TIME", "THE LOUDEST THING FOR MILES", "HIS THERMOS", "A SCRATCH.").
- **Pill title:** rounded colored pill (teal or green) with outlined bold text for a new location or item ("ROCKY", "DEEP WELL", "UNDERGROUND TANKS", "RADIO").
- Tags pop in (scale 0.8 to 1 with a small overshoot, 200 ms), stay for the line, then fade. Place them near the thing they name; stack 2 tags when needed ("A SCRATCH." then "NOT DEEP." then "DEEP ENOUGH.").
- **Card moments:** for rules, notes, lists, or lore, blur the background (CSS `filter: blur(6px)` on the canvas) and show a cream note card that fills in line by line.

### HUD (Format B, optional in A and C)
- Top-left: countdown box (e.g. "DAYS UNTIL HEAT 150" ticking down as time skips).
- Top-right: budget or resource box; when money is spent, a **red deduction** ("-$140,000") flashes under it and the total animates to the new value.
- In-world meters near objects ("SOLAR POWER 18%", "WATER 60%", "TANK LEVEL 24%") that fill or drain.
- Crisis markers: red flashing text ("PUMP FAILURE", "MOVEMENT DETECTED").
- Keep HUD small, dark navy boxes with light text, always the same position.

### Title and end cards
- **Format A:** badge "EP. 4 · PART 1/3" in the first shot; mid-video title card (cream paper, "YOU OUTLAST / EPISODE 4 - GUS / DAY 13"); end with a red tag "FOLLOW FOR PART 2" over a close-up of the last character.
- **Format B:** opening headline over a burning/ominous skyline; end with a split screen: top "A: OPEN THE GATE", bottom "B: KEEP IT LOCKED", an "OR" badge on the divider, the same scene on each half showing the consequence setup. Prompt: "Comment A or B."
- **Format C:** a clean final image and one-line takeaway label.

## Step 5: Camera and transitions

- Parallax layers (far to near move at different speeds), slow push-ins on faces, pans following walkers, pull-outs to show scale, descend from skyline to street.
- Cuts between scenes: quick fade or whip pan (150 to 250 ms). Use a **match-cut** when the next scene starts on the same shape.
- Day/time jumps: sun arc, color temperature shift, HUD counter ticks.
- Impact beats: 300 ms camera shake and a brief red flash.
- Never leave the camera static for more than 2 seconds.

## Step 6: Build the page

One `.html` file, Canvas 2D for the world, HTML/CSS for captions, tags, and HUD so text stays crisp.

```html
<div id="stage">          <!-- fixed 1080x1920 (9:16), scaled to fit -->
  <canvas id="world"></canvas>
  <div id="hud"></div>    <!-- top boxes -->
  <div id="tags"></div>   <!-- paper tags and pills -->
  <div id="cap"></div>    <!-- captions -->
  <div id="start">Press Space to start</div>
</div>
```

### Narration timeline with word-level captions

```js
// Each line: text, start time (s), and shot id. Word timing is derived from word count.
const WPS = 2.5; // words per second; adjust to the narrator's speed
const lines = [
  { t: 0.0, text: "A shopping cart. One man.", shot: 'cart',
    tags: [{ at: 0.4, text: "EP. 4 · PART 1/3", kind: 'badge' }] },
  { t: 2.4, text: "In the middle of the night,", shot: 'city' },
  // ...
];
// build word list with times
const words = [];
lines.forEach((L, i) => {
  const ws = L.text.split(/\s+/), end = lines[i+1] ? lines[i+1].t : L.t + ws.length / WPS;
  const per = (end - L.t) / ws.length;
  ws.forEach((w, k) => words.push({ w, t: L.t + k * per, line: i, idx: k, n: ws.length }));
});

function updateCaptions(t) {
  const cur = words.filter(x => x.t <= t).pop(); if (!cur) return;
  const lineWords = words.filter(x => x.line === cur.line);
  cap.innerHTML = lineWords.map(x =>
    `<span class="${x.idx === cur.idx ? 'hot' : ''}">${x.w}</span>`).join(' ');
}
```

```css
#cap{position:absolute;left:6%;right:6%;bottom:16%;text-align:center;
  font:800 56px/1.15 "Lilita One","Baloo 2","Poppins",system-ui,sans-serif;color:#fff;
  -webkit-text-stroke:6px #111;paint-order:stroke fill;text-transform:uppercase}
#cap .hot{color:#f6b73c}
.tag{position:absolute;padding:10px 18px;background:#efe6cf;color:#8a2a1e;font:800 38px "Lilita One",system-ui;
  transform:rotate(var(--r,-2deg));box-shadow:0 6px 14px rgba(0,0,0,.35);animation:pop .2s ease-out}
@keyframes pop{from{transform:scale(.8) rotate(var(--r,-2deg));opacity:0}}
```

### World, camera, and characters
Use the engine pattern from `2d-world-video`: parallax layers, `cam` object (x, y, zoom, shake), keyframe `track()` helper, shape-built `drawPerson`/`drawFace`, particle systems, and flow-along-path. Add:

- **Shots as functions:** `shots.cart = (ctx, t) => {...}` each draws a complete scene; the timeline switches shots by `line.shot`.
- **Counters and meters:** animate numbers with `ease.out` over 600 to 900 ms.
- **Fills:** water tanks, power bars, and progress meters animate with a clipped rect and a wavy top edge.
- **Blur card:** when a note card shows, add class `blur` to the canvas (`filter: blur(6px)`) and fade in the card.

### Audio (be honest with the user)
- The page generates **captions timed to a narration speed**, not sound.
- Option 1 (best): the user records their own voice or an AI voice reading the narration at the same pace while screen recording, or adds the voice-over afterward in the upload app. Provide the clean narration text in the reply so they can read it or paste it into a text-to-speech tool.
- Option 2: include a toggle for the browser's built-in `speechSynthesis` voice. It can sound robotic and may not be captured by screen recorders on every device.
- Expose `WPS` as a setting (`+` and `-` keys) so captions can be matched to the recorded voice.
- Do not embed copyrighted music or claim the page produces professional narration.

### Recording behavior
Space starts after a 3-second countdown, fullscreen, hidden cursor, no visible controls, clean end frame. `R` replays.

## Step 7: Delivery

Reply with:
1. Format chosen (A, B, or C) and why.
2. The **full narration script** (copy-ready for voice-over).
3. The shot list table (compact).
4. The published page (or saved `.html`).
5. Recording steps (5 lines) and an offer to change speed, palette, or length.

## Checklist

- [ ] Narration written first; every line has a visual
- [ ] New visual or camera move at least every 4 seconds
- [ ] Word-by-word captions with highlighted active word, lower third, above bottom 15%
- [ ] Paper tags or pills for new nouns; HUD if Format B
- [ ] Numbers, budgets, and counters add up
- [ ] Palette limited to 6 to 8 colors; consistent character design
- [ ] Format-specific ending (cliffhanger + follow, A/B choice, or takeaway)
- [ ] Space starts with countdown; cursor hidden; no console errors
- [ ] No external images, video, or audio files; fonts only from Google Fonts with fallback

## Limits to state honestly

- Output is a web page animation, not a video file. The user screen-records it.
- No professional voice-over or music is created; captions are timed to a set speaking speed.
- Characters and props are simple shape-built vector art, not hand-illustrated artwork.
- Long videos with many characters or particles may run slowly on weak devices; reduce counts if needed.
- Facts in explainers must be accurate; simplify rather than invent.
- Do not copy another creator's characters, scripts, or brand names; use the format, not their content.
