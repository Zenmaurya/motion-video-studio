// ---- core: palette, easing, 3-D camera, ink primitives, lettering, props ----
/* Every frame is a pure function of t. No Math.random, no Date, no state kept between frames: workers render frames out of order. */
const PALETTES={
 poster:{y:'#FFB400',Y:'#F29A00',b:'#2B2FF5',B:'#1A1899',r:'#EE2B1C',R:'#B5140F',k:'#120B14',w:'#FFF8EA',p:'#FF8FB8',c:'#34C6F4',v:'#7A1FFF'},
 night:{y:'#FFD166',Y:'#F4A63A',b:'#4C3BFF',B:'#17104F',r:'#FF3D81',R:'#A3124E',k:'#0A0718',w:'#F3EEFF',p:'#FF9FD6',c:'#3BE8E0',v:'#9B4DFF'},
 paper:{y:'#F2C14E',Y:'#DB9F2C',b:'#2F6690',B:'#16425B',r:'#D1495B',R:'#96283A',k:'#1F2430',w:'#FBF5E6',p:'#F4B6A6',c:'#81C3D7',v:'#6D597A'},
 fresh:{y:'#FFD23F',Y:'#F5B000',b:'#1F7AEC',B:'#0B3C7D',r:'#FF5A4F',R:'#C22F28',k:'#0E1B2C',w:'#FFFFFF',p:'#FFB3C7',c:'#2EC4B6',v:'#7B5CFA'}};
/** a palette nobody has used: {hue:0..360, scheme:'triad'|'split'|'analog'|'duo'|'square', sat:0..1, dark:1} */
function palettes({hue=20,scheme='split',sat=.8,dark}){const o={triad:[0,120,240],split:[0,150,210],analog:[0,35,-35],duo:[0,180,190],square:[0,90,180]}[scheme];if(!o)throw Error('scheme must be triad, split, analog, duo or square');
 const x=(h,s,l)=>{const a=s*Math.min(l,1-l),k=n=>{const q=(n+((h%360)+360)%360/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(q-3,9-q,1)))).toString(16).padStart(2,'0')};return'#'+k(0)+k(8)+k(4)},[a,b,c]=o.map(d=>hue+d),d=dark?.07:0;
 return{y:x(a,sat,.62-d),Y:x(a,sat,.48-d),b:x(b,sat*.85,.43-d),B:x(b,sat*.8,.21-d*.8),r:x(c,sat*.95,.54-d),R:x(c,sat*.9,.36-d),k:x(b,.35,.08),w:x(a,.5,.95),p:x(c,sat*.8,.79-d),c:x(b+30,sat*.65,.62-d),v:x(b-40,sat*.6,.42-d)}}
