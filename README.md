# Motion Video Studio

[![test](https://github.com/Zenmaurya/motion-video-studio/actions/workflows/test.yml/badge.svg)](https://github.com/Zenmaurya/motion-video-studio/actions/workflows/test.yml)

**An agent skill that teaches AI assistants to make finished animated videos.** Give Claude, Codex or Gemini CLI a song, a story or a lesson. It reads the beats or the words, designs a new world for that film, animates illustrated characters, measures every frame and exports an MP4.

![Eighteen frames in three drawing styles, all from the same engine](docs/worlds.jpg)

There is no video-generation service behind it, no API key and no npm install. The AI writes a short film script in JavaScript, and the bundled engine draws every frame on your own computer.

**हिंदी / Hinglish:** Ye ek skill hai jo AI ko animated video banana sikhati hai. Aap bolo "is gaane par reel bana do", aur AI characters, dance, camera, text aur beat sync ke saath poora MP4 bana deta hai. Gaane, kahani, padhai, ads, sab ke liye. Har video ki jagah, rang, log aur steps usi gaane ya script se bante hain, isliye videos ek jaise nahi dikhte.

## See it move

| From five lines of text | From a tune, no words |
|---|---|
| ![A torn kite is patched with a diary page and crosses the sea](docs/kite.webp) | ![Jellyfish pulse on the low hits, then the sea turns to dawn at the lift](docs/jellyfish.webp) |

The first film was planned from this script: *Meera found a broken kite on the roof. She mended it with a page from her diary. The wind read it, and carried it over the city. By night it had crossed the sea. In the morning, someone wrote back.* The second was planned only from the beats and loudness of a 30 second tune.

A lesson with charts and drawn diagrams:

![Lesson demo](docs/explainer.webp)

Full-quality MP4s are on the [releases page](https://github.com/Zenmaurya/motion-video-studio/releases/latest).

## What it can do

| | |
|---|---|
| **New every time** | Places built from an hour, a distance, a ground, objects and weather, plus objects the AI draws for that film. Generated palettes, three drawing styles, four title styles. Dance steps written from the song's own seed. It remembers your earlier films and warns when a new one repeats them |
| **Beat by beat** | Finds every beat, even when the tempo drifts, with its low hit, high hit and loudness. Writes a storyboard with the lift, the quiet part and the peak marked |
| **Frame by frame** | Measures every frame and reports frozen stretches, flashes, jumps, blank frames, repeated pictures and cuts off the beat |
| **Characters** | Twelve hairstyles, five skin tones, body and head sizes, outfits, glasses, beards, bags. 19 ready moves for dancing and acting, facial expressions, blinking, mouths that follow the audio |
| **Camera** | Real perspective, close-up to crowd shots, orbits, pushes, tilts |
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
node motion-video-studio/scripts/studio.mjs new myfilm            # empty project
node motion-video-studio/scripts/studio.mjs new example song      # a finished example: song, story or explainer
node motion-video-studio/scripts/studio.mjs preview myfilm        # live player
node motion-video-studio/scripts/studio.mjs render myfilm         # myfilm/out/film.mp4
```

To plan from a song, copy it into `myfilm`, set `audio` in `myfilm/film.config.js`, then run the first line. To plan from text, run the second:

```bash
node motion-video-studio/scripts/storyboard.mjs myfilm
node motion-video-studio/scripts/storyboard.mjs myfilm --script words.txt
```

This writes `myfilm/storyboard.md`. Fill in its `?` cells, set `dur`, and write the shots in `myfilm/film.js`. A shot looks like this:

```js
{t:[barTime(4),barTime(6)],draw(t,u,p){                              // two bars of the song
  shotOn(0,0,mix(3.4,2.8,sm(p)),{eye:.5,aim:1.3});                   // camera pushes in
  world(t,{hour:'dusk',far:'sea',ground:'sand',near:['palm','boat'],weather:'lanterns',seed:'my song'});
  act(mia,dance('my song',.9),[0,0,0],t,{lag:0,say:true});           // steps made for this song
  title('Hello!',W/2,400,190,barTime(4)+.2,t,{fill:C.y});            // lettering
}}
```

| Command | Result |
|---|---|
| `doctor` | checks Node, browser and ffmpeg |
| `beats <dir>` | one labelled frame per beat |
| `stills <dir> 1,2.5,4` | contact sheet of those moments |
| `strip <dir> 2` | consecutive frames, for judging motion |
| `check <dir>` | fast check for cut-off text, overlaps, gaps and flicker |
| `inspect <dir>` | measures every frame, writes `out/report.md` and `out/frames.csv` |
| `render <dir>` | final MP4, measured the same way |
| `bundle <dir>` | one HTML file that plays and records |

## How it works

```mermaid
flowchart LR
  A[Song] --> B[Every beat: hits and loudness]
  T[Script] --> C
  B --> C[Storyboard: one row per shot]
  H[Earlier films] -->|avoid| C
  C --> D[New world, cast, objects, steps]
  D --> F[Beat sheets and frame report]
  F -->|fix| D
  F --> G[Parallel render in Chrome]
  G --> I[MP4]
```

Every frame depends only on its time, so any moment can be previewed alone and several browser processes can render different parts together.

```
motion-video-studio/
├── SKILL.md                    workflow the AI follows
├── references/
│   ├── directing.md            shots, motion, recipes per format
│   └── engine-api.md           every function and option
├── scripts/
│   ├── storyboard.mjs          plan from audio or a script
│   ├── analyze-audio.mjs       every beat, energy, voice range
│   ├── studio.mjs              preview, beats, inspect, render, bundle
│   └── history.mjs             what earlier films used
└── assets/
    ├── engine/                 camera, characters, worlds, lettering
    └── templates/              blank, and three examples
```

## Limits

- Results depend on the AI model. Models that can view images do much better, because the review step relies on looking at frames.
- An AI cannot hear the result. It works from measured beats and loudness, so check the sync yourself.
- Lyrics are not transcribed. Supply the words, and the times too for captions. Without times, words are spread over the audio by length.
- The start of a bar is found from the low hits. The tool says so when it is only a guess.
- The same illustrated character style runs through every film. Places, colours, line, clothes, hair and steps change.
- Tested on Windows 11 and, on every change, on Ubuntu. macOS should work but has not been tested.
- To avoid repeats, the names of the ingredients of your last 40 films are kept in `~/.motion-video-studio/history.json` on your computer. Nothing is sent anywhere. Delete the file to forget them, or set `MVS_HOME` to move it.
- Use music, logos and likenesses you have the rights to.

## Test

```bash
bash smoke-test.sh
```

Checks every template, place, weather and hairstyle for warnings, tests beat tracking on a tune that speeds up, confirms that the inspector finds six planted faults, then renders and verifies a film with sound.

## License

[MIT](LICENSE). The bundled Anek font is under the [SIL Open Font License 1.1](motion-video-studio/assets/engine/fonts/OFL-Anek.txt).
