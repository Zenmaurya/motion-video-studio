(()=>{
// ---- world: any place, hour and weather, built from parts and a seed ----
const seedOf=s=>typeof s=='number'?s:[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7);
const rgb=h=>[16,8,0].map(b=>parseInt(h.slice(1),16)>>b&255),blend=(a,b,k)=>{const p=rgb(a),q=rgb(b);return'#'+p.map((v,i)=>Math.round(mix(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
/** hour: [sky top, sky bottom, light disc, tint laid over scenery, how strongly] */
const HOURS={dawn:()=>[blend(C.p,C.v,.25),blend(C.y,C.w,.55),C.w,C.p,.18],day:()=>[C.c,blend(C.c,C.w,.7),C.y,C.w,0],noon:()=>[C.y,blend(C.y,C.w,.45),C.w,C.y,.12],dusk:()=>[blend(C.v,C.B,.4),blend(C.r,C.y,.45),C.y,blend(C.r,C.B,.5),.38],night:()=>[blend(C.B,C.k,.55),blend(C.B,C.b,.35),C.w,C.B,.66],storm:()=>[blend(C.k,C.c,.18),blend(C.k,C.w,.42),'',blend(C.k,C.c,.3),.5]};
/** draw in metres on a card standing at x,y,z; inside it blob, circ, ln and shp use local metres */
function stand(x,y,z,fn){const q=pr([x,y,z]);if(q[3]<.35)return;const m=M,s=MS;M=p=>pr([x+p[0],y+p[1],z]);MS=q[2];fn();M=m;MS=s}
const tube=(p,f,w,o=.07)=>{if(LINE!='cut')ln(p,C.k,w+o);ln(p,f,w)};
const quad=(x0,y0,x1,y1,f,s=C.k,w=.03)=>shp([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],f,s,w);
/** things to put in a world. (n: fixed random number, t, c: colour after the hour's tint, lit: night) */
const PROPS={
 tree:(n,t,c)=>{const h=2.6+n*1.6,s=.06*wob(t,.22,n);quad(-.12,0,.12,h*.6,c(C.k));for(const[a,b,r]of[[-.6,.62,.75],[.6,.66,.7],[0,.9,.95]])circ(a+s*b*3,h*b,r,c(n>.5?C.c:C.b),C.k,.035);circ(-.25+s*3,h*.95,.4,c(blend(n>.5?C.c:C.b,C.w,.25)))},
 pine:(n,t,c)=>{const h=3+n*2.4;quad(-.1,0,.1,.7,c(C.k));for(let i=0;i<3;i++){const y=.5+i*h*.26,w=1.15-i*.3;shp([[-w,y],[w,y],[.05*wob(t,.2,n),y+h*.42]],c(i%2?blend(C.c,C.B,.35):blend(C.c,C.B,.5)),C.k,.035)}},
 palm:(n,t,c)=>{const h=3.4+n*1.6,b=(n-.5)*1.4;tube([[0,0],[b*.4,h*.5],[b,h]],c(C.Y),.2);for(let i=0;i<7;i++){const a=-.35+i*.63,s=.1*wob(t,.25,n+i*.1);blob([[b,h],[b+Math.cos(a)*.8,h+Math.sin(a)*.7+.35],[b+Math.cos(a)*1.7,h+Math.sin(a)*.8-.25+s],[b+Math.cos(a)*.9,h+Math.sin(a)*.6+.05]],c(C.c),C.k,.03)}},
 cactus:(n,t,c)=>{const h=1.6+n;for(const[p,w]of[[[[0,0],[0,h]],.42],[[[0,h*.45],[.55,h*.5],[.6,h*.85]],.26],[[[0,h*.3],[-.5,h*.36],[-.55,h*.7]],.26]])tube(p,c(blend(C.c,C.B,.2)),w)},
 flower:(n,t,c)=>{const h=.35+n*.4,s=.07*wob(t,.4,n);ln([[0,0],[s*.4,h*.6],[s,h]],c(blend(C.c,C.B,.4)),.04);for(let i=0;i<5;i++)circ(s+.1*Math.cos(i*1.257+n),h+.1*Math.sin(i*1.257+n),.08,c([C.r,C.p,C.y,C.w][n*4|0]),C.k,.012);circ(s,h,.06,c(C.y))},
 rock:(n,t,c)=>{const w=.5+n*.7;blob([[-w,0],[-w*.7,w*.6],[0,w*(.7+n*.3)],[w*.8,w*.45],[w,0]],c(blend(C.v,C.w,.35)),C.k,.035)},
 house:(n,t,c,lit)=>{const w=1.5+n*.8,h=2+n*1.4,f=c([C.y,C.w,C.p,C.r][n*4|0]);quad(-w,0,w,h,f);shp([[-w-.25,h],[w+.25,h],[w*.5,h+1.1],[-w*.5,h+1.1]],c(n>.4?C.r:C.b),C.k,.035);quad(-.32,0,.32,1.3,c(C.B));for(const s of[-1,1])quad(s*w*.62-.3,h*.52,s*w*.62+.3,h*.8,lit?C.y:c(C.c))},
 tower:(n,t,c,lit)=>{const w=.9+n*.6,h=5+n*5;quad(-w,0,w,h,c([C.b,C.r,C.w,C.v][n*4|0]));for(let i=0;i<h/1.1-1;i++)for(let j=0;j<3;j++){const o=hash(i*7+j*3+n*99);quad(-w*.72+j*w*.52,.7+i*1.05,-w*.72+j*w*.52+w*.34,1.25+i*1.05,lit?(o>.4?C.y:c(C.B)):c(o>.5?C.w:C.c),null)}},
 dome:(n,t,c,lit)=>{const w=1+n*.7,h=2+n*1.2;quad(-w,0,w,h,c(C.w));blob([[-w*1.02,h],[-w*1.15,h+w*.7],[-w*.4,h+w*1.4],[0,h+w*1.9],[w*.4,h+w*1.4],[w*1.15,h+w*.7],[w*1.02,h]],c(n>.5?C.r:C.c),C.k,.035);shp([[-w*.4,0],[-w*.4,h*.5],[0,h*.8],[w*.4,h*.5],[w*.4,0]],lit?C.y:c(C.B),C.k,.03)},
 lamp:(n,t,c,lit)=>{ln([[0,0],[0,3.1],[.55,3.35]],C.k,.09,false);circ(.6,3.2,.2,lit?C.y:c(C.w),C.k,.03);if(lit){X.globalAlpha=.16+.03*wob(t,1.5,n);shp([[.45,3.15],[.75,3.15],[1.7,0],[-.5,0]],C.y);X.globalAlpha=1}},
 stall:(n,t,c)=>{const w=1.4;for(const s of[-1,1])quad(s*w-.05,0,s*w+.05,2.5,c(C.k));quad(-w,0,w,1,c([C.r,C.b,C.v][n*3|0]));for(let i=0;i<7;i++)shp([[-w-.2+i*.457,2.9],[-w-.2+(i+1)*.457,2.9],[-w-.35+(i+1)*.5,2.25+.05*wob(t,.4,i*.2)],[-w-.35+i*.5,2.25+.05*wob(t,.4,i*.2)]],c(i%2?C.w:C.y),C.k,.025);for(let i=0;i<6;i++)circ(-1.1+i*.44,1.12,.17,c([C.y,C.r,C.c][(i+(n*9|0))%3]),C.k,.02)},
 tent:(n,t,c,lit)=>{const w=1.3+n*.6;shp([[-w,0],[w,0],[0,w*1.3]],c(n>.5?C.r:C.y),C.k,.035);shp([[-w*.3,0],[w*.3,0],[0,w*1.05]],lit?C.y:c(C.B),C.k,.03)},
 boat:(n,t,c)=>{const s=.06*wob(t,.3,n);blob([[-1.3,.35+s],[-1,-.05+s],[1,-.05+s],[1.4,.45+s]],c(C.r),C.k,.035);ln([[0,.3+s],[0,2.6+s]],C.k,.07);shp([[.08,.6+s],[.08,2.5+s],[1.1,.7+s]],c(C.w),C.k,.03)},
 coral:(n,t,c)=>{const f=c([C.r,C.p,C.y,C.v][n*4|0]);for(let i=0;i<5;i++){const a=.5+i*.53,h=.8+n*.9+.4*hash(i+n*50),p=[[0,0],[Math.cos(a)*h*.4,h*.5],[Math.cos(a)*h*.8+.06*wob(t,.3,i*.2),Math.sin(a)*h+.2]];tube(p,f,.18)}},
 crystal:(n,t,c)=>{for(let i=-1;i<2;i++){const h=(1.2+n*2)*(i?.6:1),x=i*.42;shp([[x-.24,0],[x-.28+i*.2,h*.75],[x+i*.3,h],[x+.28+i*.2,h*.72],[x+.24,0]],c([C.c,C.v,C.p][i+1]),C.k,.03);ln([[x,0],[x+i*.3,h]],c(C.w),.025)}},
 sign:(n,t,c)=>{quad(-.07,0,.07,1.7,c(C.k));shp([[-.8,1.2],[.6,1.2],[.95,1.55],[.6,1.9],[-.8,1.9]],c(C.y),C.k,.035)},
 windmill:(n,t,c)=>{shp([[-.8,0],[.8,0],[.45,3.6],[-.45,3.6]],c(C.w),C.k,.035);for(let i=0;i<4;i++){const a=t*.8+n*6+i*1.571,p=(r,o)=>[Math.cos(a+o)*r,3.5+Math.sin(a+o)*r];shp([p(.2,0),p(2,.02),p(2,.25),p(.4,.5)],c(C.r),C.k,.03)}circ(0,3.5,.16,C.k)}};
/** distant layers, drawn at depth z */
const FAR={
 ridge:(z,n,c,amp,step,f,s)=>{const P=[];for(let x=-46;x<=46;x+=step)P.push([x,f(x,n)*amp,z]);poly3([[-46,-3,z],...P,[46,-3,z]],c,s,3)},
 hills:(n,c,t)=>{for(let i=0;i<3;i++)FAR.ridge(44-i*9,n+i*3,c([blend(C.c,C.v,.4),C.c,blend(C.c,C.y,.3)][i]),7-i*2,1.5,(x,n)=>1+.45*Math.sin(x*.12+n*5)+.25*Math.sin(x*.27+n*11),C.k)},
 mountains:(n,c,t)=>{for(let i=0;i<9;i++){const x=-36+i*9+hash(n*9+i)*5,h=9+hash(n*7+i)*11,w=h*.75,z=46-(i%2)*6;poly3([[x-w,-1,z],[x,h,z],[x+w,-1,z]],c(i%2?C.v:blend(C.v,C.b,.5)),C.k,3);poly3([[x,h,z],[x+w,-1,z],[x+w*.25,-1,z],[x+w*.1,h*.5,z]],c(shade(C.v,.72)));poly3([[x-w*.26,h*.74,z],[x,h,z],[x+w*.26,h*.74,z],[x+w*.1,h*.66,z],[x,h*.76,z],[x-w*.12,h*.64,z]],c(C.w),C.k,2)}},
 city:(n,c,t,lit)=>{for(let r=0;r<2;r++)for(let i=0;i<22;i++){const x=-40+i*3.8+r*1.7,h=5+hash(i*3+r*50+n*77)*(r?8:15),z=44-r*9;rect(x,-1,x+3.4,h,z,c(r?C.b:C.v),C.k,2);for(let j=0;j<h/1.8-1;j++)for(let k=0;k<2;k++)if(hash(i*31+j*7+k+r*9+n*5)>.45)rect(x+.6+k*1.4,j*1.8+1,x+1.3+k*1.4,j*1.8+2,z,lit?C.y:c(C.w))}},
 oldtown:(n,c,t,lit)=>{for(let i=0;i<15;i++)stand(-32+i*4.6,0,34-(i%3)*4,()=>{const s=MS;MS*=1.7;const m=M;M=p=>m([p[0]*1.7,p[1]*1.7]);PROPS[i%4==1?'tower':'dome'](hash(i+n*40),t,c,lit);M=m;MS=s})},
 dunes:(n,c,t)=>{for(let i=0;i<3;i++)FAR.ridge(42-i*10,n+i*2,c([C.Y,C.y,blend(C.y,C.w,.35)][i]),4.4-i*1.2,1.5,(x,n)=>1+.6*Math.abs(Math.sin(x*.07+n*4+i))+.15*Math.sin(x*.2+n),C.k)},
 sea:(n,c,t)=>{poly3([[-70,0,60],[70,0,60],[70,0,9],[-70,0,9]],c(C.b),C.k,3);for(let i=0;i<34;i++){const z=10+i*1.4,x=((hash(i+n*9)*60+t*.6*(i%2?1:-1))%44+44)%44-22;line3([[x,.02,z],[x+1+hash(i)*2.4,.02,z]],c(blend(C.b,C.w,.55)),4)}},
 forest:(n,c,t)=>{for(let r=0;r<3;r++)for(let i=0;i<19;i++){const x=-32+i*3.6+r*1.3,h=7+hash(i+r*20+n*30)*5,z=36-r*7;poly3([[x-2.1,-.5,z],[x+.15*wob(t,.15,i*.1),h,z],[x+2.1,-.5,z]],c([blend(C.c,C.B,.75),blend(C.c,C.B,.55),blend(C.c,C.B,.35)][r]),C.k,2)}},
 planets:(n,c,t)=>{for(let i=0;i<4;i++){const p=pr([-14+i*9+hash(n*5+i)*5,7+hash(n*3+i*2)*12,40]),r=p[2]*(1.2+hash(n+i*7)*2.6);X.fillStyle=c([C.r,C.y,C.c,C.p][i]);X.beginPath();X.arc(p[0],p[1],r,0,7);paint(X.fillStyle,C.k,5);if(i%2){X.beginPath();X.ellipse(p[0],p[1],r*1.8,r*.4,-.3,0,7);paint(null,c(C.w),7)}}}};
const GROUNDS={
 grass:(c,n,t)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(blend(C.c,C.y,.35)),C.k,3);for(let i=0;i<60;i++){const x=(hash(i+n*9)-.5)*16,z=-1+hash(i*3+n)*13;line3([[x,0,z],[x+.05+.04*wob(t,.5,i*.1),.2,z]],c(blend(C.c,C.B,.4)),4)}},
 sand:(c,n)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(blend(C.y,C.w,.35)),C.k,3);for(let i=0;i<26;i++){const x=(hash(i+n*9)-.5)*18,z=-1+hash(i*3+n)*13;line3([[x,.01,z],[x+.5,.01,z+.05],[x+1,.01,z]],c(C.Y),3)}},
 snow:(c,n)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(C.w),C.k,3);for(let i=0;i<20;i++){const x=(hash(i+n*9)-.5)*18,z=hash(i*3+n)*12;line3([[x,.01,z],[x+.8,.01,z]],c(blend(C.c,C.w,.5)),5)}},
 road:(c,n)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(blend(C.v,C.w,.5)));poly3([[-2.6,.01,-6],[2.6,.01,-6],[2.6,.01,60],[-2.6,.01,60]],c(blend(C.k,C.v,.25)),C.k,5);for(let i=-2;i<14;i++)flat(-.09,.09,.02,i*2,i*2+1,c(C.y))},
 tiles:(c)=>floor({f1:c(C.w),f2:c(C.b)}),
 wood:(c)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(C.Y));for(let i=-14;i<15;i++)line3([[i*.8,0,-1.5],[i*.8,0,30]],c(shade(C.Y,.6)),4)},
 water:(c,n,t)=>{poly3([[-60,0,-6],[60,0,-6],[60,0,60],[-60,0,60]],c(C.b),C.k,3);for(let i=0;i<40;i++){const z=-1+i*.5,x=(hash(i+n*9)-.5)*20+Math.sin(t*.8+i)*.4;line3([[x,.01,z],[x+.4+hash(i)*1.2,.01,z]],c(blend(C.b,C.w,.6)),4)}},
 cloud:(c,n,t)=>{for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=-14+i*2.6+r,z=9-r*4;stand(x,-.75,z,()=>circ(.08*wob(t,.2,i*.1),0,1.35+.4*hash(i+r*9+n),c(r==2?C.w:blend(C.w,C.p,.4-.18*r)),null))}}};