const C={...(typeof VIDEO.palette=='object'&&'hue'in VIDEO.palette?palettes(VIDEO.palette):typeof VIDEO.palette=='object'?{...PALETTES.poster,...VIDEO.palette}:PALETTES[VIDEO.palette||'poster'])};
const W=VIDEO.w||1080,H=VIDEO.h||1920,FPS=VIDEO.fps||30,INK=VIDEO.ink??1,U=Math.min(W,H)/1080; // U: px unit, 1 on a 1080-wide reel
const USED=new Set,used=(...a)=>a.forEach(x=>USED.add(x));const WARN=new Set,warn=m=>{if(WARN.size<40)WARN.add(m)};Math.random=()=>{warn('Math.random() was called: frames will flicker. Use hash(n).');return .5};
let X; // ctx
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2},ph=(t,a,b)=>cl((t-a)/(b-a));
const spring=(x,z=.45,w=14)=>x<=0?0:1-Math.exp(-z*w*x)*Math.cos(w*Math.sqrt(1-z*z)*x), // x in seconds, overshoots then settles
 anticipate=x=>{x=cl(x);return x*x*(2.7*x-1.7)},inOut=x=>{x=cl(x);return x<.5?4*x**3:1-(-2*x+2)**3/2},wob=(t,f=1,p=0)=>Math.sin((t*f+p)*Math.PI*2),stagger=(t,i,gap,d)=>cl((t-i*gap)/d);
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
let cam={}; const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nor=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
function look(p,t,F=1500,roll=0){F*=U;const f=nor(sub(t,p));let r=nor(cross([0,1,0],f));let u=cross(f,r);const c=Math.cos(roll),s=Math.sin(roll);cam={p,f,F,r:r.map((x,i)=>x*c+u[i]*s),u:u.map((x,i)=>x*c-r[i]*s)}}
const toC=q=>{const d=sub(q,cam.p);return[dot(d,cam.r),dot(d,cam.u),dot(d,cam.f)]};
const pr=q=>{const c=toC(q),s=cam.F/Math.max(.05,c[2]);return[W/2+c[0]*s,H/2-c[1]*s,s,c[2]]};
/** line: ink = outlined, cut = layered paper without outlines, sketch = hand-drawn line that boils */
const LINE=VIDEO.line||'ink';if(!['ink','cut','sketch'].includes(LINE))throw Error('VIDEO.line must be ink, cut or sketch');let NOW=0;
const wobble=p=>{const k=Math.floor(NOW*8)%5*2.1,a=3.2*U;return[p[0]+a*Math.sin(p[1]*.031/U+k)+a*.4*Math.sin(p[0]*.09/U+k*3),p[1]+a*Math.sin(p[0]*.027/U+k*1.7)]};
function path(pts,close=true){if(LINE=='sketch')pts=pts.map(wobble);X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));close&&X.closePath()}
function paint(fill,stroke,w=3){if(LINE=='cut'&&fill&&stroke){X.save();X.shadowColor='rgba(10,5,20,.34)';X.shadowBlur=9*U;X.shadowOffsetX=5*U;X.shadowOffsetY=7*U;X.fillStyle=fill;X.fill();X.restore();return}if(LINE=='sketch')w*=.62;if(fill){X.fillStyle=fill;X.fill()}if(stroke){X.strokeStyle=stroke;X.lineWidth=Math.max(.5,w*INK*U);X.lineJoin=X.lineCap='round';X.stroke()}}
const NEAR=.12;
function clipN(P){const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=a[2]>NEAR,ib=b[2]>NEAR;if(ia)o.push(a);if(ia!==ib){const t=(NEAR-a[2])/(b[2]-a[2]);o.push(a.map((x,k)=>x+(b[k]-x)*t))}}return o}
function poly3(P,fill,stroke,w){const c=clipN(P.map(toC));if(c.length<3)return false;path(c.map(q=>[W/2+q[0]*cam.F/q[2],H/2-q[1]*cam.F/q[2]]));paint(fill,stroke,w);return true}
function line3(P,stroke,w=3){const o=P.map(toC);if(o.some(q=>q[2]<NEAR))return;path(o.map(q=>[W/2+q[0]*cam.F/q[2],H/2-q[1]*cam.F/q[2]]),false);paint(null,stroke,w)}
const rect=(x0,y0,x1,y1,z,f,s,w)=>poly3([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],f,s,w);
const side=(x,y0,y1,z0,z1,f,s,w)=>poly3([[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0]],f,s,w);
const flat=(x0,x1,y,z0,z1,f,s,w)=>poly3([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],f,s,w);
function box(x0,y0,x1,y1,z0,z1,cf,cs,ct,s=C.k,w=3){if(cam.p[0]<x0)side(x0,y0,y1,z0,z1,cs,s,w);if(cam.p[0]>x1)side(x1,y0,y1,z0,z1,cs,s,w);if(cam.p[1]>y1)flat(x0,x1,y1,z0,z1,ct||cf,s,w);if(cam.p[1]<y0)flat(x0,x1,y0,z0,z1,cs,s,w);rect(x0,y0,x1,y1,z0,cf,s,w)}
function cr(p,n=8,closed=true){const o=[],k=p.length;for(let i=0;i<(closed?k:k-1);i++){const g=j=>closed?p[(j+k)%k]:p[cl(j,0,k-1)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let j=0;j<n;j++){const f=j/n;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*f+(2*a[q]-5*b[q]+4*c[q]-d[q])*f*f+(-a[q]+3*b[q]-3*c[q]+d[q])*f**3)))}}if(!closed)o.push(p[k-1].slice(0,2));return o}
// local 2-D space -> screen; M set by whoever draws
let M=p=>p,MS=1;
const shp=(p,f,s,w=.006)=>{path(p.map(M));paint(f,s,w*MS)}, blob=(p,f,s,w,n)=>shp(cr(p,n),f,s,w), ln=(p,s=C.k,w=.006,smooth=true)=>{path((smooth&&p.length>2?cr(p,8,false):p).map(M),false);paint(null,s,w*MS)};
const circ=(x,y,r,f,s,w,ry=r)=>shp([...Array(26)].map((_,i)=>[x+r*Math.cos(i*.24166),y+ry*Math.sin(i*.24166)]),f,s,w);
function within(p,fn){X.save();path(p.map(M));X.clip();fn();X.restore()}
function tube(c,w){const L=[],R=[];c.forEach((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const u=i/(c.length-1),r=typeof w=='function'?w(u):w;L.push([p[0]-dy*r,p[1]+dx*r]);R.push([p[0]+dy*r,p[1]-dx*r])});return{poly:[...L,...R.reverse()],L,R:R.slice().reverse(),c}}
const itp=(xs,ys)=>u=>{let i=1;while(i<xs.length-1&&u>xs[i])i++;return mix(ys[i-1],ys[i],sm((u-xs[i-1])/(xs[i]-xs[i-1])))};
function limb(A,B,D,n=30){const a=[mix(B[0],A[0],.4),mix(B[1],A[1],.4)],b=[mix(B[0],D[0],.4),mix(B[1],D[1],.4)],o=[];for(let i=0;i<=n;i++){const u=i/n;if(u<.35)o.push([mix(A[0],a[0],u/.35),mix(A[1],a[1],u/.35)]);else if(u>.65)o.push([mix(b[0],D[0],(u-.65)/.35),mix(b[1],D[1],(u-.65)/.35)]);else{const f=(u-.35)/.3;o.push([0,1].map(q=>a[q]*(1-f)**2+2*B[q]*f*(1-f)+b[q]*f*f))}}return o}
function ik(a,t,l1,l2,pole){let dx=t[0]-a[0],dy=t[1]-a[1],d=Math.hypot(dx,dy)||1e-4,L=cl(d,.05,(l1+l2)*.999);dx/=d;dy/=d;const c=cl((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),s=Math.sqrt(1-c*c);let nx=-dy,ny=dx;if(nx*pole[0]+ny*pole[1]<0){nx=-nx;ny=-ny}return[[a[0]+(dx*c+nx*s)*l1,a[1]+(dy*c+ny*s)*l1],[a[0]+dx*L,a[1]+dy*L]]}
// ---- assets ----
const IM={};const load=(n,src)=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{IM[n]=i;r()};i.onerror=()=>j(new Error('image not found: '+src));i.src=src});
const img=n=>typeof n=='string'?IM[n]||(warn('no image named "'+n+'" in VIDEO.images'),null):n;
/** Bring a still logo or drawing to life without redrawing it: rows are displaced by a wave that grows away from the anchored edge.
 x,y = bottom centre, hgt px. grow 0..1 pours it out of its base. fixed = share of the height at the bottom that never moves (a stand, a lamp). */
