#!/usr/bin/env node
// node storyboard.mjs <project dir> [--script words.txt]  -> storyboard.md: one row per shot, timed to the music or the words, plus looks not used before
import{spawnSync}from'node:child_process';import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';import{films}from'./history.mjs';
const[dirArg,...rest]=process.argv.slice(2),die=m=>{console.error('ERROR '+m);process.exit(1)},dir=path.resolve(dirArg||die('usage: storyboard.mjs <project dir> [--script words.txt]')),cfg=path.join(dir,'film.config.js');
if(!fs.existsSync(cfg))die('no film.config.js in '+dir+' (run studio.mjs new first)');const out=path.join(dir,'storyboard.md');
if(fs.existsSync(out)&&!rest.includes('--force'))die('storyboard.md already exists. Add --force to write it again (your plan in it is lost)');
const VIDEO=new Function(fs.readFileSync(cfg,'utf8')+';return VIDEO')(),si=rest.indexOf('--script'),sf=si<0?null:rest[si+1];if(si>=0&&!(sf&&fs.existsSync(sf)))die('script file not found: '+sf);if(!VIDEO.audio&&!sf)die('set audio in film.config.js, or pass --script words.txt');
const text=sf?fs.readFileSync(sf,'utf8'):'',lines=text.split(/\r?\n|(?<=[.!?।])\s+/).map(s=>s.trim()).filter(Boolean),words=s=>s.split(/\s+/).length;let A=null;
if(VIDEO.audio){const r=spawnSync(process.execPath,[path.join(path.dirname(fileURLToPath(import.meta.url)),'analyze-audio.mjs'),path.resolve(dir,VIDEO.audio),dir],{encoding:'utf8'});if(r.status)die(r.stderr);console.log(r.stdout);A=new Function(fs.readFileSync(path.join(dir,'audio.js'),'utf8')+';return AUDIO')()}
// 1 cut the time into shots
let shots=[];
if(A&&A.beats.length>7){const B=A.beats,bars=[];for(let i=0;i<B.length;i+=4){const b=B.slice(i,i+4);bars.push({t:b[0][0],n:i/4,b,e:b.reduce((s,x)=>s+x[3],0)/b.length})}
 // loudness is ranked inside this song, so a quiet song still has its own peaks
 const rank=[...bars].sort((a,b)=>a.e-b.e);rank.forEach((b,i)=>b.r=(i+.5)/rank.length);
 let i=0;while(i<bars.length){const a=bars[i],barS=(bars[i+1]?.t??A.dur)-a.t,max=Math.max(1,Math.min(a.r>.7?1:a.r>.35?2:3,Math.floor(6/barS)||1));let k=1;while(k<max&&bars[i+k]&&Math.abs(bars[i+k].e-a.e)<.22)k++;const p=bars[i-1],l=bars.slice(i,i+k);shots.push({t:a.t,bars:`${a.n+1}${k>1?'-'+(a.n+k):''}`,e:l.reduce((s,b)=>s+b.e,0)/k,ev:!p?'start':a.e-p.e>.2?'LIFT':p.e-a.e>.2?'drops back':bars[i+k]&&bars[i+k].e-a.e>.2?'before a lift':'',pat:l[0].b.map(x=>x[1]>.6&&x[2]>.6?'X':x[1]>.6?'K':x[2]>.6?'S':'.').join(' ')});i+=k}
 if(shots[0].t<1.2)shots[0].t=0;else shots.unshift({t:0,bars:'-',e:0,ev:'intro',pat:''});if(A.dur-shots[shots.length-1].t<1&&shots.length>1)shots.pop();
 const best=[...shots].sort((a,b)=>b.e-a.e)[0];best.ev=(best.ev?best.ev+', ':'')+'PEAK: biggest picture here';shots.forEach((s,i)=>s.end=shots[i+1]?.t??A.dur);
 // shortcut: words are spread over the voice-range phrases by length, not recognised; use real timings when the user gives them
 if(lines.length){const P=A.phrases.length?A.phrases:[[0,A.dur]],tot=P.reduce((s,p)=>s+p[1]-p[0],0),W=lines.reduce((s,l)=>s+words(l),0);let w=0;const at=x=>{for(const p of P){if(x<=p[1]-p[0])return p[0]+x;x-=p[1]-p[0]}return A.dur};for(const l of lines){const t=at(w/W*tot);(shots.findLast(s=>s.t<=t+.05)||shots[0]).say=((shots.findLast(s=>s.t<=t+.05)||shots[0]).say||'')+(shots.findLast(s=>s.t<=t+.05)?.say?' / ':'')+l;w+=words(l)}}}