/** weather in screen space; n pieces */
const WEATHER={
 rain:(t,i,c)=>{const x=hash(i)*W*1.3-W*.1,y=((hash(i+99)+t*(1.5+hash(i+5)*.6))%1.1)*H;X.beginPath();X.moveTo(x,y);X.lineTo(x-14*U,y+70*U);paint(null,blend(C.c,C.w,.6),4)},
 snow:(t,i)=>{const y=((hash(i+99)+t*(.07+hash(i+5)*.07))%1.05)*H,x=hash(i)*W+Math.sin(t+i)*40*U;X.beginPath();X.arc(x,y,(4+hash(i+7)*9)*U,0,7);X.fillStyle=C.w;X.fill()},
 leaves:(t,i)=>fall(t,i,[C.y,C.r,C.Y],(s)=>{X.beginPath();X.ellipse(0,0,s,s*.45,0,0,7)}),petals:(t,i)=>fall(t,i,[C.p,C.w],(s)=>{X.beginPath();X.ellipse(0,0,s*.8,s*.5,0,0,7)}),
 fireflies:(t,i)=>{const x=(hash(i)+.05*Math.sin(t*.4+i))*W,y=(.25+hash(i+9)*.7+.04*Math.sin(t*.6+i*2))*H,a=Math.max(0,Math.sin(t*1.7+i*2.3));X.globalAlpha=a*.3;X.fillStyle=C.y;X.beginPath();X.arc(x,y,24*U,0,7);X.fill();X.globalAlpha=a;X.beginPath();X.arc(x,y,7*U,0,7);X.fill();X.globalAlpha=1},
 bubbles:(t,i)=>{const y=(1.05-(hash(i+99)+t*(.08+hash(i+5)*.1))%1.1)*H,x=hash(i)*W+Math.sin(t*1.5+i)*24*U;X.beginPath();X.arc(x,y,(8+hash(i+7)*22)*U,0,7);paint(null,C.w,4)},
 lanterns:(t,i)=>{if(i>22)return;const y=(1.1-(hash(i+99)+t*.035)%1.25)*H,x=hash(i)*W+Math.sin(t*.5+i)*30*U,s=(16+hash(i+7)*34)*U;X.beginPath();X.roundRect(x-s*.7,y-s,s*1.4,s*2,s*.4);paint(i%3?C.y:C.r,C.k,4)},
 birds:(t,i)=>{if(i>11)return;const x=((hash(i)+t*(.03+.02*hash(i+3)))%1.2-.1)*W,y=(.12+hash(i+9)*.28)*H,s=(14+hash(i+7)*16)*U,f=Math.sin(t*9+i)*s*.6;X.beginPath();X.moveTo(x-s,y-f);X.quadraticCurveTo(x-s*.4,y-s*.3,x,y);X.quadraticCurveTo(x+s*.4,y-s*.3,x+s,y-f);paint(null,C.k,6)},
 fish:(t,i)=>{if(i>13)return;const d=i%2?1:-1,x=((hash(i)+d*t*(.03+.03*hash(i+3)))%1.2+1.2)%1.2*W-.1*W,y=(.15+hash(i+9)*.55)*H,s=(20+hash(i+7)*36)*U;X.save();X.translate(x,y);X.scale(d*s,s);path(cr([[1,0],[.3,.5],[-.6,.12],[-1.2,.5],[-1,0],[-1.2,-.5],[-.6,-.12],[.3,-.5]],6));X.restore();paint([C.r,C.y,C.p][i%3],C.k,5)}};