function puppet(im,x,y,hgt,t,{sway=.05,speed=.5,fixed=0,grow=1,pulse=0,glow=0}={}){im=img(im);if(!im)return;
 const w=im.width,h=im.height,s=hgt/h,f=h*(1-fixed),x0=x-w*s/2,y0=y-hgt,k=out(grow),n=Math.min(h,Math.ceil(hgt/1.5)),st=h/n;
 if(glow){const g=X.createRadialGradient(x,y-hgt*.5,0,x,y-hgt*.5,hgt*.65);g.addColorStop(0,'rgba(255,255,255,'+glow+')');g.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g;X.fillRect(x-hgt,y-hgt*1.3,hgt*2,hgt*1.8)}
 if(fixed)X.drawImage(im,0,f,w,h-f,x0,y0+f*s,w*s,(h-f)*s);if(k<=0)return;
 for(let r=0;r<f;r+=st){const u=1-r/f,q=u*u*(3-2*u),dx=(wob(t,speed,-u*.42)*q+wob(t,speed*2,-u*.4)*.22*q)*sway*w*(1+pulse*.4)+Math.sin(u*9-t*7)*(1-k)*w*.3*u,wd=mix(.05,1,sm(k*1.7-u*.7));
  X.drawImage(im,0,r,w,Math.min(st+1,h-r),x0+(w*(1-wd)/2+dx)*s,y0+mix(f,r,k*(1+.03*pulse))*s,w*wd*s,(st*k*(1+.03*pulse))*s+1.4)}}
