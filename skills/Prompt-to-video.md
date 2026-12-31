# How to make a 2D story video with talking (beginner guide)

Make a short animated story, like "The Sun Is Dying", where Claude builds the animation, a voice reads the story, and Node.js turns it into an MP4 you can upload.

You do **not** need to know how to code. You copy, paste, and follow the order below.

---

## The 3 things you get (and the order that protects you)

| Order | What | Why this order |
|---|---|---|
| **1** | A **web page link** (an "artifact") that plays the animation | Fast and cheap. You have a result even if you run out of messages later. |
| **2** | A **voice-over file** (WAV or MP3) | Needs the page's story text, so it comes second. |
| **3** | An **MP4 video** made by Node.js | The slowest step, so it comes last. |

> **Limit-safe rule:** always ask for the artifact link *first*, then the voice, then the MP4. If you hit a usage limit, you still keep what you already got.

---

## What you need

- **Claude** with the ability to publish artifacts and run code. If your Claude can't run code, you can still do steps 1 and 2, then do step 3 on your own computer.
- **Voice (pick one):**
  - The Speko connector inside Claude (makes real voice-overs, what the original series used).
  - Your own voice recorded on your phone.
  - Any text-to-speech tool you like.
- **For the MP4 on your own computer:** Node.js, ffmpeg, and one command: `npm i playwright && npx playwright install chromium`.

---

## Step 1: Get the animation page (artifact link first)

Paste this into Claude. Change the parts in [brackets].

```
Build a flat-vector 2D animated short video as ONE self-contained HTML page
(portrait 1080x1920, plays automatically after a tap).

STORY: [your idea, e.g. "You have 100 days to survive. You have a pet llama."]
FORMAT: [story episode / "you must survive" simulation with a HUD / explainer]
LENGTH: about [50] seconds
STYLE: flat vector, thick outlines, palette of 8 colors: [list hex colors]
CHARACTERS: [name + one signature item, e.g. "Juno, red beanie, yellow scarf"]
SIDEKICK: [optional pet that reacts to danger]

Rules:
1. Write the narration first: short punchy sentences (4 to 12 words), concrete
   details, every line escalates the stakes. End on a cliffhanger.
2. Every narration line gets its own scene that moves. A new visual or camera
   move every 2 to 4 seconds. Never a still picture.
3. Everything moves: slow camera push-ins, falling snow or dust, a very slow
   screen shake, floating labels.
4. Captions: word-by-word, current word highlighted, in the MIDDLE of the screen
   (not the bottom, where the YouTube title and buttons cover it).
   Slow-motion shake on the captions.
5. Paper-style label tags pop up for each new object. A small HUD (days, budget
   or other counters) if it is a survival story. Numbers must add up.
6. Ending: a split screen with "A: ..." on top and "B: ..." on the bottom,
   then "Comment A or B."
7. Technical contract (needed for the MP4 step):
   - Use only requestAnimationFrame and performance.now() for time. No
     setTimeout or Date.now() for animation.
   - Provide window.startVideo() that starts the video immediately, with no
     countdown and no tap needed.
   - Show a "Tap to start" screen for people, but startVideo() must skip it.
   - Put the total length in seconds in window.TOTAL_SECONDS.
   - No external images or video. Fonts only from Google Fonts with a fallback.

Publish it as an artifact and give me the LINK FIRST.
Then write out the full narration script as numbered lines.
```

**Checkpoint:** open the link, tap the screen, watch it once. If something looks wrong, tell Claude in plain words ("make the snow slower", "the llama is too small").

---

## Step 2: Make the voice-over

### Option A: Speko inside Claude (what we used)

```
Use Speko to make a voice-over of the narration lines. Male storyteller,
low and calm, speed about 0.9, language en-US. Give me the download link.
Then transcribe it with word timestamps and retime every scene, caption, and
label in the page so they land on the exact spoken word.
```

Why the retime matters: this is what keeps the picture and voice in sync.

**Links expire.** A voice link works for **15 minutes**. The audio is kept about **24 hours**, so you can ask: "Get me a fresh link for the voice-over." After 24 hours the voice has to be made again.

### Option B: your own voice
Read the numbered narration lines into your phone's voice recorder, then tell Claude the time each line starts so it can retime the page.

### Tips for a good voice
- If you want a deeper voice, ask for another male voice and compare two takes.
- Voices don't pause long between sentences. Keep scenes short (2 to 5 seconds) and let the picture keep up.

---

## Step 3: Turn it into an MP4 with Node.js

### If Claude can run code (like in our chats)
Just say:

```
Now render the page to an MP4 with Node.js: headless Chromium plus ffmpeg,
frame by frame, 30 fps, 720x1280. Check a few frames, then give me the file.
```

### If you do it yourself on a computer