function fall(t,i,cs,f){const y=((hash(i+99)+t*(.1+hash(i+5)*.12))%1.1)*H*1.05-40*U,x=hash(i)*W+Math.sin(t*1.3+i)*60*U,s=(12+hash(i+7)*16)*U;X.save();X.translate(x,y);X.rotate(t*2*(hash(i+3)-.5)*3+i);f(s);X.fillStyle=cs[i%cs.length];X.fill();X.restore()}
const pick=(o,k,what)=>{if(!k||k=='none')return()=>{};if(!(k in o)||k=='ridge')throw Error('no '+what+' "'+k+'". Have: none, '+Object.keys(o).filter(x=>x!='ridge').join(', '));return o[k]};
/** A place. Call after the camera, then put people on top.
 {hour, far, near:'tree' or ['house','lamp'], count, ground, weather, amount, seed, gap: clear metres in the middle, sun:[0..1,0..1]} */
function world(t,{hour='day',far='hills',near=[],count=12,ground:g='grass',weather='none',amount=60,seed=1,gap=1.8,sun}={}){used('hour '+hour,'far '+far,'ground '+g,'weather '+weather,...[].concat(near).map(k=>'near '+k));
 const n=hash(seedOf(seed)),h=pick(HOURS,hour,'hour')(),lit=hour=='night'||hour=='dusk'||hour=='storm',c=x=>h[4]&&x!=C.k?blend(x,h[3],h[4]):x,hz=cl(pr([cam.p[0]+cam.f[0]*900,0,cam.p[2]+cam.f[2]*900])[1],-H,2*H);
 for(let i=0;i<7;i++){X.fillStyle=blend(h[0],h[1],i/6);X.fillRect(0,i?hz*(i/7):0,W,H*2)}
 if(h[2]){const a=(sun||[.2+n*.6,.16+.14*hash(n*99)]),r=(hour=='night'?90:150)*U,x=a[0]*W-cam.f[0]*300*U,y=a[1]*H;X.globalAlpha=.25;X.fillStyle=h[2];X.beginPath();X.arc(x,y,r*1.5,0,7);X.fill();X.globalAlpha=1;X.beginPath();X.arc(x,y,r,0,7);X.fill()}
 if(hour=='night')for(let i=0;i<60;i++){X.globalAlpha=.4+.6*Math.abs(Math.sin(t*1.3+i));X.fillStyle=C.w;star(hash(i+n*9)*W,hash(i*3+n)*Math.max(0,hz)*.9,(4+hash(i+9)*8)*U)}X.globalAlpha=1;
 if(hour!='night'&&far!='planets')for(let i=0;i<4;i++)cloud(((hash(i+n*20)*1.4+t*.006*(1+i%2))%1.4-.2)*W,(.06+hash(i*5+n)*.26)*H,(70+hash(i+3)*90)*U,blend(C.w,h[1],hour=='storm'?.75:.25));
 pick(FAR,far,'far layer')(n,c,t,lit);pick(GROUNDS,g,'ground')(c,n*7,t);
 const L=[].concat(near).map(k=>[k,pick(PROPS,k,'near prop')]),q=[];if(L.length)for(let i=0;i<count;i++){const u=hash(i*3+n*50),z=2.2+hash(i*7+n*31)*12,s=i%2?1:-1;q.push([s*(gap+u*(2+z*.55)),z,L[i%L.length],hash(i*11+n*13)])}
 q.sort((a,b)=>b[1]-a[1]).forEach(([x,z,[,f],r])=>stand(x,0,z,()=>f(r,t,c,lit)));
 if(weather!='none'){const w=pick(WEATHER,weather,'weather');for(let i=0;i<amount;i++)w(t,i,c)}}
