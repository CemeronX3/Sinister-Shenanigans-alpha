// Winter shop. All artwork is drawn in game units. Only the motionless scenery
// is cached. The merchant, hands, eyes, lights and every offer are live.
function createWinterShop(screen){
 let g=screen;
 const night='#090e24',ink='#0b0b20',ice='#94f5ff',gold='#ffcf70',shine='#fff2bc',berry='#f54357',tau=2*Math.PI;
 const cap=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const ease=x=>{x=cap(x);return x*x*(3-2*x)};
 const range=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c)));
 const {sin,cos}=Math;
 function at(x,y,angle,sx,sy,fn){
  g.save();g.translate(x,y);if(angle)g.rotate(angle);g.scale(sx,sy);fn();g.restore()
 }
 function both(fn){for(const side of [-1,1])at(0,0,0,side,1,()=>fn(side))}
 function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function grad(y,h,...cols){
  const v=g.createLinearGradient(0,y,0,y+h);cols.forEach((c,i)=>v.addColorStop(i/(cols.length-1),c));return v
 }
 function paint(shape,c,edge,n=1){
  if(c){g.fillStyle=c;g.fill(shape)}
  if(edge){g.strokeStyle=edge;g.lineWidth=n;g.stroke(shape)}
 }
 const paths=new Map();
 function p(d,c,e,n){
  let shape=paths.get(d);
  if(!shape){shape=new Path2D(d);paths.set(d,shape)}
  paint(shape,c,e,n)
 }
 function oval(x,y,w,h,c,e,n){
  const a=new Path2D();a.ellipse(x,y,w,h,0,0,tau);paint(a,c,e,n)
 }
 const dot=(x,y,w,c,e,n)=>oval(x,y,w,w,c,e,n);
 function line(x,y,X,Y,c,n=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=n;g.stroke()
 }
 function plate(x,y,w,h,b,c,e,n){
  const a=new Path2D();a.moveTo(x+b,y);a.lineTo(x+w-b,y);a.lineTo(x+w,y+b);
  a.lineTo(x+w,y+h-b);a.lineTo(x+w-b,y+h);a.lineTo(x+b,y+h);
  a.lineTo(x,y+h-b);a.lineTo(x,y+b);a.closePath();paint(a,c,e,n)
 }
 function pool(x,y,w,h,c){
  g.save();g.translate(x,y);g.scale(w,h);const v=g.createRadialGradient(0,0,0,0,0,1);
  v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');r(-1,-1,2,2,v);g.restore()
 }
 function title(str,x,y,size,c,max=360,font=FD){
  g.font=size+'px '+font;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(str,x,y,max)
 }
 function twinkle(x,y,w,c){
  at(x,y,0,w,w,()=>p('M0 -1L.2 -.21  .86 0 .2 .21 0 1 -.2 .21 -.86 0 -.2 -.21Z',c))
 }
 function star(x,y,w,rot=0){
  at(x,y,rot,w/10,w/10,()=>{
   p('M0 -11L3 -3.5 11 -3 5 2 7 10 0 5 -7 10 -5 2 -11 -3 -3 -3.5Z','#ffbe3b','#7a3828',2.4);
   p('M0 -11L3 -3.5 11 -3 5 2 7 10 0 5 -7 10 -5 2 -11 -3 -3 -3.5Z','#ffcb47','#fff3ab',1);
   p('M0 0V-10L3 -3.5ZM0 0L10 -3 5 2ZM0 0L6.5 9 0 5ZM0 0L-6.5 9 -5 2ZM0 0L-10 -3 -3 -3.5Z','#fff6bc')
  })
 }
 function flake(x,y,s,c,a=0){
  at(x,y,a,s/10,s/10,()=>{
   for(let k=0;k<6;k++){
    p('M0 0V-10M-3 -8L0 -5 3 -8',null,c,1.1);g.rotate(tau/6)
   }
  })
 }
 function token(x,y,s=1){
  at(x,y,0,s,s,()=>{
   plate(-6,-6,12,12,3.3,'#167896','#6cefff',1.2);
   p('M0 -4L4 0 0 4 -4 0Z','#7afaff');p('M0 -4V1L-4 0Z','#fff')
  })
 }
