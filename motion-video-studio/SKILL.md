---
name: motion-video-studio
description: Creates finished animated videos (MP4) from code, with illustrated characters who act, dance and talk, cinematic camera moves, kinetic lettering, charts and beat-synced cuts. Designs a new world, look and choreography for each film from its audio or script, and measures every frame. Covers songs and music videos, reels, shorts, stories, educational explainers, ads and promos, lyric videos, greetings and logo animation, in vertical, square or widescreen. Use whenever someone wants a video, reel, animation, motion graphics or an animated story, song or lesson, including Hinglish requests such as "video banao", "reel bana do" or "animation chahiye", even if they name no tool. Not for trimming or subtitling existing footage, or for photorealistic video.
license: MIT (see LICENSE). Bundled Anek font under SIL OFL 1.1 (assets/engine/fonts/OFL-Anek.txt).
compatibility: Needs Node 18+, Chrome/Edge/Chromium and ffmpeg for MP4 export. With Node only, it can export a self-playing HTML file that records video in any browser.
---

# Motion Video Studio

You are the director, animator and editor. A bundled engine handles drawing, characters, camera and rendering, so spend your effort on the idea, the staging and the timing. That is what separates a studio film from moving clip art.

A film is a list of shots. Each shot is a function of time that draws one frame. Nothing is remembered between frames, which is why any moment can be previewed instantly and the film renders in parallel.

## Workflow

Copy this checklist and work through it.

```
[ ] 1 Brief       who watches, what they should feel or do, format, length
[ ] 2 Setup       doctor, new project, storyboard.mjs on the audio or script
[ ] 3 Storyboard  every ? filled from the words and the beats, before any code
[ ] 4 Build       cast, objects made for this film, two or three shots, look, the rest
[ ] 5 Review      beats, stills, inspect; fix; repeat
[ ] 6 Deliver     render, verify, report honestly
```

## Every film is new

People notice at once when the second video looks like the first. So the picture must come from this audio or this script, not from an example:

- Read or analyse the source first. The place, hour, weather, people, colours and steps each need a reason in the words or the sound. "Quiet, warm, then a lift" can be the sea floor before sunrise. It is not a college courtyard because an example had one.
- Draw at least one object that exists only in this film, and let it change as the story does. A torn kite that gets patched says more than any stock set.
- Do not start from `song`, `story` or `explainer`. They are finished examples to read for technique. Do not carry over their cast, sets, wording or shot order.
- `campus`, `station`, `shop`, `room` and the named dance moves look the same every time. Use one only if the script asks for that place or step. Otherwise use `world` and `dance` with this film's own seed.
- The tools remember what earlier films on this computer were made of. When `render` or `inspect` warns that a film shares its ingredients with another, change it, unless the user wants a series.

### 1. Brief

Take what the request already says and choose sensible defaults for the rest. Ask only if something essential is missing, such as the song file for a song video. Defaults: 1080x1920 at 30 fps for reels and stories, 1920x1080 for lessons, length of the audio or 20 to 40 s.

If the user gives a reference image or link, look at it and write down its palette, line weight, shapes, camera angle and lettering before designing. Match the approach; do not copy someone's characters or artwork. If they give a logo or mascot, use that exact file (`puppet`, `sticker`). A redrawn logo is always wrong.

### 2. Setup

`<skill>` is this skill's folder. Run these scripts; there is no need to read them.

```
node <skill>/scripts/studio.mjs doctor
node <skill>/scripts/studio.mjs new myfilm
node <skill>/scripts/storyboard.mjs myfilm                       # audio named in film.config.js
node <skill>/scripts/storyboard.mjs myfilm --script words.txt    # a script, or lyrics together with audio
```

Copy the audio and images into the project folder and set `audio` in `film.config.js` first. `storyboard.mjs` then writes:

- `audio.js`: the time, low hit, high hit and loudness of every beat, energy sections, and stretches where the voice range is loud. Characters, `kick(t)` and cuts all follow the real beats, even when the tempo drifts. If it reports LOW confidence, try half or double tempo and set `bpm` yourself.
- `storyboard.md`: one row per shot, timed to the bars or to reading speed, with the lift, the quiet part and the peak marked, and three looks (palette, line, title) that recent films have not used.

You cannot hear the audio and the tool does not recognise words. If there are lyrics or speech and no text, ask for the text. When both are given, words are spread by length, so correct them if the user knows the times.

### 3. Storyboard

Read [references/directing.md](references/directing.md) now. Then open `storyboard.md` and replace every `?`:

- **What we see** comes from that row's words, shown rather than repeated: for "the wind read it", a page on a kite above the city, not a person saying so.
- **Pose or step** follows the pattern column: a big shape on `K`, a sharp one on `S`, stillness on `.`.
- **Energy** sets size: quiet rows are close, sparse and slow. The peak row is the widest, brightest and most crowded picture in the film.

Check before coding:
- The first 2 seconds show the most interesting image, already moving.
- Neighbouring shots differ in at least two of: place, size, angle, background colour, number of people.
- Each shot has one idea and one place to look.
- Read the "what we see" column alone. If it could belong to another song or script, make it more specific.
- Facts and figures are verified. Lyrics come from the user, never from guesswork.

`check` warns while any `?` is left.

### 4. Build

Read [references/engine-api.md](references/engine-api.md) before writing code. Guessing function names wastes more time than reading it.

