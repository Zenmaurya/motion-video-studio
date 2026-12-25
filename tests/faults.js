// A film with one of each fault. smoke-test.sh checks that "inspect" finds them all. Beats are every 0.5 s.
const kid=person('kid'),place=(t,o)=>{shotOn(0,0,3,{eye:1});world(t,o)};
const SHOTS=[
 {t:[0,1.5],draw(t){X.fillStyle=C.b;X.fillRect(0,0,W,H);X.fillStyle=C.y;X.fillRect(200,400,500,700)}}, // frozen
 {t:[1.5,2.7],draw(t){place(t,{seed:1});act(kid,'step',[0,0,0],t);if(Math.round(t*30)==60){X.fillStyle='#fff';X.fillRect(0,0,W,H)}}}, // flash at 2.00, next cut off the beat
 {t:[2.7,4],draw(t){place(t,{hour:'night',far:'city',seed:2});const on=Math.round(t*30)>=102;act(kid,'step',[on?.6:-.6,0,0],t);if(on){X.fillStyle=C.r;X.fillRect(0,0,W,H*.5)}}}, // jump at 3.40
 {t:[4,5],draw(t){place(t,{seed:1});act(kid,'step',[0,0,0],t)}}, // same picture as shot 1
 {t:[5,6],draw(t){X.fillStyle='#808080';X.fillRect(0,0,W,H)}}]; // blank