/** weather drawn again over the people, for depth */
const foreground=(t,weather,amount=12)=>{const w=pick(WEATHER,weather,'weather');for(let i=0;i<amount;i++)w(t+7,i+300)};
// ---- choreography written from a seed, so no two songs share steps ----
const ARMS=[{lx:.20,ly:-.50,rx:-.20,ry:-.50},{lx:.32,ly:.42,rx:-.32,ry:.42,lpx:1,rpx:-1,lpy:0,rpy:0,lz:-1,rz:-1},{lx:.52,ly:-.02,rx:-.52,ry:-.02,lpy:-1,rpy:-1},{lx:.50,ly:.20,rx:-.10,ry:-.22,lpx:.2,lpy:-1,rpx:-1,lh:'point',rh:'fist'},{lx:.08,ly:-.14,rx:-.08,ry:-.14,lpx:1,rpx:-1,lh:'fist',rh:'fist'},{lx:.07,ly:.46,rx:-.07,ry:.46,lpx:1,rpx:-1,lpy:0,rpy:0,lz:-1,rz:-1},{lx:.44,ly:-.18,rx:-.02,ry:.42,rpx:-1,rpy:0,lpy:-1},{lx:.22,ly:-.20,rx:-.22,ry:-.20,lpx:1,rpx:-1,lpy:-.2,rpy:-.2,lh:'fist',rh:'fist'},{lx:-.10,ly:-.16,rx:-.46,ry:.10,lpx:1,rpy:-1,lh:'fist'},{lx:.36,ly:.10,rx:-.36,ry:-.34,lpx:.6,lpy:-1,lh:'peace'}],
 LEGS=[{},{lfx:.32,hx:.08,lean:.08},{lfx:.2,lfy:.3,lfa:.3,hx:-.04},{lfx:.44,lfy:.22,lfa:.5,hx:-.07,lean:-.14},{hy:-.07,lfx:.24,rfx:-.24},{rfx:.10,lfx:-.08,hx:.03},{lfx:.10,rfx:-.30,hx:-.08,lean:-.1,tilt:.12}];
/** 8 counts: a four-count phrase, then its mirror. energy 0..1 picks bigger shapes and jumps */
function dance(seed,energy=.7){used('dance '+seed);const s=seedOf(seed),r=i=>hash(s+i*17.3),k=[];let a=-1;for(let i=0;i<4;i++){let b=Math.floor(r(i)*ARMS.length);if(energy>.75&&i%2==0&&r(i+20)>.4)b=1;if(b==a)b=(b+3)%ARMS.length;a=b;const l=LEGS[energy<.3?[0,1,5][r(i+40)*3|0]:Math.floor(r(i+40)*LEGS.length)],g=mix(.6,1.1,energy),p=P({...ARMS[b],...l,hr:(r(i+60)-.5)*.4*g,ht:(r(i+80)-.5)*.8,tilt:(l.tilt||0)+(i%2?-.07:.07)*g});if(energy>.8&&i==0)p.j=.17;k.push(p)}return[...k,...k.map(mir)]}
Object.assign(window,{world,foreground,stand,quad,dance,blend,seedOf,PROPS,FAR,GROUNDS,WEATHER,HOURS})})();
