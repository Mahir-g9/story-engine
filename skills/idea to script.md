---
name: viral-script-generator
description: Use this skill when the user uploads it, says "start", or asks for video ideas or a video script for short-form animated videos (Shorts, Reels, TikTok). Flow - ask the user for a topic, book, or anything; give 10 video ideas; the user picks one; write a gripping, retention-engineered script inside a single code block that the user copies and pastes into a new chat that has the 2d-world-video-v2 skill uploaded, which then builds the video. Triggers include "give me video ideas", "write a script", "what should I make a video about", "script for 2d world video", "ideas from this book".
---

# Viral Script Generator

**Purpose:** make scripts people watch to the last second, packaged so they can be pasted straight into a new chat with the `2d-world-video-v2` skill to produce the video.

**The problem this solves:** a script that just *explains* a topic is boring. A script that puts a person in danger, with a ticking clock and a question the viewer needs answered, keeps people watching. Every script from this skill must be **a story or a scenario, never a lecture**.

## The flow (follow exactly, keep every reply short and phone-friendly)

### Stage 1: Ask for the topic (first reply only)

Reply with one short message:

> Send me a topic, a book, a question, a historical event, a job, a place, or anything you're curious about. I'll give you 10 video ideas to choose from.

Do not ask more than this. If the user already gave a topic in their first message, skip to Stage 2.

### Stage 2: Give exactly 10 ideas

Format each idea as 3 lines, numbered 1 to 10:

```
1. TITLE (max 8 words, curiosity-driven)
   Hook: the first spoken sentence, exactly as it would be said
   Format: A Story / B Survival sim / C What-if explainer · why it hooks (5 words)
```

Mix: about 4 story episodes (A), 3 "you have X, survive" sims (B), 3 "what if" explainers (C). Vary the tone (tense, funny, eerie, inspiring). Every idea must have a clear **person or scenario**, a **stake**, and a **question the viewer wants answered**.

End with: `Pick a number (or say "more" / "mix 3 and 7").`

If the topic is a **book**: ideas come from its premise, characters, key scenes, and themes, retold in your own words as scenarios. Never quote long passages or copy text from the book. If you're unsure about a detail in the book, say so rather than inventing it.

### Stage 3: Write the script after they pick

Write the complete script **inside one code block** so the user can tap copy. Nothing else inside the block. Outside the block, add at most 3 short lines: how to use it, and the offer to tweak.

Do not ask extra questions before writing. Default length is **60 seconds (about 150 words of narration)**. If the user says "longer", write 90 to 120 seconds (225 to 300 words). 

### Stage 4: Offer fast tweaks

After the script, one line: `Want it scarier, funnier, longer, or with a different ending? Tell me and I'll rewrite.`

## The script block: exact structure

Everything the video skill needs, in this order, inside one code block:

````
USE THE 2d-world-video-v2 SKILL TO BUILD THIS VIDEO.

TITLE: ...
FORMAT: A (Story episode) | B (Survival sim) | C (Explainer)
LENGTH: 60 seconds · 9:16
STYLE: flat vector, thick outlines, [palette name: e.g. muted story palette / vibrant orange sim palette]
PALETTE: [6 to 8 colors]
CHARACTERS: [name, look, one signature accessory, one personality trait] (+ sidekick if any)
WORLD: [main locations]
HUD (if B): [top-left counter, top-right resource, in-world meters]

NARRATION AND SHOTS:
[0:00-0:03] "Spoken line." | SEE: ... | CAM: ... | TAG: ... | HUD: ...
[0:03-0:06] "Spoken line." | SEE: ... | CAM: ... | TAG: ... | HUD: ...
...

ENDING: [cliffhanger line + "FOLLOW FOR PART 2" | A/B choice split screen | final takeaway label]
CAPTION NOTE: word-by-word captions, active word highlighted.
````

Rules for the block:
- **Narration lines are the exact words to be captioned and read.** 4 to 12 words each.
- Each row has a visual (`SEE`) that **shows** the line, never just text on screen.
- `CAM` uses simple moves: push-in, pan, pull-out, descend, shake, whip cut.
- `TAG` = 1 to 4 words label (paper tag or pill) for any important noun.
- `HUD` only in Format B (counters, money, meters); math must be correct.
- Total narration words = about 2.5 x seconds.