function star(x,y,r){X.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.22:r;X.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}X.closePath();X.fill()}
/** chunky extruded lettering, one glyph at a time */
const FONT='Display,"Nirmala UI","Noto Sans Devanagari","Kohinoor Devanagari",system-ui,sans-serif',font=s=>`700 ${s}px ${FONT}`;
const SEG=new Intl.Segmenter(undefined,{granularity:'grapheme'}),glyphs=s=>[...SEG.segment(s)].map(g=>g.segment); // keeps Hindi matras and emoji whole
let BOX=[];/** remembers where text landed so lint can flag clipping and collisions */
function note(s,x,y,w,h,rot,t){if(Math.abs(rot||0)>.3)return;const m=W*.035;if(x<m||x+w>W-m)warn(`text "${s}" is ${Math.round(w)}px wide and leaves the safe width (max ${Math.round(W-2*m)}) near t=${t.toFixed(1)}`);if(H>W&&(y<H*.09||y+h>H*.84))warn(`text "${s}" sits under the phone UI (keep y between ${Math.round(H*.09)} and ${Math.round(H*.84)}) near t=${t.toFixed(1)}`);for(const b of BOX)if(b.s!=s&&x<b.x+b.w&&b.x<x+w&&y<b.y+b.h*.8&&b.y<y+h*.8)warn(`text "${s}" overlaps "${b.s}" near t=${t.toFixed(1)}`);BOX.push({s,x,y,w,h})}
/** largest size at which str fits maxW */
const fit=(str,maxW,size)=>{X.save();X.font=font(size);const w=X.measureText(str).width;X.restore();return w>maxW?size*maxW/w:size};
function title(str,x,y,size,t0,t,{style=VIDEO.title||'extrude',fill=style=='blocks'||style=='outline'?C.w:C.r,side=C.k,edge=C.w,dx=-.10,dy=.13,rot=0,arc=0,b=0,gap=.045,sp=0,end=1e9}={}){
 const p0=t-t0;if(p0<0||t>end+.35)return;str=String(str);X.save();X.translate(x,y);X.rotate(rot);X.font=font(size);X.textAlign='left';X.textBaseline='alphabetic';X.lineJoin='round';
 const chars=glyphs(str),ws=chars.map(c=>X.measureText(c).width+sp),tot=ws.reduce((a,c)=>a+c,0);note(str,x-tot/2,y-size*.8,tot,size,rot,t);let cx=-tot/2;const G=[];
 chars.forEach((c,i)=>{const m=cx+ws[i]/2;cx+=ws[i];if(c==' ')return;const k=back((p0-i*gap)/.32)*(1-out((t-end-i*.012)/.2));if(k<=.01)return;G.push([c,m,arc*((m/(tot/2||1))**2-.0)*size+Math.sin(b*Math.PI*2-i*.55)*size*.028,k,(m/(tot||1))*arc*1.1+(1-k)*.6*(i%2?1:-1),ws[i]-sp])});
 const each=f=>G.forEach(g=>{X.save();X.translate(g[1],g[2]);X.rotate(g[4]);X.scale(g[3],g[3]);f(g[0],-g[5]/2);X.restore()});
 if(style=='flat'||style=='outline'||style=='blocks'){if(style=='blocks')each((c,o)=>{X.fillStyle=side;X.fillRect(o-size*.05,-size*.86,-2*o+size*.1,size*1.12)});const ol=style=='outline';if(style!='blocks'){X.lineWidth=size*(ol?.13:.09);X.strokeStyle=ol?fill:side;each((c,o)=>X.strokeText(c,o,0))}X.fillStyle=ol?side:fill;each((c,o)=>X.fillText(c,o,0));X.restore();return}if(style!='extrude')throw Error('title style must be extrude, flat, outline or blocks');const n=Math.ceil(size*.13/2);X.strokeStyle=side;X.fillStyle=side;X.lineWidth=size*.075;for(let i=n;i>=0;i--)each((c,o)=>{X.strokeText(c,o+dx*size*i/n,dy*size*i/n)});
 X.strokeStyle=edge;X.lineWidth=size*.05;each((c,o)=>X.strokeText(c,o,0));X.fillStyle=fill;each((c,o)=>X.fillText(c,o,0));X.restore()}
