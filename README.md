# Motion Video Studio

[![test](https://github.com/Zenmaurya/motion-video-studio/actions/workflows/test.yml/badge.svg)](https://github.com/Zenmaurya/motion-video-studio/actions/workflows/test.yml)

**An agent skill that teaches AI assistants to make finished animated videos.** Give Claude, Codex or Gemini CLI a song, a story or a lesson. It plans the shots, animates illustrated characters, checks its own frames and exports an MP4.

![Four frames from videos made with the skill](docs/banner.jpg)

There is no video-generation service behind it, no API key and no npm install. The AI writes a short film script in JavaScript, and the bundled engine draws every frame on your own computer.

**हिंदी / Hinglish:** Ye ek skill hai jo AI ko animated video banana sikhati hai. Aap bolo "is gaane par reel bana do", aur AI characters, dance, camera, text aur beat sync ke saath poora MP4 bana deta hai. Gaane, kahani, padhai, ads, sab ke liye.

## See it move

| Song | Story | Lesson |
|---|---|---|
| ![Song demo](docs/song.webp) | ![Story demo](docs/story.webp) | ![Lesson demo](docs/explainer.webp) |

These are the three starter templates, unedited and without sound. Full-quality MP4s are on the [releases page](https://github.com/Zenmaurya/motion-video-studio/releases/latest).

## What it can do

| | |
|---|---|
| **Characters** | Seven hairstyles, five skin tones, outfits, glasses, beards, bags. 19 moves for dancing and acting, facial expressions, blinking, mouths that follow the audio |
| **Camera** | Real perspective, close-up to crowd shots, orbits, pushes, tilts |
| **Music** | Finds tempo, first beat and energy sections, so cuts and dancing land on the beat |
| **Words** | Extruded titles, animated text, speech bubbles, word-by-word captions. Hindi and other scripts work if your system has a font for them |
| **Teaching** | Self-drawing lines and arrows, bar and line charts, counters, checklists |
| **Brand** | Animates your exact logo file without redrawing it. Phone screens, product cards, custom colours |
| **Finish** | Six transitions, motion blur, film grain, 24/30/60 fps, any even frame size |

It also teaches direction: how to structure a song, story, lesson, ad, lyric video, greeting or data video, and how to review frames before calling the work done.

**The look is flat 2D illustration** with ink outlines. It does not make photorealistic video or 3D, and it does not edit existing footage.

## Requirements

- [Node.js](https://nodejs.org) 18 or newer
- Chrome, Edge or Chromium
- [ffmpeg](https://ffmpeg.org/download.html)

Without ffmpeg, the skill can export one HTML file that plays the film and records it to video in your browser.

## Install

The skill is the [`motion-video-studio`](motion-video-studio) folder. Put that folder where your assistant looks for skills.

**Claude app:** download `motion-video-studio.skill` from the [latest release](https://github.com/Zenmaurya/motion-video-studio/releases/latest) and upload it in your skills settings.

**Claude Code**

```bash
git clone https://github.com/Zenmaurya/motion-video-studio.git
mkdir -p ~/.claude/skills
cp -r motion-video-studio/motion-video-studio ~/.claude/skills/
```

**Codex and Gemini CLI** (both read `~/.agents/skills`)

```bash
git clone https://github.com/Zenmaurya/motion-video-studio.git
mkdir -p ~/.agents/skills
cp -r motion-video-studio/motion-video-studio ~/.agents/skills/
```

The commands also work in Git Bash on Windows.

**ChatGPT:** workspaces with skills enabled can upload the zip from the release. On other plans, attach the zip to a chat and ask it to read `SKILL.md` first. If that chat cannot run Node and a browser, it can still write the two film files for you to render yourself.

## Use

Ask in your own words, in any language:

> Make a 30 second reel for this song. Two friends dancing in a night market.

> Explain photosynthesis to 10 year olds in one minute, widescreen.

> Ek chhoti si kahani banao: ek ladka jo pehli baar stage par gaata hai.

> Make an ad for my app. Here are the logo and three screenshots.

To change something, give the time: "at 12 seconds the text covers her face".

## Use without an AI

```bash
cd motion-video-studio
node motion-video-studio/scripts/studio.mjs new myfilm story      # song, story or explainer
node motion-video-studio/scripts/studio.mjs preview myfilm        # live player
node motion-video-studio/scripts/studio.mjs render myfilm         # myfilm/out/film.mp4
```

For a song, copy the file into `myfilm`, then run:

```bash
node motion-video-studio/scripts/analyze-audio.mjs myfilm/song.mp3 myfilm
```

Set `audio` and `dur` in `myfilm/film.config.js`, and edit the shots in `myfilm/film.js`. A shot looks like this:

```js
{t:[0,3],draw(t,u,p){                                   // seconds 0 to 3
  shotOn(0,0,mix(3,2.4,sm(p)),{eye:.7,aim:1.2});        // camera pushes in
  burst(C.b,C.B,t*.4);                                  // spinning rays
  act(mia,'step',[0,0,0],t,{say:true});                 // dance and sing
  title('Hello!',W/2,400,190,.4,t,{fill:C.y});          // lettering
}}
```

| Command | Result |
|---|---|
| `doctor` | checks Node, browser and ffmpeg |
| `stills <dir> 1,2.5,4` | contact sheet of those moments |
| `strip <dir> 2` | consecutive frames, for judging motion |
| `check <dir>` | finds cut-off text, overlaps, gaps and flicker |
| `render <dir>` | final MP4 |
| `bundle <dir>` | one HTML file that plays and records |

## How it works

```mermaid
flowchart LR
  A[Your request] --> B[Shot list]
  B --> C[film.js]
  D[Song] --> E[Tempo and voice analysis] --> C
  C --> F[Stills and checks]
  F -->|fix| C
  F --> G[Parallel render in Chrome]
  G --> H[ffmpeg] --> I[MP4]
```

Every frame depends only on its time, so any moment can be previewed alone and several browser processes can render different parts together.

```
motion-video-studio/
├── SKILL.md                    workflow the AI follows
├── references/
│   ├── directing.md            shots, motion, recipes per format
│   └── engine-api.md           every function and option
├── scripts/
│   ├── studio.mjs              preview, check, render, bundle
│   └── analyze-audio.mjs       tempo and voice
└── assets/
    ├── engine/                 camera, characters, sets, lettering
    └── templates/              song, story, explainer
```

## Limits

- Results depend on the AI model. Models that can view images do much better, because the review step relies on looking at frames.
- An AI cannot hear the result. Check the sync yourself.
- Lyrics are not transcribed. Supply the words and times for captions.
- Tested on Windows 11 and, on every change, on Ubuntu. macOS should work but has not been tested.
- Use music, logos and likenesses you have the rights to.

## Test

```bash
bash smoke-test.sh
```

Builds all three templates, fails on any layout warning, then renders and verifies a film with sound.

## License

[MIT](LICENSE). The bundled Anek font is under the [SIL Open Font License 1.1](motion-video-studio/assets/engine/fonts/OFL-Anek.txt).
