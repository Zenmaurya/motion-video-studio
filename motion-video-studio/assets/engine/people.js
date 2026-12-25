// ---- cut-paper students: every shape is a spline in metres, projected through the scene camera
const BASE={hx:0,hy:.035,tilt:0,lean:0,sh:0,hr:0,ht:0,hn:0,lx:.27,ly:-.5,rx:-.27,ry:-.5,lpx:.6,lpy:-.6,rpx:-.6,rpy:-.6,lfx:.14,lfy:0,rfx:-.14,rfy:0,lfa:0,rfa:0,j:0,lh:'open',rh:'open',lz:0,rz:0};
const P=o=>{for(const k in o)if(!(k in BASE))warn("unknown pose key "+k);return{...BASE,...o}},MIR={lx:'rx',ly:'ry',lpx:'rpx',lpy:'rpy',lfx:'rfx',lfy:'rfy',lfa:'rfa',lh:'rh',lz:'rz'};
const mir=p=>{const q={...p};for(const a in MIR){const b=MIR[a],n=/x$|fa$/.test(a)&&!/z/.test(a)?-1:1;q[a]=typeof p[b]=='number'?p[b]*n:p[b];q[b]=typeof p[a]=='number'?p[a]*n:p[a]}for(const k of['hx','tilt','lean','sh','hr','ht'])q[k]=-p[k];return q};
const lerpP=(a,b,t)=>{const o={};for(const k in a)o[k]=typeof a[k]=='number'?mix(a[k],b[k],t):(t>.35?b[k]:a[k]);return o};
/** keyed on the beat, snappy arrival then hold */
function seq(keys,b,span=.62,dip=.045){const n=keys.length,i=Math.floor(b),f=b-i,m=k=>keys[((k%n)+n)%n];const s=cl(f/span),e=1-(1-s)**3+Math.sin(s*Math.PI)*.10*s;const p=lerpP(m(i-1),m(i),e);p.hy-=dip*Math.sin(cl(f/.5)*Math.PI);return p}
const lum=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255},shade=(h,k=.66)=>'#'+[16,8,0].map(b=>Math.round((parseInt(h.slice(1),16)>>b&255)*k).toString(16).padStart(2,'0')).join('');
const dk=c=>c==C.k||lum(c)<.09?C.b:c==C.y?C.Y:c==C.b?C.B:c==C.r?C.R:shade(c,.74);
class Kid{constructor(o){Object.assign(this,{skin:'#B9713F',skd:'#8A4A2B',hair:C.k,hl:C.b,sc:1,seed:hash([...(o.name||'x')].reduce((a,c)=>a*31+c.charCodeAt(0),7)%9973)},o)}
draw(p,pos,o={}){const{t=0,face={},th=0,flip=1,line=C.k}=o,S=this.sc;const c=Math.cos(th)*flip,s=Math.sin(th)*flip;
 const base=[pos[0],pos[1]+p.j,pos[2]];const q0=pr([base[0],base[1]+1,base[2]]);if(q0[3]<.3)return;const oM=M,oS=MS;
 M=q=>pr([base[0]+q[0]*S*c,base[1]+q[1]*S,base[2]+q[0]*S*s]);MS=q0[2]*S;const K=this;
 // floor shadow
 const sy=-p.j/S;blob([[-.42,sy-.012],[0,sy-.035],[.46,sy-.012],[.95,sy+.03],[.4,sy+.028],[-.2,sy+.02]],o.sh||'rgba(18,11,20,.9)');
 const hip=[p.hx,.90+p.hy],sp=.47,mid=[hip[0]+Math.sin(p.tilt*.6)*sp*.45,hip[1]+sp*.45],nk=[mid[0]+Math.sin(p.lean)*sp*.55+Math.sin(p.lean)*.1,mid[1]+Math.cos(p.lean)*sp*.55];
 const T=(u,v)=>{const f=cl(v),a=1-f,bx=hip[0]*a*a+2*mid[0]*a*f+nk[0]*f*f,by=hip[1]*a*a+2*mid[1]*a*f+nk[1]*f*f+(v>1?(v-1)*sp:v<0?v*sp:0),an=mix(p.tilt,p.lean*.6+p.sh,sm(v));return[bx+u*Math.cos(an),by-u*Math.sin(an)]};
 const L=this.top,G=this.leg;
 // back hair
 const hc=[nk[0]+Math.sin(p.lean*.7+p.hr*.7)*.2,nk[1]+.093+.112*(this.big||1)],ha=p.hr+p.lean*.3,hs=.112*(this.big||1),WD=this.build||1;
 const hm=(x,y)=>{const a=-ha;return[hc[0]+hs*(x*Math.cos(a)-y*Math.sin(a)),hc[1]+hs*(x*Math.sin(a)+y*Math.cos(a))]};const hM=(f)=>{const o1=M,o2=MS;M=q=>o1(hm(q[0],q[1]));MS=o2*hs;f();M=o1;MS=o2};
 const sway=Math.sin(t*Math.PI*2-.9)*.22-p.lean*1.5-p.hr;
 if(this.bag&&this.bag!='jhola')blob([T(-.17,.98),T(.17,.98),T(.23,.6),T(.21,.1),T(-.21,.1),T(-.23,.6)],this.bag,line,.007);
 hM(()=>this.hairBack(sway,p));
 // legs
 const feet=[[p.rfx,p.rfy,p.rfa,-1],[p.lfx,p.lfy,p.lfa,1]],kn=[];
 for(const[fx,fy,fa,sd]of feet){const h0=[hip[0]+sd*.088*Math.cos(p.tilt),hip[1]-sd*.088*Math.sin(p.tilt)-.02],[k,a]=ik(h0,[fx,fy+.085],.425,.415,[sd,.15]);kn.push(k);
  const cL=limb(h0,k,a),w0=G.t=='wide'?itp([0,.45,1],[.098,.098,.135]):G.t=='slim'?itp([0,.5,1],[.09,.064,.05]):G.t=='cargo'?itp([0,.5,.9,1],[.1,.092,.085,.06]):itp([0,.5,1],[.095,.08,.078]),wd=u=>w0(u)*mix(1,WD,.7);
  const TT=tube(cL,wd);
  if(G.skin){const sk=tube(cL,itp([0,.5,.78,1],[.08,.056,.058,.034]));shp(sk.poly,K.skin,line,.005);within(sk.poly,()=>shp([...sk.c.map(q=>[q[0]+.018,q[1]]),...sk.R.slice().reverse().map(q=>[q[0]+.05,q[1]])],K.skd));const so=tube(cL.slice(-8),.043);shp(so.poly,C.w,line,.005);within(so.poly,()=>{ln([so.L[2],so.R[2]],C.r,.014);ln([so.L[4],so.R[4]],C.b,.012)})}
  this.shoe([a[0],a[1]],sd,fa,line);
  if(!G.skin){shp(TT.poly,G.c,line,.006);within(TT.poly,()=>{if(G.pat=='check')this.checks(TT,G.c2);
   shp([...TT.c.map((q,i)=>[mix(q[0],TT.R[i][0],.45),mix(q[1],TT.R[i][1],.45)]),...TT.R.slice().reverse().map(q=>[q[0]+.03,q[1]])],G.s||dk(G.c));
   for(const[i,l]of[[13,.6],[15,.8],[17,.55]])ln([TT.R[i],[mix(TT.R[i][0],TT.L[i][0],l*.7),mix(TT.R[i][1],TT.L[i][1],l*.7)-.012]],G.c==C.k?C.b:line,.005);if(G.t=='cargo'){const i=12,q=TT.L[i],e=TT.L[i+5];shp([q,e,[mix(e[0],TT.R[i+5][0],.45),mix(e[1],TT.R[i+5][1],.45)],[mix(q[0],TT.R[i][0],.45),mix(q[1],TT.R[i][1],.45)]],G.c,line,.005)}});
   const e=TT.c.length-1;ln([TT.L[e-2],TT.R[e-2]],G.c==C.k?C.b:line,.005)}}
 if(G.skin)blob([[hip[0]-.12,hip[1]+.07],[hip[0]+.12,hip[1]+.07],[kn[1][0]*.55+hip[0]*.45+.13,hip[1]-.22],[hip[0],hip[1]-.24],[kn[0][0]*.55+hip[0]*.45-.13,hip[1]-.22]],G.c,line,.006,5);
 // neck
 shp(tube([[nk[0],nk[1]-.06],[mix(nk[0],hc[0],.6),mix(nk[1],hc[1],.75)]],.043).poly,K.skd,line,.005);
 // torso
 const fem=this.fem,sw=(fem?.165:.195)*mix(1,WD,.6),wa=(fem?.118:.155)*WD,hw=(L.long?.16:fem?.145:.165)*WD,hem=L.long?-.52:L.crop?.12:-.10;
 let tor;if(L.long){const kx0=Math.min(kn[0][0],hip[0]-.1)-.09,kx1=Math.max(kn[1][0],hip[0]+.1)+.09;const hy=hip[1]-.33,wv=Math.sin(t*Math.PI*2)*.02;tor=[T(-.05,1.03),T(-sw,.95),T(-sw*.93,.72),T(-wa,.4),T(-hw,.08),[mix(kx0,hip[0]-.17,.3),hy+.02],[hip[0]-.05+wv,hy-.02],[hip[0]+.06+wv,hy+.005],[mix(kx1,hip[0]+.17,.3),hy+.02],T(hw,.08),T(wa,.4),T(sw*.93,.72),T(sw,.95),T(.05,1.03)]}
 else tor=[T(-.05,1.04),T(-sw,.95),T(-sw*.98,.7),T(-mix(wa,hw,L.box?.8:.2),.4),T(-hw,.12+hem*.5),T(-hw*.97,hem),T(0,hem-.03),T(hw*.97,hem),T(hw,.12+hem*.5),T(mix(wa,hw,L.box?.8:.2),.4),T(sw*.98,.7),T(sw,.95),T(.05,1.04)];
 const tp=cr(tor,6);shp(tp,L.c,line,.007);
 within(tp,()=>{if(L.pat=='stripe')for(let i=0;i<9;i++)shp([T(-.3,-.1+i*.13),T(.3,-.1+i*.13),T(.3,-.045+i*.13),T(-.3,-.045+i*.13)],L.c2);
  if(L.pat=='check')for(let i=0;i<8;i++)for(let j=0;j<11;j++)if((i+j)%2)shp([T(-.24+i*.06,-.15+j*.12),T(-.18+i*.06,-.15+j*.12),T(-.18+i*.06,-.03+j*.12),T(-.24+i*.06,-.03+j*.12)],L.c2);
  if(L.inn){shp(cr([T(-.05,1.06),T(-.075,.6),T(-.06,-.2),T(.06,-.2),T(.075,.6),T(.05,1.06)],6),L.inn,line,.006);if(L.innPat)for(let i=0;i<7;i++)ln([T(-.075,.05+i*.13),T(.075,.05+i*.13)],L.innPat,.018)}
  // shadow side: hard ink shape
  shp(cr([T(sw*.62,1.1),T(sw*.5,.7),T(wa*.72,.42),T(hw*.55,.1),T(hw*.72,-1),T(.6,-1),T(.6,1.1)],6),L.s||dk(L.c));
  for(const[a,b,c2]of[[-.10,.34,.02],[-.07,.26,.05],[.05,.18,-.06]])ln([T(a-.05,b+.05),T(a,b),T(a+.06+c2,b+.01)],L.c==C.k?C.b:line,.005);
  if(L.trim){ln([T(-hw*1.1,hem+.05),T(0,hem+.02),T(hw*1.1,hem+.05)],L.trim,.022)}
  if(L.long){for(let i=-4;i<5;i++)circ(hip[0]+i*.055,hip[1]-.27,.013,L.trim);ln([[hip[0]-.4,hip[1]-.305],[hip[0]+.4,hip[1]-.305]],L.trim,.02);ln([T(0,1),T(.004,.62)],L.trim,.03);for(let i=0;i<4;i++)circ(...T(.002,.92-i*.08),.007,C.k)}});
 if(L.txt||L.logo){const a=M(T(-.085,.78)),b=M(T(.085,.78)),d=M(T(-.085,.42));X.save();X.transform((b[0]-a[0])/100,(b[1]-a[1])/100,(d[0]-a[0])/100,(d[1]-a[1])/100,a[0],a[1]);if(L.logo){const q=img(L.logo);if(q){const z=Math.min(80/q.width,100/q.height);X.drawImage(q,50-q.width*z/2,45-q.height*z/2,q.width*z,q.height*z)}}else{X.font=font(88);X.textAlign='center';X.fillStyle=L.tc||C.k;X.fillText(L.txt,50,78)}X.restore()}
 if(L.hood){blob([T(-.09,.94),T(-.075,1.08),T(0,1.0),T(.075,1.08),T(.09,.94),T(0,.84)],L.c,line,.006);ln([T(-.03,.88),T(-.035,.68)],C.w,.009);ln([T(.03,.88),T(.03,.72)],C.w,.009);shp(cr([T(-.1,.3),T(-.075,.4),T(.075,.4),T(.1,.3),T(.09,.12),T(-.09,.12)],6),null,line,.006)}
 if(L.col){shp([T(-.05,1.07),T(-.10,.9),T(-.02,.86),T(0,.96)],L.col,line,.006);shp([T(.05,1.07),T(.10,.9),T(.02,.86),T(0,.96)],L.col,line,.006)}
 if(this.bag&&this.bag!='jhola')for(const d of[-1,1])ln([T(d*.10,1),T(d*.12,.75),T(d*.15,.45)],this.bag,.032),ln([T(d*.10,1),T(d*.12,.75),T(d*.15,.45)],line,.004);
 if(this.bag=='jhola'){ln([T(-.12,1),T(.05,.5),T(.18,.05)],C.r,.022);blob([T(.10,.1),T(.28,.12),T(.30,-.32),T(.09,-.32)],C.r,line,.006);ln([T(.12,-.1),T(.28,-.09)],C.y,.02)}
 // head then arms
 const arms=[[p.rx,p.ry,[p.rpx,p.rpy],-1,p.rh,p.rz],[p.lx,p.ly,[p.lpx,p.lpy],1,p.lh,p.lz]],AR=[];
 const one=([ax,ay,po,sd,k,z])=>{const s0=T(sd*(sw-.035),.91),[e,w]=ik(s0,[nk[0]+ax,nk[1]+ay],.275,.255,po),cA=limb(s0,e,w);this.arm(cA,sd,k,L,line,o,p)};
 arms.filter(a=>a[5]<0).forEach(one);hM(()=>this.head(face,p,t,line,sway));arms.filter(a=>a[5]>=0).forEach(one);
 M=oM;MS=oS}
checks(T,c){for(let i=0;i<T.c.length-3;i+=3)for(let j=0;j<4;j++)if((i/3+j)%2){const g=(a,u)=>[mix(T.L[a][0],T.R[a][0],u),mix(T.L[a][1],T.R[a][1],u)];shp([g(i,j/4),g(i,(j+1)/4),g(i+3,(j+1)/4),g(i+3,j/4)],c)}}
shoe(a,sd,fa,line){const c=Math.cos(fa),s=Math.sin(fa),q=(x,y)=>[a[0]+(x*c-y*s)*1.0,a[1]+(x*s+y*c)],f=sd;const u=(x,y)=>q(x*f,y),col=this.sh;
 blob([u(-.055,.045),u(.05,.05),u(.085,.0),u(.17,-.028),u(.185,-.062),u(-.062,-.062),u(-.068,-.01)],col,line,.006,6);blob([u(-.072,-.05),u(.19,-.05),u(.2,-.075),u(.185,-.092),u(-.066,-.092),u(-.08,-.07)],this.sole||C.w,line,.006,5);
 for(let i=0;i<3;i++)ln([u(.05+i*.028,.022-i*.013),u(.075+i*.028,-.012-i*.007)],this.lace||C.w,.009);shp([u(-.05,-.045),u(-.01,-.045),u(.012,.0),u(-.03,.01)],this.acc||C.k)}
arm(c,sd,k,L,line,o,p){const sl=L.sl||L.c,short=L.short,n=c.length;const sk=tube(c.slice(short?8:22),itp([0,.5,1],[.042,.040,.027]));shp(sk.poly,this.skin,line,.005);if(short)within(sk.poly,()=>shp([...sk.c.map(q=>[q[0]+.012,q[1]-.012]),...sk.R.slice().reverse().map(q=>[q[0]+.03,q[1]-.03])],this.skd));
 const w=c[n-1],d=c[n-4],an=Math.atan2(w[1]-d[1],w[0]-d[0]);
 this.hand(w,an,k,sd,line,o);
 const e=short?14:n-2,ST=tube(c.slice(0,e+1),short?itp([0,1],[.062,.075]):itp([0,.12,.55,.86,.93,1],[.045,.066,.06,.062,.05,.047]));shp(ST.poly,sl,line,.007);
 within(ST.poly,()=>{if(L.pat=='stripe'&&!L.sl)for(let i=2;i<e;i+=5)ln([ST.L[i],ST.R[i]],L.c2,.03);if(L.pat=='check'&&!L.sl)this.checks(ST,L.c2);const lo=ST.L[e>>1][1]<ST.R[e>>1][1]?ST.L:ST.R;shp([...ST.c.map((q,i)=>[mix(q[0],lo[i][0],.3),mix(q[1],lo[i][1],.3)]),...lo.slice().reverse().map((q,i)=>{const z=ST.c[lo.length-1-i];return[q[0]*1.6-z[0]*.6,q[1]*1.6-z[1]*.6]})],L.ss||dk(sl));
  if(!short){for(const i of[13,15,17])ln([ST.L[i],[mix(ST.L[i][0],ST.R[i][0],.5),mix(ST.L[i][1],ST.R[i][1],.5)]],line,.005);if(L.cuff)shp([ST.L[e-3],ST.L[e],ST.R[e],ST.R[e-3]],L.cuff,line,.005)}});
 if(this.bangle)for(const i of[n-3,n-5]){const q=tube(c,.034);ln([q.L[i],q.R[i]],this.bangle,.014)}}
hand(w,an,k,sd,line,o){const c=Math.cos(an),s=Math.sin(an),mz=o.palm||sd,q=(x,y)=>[w[0]+(y*c+x*mz*s),w[1]+(y*s-x*mz*c)],sk=this.skin,W2=.005;
 const fin=(x0,y0,x1,y1,x2,y2,r)=>{const t=tube(cr([[x0,y0],[x1,y1],[x2,y2]],4,false),u=>r*(u>.9?.7:1)*(1-.18*u));const pts=t.poly.map(a=>q(a[0],a[1]));shp(pts,sk,line,W2);circ(...q(x2,y2),r*.74,sk)};
 if(k=='phone'){const m=q(.0,.075),a=M(m),sc=MS;const hh=.285*sc;o.phoneAt&&o.phoneAt([a[0],a[1]-hh*.18],hh);phone(o.screen,a[0],a[1]-hh*.18,hh*1.12,(o.phoneRot||0),{sh:hh*.03});for(let i=0;i<4;i++){const y=m[1]-.052+i*.026;shp(tube([[m[0]+sd*.085,y],[m[0]+sd*.043,y+.004]],.0125).poly,sk,line,W2)}shp(tube(cr([[m[0]-sd*.07,m[1]-.07],[m[0]-sd*.062,m[1]-.02],[m[0]-sd*.035,m[1]+.012]],4,false),.0145).poly,sk,line,W2);blob([[m[0]-sd*.07,m[1]-.075],[m[0]+sd*.07,m[1]-.075],[m[0]+sd*.08,m[1]-.055],[m[0]-sd*.06,m[1]-.055]],sk);return}
 if(k=='open'){fin(-.03,.07,-.045,.105,-.055,.135,.0118);fin(-.01,.075,-.015,.12,-.018,.158,.0125);fin(.012,.075,.016,.12,.018,.155,.0125);fin(.032,.068,.045,.10,.054,.13,.0112);fin(-.025,.03,-.065,.045,-.085,.075,.0135);blob([[-.03,-.005],[-.045,.04],[-.036,.082],[.036,.082],[.043,.04],[.026,-.005]].map(a=>q(...a)),sk);ln([[-.03,-.005],[-.043,.035]].map(a=>q(...a)),line,W2);ln([[.026,-.005],[.043,.04],[.040,.07]].map(a=>q(...a)),line,W2);return}
 if(k=='point'||k=='thumb'){k=='point'?fin(-.02,.06,-.022,.11,-.022,.16,.0135):fin(-.03,.05,-.07,.075,-.075,.125,.0155)}
 if(k=='peace'){fin(-.018,.06,-.032,.11,-.045,.158,.0128);fin(.008,.06,.014,.115,.022,.162,.0128)}
 blob([[-.03,-.005],[-.045,.03],[-.04,.075],[0,.09],[.038,.075],[.042,.03],[.026,-.005]].map(a=>q(...a)),sk,line,.006);for(let i=0;i<3;i++)ln([q(-.02+i*.02,.085),q(-.02+i*.02,.05)],line,W2);if(k!='thumb')shp(tube(cr([[-.043,.035],[-.02,.045],[.012,.04]],4,false),.0125).poly.map(a=>q(...a)),sk,line,W2)}
hairBack(w,p){const h=this.hs,c=this.hair;
 if(h=='afro'){for(let i=0;i<13;i++){const a=-.5+i*(Math.PI+1)/12;circ(Math.cos(a)*1.4,.6+Math.sin(a)*1.25,.52,c)}circ(0,.7,1.5,c)}
 if(h=='pony'){blob([[.5,1.3],[1.3,1.5],[1.75+w*.5,.6],[1.7+w,-.9],[1.35+w,-1.7],[1.15+w*.6,-.5],[.9,.5]],c);ln([[1.2,1.2],[1.5+w*.5,.3],[1.45+w,-1]],this.hl,.05);blob([[-1.05,.6],[0,1.5],[1.05,.6],[1.08,-.3],[.6,-.7],[-.6,-.7],[-1.08,-.3]],c)}
 if(h=='hijab')blob([[-1.1,1],[0,1.62],[1.1,1],[1.4,-.3],[1.55+w*.3,-1.7],[.8,-2.3],[-.8,-2.3],[-1.5+w*.3,-1.7],[-1.4,-.3]],this.tc,C.k,.055);
 if(h=='long'){blob([[-.9,1.0],[0,1.55],[.9,1.0],[1.22,0],[1.28+w*.5,-1.2],[1.35+w,-2.5],[.8+w,-3.0],[0+w*.8,-2.75],[-.8+w,-3.05],[-1.32+w,-2.5],[-1.25+w*.5,-1.2],[-1.2,0]],c);for(const x of[-.95,-.6,.65,1.0])ln([[x,-.6],[x*1.1+w*.5,-1.6],[x+w,-2.65]],this.hl,.05)}
 if(h=='bob')blob([[-.9,1.0],[0,1.5],[.9,1.0],[1.3,0],[1.42+w*.3,-.95],[1.0,-1.25],[0,-1.0],[-1.0,-1.25],[-1.42+w*.3,-.95],[-1.3,0]],c);
 if(h=='braid'){blob([[-1.05,.6],[0,1.5],[1.05,.6],[1.1,-.4],[.6,-1],[-.6,-1],[-1.1,-.4]],c);let x=.95,y=-.7;for(let i=0;i<8;i++){const xx=x+.18+w*i*.13+Math.sin(i*.5)*.1,yy=y-i*.42;blob([[xx-.32+i*.02,yy+.2],[xx,yy+.3],[xx+.32-i*.02,yy+.2],[xx+.2,yy-.25],[xx-.2,yy-.25]],c,this.hl,.045,5);if(i==7){circ(xx,yy-.36,.2,C.r);blob([[xx-.12,yy-.45],[xx+.12,yy-.45],[xx+.22,yy-.95],[xx-.2,yy-.95]],c)}}}
 if(h=='bun'){circ(.1,1.75,.62,c);ln([[-.25,1.65],[.1,1.95],[.5,1.7]],this.hl,.06);ln([[-.1,1.45],[.2,1.65],[.5,1.45]],this.hl,.05);blob([[-1.05,.6],[0,1.5],[1.05,.6],[1.08,-.3],[.6,-.7],[-.6,-.7],[-1.08,-.3]],c)}
 if(h=='curly'){for(let i=0;i<15;i++){const a=-.35+i*(Math.PI+.7)/14;circ(Math.cos(a)*1.12,.45+Math.sin(a)*.98,.36+.07*Math.sin(i*2.1),c)}circ(0,.7,1.1,c)}}
head(f,p,t,line,w){const{smile=.7,open=0,blink=0,worry=0,look:lk=0,wink=0,brow=0}=f,T=p.ht+0,fx=T*.30,fy=p.hn*.2,sk=this.skin,sd=this.skd,LW=.055,h=this.hs,hc=this.hair;
 for(const s of[-1,1]){const x=s*.97-fx*.35;blob([[x-s*.1,.2],[x+s*.16,.26],[x+s*.2,-.05],[x+s*.05,-.32],[x-s*.1,-.25]],sk,line,LW,5);if(this.ear){X.save();const q=M([x+s*.1,-.62]);X.beginPath();X.ellipse(q[0],q[1],.24*MS,.30*MS,0,0,7);X.strokeStyle=line;X.lineWidth=.17*MS;X.stroke();X.strokeStyle=this.ear;X.lineWidth=.1*MS;X.stroke();X.restore()}}
 const dr=open*.13,fc=cr([[-.95,.4],[-.93,-.2],[-.76,-.76],[-.34,-1.18-dr],[0,-1.27-dr],[.34,-1.18-dr],[.76,-.76],[.93,-.2],[.95,.4],[.72,1.02],[0,1.25],[-.72,1.02]],6);shp(fc,sk,line,LW);
 within(fc,()=>{blob([[1.2,1.3],[.62+fx,.75],[.70+fx,.1],[.56+fx,-.35],[.62+fx,-.75],[.1+fx,-1.5],[1.4,-1.5]],sd);if(this.beard)blob([[-1.1,.12],[-.80,.02],[-.70+fx*.3,-.38],[-.42+fx,-.44],[fx,-.40],[.42+fx,-.44],[.70+fx*.3,-.38],[.80,.02],[1.1,.12],[1.2,-1.8],[-1.2,-1.8]],hc);if(f.sweat)0});
 if(this.beard){blob([[-.88,-.3],[-.72,-1.0],[-.3,-1.42-dr],[0,-1.5-dr],[.3,-1.42-dr],[.72,-1.0],[.88,-.3],[.66,-.7],[.4,-1.05],[0,-1.12],[-.4,-1.05],[-.66,-.7]],hc)}
 // eyes
 for(const s of[-1,1]){const x=fx+s*.43*(1-.12*Math.abs(T)),y=.06+fy,b=Math.max(blink,wink&&s>0?1:0),ow=.205;
  if(b>.6){ln([[x-ow,y-.02],[x,y-(smile>.4?-.09:.09)],[x+ow,y-.02]],C.k,.075)}
  else{const tp=.17*(1-b*.9)*(1+worry*.25),e=cr([[x-ow,y-.03+s*-.01],[x-ow*.45,y+tp*.85],[x+ow*.35,y+tp*.9],[x+ow,y+.02+s*.02],[x+ow*.35,y-.13],[x-ow*.4,y-.13]],5);shp(e,C.w);within(e,()=>{circ(x+lk*.09+T*.05,y+.0,.118,C.k);circ(x+lk*.09+T*.05-.035,y+.05,.036,C.w)});
   ln([[x-ow*1.05,y-.03],[x-ow*.45,y+tp*.9],[x+ow*.35,y+tp*.95],[x+ow*1.05,y+.02]],C.k,this.fem?.085:.065);if(this.fem){ln([[x+s*ow*.95,y+.03],[x+s*ow*1.45,y+.15]],C.k,.07)}ln([[x-ow*.7,y+tp+.10],[x,y+tp+.13],[x+ow*.7,y+tp+.09]],sd,.035)}
  const by=.40+fy+brow*.10,wr=worry*.13;ln([[x-s*.22,by+wr-.02],[x+s*.04,by+.07+wr*.4],[x+s*.27,by-.03-wr*.8]],hc==C.k||this.beard?C.k:hc,this.fem?.075:.115)}
 // nose
 blob([[fx*1.35+.02,.12],[fx*1.35+.11,-.18],[fx*1.35+.17,-.30],[fx*1.35+.02,-.36],[fx*1.35+.05,-.15]],sd,null,0,5);ln([[fx*1.35-.12,-.30],[fx*1.35-.05,-.37],[fx*1.35+.06,-.35],[fx*1.35+.16,-.30]],line,.045);
 // mouth
 const mx=fx*1.2,my=-.68+fy*.6,mw=.27+.10*smile,cu=.12*smile-.14*worry;
 if(open>.12){const o=.10+.30*open,m=cr([[mx-mw,my+cu],[mx-mw*.45,my+.03+cu*.25],[mx+mw*.45,my+.03+cu*.25],[mx+mw,my+cu],[mx+mw*.55,my-o*.75],[mx,my-o],[mx-mw*.55,my-o*.75]],6);if(this.lip)shp(m,null,this.lip,.15);shp(m,'#5a0a14',line,.04);within(m,()=>{blob([[mx-mw,my+.2],[mx+mw,my+.2],[mx+mw*.8,my-.06],[mx,my-.10],[mx-mw*.8,my-.06]],C.w);circ(mx,my-o-.03,.2,'#D8455A')})}
 else{if(this.lip)blob([[mx-mw*.8,my+cu*.8],[mx-.07,my+.07],[mx,my+.045],[mx+.07,my+.07],[mx+mw*.8,my+cu*.8],[mx,my-.12]],this.lip);else blob([[mx-mw*.45,my-.02],[mx,my-.13],[mx+mw*.45,my-.02]],sd);ln([[mx-mw,my+cu],[mx-mw*.4,my-.01],[mx+mw*.4,my-.01],[mx+mw,my+cu]],line,.055)}
 if(this.beard)ln([[mx-.36,my+.12],[mx-.16,my+.21],[mx,my+.17],[mx+.16,my+.21],[mx+.36,my+.12]],hc,.12);
 if(this.bindi)circ(fx,.46+fy,.05,C.r);
 if(this.glass)for(const s of[-1,1]){const q=M([fx+s*.43,.05+fy]);X.beginPath();X.ellipse(q[0],q[1],.335*MS,.32*MS,0,0,7);X.fillStyle='rgba(255,248,234,.18)';X.fill();X.strokeStyle=C.k;X.lineWidth=.085*MS;X.stroke();ln(s<0?[[fx-.1,.08+fy],[fx+.1,.08+fy]]:[[fx+.76,.12+fy],[.98,.2]],C.k,.07);s<0&&ln([[fx-.76,.12+fy],[-.98,.2]],C.k,.07)}
 // front hair
 const hl=this.hl;
 if(h=='long'||h=='bob'||h=='bun'||h=='braid'||h=='pony'){blob([[fx*.5-.1,1.22],[-.7,1.2],[-1.1,.6],[-1.12,-.15],[-.94,-.25],[-.84,.3],[-.5,.72],[fx*.5-.08,.98]],hc);blob([[fx*.5-.12,1.24],[.7,1.22],[1.12,.6],[1.12,-.15],[.96,-.25],[.86,.3],[.52,.7],[fx*.5-.1,.96]],hc);ln([[-.2,1.18],[-.72,.92],[-1.0,.35]],hl,.05);ln([[.05,1.2],[.74,.95],[1.02,.35]],hl,.05);ln([[.0,1.28],[.55,1.2],[.9,.9]],hl,.04)}
 if(h=='spiky'){const S=[[-1.0,.3]];for(let i=0;i<7;i++){const a=2.75-i*.42;S.push([Math.cos(a)*(1.75+.1*w),.55+Math.sin(a)*1.45],[Math.cos(a-.21)*1.12,.62+Math.sin(a-.21)*.86])}shp([...S,[.98,.3],[.6,.8],[0,.66],[-.6,.8]],hc,line,.04)}
 if(h=='cap'){blob([[-1.04,.5],[-1.0,1.25],[-.4,1.72],[.4,1.72],[1.0,1.25],[1.04,.5],[0,.66]],this.tc,line,LW);blob([[fx-.95,.62],[fx,.86],[fx+1.0,.6],[fx+1.15,.38],[fx,.56],[fx-1.1,.4]],dk(this.tc),line,LW)}
 if(h=='hijab'){const c=this.tc;blob([[fx*.4,1.5],[-.9,1.25],[-1.28,.3],[-1.1,-.8],[-.4,-1.55],[-.72,-.8],[-.86,.1],[-.7,.78],[fx*.4,1.02]],c,line,LW);blob([[fx*.4,1.5],[.9,1.25],[1.28,.3],[1.1,-.8],[.4,-1.55],[.72,-.8],[.86,.1],[.7,.78],[fx*.4,1.02]],c,line,LW);blob([[-1.0,-.9],[0,-1.42],[1.0,-.9],[1.25,-1.9],[0,-2.35],[-1.25,-1.9]],c,line,LW)}
 if(h=='curly'||h=='afro'){for(let i=0;i<9;i++){const a=.25+i*(Math.PI-.5)/8;circ(Math.cos(a)*.86,.52+Math.sin(a)*.52,.27+.05*Math.sin(i*3),hc)}for(let i=0;i<7;i++){const a=.35+i*.4,x=Math.cos(a)*.98,y=.62+Math.sin(a)*.72;ln([[x-.12,y],[x-.02,y+.13],[x+.12,y+.03],[x+.03,y-.06]],hl,.05)}}
 if(h=='quiff'){blob([[-.98,.25],[-1.08,.85],[-.95,1.45],[-.3,1.95+w*.1],[.6,2.0+w*.15],[1.12,1.55],[1.05,.8],[.98,.25],[.86,.62],[.4,.80],[-.3,.74],[-.84,.62]],hc);for(let i=0;i<5;i++)ln([[-.72+i*.32,.86],[-.55+i*.34,1.3],[-.15+i*.27,1.72]],hl,.05)}
 if(h=='turban'){const tc=this.tc;blob([[-1.05,.32],[-1.32,.95],[-1.0,1.75],[0,2.12],[1.0,1.75],[1.32,.95],[1.05,.32],[.55,.62],[0,.98],[-.55,.62]],tc,line,LW);within(cr([[-1.05,.32],[-1.32,.95],[-1.0,1.75],[0,2.12],[1.0,1.75],[1.32,.95],[1.05,.32],[.55,.62],[0,.98],[-.55,.62]],8),()=>{blob([[.4,2.3],[.75,1.5],[.7,.4],[1.6,.2],[1.6,2.3]],dk(tc))});for(let i=0;i<4;i++){ln([[-1.12-.03*i,.5+.27*i],[-.5,.92+.27*i],[.12,1.12+.24*i]],line,.045);ln([[1.12+.03*i,.5+.27*i],[.5,.92+.27*i],[-.05,1.12+.24*i]],line,.045)}blob([[-.2,.86],[0,.98],[.2,.86],[0,.72]],hc)}
 if(f.sweat)for(const[x,y,d]of[[-1.15,.5,0],[1.2,.75,.4]]){const u=(t*.7+d)%1,yy=y-u*.9;blob([[x,yy+.24],[x+.11,yy],[x,yy-.09],[x-.11,yy]],C.c,line,.04,5)}}
}
// ---- casting ----
const SKIN={light:['#E8B48C','#BC7F58'],tan:['#D9955F','#A9633A'],brown:['#C07A45','#8E4E2C'],deep:['#A9683C','#7A4226'],dark:['#8F512E','#5F3019']};
/** person('riya',{skin:'tan',hs:'long',fem:1,top:{...},leg:{...},sh:C.w}) — see references/engine-api.md for every option */
const HAIRS=['long','bob','braid','bun','curly','quiff','turban','afro','pony','spiky','cap','hijab'];
const person=(name,o={})=>{const sk=SKIN[o.skin||'brown'];if(!sk)throw Error('skin must be one of '+Object.keys(SKIN));if(!HAIRS.includes(o.hs||'quiff'))throw Error('hs must be one of '+HAIRS);return new Kid({hs:'quiff',sh:C.w,tc:C.y,...o,name,skin:sk[0],skd:sk[1],top:{c:C.b,box:1,...o.top},leg:{t:'reg',c:C.k,...o.leg}})};
/** n background people in palette colours, always the same for the same n */
const crowdOf=(n,seed=0)=>[...Array(n)].map((_,k)=>{const i=k+(seed?Math.floor(hash(seed)*900)*2:0),f=i%2,q=a=>a[Math.floor(hash(i*3+a.length)*a.length)];return person('bg'+i,{fem:f,hs:f?['long','bob','bun','braid','pony','hijab'][(i>>1)%(seed?6:4)]:['quiff','curly','spiky','cap','afro'][(i>>1)%(seed?5:2)],skin:Object.keys(SKIN)[(i*2+1)%5],top:{c:[C.r,C.y,C.b,C.w,C.p][i%5],short:i%3==0,hood:i%3==1},leg:{t:['reg','wide','cargo'][i%3],c:[C.k,C.b,C.w,C.r][(i*3+1)%4]},sh:[C.w,C.r,C.y][i%3],ear:f?C.y:0,lip:f?'#A8324A':0,sc:.94+.03*(i%4)})});
// ---- acting: one key pose per count ----
const up=(x,o)=>P({lx:.36,ly:.36,rx:-.36,ry:.36,lpx:1,lpy:-.1,rpx:-1,rpy:-.1,hx:x*.06,lean:-x*.10,hr:x*.12,...o});
const FOLD=(x)=>P({rx:.11,ry:-.27,lx:-.12,ly:-.20,lpx:1,lpy:-.3,rpx:-1,rpy:-.3,lh:'fist',rh:'fist',hx:x*.075,tilt:-x*.10,lean:x*.10,hr:-x*.17,ht:x*.35,lfx:.17,rfx:-.17});
const MOVES={
 tension:[P({lx:.13,ly:.24,rx:-.13,ry:.24,lpx:1,lpy:.25,rpx:-1,rpy:.25,hx:.05,lean:.14,hr:.2}),P({lx:.13,ly:.24,rx:-.13,ry:.24,lpx:1,lpy:.25,rpx:-1,rpy:.25,hx:-.05,lean:-.14,hr:-.2}),P({lx:.50,ly:-.02,rx:.24,ry:-.06,lpx:0,lpy:-1,rpx:-.5,rpy:-1,lean:-.12,hx:-.06,hr:-.1}),P({lx:.44,ly:-.12,rx:-.44,ry:-.12,lpx:.1,lpy:-1,rpx:-.1,rpy:-1,sh:0,hr:.18,hy:.0})],
 fold:[FOLD(1),FOLD(-1),FOLD(1),FOLD(-1)],
 bhangra:[up(1,{rfx:-.22,rfy:.30,rfa:-.3,hy:.0}),up(1,{hy:-.06,lx:.44,ly:.06,rx:-.44,ry:.06}),up(-1,{lfx:.22,lfy:.30,lfa:.3,hy:.0}),up(-1,{hy:-.06,lx:.44,ly:.06,rx:-.44,ry:.06})],
 step:[P({hx:.1,lean:.12,lfx:.30,lx:.42,ly:.12,lh:'point',lpy:-1,lpx:.2,rx:-.22,ry:-.25,rh:'fist',hr:.1,ht:.4}),P({hx:.04,rfx:-.02,lx:.16,ly:-.22,rx:-.12,ry:-.22,lh:'fist',rh:'fist'})].flatMap(p=>[p]).concat([mir(P({hx:.1,lean:.12,lfx:.30,lx:.42,ly:.12,lh:'point',lpy:-1,lpx:.2,rx:-.22,ry:-.25,rh:'fist',hr:.1,ht:.4})),mir(P({hx:.04,rfx:-.02,lx:.16,ly:-.22,rx:-.12,ry:-.22,lh:'fist',rh:'fist'}))]),
 wave:[P({lx:.46,ly:.28,rx:.10,ry:.40,lpx:1,lpy:0,rpx:-1,rpy:.4,lean:.20,hx:-.06,hr:.16}),P({lx:.30,ly:.40,rx:-.30,ry:.40,lpx:1,rpx:-1,lpy:0,rpy:0,hy:-.03}),P({rx:-.46,ry:.28,lx:-.10,ly:.40,rpx:-1,rpy:0,lpx:1,lpy:.4,lean:-.20,hx:.06,hr:-.16}),P({lx:.30,ly:.40,rx:-.30,ry:.40,lpx:1,rpx:-1,lpy:0,rpy:0,hy:-.03})],
 kick:[P({lfx:.46,lfy:.24,lfa:.5,hx:-.06,lean:-.16,lx:-.02,ly:-.12,rx:-.46,ry:.05,rpy:-1,lh:'fist',rh:'fist'}),P({hy:-.06,lx:.2,ly:-.2,rx:-.2,ry:-.2,lh:'fist',rh:'fist'})].concat([mir(P({lfx:.46,lfy:.24,lfa:.5,hx:-.06,lean:-.16,lx:-.02,ly:-.12,rx:-.46,ry:.05,rpy:-1,lh:'fist',rh:'fist'})),P({hy:-.06,lx:.2,ly:-.2,rx:-.2,ry:-.2,lh:'fist',rh:'fist'})]),
 pump:[P({j:.20,lx:.20,ly:.50,rx:-.34,ry:.02,rpy:-1,lpx:1,lpy:0,lh:'fist',rh:'fist',lfx:.2,lfy:.05,rfx:-.24,rfy:.12,rfa:-.4,lfa:.3}),P({hy:-.09,lx:.24,ly:-.12,rx:-.24,ry:-.12,lh:'fist',rh:'fist'}),P({j:.20,rx:-.20,ry:.50,lx:.34,ly:.02,lpy:-1,rpx:-1,rpy:0,lh:'fist',rh:'fist',rfx:-.2,rfy:.05,lfx:.24,lfy:.12,lfa:.4,rfa:-.3}),P({hy:-.09,lx:.24,ly:-.12,rx:-.24,ry:-.12,lh:'fist',rh:'fist'})],
 phone:[P({rh:'phone',rx:-.24,ry:.10,rpy:-1,rpx:-.4,lh:'point',lx:.02,ly:-.02,lpx:.8,lpy:-.8,hx:.05,lean:.06,hr:-.1,ht:-.4}),P({rh:'phone',rx:-.26,ry:.05,rpy:-1,rpx:-.4,lh:'point',lx:.05,ly:-.05,lpx:.8,lpy:-.8,hx:-.04,lean:-.05,hr:.08,ht:-.3})],
 torch:[P({rh:'phone',rx:-.24,ry:.44,rpx:-1,rpy:0,lx:.24,ly:-.3,lh:'fist',hx:.05,lean:.10,hr:.1}),P({rh:'phone',rx:-.30,ry:.44,rpx:-1,rpy:0,lx:.26,ly:-.28,lh:'fist',hx:-.05,lean:-.10,hr:-.1})],
 worry:[P({lx:.13,ly:.23,rx:-.13,ry:.23,lpx:1,lpy:.2,rpx:-1,rpy:.2,sh:0,hr:.08,hn:-.4}),P({lx:.13,ly:.23,rx:-.13,ry:.23,lpx:1,lpy:.2,rpx:-1,rpy:.2,hr:-.10,ht:-.5,hn:-.2})],
 think:[P({rx:.02,ry:.03,rpx:-.6,rpy:-1,rh:'fist',lx:-.06,ly:-.24,lpx:1,lpy:-.5,lh:'fist',hr:.12,ht:.4,hn:.3}),P({rx:.02,ry:.03,rpx:-.6,rpy:-1,rh:'fist',lx:-.06,ly:-.24,lpx:1,lpy:-.5,lh:'fist',hr:-.06,ht:-.4,hn:.3})],
 idle:[P({lx:.22,ly:-.545,rx:-.22,ry:-.545,lfx:.10,rfx:-.10,hr:.03,hy:.045}),P({lx:.23,ly:-.55,rx:-.21,ry:-.54,lfx:.10,rfx:-.10,hr:-.03,lean:.02,hy:.04})],
 talk:[P({rx:-.30,ry:-.12,rpy:-1,lx:.23,ly:-.54,hy:.045,hr:.06,ht:.2}),P({rx:-.36,ry:-.02,rpy:-1,lx:.30,ly:-.20,lpy:-1,hr:-.05,ht:-.1}),P({rx:-.22,ry:-.20,rpy:-1,lx:.36,ly:-.04,lpy:-1,hr:.04,ht:.3}),P({rx:-.28,ry:-.26,rpy:-1,lx:.24,ly:-.40,hr:-.04})],
 explain:[P({lx:.46,ly:.14,lpx:.4,lpy:-1,lh:'point',rx:-.22,ry:-.34,rpy:-1,rh:'fist',ht:.5,hr:.05,lean:.05}),P({lx:.42,ly:.20,lpx:.4,lpy:-1,lh:'point',rx:-.24,ry:-.30,rpy:-1,rh:'open',ht:.2,hr:-.03})],
 walk:[P({lfx:.10,lfy:.15,lfa:.25,rfx:-.10,lx:.20,ly:-.44,rx:-.28,ry:-.40,hx:-.03,lean:.04}),P({hy:.045}),P({rfx:-.10,rfy:.15,rfa:-.25,lfx:.10,rx:-.20,ry:-.44,lx:.28,ly:-.40,hx:.03,lean:-.04}),P({hy:.045})],
 cheer:[P({j:.16,lx:.30,ly:.44,rx:-.30,ry:.44,lpx:1,rpx:-1,lpy:0,rpy:0,lh:'fist',rh:'fist',lfy:.05,rfy:.08,lfa:.3,rfa:-.3}),P({hy:-.06,lx:.36,ly:.22,rx:-.36,ry:.22,lpx:1,rpx:-1,lh:'fist',rh:'fist'})],
 sad:[P({hn:-.7,hr:.12,lean:.08,lx:.19,ly:-.55,rx:-.19,ry:-.55,lfx:.09,rfx:-.09,hy:.04}),P({hn:-.8,hr:.06,lean:.05,lx:.18,ly:-.55,rx:-.20,ry:-.55,lfx:.09,rfx:-.09,hy:.035})],
 shrug:[P({lx:.42,ly:-.10,rx:-.42,ry:-.10,lpx:.1,rpx:-.1,lpy:-1,rpy:-1,hr:.16,ht:.2}),P({lx:.40,ly:-.16,rx:-.40,ry:-.16,lpx:.1,rpx:-.1,lpy:-1,rpy:-1,hr:-.10})],
 wavehi:[P({rx:-.36,ry:.34,rpx:-1,rpy:-.2,lx:.24,ly:-.44,hr:-.08}),P({rx:-.24,ry:.38,rpx:-1,rpy:-.2,lx:.24,ly:-.44,hr:.05})]};
