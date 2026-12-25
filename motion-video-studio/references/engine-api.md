# Engine reference

Contents: [Config](#config) · [Shots](#shots-and-transitions) · [Time and easing](#time-and-easing) · [Camera](#camera) · [People](#people) · [Poses](#custom-poses) · [Worlds](#worlds) · [Sets](#sets-and-backgrounds) · [Lettering](#lettering-and-captions) · [Diagrams](#diagrams-and-charts) · [Images](#images-logos-phones) · [Drawing](#drawing-your-own)

All names are globals. `X` is the canvas 2D context, `W` and `H` the frame size, `U` is 1 on a 1080-wide frame (multiply pixel sizes by it if you change resolution).

## Config

`film.config.js`, all on `const VIDEO={...}`:

| Key | Meaning |
|---|---|
| `w h fps dur` | even pixel sizes, 24/30/60, length in seconds (`dur` required) |
| `audio` | file in the project folder, or `null` |
| `bpm phase` | override the analysed tempo; without audio they set the acting speed (default 100, 0) |
| `palette` | `'poster' 'night' 'paper' 'fresh'`, an object such as `{b:'#0A5',B:'#063'}` merged over poster, or a generated one: `{hue:0..360, scheme:'triad' 'split' 'analog' 'duo' 'square', sat:0..1, dark:1}` |
| `line` | how everything is drawn: `ink` outlines, `cut` layered paper without outlines, `sketch` thin hand-drawn line that shimmers |
| `title` | lettering of `title()`: `extrude`, `flat`, `outline`, `blocks`. One title can override it with `{style}` |
| `images` | `{logo:'logo.png',screen:'app.png'}`, used by name |
| `ink grain blur fadeOut` | line weight (1), film grain 0..1 (1), sub-frames per frame (1), final fade in seconds (.4) |

Colours: `C.y Y` yellow and its shade, `C.b B` blue, `C.r R` red, `C.k` ink, `C.w` paper, `C.p` pink, `C.c` cyan, `C.v` violet. `shade(hex,.7)` darkens. These must be 6-digit hex.

## Shots and transitions

`const SHOTS=[{t:[start,end],in:{type,d,...},blur,draw(t,u,p){}}]`. Shots must join with no gaps. `in` blends from the previous shot, during the first `d` seconds of this one; both shots keep moving.

| type | options |
|---|---|
| `fade` | `d` |
| `iris` `zoom` | `d`, `at:[x,y]` |
| `blob` | `d`, `color` |
| `push` | `d`, `dir:'left' 'right' 'up' 'down'` |
| `whip` | `d`, `dir:'left' 'right'` |

`function OVERLAY(t){...}` in `film.js` draws over everything, for captions or a watermark. It is hidden while a transition runs.

## Time and easing

- `mix(a,b,k)` blend, `cl(x,lo,hi)` clamp, `ph(t,a,b)` progress of t from a to b.
- 0..1 in: `sm` smooth, `out` fast then soft, `inOut` strong both ends, `back` overshoots, `anticipate` pulls back first.
- `spring(sec,damping=.45,freq=14)` settles after overshoot. `stagger(t,i,gap,dur)` progress for item i.
- `wob(t,hz,phase)` sine for idle movement. `hash(n)` fixed pseudo-random 0..1.
- `beat(t)` beat count, `pulse(t)` 1 on each beat falling to 0, `voice(t)` loudness 0..1. 
- The music, beat by beat: `kick(t)` and `snare(t)` are the strength of this beat's low and high hit, falling to 0; `energy(t)` is loudness 0..1. `beatTime(n)` and `barTime(n)` give the real time of beat or bar n, counted from 0. Use them for cuts. `BPM` and `PHASE` are the average tempo and the first bar.

## Camera

- `shotOn(x,z,vis,{a,eye,aim,roll})`: point at floor position x,z showing `vis` metres top to bottom. `a` orbits (radians), `eye` camera height, `aim` height at frame centre, `roll` tilt.
- `look([camX,camY,camZ],[targetX,targetY,targetZ],focal=1500,roll)`: full control. A lower focal length such as 1100, placed close, exaggerates perspective.
- `pr([x,y,z])` gives `[screenX,screenY,pixelsPerMetre,depth]` for attaching graphics to the world.

People are about 1.75 m tall. Head centre is near 1.55, chest 1.2.

## People

`person(name,options)`:

| Option | Values |
|---|---|
| `skin` | light tan brown deep dark |
| `hs` hair | long bob braid bun pony curly afro quiff spiky cap turban hijab (`tc` cloth colour of the last three) |
| `big build` | head size and body width, 1 is normal. 1.2 and more reads as a child or a cartoon; `build:.85` slim, `1.3` broad |
| `hair hl` | hair colour, highlight colour |
| `fem beard glass bindi ear lip bangle` | 1 or a colour (`ear lip bangle` take colours) |
| `top` | `{c, sl sleeve colour, short, hood, long (kurta), crop, box, col collar, cuff, trim, inn inner shirt, innPat, pat:'stripe'/'check', c2, txt:'A', tc, logo:'imageName'}` |
| `leg` | `{t:'reg' 'wide' 'slim' 'cargo', c, pat:'check', c2}`; `{skin:1}` for shorts |
| `sh sole lace` | shoe colours |
| `bag` | a colour for a backpack, or `'jhola'` |
| `sc` | height scale: child .7, adult .95 to 1.05 |

`crowdOf(n,seed)` returns n background people; another seed gives other people.

`act(who,move,[x,floorY,z],t,options)`. `cast([[who,move,[x,y,z],options],...],t,shared)` sorts by depth for you.

Moves: dance `bhangra step wave kick pump fold torch`; acting `idle talk explain walk cheer sad worry think shrug wavehi tension phone`. In `phone` and `torch` the right hand holds a phone.

| act option | Meaning |
|---|---|
| `rate` | poses per beat (1). Talking .7, sad .35, walking about 2 |
| `lag off` | beats late; pose offset. `lag:0` for unison |
| `flip` | -1 mirrors, `th` turns in radians |
| `say` | `true` follows the audio, or a number 0..1 |
| `face` | `{smile 0..1, open, blink, wink, worry 0..1, brow, look -1..1, sweat}` |
| `pose` | overrides pose values |
| `screen phoneRot` | image name or draw function on the held phone |
| `phoneAt:p=>...` | gives the phone's screen position, to launch something from it |
| `span` | share of the beat spent moving (.62); smaller is snappier |

`headAt(who,pos)` gives the screen point above a standing head. `walk` animates on the spot, so also move `x` over time.

## New steps

`dance(seed,energy)` writes an 8-count phrase, a 4-count and its mirror. Another seed gives another phrase; energy 0..1 goes from a sway to jumps. Use the song's name as the seed, one phrase for verses and one for the chorus, with `lag:0`:

```js
const verse=dance('monsoon verse',.35),chorus=dance('monsoon chorus',.95);
act(mia,t<barTime(8)?verse:chorus,[0,0,0],t,{lag:0});
```

Look at a beat sheet before keeping a phrase. If two counts look alike, change the seed or write the step yourself.

## Custom poses

`P({...})` makes a pose, `mir(pose)` mirrors it, and an array of poses replaces a move name, one per count:

```js
const throwIt=[P({rx:-.42,ry:.10,lean:-.18,hx:-.06}), P({rx:.20,ry:.30,lean:.22,hx:.08,rfx:-.26})];
act(mia,throwIt,[0,0,0],t,{lag:0});
```

| Key | Meaning (metres or radians) |
|---|---|
| `lx ly rx ry` | hands relative to the neck; l is screen right. Down at the side is about .22,-.54; overhead .3,.44. Reach is .53 from the shoulder |
| `lpx lpy rpx rpy` | direction the elbow points |
| `lh rh` | open fist point thumb peace phone |
| `lz rz` | -1 draws that arm behind the head |
| `lfx lfy rfx rfy lfa rfa` | feet: position, lift, angle. Normal stance .14 and -.14 |
| `hx hy` | hips sideways, up or down (.045 straight legs, -.06 crouch) |
| `tilt lean sh` | hips, spine, shoulders |
| `hr ht hn` | head roll, turn, nod (negative looks down) |
| `j` | jump height |

## Worlds

`world(t,{hour,far,near,ground,weather,seed,count,amount,gap,sun})` builds a place. Call it after the camera, before people. The same seed always gives the same place, so reuse the seed when a place returns and change it for a new one.

| Part | Values |
|---|---|
| `hour` | dawn day noon dusk night storm: sky, light, and a tint over everything |
| `far` | none hills mountains city oldtown dunes sea forest planets |
| `ground` | grass sand snow road tiles wood water cloud |
| `near` | one or a list: tree pine palm cactus flower rock house tower dome lamp stall tent boat coral crystal sign windmill |
| `weather` | none rain snow leaves petals fireflies bubbles lanterns birds fish |
| `count amount gap` | near objects (12), weather pieces (60), clear metres in the middle (1.8) |
| `sun` | `[x,y]` as shares of the frame |

Unusual pairs make fresh places: coral with `dawn` and `hills`, crystals on `water`, lamps on `cloud`. For indoors use `wood` or `tiles`, `far:'none'`, and draw the walls.

- `foreground(t,weather,n)` draws a few pieces again in front of the people, for depth.
- `stand(x,y,z,()=>{...})` draws your own object standing in the world. Inside it `blob(points,fill,stroke,w)`, `shp`, `ln(points,col,w)`, `circ(x,y,r,fill)` and `quad(x0,y0,x1,y1,fill)` use metres from its foot, y up.
- `PROPS.name=(n,t,c,lit)=>{...}` adds your object to `near`. n is a fixed random number per copy, `c(colour)` applies the hour's tint, `lit` is true in the dark. `blend(a,b,k)` mixes two colours.

```js
function jelly(x,y,z,s,t,col){stand(x,y,z,()=>{const k=kick(t),w=s*(1-.2*k),h=s*(.8+.3*k);   // squeezes on each low hit
 for(let i=-2;i<3;i++)ln([...Array(6)].map((_,j)=>[i*w*.33+.07*s*j*Math.sin(t*2.4-j*.8+i),-j*s*.34]),C.w,s*.09);
 blob([[-w,0],[-w*.85,h*.75],[0,h*1.1],[w*.85,h*.75],[w,0],[0,h*.04]],col,C.k,.03)})}
```

## Sets and backgrounds

These are fixed places that look the same in every film. Prefer `world` unless the script names one of them.

Call after the camera. `mood` is `DAY` or `NIGHT`.

- `campus(mood,t,'SIGN')` columned hall; college, court, museum, office.
- `station(t,trainX,'NAME','sub')` platform and train. Animate trainX from 26 to -2.4 for an arrival, -3 to -30 for a departure.
- `shop(t,'SIGN')` shelves and awning; library, stall, store.
- `room(t,{wall,floorC,night})` window, desk, books, lamp. Stand people at z 0 to 2.
- `burst(colA,colB,angle,cx,cy,rays)` graphic rays. `ground(col)` plain floor. `sky(mood,t)`, `floor({f1,f2})` tiles.
- `confetti(t,n,[colours])`, `cloud(x,y,size,col)`, `bunting(mood,t)`, `ring([x,y],u,col)` shock ring, `text3('text',x,y,z,size,col)` lettering in the world, `star(x,y,r)` using the current fillStyle.

## Lettering and captions

`t0` is absolute film time. All of these animate out at `end`.

- `title(str,x,y,size,t0,t,{fill,edge,side,rot,arc,b,gap,end})` extruded lettering. `gap:0` for all letters together. `b:beat(t)/4` makes it wave. y is the baseline.
- `text(str,x,y,size,t0,t,{col,bg,style,max,al:'left',end,rot})`, wraps at `max`. style: `rise pop words type fade`.
- `bubble(str,x,y,[tipX,tipY],t0,t,{size,max,fill,col,end})`.
- `captions([{w:'word',s:1.2,e:1.5},...],t,{y,size,n,hi})` highlights each word as spoken.
- `counter(value,x,y,size,t0,t,{d,pre,suf,fill,loc})` (digit grouping defaults to `en-IN`; pass `loc:"en-US"` for 125,000), `fit(str,maxWidth,size)` returns a size that fits.

## Diagrams and charts

- `const r=board(x,y,w,h,{fill,tilt})` framed panel; returns the inner `{x,y,w,h}`.
- `bars([[label,value,colour?],...],r,t0,t,{unit,max,hi:index,col})`, axis from zero.
- `lineChart([values],r,t0,t,{labels,col,d,zero})`.
- `stroke([[x,y],...],progress,col,width,smooth)` line that draws itself. `arrow([x,y],[x,y],progress,{col,w,bend})`. `circleIt(x,y,rx,ry,progress,col)`.
- `checklist([strings],x,y,size,t0,t,{gap,col,tick})`.

## Images, logos, phones

- `puppet('logo',x,bottomY,height,t,{fixed,grow,sway,speed,pulse,glow})` brings the exact artwork to life. `fixed` is the share at the bottom that stays still. Use small `sway` (.02) for rigid logos. Needs a transparent PNG.
- `sticker('img',x,y,w,h,rot,scale)` card with ink border. `phone('screen',x,y,height,rot)`.
- `hop('img',[x,y],[x,y],u,{size,lift})` thrown along an arc.
- Any image name can instead be a function `(ctx,w,h)=>{...}` that draws the screen or card.

## Drawing your own

Flat shapes with a thick ink outline and one hard shadow match the house style.

- Screen pixels: `path([[x,y],...],close)` then `paint(fill,stroke,width)`; `blobS([[x,y],...],fill,stroke,width)` smooth closed shape. All canvas calls on `X` work; wrap changes in `X.save()` and `X.restore()`.
- World metres: `box(x0,y0,x1,y1,z0,z1,front,side,top)`, `rect(x0,y0,x1,y1,z,fill,stroke,w)`, `flat(x0,x1,y,z0,z1,fill)`, `side(x,y0,y1,z0,z1,fill)`, `poly3([[x,y,z],...],fill,stroke,w)`, `line3(points,col,w)`. There is no depth sorting: draw far things first.

```js
function rocket(x,y,s,t){X.save();X.translate(x,y+8*wob(t,2));X.scale(s,s);
 blobS([[-20,150],[0,150+50+20*wob(t,9)],[20,150]],C.y,C.k,7);
 path([[-50,60],[-95,150],[-40,130]]);paint(C.r,C.k,7);path([[50,60],[95,150],[40,130]]);paint(C.r,C.k,7);
 blobS([[0,-170],[58,-50],[55,90],[0,145],[-55,90],[-58,-50]],C.w,C.k,8);
 X.fillStyle=C.c;X.beginPath();X.arc(0,-40,26,0,7);X.fill();paint(null,C.k,7);X.restore()}
```