let backdrop=null,bulbs=[];
 const lampColors=['#ff535f','#ffdc70','#4bfbdf','#ffca50','#ae96ff'];
 function bead(x,y,s,c){
  dot(x,y,s,c,'#261937',.8);dot(x-s*.22,y-s*.36,s*.39,'#fffbe0');
  bulbs.push({x,y,s,c})
 }
 function gift(x,y,s,c,ribbon,angle=0){
  at(x,y,angle,s,s,()=>{
   p('M-16 -22L6 -24 17 -20V0L-6 2 -16 -1Z',c,ink,2);
   p('M-6 -16L17 -20V0L-6 2Z','#130e3740');p('M-16 -20L-6 -17V2L-16 -1Z','#190e3975');
   p('M-12 -20V0L-9 1V-19ZM3 -20V1L8 1V-20Z',ribbon);
   p('M-18 -22L6 -25 18 -21V-15L-6 -12 -18 -16Z',c,ink,1.5);
   p('M-18 -22L6 -25 18 -21 -6 -18Z','#ffffff50');
   p('M-12 -19L10 -24 14 -22 -9 -18V-13L-12 -14ZM3 -19V-13L8 -14V-20L-4 -24 -9 -23Z',ribbon);
   p('M0 -22Q-16 -24 -10 -30Q-6 -34 0 -23Q6 -34 12 -30Q17 -24 0 -22Z',null,'#191432',4);
   p('M0 -22Q-16 -24 -10 -30Q-6 -34 0 -23Q6 -34 12 -30Q17 -24 0 -22Z',null,ribbon,2.6);
   dot(0,-23,2.4,ribbon)
  })
 }
 function pine(x,y){
  oval(x,y+2,65,11,'#060c2185');
  pool(x,y-55,99,123,'#39fac745');
  plate(x-23,y-22,46,25,5,'#7c3541',ink,2);
  r(x-23,y-8,46,3,'#e59859');
  const base=y-15;
  for(let k=0;k<5;k++){
   const w=55-k*8,h=base-24*k;
   at(x,h,0,w/54,1,()=>{
    p('M0 -53L35 -22 28 -21 54 -2 39 -1 43 3 16 0 17 5 0 1 -26 6 -22 1 -54 4 -35 -14 -43 -13Z','#093e44','#091c30',3);
    p('M0 -54L26 -26 22 -25 48 -6 23 -10 12 -5 8 -9 -14 -4 -12 -9 -42 -4 -28 -17 -36 -16Z',k%2?'#0d7966':'#138a71');
    p('M0 -54L-32 -19 -19 -23 -20 -18 0 -26 14 -20 9 -28 27 -23Z','#27b186');
    p('M-52 2L-31 -17 -35 -9 -24 -10 -21 -6 -5 -10 7 -7 14 -10 27 -5 33 -6 44 -11 53 -2 39 -2 42 1 16 -2 12 1 2 -1 -25 4 -22 -1Z','#88cee0');
    p('M-46 -1L-32 -13 -35 -8 -25 -11 -20 -7 -4 -11 6 -8 15 -11 27 -6 34 -8 39 -11 49 -5 35 -5 27 -3 14 -7 7 -4 -4 -7 -22 -3 -30 -6Z','#dfebff')
   });
   const m=w*.71;
   g.beginPath();g.moveTo(x-m,h-17);g.quadraticCurveTo(x,h-3,x+m,h-20);g.lineWidth=1.3;g.strokeStyle='#ffcf66';g.stroke();
   const count=6-k;
   for(let j=0;j<count;j++){
    const f=j/(count-1),u=x+m*(2*f-1),v=h-17+28*f*(1-f)-3*f;
    const c=lampColors[(j+2*k+(x<480?0:2))%5];
    if((k+j)%3===1){r(u-1,v-1,2,3,'#ffdc89');bead(u,v+4,4.1,c)}
    else bead(u,v,2.1,c)
   }
  }
  pool(x,base-144,31,30,'#ffb733c2');star(x,base-144,12);
  gift(x-24,y+2,1.02,'#d93255','#ffd46b',-.055);
  gift(x+21,y+6,.83,'#6044be','#b3fcff',.08)
 }
 function windowScene(){
  // Lamplit rooftops behind the glass. No gameplay RNG is consumed.
  let seed=321;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  r(44,15,872,207,grad(14,209,'#101842','#39356e','#627ad0','#ed9ad4'));
  pool(691,148,229,151,'#67dcff77');
  for(let i=0;i<115;i++)dot(55+rand()*850,19+rand()*137,rand()*.72+.32,'#fffadc96');
  pool(673,98,71,69,'#b0ecffba');dot(673,98,22,'#c1eaff');dot(673,97,20,'#f0fcff');
  for(const [x,y,s] of [[267,82,5],[349,126,3],[617,114,4],[741,100,3],[205,104,3]])twinkle(x,y,s,'#daf7ff');
  for(let k=0;k<3;k++){
   for(let x=42;x<904;){
    const w=rand()*27+14+k*5,y=121+rand()*49+21*k;
    const c=['#4e599d','#343c77','#222950'][k];
    if(rand()<.32){
     const a=rand()*28+9;
     r(x+w*.6,y-a,1.8,a,c);r(x+w*.6-1,y-a,3,2,'#ffadc7');r(x+w*.45,y-7,7,8,c)
    }
    r(x,y,w,229-y,c);r(x,y,w,1.6,'#bcdaff90');
    if(k===2&&rand()>.5){
     const roof=new Path2D();roof.moveTo(x-2,y);roof.lineTo(x+w*.5,y-17);roof.lineTo(x+w+2,y);
     paint(roof,c,'#b5d6ff',2.4)
    }
    for(let j=x+4;j<x+w-4;j+=6)for(let z=y+6;z<217;z+=9)if(rand()<.35)r(j,z,2.6,4,rand()<.6?'#ffe196b0':'#93dbff78');
    x+=w-.1
   }
  }
  for(const x of [60,82,193,216,385,552,778,865,891]){
   const s=.52+rand()*.66;
   at(x,218,0,s,s,()=>p('M0 -80L14 -48 7 -50 23 -22 12 -24 29 1H-27L-11 -25 -23 -21 -7 -51 -14 -48Z','#192647'))
  }
  r(40,207,880,19,grad(207,19,'#aacfff','#586a9b','#202446'));
  for(let x=40;x<910;x+=47)oval(x+20,209,32,2+rand()*4,'#b4d6ff');
  for(const x of [110,320,480,740]){
   at(x,0,0,1,1,()=>p('M-30 44H-15L-78 208H-93ZM-9 44H-4L-67 208H-72Z','#b3eaff0b'))
  }
  for(const x of [65,199,405,555,761,895]){
   const w=x===65||x===895?22:12;
   r(x-w/2,10,w,205,'#171734');r(x-w/2+2,10,2,200,'#584578');r(x+w/2-3,10,1.3,200,'#b27660');
   plate(x-w/2-4,190,w+8,24,3,'#382647','#be7954',1.3)
  }
  r(36,212,888,28,grad(212,28,'#ad7085','#4b304f','#271b36','#161629'));
  r(36,215,888,3,'#201933');r(36,222,888,1.4,'#cf8567');r(36,236,888,3,'#0f1328');
  for(const x of [208,306,594,692]){plate(x,226,60,5,2,'#121631');r(x+4,227,52,1.5,'#633756')}
 }
 function floor(){
  r(36,236,888,338,grad(236,338,'#15122c','#252044','#161933','#10132c'));
  g.save();g.beginPath();g.rect(36,237,888,334);g.clip();
  for(let i=-8;i<=8;i++){
   line(480+i*65,236,480+i*89,575,'#35305b',1.2);
   line(482+i*65,236,482+i*89,575,'#0f122a',1)
  }
  for(const y of [262,312,369,433,504,571]){
   r(35,y,895,1,'#403258');r(35,y+1,895,1.4,'#111128')
  }
  for(let side of [-1,1]){
   const x=480+side*229;
   pool(x,247,156,205,'#665aff42');
   pool(480+side*340,254,105,127,'#f7844830');
   pool(480+side*416,387,73,89,'#3c8eff28');
   for(let k=0;k<5;k++){
    let u=x+side*(k-2)*36;
    r(u,240,12,155,grad(240,155,'#89d7ff15','#89d7ff00'))
   }
  }
  // Runner with woven brass edging, corner knots and a stitched snow crystal.
  at(480,0,0,1,1,()=>{
   p('M-118 242H118L149 569H-149Z','#0f1024',night,7);
   p('M-118 242H118L149 569H-149Z',grad(239,333,'#421932','#873044','#4d1832'),'#d4985f',2);
   p('M-106 247H106L135 568H-135Z',grad(255,306,'#671c3c','#922a4a','#721e40','#501936'),'#b5734f',1.25);
   both(()=>{
    p('M94 285L116 535 95 555H0',null,'#db876280',1.4);
    for(let j=0;j<10;j++){
     const t=j*29+288;twinkle(117+(t-288)*.094,t,3.1,'#ffc35bb2')
    }
    p('M113 553L126 540 129 554Z','#cd7558')
   });
   at(0,483,0,1,.69,()=>{
    g.save();g.globalAlpha=.52;
    for(let j=0;j<8;j++){
     p('M0 -81L10 -61 0 -65 -10 -61Z','#cc795d');
     p('M-12 -65L-25 -61 -37 -55',null,'#c36756',1.5);g.rotate(tau/8)
    }
    flake(0,0,57,'#ce7657',Math.PI/6);dot(0,0,11,'#9f3647','#dc956a',2);twinkle(0,0,8,'#f4b06e');g.restore()
   })
  });
  g.restore();
  // The jambs frame the two walkable doorways.
  for(let s of [-1,1])at(480,0,0,s,1,()=>{
   for(let [y,h] of [[9,270],[367,207]]){
    plate(437,y,27,h,5,'#251c37',night,3);r(442,y+5,2,h-10,'#895369');
    r(454,y+9,3,h-18,'#4b3453');r(435,y+12,2,h-24,'#d48055');
    for(let t=y+12;t<y+h-4;t+=65)plate(435,t,29,8,2,'#614054','#24192d',1.7)
   }
   for(let y of [272,363]){plate(426,y,39,10,3,'#554060','#0b1024',2);r(432,y+2,24,2,gold)}
   p('M428 398V543L410 560H170',null,'#68455e',1.5);
   p('M425 398V541L408 557H170',null,'#422f4e',1)
  });
  r(36,569,888,12,grad(569,12,'#674261','#2c203e','#171730'));r(37,570,886,1,'#b27765');
  for(let i=0;i<18;i++)r(41+49*i,576,31,1,'#674563')
 }
 function ribbon(x,y,s){
  at(x,y,0,s,s,()=>{
   both(()=>{
    p('M3 1L20 17 13 16 10 23 0 4Z','#aa103b',ink,1.4);
    p('M1 -2Q19 -19 24 -9L23 3Q21 11 1 3Z','#dc2446','#48112a',2);
    p('M4 -2Q19 -17 22 -9L22 -6Q20 -11 4 1Z','#ff8370');p('M4 2L17 -2 21 3 12 5Z','#961831')
   });
   plate(-5,-5,10,11,3,'#ff4052','#60112b',1.7);r(-3,-4,6,2,'#ff9871')
  })
 }
 function branch(x,y,s,a){
  at(x,y,a,s,s,()=>{
   p('M-15 -5L-7 -5 -10 -10 1 -6 1 -11 15 -3 20 0 12 4 15 6 2 6 4 10 -6 6 -12 7 -11 3 -18 2Z','#073c3b','#0d2230',1.1);
   p('M-14 -5L-6 -4 -9 -9 3 -4 1 -9 15 -3 5 -3 8 0 -12 1Z','#208466');
   p('M-12 0L-3 1 4 6 -3 4 -1 7Z','#185d55')
  })
 }
 function canopy(){
  r(14,0,932,18,'#110f24');r(25,9,910,3,'#975e4c');
  for(const [x,w,low] of [[20,191,32],[211,198,25],[551,198,25],[749,191,32]]){
   const y=t=>14+4*t*(1-t)*low;
   for(let i=0;i<=15;i++){const t=i/15;branch(x+t*w,y(t),1.22,(i%2?.32:-.28)+(1-2*t)*.58)}
   for(let i=0;i<11;i++){
    const t=(i+.5)/11,u=x+w*t,v=y(t)+6;
    const big=(i%4===1);line(u,v-5,u,v+(big?9:1),'#c99e54',1.5);
    bead(u,v+(big?13:2),big?5:2.9,lampColors[(i+(x<480?0:1))%5])
   }
  }
  for(const x of [31,210,750,929]){
   line(x,9,x,52,'#bb8c5e',1.6);ribbon(x,20,.94);
   pool(x,64,37,52,'#ffb65d7d');
   at(x,62,0,1,1,()=>{
    p('M0 -17L11 -6 8 9 0 15 -8 9 -11 -6Z','#4b2633',night,2);
    p('M0 -11L7 -5 5 6 0 10 -5 6 -7 -5Z','#ffb648','#f3a761',1.2);
    p('M0 -8L4 -3 3 6 0 8 -3 6 -4 -3Z','#fff5b4');
    p('M-12 -6L0 -16 12 -6Z','#874541',ink,1.4);r(-10,-6,20,2,'#d6984b');dot(0,13,2,gold)
   })
  }
  for(const x of [274,356,604,686]){
   const y=x===356||x===604?83:72;
   line(x,43,x,y-8,'#c6defbbd',1);flake(x,y,10,'#c9efff',.05);dot(x,y-14,1.7,'#fcdfa2')
  }
  for(const x of [406,554]){r(x-2,0,5,42,ink);r(x-1,0,2,40,'#ba7943')}
  // The only location title.
  at(480,40,0,1,.80,()=>{
   oval(0,6,103,33,'#100b2866');
   plate(-106,-27,212,57,13,'#151126',ink,3);
   plate(-104,-27,208,53,12,grad(-27,53,'#fae09a','#a9633d','#ffcf74'),'#422230',2);
   plate(-100,-23,200,45,10,grad(-23,45,'#6a2036','#971f35','#531532'),'#38142e',2.2);
   plate(-96,-19,192,37,8,null,'#c3654e',1.2);
   both(()=>{star(80,0,7);dot(64,0,1.45,'#ed9c66')});
   g.shadowColor='#40122d';g.shadowOffsetY=3;title('МАГАЗИН',0,-1,23,shine,113);g.shadowOffsetY=0;
   both(()=>{branch(15,-26,.79,.14);branch(28,-26,.53,-.16)});
   ribbon(0,-29,.7)
  })
 }
 function staticScene(furniture){
  bulbs=[];g.lineJoin='round';g.lineCap='round';
  r(0,0,960,600,'#090c1c');windowScene();floor();
  for(let i=0;i<2;i++){
   const {x,y,w,h}=furniture[i];pine(x+w/2,y+h-4);
   const b=furniture[i+2],cx=b.x+b.w/2,cy=b.y+b.h;
   oval(cx,cy,52,10,'#060b218a');
   gift(cx+16,cy-12,1.35,i?'#5662c4':'#119084','#fcd058',.02);
   gift(cx-16,cy-1,1.42,i?'#20887c':'#c52655',i?'#82f0f5':'#ffc45a',-.07);
   gift(cx+20,cy+3,.8,i?'#d63050':'#7742ca',i?'#ffe598':'#b2f7ff',.05)
  }
  canopy();
  pool(480,195,190,144,'#975dff40');
  r(47,226,4,29,'#f8bf5648');r(909,226,4,29,'#f8bf5648');
  oval(480,307,163,26,'#0a1024a8')
 }
 function room(t,bounds,doors,furniture,sold,entry){
  const k=cap(Math.round(screen.canvas.width/960),1,2);
  if(!backdrop||backdrop.width!==960*k){
   backdrop=document.createElement('canvas');backdrop.width=960*k;backdrop.height=600*k;
   g=backdrop.getContext('2d');g.scale(k,k);
   try{staticScene(furniture)}finally{g=screen}
  }
  g.save();g.drawImage(backdrop,0,0,960,600);
  g.save();g.beginPath();
  for(const [x,w] of [[76,117],[205,194],[411,138],[561,194],[767,117]])g.rect(x,56,w,151);
  g.clip();
  for(let i=0;i<155;i++){
   const y=54+(i*63.7+t*(10+i%7*2.7))%155;
   const x=61+(i*107.83+t*6)%840+sin(i*42+t*.92)*4;
   if(y<91&&x>372&&x<588)continue;
   dot(x,y,i%5===0?1.45:.83,i%3?'#ccefffaa':'#fffaff')
  }
  g.restore();
  for(let i=0;i<bulbs.length;i++){
   const b=bulbs[i],a=.48+.5*sin(t*2.85-i*.87);
   if(a<.04)continue;g.globalAlpha=a;pool(b.x,b.y,4*b.s,4*b.s,b.c+'af');
   if(a>.92&&b.s>2.4)twinkle(b.x,b.y,b.s*1.5,'#ffffd9')
  }
  g.globalAlpha=1;
  for(let i=0;i<2;i++){
   const x=furniture[i].x+48,y=furniture[i].y-59;
   twinkle(x+3,y-4,4+sin(t*3+i*4)*2.3,'#fffffa')
  }
  // Keep the offer limit visible even before the player reaches a stand.
  at(480,78,0,1,1,()=>{
   const trim=sold?'#79f8cf':'#f9cd7e';
   both(()=>{r(75,-15,4,6,ink);r(76,-15,2,6,'#c2915f')});
   plate(-99,-12,198,24,6,'#160f24',ink,2.4);
   plate(-97,-11,194,21,5,grad(-11,21,sold?'#185052':'#4e2945','#13132e'),trim,1.3);
   both(()=>twinkle(84,0,4.5,trim));
   title(sold?'ПОКУПКА СДЕЛАНА':'ВЫБЕРИ ОДИН ТОВАР',0,0,13,sold?'#aaffe2':shine,153)
  });
  // The shop ends the branch. Continue the wall opposite its only entrance.
  if(entry)at(480,0,0,entry==='w'?1:-1,1,()=>{
   plate(437,280,27,84,3,'#251c37',night,2);
   r(442,283,2,78,'#895369');r(454,283,3,78,'#4b3453');r(435,283,2,78,'#d48055');
   for(const y of [291,347])plate(435,y,29,8,2,'#614054','#24192d',1.7);
   at(450,323,0,1,1,()=>{dot(0,0,12,ink,'#875366',1.6);flake(0,0,8,'#eda376',0)})
  });
  doors();g.restore()
 }