`film.config.js` holds `const VIDEO={w,h,fps,dur,audio,palette,line,title,images}`. `film.js` holds the cast and the shots:

```js
const mia=person('mia',{fem:1,hs:'bob',skin:'tan',top:{c:C.r,hood:1},leg:{t:'wide',c:C.b}});
const SHOTS=[
 {t:[0,3],draw(t,u,p){           // t film seconds, u seconds into the shot, p progress 0..1
  shotOn(0,0,mix(3,2.4,sm(p)),{a:mix(-.2,.1,p),eye:.7,aim:1.2});   // 1 camera
  world(t,{hour:'dusk',far:'sea',ground:'sand',near:['palm','boat'],weather:'lanterns',seed:'mia-song'}); // 2 place
  act(mia,dance('mia-song',energy(t)>.6?.9:.4),[0,0,0],t,{lag:0,say:true}); // 3 people
  title('Hello!',W/2,400,190,.4,t,{fill:C.y,rot:-.04});            // 4 words last
 }},
 {t:[3,6],in:{type:'whip',d:.3},draw(t,u,p){ /* ... */ }}];
```

Keep that order: camera, background, people far to near, words. Build two or three shots, look at them, and settle the style before writing the rest.

When the kit lacks something the story needs (a rocket, a cell, a chai glass), draw it with the primitives in the API reference. Make it react: scale or brighten it with `kick(t)`, open it with `energy(t)`.

### 5. Review

You cannot judge a film from its code. Look at the images, then let the numbers find what eyes miss.

```
node <skill>/scripts/studio.mjs beats   myfilm --from 0 --to 20   # one labelled frame per beat: read the dance beat by beat
node <skill>/scripts/studio.mjs stills  myfilm 0.5,2,3.4,5        # one or more per shot
node <skill>/scripts/studio.mjs strip   myfilm 2.8                # consecutive frames: motion and cuts
node <skill>/scripts/studio.mjs check   myfilm                    # fast: clipped or colliding text, gaps, flicker
node <skill>/scripts/studio.mjs inspect myfilm                    # draws and measures every frame
```

`inspect` reports frozen stretches, single-frame flashes, jumps inside a shot, blank frames, shots that repeat a picture, cuts off the beat, and likeness to earlier films. `out/report.md` has the movement of each shot and `out/frames.csv` has every frame. Movement should rise and fall with the storyboard's energy column. For dance, "movement on beats" should be clearly above 1.

Each beat label is seconds, then bar.beat. On beat sheets ask of every frame: is the pose a new, clear shape, and does the picture change at the lift?

Open `out/stills.jpg` and score each shot against this list. Fix every "no", then look again. Expect two or three rounds.

- Can a stranger tell what is happening within one second, with the sound off?
- Is the subject large, uncropped at the head, and clear of the words?
- Is the text readable against what is behind it, and up long enough to read twice?
- Does the pose show the feeling as a silhouette, with the face agreeing?
- Does something move in every held moment (camera, breathing, background)?
- In the strip, do movements ease in and settle instead of sliding at constant speed?
- Do cuts land on the beat or the end of a phrase?
- Would someone who saw your last film know this is a different one from a single frame?
- Would this frame work as a poster? If not, simplify it or push the angle.

If you cannot view images, say so in your report. `check` and `inspect` find faults, not weak design.

### 6. Deliver

```
node <skill>/scripts/studio.mjs render myfilm --out my-video.mp4
```

`render` measures every frame again and prints any fault left. Confirm the printed size, frame count and length match the brief. Tell the user where the file is, what you checked, and what you could not. You cannot hear the result, so ask them to check sync by ear. Offer to fix any moment they give a timestamp for: edit that shot and render again.

## When tools are missing

| Situation | Do this |
|---|---|
| No ffmpeg or browser, but Node runs | `studio.mjs bundle myfilm` makes one `out/film.html`. The user opens it, presses Play to watch and Record video to save. Recording runs in real time and the tab must stay visible |
| No way to run code | Write complete `film.config.js` and `film.js` files, plus the commands above for the user to run. Say that nothing was previewed |
| Browser not found | Set `CHROME_PATH` to the browser's executable |

Do not claim a video exists until `render` has printed its path.

## Gotchas

- `Math.random()` and `Date` make frames flicker, because frames render out of order. Use `hash(n)`.
- Do not store values between frames, such as `x += 1`. Compute from `t`, `u` or `p`.
- Titles take absolute film time for their start, not shot time. A title set to 0.5 in a shot starting at 8 has already finished appearing.
- `sm`, `out`, `back`, `inOut` take 0..1. Convert seconds first: `out((u-.5)/.4)`. Only `spring` takes seconds.
- Text size and x, y are pixels of the real frame. Character positions are metres, with the camera on the negative z side: smaller z is nearer.
- Keep text between 9% and 84% of the height on vertical video. App buttons cover the rest.
- `shotOn`'s third value is visible height. In vertical video the visible width is only 56% of it, so two people side by side need about 2.8 or more.
- Slow, emotional acting needs `rate:.35` to `.6`. At full rate everyone bounces.
- Faces matter as much as poses. Set `face` whenever the mood is not cheerful, because the default is a smile.
- Overlapping transitions, confetti and spinning rays on every shot cancel each other out. Save the biggest effect for the peak.
- Use music, logos and likenesses the user has rights to. Do not invent endorsements, statistics or official tie-ups.
