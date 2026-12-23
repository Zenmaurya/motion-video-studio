// SONG / DANCE: cuts land on bars, everyone moves on the beat, a new idea at each energy change.
const riya=person('riya',{fem:1,hs:'long',skin:'tan',hl:C.r,top:{c:C.r,hood:1,cuff:C.R},leg:{t:'wide',c:C.b},ear:C.y,lip:C.R,sc:.96}),
 dev=person('dev',{hs:'curly',skin:'brown',top:{c:C.b,sl:C.y,inn:C.w,trim:C.r,cuff:C.r,col:C.r},leg:{c:C.k},sh:C.r}),
 zed=person('zed',{hs:'quiff',skin:'dark',top:{c:C.r,inn:C.w,innPat:C.k,trim:C.k},leg:{t:'cargo',c:C.y},sh:C.b,sc:1.03}),
 ana=person('ana',{fem:1,hs:'bun',skin:'light',hl:C.b,top:{c:C.y,short:1},leg:{t:'wide',c:C.w,pat:'check',c2:C.k},sh:C.r,ear:C.r,lip:C.r,sc:.95}),
 extras=crowdOf(8);
const bar=n=>PHASE+n*240/BPM; // time of bar n: cut on these
const crew=mv=>[[riya,mv,[0,0,0]],[dev,mv,[-.8,0,.8]],[ana,mv,[.8,0,.8]],[zed,mv,[-1.5,0,1.7]]];
const crowd=mv=>extras.map((k,i)=>[k,mv,[(i%4-1.5)*1.05+(i>3?.5:0),0,3+(i>3?1.3:0)]]);
const SHOTS=[
 {t:[0,bar(1)],draw(t,u,p){shotOn(0,0,mix(6.4,5,sm(p)),{a:mix(-.3,0,sm(p)),eye:mix(2.6,.6,sm(p)),aim:2.1});campus(DAY,t,'CITY COLLEGE');act(riya,'idle',[0,0,-.6],t,{rate:.5});title('One song.',W/2,440,190,.3,t,{rot:-.05,end:1.7})}},
 {t:[bar(1),bar(2)],in:{type:'whip',d:.3},draw(t,u,p){burst(C.r,C.R,t*.5);shotOn(0,0,mix(2.7,2.4,p),{eye:.6,aim:1.05,roll:-.05});ground(C.k);act(riya,'step',[0,0,0],t,{lag:0,say:true});title('One beat.',W/2,400,190,bar(1)+.15,t,{fill:C.y,rot:.04})}},
 {t:[bar(2),bar(4)],in:{type:'blob',d:.45,color:C.b},draw(t,u,p){shotOn(0,2,mix(6.2,7.4,p),{a:mix(-.25,.25,sm(p)),eye:.5,aim:2.35});campus(DAY,t,'CITY COLLEGE');cast([...crowd('bhangra'),...crew('bhangra')],t);confetti(t,60)}},
 {t:[bar(4),bar(5)],in:{type:'push',d:.35,dir:'up'},draw(t,u,p){burst(C.b,C.B,-t*.5);shotOn(0,0,2.5,{eye:1.1,aim:1.15,a:mix(.12,-.12,p)});act(dev,'fold',[-.42,0,.05],t,{lag:0});act(ana,'fold',[.42,0,0],t,{lag:0});title('Two friends.',W/2,390,165,bar(4)+.1,t,{fill:C.y})}},
 {t:[bar(5),bar(6)],in:{type:'whip',d:.3,dir:'right'},draw(t,u,p){shotOn(mix(-.9,.9,p),0,2.7,{eye:.4,aim:1.15,roll:.05});station(t,mix(-3,-30,p**1.5),'CENTRAL');[dev,riya,zed,ana].forEach((k,i)=>act(k,'kick',[-1.65+i*1.1,0,.15*(i%2)],t,{lag:0}))}},
 {t:[bar(6),bar(8)],in:{type:'iris',d:.7,at:[W*.8,H*.2]},draw(t,u,p){shotOn(0,2,mix(6.4,7.6,p),{a:mix(.3,-.2,sm(p)),eye:.5,aim:2.4});campus(NIGHT,t,'CITY COLLEGE');cast([...crowd('pump'),...crew('pump')],t);confetti(t,90);title('Everyone!',W/2,390,215,bar(6)+.5,t,{fill:C.y,edge:C.w,b:beat(t)/4,rot:-.04})}}];