const BPM=VIDEO.bpm||(typeof AUDIO!='undefined'&&AUDIO.bpm)||100,PHASE=VIDEO.phase??((typeof AUDIO!='undefined'&&AUDIO.phase)||0),BEATS=!VIDEO.bpm&&typeof AUDIO!='undefined'&&AUDIO.beats||[],
 /** beat number at t; follows the real beats, so a song that speeds up or slows down stays in sync */
 beat=t=>{const n=BEATS.length,g=(t-PHASE)*BPM/60;if(n<2||t<BEATS[0][0])return g;if(t>=BEATS[n-1][0])return n-1+(t-BEATS[n-1][0])*BPM/60;let i=cl(Math.floor(g),0,n-2);while(BEATS[i][0]>t)i--;while(BEATS[i+1][0]<=t)i++;return i+(t-BEATS[i][0])/(BEATS[i+1][0]-BEATS[i][0])},pulse=t=>(1-((beat(t)%1)+1)%1)**2; // pulse: 1 on the beat, falling to 0
/** loudness of the voice/song at t, 0..1, from audio.js; 0 without audio */
const voice=t=>typeof AUDIO=='undefined'?0:AUDIO.env[cl(Math.round((t+.02)*30),0,AUDIO.env.length-1)]||0;
/** Put a performer on stage. move = MOVES name or array of poses. pos=[x,floor y,z] metres.
 o: rate (counts per beat, .5 = calmer), off (count offset), lag (counts late), flip, screen, pose{}, face{}, say (true = mouth follows audio, number = openness), phoneAt, th (turn, radians) */
