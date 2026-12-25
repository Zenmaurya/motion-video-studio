// render mode (?a=..&b=.. or ?f=1,2,3) posts frames to studio.mjs; otherwise a live preview with a recorder
(async()=>{const q=new URLSearchParams(location.search),job=q.has('a')||q.has('f'),$=i=>document.getElementById(i),c=$('c');c.width=W;c.height=H;X=c.getContext('2d');
const post=(p,b)=>fetch(p,{method:'POST',body:b});
try{await boot();
 if(job){const w=q.get('w')||0,F=q.has('f')?q.get('f').split(',').map(Number):[...Array(q.get('b')-q.get('a'))].map((_,i)=>+q.get('a')+i);
  for(const f of F){frame(f);if(q.has('label')){const b=beat((f+.5)/FPS),z=Math.min(W,H)/15;X.font='700 '+z+'px system-ui';X.textAlign='left';X.fillStyle='#000';X.fillRect(0,0,W*.62,z*1.4);X.fillStyle='#fff';X.fillText((f/FPS).toFixed(2)+'s  '+(b<0?'':Math.floor(b/4)+'.'+(Math.floor(b)%4+1)),z*.3,z*1.05)}const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));await post('/put?f='+f,b)}await post('/done?w='+w,JSON.stringify({warn:[...WARN],used:[...USED],shots:SHOTS.map(s=>[s.t[0],s.t[1],s.in&&s.in.type!='cut'?s.in.d||.45:0])}));return}
 const D=DUR();$('ui').hidden=false;$('seek').max=D;let t=0,on=false,last=0,A=null;if(VIDEO.audio){A=new Audio(VIDEO.audio);A.preload='auto'}
 const show=()=>{frame(Math.min(Math.round(t*FPS),Math.ceil(D*FPS)-1));$('seek').value=t;$('clock').textContent=t.toFixed(2)+' / '+D.toFixed(1)+'s';$('log').textContent=[...WARN].join('\n')};
 const loop=n=>{if(!on)return;t=A&&!A.paused?A.currentTime:t+(n-last)/1000;last=n;if(t>=D){stop();t=0}show();requestAnimationFrame(loop)};let onStop=null;const stop=()=>{on=false;A&&A.pause();$('play').textContent='Play';onStop&&onStop();onStop=null},go=()=>{on=true;last=performance.now();$('play').textContent='Pause';if(A){A.currentTime=t;A.play()}requestAnimationFrame(loop)};
 $('play').onclick=()=>on?stop():go();$('seek').oninput=e=>{t=+e.target.value;if(A)A.currentTime=t;show()};
 $('rec').onclick=()=>{stop();t=0;const s=c.captureStream(FPS);if(A){const x=new AudioContext,n=x.createMediaElementSource(A),d=x.createMediaStreamDestination();n.connect(d);n.connect(x.destination);s.addTrack(d.stream.getAudioTracks()[0])}
  const type=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4','video/webm'].find(m=>MediaRecorder.isTypeSupported(m)),r=new MediaRecorder(s,{mimeType:type,videoBitsPerSecond:14e6}),P=[];r.ondataavailable=e=>P.push(e.data);r.onstop=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(P,{type}));a.download='video.'+(type.includes('mp4')?'mp4':'webm');a.click()};r.start();$('rec').disabled=true;onStop=()=>r.stop();go()};
 t=+(q.get('t')||0);show();window.READY=1}
catch(e){$('log').textContent=e.stack||e;if(job)post('/err',String(e.stack||e))}})();
