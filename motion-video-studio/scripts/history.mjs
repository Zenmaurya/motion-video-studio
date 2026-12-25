// What earlier films on this computer were made of, so the next one can differ. Local file only: ~/.motion-video-studio/history.json (MVS_HOME moves it).
import fs from'node:fs';import os from'node:os';import path from'node:path';
const F=path.join(process.env.MVS_HOME||path.join(os.homedir(),'.motion-video-studio'),'history.json');
export const films=()=>{try{return JSON.parse(fs.readFileSync(F,'utf8'))}catch{return[]}};
export const look=V=>['palette '+JSON.stringify(V.palette||'poster'),'line '+(V.line||'ink'),'title '+(V.title||'extrude')];
/** the closest earlier film from another folder, if more than half of the ingredients are the same */
export function recall(dir,used){let best=null;for(const f of films()){if(f.dir==dir)continue;const both=used.filter(x=>f.used.includes(x)),pct=Math.round(100*both.length/(new Set([...used,...f.used]).size||1));if(pct>50&&(!best||pct>best.pct))best={name:f.name,pct,both}}return best}
export function remember(dir,used){try{fs.mkdirSync(path.dirname(F),{recursive:true});fs.writeFileSync(F,JSON.stringify([...films().filter(f=>f.dir!=dir),{dir,name:path.basename(dir),used}].slice(-40),null,1))}catch(e){console.log('note: could not save film history: '+e.message)}}