1. Install Node.js and ffmpeg. Then in a new folder run:
   ```
   npm i playwright
   npx playwright install chromium
   ```
2. Save the page Claude made as `page.html` in that folder.
3. Save this as `render.js`:

```js
// render.js  -  node render.js <page.html> <out.mp4> <seconds> [fps=30] [from=0] [to=all]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const [html, out, secs, fps = 30, from = 0, toArg] = process.argv.slice(2);
const FPS = +fps, TOTAL = Math.round(+secs * FPS), A = +from, B = toArg ? +toArg : TOTAL;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 } });
  await page.addInitScript(() => {            // fake clock: the script decides what "now" is
    window.__t = 0; window.__raf = null;
    performance.now = () => window.__t;
    window.requestAnimationFrame = f => { window.__raf = f; return 1; };
  });
  await page.goto('file://' + path.resolve(html));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.startVideo());   // the page must provide this
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'veryfast', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'ignore', 'ignore'] });
  for (let i = 0; i < B; i++) {
    await page.evaluate(dt => {
      window.__t += dt;
      const f = window.__raf; window.__raf = null; if (f) f(window.__t);
      document.getAnimations().forEach(a => {      // freeze CSS animations to the fake clock too
        if (a.__t0 === undefined) a.__t0 = window.__t;
        a.pause(); a.currentTime = window.__t - a.__t0;
      });
    }, 1000 / FPS);
    if (i >= A) {
      const buf = await page.screenshot({ type: 'jpeg', quality: 90 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
})();
```

4. Render. Replace 54 with your video length in seconds (`TOTAL_SECONDS`):
   ```
   node render.js page.html video.mp4 54
   ```

**Slow computer or a time limit?** Render in chunks, then join them:
```
node render.js page.html a.mp4 54 30 0 540
node render.js page.html b.mp4 54 30 540 1080
node render.js page.html c.mp4 54 30 1080 1620
printf "file 'a.mp4'\nfile 'b.mp4'\nfile 'c.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy video.mp4
```
(The numbers are frame numbers: seconds x 30.)

### Add the voice to the video
```
ffmpeg -i video.mp4 -i voice.wav -c:v copy -c:a aac -shortest final.mp4
```
Make an MP3 from the WAV: `ffmpeg -i voice.wav voice.mp3`
Make a GIF from the video: `ffmpeg -i video.mp4 -vf "fps=15,scale=360:-1" video.gif`

If you don't want to use ffmpeg, you can also drop the MP4 and the voice file into CapCut and put the voice at 0:00.

---

## The story recipe (why viewers keep watching)

1. **Cold hook:** the first line is a striking image or a countdown. ("The sun is fading. In 100 days, the world freezes.")
2. **Short lines:** 4 to 12 words, one fact or action each.
3. **Raise the stakes** every 2 to 3 lines. Use "Then..." and "But..." turns.
4. **A sidekick** who senses danger before anyone else (our llama, Pancake) makes the story feel alive.
5. **Callbacks** reward fans. (Pancake stared at the peak on Day 60, then the beacon was on the same peak.)
6. **Every part ends on a vote:** "A or B? Comment below." Then the next part follows what the comments chose.
7. **Say the vote early too.** If nobody comments, try asking in the first line or halfway through, not only in the last 2 seconds.
8. **Keep numbers honest.** In a budget story, make every deduction add up.

---

## Things that made the videos feel more professional

- Captions in the **middle** of the screen with a slow shake.
- Everything moves a little: camera push-ins, falling snow, floating label tags, a very slow shake on the whole screen.
- Label tags for each new object.
- Same characters and same palette in every part.
- A dark vignette around the edges.

---

## If something goes wrong

| Problem | Fix |
|---|---|
| Voice link doesn't work | It expired. Ask Claude: "Get me a fresh link for the voice-over." |
| The browser's built-in voice is silent | Don't use it. Use a real voice file (Option A or B). |
| Captions and voice drift apart | Ask: "Transcribe the voice with word timestamps and retime the scenes." |
| MP4 render is very slow | Render in chunks (see above). |
| The MP4 has no sound | The render has no audio. Add the voice with the `ffmpeg -i ... -i voice.wav` command. |
| Fonts look different in the MP4 | The computer rendering it doesn't have the Google Font. Install it, or accept a similar font. |
| A scene looks wrong | Say which line and what you see. Claude can fix one scene at a time. |

---

## Honest limits

- The result is simple shape-built vector art, not hand-drawn illustration.
- The page animation itself is not a video file. The MP4 comes from the Node.js step.
- Voices are made by AI. Check the audio once before posting.
- Don't copy another creator's characters, scripts, or brand names. Use the format, not their content.
- Check each platform's rules about AI-made voices and animation labels before you upload.
