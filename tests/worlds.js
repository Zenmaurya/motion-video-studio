// One short shot per distant layer; between them every hour, ground, weather, near prop and hairstyle is drawn.
const key=o=>Object.keys(o).filter(k=>k!='ridge'),at=(l,i)=>l[i%l.length],far=key(FAR),n=Math.max(HAIRS.length,key(WEATHER).length,far.length,key(GROUNDS).length,Math.ceil(key(PROPS).length/2)),d=VIDEO.dur/n;
const SHOTS=[...Array(n)].map((_,i)=>({t:[i*d,i==n-1?VIDEO.dur:(i+1)*d],draw(t){shotOn(0,0,3.6,{eye:1.1,aim:1.5});
 world(t,{hour:at(key(HOURS),i),far:at(far,i),ground:at(key(GROUNDS),i),weather:at(key(WEATHER),i),near:[at(key(PROPS),2*i),at(key(PROPS),2*i+1)],seed:i+1});
 act(person('k'+i,{hs:at(HAIRS,i),fem:i%2,big:1+i%3*.12,build:1+i%2*.2}),dance('s'+i,i/n),[0,0,0],t)}}));