// One merchant controller per shop visit. A sale may outlast the flight of
 // the workshop items, so the gesture clock is independent of item physics.
 const drawCameron=createCameron(screen);
 let gaze,nearby,side,age,reaction;
 function enter(){
  gaze=-.72;nearby=0;side=1;age=0;reaction=null
 }
 function follow(dt,player,selected,center=480,spread=238,middle=1.5){
  const x=cap((player.x-center)/spread,-1,1);
  gaze+=(x-gaze)*(1-Math.exp(-dt*6));
  age+=dt;
  // Let the hand finish lowering before switching sides. Never offer sold stock.
  const next=selected<0||selected===middle?(x<0?-1:1):selected<middle?-1:1;
  const ready=!reaction||age>=(reaction.ok?1.97:1.74);
  if(!nearby&&ready)side=next;
  const show=selected>=0&&side===next&&ready;
  nearby=cap(nearby+dt*(show?2:-3.2))
 }
 function react(ok,index){
  reaction={ok,index,raised:ease(nearby)};
  age=0
 }
 function seller(t,x,y,s,work){
  const wave=range(t,0,.44,1.53,1.95)*(reaction?1-ease(age/.24):1);
  const buy=reaction?.ok?range(age,0,.37,1.47,1.97):0;
  const deny=reaction&&!reaction.ok?range(age,0,.25,1.13,1.74):0;
  const offer=ease(nearby)*(1-wave);
  const raised=buy>0?(1-wave)*Math.max(buy,reaction.raised*(1-ease((age-.37)/.3))):0;
  at(x,y,0,s,s,()=>drawCameron(t,gaze,age,{wave,offer,buy,deny,side,raised},work?.foreground))
 }
 // Counter-spaced puppet. The shoulder girdle and the screen move independently;
 // sleeves are positioned by the two endpoints of each segment.
 function createCameron(g){
  const K='#0b0c1a',L='#aeb2cc';
  const {PI,sin,cos,hypot,atan2}=Math;
  const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const paths=new Map();
  function draw(P,c,s,w){
   if(c){g.fillStyle=c;g.fill(P)}
   if(s){g.lineWidth=w||1;g.strokeStyle=s;g.stroke(P)}
  }
  function p(d,c,s,w){
   let a=paths.get(d);if(!a){a=new Path2D(d);paths.set(d,a)}
   draw(a,c,s,w)
  }
  function loc(x,y,ang,sx,sy,fn){
   g.save();g.translate(x,y);if(ang)g.rotate(ang);g.scale(sx,sy);fn();g.restore()
  }
  const pair=fn=>{for(let d of [-1,1])loc(0,0,0,d,1,()=>fn(d))};
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function l(x,y,X,Y,c,w){g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.stroke()}
  function disc(x,y,w,h,c,s,n){let a=new Path2D();a.ellipse(x,y,w,h,0,0,PI*2);draw(a,c,s,n)}
  function grad(x,y,X,Y,...colors){
   const a=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
  }
  function glow(x,y,w,h,c){
   loc(x,y,0,w,h,()=>{
    let a=g.createRadialGradient(0,0,0,0,0,1);
    a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');rect(-1,-1,2,2,a)
   })
  }
  function star(x,y,s,c,angle=0){loc(x,y,angle,s,s,()=>p('M0 -1L.154 -.19 .85 0 .154 .19 0 1 -.154 .19 -.85 0 -.154 -.19Z',c))}
  const ivory={base:'#f3f4ff',light:'#fff',side:'#b4b9da',dark:'#7e81ab',shadow:'#64688b',lapel:'#ffffff',seam:'#676e99',shirt:'#c6b9ec',accent:'#564a98'};
  function tailoring(S,b){
   // Thin graphite collar, pressed shirt and continuous tie.
   rect(-6,-76,12,17,K);rect(-4.2,-75,8.4,13,'#3e435d');rect(-3,-72,2,9,'#6c7092');
   p('M-11 -67L-24 -63 -25 -48 -21 -21 -22 7H22L21 -21 25 -48 24 -63 11 -67Z',S.base,K,2);
   p('M-12 -66L-4 -67H4L12 -66 7 -3 0 5 -7 -3Z',S.shirt,K,1);
   pair(d=>{
    p('M24 -60L20 -33 18 -25 16 -17 14 4H21L20 -20 23 -43Z',S.side);
    p('M22 -61L16 -30 13 -3 9 3H13L17 -21Z',d===1?S.light:S.side);
    p('M9 -68L0 -63 6 -53 13 -61Z','#f8f6ff',K,1.15);
    p('M9 -66L3 -62 6 -57 5 -62Z','#c0c2df')
   });
   p('M-4 -60L0 -63 4 -60 2.2 -54H-2.2Z','#171627',K,1.05);
   p('M-2.5 -60L0 -62 2 -60 0 -57Z','#48455d');
   loc(0,-54,b*.008,1,1,()=>{
    p('M-2.1 -1H2.1L3.8 40 0 47 -3.8 40Z','#151521','#090918',1.2);
    p('M-1 -1L-1.8 39 0 44 .15 24Z','#29293b');
    p('M-3.4 18H3.4V20H-3.4Z','#acb3ce','#1b1e36',.5);rect(-3,18.1,4,.6,'#ffffff')
   });
   pair(()=>{
    // Natural notch, continuous sloping shoulder, no separate shoulder armour.
    p('M9 -68L23 -63 19 -54 14 -56 18 -51 4 -7 7 -41Z',S.lapel,S.seam,1.15);
    p('M9 -68L16 -64 19 -59 10 -61Z',S.light);
    p('M15 -49L6 -17 10 -43Z',S.side);
    p('M14 -56L21 -52 23 -59 19 -54Z',S.side);
    p('M7 -41L4 -7',null,S.dark,.7);
    p('M21 -15L12 -13',null,S.seam,.95)
   });
   p('M11 -31L14 -35 16 -33 20 -35 19 -31Z','#7452ef',K,.65);
   p('M10 -30L20 -32',null,'#3a395f',1.7);
   p('M11 -29L20 -31',null,S.light,.6);
   // Discreet pair of enamel pins.
   loc(-13,-48,.2,1,1,()=>{
    p('M0 -3L2.3 0 0 3 -2.3 0Z','#3f346a',K,.65);
    p('M0 -2L1.4 0 0 2 -1.4 0Z','#9983ff');p('M0 -2V.5L-1.4 0Z','#fbffff')
   })
  }
  function winterHat(t,tilt,nod,shake,look){
   // The band is fixed to the bezel. Only the folded end and bobble swing.
   const sway=.042*sin(2.6*t-.63)-tilt*.93-.042*shake+.012*nod;
   loc(look*.6,-20,-.039,1,1,()=>{
    p('M-25 -4Q-23 -15 -12 -20Q-4 -24 7 -23Q11 -23 15 -21L20 -13 23 -4Z',
      grad(-9,-24,0,-2,'#ff4856','#e92240','#b71535'),K,1.94);
    p('M-23 -6Q-21 -16 -8 -20L1 -21Q-12 -16 -16 -7Z','#ff6464');
    p('M-18 -14Q-13 -19 -5 -20L-12 -17Z','#ffaca0');
    p('M-22 -6Q-10 -8 -6 -14L-9 -8Q5 -12 10 -19L19 -13 21 -3Z','#c81339');
    loc(15,-21,sway,1,1,()=>loc(0,5,0,1,1,()=>{
     p('M-5 -5Q4 -6 10 2Q16 8 18 17L10 16Q8 8 3 6L-6 3Z',
       grad(0,-6,13,16,'#f72e46','#cd1235','#9e0b31'));
     p('M0 -5Q8 -3 12 5Q16 11 18 17L10 16Q7 9 3 6L-5 3',null,K,1.85);
     p('M-1 -2Q8 0 14 11L7 5Z','#ff535c');
     p('M-2 1L6 6 9 12 1 6Z','#92102d')
    }));
    // A narrow, curved white cuff leaves the glass completely clear.
    p('M-28 -4Q-16 -10 7 -8Q18 -8 25 -5L26 -3 26 2Q24 4 20 3Q0 0 -22 4L-27 3 -29 1Z',
      grad(0,-7,0,3,'#ffffff','#f8f8ff','#bcc3e5'),K,1.8);
    p('M-27 -.2L-22 -1Q-13 -4 1 -3L-4 -1Q8 -2 20 0L24 -1 24 1Q9 -1 -3 0L-23 2Z','#d4dbf6');
    p('M-23 -4Q-8 -8 9 -6L15 -5Q-7 -6 -23 -3Z','#fff');
    loc(-17,-2,.14,1,1,()=>{
     p('M0 -4.5L1.45 -1.4 4.5 0 1.4 1.4 0 4.5 -1.4 1.4 -4.5 0 -1.4 -1.4Z','#ffda85','#4c3041',.83);
     p('M0 -2L1.45 0 0 2 -1.45 0Z','#7d53ee');p('M0 -2L0 0H-1.45Z','#fffdff')
    });
    loc(29.6-23*sway,1.9+14*sway+.34*cos(t*2.6-.5),sway*.56,1,1,()=>{
     p('M-6 -2Q-6 -5 -3 -5.5Q-.5 -8 2 -6Q5 -6 6 -3Q8 0 6 2Q6 5 3 5.5Q0 8 -3 6Q-6 6 -6 3Q-8 1 -6 -2Z',
       '#c9ceec',K,1.65);
     p('M-5 2Q-7 0 -5 -2Q-5 -5 -2 -4.6Q0 -7 2 -5Q5 -5 5 -2Q7 1 4.5 2L3 1Q2 4 -1 3L-2 2Q-4 4 -5 2Z','#fff')
    })
   })
  }
  function tv(t,look,tilt,b,nod,shake,offer,deny,yes,wave,down){
   const turn=look*1.75+shake,dy=-90+b+nod;
   loc(turn,dy,tilt,1,1,()=>{
    // The antenna tilt trails head motion. The monitor remains rectangular.
    pair(d=>{
     const v=28+sin(2.9*t+d*.48)*.18-d*(tilt*9+shake*.42);
     l(11,-18,v,-43,K,3.25);l(11,-18,v,-43,'#727792',1.58);
     loc(v,-43,d*.06+.30,1,1,()=>{
      glow(0,0,6.2,6.2,'#694dff85');rect(-3.15,-3.35,6.3,6.7,K);
      rect(-2.2,-2.4,4.4,4.8,'#4222f1');rect(-2.1,-2.25,4.1,.95,'#9987ff')
     })
    });
    p('M-9 -19V-22H9V-19Z','#545367',K,1.65);
    // Side wall is visible on the trailing edge when tracking the buyer.
    const depth=look*2.55+shake*.22;
    loc(-depth*.55,0,0,1,1,()=>{
     p('M-27 -20H27L28 -18V17L26 20H-26L-28 17V-18Z','#232535',K,2.05);
     if(Math.abs(look)>.29)loc(-Math.sign(look)*26,0,0,1,1,()=>{
      for(let i=0;i<5;i++)rect(-1,-7+i*3,2,1.25,K)
     })
    });
    loc(depth*.55,down*.42,0,1-Math.abs(look)*.028,1,()=>{
     p('M-26 -20H26L27.5 -18V18L26 20H-26L-27.5 18V-18Z',grad(0,-20,0,20,'#636578','#414355','#292b3a'),K,1.9);
     p('M-25 -18.9H25L23 -17.4H-24Z','#9296a8');
     p('M-26 -17V15L-24 17V-15Z','#555c73');
     p('M-24.5 -16H24.5V15.6H-24.5Z','#070813','#1e1f31',1.4);
     g.save();g.beginPath();g.rect(-23.8,-15.4,47.6,30.4);g.clip();
     rect(-24,-16,48,32,grad(0,-16,1,16,'#090b17','#04040b','#050612'));
     const off=look*2;
     loc(off,0,0,1,1,()=>{
      p('M-32 -16H-10L-25 13H-32ZM-7 -16H-4L-21 16H-24Z','#8c9eff0c');
      p('M12 -16H29L19 3H4Z','#6b85ff06')
     });
     const phase=(t+1.6)%4.26;
     const blink=ease((Math.abs(phase-2.78)-.018)/.089);
     const blink2=ease((Math.abs(phase-3.07)-.013)/.095);
     const opened=(.09+.91*Math.min(blink,blink2+.05))*(1-.26*deny-.15*yes);
     const eyeX=look*2.8+shake*.38;
     const color=deny>.48?'#9558ff':yes>.25?'#547aff':'#4920ff';
     for(const d of [-1,1]){
      const y=-2.55+down*1.8+nod*.18+(d<0?0:wave*-.7);
      loc(eyeX+9.35*d,y,0,1,1,()=>{
       glow(0,0,10,10*opened+.3,color+'7e');
       const h=9.85*opened;
       rect(-4.72,-h/2,9.44,h,grad(0,-h/2,0,h/2,deny>.3?'#aa6fff':yes>.3?'#8189ff':'#6849ff',color,'#3413ed'));
       rect(-4.3,-h/2+.18,8.6,Math.min(.65,h*.27),'#b2acff99')
      })
     }
     for(let i=-14;i<15;i+=1.25)rect(-24,i,48,.19,'#8196ff12');
     const mouth=5.25+wave*1.2-1.25*deny;
     loc(eyeX*.75,9.15+down*.62,0,1,1,()=>{
      if(yes>.05||wave>.04){
       const y=.94*yes+wave*.64;
       g.beginPath();g.moveTo(-mouth,-y);g.lineTo(-mouth+2,.3);g.lineTo(mouth-2,.3);g.lineTo(mouth,-y);
       g.strokeStyle='#f7f4ff';g.lineWidth=1.8;g.stroke()
      }else rect(-mouth,-.83,mouth*2,1.7,'#eeeafa')
     });
     const sweep=((t+5.5)%8)*14-31;
     if(sweep<19)rect(-24,sweep,48,2,grad(0,sweep,0,sweep+2,'#7751ff00','#8e78ff12'));
     g.restore();rivet(-22,17.45);rivet(22,17.45);
     rect(14,17.04,4,.9,'#8c76ff')
    });
    winterHat(t,tilt,nod,shake,look)
   })
  }
  function rivet(x,y){disc(x,y,.8,.8,'#171629');rect(x-.5,y-.4,1,.45,'#878ba8')}
  // Resolve the arm in its own outward-facing space. Rotate the forearm
  // through the outside of the elbow so it never folds across the display.
  function arm(S,d,breath,motion,t){
   const {wave,offer,buy,side,raised}=motion;
   const hi=d<0?wave:0,show=d===side?Math.max(offer,raised):0,up=hi+show;
   const A=[21,-59+breath],a=.49+hi*.74+show*.23+sin(t*2.2+d)*.009;
   const B=[A[0]+Math.sin(a)*32,A[1]+Math.cos(a)*32];
   const q=hi*(2.87+.09*sin(t*11))+show*(1.97+.04*sin(t*2.6));
   const restX=d===1?32:27,restY=-3;
   const length=hypot(restX-B[0],restY-B[1]);
   const rot=atan2(restX-B[0],restY-B[1])*(1-up)+q;
   const R=length+(29-length)*up;
   const C=[B[0]+R*sin(rot),B[1]+R*cos(rot)];
   const glove='#202132',lit='#393c50',ed='#0b0b15';
   function piece(U,V,fore){
    const dx=V[0]-U[0],dy=V[1]-U[1];
    loc(U[0],U[1],-atan2(dx,dy),1,hypot(dx,dy)/30,()=>{
     if(!fore){
      p('M-5 -5Q.5 -7 6 -4L7 5 6 19 7 27 4 32 -5 32 -7 28 -6 20 -8 1Z',S.base,K,1.92);
      p('M4 -4L6 5 5 18 6 26 3 29 2 13Z',S.side);
      p('M-5 1L2 -3 4 6 -1 16 -5 20Z',S.light);
      p('M-6 19L1 28 -5 25Z',S.dark);
      p('M-5 24L4 28 6 26 4 30 -5 30Z',S.side)
     }else{
      p('M-6 -.5L-3 -3 5 -2 7 3 6 14 6.5 24 5 30 -5 30 -6 19 -7 7Z',S.base,K,1.85);
      p('M6 3L5 23 2 23 3 10 1 5 -1 2Z',S.side);
      p('M-5 2L-1 7 0 20 -4 21Z',S.light);
      p('M-6 3L1 .4 5 2',null,S.dark,.75);
      p('M-6 22L6 21.2 6.2 27.6 -5.7 28Z','#e8ebff',K,1.1);
      p('M-5 23L2 22.7 -1 26H-5Z','#fff');
      p('M3.4 22L5.4 22V27H4Z','#aab1d2');
      p('M2 24.7L3.5 23 5 24.5 3.5 26Z','#7363eb',K,.45)
     }
    })
   }
   function sleeve(){
    loc(0,0,0,d,1,()=>{
     piece(A,B,false);
     disc(...B,5.35,5.35,S.side,K,1.35);
     piece(B,C,true)
    })
   }
   function rest(){
    p('M-5 -3H5L9 2 9 6 7 8H-5L-9 5V0Z',glove,ed,1.7);
    p('M-7 1L-4 -2H3L6 0 5 2 -4 2Z',lit);
    p('M-6 0L-4 -2H3L-1 -.6Z','#5d6075');
    p('M-6 1L-10 2 -11 5 -9 6 -5 4Z',glove,ed,1.1);
    for(let j=0;j<4;j++){
     const x=-5+j*3.4,h=5.7-[.55,0,.4,1.35][j];
     loc(x,2.2,0,1,h/5.7,()=>{
      p('M-.7 .6L1 -.2H2L3 1V4L2 5.7H-.4L-1 4Z',glove,ed,.92);
      p('M-.2 1L.7 .5H1.7L2.2 1.6H0Z','#42465b')
     })
    }
   }
   function open(){
    p('M-6 2L-7 -9 -3 -12H7L7 -2 4 2Z',glove,ed,1.55);
    p('M-6 -9L-10 -13 -12 -11 -10 -6 -6 -2Z',lit,ed,1.55);
    for(let j=0;j<4;j++){
     loc(-4.8+j*3.4,-9,(j-1.5)*.093,1,[.93,1,.97,.74][j],()=>{
      p('M-1.55 0L-1.55 -8 -.4 -9.5 1 -9.5 1.8 -8V0Z',glove,ed,1.12);
      rect(-1.12,-7.9,1.2,5.35,lit)
     })
    }
    p('M-5 -8H5L4 -4 -1 -1 -5 -4Z',lit);
    p('M-5 -7L0 -5 4 -7',null,'#525972',1)
   }
   function palm(){
    p('M-4 -2L0 -6 4 -6 7 -10 10 -9 10 -5 6 0Z',glove,ed,1.25);
    p('M-4 -3L4 -4 10 -4 15 -8Q17.5 -9 18 -6.5L14 -1 9 2.5 -1 4 -4 3Z',glove,ed,1.5);
    p('M6 -3L11 -3 16 -7 13 -3 9 -.4 3 0 -1 -1Z','#44465e');
    p('M-3 -2L-4 -8 -2 -9 1 -5 6 -4 1 -1Z',lit,ed,1.2);
    p('M7 1L11 0 16 -4',null,ed,1.2)
   }
   function hand(){
    loc(0,0,0,d,1,()=>{
     if(up<.3){g.save();g.globalAlpha*=1-up/.3;disc(C[0],5.8,12,2.55,'#0507198c');g.restore()}
     loc(C[0],C[1],0,1,1,()=>{
      disc(0,0,5.3,4.15,glove,K,1);
      const unfold=ease((up-.43)/.34);
      const k=hi?(sin(t*10.6)*.27+.08)*unfold+.7*hi*(1-unfold):-.03*show-.6*show*(1-unfold);
      if(up<.44){
       const curl=ease(up/.44);
       loc(0,0,k,1-.24*curl,1-.36*curl,rest)
      }else if(hi){
       loc(0,0,k,1,.31+.69*unfold,open)
      }else{
       loc(0,0,k,.36+.64*unfold,.73+.27*unfold,palm)
      }
      if(show>.55){
       const strength=ease((show-.55)/.42);
       g.save();g.globalAlpha*=strength;
       relic(t,8,-10-strength*(19+2*sin(t*3.2)),strength,buy>.1);g.restore()
      }
     })
    })
   }
   return {sleeve,hand}
  }
  function relic(t,x,y,s,bought){
   loc(x,y,0,s,s,()=>{
    const bright=bought?'#52f9ff':'#b198ff';
    glow(0,0,26,24,bought?'#3edbffa3':'#9851ffa3');
    disc(0,17,12,2.5,null,bright+'ba',.52);
    if(bought){
     loc(0,0,.075*sin(t*3),.65+.35*Math.cos(t*4)**2,1,()=>{
      p('M-5 -9H5L9 -5V5L5 9H-5L-9 5V-5Z','#15659d','#08122b',2);
      p('M-4 -7H4L7 -4V4L4 7H-4L-7 4V-4Z','#1586bc','#66f6ff',1.5);
      p('M0 -5L5 0 0 5 -5 0Z','#54f9ff');p('M0 -5L-5 0 0 1Z','#fff')
     })
    }else{
     loc(0,0,.06*sin(2*t),1,1,()=>{
      p('M0 -14L9 -3 0 13 -9 -3Z','#7634ee','#311b79',1.4);
      p('M0 -14L-9 -3 -3 -2Z','#edecff');p('M0 -14L-3 -2 3 -3Z','#c9acff');
      p('M0 -14L3 -3H9Z','#a074ff');p('M-9 -3L-3 -2 0 13Z','#5130dd');
      p('M-3 -2L3 -3 0 13Z','#8258fb');
      p('M0 -14L9 -3 0 13 -9 -3Z',null,'#f7deff',.8);
      p('M-9 -3L-3 -2 9 -3',null,'#f8f2ff',.8)
     })
    }
    for(let j=0;j<5;j++){
     const a=t*1.6+j*PI*.4;
     star(15*cos(a),12*sin(a),1.65+.9*cos(4*t+j),'#e4f5ff')
    }
    star(-4,-6,2.4+sin(t*5),'#fff')
   })
  }
  return function drawCameron(t,look,age,motion,foreground){
   g.lineJoin='round';g.lineCap='round';
   const {wave,offer,buy,deny,side}=motion;
   const S=ivory;
   const breathe=.48*sin(t*2.58-.42);
   const nod=buy*(1.16-1.8*cos(age*5.85))+.68*wave*sin(age*6.15);
   const shake=deny*1.9*sin(age*13);
   const turn=clamp(look+side*(offer*.52+buy*.25)+wave*-.19+shake*.15,-1,1);
   const tilt=turn*.026-.035*wave+.019*shake;
   const arms=[-1,1].map(d=>arm(S,d,breathe,motion,t));
   // The workshop paints its own desk between the two passes.
   if(foreground!==true){
    loc(0,breathe,0,1,1,()=>tailoring(S,breathe));
    arms.forEach(a=>a.sleeve());
    tv(t,turn,tilt,breathe,nod,shake,offer,deny,buy,wave,offer+buy*.5);
    if(foreground==null)counter()
   }
   if(foreground!==false)arms.forEach(a=>a.hand())
  }
 }
 function retrieve(x,y,X,Y,t){
  // Recalled stock travels in a violet trail, with no second pair of arms.
  g.save();g.lineCap='round';g.globalAlpha*=Math.min(1,t*5);
  const dx=X-x,dy=Y-y;
  for(let i=0;i<6;i++){
   const u=(i/6+t*1.8)%1;
   twinkle(x+dx*u+sin(u*9+t*5)*5,y+dy*u,2+2*sin(Math.PI*u),i%2?'#dd96ff':'#fff')
  }
  g.restore()
 }