else{if(!lines.length)die('no beat found in this audio, and no --script to plan from');const total=A?A.dur:0,raw=lines.flatMap(l=>{const d=Math.max(1.8,words(l)/2.6+.5),k=Math.ceil(d/6);return[...Array(k)].map((_,i)=>({say:i?'(same line, new picture)':l,d:d/k}))}),f=total?total/raw.reduce((s,r)=>s+r.d,0):1;let t=0;shots=raw.map(r=>{const s={t,end:t+r.d*f,say:r.say};t=s.end;return s})}
const dur=shots[shots.length-1].end;
// 2 three looks taken from this film's own content, skipping what the last films used
const key=text+(A?A.bpm+'|'+A.dur+'|'+A.bright:''),seed=[...key].reduce((a,c)=>(a*31+c.charCodeAt(0))%999983,7),old=films(),recent=old.slice(-6).flatMap(f=>f.used),R=n=>{const s=Math.sin(seed*.013+n*127.1)*43758.5453;return s-Math.floor(s)};
const hues=recent.map(u=>/^palette .*"hue":(\d+)/.exec(u)?.[1]).filter(Boolean).map(Number),far=h=>hues.every(o=>Math.abs(((h-o)%360+540)%360-180)>25),fresh=(l,k,n,i)=>{const f=l.filter(x=>!old.slice(-2).flatMap(o=>o.used).includes(k+' '+x));return(f.length?f:l)[(Math.floor(R(n)*9)+i)%(f.length||l.length)]};
const looks=[0,1,2].map(i=>{let h=Math.floor(R(i)*360);for(let k=0;k<12&&!far(h);k++)h=(h+31)%360;return`palette:{hue:${h},scheme:'${['triad','split','analog','duo','square'][Math.floor(R(i+10)*5)]}',sat:${(.5+R(i+20)*.45).toFixed(2)}${R(i+30)>.7?',dark:1':''}}, line:'${fresh(['ink','cut','sketch'],'line',40,i)}', title:'${fresh(['extrude','flat','outline','blocks'],'title',50,i)}'`});
const count={};recent.filter(u=>/^(far|near|set|hour|ground|move) /.test(u)).forEach(u=>count[u]=(count[u]||0)+1);
const md=`# Storyboard

${dur.toFixed(2)} s, ${shots.length} shots${A?`, ${A.bpm} BPM, ${A.bright<900?'dark and warm':A.bright<1700?'balanced':'bright and sharp'} sound`:''}. Set \`dur:${dur.toFixed(2)}\` in film.config.js.

## The idea

- About, in one sentence: ?
- The one picture people will remember: ?
- Place, hour and weather that belong to these words or this sound, and why: ?
- Who is in it, and what they want: ?
- An object drawn only for this film, and how it changes: ?

## Look

Generated from this film's content, away from recent films. Choose the one that fits the mood, or adjust it, and delete the others.

${looks.map((l,i)=>`${i+1}. \`${l}\``).join('\n')}

${old.length?`Recent films already used: ${Object.entries(count).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x[0]).join(', ')||'nothing recorded'}. Prefer something else.`:'No earlier films are recorded on this computer.'}

## Shots

${A?'Times are real beats of the audio. Pattern is the first bar: K low hit, S high hit, X both, . soft.':'Times are estimated from reading speed.'} Replace every ?. Merge or split rows if the idea needs it, but keep cuts on these times.${A&&lines.length?' Words are placed by length, not by listening: correct them if you know the real times.':''}

| # | from | to |${A?' bars | energy | music | pattern |':''} words | what we see (from the words) | place, hour, weather | pose or step | camera | in |
|---|---|---|${A?'---|---|---|---|':''}---|---|---|---|---|---|
${shots.map((s,i)=>`| ${i} | ${s.t.toFixed(2)} | ${s.end.toFixed(2)} |${A?` ${s.bars||''} | ${'#'.repeat(Math.round((s.e||0)*8))} | ${s.ev||''} | ${s.pat||''} |`:''} ${(s.say||'').replace(/\|/g,'/')} | ? | ? | ? | ? | ? |`).join('\n')}
`;fs.writeFileSync(out,md);console.log(`wrote ${out}: ${shots.length} shots, ${dur.toFixed(2)}s`);