let GR=[];function mkGrain(){for(let k=0;k<4;k++){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),d=x.createImageData(512,512);let s=k*7919+1;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;const on=v>128;d.data[i]=d.data[i+1]=d.data[i+2]=on?255:0;d.data[i+3]=Math.abs(v-128)*.23}x.putImageData(d,0,0);GR.push(c)}}
function grain(f){if(VIDEO.grain===0)return;X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=VIDEO.grain??1;X.globalCompositeOperation='soft-light';X.fillStyle=X.createPattern(GR[(f>>1)%4],'repeat');X.translate(-(hash(f>>1)*512|0),-(hash((f>>1)+9)*512|0));X.fillRect(0,0,W+600,H+600);X.restore()}
function sticker(im,x,y,w,h,rot=0,sc=1,shadow=14,rad=.09){if(typeof im!='function'&&!(im=img(im))||sc<=.001)return;X.save();X.translate(x,y);X.rotate(rot);X.scale(sc,sc);const r=w*rad;X.fillStyle=C.k;X.beginPath();X.roundRect(-w/2-shadow,-h/2+shadow,w,h,r);X.fill();X.beginPath();X.roundRect(-w/2,-h/2,w,h,r);X.save();X.clip();screen(im,-w/2,-h/2,w,h);X.restore();X.lineWidth=5*U*INK;X.strokeStyle=C.k;X.stroke();X.restore()}
/** phone in screen space, centre x,y */
function phone(im,x,y,h,rot=0,{sh=14,cs=C.k}={}){if(h<2)return;const w=h*.49;X.save();X.translate(x,y);X.rotate(rot);const r=h*.07;X.fillStyle=C.k;X.beginPath();X.roundRect(-w/2-sh,-h/2+sh,w,h,r);X.fill();X.fillStyle=cs;X.beginPath();X.roundRect(-w/2,-h/2,w,h,r);X.fill();X.lineWidth=Math.max(2,h*.008);X.strokeStyle=C.w;X.stroke();const m=h*.022;X.beginPath();X.roundRect(-w/2+m,-h/2+m,w-2*m,h-2*m,r*.75);X.clip();screen(im,-w/2+m,-h/2+m,w-2*m,h-2*m);X.fillStyle=C.k;X.beginPath();X.roundRect(-w*.14,-h/2+m*1.8,w*.28,h*.022,9);X.fill();X.restore()}
/** a screen or card face is an image name, an image, or a function (ctx,w,h) that draws it */
function screen(im,x,y,w,h){if(typeof im=='function'){X.save();X.translate(x,y);X.beginPath();X.rect(0,0,w,h);X.clip();im(X,w,h);X.restore()}else{im=im&&img(im);if(im){const k=Math.max(w/im.width,h/im.height),a=w/k,b=h/k;X.drawImage(im,(im.width-a)/2,(im.height-b)/2,a,b,x,y,w,h)}else{X.fillStyle=C.w;X.fillRect(x,y,w,h)}}}
/** framing by size: vis = metres of the scene visible top to bottom (close .9, medium 1.6, full 2.6, wide 5+).
 a = orbit angle in radians, eye = camera height, aim = height looked at, roll = dutch tilt */
function shotOn(x,z,vis,{a=0,eye=1.2,aim=.95,roll=0,F=1500}={}){const d=vis*F*U/H;look([x+Math.sin(a)*d,eye,z-Math.cos(a)*d],[x,aim,z],F,roll)}