function counter(){
  // The fingertips rest at y=0; the front band sits below the cuffs.
  plate(-114,-3,228,55,6,grad(0,50,'#54273f','#321934','#22162f'),ink,3);
  plate(-108,10,216,35,5,'#512239','#b16a4c',1.4);
  for(const i of [-1,1]){
   at(0,0,0,i,1,()=>{
    plate(8,14,91,27,4,grad(14,27,'#421630','#732d43'), '#bd6751',1.1);
    plate(102,9,7,37,2,'#b26947',ink,1);r(103,11,2,30,'#ffdc7d');
    p('M16 26Q56 55 100 23',null,'#31112a',4);
    p('M16 26Q56 55 100 23',null,'#ffd174',1.4)
   })
  }
  plate(-120,-6,240,16,4,'#35172f',ink,2.6);
  plate(-119,-6,238,9,3,grad(-6,9,'#ffe4a6','#ac6143','#733343'),'#4f2334',1);
  r(-115,5,230,1.6,'#ffb561');
  both(()=>{
   for(let i=0;i<8;i++){
    const t=i/7;branch(9+96*t,12+13*4*t*(1-t),.72,(1-2*t)*.6)
   }
   for(let i=0;i<7;i++){
    const t=i/6,x=13+89*t,y=16+11*4*t*(1-t);
    dot(x,y,i%2?2.1:3,i%2?'#ffe493':'#ed3155','#561825',.8);dot(x-.7,y-.9,.95,'#fff4bd')
   }
   twinkle(57,36,4,shine)
  });
  ribbon(0,16,.84);
  pool(0,34,20,17,'#ffb04580');star(0,32,7);
  // A tiny service bell on one end, a striped parcel on the other.
  at(96,-5,0,1,1,()=>{
   oval(0,1,12,2,ink);plate(-10,-2,20,3,1,'#8b5042',ink,1.6);
   dot(0,-12,2,gold,ink,1.4);
   p('M-8 -2Q-9 -10 0 -10Q9 -10 8 -2Z',grad(-10,8,shine,'#ffaa31','#ae5327'),ink,1.5);
   p('M-5 -5Q-5 -8 -2 -8',null,shine,1.7)
  });
  gift(-96,-4,.64,'#cf2e56','#ffd179',-.08)
 }
 function stand(x,y,w,h,i,on,price,t,idx,drawArtifact,bought){
  const chosen=bought===i,closed=bought>=0;
  if(closed)on=false;
  const available=price!=null,edge=chosen?'#68f3cf':on?ice:available?'#eeae63':'#5b597c';
  const start=on?2.2:1.3;
  at(x,y,0,1,1,()=>{
   g.lineJoin='round';g.lineCap='round';
   oval(0,h+1,w*.68,8,'#0909269e');
   if(on)pool(0,39,71,79,'#26d3ff4b');
   plate(-w/2,1,w,h-1,6,grad(0,h,'#353658','#1c1d3f','#15152f'),ink,3);
   plate(-w/2+2,1,w-4,h-5,5,null,on?'#53e7ff':'#685073',start);
   plate(-29,3,58,44,4,grad(4,42,on?'#23507c':'#463460','#171633'),ink,1.4);
   plate(-30,55,60,22,5,'#18152e',on?'#559ab9':'#5a4057',1.2);
   both(()=>{
    p('M24 52H32V74L25 79H16L23 72Z',on?'#3085ad':'#663753',ink,1.4);
    p('M25 55H30V71L25 75Z',edge);
    p('M31 33V4L26 -1H16',null,edge,start)
   });
   plate(-34,41,68,12,3,'#342742',ink,2.1);
   r(-30,43,60,2,edge);r(-28,48,56,1.65,'#8c5b52');
   plate(-33,h-8,66,8,3,'#39324e',ink,2);
   r(-27,h-7,54,1.7,edge);
   if(chosen){
    pool(0,21,38,38,'#41f4b45c');
    dot(0,22,14,'#163746',edge,1.6);
    p('M-8 22L-2 28 8 16',null,'#b4ffe1',3.6);
    title('КУПЛЕНО',0,66,10,edge,43)
   }else if(closed){
    p('M-7 21V15C-7 6 7 6 7 15V21',null,'#9594b4',3);
    plate(-11,18,22,16,3,'#454565','#9294b1',1.5);
    dot(0,24,2.4,'#191a36');r(-1,25,2,5,'#191a36');
    r(-7,65,14,2,'#777999')
   }else if(available){
    const bob=sin(t*2.45+i*1.87),dy=10+2.45*bob-(on?5.5:0);
    pool(0,19,40,42,on?'#51dfff90':'#ba7eff7d');
    oval(0,38,23,4.3,'#120d2c',on?'#8af6ff':'#8869cf',1.1);
    oval(0,38,15-bob,2,'#5d4c9d');oval(0,38,9,1,on?'#8affff':'#c5a0ff');
    for(let j=0;j<4;j++){
     const a=(t*.62+i*.21+j*.28)%1;
     twinkle((j%2?1:-1)*(20+cos(j*4+t)*4),33-a*41,2.1*sin(Math.PI*a),on?ice:'#fff5b1')
    }
    if(on){
     at(0,dy-34,0,1,1,()=>p('M-8 -4L0 1 8 -4',null,ice,2.8))
    }
    const size=idx===4?.46:idx===9?.65:idx===13?.67:idx===11?.71:idx===19?.61:.70;
    g.save();g.shadowColor=on?'#85feff':'#966aff';g.shadowBlur=4;
    drawArtifact(idx,0,dy,size*(on?1.075:1));g.restore();
    const num=String(price);
    title(num,-8,66,15,on?'#fff':shine,24);token(10,65.5,.88)
   }else{
    flake(0,11,12,'#696997');p('M-8 27L-2 32 8 22',null,'#869ebf',2.6);
    title('НЕТ',0,66,11,'#9290b4',38)
   }
   if(reaction?.ok&&reaction.index===i&&age<.84){
    for(let j=0;j<13;j++){
     const f=cap(age/.84),d=j*2.4,R=(27+j%4*7)*Math.sqrt(f);
     twinkle(R*cos(d),8+R*sin(d)-34*f+26*f*f,5*(1-f),[shine,ice,'#ff82af'][j%3])
    }
   }
  })
 }
 function ui(i,x,name,lines,cost,prompt,note,left,mobile,purchase){
  if(i<0)return;
  const denied=left>0&&reaction?.index===i&&!reaction.ok;
  const feedback=!!purchase||denied;
  const w=mobile?596:428,n=Math.max(lines.length,1);
  const h=name?(mobile?85+20*n:84+16*n):58;
  const y=Math.min(472,589-h);
  if(mobile)x=480;
  const accent=purchase?'#9bffdc':denied?'#ff9389':name?'#d39a69':'#777894';
  at(x,y,0,1,1,()=>{
   g.lineCap='round';g.lineJoin='round';
   plate(-w/2-2,1,w+4,h+3,10,'#05091ac7');
   plate(-w/2,0,w,h,9,grad(0,h,'#271e42f8','#0b1127fb'),ink,2);
   plate(-w/2+3,3,w-6,h-6,7,null,accent,1.25);
   both(()=>{twinkle(w/2-20,20,4.5,feedback?accent:name?gold:'#9093ac')});
   if(!name){
    title(purchase?'КУПЛЕНО · '+purchase:'НЕТ В НАЛИЧИИ',0,29,mobile?19:15,purchase?accent:'#bbb8d4',w-66);return
   }
   title(name,0,22,mobile?21:17,shine,w-66);
   lines.forEach((l,n)=>title(l,0,45+n*(mobile?20:16),mobile?17:13,'#f5eeff',w-38,FM));
   r(-w/2+26,h-39,w-52,1,'#554161');
   const s=cost%10===1&&cost!==11?'ТОКЕН':cost%10>=2&&cost%10<=4&&(cost<12||cost>14)?'ТОКЕНА':'ТОКЕНОВ';
   token(mobile?-162:-114,h-21,mobile?1.22:.97);title(cost+' '+s,mobile?-82:-55,h-20,mobile?17:13,ice,mobile?132:94);
   r(3,h-30,1,17,'#725878');title(denied?note:prompt,mobile?139:104,h-20,mobile?17:13,denied?accent:'#bafea0',mobile?249:175)
  })
 }
 return {enter,follow,react,room,seller,stand,ui,retrieve}
}
