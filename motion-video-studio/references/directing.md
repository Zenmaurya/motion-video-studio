# Directing guide

Contents: [Shot grammar](#shot-grammar) · [Motion that feels alive](#motion-that-feels-alive) · [Composition and colour](#composition-and-colour) · [Words on screen](#words-on-screen) · [Recipes by format](#recipes-by-format) · [Pushing quality](#pushing-quality)

## Shot grammar

| Need | Framing (`vis`, metres) | Camera |
|---|---|---|
| Feeling, reaction | close 0.9 to 1.5 | slow push in, eye near face height |
| Conversation, explaining | medium 1.6 to 2.4 | slight drift, eye 1.2 |
| Dance, action, comedy | full 2.6 to 3.5 | low eye 0.3 to 0.7, some roll |
| Place, crowd, finale | wide 5 to 8 | crane or orbit, pull out |

- Move the camera in nearly every shot, by a small amount. A push from 2.7 to 2.4 is felt without being noticed.
- A low eye makes people heroic. A high eye makes them small or lonely.
- Go closer as the stakes rise. Go wide to release the tension.
- Keep people on the same side of the frame across a conversation.
- Shot length: 1 to 2 s in a chorus or ad, 2 to 4 s normally, 4 to 6 s for emotion or a diagram being explained.

Transitions carry meaning, so choose for the reason:

| Type | Use for |
|---|---|
| cut (no `in`) | the default; on the beat |
| `whip` | energy, same moment elsewhere |
| `push` | next step, next item |
| `zoom` | going into a thought or detail |
| `iris` | reveal, time passing; aim `at` at the subject |
| `blob` | chapter change |
| `fade` | loss, memory, gentle ending |

About two thirds of joins should be plain cuts.

## Motion that feels alive

1. **Anticipate, act, settle.** A jump begins with a crouch, a throw with a pull back. Use `anticipate` for exits, `back` or `spring` for arrivals.
2. **Never linear.** Wrap every progress value in an easing. Linear is only for constant things such as a spinning background.
3. **Overlap.** Parts and people start at different moments: 0.04 to 0.12 s apart for items, `lag` for people. Use `lag:0` for everyone when unison is the joke or the climax.
4. **Hold.** A pose needs time to read. Move quickly between poses, then rest. The pose system does this on the beat.
5. **Keep holds alive** with breathing, blinking (automatic), camera drift or `wob`.
6. **Arcs.** Thrown and swinging things travel in curves: `hop`, `arrow` with `bend`.
7. **Exaggerate.** If a pose looks right, push it 20% further.
8. **Contrast.** A half second of stillness before the drop makes the drop bigger.

Acting for emotion: change the pose first, then the face 0.1 to 0.2 s later. Eyes (`look`) lead the head. Sadness is lowered `hn`, slow `rate` and little movement. Joy is lifted arms, height and speed.

## Composition and colour

- One subject, one focal point, a clean area for words. In vertical film: words in the top third, faces around the middle.
- Use three depths where you can: something near, the subject, something far.
- Give each shot one dominant background colour, and change it at each chapter. Clothes should contrast with the background; a red hoodie disappears on `C.r`.
- Limit yourself to the palette. Pass a custom palette object for brand colours: same keys, with capitals `Y B R` as darker shade versions.
- Moods: `poster` loud and festive, `night` neon, `paper` warm and literary, `fresh` clean for lessons and products.
- Line weight changes the style: `ink:1.4` for comic, `ink:.6` for delicate, and `grain:0` for a clean vector look.

## Words on screen

- 2 to 5 words for a hook title, 12 at most for a sentence. Hold for 0.4 s plus 0.3 s per word, at least 1.2 s.
- `title` is for shouting, `text` for reading, `bubble` for speech, `captions` for a voice track. Use two styles per film at most.
- Vertical minimum size: 70 px for sentences, 130 px and up for titles. Widescreen: 60 and 110.
- Over a busy set, give text a `bg` plate or move it to empty sky.
- Write in the audience's language. Hindi and other Indian scripts work when the system has a font for them; look at a still to confirm.

## From sound or words to picture

Do this on paper before choosing any function.

1. **Listen through the numbers.** Tempo, brightness and the energy column describe a body: slow and dark is weight, water, night; fast and bright is sparks, streets, noon. Find the quietest row and the peak. The film is the journey between them.
2. **Find the images already in the words.** Underline the nouns and verbs of each line. Prefer the concrete (kite, roof, page) to the abstract (hope, dream). If a line is abstract, ask what a camera could film while it is said.
3. **Pick one object and give it a life.** It appears early, is changed by what happens, and returns at the end.
4. **Write three ideas for the place and drop the first.** The first is what everyone would make, and what you would make next time too.
5. **Map beats to parts of the picture.** Low hits move something heavy (bodies, ground, a jellyfish), high hits something small (hands, stars, lights), energy opens the camera and adds people.
6. **Let the look follow the feeling.** `cut` is tender and handmade, `sketch` is intimate and restless, `ink` is loud and comic. Analog and duo palettes feel calm, triad and square feel busy.

## Recipes by format

### Song, dance, music video
Analyse the audio first. Cut on bars, and change place, colour or number of people at each energy section. Build up: one person, two, group, crowd. Give the chorus one signature move and repeat it every chorus, so people can copy it. Keep the biggest wide shot for the last chorus and leave quiet sections sparse. Use this song's own `dance` seeds. Characters sing with `say:true` only in vocal passages. For lyrics, use text supplied by the user with word times; without times, show short hook phrases at section starts.

### Story
Want, obstacle, choice, change. Give the hero a visible trait and one object that matters. Show the problem in the first shot. Let at least one shot play without words. Mirror the first frame in the last so the change is visible. A 30 s story has room for two or three characters and two places.

### Educational explainer
Question, intuition, evidence, surprise, takeaway. Open with the puzzling fact, not the topic name. One new idea per shot, 4 to 6 s. Show the thing before its name, and build diagrams piece by piece in the order you explain them. Use the host to ask, react and conclude, and give the diagram the whole frame while it matters. Verify every number, put units on charts, start bar axes at zero. End with one sentence worth remembering. For children: bigger shapes, fewer words, repetition.

### Ad, product, app promo
Problem in 2 s, product as the turn, two or three benefits shown in use, one call to action. Show the real product or screen through `phone` or `sticker` using the user's images. Use only claims they supplied. Hold the end card for at least 2.5 s with name, line and address.

### Lyric or quote video
Lettering is the actor. Vary scale, position and colour with meaning, one phrase at a time, with a motif that evolves in the background.

### Greeting, invitation, event
A small scene that names the people and the reason, then the details (date, time, place) held still for at least 4 s, then a celebration.

### News, data, business
Headline number first with `counter`, then one chart, then what it means. Calm camera, `fresh` palette, source named on screen.

### Series and long films
Keep a cast file and reuse it. Over 90 s, break into chapters with their own colour, and plan a new visual idea every 10 to 15 s.

## Pushing quality

When it works but looks ordinary, try these in order:

1. Change the camera first: lower, closer, more angle.
2. Draw one custom prop or set that belongs only to this story.
3. Write one custom pose sequence for the key moment.
4. Add a foreground element that passes close to the lens.
5. Motivate the transition: follow a thrown object, go through a phone screen.
6. Finish with `blur:4` on fast shots, or `fps:60`. These polish good motion and do not rescue weak motion.
7. Remove whatever is not helping. Most frames improve with less.
