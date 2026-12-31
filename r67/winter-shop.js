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
   at(408,323,0,1,1,()=>{
    for(let k=0;k<2;k++)at(-k*11,0,0,1,1,()=>p('M-6 -9L2 0 -6 9',null,s>0?'#c4fa706b':'#728adb30',3))
   });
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
  at(480,56,0,1,1,()=>{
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
 function room(t,bounds,doors,furniture){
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
  doors();g.restore()
 }
// Local axes for the puppet meet at the centre of the countertop.
 // Hands and sleeves share the same animated elbow and wrist positions.
 let gaze=0,nearby=0,focus=-1,reaction=null,age=0;
 function enter(){gaze=-.72;nearby=0;reaction=null;focus=-1;age=0}
 function follow(dt,player,selected){
  const x=cap((player.x-480)/238,-1,1);
  gaze+=(x-gaze)*(1-Math.exp(-dt*6));
  nearby+=((selected>=0?1:0)-nearby)*(1-Math.exp(-dt*8));
  if(selected>=0)focus=selected;
  age+=dt
 }
 function react(ok,index){reaction={ok,index};age=0}
 function holly(x,y,s){
  at(x,y,-.22,s,s,()=>{
   p('M0 1L-9 2 -8 -1 -14 -4 -7 -5 -6 -8 0 -4 4 -13 6 -9 10 -10 9 -5 12 -4 3 1Z','#0d8f6c',ink,1.5);
   p('M-11 -4L-3 -2 0 0M3 -2L7 -8',null,'#51e89c',1.2);
   for(const [u,v] of [[-3,1],[2,-2],[3,3]]){dot(u,v,3,'#e62549','#761234',1);dot(u-1,v-1,1,'#ffd197')}
  })
 }
 function coat(t,breathe){
  at(0,breathe,0,1,1,()=>{
   plate(-11,-63,22,23,3,'#262142',ink,3);
   r(-8,-55,16,4,'#7779ac');
   p('M-22 -49L-10 -54 0 -49 10 -54 22 -49 29 -41 22 -2 18 9H-18L-22 -2 -29 -41Z','#eaf4ff',ink,3);
   p('M-12 -49L0 -51 12 -49 10 -23 0 2 -10 -23Z','#b5b5f6',ink,1.5);
   p('M-9 -53L0 -48 -6 -40 -14 -48ZM9 -53L0 -48 6 -40 14 -48Z','#ffffff',ink,1.6);
   p('M-5 -44L0 -48 5 -44 2.8 -38 6 -21 0 -10 -6 -21 -2.8 -38Z','#392059',ink,2.3);
   p('M0 -46L3 -43 1 -40 -2 -41ZM0 -37L3 -21 0 -17Z','#9865ef');
   p('M-4 -29L4 -31 4 -28 -4 -26Z',gold,ink,1);
   both(()=>{
    p('M22 -45L25 -29 19 -6 17 1H4L12 -22Z','#aeb0dd');
    p('M10 -54L22 -46 15 -39 20 -35 2 -5 9 -42Z','#f9fcff',ink,1.7);
    p('M18 -35L10 -30 4 -13Z','#a4b3e7');
    p('M11 -51L18 -46 14 -42 9 -48Z','#e3ddff')
   });
   p('M9 -21L20 -23 20 -20 9 -18Z','#312854');holly(17,-30,.52);
   dot(0,-5,1.9,gold,ink,1.3)
  })
 }
 function monitor(t,look,lift,tilt,happy,no,wave,aim){
  at(look*3.8,-77+lift,tilt,1,1,()=>{
   // The two tipped aerials are part of the head rig, behind the hat.
   both(d=>{
    const dx=sin(t*3.25+d)*1.3-tilt*11;
    line(14,-16,33+dx,-47,ink,4.7);line(14,-16,33+dx,-47,'#a7afd6',1.9);
    at(33+dx,-47,.4,1,1,()=>{
     pool(0,0,11,11,'#9684ff9a');plate(-3.9,-4.4,7.8,8.8,1.4,'#703bff',ink,2);
     r(-2.7,-3.6,4.5,4.2,'#beb8ff')
    });
    plate(24,-12,7,25,2,'#343568',ink,2.4);r(27,-8,2,15,'#a392fb');r(27,0,2,4,'#f1dfff')
   });
   plate(-27,-21,54,44,6,'#19152f',ink,3.6);
   plate(-27,-22,54,42,5,grad(-22,42,'#eeebff','#8587ba','#454168'),ink,2.7);
   plate(-23,-18,46,33,3,'#19172f','#c9d0ff',1.05);
   const turn=look*1.6;
   at(turn,0,0,1,1,()=>{
    plate(-22.5,-17.7,45,32,3,grad(-18,34,'#182355','#070928','#12103d'),ink,2.4);
    p('M-20 -14H3L-19 -5Z','#96e8ff17');p('M20 10H7L20 4Z','#937aff16');
    const blink=Math.min((t+1.4)%3.45,3.45-(t+1.4)%3.45);
    const open=.07+.93*ease((blink-.03)/.105);
    const tone=no>.32?'#ffb454':happy>.3?'#6cffe6':'#7668ff';
    for(const side of [-1,1]){
     at(side*9.3+look*2,-4.35+aim*1.45,0,1,1,()=>{
      pool(0,0,12,14,tone+'87');
      if(happy>.32||wave>.47){
       p('M-4.5 1L-1 -3.2H1L4.5 1',null,tone,3.6);
       p('M-4.5 1L-1 -3.2H1L4.5 1',null,'#dcffff',1.15)
      }else if(no>.32){
       line(-4,side*-1.6,4,side*1.6,tone,3)
      }else{
       at(0,0,0,1,open,()=>{
        plate(-4.35,-5.3,8.7,10.6,1.1,grad(-5.3,10.6,'#b5dfff','#6556ff','#4324ff'),'#b7a8ff',.7);
        r(-3,-4.1,4,2,'#f1ffff')
       })
      }
     })
    }
    at(look*1.5,6.25,0,1,1,()=>{
     if(happy>.32||wave>.47)p('M-6 -1L-3 2H3L6 -1',null,'#f5f6ff',1.95);
     else if(no>.3)p('M-5 1L-2 -1H2L5 1',null,'#ffd1b3',1.8);
     else plate(-4.6,-1.05,9.2,2.1,.5,'#f5faff')
    })
   });
   r(-15,17.1,13,1.25,'#211f43');r(12,16.6,3.5,1.5,'#5af6ff');r(17,16.6,2,1.5,gold);
   // Folded velvet cap, stitched edge and pendulous pompom.
   at(-1,-18,-.083,1,1,()=>{
    p('M-24 0Q-23 -21 -6 -26Q12 -33 23 -19L33 3 20 -4 16 3Z','#d31d46',ink,2.6);
    p('M-23 -5Q-19 -23 -5 -25L9 -26 3 -21Q-12 -22 -15 -5Z','#ff4c55');
    p('M8 -21Q18 -17 20 -5L25 -1 18 -3Q15 -8 1 -9L12 -12Z','#931438');
    p('M-25 -7Q-12 -11 19 -7L24 -5 24 2 19 4Q2 1 -22 4L-27 2 -27 -4Z','#d1d9fd',ink,2.35);
    p('M-25 -5L-13 -8 2 -7 20 -5 22 -2 5 -3 -14 -3 -25 0Z','#fff');
    holly(-17,-4,.55);
    at(32+sin(t*3)*.75-tilt*9,3+cos(t*2.7),0,1,1,()=>{
     p('M-7 0L-6 -5 -2 -7 2 -6 6 -4 7 1 5 6 -1 7 -6 5Z','#cbd5ff',ink,2.1);
     dot(-.6,-1.2,5,'#fff')
    })
   })
  })
 }
 function glove(open,show){
  // Wrist stays at the origin, fingers are curled over the rim by default.
  if(open){
   for(let j=0;j<4;j++)at(-5.7+j*3.8,-7,(j-1.5)*.15,1,1,()=>{
    const h=[8,10,9,7][j];
    plate(-1.85,-h,3.7,h+4,1.5,'#383653',ink,1.4);r(-1.05,-h+1.2,2.1,2.4,'#a8a6ce')
   });
   plate(-8,-9,16,14,3,'#322d4e',ink,2);p('M-6 -3L-11 -8 -14 -6 -11 0 -6 3Z','#464365',ink,1.8);
   p('M0 -7L4 -3 0 1 -4 -3Z','#8b5bff','#b8c6ff',1);
   return
  }
  if(show){
   p('M-6 -4L0 -7 6 -7 13 -11 16 -8 11 -2 5 2 -4 2Z','#302b4e',ink,2);
   p('M-1 -4L-3 -10 0 -12 5 -6Z','#514f79',ink,1.5);
   line(6,-5,12,-8,'#b9b8e4',1.5);return
  }
  plate(-9,-7,18,12,3,'#302e51',ink,2.25);
  p('M-7 -3L-4 -6H4L7 -3Z','#736e9c');
  for(let j=0;j<4;j++){
   const x=-8+j*4;plate(x,-1,4,6-(j===3?1:0),1,'#302b48',ink,1.15);r(x+.65,-.2,2.6,.95,'#8585ad')
  }
 }
 function arm(d,t,b,wave,present,raised,front){
  const lift=wave+present;
  const ax=22,ay=-44+b,ex=37+lift*13,ey=-22-lift*10+b*.52;
  const turn=wave*(2.71+.24*sin(t*12.4))+present*1.7+.12;
  const wx=ex+sin(turn)*(20+lift*6),wy=ey+cos(turn)*(20+lift*6);
  if(!front){
   at(0,0,0,d,1,()=>{
    const segment=(x,y,X,Y,width,upper)=>{
     const h=Math.hypot(Y-y,X-x);
     at(x,y,-Math.atan2(X-x,Y-y),1,h/24,()=>{
      const w=width;
      plate(-w,-4,2*w,31,4,'#ebefff',ink,2.5);
      r(-w+1,0,3.3,23,'#b1b5e0');r(w-3.4,-.7,2.2,20,'#fff');
      if(upper){p('M-6 12L6 20 5 24 -6 21Z','#c2c8eb')}
      else{
       plate(-w-1,15,w*2+2,9,1.4,'#472777',ink,1.8);
       r(-w+.5,16,2*w-1,1.8,gold);dot(w-2,20,1.25,shine)
      }
     })
    };
    segment(ax,ay,ex,ey,7.6,true);
    dot(ex,ey,7.45,'#39375c',ink,2);
    segment(ex,ey,wx,wy,7.1,false);
    at(ax,ay,.24-.45*lift,1,1,()=>{
     p('M-4 -7L5 -6 12 0 10 7 -3 5Z','#d4daf5',ink,2.2);
     p('M-2 -5H5L10 0 0 -1Z','#fff')
    })
   })
  }else{
   if(lift<.3)oval(d*wx,3.8,13,2.6,'#0c0b2777');
   at(d*wx,wy,(wave*.29*sin(t*12.4)+.09)*d,d,1,()=>{
    glove(wave>.48,present>.4);
    if(raised>.03){
     const y=-12-raised*13+sin(7*t)*1.4;
     g.globalAlpha=raised;
     pool(5,y,22,22,'#4eeeff9c');token(5,y,1.27);
     twinkle(16,y-6,4,'#fff4c5');twinkle(-7,y+5,3.2,ice)
    }
   })
  }
 }
 function seller(t,x,y,s,work){
  const look=work?cap(work.look,-1,1):gaze;
  const ok=work?work.sale!=null:reaction?.ok;
  const a=work?(work.sale??9)*1.77:age;
  const happy=ok?range(a,0,.19,.98,1.25):0;
  const no=!work&&reaction&&!ok?range(a,0,.09,.57,.79):0;
  const wave=work||reaction?0:range(t,.06,.43,1.47,1.91);
  const focusSide=(reaction&&a<1.35?reaction.index:focus)<2?-1:1;
  const display=work?happy:Math.max(happy,nearby*.63*(1-no))*(1-wave);
  const b=sin(t*2.45)*.95+happy*sin(11*a)*1.45;
  at(x,y,0,s,s,()=>{
   g.lineCap='round';g.lineJoin='round';
   function arms(front){
    for(let d of [-1,1]){
     const hold=d===(work?1:focusSide);
     arm(d,t,b,d<0?wave:0,hold?display:0,hold?happy:0,front)
    }
   }
   if(!work||!work.foreground){
    coat(t,b);arms(false);
    monitor(t,look,b+sin(t*2.45-.25)*.48+happy*2*sin(a*11),look*.055+wave*.075+no*.123*sin(a*31),happy,no,wave,work?0:nearby);
    if(!work)counter()
   }
   if(!work||work.foreground)arms(true)
  })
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
 function stand(x,y,w,h,i,on,price,t,idx,drawArtifact){
  const available=price!=null,edge=on?ice:available?'#eeae63':'#5b597c';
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
   if(available){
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
 function ui(i,x,name,lines,cost,prompt,note,left,mobile){
  if(i<0)return;
  const feedback=left>0&&reaction?.index===i;
  const bought=feedback&&reaction.ok,denied=feedback&&!reaction.ok;
  const w=mobile?596:428,n=Math.max(lines.length,1);
  const h=name?(mobile?85+20*n:84+16*n):58;
  const y=Math.min(472,589-h);
  if(mobile)x=480;
  const accent=bought?'#9bffdc':denied?'#ff9389':name?'#d39a69':'#777894';
  at(x,y,0,1,1,()=>{
   g.lineCap='round';g.lineJoin='round';
   plate(-w/2-2,1,w+4,h+3,10,'#05091ac7');
   plate(-w/2,0,w,h,9,grad(0,h,'#271e42f8','#0b1127fb'),ink,2);
   plate(-w/2+3,3,w-6,h-6,7,null,accent,1.25);
   both(()=>{twinkle(w/2-20,20,4.5,feedback?accent:name?gold:'#9093ac')});
   if(!name){
    title(bought?note:'НЕТ В НАЛИЧИИ',0,29,mobile?19:15,bought?accent:'#bbb8d4',w-66);return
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