function act(who,move,pos,t,o={}){if(typeof move=='string')used('move '+move);const keys=typeof move=='string'?MOVES[move]:move;if(!keys)throw Error('no move "'+move+'". Have: '+Object.keys(MOVES));
 const b=beat(t)*(o.rate??1)-(o.lag??who.seed*.12)+(o.off||0),p=seq(keys,b,o.span,.045*Math.min(1,o.rate??1)**2),bl=((t*.37+who.seed*5)%1.9)<.10?1:0,mouth=o.say===true?(voice(t)||.35+.35*Math.sin(t*17+who.seed*9)*Math.sin(t*7.3)):(o.say||0);
 who.draw({...p,...(o.pose||{})},pos,{t,...o,flip:o.flip||1,face:{smile:.8,open:cl(mouth),blink:bl,...(o.face||{})}})}
/** several performers, far ones first: [[who,move,[x,y,z],opts],...] */
const cast=(list,t,g={})=>[...list].sort((a,b)=>b[2][2]-a[2][2]).forEach(([w,m,p,o])=>act(w,m,p,t,{...g,...o}));

// ---- the music as numbers: time of a beat or bar, and what the current beat sounds like ----
(()=>{const beatTime=n=>{const b=BEATS,i=Math.floor(n);return b[i]&&b[i+1]?mix(b[i][0],b[i+1][0],n-i):b.length&&n>=b.length-1?b[b.length-1][0]+(n-b.length+1)*60/BPM:PHASE+n*60/BPM},at=(t,k)=>BEATS[Math.floor(beat(t)+1e-6)]?.[k];
Object.assign(window,{beatTime,barTime:n=>beatTime(n*4),kick:t=>(at(t,1)??1)*pulse(t),snare:t=>(at(t,2)??1)*pulse(t),energy:t=>{const a=at(t,3)??.7,b=BEATS[Math.floor(beat(t)+1e-6)+1]?.[3]??a;return mix(a,b,((beat(t)%1)+1)%1)}})})();
