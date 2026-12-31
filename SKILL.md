---
name: story-engine
description: Make 3D story videos in HTML with Mahir's story-engine. Use for any horror, emotional, kids or other story video. Never write raw Three.js when an engine command exists.
---
# Story Engine v1.1.1
Write ONE small HTML file. Load the engine, write commands, end with play(). Never read or rewrite engine.js.

<script src="https://cdn.jsdelivr.net/gh/Mahir-g9/story-engine@v1.1.1/engine.js"></script>

## Commands
- genre("horror"|"emotional"|"kids")
- scene({sky, fog, sun, power, ground}) overrides the genre
- water({color, at, size, waves}), rain({count, speed})
- character(id, {model, face, at, turn, height, faceSize, faceUp, faceForward})
- shot({seconds, from, to, look, shake, caption, actions:{id:{to, face, do:"wave"}}})
- custom(({THREE, scene, camera, actors, renderer}) => { ...; return t => {} }) only for things the engine lacks

## Models (MUST use these for people)
Starter_2.0_Rig, Starter_Blocky_Rig, Starter_Boy_Rig, Starter_Girl_Rig, Starter_Man_Rig, Starter_Superhero_Rig, Starter_Woman_Rig, roblox_r6_rigged

## Faces (MUST give every character a face PNG)
Use exact names from https://cdn.jsdelivr.net/gh/Mahir-g9/story-engine@v1.1.1/faces.json
Change the face when the emotion changes. Examples: "Winning Smile", "Shocked", "Mildly Irritated Face".

## Extra skills
Read only the file in skills/ that the task needs. Engine commands and the GLB and face rules above override them.

## Making the MP4
Output HTML code only. Never use a video generation tool. Save the HTML as stories/NAME.html in this repo; GitHub Actions runs render.js (Node.js) and makes the MP4.

## Physics and textures (use these, do not write your own)
mountain({steps, color}), hopper({color, side, delay, hop}) jumps up the mountain with flips and squash, tumble({count, at, delay, seconds}) real colliding, spinning boxes.