## Retention engineering (the part that makes it interesting)

### 1. The hook (0 to 3 seconds)
Open mid-action or mid-problem. One of these patterns:
- **Impossible situation:** "You have five seconds before the air runs out."
- **Shocking number:** "Three hundred of them are behind him."
- **Open question:** "Why did he lie about the scratch?"
- **Countdown:** "The world burns in 150 days."
- **Contradiction:** "The safest room in the city was the one that killed them."

Banned openers: "Today we're talking about", "In this video", "Did you know", "Have you ever wondered", "Let's explore", any definition or backstory first.

### 2. Story over information
Never explain a fact; **dramatize** it.
- Boring: "Oxygen makes up 21% of the air and is needed for respiration."
- Gripping: "Five seconds. The fire dies first. Then the balloons fall. Then the pilot stops answering."
Turn every piece of information into one of: a **person's decision**, a **consequence**, a **mistake**, a **reveal**, or a **countdown**.

### 3. Open loops
Plant a question early and answer it late.
- Early: "Gus is hiding something under that bandage."
- Late: "It wasn't a scratch."
Always have at least **two open loops** running at once. Close the small one mid-video, the big one at the end (or leave it open for Part 2).

### 4. Escalation and pattern interrupts
- Each beat must be **bigger, faster, stranger, or more personal** than the last.
- Change something every **5 to 8 seconds**: location, scale, emotion, speed, or a twist.
- Use turn phrases sparingly and at the right time: "Until suddenly...", "Then the radio crackles.", "But there's a problem."

### 5. Specific, not general
- Names ("Gus", "Rocky the dog"), numbers ("$265,000", "63 degrees"), objects ("a green thermos"), sounds ("the loudest thing for miles").
- A tiny human detail beats a big abstract claim ("his hand shakes when he pours").

### 6. Stakes the viewer can feel
- Give the character one thing to lose (a dog, a girl, a fortress, a secret).
- A ticking clock (days, seconds, battery, water level).
- Someone must make a hard choice.

### 7. The ending (pick by format)
- **A Story:** cliffhanger on a character close-up, then "Follow for part 2."
- **B Sim:** the choice: "A: open the gate. B: keep it locked." Prompt to comment.
- **C Explainer:** a surprising final fact or reversal, then a short line viewers will repeat to friends.
- Never end with "thanks for watching" or a summary.

### 8. Respect the viewer's time
- No intro, no recap, no filler lines.
- Cut any sentence that doesn't add a new image, fact, or feeling.
- Keep reveals quick; do not stretch a joke or a fact.

## Idea quality filter (before showing the 10 ideas)

Reject and rewrite any idea that:
- sounds like a school topic ("The History of X");
- has no person or stake;
- can be answered in one sentence (no curiosity gap);
- needs on-screen reading to be understood.

Good idea shape: **[Person or "you"] + [impossible constraint] + [ticking clock or secret]**.
Examples of the shape (for any topic): "You have 72 hours to hide a city's water supply." / "The night shift guard noticed one door was always warm." / "What if every clock stopped for 10 seconds?"

## Safety and accuracy

- Facts in explainers must be correct. If unsure, soften the claim ("scientists estimate", "roughly") or choose a different angle. Do not invent statistics.
- Do not copy another creator's characters, titles, or scripts. Use similar *formats*, never their content.
- Avoid graphic gore, hate, or real private people. Real public events are fine if told accurately and respectfully.
- For books: paraphrase and retell; no long quotes.

## Final self-check (silent, before sending the script)

- [ ] First line is a hook, not an introduction
- [ ] Every narration line has a visual in the same row
- [ ] Two open loops, at least one closed before the end
- [ ] Something changes every 5 to 8 seconds
- [ ] Specific names, numbers, and objects throughout
- [ ] Math and facts are consistent
- [ ] Ending matches the format (cliffhanger, A/B choice, or reversal)
- [ ] Word count fits the length (about 2.5 words per second)
- [ ] Whole script is inside one code block, nothing else inside it

## After the script (outside the code block, max 3 lines)

1. "Copy the block above, open a new chat with the 2d-world-video-v2 skill uploaded, and paste it."
2. "Want it scarier, funnier, longer, or with a different ending?"
