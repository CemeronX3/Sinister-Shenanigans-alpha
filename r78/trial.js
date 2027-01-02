// The mech bay is a station, so it can be used from any accessible edge.
const mechConsole=(()=>{
 const bench=WORKSHOP_STANDS.find(s=>s.icon==='mech')
 const zone={x:bench.x-bench.w/2,y:bench.y,w:bench.w,h:bench.h}
 const beacon={x:bench.x-152,y:bench.y-173,w:276,h:45}
 const colors=['#cb9aff','#baff57','#ff4d79']
 function interact(confirm){
  const x=clamp(P.x,zone.x,zone.x+zone.w),y=clamp(P.y,zone.y,zone.y+zone.h)
  room.workshopMechNearby=Math.hypot(P.x-x,P.y-y)<58
  return room.workshopMechNearby&&(confirm||mouse.clicked&&(hit(zone)||hit(beacon)))
 }
 function cores(){
  const {g,r,p,plate,dark,glow}=forge(),on=room.workshopMechNearby
  const light=on?'#72ffeb':'#ffbd75'
  const charge=.5+.5*Math.sin(time*3)
  glow(0,63,28+charge*10,27,on?'#78ffe7a5':'#ff86469d')
  p('M0 57L7 63 0 72 -7 63Z',light)
  r(-12,103,24,2,light)
  plate(-48,84,96,21,dark,on?light:'#a2695d',6)
  r(-36,94,72,1,'#5a597a')
  for(let i=0;i<3;i++){
   const color=colors[i],x=(i-1)*30
   g.save();g.translate(x,94.5)
   const power=.5+.5*Math.cos(3*time-2.1*i)
   glow(0,0,17,15,color+(on?'bb':'67'))
   p('M0 -9L9 0 0 9 -9 0Z',dark,color,1)
   g.globalAlpha=on?1:.7+.3*power
   if(i===0)p('M0 -7L1 -1 6 0 1 1 0 7 -1 1 -6 0 -1 -1Z',color)
   if(i===1)p('M0 -6L2 -4 1 1H4V2H1V5H-1V2H-4V1H-1L-2 -4Z',color)
   if(i===2)p('M-5 1Q-1 -6 5 -2Q-1 -1 -5 1ZM2 -1L-2 5',color,color,1.4)
   g.restore()
  }
  if(on)for(const d of [-1,1]){
   g.save();g.scale(d,1)
   p('M67 1H75L86 12V37M86 96V120L75 132H67',null,light,2)
   glow(84,21,12,31,'#53f9ff72')
   g.restore()
  }
 }
 function prompt(){
  const {g,plate,p,r,glow}=forge(),{x,y,w,h}=beacon
  g.save();g.translate(x,y)
  plate(0,0,w,h,'#071229f7','#6fffea',7)
  for(let j=0;j<3;j++){const c=colors[j],X=17+j*9;r(X,11,5,3,c);glow(X+2,12,9,6,c+'77')}
  label('ИСПЫТАНИЕ  05    /    ПЕРЕГРУЗКА',55,16,11,'#8cfff1','left')
  label(touch.on?'Выбрать первого меха':'['+progressKey('KeyE')+']   Выбрать первого меха',16,35,14,'#f4f6ff','left')
  g.translate(245+2*Math.sin(time*4),30)
  p('M-4 -5L1 0 -4 5M4 -5L9 0 4 5',null,'#6fffea',2)
  g.restore()
 }
 return {interact,cores,prompt}
})()

// A workshop trial owns its arena, while the workshop and its stock stay intact.
let mechDock=null;
// Only the workshop trial uses these values. Levels 1 and 2 keep their skills.
const MECH_ULT={hitRate:2,heal:20,maxDuration:8};
function usesMechUlt(){return !!room?.mech&&characterLevel(P.kind)>=3}
function resetTrialInputs(){
  clearInput();padClear();paused=false;confirmLeave=false;inspectId=null;
  ui.hintSig='';ui.banner=ui.hint=null;shake=flashScreen=0;
}
function openMechTrial(){
  if(state!=='workshop'||mechDock)return;
  mechDock={room,P,A,run};
  resetTrialInputs();stopWinter();musStop(.12);musicStop();
  room={kind:'mechpick',mech:mechTrial,rocks:[],solids:[],props:[],endT:null};
  state='mechpick';questDesk.resetPrize();mechTrial.reset();sfx('pick')
}
function startMechFight(id){
  resetTrialInputs();
  run={zone:1,level:6,roomIdx:0,coins:0,kills:0,stages:0,mods:defMods(),picked:[],hard:false,trainingBoss:true,bossStart:true,mech:true};
  run.mods.dash=true;
  P=makePlayer();clearArrays();
  P.hp=P.maxHp=stats().maxHp;
  A={...BOSS_A};
  room={kind:'boss',mech:mechTrial,rocks:[],props:[],solids:[],endT:null,exitOpen:false,cleared:false,wavesLeft:0};
  state='run';mechTrial.start(id);
  syncPause()
}
function finishMechFight(){
  questDesk.victory();state='mechend';resetTrialInputs()
}
function leaveMechTrial(retry=false){
  if(!mechDock)return;
  if(room?.bossCard)bossCards.cancel();
  mechTrial.stop();resetTrialInputs();
  if(run?.mech)clearArrays();
  ({room,P,A,run}=mechDock);mechDock=null;
  state='workshop';P.moving=false;
  syncPause();
  if(retry){openMechTrial();return}
  room.floor=makeFloor(room);
  startWinter();sfx('door');questDesk.afterTrial()
}
const mechTrial=(()=>{

function machine(g,id,k=0,t=0,step=0,look=0,b=null){
const K='#080c17',D='#1d242f',B='#424c5c',M='#828e9f',I='#cbd6de',W='#f7ffff',T='#4fffe5',Y='#c1d1dd',R='#ff164d',L='#94ff17',V='#bd70ff',A='#fe922c',PI=Math.PI;
const cyan='#34edff',pink='#ff1260',acid='#91ff18';
function neon(d,c,w=4){
 g.save();line(d,K,w+4);g.globalCompositeOperation='lighter';
 g.globalAlpha=.13;line(d,c,w*3.3);g.globalAlpha=.23;line(d,c,w*1.95);
 g.globalAlpha=.95;line(d,c,w);g.globalAlpha=.72;line(d,W,w*.28);g.restore()
}
function piston(x,y,X,Z,r=1){
 at(x,y,r,Math.atan2(Z-y,X-x)-PI/2,()=>{
  g.scale(1,Math.hypot(X-x,Z-y)/r/100);
  p('M-6 0H6V100H-6Z',M,K,4);line('M-2 2V97',W,3);
  p('M-10 0H10V44L6 55H-6L-10 44Z',B,K,4);f('M-7 3H-2V48L-7 42Z',I);
  line('M-10 36H10M-10 12H10',K,4)
 })
}
function motor(x,y,r,c){
 at(x,y,r/32,0,()=>{
 disc(0,0,32,B,K,6);disc(0,0,25,K,I,2);
 for(let j=0;j<8;j++)at(0,0,1,j*PI/4,()=>{f('M-5 -21L6 -22L3 -16L-8 -12Z',M)});
 disc(0,0,13,D,c,3);disc(0,0,7,c,null);glow(0,0,21,c);disc(-2,-2,3,W,null)
 })
}
function vent(x,y,a,s=1,c=M){
 at(x,y,s,a,()=>{p('M-17 -14H17L14 14H-14Z',K,D,2);for(let j=-1;j<=1;j++)at(0,j*8,1,0,()=>{f('M-11 -2H12L8 2H-12Z',c)})})
}
function hose(d,c){line(d,K,10);line(d,B,5);line(d,c,2)}

const paths=new Map();
function p(d,c,l=K,w=5){let q=paths.get(d);if(!q){q=new Path2D(d);paths.set(d,q)}if(c){g.fillStyle=c;g.fill(q)}if(l){g.lineWidth=w;g.strokeStyle=l;g.stroke(q)}}
function f(d,c){p(d,c,null)}
function line(d,c,w=3){p(d,null,c,w)}
function disc(x,y,r,c,l=K,w=4){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=c;g.fill();if(l){g.lineWidth=w;g.strokeStyle=l;g.stroke()}}
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c+'cd');a.addColorStop(1,c+'00');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)}
function at(x,y,s,a,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
function pair(fn){for(let j of [-1,1]){g.save();g.scale(j,1);fn(j);g.restore()}}
function star(x,y,r,c,n=4,k=.21,edge=null,w=2){let d='';for(let i=0;i<2*n;i++){let b=i*PI/n,h=r*(i%2?k:1);d+=(i?'L':'M')+(x+h*Math.sin(b))+' '+(y-h*Math.cos(b))}p(d+'Z',c,edge,w)}
function joint(x,y,r,c){disc(x,y,r,B,K,5);disc(x,y,r*.71,D,K,2.4);disc(x,y,r*.36,c,K,2);line('M'+(x-r*.76)+' '+y+'l'+r*.2+' '+(-r*.53)+' '+r*.49+' '+(-r*.23),I,2.7)}
function mark(x,y,s){at(x,y,s,0,()=>{p('M-16 -17H16L24 -3L13 16L0 22L-13 16L-24 -3Z',B,K,4);p('M-13 -12H13L18 -2L8 13L0 16L-8 13L-18 -2Z',D,K,2);p('M0 -10H8L3 -2H10L-5 13L-1 3H-10Z',T,K,1.8)})}
function link(x,y,X,Z,r,c){at(x,y,1,Math.atan2(Z-y,X-x),()=>{let h=Math.hypot(X-x,Z-y);g.scale(h/100,r/12);p('M0 -10H100V10H0Z',B,K,5);line('M3 -5H97',I,3);p('M10 -13H52L59 -8V9L52 13H10Z',D,K,3);line('M18 0H44',c,4);line('M65 -9V9M74 -9V9',K,4)})}
function eye(x,y,r,c){disc(x,y,r,B,K,5);disc(x,y,r*.84,D,c,2);disc(x,y,r*.67,K,null);glow(x,y,r*1.12,c);star(x+look*13,y+4,r*.88,W);disc(x+look*13,y+4,r*.15,W,null)}
g.save();g.lineJoin='round';g.lineCap='round';
if(id===0){
 // M-VZS2
 pair(j=>{
  g.save();g.rotate(.046*Math.sin(t*3)-.055*k+(b?.fold||0));
  // Split emitter spars and exposed feeder cables
  hose('M35 -131Q164 37 202 -12L249 -81',V);
  hose('M46 -151Q91 -244 171 -222L213 -190',cyan);
  piston(44,-128,164,-229,1.24);
  p('M67 -146L89 -221L153 -281L138 -219L104 -156Z',B);
  f('M91 -218L144 -267L108 -207L82 -181Z',I);
  neon('M102 -192L129 -235',V,5);
  p('M98 -50L177 -2L226 9L194 30L154 21Z',B);
  neon('M162 11L195 20',V,4);

  for(let i=0;i<2;i++)at(71,-30+i*18,1,.28*i,()=>{
    p('M0 -15L114 -46L168 -93L195 -152L185 -89L132 -25L29 10Z',D);
    neon('M30 -9L121 -35L176 -88L188 -124',V,4);
    p('M108 -42L147 -78L131 -37L106 -24Z',B,K,3);
    star(127,-51,9,W)
  });
  link(29,-85,158,-138,15,V);
  for(let i=4;i>=0;i--)at(47+i*3,-123+i*13,1-i*.083,i*.161-.12,()=>{

   p('M12 -19L88 -42L110 -37L156 -80L209 -105L197 -75L155 -35L131 -33L111 -10L47 11L13 7Z',B);
   f('M35 -21L87 -37L108 -32L77 -25L36 -12Z',I);
   f('M120 -39L159 -77L200 -97L184 -79L143 -46Z',M);
   p('M60 -12L111 -37L143 -50L130 -29L92 -6Z',D,K,3);
   line('M111 -30L122 -42M121 -30L131 -41',M,3);
   neon('M145 -44L186 -78',i%2?cyan:V,6);
   neon('M56 -4L94 -20',V,4);
   joint(47,-4,10,I)






  });
  p('M37 -83L96 -107L146 -74L112 -43L64 -47Z',D);
  f('M74 -91L97 -101L134 -74L105 -81Z',M);

  piston(128,-60,156,32);hose('M153 100Q206 14 128 -44',V);
  g.restore();motor(101,-75,26,V);
  link(107,-55,137,32,12,V);link(137,32,150,143,12,I);
  p('M117 35L143 46L160 29L170 67L157 132L144 147L123 94Z',B);
  f('M122 44L141 57L146 115L130 87Z',M);
  f('M155 51L164 47L154 117L146 97Z','#1c232d');
  neon('M133 63L138 88',cyan,5);
  for(let k=0;k<3;k++)line('M'+(142+k*2)+' '+(94+k*8)+'l9 -4',D,3);
  joint(136,29,18,V);joint(150,145,16,V)
  p('M149 50L181 24L187 44L164 107L154 98Z',B);
  neon('M174 50L163 80',V,4);motor(136,29,19,V)

 });
 p('M-55 -158L-43 -54L-23 60L0 117L23 60L43 -54L55 -158Z',D);
 pair(()=>{
  p('M0 -40L38 -75L74 -82L55 -45L108 -72L77 -24L34 16L16 78L8 9Z','#535e6d');
  f('M31 -37L56 -63L41 -34L80 -53L52 -20L35 2Z',M);
  line('M50 -15L83 -44',V,4);
  p('M15 35L52 2L22 91L8 99Z',B);f('M20 53L40 21L21 72Z',I)
  piston(49,3,24,81,.75);vent(62,-36,-.64,.68,I)

 });
 link(0,0,0,133,18,V);
 at(0,-153,1,t*.16+k*.35,()=>{

  star(0,0,105,D,10,.74,K,6);disc(0,0,79,B,K,6);
  for(let n=0;n<10;n++)at(0,0,1,n*PI/5,()=>{
   p('M-19 -65L-15 -86L0 -104L16 -85L20 -65L8 -53H-9Z',M,K,4);
   f('M0 -99L12 -84L15 -67L2 -56Z',B);
   f('M-12 -85L0 -99L-5 -80L-15 -70Z',I);
   neon('M0 -84V-69',n%2?V:cyan,4)
  });
  disc(0,0,63,K,K,3);for(let n=0;n<16;n++)at(0,0,1,n*PI/8,()=>line('M-4 -57H4',n%2?I:V,4));





  g.rotate(-t*.16-k*.35);eye(0,0,51,V);star(look*16,6,63,W,4,.12)
 });
disc(0,-17,55,B,K,5);for(let i=0;i<12;i++)at(0,-17,1,i*PI/6,()=>line('M-5 -49H5',I,3));
 eye(0,-17,42,cyan);mark(0,51,.77);
 p('M-25 95L0 79L25 95L42 151L0 221L-42 151Z',D);
 pair(()=>{f('M5 163L35 147L6 198Z',M);line('M8 163L27 155',V,3)});
 eye(0,124,29,V);star(0,178,14,W);
 p('M-192 152L-161 161L-148 149L-128 165L-108 151L-128 181L-151 279L-169 181Z','#545d72');
 f('M-166 179L-148 187L-151 263Z',W);f('M-147 185L-133 179L-150 254Z',I);neon('M-157 189L-151 250',V,4);
 eye(-150,168,18,V);
 for(let i=-2;i<=2;i++)at(149+9*i,171,1,-.38*i,()=>{
  link(0,0,0,42,7,M);joint(0,40,7,V);p('M-6 44L3 44L8 54L-3 78Z',I,K,3)
 });
 p('M119 153L145 140L170 146L182 173L158 195L124 185Z',B);
 eye(150,166,19,V)
}

function legs(j,hx,hy,kx,ky,ax,ay,thigh,calf,boot){
 if(!b||!b.run){thigh();calf();boot();return}
 const u=(b.stride/PI+(j===1?0:1))%2;
 const swing=u<1,foot=swing?2*u*u*(3-2*u)-1:3-2*u;
 const lift=swing?Math.sin(PI*u)**2:0;
 const travel=foot*b.run;
 const shiftX=-j*b.face*(b.walkX||0)*travel*(id===1?47:50);
 const shiftY=(b.walkY||0)*travel*22+b.run*(Math.abs(Math.sin(b.stride))*8-lift*42);
 const flex=-j*lift*b.run*26;
 const kneeX=kx+shiftX*.54+flex,kneeY=ky+shiftY*.46;
 const ankleX=ax+shiftX,ankleY=ay+shiftY;
 function bone(x0,y0,x1,y1,x,y,X,Y,paint){
  const aa=Math.atan2(y1-y0,x1-x0);
  const angle=Math.atan2(Y-y,X-x)-aa;
  g.save();g.translate(x,y);g.rotate(angle);
  g.scale(1,Math.hypot(X-x,Y-y)/Math.hypot(x1-x0,y1-y0));
  g.translate(-x0,-y0);paint();g.restore()
 }
 bone(hx,hy,kx,ky,hx,hy,kneeX,kneeY,thigh);
 bone(kx,ky,ax,ay,kneeX,kneeY,ankleX,ankleY,calf);
 g.save();g.translate(ankleX,ankleY);g.rotate(-j*lift*b.run*.115);g.translate(-ax,-ay);boot();g.restore()
}

if(id===1){
 // M-LKYa3
 at(25,6,1,0,()=>{
 p('M-88 -122L-126 15L-157 185L-58 219L-9 196L66 221L157 185L98 -123Z','#10151e',K,7);
 pair(j=>{
  piston(67,137,91,237,1.05);
  p('M70 -60L131 -19L157 86L150 130L117 113Z',D);
  hose('M65 -65Q116 -2 133 125',acid);

  f('M58 -71L94 -99L144 179L74 203L96 125Z','#303944');
  p('M80 -38L95 -51L112 11L93 36Z','#616977',K,3);
  line('M98 41L117 156',B,5);
  p('M67 184L145 157L153 185L69 211Z','#46525e',K,4);line('M86 190L145 170',L,5);
  for(let j=0;j<3;j++)at(104+j*6,76+j*31,1,.05,()=>{
   p('M-16 -20L18 -27L35 2L-14 20Z',B,K,4);line('M-8 8L23 -3',M,4)
  });
  neon('M95 186L138 171',acid,5);

  legs(j,39,51,51,151,61,239,()=>{link(39,51,51,151,23,I);
  p('M12 64L61 43L77 98L62 144L34 135Z','#394150');
  f('M21 71L51 60L55 120L37 104Z',M);
},()=>{link(51,151,61,239,18,M);  p('M29 163L76 153L85 229L66 250L40 227Z','#3c4656');
  f('M38 169L59 165L60 229L45 219Z',M);line('M46 177L51 207',Y,5);neon('M46 177L51 207',acid,5);
  p('M27 137L48 122L77 136L80 159L54 180L27 164Z',B);
  f('M33 140L51 128L70 139L50 144Z',I);
  motor(53,150,22,acid);
  line('M61 178L68 217',D,5);
  for(let k=0;k<3;k++)line('M'+(57+k*1.6)+' '+(186+k*9)+'l10 -3',I,2.3);

  p('M71 172L94 159L103 209L93 237L77 224Z',B);
  f('M76 177L91 167L96 195L81 209Z',I);
  vent(89,217,-.25,.49);},()=>{  p('M37 226L73 221L102 244L106 263H30Z',D);f('M42 234L71 228L90 243L50 245Z',M);line('M44 255H94',L,4);neon('M47 255H90',acid,4)});;

 });
 link(-100,-80,-135,12,24,M);link(-135,12,-207,3,21,I);joint(-135,12,23,L);
 p('M-122 -97L-82 -84L-109 -8L-152 -18L-148 -60Z','#49515f');f('M-123 -84L-105 -75L-125 -20L-144 -25Z',M);piston(-102,-73,-109,-7,.84);vent(-130,-44,.3,.73);motor(-135,6,24,L);
 p('M-141 -8L-186 -26L-210 -6L-198 24L-155 31Z','#434d5d');f('M-145 -3L-183 -18L-199 -6L-151 7Z',I);
 link(93,-89,132,7,24,M);
 p('M-80 -100L-55 1L-62 58L0 90L62 58L55 1L80 -100Z',D);
 pair(()=>{

  p('M36 -98L64 -160L111 -171L150 -127L159 -78L125 -60L70 -78Z',B,K,6);
  f('M59 -133L70 -153L108 -164L135 -134L113 -140Z',I);
  p('M103 -121L137 -111L155 -78L129 -66L106 -78Z',M,K,4);
  motor(93,-108,29,acid);
  neon('M70 -138L108 -149L126 -129',acid,5);
  line('M129 -91L140 -85M123 -82L134 -76',D,3)




  for(let j=0;j<3;j++)at(0,-31+j*22,1-j*.07,0,()=>{p('M4 0L58 -20L52 3L6 18Z',B,K,4);line('M16 5L43 -5',L,4)});
  p('M23 45L57 34L85 95L44 107L20 72Z',M);f('M55 46L75 91L56 80Z','#343c4b')
 });
 p('M-77 -111L0 -130L77 -111L65 -65L0 -32L-65 -65Z','#424851');

 pair(()=>{p('M15 -104L70 -101L61 -71L23 -57L33 -79Z',M,K,3);f('M21 -99L65 -97L51 -89L29 -88Z',I);neon('M39 -74L43 -85H57',L,4)});

 p('M0 -117L27 -79L0 -36L-27 -79Z',D);p('M0 -102L14 -79L0 -52L-14 -79Z',L,K,3);glow(0,-77,36,L);f('M0 -94L7 -78L0 -61L-6 -78Z',W);
 p('M-35 42H35L21 108H-21Z','#232936');line('M-22 60L-12 94H12L22 60',L,5);mark(0,49,.92);
 // segmented furnace plume
 p('M-24 -202L-19 -250L-1 -276L39 -282L70 -260L77 -222L56 -180L36 -162L40 -212L28 -237L14 -228L13 -198Z','#313942');
 f('M-14 -226L-10 -250L4 -270L37 -274L61 -255L68 -221L53 -198L54 -231L33 -252L8 -250Z',M);
 neon('M-4 -236L13 -264L34 -264L56 -245L60 -225',acid,6);
 line('M0 -253L-9 -262M27 -253L33 -277M49 -238L66 -245',K,5);
 p('M-46 -196L0 -218L46 -196L38 -137L0 -112L-38 -137Z','#515d68',K,6);
 f('M-37 -188L-5 -199V-126L-29 -143Z',M);f('M8 -191L34 -193L27 -146L9 -131Z','#232d39');f('M-35 -192L0 -212L34 -192L0 -201Z',I);
 p('M-34 -181L0 -176L34 -181L30 -163L10 -157L6 -127H-6L-10 -157L-30 -163Z',K);
 neon('M-26 -171L-6 -167H6L26 -171',acid,5);neon('M0 -162V-136',L,3);
 pair(()=>{
  p('M35 -184L62 -207L79 -245L81 -213L71 -188L46 -163Z',M);f('M48 -185L68 -204L76 -223L69 -196Z',I);joint(43,-175,11,I);neon('M51 -189L69 -211',acid,3);
  line('M20 -151L30 -157M19 -143L28 -149',K,3)
 });
 // forked thermal blade
 at(-209,0,1,(b?weaponAngle(b):0)+.025*Math.sin(t*2),()=>{
 p('M-10 -60H10V68H-10Z',B);joint(0,65,13,M);
 pair(()=>{
  p('M9 -72L15 -132L30 -154L14 -188L17 -240L33 -276L50 -213L76 -150L51 -61Z','#46505a',K,6);
  f('M18 -80L25 -127L46 -152L26 -190L30 -253L41 -207L68 -150L42 -78Z',D);
  neon('M28 -108L49 -150L29 -188L32 -244',acid,9);
  p('M33 -273L53 -223L52 -197L71 -153L54 -169L40 -206Z',M,K,3);line('M38 -245L46 -213',W,3);
  p('M19 -93L25 -128L39 -143L42 -118L34 -92Z',B,K,4);
  neon('M27 -104L33 -122',acid,4);
  p('M52 -89L65 -149L57 -183L70 -175L79 -149L63 -90Z',B,K,4);
  line('M68 -157L74 -146L66 -121',I,3);
  joint(49,-89,11,L);
  p('M15 -63L46 -109L51 -75L78 -85L72 -57L32 -41L9 -43Z',M);
  neon('M32 -57L65 -68',acid,4)
 });
 p('M0 -93L31 -62L0 -31L-31 -62Z',D);p('M0 -82L18 -62L0 -44L-18 -62Z',L,K,4);
 p('M-21 -12L-9 -27L17 -22L25 10L10 23H-16Z',B);line('M-13 -9H6M-12 1H9M-10 11H7',I,5)
 });
 at(139,13,1,.14+.18*k,()=>{
 p('M-74 -87L0 -97L74 -87L69 -3L48 50L0 96L-48 50L-69 -3Z',M,K,7);
 p('M-59 -70L0 -80L59 -70L51 2L0 74L-51 2Z',D);
 pair(()=>{p('M11 -64L48 -61L41 0L12 43Z',B,K,3);neon('M16 -54L38 -51L32 -19',L,5);joint(58,-74,8,I)});
 p('M0 -73L10 -39V37L0 64L-10 37V-39Z',Y,K,3);joint(0,-11,24,L);
 for(let n=0;n<6;n++)at(0,-11,1,n*PI/3,()=>{
   p('M-7 -20L-10 -37L0 -43L10 -37L7 -20Z',B,K,3);
   line('M-4 -31H4',I,3)
 });
  motor(0,-11,28,L);neon('M0 25V55',acid,6);
 pair(()=>{p('M45 -7L67 -34L61 5L31 48L20 43Z',B,K,3);line('M37 24L53 0',Y,4)});pair(()=>{neon('M67 -49L60 1L37 32',L,4)})
 })
 })
}
if(id===2){
 // M-LPE1
 at(117,9,.961,0,()=>{
 const blue='#37eaff',red='#ff174d';
 pair(j=>{
  const sideColor=j===1?red:blue;
  hose('M38 -164C192 -311 177 -91 83 -79',sideColor);
  hose('M45 -185C202 -276 186 -150 103 -91',M);
  hose('M50 -85Q118 88 32 70',sideColor);
  p('M65 -94L88 -185L107 -199L125 -182L121 -110Z',B);
  f('M90 -177L107 -192L117 -181L95 -168Z',I);
  neon('M97 -166V-135',sideColor,5);
  piston(66,104,86,201,.92);

  let c=j===1?red:blue,metal=j===1?B:I;
  legs(j,33,83,47,169,57,249,()=>{link(j===1?33:34,83,47,169,17,c);
  p('M14 80H65L70 134L54 162L26 152Z',D);
  f('M19 97L42 106L39 151L28 144Z',metal);
line('M35 119L54 113M36 129L55 123',M,3);
  p('M17 37L43 34L82 103L63 142L38 110Z',D);
  f('M44 50L74 104L64 122L57 91Z',M);
  neon('M50 71L67 103',sideColor,4);},()=>{link(47,169,57,249,17,c);  p('M24 173L68 168L76 214L70 247L41 250L29 219Z',metal);
  f('M33 182L47 190L57 239L44 239Z',j===1?M:W);
  f('M66 183L71 213L66 234L62 218Z',D);
  line('M43 198L47 222',c,4);
  joint(47,165,21,c);

  p('M32 185L48 190L57 229L44 226Z',D,K,2.5);
  neon('M41 194L48 220',c,5);
  motor(47,165,22,sideColor);
  p('M65 179L91 188L89 219L69 241Z',B);vent(78,205,.1,.54);},()=>{  p('M35 236L71 233L101 254V271H30Z',D);f('M42 244L68 240L92 255H47Z',metal);line('M42 264H90',c,4);});

 });
 link(59,-82,131,18,19,R);link(131,18,161,139,17,R);
 p('M67 -103L111 -82L142 -19L116 11L80 -23Z',B);f('M76 -89L104 -72L131 -25L114 -8L94 -33Z',M);
 p('M117 36L150 12L170 62L176 115L144 131L124 87Z',B);
 f('M129 43L144 32L158 70L164 113L148 106Z',M);
 neon('M140 47L151 84',red,5);
 p('M137 122L170 109L188 125L193 163L178 184L145 182L127 161Z',B);
 f('M147 126L170 117L184 131L152 139Z',M);
 line('M139 152L150 162L185 153M151 164L149 178M163 161L162 177M176 156L176 172',K,5);
 for(let n=0;n<3;n++)line('M'+(98+n*6)+' '+(-30+n*10)+'l18 -11',K,4);
 p('M123 49L134 41L152 92L137 101Z',B,K,3);line('M132 54L142 87',I,3);
 piston(158,27,184,111,.92);motor(131,16,27,red);
 p('M150 29L168 42L180 85L156 110L145 84Z',B);
 neon('M159 52L167 80L160 91',red,4);
 neon('M108 -65L130 -29',red,5);line('M148 142L176 136',R,4);

 link(-62,-77,-147,23,20,blue);
 const elbow=b?.elbow||0;
 const pivot=()=>{if(!elbow)return;g.translate(-147,23);g.rotate(elbow);g.translate(147,-23)};
 g.save();pivot();link(-147,23,-242,48,18,blue);g.restore();
 p('M-54 -104L-96 -90L-158 -9L-133 19L-87 -12Z',B);
 f('M-74 -89L-99 -74L-147 -11L-135 1L-101 -43Z',M);
 g.save();pivot();p('M-156 0L-216 6L-249 24L-237 64L-177 56L-148 45Z',B);
 f('M-169 8L-216 14L-240 27L-236 42L-188 28Z',M);line('M-224 24L-186 17',I,4);
 for(let n=0;n<3;n++)line('M'+(-120+n*7)+' '+(-12-n*9)+'l-15 -12',K,4);
 p('M-227 43L-182 30L-176 43L-223 54Z',B,K,3);line('M-217 46L-189 39',I,3);
 piston(-162,-13,-243,11,.75);
 motor(-147,23,27,blue);neon('M-179 21L-222 32',blue,5);g.restore();neon('M-89 -73L-133 -14',blue,5);

 // rib cage
 p('M-71 -109L-8 -123L69 -105L51 13L38 57L55 103H-53L-40 49L-55 1Z',D,K,7);
 pair(j=>{
  const c=j===1?red:blue;
  p('M9 -97L68 -108L59 -15L34 16L0 29Z',j===1?B:B);
  f('M24 -84L61 -90L44 -50L19 -27Z',M);
  for(let i=0;i<3;i++)at(0,i*17,1,0,()=>{p('M3 11L42 -7L38 9L6 25Z',B,K,3);line('M15 14L35 6',c,3)});
  p('M23 -92L79 -126L104 -119L161 -145L134 -97L109 -82L135 -83L84 -56L54 -64Z',D);

  p('M40 -99L73 -131L118 -126L162 -151L145 -112L109 -78L62 -74Z',M);
  f('M67 -111L82 -124L121 -119L148 -137L134 -114L96 -91Z',D);
  neon('M85 -113L112 -109L143 -128',c,5);motor(76,-78,22,c);


 });
star(0,-38,55,D,8,.64,M,3);motor(0,-38,36,red);glow(0,-38,35,red);star(0,-38,22,W);
 p('M-48 61H45L58 89L19 99H-19L-58 89Z',B);mark(0,77,.97);
 // damaged display
 at(-5,-172,1,-.078+.06*Math.sin(t*3)-k*.1,()=>{
 p('M-65 -65L-48 -82H53L71 -63V59L50 77H-54L-69 56Z',B,K,7);
 pair(()=>{
  p('M59 -42L78 -51L87 -40V16L70 38L57 25Z',B);neon('M74 -31V9',red,4);
  p('M18 -74L28 -93L57 -92L71 -66L52 -62Z',M);
  line('M31 -78H50',K,5)
 });
 vent(-15,-73,PI*.5,.61);

 f('M-60 -61L-45 -75H49L58 -63H-40L-60 -44Z',I);
 p('M-56 -54L-43 -66H49L58 -51V52L45 62H-55Z','#440c23',K,5);
 f('M-47 -57H48V-7L14 -19L-36 17Z','#a71238');
 f('M-55 -41L-32 -54L-17 -41L6 -46L-2 -26L19 -15L7 -1L22 11L-1 18L-6 34L-55 29Z',K);
 for(let i=0;i<4;i++)line('M25 '+(-18+i*9)+'h'+(i%2?25:16),W,2.4);
 g.letterSpacing='0px';g.textAlign='left';g.font='bold 14px monospace';g.fillStyle=W;g.save();if(g.getTransform().a<0){g.translate(52,0);g.scale(-1,1)}g.fillText('ERROR',5,-38);g.restore();
 glow(-23,-11,45,R);star(-23,-11,29,W,4,.15);
 line('M-49 30L-30 47L-16 35L-2 53L13 34L27 43L48 24',K,9);neon('M-49 30L-30 47L-16 35L-2 53L13 34L27 43L48 24',red,4);
 line('M-50 67H-20M22 68H43',R,4);
 for(let j of [-1,1]){joint(j*61,-54,8,I);joint(j*61,51,8,I)}
 f('M-83 -17H-46V-9H-83ZM-74 0H-54V6H-74ZM46 19H81V25H46Z',red)
 });
 g.save();pivot(); // insulated scythe handle and split plasma edge
 at(-242,46,1,-.19-elbow+(b?weaponAngle(b):0)+.03*Math.sin(t*2),()=>{
 p('M-11 -180H11V197L0 225L-11 197Z',B);line('M-4 -160V195',M,6);neon('M0 -129V-32M0 39V180',red,4);
 for(let h of [-141,-109,-77,77,109,141,174])at(0,h,1,0,()=>p('M-15 -6H15V6H-15Z',B,K,3));
 g.save();g.scale(.88,1);
 p('M-22 -154L-104 -166L-165 -145L-201 -88L-212 -38L-189 -129L-151 -185L-67 -219L26 -202L37 -164L8 -129Z',D,K,6);
 f('M-14 -175L-99 -184L-165 -149L-143 -181L-66 -211L18 -196Z',M);
 f('M-98 -193L-67 -207L-7 -198L-42 -193Z',I);
 p('M-149 -162L-119 -201L-69 -226L-24 -213L-51 -179L-110 -165Z',B);
 f('M-127 -181L-114 -197L-70 -220L-30 -211L-75 -206Z',I);
 motor(-66,-196,19,blue);neon('M-120 -181L-93 -193',blue,5);

 p('M-8 -148L-85 -145L-150 -118L-211 -39L-182 -128L-111 -172L-36 -179Z','#a81b41',K,5);
 f('M-11 -155L-89 -151L-152 -124L-200 -62L-170 -121L-108 -158L-36 -169Z',red);
 neon('M-23 -157L-91 -152L-152 -123L-202 -57',red,8);
 f('M-183 -98L-157 -127L-95 -151L-152 -119L-206 -51Z','#ffc4d5');
 p('M-27 -163L-19 -200L6 -215L35 -193L32 -155L0 -135Z',B);motor(3,-174,30,R);star(3,-174,17,W);g.restore()
 });
 at(-242,45,1,-.18,()=>{p('M-26 -21L-9 -32H21L32 -8L23 24L-8 30L-26 16Z',B);f('M-20 -17L-8 -26L18 -25L21 -15L-12 -6Z',M);line('M-16 1L17 -2M-14 12L13 10',K,5);joint(23,1,11,blue)});g.restore()
 })
}
g.restore()
}
let g;const c=document.createElement('canvas'),W=1400,H=840,{sin,cos,PI,atan2,hypot,min,max,abs,floor,ceil,round}=Math,tau=PI*2;
const clamp=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,wrap=a=>atan2(sin(a),cos(a));
const ink='#070c1d',white='#effaff',mint='#4bffdf',gold='#ffc369',red='#ff4767',col=['#c18cff','#afff4c','#ff3869'],codes=['М-ВЗС2','М-ЛКЯ3','М-ЛПЕ1'],names=['ВЕЧНАЯ ЗВЕЗДА','ЯРИМ','ЕРРОР'];
const phases=['ПЕРВЫЙ КОНТАКТ','ПЕРЕХВАТ','ТРОЙНОЙ НАТИСК','ПЕРЕГРУЗКА','ДВОЙНОЙ НАТИСК','ПЕРЕГРУЗКА','ПОСЛЕДНИЙ РУБЕЖ'];
const L=60,R=1340,U=414,D=749;
const hull=[5000,7500,10000];
const hpLabel=n=>String(n).replace(/(\d)(\d{3})$/, '$1 $2');
let state,phase,first,lock,bots,p,time,t=0,events,shots,hits,fx,delay,clock,wave,beat,shake,flash,order,clearTime,ac,mobile=matchMedia('(pointer:coarse)').matches;
// An audio-clock sequencer keeps percussion on the grid through long frames.
// Every voice and echo belongs to the same disposable bus, including queued notes.
let orchestra=null,scoreNoise=null;
function scoreStop(){
 const s=orchestra;orchestra=null;
 if(!s)return;
 const now=s.ctx.currentTime,v=s.bus.gain;
 v.cancelScheduledValues(now);v.setTargetAtTime(.00001,now,.007);
 setTimeout(()=>{try{s.bus.disconnect();s.echo.disconnect();s.returnGain.disconnect()}catch{}},70);
}
function scoreBus(){
 if(muted||!ac||ac.state!=='running'||!ac.createBuffer)return null;
 if(orchestra&&orchestra.ctx===ac)return orchestra;
 const bus=ac.createGain(),comp=ac.createDynamicsCompressor(),echo=ac.createDelay(),returnGain=ac.createGain();
 bus.gain.value=.78*audioVolume('musicVolume');comp.threshold.value=-14;comp.knee.value=7;comp.ratio.value=4;
 comp.attack.value=.005;comp.release.value=.12;
 comp.connect(bus);bus.connect(ac.destination);
 echo.delayTime.value=.276;returnGain.gain.value=.185;echo.connect(returnGain);returnGain.connect(comp);
 if(!scoreNoise||scoreNoise.sampleRate!==ac.sampleRate){
  scoreNoise=ac.createBuffer(1,Math.ceil(ac.sampleRate*1.3),ac.sampleRate);
  const buf=scoreNoise.getChannelData(0);
  let n=37261;
  for(let j=0;j<buf.length;j++){n=(Math.imul(1664525,n)+1013904223)>>>0;buf[j]=n/2147483648-1}
 }
 const pitch=n=>440*2**((n-69)/12);
 function envelope(src,when,dur,amp,rise,tail,send=false,filter=null){
  const gain=ac.createGain(),v=gain.gain;
  v.setValueAtTime(.00001,when);
  v.linearRampToValueAtTime(amp,when+rise);
  v.exponentialRampToValueAtTime(Math.max(.0001,amp*tail),when+dur);
  v.exponentialRampToValueAtTime(.00001,when+dur+.029);
  if(filter){src.connect(filter);filter.connect(gain)}else src.connect(gain);
  gain.connect(comp);if(send)gain.connect(echo);
  src.start(when);src.stop(when+dur+.036)
 }
 function tone(t,f,d,v,shape='sine',end=f,rise=.004,tail=.15,delay=false,cut=0){
  const osc=ac.createOscillator();osc.type=shape;
  osc.frequency.setValueAtTime(f,t);
  if(end!==f)osc.frequency.exponentialRampToValueAtTime(end,t+d*.81);
  let filter;
  if(cut){
   filter=ac.createBiquadFilter();filter.type='lowpass';filter.Q.value=1.5;
   filter.frequency.setValueAtTime(cut,t);filter.frequency.exponentialRampToValueAtTime(cut*.39,t+d)
  }
  envelope(osc,t,d,v,rise,tail,delay,filter)
 }
 function hiss(t,d,v,freq,tail=.02){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter();src.buffer=scoreNoise;
  filter.type='highpass';filter.frequency.value=freq;filter.Q.value=.58;
  envelope(src,t,d,v,.002,tail,false,filter)
 }
 function kick(t,v=1){
  tone(t,168,.083,.27*v,'sine',49,.002,.57);
  tone(t+.043,57,.154,.115*v,'sine',38,.024,.04);
  hiss(t,.026,.068*v,2350)
 }
 function snare(t,v=1){
  tone(t,225,.11,.121*v,'triangle',131,.002,.052);
  hiss(t,.18,.155*v,1250);
  hiss(t+.011,.075,.067*v,4900);
 }
 function lead(t,n,len,amp=1,edge=false){
  const f=pitch(n);
  tone(t,f,len,.064*amp,'triangle',f,.009,.62,true);
  tone(t,f*1.004,len,.026*amp,edge?'square':'sawtooth',f*1.002,.008,.35,false,f*4.2);
  tone(t,f*2,.076,.013*amp,'sine',f*2,.003,.035)
 }
 orchestra={ctx:ac,bus,echo,returnGain,tone,hiss,kick,snare,lead,pitch,part:-1,next:0,count:0};
 return orchestra
}
// Sixteenth positions, semitones above D5, duration in steps.
const mechHooks=[
 [[0,0,3],[3,7,2],[6,3,2],[8,0,2],[11,2,1],[12,3,2],[14,2,1]],
 [[0,-2,4],[6,-5,2],[9,-2,2],[12,3,2],[14,7,2]],
 [[0,5,2],[3,2,2],[6,-2,3],[10,5,2],[12,7,1],[14,8,2]],
 [[0,7,3],[4,3,2],[7,2,2],[10,-1,2],[12,2,1],[13,0,1],[14,-1,2]],
 [[0,12,4],[5,10,1],[6,7,2],[9,8,2],[12,7,2],[14,3,2]],
 [[0,5,2],[3,8,3],[6,12,3],[10,15,2],[13,14,1],[14,12,2]],
 [[0,10,4],[4,7,2],[7,5,2],[10,3,1],[11,5,1],[12,10,3]],
 [[0,7,1],[1,8,1],[2,7,2],[5,3,2],[8,2,3],[12,-1,3]]
];
function scoreTick(dt){
 const s=scoreBus();if(!s)return;
 const now=ac.currentTime,final=phase===6;
 if(s.part!==phase){
  s.part=phase;s.count=0;s.next=now+.006;
  s.voice=active()[0]?.i||0;
  s.unit=15/[144,150,158,163,162,168,174][phase];
  s.echo.delayTime.value=s.unit*3;
 }
 if(s.next<now-.065)s.next=now+.004;
 while(s.next<=now+.09){
  const at=Math.max(now+.002,s.next),u=s.unit,n=s.count++,j=n%16,bar=Math.floor(n/16)%16;
  s.next+=u;
  const {kick,snare,hiss,tone,pitch,lead}=s;
  const id=s.voice,hard=phase>=2,turn=bar%4===3;
  const hook=(bar+(final?4:0))%8,root=[38,34,36,33,34,31,36,33][hook],third=[3,4,4,4,4,3,4,4][hook];
  const broken=final&&id===2,hammer=final&&id===1;
  if(!n){kick(at,1.16);hiss(at,.87,.102,3300);tone(at,98,.63,.094,'sine',28,.005,.05)}
  else if(j===0||j===6||j===10||hard&&j===(bar%2?3:9)||hammer&&(j===2||j===14))kick(at);
  if(j===4||j===12)snare(at);
  if((j===15&&bar%2)||(turn&&j>=13&&hard))snare(at,.42);
  if(!(j%2)||hard&&j%4===3||broken){
   const open=j%8===2;hiss(at,open?.13:.044,open?.051:j%2?.021:.035,open?5650:7450);
  }
  if(!j&&bar%4===0&&n)hiss(at,.58,.074,3950);
  if([0,3,5,6,8,10,11,14].includes(j)||hammer&&j===2){
   const key=root+(j===5||j===11?12:j===14&&turn?7:0),f=pitch(key);
   const d=u*(j%3===0&&j!==6?1.64:.8);
   tone(at,f,d,.135,'sine',f,.006,.54);
   tone(at,f*1.002,d,.059,'sawtooth',f,.005,.42,false,hammer?1320:720);
  }
  if(j===0||hard&&(j===6||j===11)){
   for(let off of [12,19,24+third])tone(at,pitch(root+off),j===0?u*4.8:u*1.4,.027,'sawtooth',pitch(root+off)*.998,.015,.2,false,1790)
  }
  if(phase!==0||bar>=2){
   for(const [step,note,length] of mechHooks[hook])if(j===step){
    const h=74+note-(hammer||!hard?12:0);
    lead(at,h,u*length*.86,hard?1:.77,broken||hammer);
    if(final&&id===0)lead(at+.009,h-12,u*length*.93,.56);
    if(broken&&length>1)lead(at+u*.65,h-12,u*.37,.65,true)
   }
  }
  if((!hard||bar%4===2||final&&id===0)&&j%2===1){
   const interval=[0,7,12,12+third,19,12+third,12,7][j>>1];
   tone(at,pitch(root+24+interval),u*1.27,.026,'triangle',pitch(root+24+interval),.008,.04,true)
  }
 }
}
function sting(kind,i=0){
 const s=scoreBus();if(!s)return;
 const {tone,hiss,kick,lead,pitch}=s,at=ac.currentTime+.005;
 if(kind==='sync'){
  for(let j=0;j<3;j++)lead(at+j*.21,62+j*7,.119,.95);
  tone(at,52,.86,.08,'sawtooth',205,.57,.88,false,570)
 }else if(kind==='break'){
  kick(at);hiss(at,.83,.24,355);tone(at,122,.94,.17,'triangle',24);
  for(let j=0;j<5;j++)tone(at+j*.04,370+141*j,.27,.046,'square',95,.003,.06,false,1250)
 }else if(kind==='transfer'){
  [50,57,62,65,69,74,81].forEach((n,j)=>lead(at+.068*j,n,.22,.74));
 }else if(kind==='off'){
  tone(at,487,.68,.072,'sawtooth',34,.011,.14,false,1700);hiss(at,.51,.06,1100)
 }else if(kind==='boot'){
  kick(at);hiss(at,.54,.11,1850);
  for(let n of [38,45,50,62])tone(at,pitch(n)*.6,.47,.058,'sawtooth',pitch(n),.19,.63,false,2800)
 }else if(kind==='win'){
  kick(at);[62,69,74,77,81,86].forEach((n,j)=>lead(at+j*.102,n,j===5?.76:.31,.89));
  for(let n of [38,45,50,53])tone(at,pitch(n),1.85,.066,'triangle',pitch(n),.05,.1,true)
 }
}

function snd(f,F,d=.14,v=.025,type='sine'){
 v*=audioVolume('soundVolume');if(muted||!v||!ac||ac.state!=='running')return;
 const a=ac.createOscillator(),b=ac.createGain(),s=ac.currentTime;a.connect(b);b.connect(ac.destination);a.type=type;
 a.frequency.setValueAtTime(f,s);a.frequency.exponentialRampToValueAtTime(F,s+d);b.gain.setValueAtTime(.00001,s);b.gain.linearRampToValueAtTime(v,s+.008);b.gain.exponentialRampToValueAtTime(.00001,s+d);a.start();a.stop(s+d+.005)
}
function reset(){
 scoreStop();
 ac=AC;mobile=touch.on;state='ready';time=clock=beat=delay=shake=flash=phase=wave=clearTime=0;first=lock=-1;release();
 p={x:700,y:602,cd:0,dash:0,dx:0,dy:-1,inv:0,fire:0,step:0,charge:0,boost:0,vx:0,vy:0};
 bots=names.map((n,i)=>({i,x:250+450*i,y:386,hp:hull[0],maxHp:hull[0],cells:[],unleashed:false,active:true,fade:1,stride:0,lean:0,face:-1,run:0,timer:0,charge:0,kick:0,hit:0,fixed:0,move:0,cast:''}));
 events=[];shots=[];hits=[];fx=[];order=[]
}
function active(){return bots.filter(b=>b.hp>0&&b.active)}
function burst(x,y,color,n=16,power=200){
 for(let j=0;j<n;j++){let a=Math.random()*tau,v=power*(.2+Math.random());fx.push({x,y,dx:cos(a)*v,dy:sin(a)*v,c:color,life:.11+Math.random()*.45})}
}
function ring(x,y,c,r,d=.55){fx.push({x,y,c,r,d,life:d})}
function change(num,ids){
 phase=num;clock=time+(num===0?2.11:1.32);delay=num===0?2.11:1.32;wave=0;events=[];shots=[];hits=[];flash=.2;shake=5;
 for(let b of bots){
 b.lift=b.specialUntil=b.swing=0;b.active=ids.includes(b.i);b.fixed=b.charge=b.kick=b.hit=0;b.pending=null;b.rush=null;b.cast='';b.timer=0;b.move=0;
 if(!num||b.active&&b.fade<.2){
 b.walking=false;b.fade=0;b.x=[700,156,1244][b.i];b.y=[326,540,592][b.i];
 }
 
 if(b.active&&num)ring(b.x,b.y,col[b.i],145)
 }
 if(!ids.includes(lock))lock=ids[0];p.inv=delay;p.fire=.1;
 if(num)phaseSound()
}
function select(i){
 if(p.scene||!bots[i]?.hp)return;
 if(state==='ready'){state='run';first=lock=i;change(0,[i]);return}
 if(state==='run'&&bots[i].active){lock=i;snd(590,1100,.1)}
}
function damage(b,n){
 if(p.scene||!b.active||!b.hp)return;
 b.hp=max(0,b.hp-n);b.hit=.085;
 if(b.hp)armEchoes(b);
 if(b.hp&&phase===0&&b.hp<=b.maxHp*.74)return change(1,[0,1,2].filter(i=>i!==first));
 if(b.hp&&phase===1&&b.hp<=b.maxHp*.74){change(2,[0,1,2]);beginCue('sync');return}
 if(b.hp&&(phase===2||phase===4)&&b.hp<=b.maxHp*.36)return change(phase+1,[b.i]);
 if(!b.hp){
  run.kills++;p.until=0;order.push(b.i);b.active=false;burst(b.x,b.y,col[b.i],112,500);ring(b.x,b.y,col[b.i],360,.95);shake=12;
  let ids=bots.filter(u=>u.hp).map(u=>u.i);
  if(!ids.length){beginCue('victory',b)}
  else {const killed={...b};P.hp=min(P.maxHp,P.hp+12);change(ids.length===2?4:6,ids);beginCue(ids.length===2?'transfer':'wake',killed)}
 }
}

// Each harvested core discharges once, in kill order, before the survivor's
// original last-stand move. The player can keep dealing damage throughout.
const echoBeats=[.92,.88,.84],echoSquares=[[0,53],[127,159],[236,268]];
function armEchoes(b){
 if(!finalDuel()||!b.active||b.lastStand||!b.hp||b.hp>.28*b.maxHp||
    wave<2||time<b.minFinal||p.scene||p.stop||p.reflect)return;
 b.lastStand=true;
 b.lift=b.specialUntil=0;b.pending=null;b.fixed=time+.21;
 b.cast=['СВЕРХНОВАЯ','ГНЕВ КОРОЛЯ','СМЕРТНЫЙ ЧАС'][b.i];
 wave=0;events=[];shots=[];shake=6;
 const sequence=[...order,b.i];
 let start=time+.32;
 for(const [j,id] of sequence.entries()){
   const fire=start+echoBeats[j],end=fire+.21;
   events.push({kind:'coreEcho',i:b.i,id,j,start,fire,end});
   start=end+.14
 }
 clock=start+.29;
 b.timer=clock+4.62;
 p.echo={sequence,until:clock};
 p.warning=b.cast;p.until=clock+1.66;
 snd(282,42,.53,.077,'triangle');
}
function echoStep(h,d){
 if(time<h.start||time>=h.end)return;
 if(!h.marked){
   // The geometry and the target freeze together on the first visible frame.
   h.marked=true;h.x=p.x;h.y=p.y;
   h.origin=clamp(p.x,110,1290);
   h.lanes=h.id===0?[-216,0,216].map(x=>[x,PI/2,24]):[[0,.64,27],[0,-.64,27]];
   const f=[493.88,587.33,739.99][h.j];
   snd(f*.5,f,.28,.044,'triangle')
 }
 if(d<0)return;
 if(!h.fired){
   h.fired=true;shake=max(shake,3.8);
   bots[h.i].kick=1;
   burst(h.x,h.y,col[h.id],22,257);
   scar(h.x,h.y,.72);snd(174,37,.305,.078,'triangle')
 }
 const x=p.x-h.x,y=p.y-h.y;
 const struck=h.id===2
  ?echoSquares.some(([lo,hi])=>max(abs(x),abs(y))>=lo&&max(abs(x),abs(y))<hi)
  :h.lanes.some(([offset,a,r])=>abs(y*cos(a)-(x-offset)*sin(a))<r);
 if(struck&&!h.spent){
   const hp=P.hp;
   hurt(19);h.spent=P.hp<hp
 }
}
function counter(){
 if(state!=='run'||!p.stop)return false;
 p.stop=0;p.reflect=.43;p.inv=1.02;
 p.until=0;shake=9;ring(p.x,p.y,mint,304);
 snd(183,1260,.43,.085,'triangle');
 return true
}
function discharge(){
 if(state!=='run'||delay>0||p.charge<100)return;
 p.charge=0;p.boost=3.1;p.inv=max(p.inv,.5);ring(p.x,p.y,mint,430);shake=6;snd(980,56,.55,.085,'triangle');
 shots=shots.filter(z=>hypot(z.x-p.x,z.y-p.y)>420)
}
const titles=[
 ['Кресты ВЗС','Корона','Рассечение','Созвездие','Последний выброс','Затмение','Двойная звезда','Призма','Параллакс'],
 ['Дождь мечей','Разлом','Крест короля','Печь','Последний разруб','Удар наковальни','Суд короля','Лавовый след','Двойной взмах'],
 ['Коса-бумеранг','Глитч-бомбы','Боковые лучи','Клинки','Красный протокол','Откат','Разрез портала','Парные косы','Битый сектор']
];
function emit(i,x,y,a,s,r=8,life=4,turn=0,bounces=0){
 shots.push({i,x,y,a,s,r,life,turn,bounces,near:false})
}
// Overload II. Times include a clear beat after the last hazard expires.
const duelTempo=[[2.78,2.9],[2.92,3.63],[2.83,2.92]];
const seam=(U+D)*.5,sectorW=(R-L)/8;
function penultimateCast(b,k,add,link){
 const sign=link.sign;
 const put=(kind,prop,after,duration,warn)=>add(kind,{duet:true,...prop},after,duration,warn);
 if(b.i===0){
  if(k===7){
   const target=clamp(p.x+sign*144,L+172,R-172);
   put('prism',{x:target,r:20},0,1.31,1.01)
  }else{
   for(let j=0;j<2;j++)put('parallax',{
    x:p.x+sign*j*124,y:p.y,slope:.33*sign*(j?-1:1),pitch:248,r:19
   },j*1.29,.26,.96)
  }
 }else if(b.i===1){
  if(k===7){
   // Each fissure locks independently on its first visible frame.
   for(let j=0;j<3;j++)put('fissure',{rx:91,ry:73},j*.63,.32,.90)
  }else{
   const upper=p.y<seam;
   for(let j=0;j<2;j++)put('cleave',{side:j?-b.face:b.face,upper:j?!upper:upper,r:25},j*1.67,.66,.96)
  }
 }else if(k===7){
  const y=clamp(p.y,U+78,D-78);
  for(const side of [-1,1])put('twins',{side,y,r:32},0,1.38,1.01)
 }else{
  const parity=sectorID(p.x,p.y);
  for(let j=0;j<2;j++)put('sector',{parity:parity^j},1.3*j,.27,.98)
 }
 b.charge=time+.9;
 snd([390,137,287][b.i],[986,264,792][b.i],.32,.028,'triangle')
}
// Geometry used for both the animated shapes and damage.
function prismX(h,side,q){
 const start=side<0?max(L,h.x-334):min(R,h.x+334);
 return mix(start,h.x+side*93,smooth(q/.87))
}
function parallaxX(h,y){return h.x+h.slope*(y-h.y)}
function cleaveX(h,y,q){
 const origin=h.upper?U:seam,dy=2*(y-origin)/(seam-U)-1;
 return 700+h.side*((q-.5)*(R-L+180)+36*(1-dy*dy))
}
function twinPoint(h,q){return [700+h.side*(q-.5)*(R-L),h.y+44*cos(PI*q)]}
function sectorID(x,y){return (clamp(floor((x-L)/sectorW),0,7)+(y<seam?0:1))&1}
function penultimateTick(h,b,d,q){
 if(time<h.start)return;
 if(!h.marked){
  h.marked=true;
  if(h.kind==='fissure'){
   h.x=p.x;h.y=p.y;snd(137,249,.19,.034,'triangle')
  }
 }
 if(d<0||time>h.end)return;
 if(!h.fired){
  h.fired=true;b.kick=1;
  if(h.kind!=='twins'||h.side===1){
   shake=max(shake,2.4);
   snd([1056,163,671][b.i],[316,44,129][b.i],.24,.044,'triangle')
  }
  if(h.kind==='fissure'){
   scar(h.x,h.y,.62);burst(h.x,h.y,'#ffad4e',14,183)
  }
 }
 const dx=p.x-h.x,dy=p.y-h.y;
 switch(h.kind){
  case 'prism':
   if(min(abs(p.x-prismX(h,-1,q)),abs(p.x-prismX(h,1,q)))<h.r)hurt(16);
   break;
  case 'parallax':{
   const a=(p.x-parallaxX(h,p.y))/h.pitch;
   if(abs(a-round(a))*h.pitch<h.r)hurt(16);
   break
  }
  case 'fissure':
   if(abs(dx)/h.rx+abs(dy)/h.ry<1)hurt(16);
   break;
  case 'cleave':
   if((p.y<seam)===h.upper&&abs(p.x-cleaveX(h,p.y,q))<h.r)hurt(17);
   break;
  case 'twins':{
   const [x,y]=twinPoint(h,q);
   intercept(h,x,y,h.r,16);break
  }
  case 'sector':
   if(sectorID(p.x,p.y)===h.parity)hurt(16);
   break
 }
}

function finalDuel(){return phase===6&&order.length===2}
function cast(b,k,link){
 const i=b.i,anger=order.length,rate=1+.09*anger,final=finalDuel(),wait=(final?.81:.94)/rate;
 const dx=p.x-b.x,dy=p.y-b.y,aim=atan2(dy,dx),px=clamp(p.x+p.vx*.18,L+30,R-30),py=clamp(p.y+p.vy*.18,U+30,D-30);
 let x=b.x,y=b.y;
 function add(kind,extra,after=0,duration=.28,warn=wait){
 const start=time+after,fire=start+warn;
 events.push({i,kind,x,y,a:aim,start,fire,end:fire+duration,...extra});
 b.timer=max(b.timer,fire+duration)
 }
 if(!(b.lastStand&&k===4))b.cast=titles[i][k];b.charge=time+wait;b.fixed=time+(i===0?0:.29);
 if(i&&abs(p.x-b.x)>48)b.face=p.x>=b.x?1:-1;
 if(i===2&&(k===0||k===5||k===6||k===7)&&!p.taught){
  p.taught=true;p.teach=time+2.65
 }
 if(k===7||k===8)return penultimateCast(b,k,add,link);
 if(k>=5)return special(b,k,add,link);
 const safe=link.safe,Ygap=link.y,sg=link.sign;
 function fan(n,after=0){
  const mid=atan2(580-y,clamp(px,330,1070)-x);
  for(let j=0;j<n;j++){
   let a=clamp(mid+(j-(n-1)*.5)*.37,.23,PI-.23);
   add('ray',{a,r:11},after+(sg>0?j:n-1-j)*.21,.26,wait)
  }
 }
 function starfall(n,after=0){
  for(let j=0;j<n;j++){
   let X=j?clamp(px+(j%2?sg:-sg)*ceil(j/2)*194,L+35,R-35):px;
   add('star',{x:X,y:clamp(py+sin(j*4.15)*113,U+39,D-39),a:j*.55,num:final?7:5,r:32},after+j*.38,.18,.89/rate)
  }
 }
 function rain(center,after,width){
  const lane=(R-L)/9,slot=clamp(floor((center-L)/lane),0,8);
  const lo=clamp(slot-floor(width/2),0,9-width);
  add('rain',{left:L+lo*lane,right:L+(lo+width)*lane,lane},after,.46,final?.89:.99)
 }
 function wall(vertical,gap,half,rev,after=0){
  add('wall',{vertical,gap,half,rev,r:12},after,(vertical?2.06:1.25)/rate,.76)
 }
 function blades(n,after){
  for(let j=0;j<n;j++){
   let m=(j+wave)%4;
   let X=m===0?L:m===2?R:clamp(px+(j%3-1)*240,L+85,R-85);
   let Y=m===1?U:m===3?D:U+50+((j*155+wave*83)%242);
   add('dart',{x:X,y:Y,a:atan2(py-Y,px-X)},after+j*.25,.08,.55)
  }
 }
 if(i===0){
  if(k===0){
   fan(final?5:3);
   if(final)add('ray',{a:atan2(580-y,px-x),r:24,heavy:true},1.16,.54,.65)
  }else if(k===1){
   for(let j=0;j<(final?3:1);j++)add('rebound',{x:700,y:204,a:clamp(atan2(py-204,px-700)+j*.16,.58,PI-.58),num:3},.46*j,.11,.6)
   if(final)fan(3,1.17)
  }else if(k===2){
   wall(true,Ygap,final?54:72,sg>0);
   if(final)starfall(2,.59)
  }else if(k===3){
   starfall(final?4:2);
   if(final)fan(3,1.19)
  }else{
   add('gather',{x:700,y:204},0,.08,1.12);
   for(let j=0;j<5;j++)add('star',{x:clamp(px,424,976)+sg*(j-2)*184,y:489+(j%2)*154,num:final?7:5,r:30,a:j*.49},1.07+.115*j,.14,.74);
   for(let j=-3;j<=3;j++)if(j!==0){
    let X=clamp(px,240,1160)+j*166;
    add('cut',{x:X,y:567,a:PI/2+j*.17,r:10},2.14,.31,1.13)
   }
   if(b.lastStand){
    for(let j=0;j<2;j++)add('rebound',{x:700,y:204,a:clamp(atan2(py-204,px-700)+j*.28,.48,PI-.48)},1.94+.28*j,.12,.54)
   }
   if(final)add('ray',{r:21,a:atan2(580-y,px-x),heavy:true},3.09,.46,.88);
  }
 }else if(i===1){
  if(k===0){
   let n=final?1:2;
   rain(safe,0,n);
   if(final)rain(safe+sg*143,1.23,n)
  }else if(k===1){
   wall(false,safe,final?60:84,false);
   for(let j=-1;j<=1;j++){
    let X=clamp(safe+j*213,L+45,R-45);
    if(!final&&!j)continue;
    add('vent',{x:X,y:D-14,r:32},.48+.28*(j+1),.23,.69)
   }
  }else if(k===2){
   b.fixed=time+wait+(final?1.68:1.28);
   let speed=sg*(final?1.18:.87);
   for(let j=0;j<4;j++)add('ray',{a:aim+.41+j*PI/2,turn:speed,r:10},0,final?1.65:1.25)
  }else if(k===3){
   let X=clamp(px,L+190,R-190);
   for(let j=0;j<(final?2:1);j++)add('forge',{x:X,y:564,a:sg*(.45-j*.96),r:final?.39:.54},j*.68,1.24,.72);
   add('vent',{x:X,y:564,r:90,core:true},final?1.94:1.19,.29,.75)
  }else{
   rain(safe,0,2);
   for(let j=-2;j<=2;j++)for(let side of [-1,1])add('cut',{x:safe+j*249,y:575,a:PI/2+.52*side,r:13},1.02+(side>0?.45:0),.21,.88);
   for(let j=0;j<2;j++)add('forge',{x:safe,y:566,a:sg*(.5-j),r:.41},1.98+.53*j,1.09,.65);
   if(b.lastStand)wall(false,safe,71,true,2.01);
   if(final)add('vent',{x:safe,y:566,r:88,core:true},3.14,.27,.89)
  }
 }else{
  if(k===0){
   const n=final?2:1;b.fixed=time+.65+.43*(n-1);
   const u=x+b.face*(final?78:65),v=y+17;
   for(let j=0;j<n;j++)add('scythe',{x:u,y:v,a:atan2(p.y-v,p.x-u)+(j?sg*.38:0),r:26,dist:min(1280,hypot(p.x-u,p.y-v)+124)},.43*j,1.69,.61);
   if(final)add('switch',{j:1,sg,r:23},1.08,.67,.71);
  }else if(k===1){
   for(let j=0;j<(final?4:2);j++){
    let X=clamp(px+sg*(j%2?-1:1)*ceil(j/2)*163,L+36,R-36);
    add('bomb',{x:X,y:clamp(py+sin(j*4.6)*109,U+40,D-40),X:x,Y:y,r:12},j*.39,.26,.88)
   }
  }else if(k===2){
   for(let j=0;j<(final?4:3);j++){
    let Y=j%3===0?py:j%3===1?(py>566?U+68:D-66):570;
    add('ray',{x:j%2?L:R,y:Y,a:j%2?0:PI,r:13},j*.365,.26,.57)
   }
   if(final)add('echo',{j:0},1.04,.65,.58);
  }else if(k===3){
   if(final)for(let j=0;j<3;j++)add('switch',{j,sg,r:23},j*.59,.65,.69);
   else{add('switch',{j:2,sg,r:23},.09,.63,.77);blades(2,.71)}
  }else{
   wall(false,safe,74,false);
   blades(4,.69);
   wall(true,Ygap,60,sg<0,1.27);
   if(final)blades(4,2.42);
   if(b.lastStand&&!b.parried){
    add('duel',{x:px,y:U},2.9,.07,.69)
   }else add('scythe',{x:safe,y:U,a:PI/2,r:35,dist:D-U},2.68,1.07,.68)
  }
 }
}
// Each cue is [move, offset]. A shared corridor keeps simultaneous gates aligned.
const scores={
 '012':[
 [[0,.67],[0,0],[2,.14]],
 [[2,0],[1,.22],[0,1.14]],
 [[1,.05],[2,.52],[3,1.22]],
 [[3,.64],[3,0],[2,1.19]],
 [[0,.91],[1,.36],[1,0]]],
 '01':[
 [[3,.67],[0,0]],[[2,0],[1,.32]],[[0,0],[3,.68]],[[1,0],[2,.48]]],
 '02':[
 [[0,0],null,[0,.34]],[[2,.27],null,[1,0]],[[3,.75],null,[2,0]],[[1,.1],null,[3,.62]]],
 '12':[
 [null,[0,0],[2,.12]],[null,[3,0],[0,.47]],[null,[2,.44],[3,0]],[null,[1,.28],[1,0]]]
};
function chooseWave(){
 const team=active(),n=team.length,j=wave++,single=n===1;
 // Only a double core absorption unlocks finishers and powered-up variants.
 const final=finalDuel();
 const penultimate=single&&phase===5&&order.length===1;
 let key=team.map(b=>b.i).join(''),score=single?null:scores[key][j%scores[key].length];
 let sign=(p.x<290?1:p.x>1110?-1:(j+first)%2?1:-1);
 let link={sign,safe:clamp(p.x+sign*(final?126:94),L+105,R-105),y:clamp(p.y+(p.y>567?-81:81),U+81,D-81)};
 for(let b of team){
  let seq=[[0,3,1,2],[0,2,1,3],[0,1,2,3]][b.i];
  let [k,offset]=single?[seq[j%4],0]:score[b.i];
  if(final){
    if(b.lastStand)k=j===0?4:[6,5,1,0,3,2][(j-1)%6];
    else k=[5,6,4,1,3,0,2,6,5,3,4,0,1,2][j%14];
  }
  if(penultimate){
   // Open with both new moves. A familiar attack gives the player a breather.
   k=[7,8,seq[0],8,7,seq[2],7,8,seq[3],8,7,seq[1]][j%12]
  }
  b.pending={when:time+offset,k,link}
 }
 const move=team[0].pending.k;
 const anvil=move===5&&team[0].i===1;
 const recovery=move===7||move===8?duelTempo[team[0].i][move-7]:
   anvil?ANVIL.interval+ANVIL.warn+ANVIL.travel+.25:
   move>=5?3.34:move===4?4.65:single?(final?2.13:phase===0?2.86:2.4):n===2?(phase===4?2.62:3.03):3.16;
 clock=time+recovery;
}
function updateBots(dt){
 let A=bots[1],B=bots[2];
 for(let b of bots){
 let i=b.i;
 b.hit=max(0,b.hit-dt);b.kick=max(0,b.kick-3*dt);
 b.fade=clamp(b.fade+dt*(b.active?(i?2.9:time<.87?0:1.33):-2.2));
 if(!i){b.x=700;b.y=326+sin(t*1.65)*3}
 if(!b.active)continue
 if(b.pending&&time>=b.pending.when){let q=b.pending;b.pending=null;cast(b,q.k,q.link);snd(280+i*110,530+i*120,.19,.024)}
 if(!i)continue;
 const e=actors[i];
 walk(b,i===1?B:A,dt*(e.tennFreeze>0?0:e.hzSlow>0||e.tennSlow>0||e.slowT>0?.55:1));
 e.slowT=max(0,e.slowT-dt)
 }
}
function eventStep(h){
 const b=bots[h.i],d=time-h.fire,q=clamp(d/(h.end-h.fire));
 if(h.kind==='coreEcho')return echoStep(h,d);
 if(h.duet)return penultimateTick(h,b,d,q);
 prepareMove(h,b,q);
 if(d<0)return;
 if(h.kind.startsWith('vzs')){starTick(h,d,q);return}
 if(!h.fired){
 h.fired=true;b.kick=1;shake=max(shake,2.7);
 if(h.kind==='anvil'){
  scar(h.x,h.y,1.46);
  b.x=h.landX;b.y=h.landY;b.lift=0;shake=10;
  burst(h.x,h.y,'#ff992a',47,422);snd(171,28,.5,.14,'triangle')
 }
 if(h.kind==='rain')scar(clamp(h.right+52,L+85,R-85),D-33,.8);
 if(h.kind==='bomb'||h.kind==='star'||h.core)scar(h.x,h.y,h.core?1:.63);
 if(h.kind==='rain'||h.kind==='court'){snd(480,51,.31,.09,'sawtooth');shake=5}
 if(h.kind==='switch')snd(962,139,.32,.041,'triangle');
 snd([810,170,535][h.i],54,.2,.035,'triangle');
 if(h.kind==='duel'){scoreStop();
   b.parried=true;p.stop=1.12;shots=[];b.fixed=time+.54;
   snd(470,45,.6,.08,'triangle')
 }
 if(h.heavy)for(let j=-1;j<=1;j+=2)for(let l=70;l<770;l+=84){
 let x=h.x+cos(h.a)*l,y=h.y+sin(h.a)*l;
 if(y>U&&y<D&&x>L&&x<R)emit(0,x,y,h.a+j*PI/2,257,8,1.67)
 }
 if(h.kind==='rebound')for(let j=-1;j<=1;j++)emit(0,h.x,h.y,h.a+j*.38,392+order.length*28,10,3.36,0,2);
 if(h.kind==='vent'&&!h.core)for(let j=-1;j<=1;j++)emit(1,h.x,h.y,-PI/2+j*.46,446,11,1);
 if(h.kind==='star'){
 let count=h.num||4;
 for(let j=0;j<count;j++)emit(h.i,h.x,h.y,h.a+j*tau/count,(h.num?241:296)+order.length*24,h.num?8:10,4,h.spin||0);
 ring(h.x,h.y,col[h.i],95,.3)
 }
 if(h.kind==='dart')emit(2,h.x,h.y,h.a,641,10,2.3);
 if(h.kind==='vent'||h.kind==='star')burst(h.x,h.y,col[h.i],17);
 }
 if(d>h.end-h.fire)return;
 newDamage(h,b,d,q);
 let dx=p.x-h.x,dy=p.y-h.y,r=h.r+8;
 if(h.kind==='ray'||h.kind==='cut'){
 let a=h.a+(h.turn||0)*d;
 if((h.kind==='cut'||dx*cos(a)+dy*sin(a)>0)&&abs(dx*sin(a)-dy*cos(a))<r)hurt(18)
 }
 if(h.kind==='vent'||h.kind==='star'){if(hypot(dx,dy)<r)hurt(16)}
 if(h.kind==='rain'&&(p.x<h.left+8||p.x>h.right-8)&&abs(p.y-(U-18+q*(D-U+56)))<60)hurt(20);
 if(h.kind==='bomb'&&min(abs(dx),abs(dy))<r)hurt(18);
 if(h.kind==='forge'){
  let dist=hypot(dx,dy),gap=abs(sin(atan2(dy,dx)-h.a));
  if(abs(dist-(1-q)*342)<19 && gap>sin(h.r))hurt(18)
 }
 if(h.kind==='scythe'){
 const z=sin(q*PI)*h.dist,arc=sin(q*tau)*77;
 h.X=h.x+cos(h.a)*z-sin(h.a)*arc;h.Y=h.y+sin(h.a)*z+cos(h.a)*arc;
 intercept(h,h.X,h.Y,r,18);
 }
 if(h.kind==='wall'){
 let u=h.rev?1-q:q;
 h.pos=h.vertical?mix(L,R,u):mix(U,D,u);
 if(abs((h.vertical?p.x:p.y)-h.pos)<r&&abs((h.vertical?p.y:p.x)-h.gap)>h.half-8)hurt(18)
 }
}
function step(dt){
 if(state==='pause')return;
 if(state==='run'&&p.scene){t+=dt;tickCue(dt);return}
 if(state==='run'&&p.stop>0){
  p.stop=max(0,p.stop-dt);
  if(!p.stop){p.inv=0;hurt(32);burst(p.x,p.y,red,37,527);ring(p.x,p.y,red,204)}
  return
 }
 if(state==='run'&&p.reflect>0){
  p.reflect=max(0,p.reflect-dt);
  if(!p.reflect){
   let e=bots[2];
   burst(e.x,e.y,mint,54,375);ring(e.x,e.y,mint,264);damage(e,305);snd(484,52,.52,.09)
  }
  return
 }
 t+=dt;flash=max(0,flash-dt);shake=max(0,shake-dt*19);
 for(let z of fx){z.life-=dt;if(!z.r){z.x+=z.dx*dt;z.y+=z.dy*dt;z.dx*=1-dt*2;z.dy*=1-dt*2}}
 fx=fx.filter(z=>z.life>0);
 if(state!=='run')return;
 time+=dt;delay=max(0,delay-dt);
 scoreTick(dt);
 for(let key of ['inv','cd','fire','dash','boost'])p[key]=max(0,p[key]-dt);
 if(finalDuel())armEchoes(bots[lock]);
 if(!delay&&time>=clock)chooseWave();
 updateBots(dt);
 for(let h of events)eventStep(h);
 events=events.filter(h=>time<h.end);
 for(let z of shots){
 z.a+=z.turn*dt;z.x+=dt*z.s*cos(z.a);z.y+=dt*z.s*sin(z.a);z.life-=dt;
 if(z.y>=U+8)z.entered=true;
 if(z.bounces>0&&z.entered){
  if((z.x<L+9&&cos(z.a)<0)||(z.x>R-9&&cos(z.a)>0)){z.a=PI-z.a;z.bounces--}
  if((z.y<U+9&&sin(z.a)<0)||(z.y>D-9&&sin(z.a)>0)){z.a=-z.a;z.bounces--}
 }
 let d=hypot(z.x-p.x,z.y-p.y);
 if(d<65&&blockLavaProjectile(X(z.x),Y(z.y),z.r*scale,7)){z.life=0;continue}
 if(d<z.r+8&&!p.inv){hurt(12);z.life=0}
 else if(d<z.r+32&&!z.near){z.near=true;p.charge=min(100,p.charge+4)}
 }
 shots=shots.filter(z=>z.life>0&&z.x>L-16&&z.x<R+16&&z.y>(z.entered?U-16:158)&&z.y<D+16);
 if(state!=='run'||delay||p.stop)return;
 for(let z of hits){
 let b=bots[z.id],dx=b.x-z.x,dy=b.y-(b.lift||0)-z.y,d=hypot(dx,dy)||1;
 if(d<43){
  z.done=true;burst(b.x,b.y,col[b.i],3,84);
  damage(b,78);
  if(delay||state!=='run')break
 }else{z.x+=dx/d*dt*1590;z.y+=dy/d*dt*1590}
 }
 hits=hits.filter(z=>!z.done)
}
// A stride covers two alternating steps. Only travel across the floor advances it.
function walk(b,other,dt){
 const heavy=b.i===1,speed=(heavy?96:116)*(1+.045*order.length),stride=heavy?32:34;
 if(!b.walking||b.fade<.055){
  b.walking=true;b.wx=0;b.wy=0;b.run=b.stride=b.lean=0;
  b.face=p.x>b.x?1:-1;b.turnAfter=0;b.walkX=b.face;b.walkY=0;
 }
 const planted=time<b.fixed||time<b.specialUntil;
 const ease=1-Math.exp(-dt*13);
 if(planted){
  b.wx=b.wy=0;b.run*=1-ease;b.lean*=1-ease;
  return
 }
 const side=b.x<p.x?-1:1;
 // Yarim presses into sword range. Error keeps his distance along the other lane.
 const range=heavy?146:298;
 let X=p.x+side*range,Y=heavy?clamp(p.y,505,630):569+80*Math.sin(time*.92+.8);
 X=clamp(X,139,1261);
 if(Math.abs(X-p.x)<113)Y=p.y>563?481:653;
 let dx=X-b.x,dy=Y-b.y,d=hypot(dx,dy)||1;
 let v=clamp((d-12)*2.35,0,speed);
 let vx=dx/d*v,vy=dy/d*v;
 for(const target of [p,other]){
  if(target===other&&!target.active)continue;
  let rx=b.x-target.x,ry=b.y-target.y;
  let len=hypot(rx,ry);
  if(len<1){rx=heavy?-1:1;ry=0;len=1}
  const avoid=target===p?125:226;
  if(len>=avoid)continue;
  const push=clamp((avoid-len)/(target===p?50:65));
  const inward=Math.min(0,(vx*rx+vy*ry)/len);
  vx+=(speed*push-inward)*rx/len;vy+=(speed*push-inward)*ry/len;
  if(target===other&&Math.abs(ry)<68)vy+=push*(heavy?-1:1)*71
 }
 const scale=Math.min(1,speed/(hypot(vx,vy)||1));
 const blend=1-Math.exp(-(heavy?7:9)*dt);
 b.wx=mix(b.wx,vx*scale,blend);b.wy=mix(b.wy,vy*scale,blend);
 const oldX=b.x,oldY=b.y;
 b.x=clamp(b.x+b.wx*dt,109,1291);b.y=clamp(b.y+b.wy*dt,479,654);
 dx=b.x-oldX;dy=b.y-oldY;d=hypot(dx,dy);
 const effort=clamp(d/(dt*speed||1));
 b.run=mix(b.run,clamp(effort*1.5),ease);
 if(d>.001){
  b.walkX=mix(b.walkX,dx/d,ease);b.walkY=mix(b.walkY,dy/d,ease);
  b.stride+=d*PI/stride
 }
 b.lean=mix(b.lean,dx/(dt*speed||1)*.036,ease);
 if((p.x-b.x)*b.face<-68&&time>=b.turnAfter){
  b.face=-b.face;b.turnAfter=time+.55
 }
}

// The marked impact disk includes the player's hit radius. The two side
// openings in the shockwave use the same angles on screen and in collision.
const ANVIL={warn:1,interval:1.55,travel:1.04,radius:95,reach:467,halfWidth:19,gap:PI/6};
function anvilRadius(q){return ANVIL.radius+q*ANVIL.reach}
function anvilHits(dx,dy,d,q){
 const dist=hypot(dx,dy);
 if(d<.21&&dist<ANVIL.radius)return true;
 return abs(dy)>dist*sin(ANVIL.gap)&&abs(dist-anvilRadius(q))<ANVIL.halfWidth
}
function special(b,k,add,link){
 const x=clamp(p.x+p.vx*.12,L+105,R-105),y=clamp(p.y+p.vy*.12,U+68,D-68),sg=link.sign;
 if(!b.i)return starCast(b,k,add,link);
 if(b.i===1){
  if(k===5){
   // Two landings. Lock each point only when the telegraph opens.
   b.specialUntil=time+ANVIL.interval+ANVIL.warn+.38;
   for(let j=0;j<2;j++)add('anvil',{r:ANVIL.radius,j},j*ANVIL.interval,ANVIL.travel,ANVIL.warn)
  }else{
   b.fixed=time+2.84;
   let a=atan2(p.y-571,p.x-700);
   if(hypot(p.y-571,p.x-700)<80)a=0;
   for(let j=0;j<3;j++)add('court',{x:700,y:571,a:a+sg*(j===1?0:PI/6),r:.265,j},j*.99,.23,.81)
  }
 }else if(k===5){
  add('trace',{points:[],j:0},0,1.46,1.83);
  for(let j=0;j<3;j++)add('echo',{j},.07+j*.54,.52,.66);
 }else{
  for(let j=0;j<4;j++)add('switch',{j,sg,r:24},.61*j,.65,.71);
 }
}
function limitPoint(x,y,a){
 let dx=cos(a),dy=sin(a),m=min((dx>0?R-x:L-x)/(dx||-1e-6),(dy>0?D-y:U-y)/(dy||-1e-6));
 return [x+dx*m,y+dy*m]
}
function prepareMove(h,b,q){
 if(time<h.start)return;
 if(!h.marked){
  h.marked=true;
  if(h.kind==='anvil'){
   h.X=b.x;h.Y=b.y;
   // Clamp the body independently: the marked point must not shift near walls.
   h.x=p.x;h.y=p.y;
   b.face=h.x<L+160?-1:h.x>R-160?1:h.x>b.x?1:-1;
   h.landX=clamp(h.x-b.face*104,109,1291);h.landY=clamp(h.y-74,479,654);
   snd(96,580,.44,.044,'triangle')
  }
  if(h.kind==='echo'){h.x=p.x;h.y=p.y}
  if(h.kind==='switch'){
   let angle=[.33,-.81,.94,-.2][h.j]*h.sg;
   let x=clamp(p.x+p.vx*.08,L+56,R-56),y=clamp(p.y+p.vy*.08,U+50,D-50);
   let P=limitPoint(x,y,angle),Q=limitPoint(x,y,angle+PI);
   if(h.j%2)[P,Q]=[Q,P];
   [h.x,h.y]=P;[h.X,h.Y]=Q;h.a=atan2(h.Y-h.y,h.X-h.x);
   snd(780,136,.14,.029,'square')
  }
 }
 let z=clamp((time-h.start)/(h.fire-h.start));
 if(h.kind==='anvil'&&time<h.fire){
  let f=clamp((z-.17)/.83),v=f*f*(3-2*f);
  b.x=mix(h.X,h.landX,v);b.y=mix(h.Y,h.landY,v);b.lift=178*sin(PI*f);
 }
 if(h.kind==='trace'&&time<h.fire-.26&&(h.points.length===0||time>=h.sample)){
  h.points.push([p.x,p.y]);h.sample=time+.036
 }
}
function traceAt(h,q){
 let idx=clamp(q)*(h.points.length-1),j=floor(idx),P=h.points[j],Q=h.points[min(j+1,h.points.length-1)];
 return [mix(P[0],Q[0],idx-j),mix(P[1],Q[1],idx-j)]
}
function newDamage(h,b,d,q){
 let dx=p.x-h.x,dy=p.y-h.y,dist=hypot(dx,dy);
 switch(h.kind){
 case 'court':{
  let a=atan2(dy,dx)-h.a;
  if(dist<48||abs(sin(a*3))>sin(h.r*3))hurt(20);
  break
 }
 case 'anvil':
  if(anvilHits(dx,dy,d,q))hurt(21);
  break;
 case 'switch':{
  let v=.5-.5*cos(q*PI);
  intercept(h,mix(h.x,h.X,v),mix(h.y,h.Y,v),h.r+8,17);
  break
 }
 case 'trace':{
  let [X,Y]=traceAt(h,1-q);
  intercept(h,X,Y,39,19);
  break
 }
 case 'echo':if(abs(dist-176*q)<17)hurt(16);break
 }
}

function intercept(h,x,y,r,n){
 const d=hypot(x-p.x,y-p.y);
 if(p.dash>0&&d<r+13){
  h.end=time;
  burst(x,y,mint,19,274);ring(x,y,mint,88,.33);
  p.charge=min(100,p.charge+15);
  hits.push({id:2,x,y,reflected:true});snd(386,1490,.19,.05,'triangle');
 }else if(d<r)hurt(n)
}

// The same perspective projection drives the floor shadows and the hit test.
function vzsSpacing(y){return (y-205)*.78}
function starCast(b,k,add,link){
 if(k===5){
  const u=(p.x-700)/vzsSpacing(p.y);
  for(let j=0;j<2;j++)add('vzsEclipse',{
   shift:u-floor(u)-.5+j*.5, fraction:phase===6?.218:.244,
   x:700,y:205
  },j*1.53,.39,1.07);
  snd(180,660,.86,.047,'triangle')
 }else{
  add('vzsBinary',{x:clamp(p.x,L+201,R-201),y:575,sign:link.sign,
   gap:phase===6?.40:.48},0,2.32,.78);
  snd(126,616,.71,.051,'triangle')
 }
}
function vzsOrbit(h,d){
 const v=clamp(d/1.26),a=h.sign*(v*PI*1.23-.47);
 const radius=(1-clamp((v-.68)/.32))*(202-26*v);
 return {u:radius*cos(a),v:radius*sin(a)*.68}
}
function starTick(h,d,q){
 if(h.kind==='vzsEclipse'){
  const width=vzsSpacing(p.y),lane=(p.x-700)/width-h.shift;
  if(abs(lane-round(lane))*width>h.fraction*width-8)hurt(19);
  if(!h.ignited){
   h.ignited=true;ring(700,205,'#fff2bb',255,.41);
   snd(960,93,.35,.096,'triangle')
  }
  return
 }
 const dx=p.x-h.x,dy=p.y-h.y;
 if(d<1.26){
  const {u,v}=vzsOrbit(h,d);
  const k=clamp((dx*u+dy*v)/max(1,u*u+v*v),-1,1);
  if(hypot(dx-k*u,dy-k*v)<16||min(hypot(dx+u,dy+v),hypot(dx-u,dy-v))<35)hurt(17)
 }else{
  if(!h.collapsed){scar(h.x,h.y,1.2);
   h.collapsed=true;burst(h.x,h.y,'#fff1c7',37,451);shake=max(4,shake);
   snd(156,35,.61,.127,'sawtooth');snd(775,87,.43,.058,'triangle')
  }
  const dist=hypot(dx,dy),radius=(d-1.26)*1130;
  if(abs(dist-radius)<22&&(dist<28||abs(dx)+8>dist*sin(h.gap)))hurt(20)
 }
}

// Cutscenes run on a separate clock so no hazard, hit or cooldown can advance.
function beginCue(kind,dead=null){
 scoreStop();
 let length={sync:3.08,transfer:3.29,wake:6.95,victory:3.64}[kind];
 const snap=dead?{...dead}:null;
 p.scene={kind,age:0,length,dead:snap};
 p.stop=p.reflect=p.dash=0;p.vx=p.vy=0;p.teach=0;events=[];shots=[];hits=[];fx=[];
 p.inv=delay=.015;clock=time+delay;flash=shake=0;
 for(let b of bots){
  b.fade=b.active?1:0;
  b.run=b.lean=b.kick=b.hit=b.lift=0;
  if(b.i&&b.active){
    b.x=clamp(b.x,180,1220);b.y=clamp(b.y,500,625);
    b.face=b.x<700?1:-1
  }
 }
 if(kind==='sync'){
  for(let i of [1,2]){let b=bots[i];b.x=i===1?350:1050;b.y=526}
  p.x=700;p.y=672;sting('sync',0)
 }else{
  if(kind==='wake'){
   const survivor=active()[0];
   if(survivor.i){
    survivor.x=700;survivor.y=540;
    if(dead.i&&abs(dead.x-700)<231){
      p.scene.approach=survivor.x=dead.x<700?986:414
    }
   }
   if(survivor.i&&abs(p.x-700)<135)p.x=462;
  }
  sting('break',dead.i)
 }
}
function tickCue(dt,skip=false){
 const scene=p.scene;
 if(!scene)return;
 let {kind,length,dead,age}=scene;
 const n=scene.age=skip?length:min(length,age+dt);
 const cross=at=>age<at&&n>=at;
 if(dead&&cross(.82)){
  scar(dead.x,dead.i?dead.y+38:U+26,1.5)
 }
 if(dead&&kind!=='victory'){
  if(cross(1.18)&&!skip)sting('transfer',dead.i);
  if(cross(2.31)){
   // Keep prior damage as a fraction of hull strength, including on skip.
   const next=hull[order.length];
   for(let b of active()){
    b.hp=round(b.hp*next/b.maxHp);
    b.maxHp=next;
    b.cells.push(dead.i);
   }
   if(!skip)snd(155,775,.42,.06,'triangle')
  }
  if(kind==='wake'){
   if(scene.approach){
    const k=clamp((n-1.01)/.48);
    bots[lock].x=mix(scene.approach,700,k*k*(3-2*k))
   }
   if(cross(2.94)&&!skip)sting('off',lock);
   if(cross(5.7)){
    bots[lock].unleashed=true;
    if(!skip)sting('boot',lock)
   }
  }
 }
 if(kind==='victory'&&!skip)for(let j=0;j<3;j++){
   if(cross(2.57+j*.11))snd([392,493.88,587.33][j],[392,493.88,587.33][j],.29,.041,'triangle')
 }
 if(n>=length){
  if(skip)scoreStop();
  p.scene=null;beat=0;
  if(kind==='victory'){
   state='win';clearTime=time;sting('win',dead.i);release();return
  }
  for(let b of active()){
   b.minFinal=time+6.38;
   ring(b.x,b.y,col[b.i],b.i?159:252,.62)
  }
  p.inv=.44;p.fire=.07;shake=7;flash=.12;
  if(kind==='sync')scar(700,584,.77);
 }
}

// Bounded floor damage lives on the run, so restarting also restores the lab.
function scar(x,y,strength=1){
 if(!Number.isFinite(x+y+strength))return;
 x=clamp(x,56,1344);y=clamp(y,426,736);
 const a=p.scars??=[],s=clamp(strength,.52,2);
 const near=a.find(v=>hypot(v.x-x,v.y-y)<52);
 if(near){near.s=min(2,max(s,near.s+.14));near.when=t;return}
 const impact={x,y,s,when:t,seed:abs(23*x+149*y)%643};
 if(a.length<14)a.push(impact);
 else{
  let n=0;
  for(let i=1;i<a.length;i++)if(a[i].s<a[n].s)n=i;
  if(a[n].s<=s)a[n]=impact
 }
}
function drawDecay(){
 const tier=max(phase>=6?3:phase>=4?2:phase>=2?1:0,min(3,order.length+Number(phase>=2)));
 const pulse=.5+.5*sin(t*3.6);
 if(!tier&&!p.scars?.length)return;
 // Splintered tile seams. The etched edges stay still while heat fades away.
 function fracture(x,y,sz,seed,age){
  at(x,y,0,()=>{
   g.scale(sz,sz*.78);
   glow(0,0,50,'#020615b8');
   g.beginPath();
   for(let j=0;j<5;j++){
    const a=seed+j*1.257+.32*sin(seed*3+j);
    const len=45+19*cos(seed+3*j);
    function point(u,z){return [u*len*cos(a)-z*sin(a),u*len*sin(a)+z*cos(a)]}
    g.moveTo(0,0);g.lineTo(...point(.32,-5));g.lineTo(...point(.49,3));g.lineTo(...point(.72,-2));g.lineTo(...point(1,5));
    g.moveTo(...point(.49,3));g.lineTo(...point(.51,13));g.lineTo(...point(.93,19))
   }
   g.save();g.translate(0,1.55);g.strokeStyle='#799cc552';g.lineWidth=1.8;g.stroke();g.restore();
   g.lineWidth=2.2;g.strokeStyle='#070b19df';g.stroke();
   poly('M-24 -2L-9 -6L-4 -17L6 -6L20 -9L12 1L16 10L0 9L-10 15L-11 3Z','#090e1a');
   poly('M-19 1L-7 3L-8 10ZM7 -4L13 -5L9 0ZM2 6L11 2L14 8Z','#41516a');
   if(age<1.7){
    g.globalAlpha*=clamp(1-age/1.7);
    glow(0,0,40,'#ff601184');
    path(-7,0,5,4,'#ffc876',2);
    poly('M-10 -4L1 -2L6 -5M3 5L10 4L17 9',null,'#ff984e',1.5)
   }
  })
 }
 function short(x,y,seed,level){
  // Local, out-of-phase discharges; no whole-screen flash.
  const cycle=(t*.59+seed)%1;
  if(cycle<.3){
   const v=cycle/.3;
   g.save();g.globalAlpha*=sin(v*PI);
   glow(x,y,29,'#ff8a37ba');
   for(let n=0;n<6;n++){
    const X=x+v*(17+35*cos(seed+7*n)),Y=y-v*(20+n*12)+v*v*101;
    path(X,Y,X-3,Y+5-10*v,n%2?'#ffe6ac':'#ff853b',1.5)
   }
   spark(x,y,6,'#fff6cf');g.restore()
  }
  for(let n=0;n<6;n++){
   const f=(t*(.32+seed*.004)+seed+n/6)%1;
   const dx=sin(f*6+seed)*10+f*22;
   g.save();g.globalAlpha*=sin(f*PI)*level;
   orb(x+dx,y-90*f,6+f*23,n%2?'#070f23a3':'#14172b97',null,1,9+18*f);
   g.restore()
  }
 }
 g.save();
 g.beginPath();g.rect(36,412,1328,345);g.clip();
 if(tier){
  fracture(260,423,1.3,1.4,4);fracture(1063,414,1.25,.7,4)
 }
 if(tier>1){
  fracture(1273,643,1.43,8.6,4);fracture(422,753,1.92,1.2,4)
 }
 if(tier===3){
  fracture(977,741,1.6,9.2,4);fracture(56,584,1.87,22,4)
 }
 for(let d of p.scars||[])fracture(d.x,d.y,d.s,d.seed,t-d.when);
 g.restore();
 if(!tier)return;
 g.save();g.beginPath();g.rect(0,76,W,692);g.clip();
 for(let side of [0,1])at(side?W:0,0,0,()=>{
  if(side)g.scale(-1,1);
  // Torn covers, exposed electrical leads and swinging ends at the rim.
  const edgeX=side?222:312;
  at(edgeX,76,0,()=>{
   for(let j=0;j<tier;j++){
    const x=16*j,y=57+24*j,X=x+sin(t*1.4+j+side)*5;
    let d='M'+x+' 0Q'+(x-19)+' '+y*.52+' '+X+' '+y;
    poly(d,null,'#040716',7);poly(d,null,j===0?'#957164':j===1?'#376884':'#843448',2);
    path(X,y,X-2,y+6,'#c69870',2);
    if(j===tier-1)short(X,y+6,1.31+side*.72,.26)
   }
  });
  if(tier>=2){
   const Y=side?558:643;
   at(0,Y,0,()=>{
    poly('M1 -43L23 -34L39 -24L20 -11L41 3L21 21L31 42L1 34Z','#050717','#050715',5);
    poly('M3 -34L29 -26L14 -13L37 2L18 21L27 36L3 34Z','#080c1e');
    for(let j=0;j<3;j++){
     let d='M'+(8+j*7)+' -34q-7 13 1 24t2 29l5 10';
     poly(d,null,'#070916',6);poly(d,null,['#ab4557','#417599','#c28144'][j],2)
    }
    poly('M0 -39L25 -46L43 -19L24 -23L16 -31L7 -20Z','#2a3552','#080d1d',2);
    path(2,-38,23,-43,'#8292aa',2);
    short(22,-6,1.08+side*.49,.78)
   })
  }
  if(tier===3){
   at(0,260,0,()=>{
    poly('M0 -18L20 -7L34 -4L57 39L18 44L-3 30Z','#08091a');
    for(let j=0;j<3;j++){
     const X=11+j*14;
     const d='M'+X+' -20q42 132 84 '+(113+j*16);
     poly(d,null,'#06091a',8);poly(d,null,j===1?'#80384a':'#364567',3)
    }
    poly('M7 -10L34 -4L55 8L63 43L34 30L12 7Z','#263553','#090c1f',3);
    path(24,0,47,10,'#9eb5c6',2);
    short(54,17,2.23+side,.83)
   })
  }
  for(let n=0;n<tier;n++){
   const y=[455,705,230][n],x=n===2?32:17;
   const power=.57+.34*pulse;
   g.save();g.globalAlpha*=power;
   glow(x,y,99,'#ff332770',124);
   box(x-7,y-24,14,48,3,'#7d1c2d','#f83a4a');
   rect(x-3,y-21,6,42,'#ffe1a3');g.restore()
  }
  if(tier>1){
   for(let j=0;j<5*tier;j++)rect(40+j*41.4,761,31,3,'#fa6154');
   glow(64,766,310,tier===3?'#f13a2738':'#fd5b4021',85)
  }
 });
 g.restore()
}
const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
function poly(d,f,s,w=1){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}}
function path(x,y,X,Y,col,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function orb(x,y,r,f,s,w=1,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,tau);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}
function glow(x,y,r,col,h=r){g.save();g.translate(x,y);g.scale(1,h/r);let a=g.createRadialGradient(0,0,0,0,0,r);a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');rect(-r,-r,r*2,r*2,a);g.restore()}
function txt(s,x,y,size,col=white,align='center',w=1350){g.fillStyle=col;g.font=size+'px '+FD;g.textAlign=align;g.fillText(s,x,y,w)}
function at(x,y,a,fn){g.save();g.translate(x,y);g.rotate(a);fn();g.restore()}
function box(x,y,w,h,n,color,edge,l=1.6){poly('M'+(x+n)+' '+y+'h'+(w-n*2)+'l'+n+' '+n+'v'+(h-n*2)+'l-'+n+' '+n+'h-'+(w-n*2)+'l-'+n+' -'+n+'v-'+(h-n*2)+'Z',color,edge,l)}
function spark(x,y,r,col){at(x,y,0,()=>{g.scale(r/10,r/10);poly('M0 -13L3 -3L11 0L3 3L0 13L-3 3L-11 0L-3 -3Z',col)})}
function electric(x,y,X,Y,col,w){path(x,y,X,Y,col+'35',w*2.2);path(x,y,X,Y,col,w);path(x,y,X,Y,white,w*.3)}
let bg,sky;
const edge=393, rim=Array.from({length:31},(_,i)=>[i*W/30,edge+(i%30?[0,-6,9,2,12,-3][i%6]:0)]);
const lip='M'+rim.map(v=>v.join(' ')).join('L');
function layer(){
 let o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return o
}
function room(){
 let grad=g.createLinearGradient(0,76,0,edge);
 for(let [n,color] of [[0,'#030314'],[.56,'#1b1649'],[.86,'#47327c'],[1,'#0b0a21']])grad.addColorStop(n,color);
 rect(0,0,W,H,grad);
 glow(700,300,620,'#835ce484',270);
 for(let i=0;i<170;i++){
 let x=(i*429.8)%W,y=75+(i*i*3.78)%315;rect(x,y,i%3?1:2,2,'#e5e4ff91');
 if(i%13===0)spark(x,y,5,'#eaddff94')
 }

 // Reactor shaft behind the broken deck
 for(let m of [1,-1])at(700,0,0,()=>{
 g.scale(m,1);
 for(let j=0;j<6;j++){
  const x=210+j*91,y=315+(j*37)%74;
  rect(x,y,63,112,'#0b112d90');
  for(let k=0;k<3;k++)rect(x+4+12*k,y+6,7,3,'#998bf092')
 }
 for(let r of [227,236,264,399,403,520])orb(0,243,r,null,'#a9a0f73c',1.5);
 for(let i=0;i<44;i++)at(0,243,i*PI/44,()=>path(0,-399,0,i%4?-394:-388,'#d9b9fc77',1.5))
 for(let x of [375,487,594]){
  poly('M'+x+' 70v46l41 39v234',null,'#080c21ad',19);
  poly('M'+x+' 70v46l41 39v234',null,'#2935698a',9);
  for(let y of [192,232,272,312])rect(x+39,y,4,19,'#77ceeb63')
 }
 poly('M427 72H705V420H637V199L589 151H510Z','#090f24','#485178',4);
 poly('M478 76H655L700 121V385H663V186L604 127H534Z','#202f4c','#354d73',3);
 poly('M501 76L557 128H600L660 187V380',null,'#75d7e5a6',3);
 poly('M381 70Q435 224 591 135M469 70Q561 257 663 202',null,'#04051c',6);
 for(let y of [196,272,348]){
 box(651,y,54,67,7,'#15213b','#475b80',2);
 rect(662,y+10,6,47,'#79dcec');glow(665,y+34,25,'#48e4ff70',42);
 for(let l=0;l<4;l++)rect(681,y+15+l*10,14,5,'#060a19')
 }
 for(let i=0;i<4;i++)poly('M'+(561+i*17)+' 90l13 16',null,'#ffd678bc',6)
 });
 glow(700,394,780,'#070623f2',69);sky=layer();
 const gr=g.createLinearGradient(0,76,0,768);gr.addColorStop(0,'#141c36');gr.addColorStop(.62,'#1e2f4c');gr.addColorStop(1,'#10182d');rect(0,0,W,H,gr);
 for(let i=0;i<12;i++)for(let j=0;j<6;j++){
 let x=39+110.4*i,y=92+110.2*j;
 box(x,y,109,109,9,'#15243c65','#3545678c',1.3);
 path(x+17,y+4,x+89,y+4,'#40507691',1);
 if((i+j*2)%5===2)for(let l=0;l<6;l++)rect(x+33+l*8,y+86,4,10,'#0b142a');
 for(let q of [9,99])rect(x+q,y+10,3,3,'#62759390')
 }
 glow(700,578,520,'#3264a33b');
 at(700,578,0,()=>{g.scale(.57,.57);
 for(let j of [-1,1]){g.save();g.scale(j,1);
 for(let k of [-1,1]){g.save();g.scale(1,k);
 for(let d=0;d<3;d++){let y=41+d*13;poly('M210 '+y+'H600L730 '+(y+130)+'H1190',null,'#415e803e',6)}
 g.restore()}g.restore()}
 for(let r of [133,161,240,262,293])orb(0,0,r,null,'#5975a04f',2);
 for(let j=0;j<96;j++)at(0,0,tau*j/96,()=>path(0,-261,0,j%4?-256:-243,'#9dc2f859',j%4?2:4));
 poly('M-62 -108H62L122 -8L79 75L0 120L-79 75L-122 -8Z','#13234367','#7796c14a',5);
 poly('M0 -80H54L18 -17H68L-37 87L-10 16H-67Z','#a2dafe25','#7396cf46',3)
 });
 for(let j of [0,1]){
 at(j?W:0,0,0,()=>{if(j)g.scale(-1,1);
 rect(0,76,34,688,ink);
 for(let i=0;i<8;i++){let y=92+83*i;box(1,y,29,78,5,'#253452','#516389');rect(14,y+10,6,58,'#83ccd6');glow(17,y+40,17,'#41ebff54',42)}
 });
 let y=j?758:76;rect(0,y,W,10,ink);
 for(let i=0;i<32;i++)rect(40+i*41.4,y+3,31,3,i%4?'#415370':'#9daecc')
 }
 bg=layer()
}
function hall(){
 g.drawImage(sky,0,0,W,H);
 const b=bots[0],fiery=phase>=3,burn=fiery&&b.active;
 if(fiery)glow(700,357,890,'#ff411872',280);
 for(let i=0;i<68;i++){
 const v=(i*.727+t*(.07+i%5*.009))%1;
 let x=(i*417.32)%W+sin(i+v*5)*11,y=396-v*322;
 g.globalAlpha=sin(v*PI);rect(x,y,2,3,fiery?'#ffbf63':'#bcdcff');
 if(!(i%9))spark(x,y,4+2*sin(t*3+i),white);
 }
 g.globalAlpha=1;
 const bright=burn?'#ffbc79':'#c8a3ff';
 at(700,205,t*.073,()=>{
 for(let r of [120,129,175,181])orb(0,0,r,null,bright+'73',1.6);
 for(let j=0;j<24;j++)at(0,0,tau*j/24,()=>{
 path(0,-173,0,-166,bright,2);
 if(!(j%3))poly('M-5 -181H5V-158H-5Z','#252441',bright,1.4)
 })
 });
 if(!b.active){
  glow(700,205,145,'#09071be2');
  orb(700,205,89,'#060519',bright+'75',2);
  at(700,205,-t*.11,()=>{
   for(let i=0;i<8;i++)at(0,0,i*PI/4,()=>poly('M-23 -79H23L16 -55H-16Z','#192547','#6c7ea8',2));
  });at(700,205,0,()=>{g.scale(.45,.45);poly('M0 -80H54L18 -17H68L-37 87L-10 16H-67Z',mint)});glow(700,205,70,bright+'63')
 }
 if(b.fade>0)at(b.x,b.y+15+225*(1-b.fade),0,()=>{
 g.globalAlpha=b.fade;
 let C=burn?'#ff9453':col[0],hot=b.charge>time;
 glow(0,-95,403,C+'6a',238);
 fins(b,.87);g.save();g.scale(.87,.87);machine(g,0,b.kick,t,0,clamp((p.x-700)/480,-1,1));g.restore();
 sockets(b,.87);if(hot||b.hit>0)glow(0,-15,hot?87:52,hot?C+'c4':'#ffffffc2');
 if(burn){glow(0,-133,98,'#ff762091');spark(0,-133,39,'#fff4cf')}
 });
 g.save();g.clip(new Path2D(lip+'L1400 780H0Z'));g.drawImage(bg,0,0,W,H);
 glow(700,398,540,fiery?'#f55c2936':'#6ac5ff30',125);g.restore();
 poly(lip,null,'#08071a',13);poly(lip,null,'#536d8c',2);
 at(0,-5,0,()=>poly(lip,null,fiery?'#ff9058':'#91e5ff',2))
 for(let j=1;j<30;j+=3){
 let [x,y]=rim[j];poly('M'+x+' '+(y+4)+'l-13 15 8 4 -21 18',null,'#08061a',3)
 }
 if(time<1.55){
 g.save();g.clip(new Path2D(lip+'V70H0Z'));
 for(let j=0;j<5;j++)for(let i=0;i<14;i++){
 let drop=clamp((time-.12-(i*3+j*7)%11*.036)*1.05);
 if(drop>=1)continue;
 let x=i*100,y=73+j*67;g.globalAlpha=1-drop**2;
 at(x+50,y+33+drop*drop*396,drop*sin(i*3+j)*.75,()=>g.drawImage(bg,x*c.width/W,y*c.height/H,101*c.width/W,68*c.height/H,-50,-33,101,68));
 }
 g.restore()
 }
}
function model(b,x,y,s,ready=false){
 const i=b.i,C=col[i],a=sin(t*2.6+i),hot=b.charge>time;
 at(x,y,0,()=>{
 g.globalAlpha=b.fade;
 glow(0,0,s*391,C+(hot?'76':'35'));orb(0,s*260,201*s,'#050b1e7a',null,0,s*36);
 if(ready){
 let r=s*279;
 orb(0,0,r,null,C+'52',1.6);
 for(let j=0;j<4;j++)at(0,0,j*PI/2+t*.37,()=>{g.beginPath();g.arc(0,0,r,-.36,.36);g.strokeStyle=C;g.lineWidth=2;g.stroke()})
 }
 g.translate(0,-(b.lift||0));if(!ready)fins(b,s);let stride=ready?0:sin(b.stride)*b.run;
 at(0,a*(1-b.run)*1.7-b.kick*2-abs(stride)*2.65,ready?0:b.lean,()=>{
 g.scale(!ready&&b.face>0?-s:s,s);g.translate(ready?0:i===1?-25:-112,0);machine(g,i,b.kick,t,stride,0,ready?null:b)
 });
 if(!ready)sockets(b,s);if(hot&&i)glow(b.face*(i===1?203:239)*s,i===1?-8:16,49,C+'8c');
 if(b.hit>0)glow(0,-s*30,33,'#ffffffbd');
 if(!ready&&b.hp&&b.active&&y+s*275<759){let w=111;rect(-w/2-2,s*275,w+4,8,ink);rect(-w/2,s*275+2,w*b.hp/b.maxHp,4,C)}
 })
}

// Copper, purple and red fronts match the original attacks. Mint is reserved
// for gaps and spent cells. No damage field follows the player after lock.
function echoArt(h,w,z,q){
 if(!h.marked)return;
 const {x,y,id}=h,C=[col[0],'#ff963f',col[2]][id],strength=w?z:1-q;
 g.save();g.beginPath();g.rect(L,U-8,R-L,D-U+13);g.clip();
 if(id===2){
   g.lineJoin='miter';
   for(const [lo,hi] of echoSquares){
     const n=(lo+hi)*.5;
     if(!lo)rect(x-hi,y-hi,hi*2,hi*2,w?C+'3f':C+'cf');
     else{
       g.lineWidth=hi-lo;g.strokeStyle=w?C+'3f':C+'d9';
       g.strokeRect(x-n,y-n,n*2,n*2)
     }
     for(const r of [lo,hi])if(r){
       g.lineWidth=2.3;g.strokeStyle=w?C:white;
       g.strokeRect(x-r,y-r,2*r,2*r)
     }
     for(const sign of [-1,1]){
       const u=(hi-14)*(1-strength);
       for(let j=0;j<4;j++)at(x,y,j*PI/2,()=>{
         rect(u*sign-7,-hi-2,14,4,w?'#95dfff':white)
       })
     }
   }
 }else{
   for(const [offset,a,r] of h.lanes)at(x+offset,y,a,()=>{
     rect(-1040,-r,2080,2*r,w?C+'3b':C+'ce');
     for(const s of [-1,1]){
       path(-1040,r*s,1040,r*s,w?C:white,2.4);
       if(w)for(let k=0;k<6;k++){
         const pos=s*(64*(1-z)+19+k*92);
         poly('M'+pos+' -10l'+(-s*9)+' 10 '+s*9+' 10',null,'#fffada',3)
       }
     }
     if(w){
       g.setLineDash([12,10]);g.lineDashOffset=-z*116;
       path(-1040,0,1040,0,C,2+z*2);g.setLineDash([])
     }else{
       path(-1040,0,1040,0,white,(1-q)*r+2);
       if(id===0)for(let j=-4;j<=4;j++)spark(j*85,0,18-10*q,white)
     }
   })
 }
 g.restore();
 if(!w)glow(x,y,126,C+'97');
 // Small sequencer on the lip of the cliff, away from the floor.
 const X=h.origin,Y=U-48;
 glow(X,Y,84,C+'84',38);
 box(X-85,Y-21,170,42,8,ink,C,1.8);
 txt(codes[id],X,Y+3,17,col[id]);
 rect(X-60,Y+9,120,4,'#293350');
 rect(X-60,Y+9,120*strength,4,w?C:white);
 if(!w)for(let s of [-1,1])path(X+s*87,Y,X+s*(87+78*strength),Y,C,3)
}
function echoDisplay(){
 const e=p.echo,h=events.find(o=>o.kind==='coreEcho'&&o.end>time);
 const j=h?h.j:3;
 box(68,139,371,96,11,'#081225f3','#567696',1.8);
 txt('ЭХО ЯДЕР',253,168,19,white);
 for(const [k,id] of e.sequence.entries()){
   const color=k<j?'#889db2':col[id],x=139+114*k;
   if(k===j)glow(x,202,61,color+'73',34);
   box(x-49,181,98,37,8,k===j?color:'#14233a',color);
   txt(codes[id],x,206,16,k===j?ink:color);
   if(k<2)path(x+49,199,x+65,199,color,1.8)
 }
}
function hazard(h){
 if(time<h.start)return;
 let {kind:k,i,x,y,a,r}=h,d=time-h.fire,w=d<0,z=clamp((time-h.start)/(h.fire-h.start)),C=col[i],q=clamp(d/(h.end-h.fire));
 if(k==='coreEcho')return echoArt(h,w,z,q);
 if(h.duet)return penultimateFX(h,w,z,q);
 function beam(X,Y,J,F,r){
 if(!w){
  electric(X,Y,J,F,C,2*r);
  const length=hypot(J-X,F-Y);
  at(X,Y,atan2(F-Y,J-X),()=>{
   for(let side of [-1,1]){
    const l=side*r*.8;
    g.setLineDash(i===2?[43,7,13,22]:[81,18,5,18]);g.lineDashOffset=-d*(i===2?420:270)+side*17;
    path(0,l,length,l,i===2?'#ffbdde':'#fff8bb',2);g.setLineDash([]);
    for(let j=0;j<length/104;j++){
     let u=104*j+(d*287+side*23+104)%104,v=(1.22+.31*sin(j*8+d*15))*side*r;
     if(u>length)continue;
     if(i===2)rect(u,v,17+(j%3)*8,3,j%3?C:'#64dcff');
     if(!i)spark(u,v,3.5+2*sin(j+q*PI),white)
    }
   }
  });
  return
 }
 path(X,Y,J,F,C+'29',r*2);
 path(X,Y,J,F,ink+'ad',5);
 g.setLineDash([15,9]);g.lineDashOffset=-time*50;path(X,Y,J,F,C,2+z*2);g.setLineDash([])
 }
 if(k.startsWith('vzs'))return starHazard(h,w,z,q);
 if(i!==0||!['ray','gather','star','rebound'].includes(k)){
  g.beginPath();g.rect(35,edge-14,W-70,D-edge+35);g.clip()
 }
 if(k==='cut'||k==='ray'){
 const A=a+(h.turn||0)*max(0,d),dx=cos(A)*1700,dy=sin(A)*1700;
 if(i===1&&k==='ray'){
    let end=limitPoint(x,y,A);
    let X=end[0],Y=end[1];
    if(w){beam(x,y,X,Y,r);kingBlade(X-cos(A)*31,Y-sin(A)*31,.76,A-PI/2)}
    else{
     for(let n=3;n>0;n--){let m=A-n*.037*Math.sign(h.turn);path(x,y,x+cos(m)*1490,y+sin(m)*1490,'#ffa43736',8)}
     electric(x,y,X,Y,'#ff8b21',17);kingBlade(X-cos(A)*24,Y-sin(A)*24,.91,A-PI/2);
    }
 }else beam(k==='ray'?x:x-dx,k==='ray'?y:y-dy,x+dx,y+dy,r);
 if(w&&h.turn)at(x,y,A,()=>{const m=Math.sign(h.turn);for(let l=108;l<1140;l+=152)poly('M'+l+' 0l10 '+m*13+'l10 '+(-m*13),null,white,3)});
 if(i===2)at(x,y,a,()=>{box(-20,-19,29,38,6,ink,C,3);poly('M-14 -15L6 0L-14 15Z',C);spark(6,0,w?6:17,white)});
 if(!w)glow(x,y,h.heavy?92:50,C)
 }else if(k==='duel'&&w){
  at(p.x,p.y-44-113*(1-z),0,()=>{glow(0,0,60,C);poly('M-28 -22L0 8L28 -22M-28 0L0 30L28 0',null,C,8)})
 }else if(k==='gather'){
  astralSeal(x,y,84-31*z,1.25*z,'#ffe1a6');
 for(let j=0;j<15;j++)at(x,y,tau*j/15+z*1.42,()=>{
 let l=416*(1-z)+23;
 path(l,0,l+54,-16,C+'9f',3);spark(l,0,12,white)
 });glow(x,y,110*z+3,'#ffc883bb')
 }else if(k==='rebound'){
 if(w)for(let j=-1;j<=1;j++)at(x,y,a+j*.38,()=>{
  path(0,0,390,0,C+'79',2);glow(z*116,0,31,C);spark(z*116,0,12,white)
 })
 }else if(['rain','anvil','court','trace','echo','switch'].includes(k)){
  bossHazard(h,w,z,q)
 }else if(k==='bomb'){
 beam(x,U,x,D,r);beam(L,y,R,y,r);
 if(w){
  orb(x,y,41*(1-z)+16,null,C,2);
  const v=clamp(z*2.2);
  at(mix(h.X,x,v),mix(h.Y,y,v)-sin(v*PI)*66,0,()=>{
   orb(0,0,19,'#080d37','#6984ff',3);poly('M-11 6L-5 -4L1 4L10 -9',null,white,3);
   for(let j=0;j<6;j++)rect(24*sin(time*12+j*23),20*cos(j*3.7+time*17),10,3,[C,mint,white][j%3])
  })
 }else {glow(x,y,99,C);spark(x,y,32,white);
  at(x,y,PI*.25,()=>{let r=20+q*41;rect(-r,-r,2*r,2*r,'#ff224416');box(-r,-r,r*2,r*2,r*.24,null,'#87baff',2)});
 }
 }else if(k==='forge'){
 const l=w?342:max(.1,(1-q)*342);
 at(x,y,a,()=>{
  for(let flip of [0,PI])at(0,0,flip,()=>{
   g.beginPath();g.arc(0,0,l,r,PI-r);g.strokeStyle=w?C+'9b':C;g.lineWidth=w?4:22;g.stroke();
   if(!w){
    g.lineWidth=6;g.strokeStyle=white;g.stroke();
    if(l>48){
     g.beginPath();g.arc(0,0,l+9,r,PI-r);
     g.strokeStyle='#ff941c';g.lineWidth=6;g.setLineDash([16,9,6,9]);g.lineDashOffset=-t*82;g.stroke();g.setLineDash([])
    }
   }
   for(let ang of [-r,r])at(0,0,ang,()=>{
    path(0,0,l,0,mint+'88',2);orb(l,0,7,mint,ink,2)
   });
   for(let j=0;j<9;j++)at(0,0,r+.08+(PI-2*r-.16)*j/8,()=>{
    const m=w?l-61*z:l;
    poly('M'+m+' -6l-11 6 11 6',null,'#ffe6a1',3)
   })
  })
 });orb(x,y,6,white,C,3)
 }else if(k==='star'||k==='vent'){
 orb(x,y,r,w?C+'33':C+'98',C,3);
 if(w){orb(x,y,r*(1-z),null,C,2);
 for(let j=0;j<4;j++)at(x,y,j*PI/2,()=>path(r-8,0,r+8,0,white,2));
 if(k==='star'){
  let X=mix(700,x,z),Y=mix(204,y,z)-96*sin(PI*z);
  astralSeal(x,y,r+4,h.a+t*.6,C);
  for(let j=6;j>0;j--){
   const v=max(0,z-j*.029),u=mix(700,x,v),l=mix(204,y,v)-96*sin(PI*v);
   orb(u,l,11-j*1.3,j%2?C+'9f':'#fff2bb8c')
  }
  glow(X,Y,42,C);orb(X,Y,10,ink,C,2);spark(X,Y,15,white);
  for(let j=0;j<h.num;j++)at(x,y,h.a+tau*j/h.num,()=>path(34,0,59,0,C,2))
 }else if(!h.core)for(let j=-1;j<=1;j++)at(x,y,j*.46,()=>path(0,-33,0,-149,C+'a0',3))
 }else{
  if(i===0)astralSeal(x,y,r+q*39,a-.77*q,'#ffedba');
  if(i===1)lavaSpray(x,y,r,q,18);
  glow(x,y,r*1.7,C);spark(x,y,r*.7,white)
 }
 }else if(k==='scythe'){
 const arc=(f)=>[sin(f*PI)*h.dist,77*sin(f*tau)];
 at(x,y,a,()=>{
  g.beginPath();for(let j=0;j<=58;j++)g.lineTo(...arc(j/58));
  g.setLineDash([10,10]);g.strokeStyle=w?C:C+'74';g.lineWidth=3;g.stroke();g.setLineDash([]);
  if(w)spark(h.dist,0,14,C);
  else for(let j=1;j<8;j++)path(...arc(max(0,q-j*.017)),...arc(max(0,q-(j-1)*.017)),C+'a0',20-2*j)
 });
 if(!w)fractureBlade(h.X,h.Y,t*14)
 }else if(k==='dart'){
 if(w)at(x,y,a,()=>{path(0,0,1200,0,C+'73',2);poly('M-8 -11L24 0L-8 11L0 0Z',white,C,3);spark(42+z*35,0,9,C)})
 }else if(k==='wall'){
 let {vertical:v,rev,gap,half}=h,m=w?(v?rev?R:L:rev?D:U):h.pos;
 for(let j of [-1,1]){
  let e=gap+j*half,edge=v?(j<0?U:D):(j<0?L:R);
  if(w){g.setLineDash([14,10]);if(v)path(L,e,R,e,mint,2);else path(e,U,e,D,mint,2);g.setLineDash([])}
  if(v)electric(m,e,m,edge,C,14);else electric(e,m,edge,m,i===1?'#ff832e':C,14);
 if(i===1){
  let len=abs(e-edge);
  for(let n=8;n<len;n+=22)at(e+n*j,m,(rev?-1:1)*.1*sin(t*20+n),()=>{
   poly('M-10 4L-5 -10L0 -27L6 -8L10 4Z','#ff9122','#682925',1);path(0,-14,0,3,'#fff8a5',3)
  });
  continue
 }
  for(let u=e;j*(edge-u)>0;u+=29*j)at(v?m:u,v?u:m,(v?0:PI/2)+(rev?PI:0),()=>{
   if(i===0)poly('M-14 -15L14 0L-14 15L-5 0Z',white,C,3);
   else poly('M-10 -9L16 0L-10 9L-5 0Z',white,C,2)
  })
 }
 if(w)at(v?m:gap,v?gap:m,(v?0:PI/2)+(rev?PI:0),()=>poly('M15 -14L27 0L15 14M30 -14L42 0L30 14',null,mint,4))
 }
}
function hud(){
 rect(0,0,W,76,ink);rect(0,768,W,72,ink);
 for(let b of bots){
 let {i,hp,active:on}=b,C=col[i],x=bx(i)-207;
 box(x,8,414,60,9,on?'#17233e':'#0c1527',i===lock?mint:on?C+'95':'#283453',2);
 box(x+11,17,26,24,4,on?C:'#4f5c79');txt(i+1,x+24,36,16,ink);
 txt(codes[i],x+48,37,20,on?C:'#8995ae','left');
 let str=!hp?'УНИЧТОЖЕН':!on?'В РЕЗЕРВЕ':p.echo?.until>time?'ЭХО ЯДЕР':b.timer>time?b.cast:state==='ready'?names[i]:i===lock?'ЦЕЛЬ':'В БОЮ';
 txt(str,x+204,36,14,on?white:'#8995ae','center',143);
 txt(hp+' / '+b.maxHp,x+402,37,17,on?white:'#8995ae','right',116);
 rect(x+12,49,390,8,'#30405d');rect(x+12,49,390*hp/b.maxHp,8,on?C:'#677389');
 const marks=phase===6?(b.lastStand?[]:[.28]):phase>=2?[.36]:[.36,.74];
 if(on&&!p.scene){
   let windup=null;
   for(const h of events)if(h.i===i&&time>=h.start&&h.fire>time&&(!windup||h.fire<windup.fire))windup=h;
   if(windup){
    const u=clamp((time-windup.start)/(windup.fire-windup.start));
    rect(x+12,61,390,3,'#334360');
    rect(x+12,61,390*u,3,u>.82?white:C)
   }
 }
 if(hp)for(let v of marks)if(hp/b.maxHp>v)rect(x+11+390*v,47,3,12,ink)
 }
 footer()
}
function bx(i){return 250+450*i}
function weaponAngle(b){
 if(b.pose!=null)return b.pose;
 let peak=0;
 for(let h of events){
  if(h.i!==b.i||h.start>time)continue;
  let d=time-h.fire;
  if(d>.44)continue;
  let q=clamp((time-h.start)/(h.fire-h.start));
  let v=d<0?.58*q*q:-1.68*max(0,1-(d/.44)**2);
  if(d<0&&d>-.105)v=mix(.58,-1.68,1+d/.105);
  if(abs(v)>abs(peak))peak=v
 }
 return peak+b.run*.108*sin(b.stride)
}
function kingBlade(x,y,s,a=0){
 at(x,y,a,()=>{
  g.scale(s,s);
  poly('M-4 -48H4V-22H-4Z','#738193',ink,3);
  for(let m of [-1,1]){
   g.scale(m,1);
   poly('M3 -22L17 -25L23 -18L16 -11L20 13L12 36L9 49L5 35L9 12L4 4Z','#32454c',ink,3.6);
   poly('M5 -16L13 -15L17 13L9 44L8 33L12 12L7 5Z','#baff3b');
   poly('M8 -14L11 -14L14 12L10 28L11 12Z',white);
   poly('M1 -19L26 -29L21 -16L0 -12Z','#9da9b4',ink,2);
   g.scale(m,1)
  }
  poly('M0 -30L10 -20L0 -9L-10 -20Z','#caff4e',ink,3);spark(0,-20,4,white)
 })
}
function reaper(x,y,a,s=1,C=col[2]){
 at(x,y,a,()=>{
  g.scale(s,s);glow(0,0,64,C+'af');
  path(0,-23,0,27,ink,9);electric(0,-22,0,27,C,4);
  poly('M7 -15L0 -29Q-35 -37 -38 13Q-25 -14 7 -15Z',C,ink,3);
  poly('M1 -19Q-27 -25 -38 13Q-22 -14 1 -15Z',white);
  orb(0,-21,7,ink,'#50ffff',2);spark(0,-21,4,white)
 })
}
function gate(x,y,a,C,size){
 at(x,y,a,()=>{
  g.scale(size,size);glow(0,0,46,C+'bf',67);
  orb(0,0,12,ink,C,4,42);
  for(let i=0;i<9;i++){
   let f=(time*1.8+i/9)%1;
   rect(6+f*22,37*sin(i*71),13-10*f,3,i%2?C:white)
  }
 })
}
// The orange impact is solid. Mint chevrons point through the open sides.
function anvilFX(h,w,z,q){
 const {x,y,r}=h,orange='#ff8935',gap=ANVIL.gap;
 const wave=anvilRadius(q),width=ANVIL.halfWidth;
 at(x,y,0,()=>{
  if(w){
   orb(0,0,r,'#ff742537',orange,3);
   orb(0,0,r+52*(1-z),null,'#ffdc80',2);
   for(let a of [PI/2,-PI/2])at(0,0,a,()=>{
    for(let j=-1;j<=1;j++)at(0,0,j*.61,()=>poly('M93 -9L80 0L93 9',null,white,3))
   });
  }else{
   if(q<.21)orb(0,0,r,'#ff872992','#ffcd54',3);
   if(q<.22)glow(0,0,125,'#ff7d2bef');
   if(q<.72)lavaSpray(0,0,77,q/.72,34)
  }
  for(let side of [1,-1])at(0,0,side===1?0:PI,()=>{
   // Mirror the sectors above and below the horizontal escape routes.
   g.save();g.beginPath();g.moveTo(0,0);g.arc(0,0,wave+width+2,gap,PI-gap);g.closePath();g.clip();
   if(!w){
    for(let j=1;j<12;j++){
     const a=gap+j*(PI-2*gap)/12,m=wave-9,spike=8+5*sin(j*7+q*16);
     path(m*cos(a),m*sin(a),(m-spike)*cos(a),(m-spike)*sin(a),'#ffe183',3);
     if(j%2)at(0,0,a,()=>poly('M0 0L'+(wave*.35)+' 6l18 -13L'+wave+' 0',null,'#ff943a69',3))
    }
    for(let [size,c] of [[2*width,'#ff744147'],[18,'#ff6617'],[8,'#ffdd58'],[3,white]])orb(0,0,wave,null,c,size)
   }
   g.restore();
   // Fade guidance before the next target is marked. Damage arcs stay visible.
   const guidance=w?1:clamp((ANVIL.interval-ANVIL.warn-q*ANVIL.travel)/.17);
   if(!guidance)return;
   g.globalAlpha*=guidance;
   const roomAhead=side>0?R-x:x-L;
   if(roomAhead<r+22)return;
   const from=w?r+7:max(r+7,wave-84),to=min(roomAhead-9,w?224:wave+54);
   if(to<=from)return;

   for(let sign of [-1,1])at(0,0,sign*gap,()=>{
    path(from,0,to,0,ink,6);path(from,0,to,0,mint,2.5)
   });
   const center=w?r+34+12*sin(z*PI*4):wave;
   if(center+22<roomAhead){
    at(center,0,0,()=>{
     glow(0,0,45,'#36ffde58',27);
     for(const c of [ink,mint])poly('M-11 -12L0 0L-11 12M4 -12L15 0L4 12',null,c,c===ink?9:4)
    })
   }
  })
 })
}

// Mint markings show an exit. Orange, magenta and violet are incoming strikes.
function penultimateFX(h,w,z,q){
 const k=h.kind,hot='#ff8d39',lilac='#c591ff',cyan='#72efff',rose='#ff3868';
 const pulse=w?.52+.48*z:1;
 function clipFloor(){
  g.beginPath();g.rect(L,U,R-L,D-U);g.clip()
 }
 function arrows(x,y,a,C=mint){
  at(x,y,a,()=>{
   for(const c of [ink,C])poly('M-12 -10L-2 0L-12 10M1 -10L11 0L1 10',null,c,c===ink?8:3.6)
  })
 }
 function dash(x,y,X,Y,C,v=1){
  g.save();g.setLineDash([13,9]);g.lineDashOffset=-time*58*v;
  path(x,y,X,Y,C,2.6);g.restore()
 }
 function crystal(x,y,s,C){
  at(x,y,0,()=>{
   g.scale(s,s);glow(0,0,52,C+'ab');
   poly('M0 -31L23 -1L0 31L-23 -1Z',ink,C,3);
   poly('M0 -22L16 -1L0 21L-16 -1Z',C);
   poly('M0 -22V0L-16 -1ZM0 21V0L16 -1Z','#6349ad');
   spark(0,0,10,white)
  })
 }
 function beam(x,y,X,Y,C,r){
  const d=Y-y;
  if(w){
   path(x,y,X,Y,C+'3b',2*r);
   dash(x,y,X,Y,C);
   path(x-r,y,X-r,Y,C+'ae',1.4);path(x+r,y,X+r,Y,C+'ae',1.4)
  }else{
   path(x,y,X,Y,C+'45',2*r+5);electric(x,y,X,Y,C,2*r-7);
   for(let j=0;j<6;j++){
    const f=(t*1.42+j*.177)%1;
    spark(mix(x,X,f)+sin(j*4.41+t*14)*r*.7,y+d*f,4+(j%3)*2,white)
   }
  }
 }
 if(k==='prism'||k==='parallax'){
  const spread=k==='prism';
  const arr=[];
  if(spread){
   for(let side of [-1,1]){
    const x=prismX(h,side,q);
    arr.push([x,x,side<0?lilac:cyan])
   }
  }else{
   for(let j=-6;j<=6;j++){
    const a=parallaxX(h,U)+h.pitch*j,b=parallaxX(h,D)+h.pitch*j;
    if(max(a,b)>L-30&&min(a,b)<R+30)arr.push([a,b,j%2?cyan:lilac])
   }
  }
  for(let [x,X,C] of arr){
   if(x<L-106||x>R+106)continue;
   const origin=700+Math.sign(x-700)*87;
   path(origin,272,x,U-31,C+'42',6);
   dash(origin,272,x,U-31,C+'ba');
   crystal(x,U-27,(spread?1.24:.79)*pulse,C)
  }
  clipFloor();
  if(spread){
   const gap=93-h.r;
   rect(h.x-gap,U,gap*2,D-U,'#59ffdf13');
   for(let side of [-1,1]){
    const end=h.x+gap*side;
    path(end,U,end,D,mint,2.4);
    if(w){
     const start=prismX(h,side,0);
     rect(min(start,end),U,abs(end-start),D-U,'#b582ff16');
     for(let j=0;j<2;j++){
      const X=mix(start,end,.34+.21*z);
      arrows(X,U+71+186*j,side<0?0:PI,side<0?lilac:cyan)
     }
    }
    arrows(h.x+side*33,U+30,side<0?0:PI)
   }
  }
  for(let [x,X,C] of arr){
   beam(x,U,X,D,C,h.r);
   if(!spread){
    const v=.12+z*.67;
    if(w)crystal(mix(x,X,v),mix(U,D,v),.54,C)
   }
   if(!w)glow(X,D,68,C+'be',34)
  }
  return
 }
 clipFloor();
 if(k==='fissure'){
  const {x,y,rx,ry}=h;
  at(x,y,0,()=>{
   const diamond='M0 -'+ry+'L'+rx+' 0L0 '+ry+'L-'+rx+' 0Z';
   glow(0,0,127,w?'#fc5d2838':'#ff7427dc',82);
   poly(diamond,w?'#ff641a42':'#ff570ace',w?hot:'#ffe27d',3);
   if(w){
    const scale=1.39-.39*z;
    g.save();g.scale(scale,scale);poly(diamond,null,'#ffe396ac',2);g.restore();
    for(let j of [-1,1])at(j*45,0,j===1?PI:0,()=>poly('M-9 -9L1 0L-9 9',null,white,3));
    path(-32,0,32,0,hot,3);
    kingBlade(0,-54-35*(1-z),.83)
   }else{
    for(let j of [-1,1]){
     poly('M0 0l'+j*18+' -10 8 9 '+j*38+' 2',null,'#fff4bc',3);
     kingBlade(j*29,-24*sin(PI*q),.85,PI+.34*j)
    }
    kingBlade(0,-54*sin(PI*q),1.23,PI);
    lavaSpray(0,0,55,q,18)
   }
  });
  return
 }
 if(k==='cleave'){
  const top=h.upper?U:seam,H=seam-U,y=top+H*.5;
  rect(L,top,R-L,H,w?'#ffa34625':'#ff6a2026');
  path(L,seam,R,seam,ink,7);path(L,seam,R,seam,mint,2);
  for(let j=0;j<6;j++){
   const x=L+(j+.5)*(R-L)/6;
   arrows(x,seam+(h.upper?24:-24),h.upper?PI/2:-PI/2);
   if(w){
    at(x,y,0,()=>{g.scale(h.side,1);poly('M-34 -33L1 0L-34 33L-17 0Z','#ffab4547',hot+'ab',2)});
   }
  }
  if(w){
   const x=h.side>0?L+48:R-48;
   glow(x,y,69,'#ffb14799',103);
   dash(L,y,R,y,'#ffc16f',h.side);
   kingBlade(x,y,1.37,-h.side*PI/2)
  }else{
   const x=cleaveX(h,y,q);
   at(x,y,0,()=>{
    g.scale(h.side,1);
    const d='M-36 -'+H*.5+'Q36 0 -36 '+H*.5;
    for(let j=0;j<17;j++){
     const f=(j+.5)/17,m=-36*(f*2-1)**2,v=H*(f-.5);
     path(m-146+j*79%103,v,m-6,v,j%2?'#ff76296f':'#bcff4569',4)
    }
    for(let [s,c] of [[2*h.r,'#ff922c70'],[29,hot],[12,'#ffe974'],[5,white]])poly(d,null,c,s);
    kingBlade(-43,0,1.15,-PI/2)
   })
  }
  return
 }
 if(k==='twins'){
  const C=h.side===1?rose:cyan;
  const [x,y]=twinPoint(h,q);
  if(w){
   const [A,B]=twinPoint(h,0);
   g.beginPath();
   for(let j=0;j<=32;j++)g.lineTo(...twinPoint(h,j/32));
   g.strokeStyle=C+'23';g.lineWidth=h.r*2;g.stroke();
   g.save();g.setLineDash([14,10]);g.lineDashOffset=-time*83;
   g.strokeStyle=C;g.lineWidth=2.4;g.stroke();g.restore();
   gate(A+h.side*12,B,h.side===1?0:PI,C,.4+z*.77);
   reaper(A+h.side*45,B,time*5,.86,C)
  }else{
   for(let j=1;j<=5;j++){
    const [X,Y]=twinPoint(h,max(0,q-.014*j));
    rect(X-7,Y+sin(j*9+t*32)*23,17,4,j%2?C:white)
   }
   reaper(x,y,t*17*h.side,1.07,C)
  }
  return
 }
 if(k==='sector'){
  const height=seam-U;
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){
   const x=L+sectorW*i,y=U+height*j,cx=x+sectorW*.5,cy=y+height*.5;
   if(sectorID(cx,cy)!==h.parity){
    if(w){
     path(x+11,cy-17,x+11,cy+17,mint+'90',2);
     path(x+sectorW-11,cy-17,x+sectorW-11,cy+17,mint+'90',2)
    }
    continue
   }
   rect(x,y,sectorW,height,w?'#ef23521f':'#ff184f73');
   box(x+4,y+4,sectorW-8,height-8,14,w?'#be14462a':'#ff2354a5',rose,2.5);
   const f=w?z:1;
   rect(x+19,y+height-16,(sectorW-38)*f,4,w?'#ff9ca3':white);
   for(let n=0;n<(w?4:12);n++){
    const dx=(i*37+j*54+n*67+floor(t*19)*13)%105;
    rect(x+dx+9,y+15+(j*47+n*41+i*9)%130,12+n*3%23,n%3+1,n%3?rose:cyan+'9b')
   }
   at(cx,cy,0,()=>{
    const s=w?14+8*z:37;
    for(let sign of [-1,1]){
     path(-s,sign*s,s,-sign*s,ink,9);
     path(-s+3,sign*s,s+3,-sign*s,cyan,4);
     path(-s,sign*s,s,-sign*s,w?rose:white,5)
    }
   })
  }
 }
}

function bossHazard(h,w,z,q){
 const {x,y,a,r,kind:k}=h,C=col[h.i],blue='#46faff',fire='#ff952f';
 if(k==='rain'){
  const {lane,left,right}=h;
  for(let j=0;j<9;j++){
   let X=L+j*lane;
   if(X>=left-1&&X<right-1)continue;
   let Y=w?U-18:U-18+q*(D-U+56),cx=X+lane/2;
   rect(X+2,U-10,lane-4,D-U+20,w?'#fcad4417':'#fcbc350a');
   if(w){
    path(cx,U,cx,D,'#ffb34086',1.8);
    path(X+4,D-4,X+lane-4,D-4,fire,3);
    at(cx,U+77+z*42,0,()=>poly('M-11 -6L0 4L11 -6',null,fire,3))
   }else{
    let tail=Y-112;
    poly('M'+(X+4)+' '+Y+'l32 -19H'+(X+lane-35)+'l32 19 -36 18H'+(X+36)+'Z','#ff812598','#ffcd66',2);
    glow(cx,Y,84,'#ff982fc9',45);
    for(let l=0;l<8;l++){
      let v=(q*2+j*.67+l*.127)%1,px=cx+sin(12.34*l+j)*(15+v*34);
      path(px,Y-121*v,px+sin(l*12+j)*3,Y-121*v-10*(1-v),l%2?'#fff398':'#ff7f31',3)
    }
    for(let m of [-1,1])electric(cx+m*13,tail,cx+m*13,Y,C,6)
   }
   kingBlade(cx,w?U+26+sin(z*PI)*10:Y, w?.64+.3*z:1.12)
  }
  for(let X of [left,right]){path(X,U-10,X,D+5,ink,6);path(X,U-10,X,D+5,mint,3)}
  at((left+right)/2,U+27,0,()=>poly('M-18 -8L0 3L18 -8M-18 4L0 15L18 4',null,mint,4))
 }else if(k==='anvil'){
  anvilFX(h,w,z,q);
 }else if(k==='court'){
  at(x,y,a,()=>{
   for(let i=0;i<6;i++)at(0,0,i*PI/3,()=>{
    g.beginPath();g.moveTo(0,0);g.arc(0,0,750,r,PI/3-r);g.closePath();g.fillStyle=w?'#ff72263c':'#ff7226af';g.fill();
    for(let s of [-r,r])path(0,0,750*cos(s),750*sin(s),mint,2.5);
    poly('M126 -10L138 0L126 10M141 -10L153 0L141 10',null,mint,3);
    at(0,0,PI/6,()=>{
     if(w){g.setLineDash([8,11]);path(40,0,730,0,fire,3);g.setLineDash([])}
     else {
      electric(35,0,734,0,fire,25);
      for(let n=0;n<16;n++){
       const u=56+n*40+q*38,v=(n%2?1:-1)*(.04+.12*abs(sin(n*1.77)))*u;
       path(u,v,u+24,v*1.05,'#ffdf67',3)
      }
     }
     kingBlade(w?133+z*15:148+q*389,0,1,-PI/2)
    })
   })
  });
  orb(x,y,48,'#161d23',fire,4);glow(x,y,63,fire+'af');
  at(x,y,0,()=>{
   poly('M-28 -23L0 -29L28 -23L21 13L0 34L-21 13Z','#4b5b69',ink,4);
   poly('M-19 -15L0 -21L19 -15L13 10L0 23L-13 10Z','#18252b',C,2);
   spark(0,0,11,C)
  })
 }else if(k==='trace'){
  if(!h.points.length)return;
  let f=w?1:1-q;
  g.beginPath();g.moveTo(...h.points[0]);for(let j=1;j<h.points.length*f;j++)g.lineTo(...h.points[j]);
  g.lineWidth=24;g.strokeStyle='#ff316443';g.stroke();g.lineWidth=3;g.setLineDash([8,6]);g.strokeStyle=red;g.stroke();g.setLineDash([]);
  for(let j=0;j<h.points.length*f;j+=6){let [X,Y]=h.points[j];orb(X,Y,5,ink,red,2)}
  if(!w||time>=h.fire-.26)fractureBlade(...traceAt(h,f),time*18,1.24);
  let label=w&&time<h.fire-.26?'ЗАПИСЬ МАРШРУТА':'ОБРАТНЫЙ ХОД';
  box(555,U+1,290,30,6,ink,red,1);txt(label,700,U+22,15,white)
 }else if(k==='echo'){
  if(w){orb(x,y,24+32*(1-z),null,C,3);spark(x,y,10,C)}
  else{
    orb(x,y,176*q,null,C,16);orb(x,y,176*q,null,white,3);
    at(x,y,t*.82,()=>{
     g.setLineDash([17,6,4,6]);orb(0,0,176*q+7,null,blue,2);g.setLineDash([]);
     for(let j=0;j<10;j++)at(0,0,j*PI/5,()=>rect(176*q-21,-2,14,4,'#ff548e'))
    })
  }
 }else if(k==='switch'){
  const A=h.X,B=h.Y;
  gate(x,y,a,red,.3+.7*z);gate(A,B,a+PI,blue,.3+.7*z);
  if(w){
   path(x,y,A,B,C+'27',37);g.setLineDash([12,9]);path(x,y,A,B,C,2);g.setLineDash([]);
   at(mix(x,A,z*.65),mix(y,B,z*.65),a,()=>poly('M-9 -9L0 0L-9 9M4 -9L13 0L4 9',null,white,3))
  }else{
   let f=.5-.5*cos(q*PI);
   let X=mix(x,A,f),Y=mix(y,B,f);
   electric(mix(x,A,max(0,f-.105)),mix(y,B,max(0,f-.105)),X,Y,C,7);
   for(let j=1;j<=9;j++){
    let u=max(0,f-j*.021);
    rect(mix(x,A,u),mix(y,B,u)+sin(2.4*j+t*14)*18,14-j,3,j%2?C:blue)
   }
   fractureBlade(X,Y,time*22,1.05)
  }
 }
}

function starHazard(h,w,z,q){
 const purple='#c18cff',cyan='#64eaff',amber='#ffc469',d=time-h.fire;
 if(h.kind==='vzsEclipse'){
  const cap=w?z:1,hot=w?purple:amber;
  astralSeal(700,205,77,-t*.73,hot);
  glow(700,205,167+46*cap,hot+'99');
  orb(700,205,44+5*cap,hot,white,2);
  orb(700-76*(1-cap),205,45,'#09081d',purple,1.8);
  for(let j=0;j<18;j++)at(700,205,j*tau/18+time*.42,()=>{
   const r=j%3===0?77:59;path(49,0,r,0,hot,2);
   if(j%3===0)spark(r,0,5,white)
  });
  g.save();g.beginPath();g.rect(L,U-10,R-L,D-U+18);g.clip();
  function wedge(a,b,fill){
   const top=U-14,bot=D+9;
   g.beginPath();g.moveTo(700+a*vzsSpacing(top),top);g.lineTo(700+b*vzsSpacing(top),top);
   g.lineTo(700+b*vzsSpacing(bot),bot);g.lineTo(700+a*vzsSpacing(bot),bot);g.closePath();
   g.fillStyle=fill;g.fill()
  }
  for(let j=-5;j<=5;j++){
   const a=j+h.shift,lo=a-h.fraction,hi=a+h.fraction;
   wedge(lo,hi,'#061527d8');
   wedge(hi,lo+1,w?'rgba(157,97,244,'+(.14+.18*z)+')':'#ffac49a8');
   for(let k of [lo,hi]){
    path(700+k*vzsSpacing(U-13),U-13,700+k*vzsSpacing(D+9),D+9,mint,3)
   }
   for(let Y of [517,661]){
    const X=700+a*vzsSpacing(Y);
    at(X,Y,-atan2(a*.78,1),()=>poly('M-14 -8L0 2L14 -8M-14 2L0 12L14 2',null,mint+'ab',2))
   }
   if(!w)for(let l=1;l<6;l++){
    const k=mix(hi,lo+1,l/6),Y=400+((l*.37+q)*420)%365;
    path(700+k*vzsSpacing(Y-111),Y-111,700+k*vzsSpacing(Y),Y,white+'bb',3);
    spark(700+k*vzsSpacing(Y),Y,6,white)
   }
  }
  g.restore();
  for(let j=-4;j<=4;j++){
   const a=j+h.shift,X=700+a*vzsSpacing(U),Y=U;
   path(700,205,X,Y,w?purple+'62':amber+'a6',w?1.5:4);
   at(X,Y-29*(1-cap),-atan2(a*.78,1),()=>{
    glow(0,0,47,mint+'73');poly('M-24 -5L-8 -25L15 -21L25 0L4 24L-18 15Z','#151834',mint,2.4);
    poly('M-24 -5L-8 -25L4 -8L-18 15Z','#706193');
    poly('M-8 -25L15 -21L25 0L4 -8Z','#acc8ff');
    poly('M4 -8L25 0L4 24Z','#39325e');spark(0,1,8,mint)
   })
  }
  return
 }
 const x=h.x,y=h.y;
 function sun(X,Y,C,F=1){
  at(X,Y,t*2,()=>{
   g.scale(F,F);glow(0,0,69,C+'dc');orb(0,0,26,ink,C,3);
   for(let j=0;j<8;j++)at(0,0,j*PI/4,()=>{
    poly('M-6 -24L0 -39L6 -24Z',C,ink,1)
   });orb(0,0,18,C);spark(0,0,18,white)
  })
 }
 if(w||d<1.26){
  const {u,v}=vzsOrbit(h,max(0,d));
  orb(x,y,202,null,purple+'78',1.8,137);
  for(let j=0;j<8;j++){
   const theta=h.sign*(-.47+j*PI/4+min(1.26,max(0,d))*.9);
   spark(x+202*cos(theta),y+137*sin(theta),5,j%2?cyan:purple)
  }
  if(w){
   for(let j of [-1,1]){
    const X=700+j*216,Y=231;
    path(X,Y,x+j*u,y+j*v,purple+'9c',2);
    sun(mix(X,x+j*u,z),mix(Y,y+j*v,z)-72*sin(PI*z),j===1?purple:cyan,.5+z*.5)
   }
   g.setLineDash([10,8]);path(x-u,y-v,x+u,y+v,purple,3);g.setLineDash([])
  }else{
   for(let j of [-1,1]){
    const C=j===1?purple:cyan;
    for(let l=1;l<=9;l++){
     const P=vzsOrbit(h,max(0,d-.025*l));
     orb(x+j*P.u,y+j*P.v,20-l*1.7,C+'47')
    }
    electric(x,y,x+j*u,y+j*v,C,14);sun(x+j*u,y+j*v,C)
   }
  }
  if(d>.16){
   const pulse=clamp((d-.16)/1.1);
   glow(x,y,51+37*pulse,amber+'a0');spark(x,y,13+19*pulse,white)
  }
 }
 g.save();g.beginPath();g.rect(L-5,U-12,R-L+10,D-U+24);g.clip();
 const r=max(0,(d-1.26)*1130);
 if(d>.08)for(let j of [-1,1]){
  for(let side of [-1,1]){
   path(x+side*16,y+j*27,x+side*235*sin(h.gap),y+j*235*cos(h.gap),mint,2)
  }
  at(x,y+j*126,j>0?0:PI,()=>poly('M-13 -9L0 2L13 -9M-13 2L0 13L13 2',null,mint,3))
 }
 if(r>0)for(let j=0;j<2;j++){
  const start=PI*j-PI/2+h.gap,end=PI*j+PI/2-h.gap;
  for(let [offset,width,C] of [[25,9,purple+'75'],[0,35,purple+'6f'],[0,25,purple],[0,7,white]]){
   g.beginPath();g.arc(x,y,max(.01,r-offset),start,end);
   g.strokeStyle=C;g.lineWidth=width;g.stroke()
  }
  for(let n=0;n<=14;n++){
   let a=mix(start,end,n/14);spark(x+cos(a)*r,y+sin(a)*r,12,white)
  }
 }
 g.restore()
}


function astralSeal(x,y,r,a,C){
 at(x,y,a,()=>{
  orb(0,0,r,null,C,1.5);
  orb(0,0,r*.86,null,C+'aa',1);
  for(let i=0;i<6;i++)at(0,0,i*PI/3,()=>{
   path(r,0,-r/2,r*.866,C+'55',1.4);
   at(r,0,0,()=>poly('M-7 0L0 -4L7 0L0 4Z',ink,C,1.8))
  })
 })
}
function lavaSpray(x,y,size,q,n){
 g.save();g.globalAlpha*=1-q*q;
 for(let j=0;j<n;j++){
  let a=2.39996*j,amp=size*(.46+j%5*.22),r=amp*(.42+q);
  let X=x+r*cos(a),Y=y+r*sin(a)*.49-(50+j%4*32)*4*q*(1-q);
  path(X,Y,X+8*cos(a),Y+15*(q-.6),j%2?'#ffd563':'#ff6724',3);
  if(!(j%3))at(X,Y,a+q*6,()=>poly('M-5 -6L5 -3L2 6L-6 1Z','#622b1d','#ffac2c',1.5))
 }
 g.restore()
}
function fractureBlade(x,y,a,s=1){
 at(x,y,0,()=>{
  g.globalAlpha*=.41;
  for(let j=0;j<2;j++)at(j?4:-4,0,a-.31*j,()=>{
   g.scale(s,s);
   poly('M7 -15L0 -29Q-35 -37 -38 13Q-25 -14 7 -15Z',j?'#31eaff':'#ff0b45')
  })
 });
 reaper(x,y,a,s);
 for(let j=0;j<10;j++){
  const u=t*5+j*2.4;
  rect(x+cos(u)*34*s-5,y+sin(u)*31*s,7+5*sin(u*3),2+j%3,j%3?'#ff436bcb':'#6cf8ffdc')
 }
}

const smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
function enginePoint(b){
 return b.i?[b.x,b.y-(b.lift||0)-(b.i===1?7:14)]:[700,b.y]
}
function burnOpen(b){
 if(!b.unleashed)return 0;
 return p.scene?.kind==='wake'?smooth((p.scene.age-5.7)/.51):1
}
function fins(b,s){
 const z=burnOpen(b);if(!z)return;
 const id=b.i;
 for(let side of [-1,1])at(0,0,0,()=>{
  g.scale(s*side,s);
  const C=col[b.cells[side>0?1:0]??id];
  g.translate(id?98:150,id?-78:-85);
  g.rotate((.09+.58*z)*(id?1.1:1.48));
  g.scale(z,z);g.translate(0,-24*z);
  for(let j=0;j<3;j++)at(0,46*j,.22*j,()=>{
    let n=id===1?260:id===2?235:202;
    n-=j*22;
    glow(13,-n*.47,64,C+'74',125);
    poly('M-18 11L-17 -79L0 -'+n+'L25 -'+(n*.63)+'L22 -47L7 17Z','#3c475e',ink,6);
    poly('M0 -'+(n-7)+'L13 -'+(n*.61)+'L1 -44L-12 -78Z','#19223a');
    poly('M0 -'+(n-9)+'L-1 -45L-7 -71Z',C);
    path(18,-n*.53,12,-49,white,4);
    path(3,-n*.81,4,-n*.37,C,6);
    for(let m=0;m<3;m++)path(-8,-23+m*11,10,-31+m*11,C,6)
  })
 })
}
// Recessed mounts take on the colours of the destroyed units.
function sockets(b,s){
 if(!b.cells.length)return;
 let open=burnOpen(b);
 for(let side of [-1,1])at(0,0,0,()=>{
  const C=col[b.cells.length===1?b.cells[0]:b.cells[side===1?1:0]];
  g.scale(s*side,s);
  g.translate(...[[98,-72],[84,-98],[82,-85]][b.i]);
  g.translate(open*19,-open*16);
  poly('M-35 -15L-4 -35L34 -29L44 7L12 41L-17 32Z','#4b546e',ink,5);
  poly('M-26 -12L-4 -26L27 -21L32 5L8 29L-14 21Z','#101827',C,4);
  glow(0,0,48,C+'a7');
  poly('M0 -21L14 -1L2 19L-12 1Z',C,ink,2);spark(2,0,9,white);
  for(let n=0;n<(b.unleashed?4:2);n++){
   const X=-36-n*11,Y=24+n*12;
   path(X,Y,X+17,Y+8,ink,12);path(X,Y,X+17,Y+8,C,6)
  }
 })
}
function plasma(x,y,X,Y,C,q){
 let last=[x,y];for(let j=1;j<=16;j++){
  const k=j/16,m=sin(k*PI);
  let a=mix(x,X,k)+sin(j*4+t*35)*9*m,b=mix(y,Y,k)+m*(cos(t*30+j*5)*11-80);
  path(...last,a,b,C+'52',q*10);path(...last,a,b,C,3*q);path(...last,a,b,white,1.3*q);last=[a,b]
 }
}
function core(x,y,C,r){
 glow(x,y,r*3.4,C+'c5');
 at(x,y,time*.7+t,()=>{
  orb(0,0,r,ink,C,2);orb(0,0,.8*r,C);
  for(let j=0;j<6;j++)at(0,0,PI/3*j,()=>poly('M-3 -'+(1.55*r)+'l3 -8 3 8 -3 10Z',C));
  spark(0,0,r*.94,white)
 })
}
function caption(x,y,label,S,C,alpha=1,w=596){
 g.save();g.globalAlpha=clamp(alpha);
 box(x-w*.5,y-49,w,98,16,'#060a1df5',C+'aa',1.7);
 for(let s of [-1,1]){let l=x+s*(w/2+7);path(l,y-23,l,y+23,C,4);glow(l,y,22,C+'44',48)}
 txt(label,x,y-14,16,C,'center',w-40);txt(S,x,y+23,29,white,'center',w-49);g.restore()
}
function syncShot(s){
 const u=s.age,Z=clamp((s.length-u)/.36),C='#99f7ff';
 rect(0,76,W,692,'rgba(1,4,17,'+(.80*Z*smooth(u/.38))+')');
 let pts=bots.map(enginePoint);
 for(let j=0;j<3;j++){
  let v=smooth((u-.18-j*.25)/.24),[x,y]=pts[j];if(!v)continue;
  g.save();g.globalAlpha=v*Z;
  let d=col[j];
  if(u>.94){
   let [X,Y]=pts[(j+1)%3],w=smooth((u-.94)/.72);
   path(x,y,mix(x,X,w),mix(y,Y,w),d+'77',7);path(x,y,mix(x,X,w),mix(y,Y,w),white,1.5)
  }
  core(x,y,d,24+3*sin(u*13-j));
  path(x-107,y,x+107,y,d+'a5',2);
  for(let n=0;n<4;n++)at(x,y,t+n*PI/2,()=>poly('M-19 -47L-11 -54H11L19 -47',null,d,3));
  g.restore()
 }
 const z=clamp((u-.24)/1.56),x=700,y=425;
 caption(x,y,'С И Н Х Р О Н И З А Ц И Я     '+floor(z*100)+'%',z<1?'СВЯЗЬ С ЯДРАМИ':'ПРОТОКОЛ УНИЧТОЖЕНИЯ АКТИВИРОВАН',z<1?C:red,Z*smooth(u/.42),z<1?437:718);
 g.save();g.globalAlpha=Z;for(let j=0;j<48;j++)rect(x-237+j*10,y+65,7,7,j<z*48?(z<1?C:red):'#39394f');g.restore()
}
let lastWreck=null,wreckImage;
function wreck(s,u){
 const b=s.dead,i=b.i,[x,y]=enginePoint(b),C=col[i];
 if(lastWreck!==s){
  lastWreck=s;let o=document.createElement('canvas');o.width=o.height=800;
  let h=o.getContext('2d');h.translate(400,400);h.scale(i&&b.face>0?-1:1,1);
  h.translate(i?(i===1?-25:-112):0,i?26:17);
  machine(h,i,0,t,0,0,null);wreckImage=o
 }
 g.save();
 if(!i)g.clip(new Path2D(lip+'V76H0Z'));
 let crush=smooth((u-.14)/.72),fall=clamp((u-.47)/.93),scale=i?(s.kind==='victory'?.39:.353):.87;
 g.translate(x+sin(93*u)*crush*7,y);g.scale(scale,scale);
 g.globalAlpha=clamp(1-fall**2);
 if(!i){
  // The emitter breaks into wings and a falling central spindle.
  for(let m of [-1,0,1])at(m*90*crush,fall*fall*257+m*m*31*crush,m*(crush*.54+fall*.39),()=>{
   let left=m<0?-400:m===0?-83:83,w=m?317:166;
   g.drawImage(wreckImage,400+left,0,w,800,left,-400,w,800)
  })
 }else if(i===1){
  // Armour and sword split apart, legs buckle beneath the breastplate.
  for(let j of [-1,0,1]){
   let X=j<0?-400:j?119:-119,w=j?281:238;
   at(j*(101*crush+109*fall),j?fall**2*371-78*crush:94*crush+76*fall,j*(1.7*crush+.48*fall),()=>{
    g.drawImage(wreckImage,400+X,0,w,800,X,-400,w,800)
   })
  }
 }else{
  for(let j=0;j<40;j++){
   let m=sin(j*17.3+floor(u*23));
   let X=crush*m*(72+550*fall),Y=j*20-400;
   g.globalAlpha=(1-fall)*clamp(1+fall*m);
   g.drawImage(wreckImage,0,j*20,800,20,X-400,Y,800,20);
   if(m>.46)rect(X-130,Y,crush*238,7,j%2?C:'#56edff')
  }
 }
 g.restore();
}
function disintegrate(s){
 let b=s.dead,[x,y]=enginePoint(b),C=col[b.i],u=s.age;
 if(u<1.41)wreck(s,u);
 let intensity=sin(PI*clamp((u-.045)/1.45));
 if(intensity>0){
  g.save();g.globalAlpha=intensity;
  for(let j=0;j<34;j++)at(x,y,2.4*j,()=>{
   let r=clamp((u-.23-j%5*.086)/1.08)*(121+j%7*38);
   if(!r)return;
   path(r,0,r+19,0,j%2?C:white,2+j%3);
   if(j%2)poly('M'+r+' 0l8 -8 18 4 -19 13Z','#687489',ink,2)
  });
  glow(x,y,230,C+'b2');glow(x,y,233,white+'cf',16);
  orb(x,y,27+max(0,u-.51)*264,null,C,4);g.restore()
 }
 if(u<.96)core(x,y,C,9+u*31);
}

function disconnectCores(s,x,y){
 const u=s.age,fade=smooth((u-.74)/.44)*smooth((s.length-u)/.28);
 if(!fade)return;
 g.save();g.globalAlpha=fade;
 const cy=327;
 for(const [j,id] of order.entries()){
   const C=col[id],dx=700+(j-1)*164;
   const v=smooth((u-.86-j*.14)/.89),end=smooth((u-2.27-j*.11)/.36);
   const spot=q=>[mix(x,dx,q)+(j-1)*116*sin(q*PI),mix(y,cy,q)-153*sin(q*PI)];
   const [X,Y]=spot(v);
   if(v<1)for(let i=1;i<=9;i++){
     const [a,b]=spot(max(0,v-i*.025));
     orb(a,b,(10-i)*.95,C+'8a')
   }
   if(v>.01)core(X,Y,end===1?mint:C,22-8*end);
   if(v===1){
     const lit=end===1?mint:C;
     box(dx-67,cy+53,134,37,6,'#0c1327',lit,1.6);
     txt(codes[id],dx,cy+78,18,lit);
     if(j<2){
       path(dx+69,cy+71,dx+95,cy+71,'#6286aa',2);
       path(dx+69,cy+71,dx+69+26*end,cy+71,mint,3)
     }
     if(end>0&&end<1)glow(dx,cy,123*end+1,mint+'68',23)
   }
 }
 g.restore();
 const a=smooth((u-2.07)/.31)*fade;
 if(a)caption(700,507,'ИСПЫТАНИЕ 05    /    СИГНАЛ ПРИНЯТ','ТРИ ЯДРА ОТКЛЮЧЕНЫ',mint,a,520)
}
function transferShot(s){
 let {dead:b,age:u}=s,[x,y]=enginePoint(b),C=col[b.i];
 if(u<1.7)disintegrate(s);
 if(s.kind==='victory'){
  if(u>.88&&u<2.59){
   let v=(u-.88)/1.71;
   g.save();g.globalAlpha=clamp(1-v);
   orb(x,y,12+v*851,null,white,3);glow(x,y,445,'#ffffff87',80);
   for(let j=0;j<6;j++)at(x,y,j*PI/3,()=>electric(0,0,415*v,0,C,5*(1-v)));
   g.restore()
  }
  disconnectCores(s,x,y);return
 }
 let [X,Y]=[700,344];
 if(u>=.94&&u<2.31){
  const f=smooth((u-.94)/.54),w=smooth((u-1.5)/.81);
  X=mix(x,700,f);Y=mix(y,345,f)-sin(f*PI)*113;
  if(u<1.57)core(X,Y,C,39-9*f);
  for(let dest of active()){
   const [cx,cy]=enginePoint(dest),side=(dest.i===1?-1:1);
   for(let j=15;j>=0;j--){
    let v=clamp(w-j*.016),Q=sin(PI*v),px=mix(X,cx,v)+side*107*Q,py=mix(Y,cy,v)-115*Q;
    if(!j){if(w>.01)core(px,py,C,21);continue}
    if(v>0)orb(px,py,(16-j)*.9,C+'79')
   }
   if(w>0)plasma(X,Y,cx,cy,C,.82);
  }
 }
 if(u>=2.31&&u<3.22){
  let f=(u-2.31)/.91;
  for(let dest of active()){
   let [cx,cy]=enginePoint(dest);
   g.save();g.globalAlpha=1-f;
   for(let j=0;j<3;j++)orb(cx,cy,30+f*(145+j*50),null,C,4-j);
   glow(cx,cy,160,C+'d9');g.restore()
  }
 }
 if(u>.65&&u<3.26){
  let z=smooth((u-.65)/.35)*clamp((3.26-u)/.28);
  caption(700,692,codes[b.i]+'   /   ЯДРО РАЗРУШЕНО',u<2.31?'ПОГЛОЩЕНИЕ ЭНЕРГИИ':'МАКСИМУМ   '+hpLabel(hull[order.length])+' ХП',C,z,518)
 }
}
function wakeShot(s){
 const u=s.age,b=bots[lock],C=col[lock],[x,y]=enginePoint(b);
 let power=burnOpen(b),dark=smooth((u-2.81)/.59)*(1-power);
 if(dark>0){
  g.save();g.globalAlpha=dark;
  rect(0,76,W,692,'#020613bd');glow(x,y,125,'#11182aba');
  for(let j=0;j<18;j++){
    let f=((u-2.8)*.57+j*.192)%1;
    glow(x+sin(j*48+f*3)*38,y-25-169*f,15+f*44,'#969fc135',25+f*36)
  }
  for(let j=0;j<4;j++)if(sin(u*22+j*4)>.46){
   let X=x+cos(j*2)*45,Y=y-25+j*8;
   path(X,Y,X+26*sin(j*5+u),Y+22,gold,2)
  }
  g.restore()
 }
 if(u>3.15&&u<5.86){
  const w=smooth((u-3.15)/.26)*smooth((5.86-u)/.22);
  at(700,b.i===0?591:245,0,()=>{
   g.globalAlpha=w;
   box(-382,-84,764,168,15,'#060e23f7','#58bcbf',2);
   box(-366,-68,140,136,11,'#142543','#388392',2);
   g.save();g.beginPath();g.rect(-362,-65,132,130);g.clip();
   g.translate(-296,-4);g.scale(1.23,1.23);scientist(g,u,false,.24,-.3);g.restore();
   txt('ТЕСЛА',-190,-34,19,mint,'left');
   for(let j=0;j<19;j++){let h=3+abs(sin(u*8+j*2)*cos(u*6+j))*19;rect(237+j*6,-41-h*.5,3,h,mint)}
   let msg='Погоди… Я этого не программировал.';
   txt(msg.slice(0,ceil(34*(u-3.15))),-190,22,25,white,'left',547)
  })
 }
 if(u>5.7){
  let k=clamp((u-5.7)/1.25);
  g.save();g.globalAlpha=1-k;
  glow(x,y,440,C+'ad');glow(x,y,658,'#fffdeab8',23);
  for(let j=0;j<3;j++)orb(x,y,k*(313+182*j),null,C,4);
  for(let j=0;j<16;j++)at(x,y,j*2.4,()=>{let X=k*(380+j%5*52);path(X,0,X+70,0,white,2)});
  g.restore();
  caption(700,b.i?253:610,codes[b.i]+'    /    '+hpLabel(b.hp)+' ИЗ '+hpLabel(b.maxHp)+' ХП','ОГРАНИЧИТЕЛИ СНЯТЫ',C,smooth(k*6)*clamp((1-k)*5))
 }
}
function storyFrame(){
 const s=p.scene;if(!s)return;
 g.save();g.beginPath();g.rect(0,76,W,692);g.clip();
 if(s.kind==='sync')syncShot(s);
 else{
  const a=clamp(s.age*3)*clamp(((s.kind==='victory'?s.length:3.18)-s.age)*3);
  rect(0,76,W,692,'rgba(0,3,13,'+a*.45+')');
  transferShot(s);if(s.kind==='wake')wakeShot(s)
 }
 if(s.age>.25&&!mobile){
  box(1138,714,237,38,6,'#080e1ee5','#475578');
  txt(mobile?'ПРОПУСТИТЬ':'ENTER   /   ПРОПУСТИТЬ',1256,739,15,white);
 }
 g.restore()
}

const scientist=(()=>{
// Tesla • local space in drawing units. The pilot uses the same rig inside and outside the cabin.
const paths=new Map();
function pens(g){
 const ink='#090b20',mint='#62ffe1',white='#f6faff',steel='#484e76',shadow='#22243f';
 function P(d,c,s=ink,n=4){let p;if(typeof d==='string'){if(!paths.has(d))paths.set(d,new Path2D(d));p=paths.get(d)}else p=d;
 if(c){g.fillStyle=c;g.fill(p)}if(s&&n){g.strokeStyle=s;g.lineWidth=n;g.stroke(p)}return p}
 const F=(d,c)=>P(d,c,null),L=(d,c=ink,n=2)=>P(d,null,c,n);
 function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function O(x,y,r,c,k=ink,n=3,ry=r){g.beginPath();g.ellipse(x,y,r,ry,0,0,7);if(c){g.fillStyle=c;g.fill()}if(k){g.strokeStyle=k;g.lineWidth=n;g.stroke()}}
 function grad(x,y,X,Y,...colors){const b=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>b.addColorStop(i/(colors.length-1),c));return b}
 function glow(x,y,r,c,ry=r){g.save();g.translate(x,y);g.scale(r,ry);const a=g.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');R(-1,-1,2,2,a);g.restore()}
 function pair(fn){for(const s of [-1,1]){g.save();g.scale(s,1);fn(s);g.restore()}}
 function bolt(x,y,s,c,edge){g.save();g.translate(x,y);g.scale(s,s);P('M0 -14 L-11 3 H-2 L-6 15 L11 -4 H2 L7 -14Z',c,edge,1.7);g.restore()}
 g.lineJoin='round'; g.lineCap='round';
 return {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}
}
function scientist(g,t,seat,turn=0,kick=0,pace=0,phase=0){
 const {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}=pens(g),sea='#54ceb9',aqua='#03b3cb',pale='#c4cce5';
 const idle=Math.sin(2.6*t),breathe=1.55*idle;
 g.save();
 if(!seat){
   F('M-38 161H38L48 275H-49Z','#5d6984');
   pair(s=>{
    const stride=Math.sin(phase)*s*pace;
    g.save();g.translate(21,182);g.rotate(-.13-.13*stride);
    P('M-19 -8H18L14 78L16 147H-14L-16 72Z',shadow);
    F('M-16 -4L-9 8L-7 75L-10 129H-12L-14 78Z','#3b4164');
    F('M-14 80L12 59L11 118L-11 138Z','#141831');
    g.translate(0,146-8*Math.max(0,stride));g.rotate(.13+.13*stride);
    P('M-15 -13L14 -15L19 -5L36 1L38 13L-16 13Z',ink);
    F('M-12 -10L10 -11L14 -4L-12 1Z',steel);F('M-11 5H32L34 9H-11Z','#636d8a');R(17,5,12,3,mint);g.restore()
   })
 }
 g.translate(0,breathe*(1-Math.abs(pace)*.6)+Math.abs(Math.cos(phase))*pace*3);
 // High-collared lab coat, teal waistcoat and three small toggles.
 P('M-16 23L-22 45L-43 56L-39 130L-42 180L-55 282L-23 285L-12 191H12L23 285L55 282L42 180L39 130L43 56L22 45L16 23Z',white,ink,5);
 F('M-41 67L-31 90L-32 163L-42 276L-52 279L-39 178ZM39 75L31 105L28 160L41 255L31 281L52 279L39 181Z','#a1afcf');
 F('M-17 189L-35 273L-27 277L-25 279ZM17 188L27 282L37 278Z','#b4c4e1');
 P('M-21 45H21L8 174H-8Z',grad(-22,53,22,58,'#046a94','#26d6e5','#0795b4'),ink,3);
 F('M-13 65L-2 81L-4 155Z','#84f6ee');L('M0 79V168','#286f9b',1.7);
 P('M-16 19H16V50L0 65L-16 50Z',sea);
 F('M-14 37H14V49L0 57L-13 45Z','#268892');
 pair(s=>{
   P('M18 40L34 48L27 69L38 77L10 152L7 171L15 71Z',s<0?white:'#edf3ff',ink,3);
   F('M26 52L21 73L31 79L13 128L18 70Z','#bcc7e1');
   L('M18 139L34 133',steel,4);L('M22 151L36 146',pale,2);
   if(!seat){
    g.save();g.translate(39,57);g.rotate(.025*idle+.14*s*Math.sin(phase)*pace);
    P('M-6 3L4 -6L15 -3L49 51L44 61L14 104L-1 91L20 52L-5 27Z','#ebf2ff',ink,5);
    F('M4 14L25 48L37 52L23 56L9 91L2 89L17 53Z','#a4afcd');F('M10 2L43 50L35 45L13 14Z',white);
    L('M20 53L37 54','#67769e',2);
    P('M6 79L25 88L18 101L1 93Z','#4c5780',ink,3);
    L('M6 84L19 91',mint,3);
    P('M3 90L17 97L7 112L-8 107L-10 99Z',sea,ink,3.5);
    L('M-3 98L8 102M-5 103L5 107','#237e8e',1.8);
    g.restore()
   }else{
    P('M28 63Q39 41 54 56L70 89L67 110L47 109L39 87Z',pale);
    F('M44 55L54 59L63 84L51 78Z',white)
   }
 });
 [96,108,120].forEach(y=>R(26,y,5,6,shadow));
 P('M-20 166H20V181H-20Z',shadow,ink,3);P('M-9 166H9V181H-9Z',steel,ink,2);R(-5,171,10,5,mint);
 // The screen covers only his eyes. Keep forehead, nose, jaw and mouth visible.
 g.save();g.translate(1.8*turn,-2+idle*.83);g.rotate(turn*.038-.012*kick);
 P('M-33 -29L-25 -39H23L33 -30L32 23L20 38H-21L-32 26Z',grad(-27,-40,25,30,'#94ffe3','#5cdbc6','#47b6af'),ink,5);
 F('M16 13L30 7V23L19 36H-17L8 33Z','#29a09f');
 F('M-30 11H27L17 19H-29Z','#278c98');L('M-20 -34H9','#dbffed',2.6);
 pair(s=>{
  P('M30 -29L39 -32L41 9L34 17L28 11Z',shadow,ink,3);
  P('M29 -29V-43H39V-34L35 -29Z',pale,ink,3);F('M31 -41H36L32 -35Z',white);
  R(36,-18,3,13,mint)
 });
 P('M-38 -21L-31 -27H30L38 -20V9L31 16H-32L-38 10Z',shadow,ink,4.5);
 F('M-35 -20L-30 -24H30L34 -20H-28L-35 -14Z','#8591b6');
 P('M-32 -16L-29 -20H27L32 -16V7L28 10H-28L-32 6Z',grad(0,-21,0,12,'#e2e7ff','#b0adfb','#908ede'),ink,2);
 F('M-30 -16L-28 -18H-10L-30 -1ZM-26 8L5 -18H13L-18 8Z','#ffffff60');
 for(let i=-14;i<10;i+=4)R(-30,i,60,.8,'#434e9319');
 g.translate(3.5*turn,0);
 const blink=1-Math.pow(Math.max(0,Math.sin(t*1.57+.6)),110);
 // Level T-shaped eyes, with a slight inward tilt only on the top strokes.
 pair(()=>{
  g.translate(15,-9.5);
  g.save();g.rotate(-.068-.08*kick);
  L('M-7.4 0H7.4',ink,3.1);g.restore();
  R(-1.55,-.2,3.1,13.6*blink,ink)
 });
 L('M-1 16L-3 21H1',ink,2.5);
 L('M-8.5 28H8.5',ink,2.65);g.restore();
 if(seat)pair(s=>{
  g.save();g.translate(48+turn*5,79+kick*5*s+idle*1.5);
  P('M-3 -5L-7 26H7L5 -5Z',steel,ink,3);
  P('M-7 -16H7L9 -3L4 6H-6L-10 -3Z',shadow,ink,3);R(-4,-14,8,5,'#ffbd54');
  P('M-15 -2L-6 -8H9L14 -2L11 10L-7 12L-15 6Z',sea,ink,3);
  L('M-7 -6V1M0 -6V1M7 -6V1','#267e8b',2);g.restore()
 });
 g.restore()
}

return scientist})();

function paint(fn){
 if(!bg){
   c.width=1960;c.height=1176;g=c.getContext('2d');g.scale(1.4,1.4);room()
 }
 g=ctx;g.save();g.translate(0,top);g.scale(scale,scale);
 g.textBaseline='alphabetic';g.lineJoin='round';g.lineCap='round';
 try{fn()}finally{g.restore()}
}
function panel(){
 paint(()=>{
  const mx=mouse.x/scale,my=(mouse.y-top)/scale;
  g.drawImage(bg,0,0,W,H);
  rect(0,-25,W,H+50,'#060c21b1');
  rect(0,-25,W,108,ink);rect(0,81,W,2,'#3b516e');
  const back=mx<276&&my<125;
  box(36,7,224,57,9,back?'#234056':'#131f36',back?mint:'#4b6080',2);
  txt('‹    МАСТЕРСКАЯ',146,43,19,back?mint:white);
  txt('М Е Х А - М А Ш И Н Ы',700,44,24,mint);
  const name=CS_NODES().find(n=>n.id===P.kind)?.name||'';
  txt(name+'    /    УР. '+characterLevel(P.kind),1360,42,19,'#b5c5e9','right',254);
  if(state==='ready'){
   txt('Кто вступит в бой первым?',700,154,39);
   for(let b of bots){
    const i=b.i,x=bx(i),C=col[i],hot=abs(mx-x)<208&&my>=192&&my<=678;
    box(x-206,192,412,486,24,hot?'#1b2c46':'#0c172d',hot?C:C+'70',hot?4:2);
    glow(x,402,204,C+(hot?'51':'2b'),206);
    at(x,393,0,()=>{
      for(let j of [-1,1]){
        orb(0,0,j===1?158:166,null,C+'32',1.5);
        at(0,0,t*.12*j,()=>{
          for(let k=0;k<12;k++)at(0,0,k*PI/6,()=>path(0,157,0,166,C+'95',3))
        })
      }
    });
    box(x-182,211,45,36,6,C);
    txt(String(i+1),x-159,237,22,ink);
    txt(codes[i],x+179,237,19,C,'right');
    const factor=i===0?.536:.59;
    model(b,x,401+sin(t*1.7+i)*5,factor*(hot?1.045:1),true);
    box(x-183,566,366,60,9,hot?C:'#101c32',C,2);
    txt(names[i],x,606,25,hot?ink:white);
    txt(hpLabel(b.maxHp)+' ХП',x,658,18,C)
   }
   txt('Каждое поглощённое ядро увеличивает максимум ХП',700,732,23,white);
   txt(hull.map(hpLabel).join('    ›    ')+' ХП',700,773,26,gold);
   txt(mobile?'Коснись машины, чтобы начать бой':'Выбери машину мышью или нажми 1, 2, 3',700,829,19,'#a1b8dc')
  }else{
   const won=state==='win',C=won?mint:red;
   glow(700,350,622,C+'31',394);
   box(312,172,776,444,26,'#0b142c',C,2);
   txt('МЕХА-МАШИНЫ    /    '+floor(time/60)+':'+String(floor(time%60)).padStart(2,'0'),700,251,23,'#a5bee5');
   if(won&&questDesk.prize())txt('ТЕСЛА ОТКРЫТ     /     +600 МОНЕТ',700,427,20,gold);
   txt(won?'МАШИНЫ ПОВЕРЖЕНЫ':'ПОРАЖЕНИЕ',700,325,43,C);
   txt(order.length?order.map(i=>codes[i]).join('    ›    '):phases[phase],700,387,24);
   for(let j=0;j<2;j++){
    const x=405+j*298,hot=mx>x&&mx<x+290&&my>=444&&my<=547;
    box(x,459,290,69,12,j?(hot?'#213658':'#13243e'):(hot?white:mint),j?'#829bc0':mint,2);
    txt(j?'В мастерскую':'Ещё раз',x+145,502,23,j?white:ink)
   }
   if(!mobile)txt('Enter    /    Повторить                     Esc    /    Выйти',700,578,17,'#9ab1d4')
  }
 })
}
function world(){
 paint(()=>{
  rect(0,-24,W,H+48,ink);
   g.save();g.beginPath();g.rect(0,76,1400,692);g.clip();
 hall();drawDecay();
 g.save();g.translate(shake*sin(123*t),shake*cos(105*t));
 for(let b of bots)if(b.i&&b.hp&&b.fade)model(b,b.x,b.y,(active().length===1?.353:.303)*(phase===6?1.1:1),false);
 g.restore();
 for(let before of [true,false])for(let h of events)if((h.fire>time)===before){g.save();hazard(h);g.restore()}
 for(let z of shots){let C=col[z.i];at(z.x,z.y,z.a,()=>{glow(0,0,20,C+'c0');if(z.i===2)poly('M-23 -5L-8 -6L-9 -11L12 0L-9 11L-8 5L-23 5Z',white,C,2);else if(z.i===1)poly('M-18 -8L24 0L-18 8L-10 0Z','#fff6b0','#ff882b',3);else{orb(0,0,9,C,ink,1);spark(0,0,10,white)}})}
 for(let z of hits){let b=bots[z.id];if(z.reflected){reaper(z.x,z.y,-time*21,.86,mint);continue}at(z.x,z.y,atan2(b.y-(b.lift||0)-z.y,b.x-z.x),()=>{electric(-25,0,4,0,z.hot?gold:mint,z.hot?8:5);spark(3,0,6,white)})}
 for(let z of fx){g.globalAlpha=clamp(z.life/(z.d||.4));if(z.r)orb(z.x,z.y,max(1,z.r*(1-z.life/z.d)),null,z.c,3);else path(z.x,z.y,z.x-z.dx*.055,z.y-z.dy*.055,z.c,3)}
 g.globalAlpha=1;

  g.restore()
 })
}
function overlay(){
 paint(()=>{
   if(flash>0)rect(0,U,W,D-U,p.inv>.75?'rgba(136,206,255,'+flash+')':'rgba(255,62,86,'+flash*.55+')');
 if(!p.scene&&delay>0){g.globalAlpha=min(1,delay*3);box(77,144,340,89,12,'#090a21de',mint);txt('ФАЗА   0'+(phase+1),247,175,16,mint);txt(phases[phase],247,210,24,white,'center',306);g.globalAlpha=1}
 if(p.teach>time&&!delay&&state==='run'&&!(p.until>time)){
  box(73,160,356,76,10,'#080d23e8',mint,1.5);
  txt('Рывок сквозь косу',251,191,20,white);txt('Отрази её в Еррора',251,219,17,mint);
 }
 if(p.echo?.until>time&&!p.scene)echoDisplay();
 else if(p.until>time&&!p.scene){
  box(82,138,308,81,10,'#090719ef',col[lock],2);txt('ПРЕДЕЛ МОЩНОСТИ',236,167,14,col[lock]);txt(p.warning,236,199,24,white,'center',277)
 }
 if(p.stop||p.reflect){
  const v=p.stop?0:1-p.reflect/.43;
  const X=mix(p.x,bots[2].x,v),Y=mix(p.y-62,bots[2].y,v);
  const C=p.stop?red:mint;
  if(p.stop){
   rect(0,76,W,692,'#060517ab');
   glow(p.x,p.y,55,'#4bffdf6b',39);
   box(432,194,536,126,14,'#08091bee',C,2);
   txt('ОТРАЗИ КОСУ',700,245,33);
   txt(mobile?'Коснись экрана':'ЛКМ  /  ПРОБЕЛ',700,279,19,mint);
   rect(463,295,474,6,'#43203c');rect(463,295,474*p.stop/1.12,6,C)
  }else electric(p.x,p.y,X,Y,mint,12);
  at(X,Y,v*11,()=>{
   glow(0,0,81,C+'b0');electric(-36,-18,33,16,C,9);
   poly('M30 8Q-19 57 -63 0Q-16 30 20 -11Z',white,C,5)
  })
 }

  storyFrame();hud();
  if(time<.23&&phase===0){g.globalAlpha=1-smooth(time/.23);rect(0,-23,W,H+46,'#040510');g.globalAlpha=1}
 })
}
function footer(){
 rect(0,768,W,94,ink);rect(0,768,W,2,'#334962');
 const ready=p.charge>=100,C=p.boost?gold:ready?mint:'#95b1d6';
 txt('ЯДРА',47,818,19,'#adc0df','left');
 for(let i=0;i<3;i++){
  let cl=order.includes(i)?'#404960':col[i];
  at(146+i*39,811,0,()=>poly('M0 -16L12 0 0 16 -12 0Z',cl+'41',cl,3))
 }
 txt(p.boost?'ФОРСАЖ   '+p.boost.toFixed(1)+' с':(mobile?'':'['+progressKey('KeyE')+']   ')+'РАЗРЯД    '+floor(p.charge)+'%',700,806,21,C);
 rect(494,822,412,7,'#2a3b59');rect(494,822,412*(p.boost?p.boost/3.1:p.charge/100),7,C);
 txt(p.boost?'Урон усилен':ready?'Сбрось снаряды рядом':'Заряжается от урона и уклонений',1352,819,18,C,'right',380)
}
// Match the workshop's side walls on wide displays. Cache the strips at game DPR.
let flank=null,flankKey='';
function margins(){
 const w=screenView.x,h=600*DPR;
 if(!w)return;
 const key=w+'x'+h;
 if(key!==flankKey){
  flankKey=key;flank=document.createElement('canvas');flank.width=w;flank.height=h;
  const q=flank.getContext('2d');q.scale(DPR,DPR);
  const r=(x,y,W,H,C)=>{q.fillStyle=C;q.fillRect(x,y,W,H)};
  const width=w/DPR,F=q.createLinearGradient(0,20,0,550);
  ['#0c1229','#241e3e','#221837','#101b33','#0b1125'].forEach((C,i)=>F.addColorStop(i/4,C));
  r(0,0,width,600,F);
  for(let x=width-124;x>-124;x-=125){
   r(x,65,116,480,'#080e1d');r(x+3,67,110,464,'#1b243e');r(x+5,70,106,460,'#101830');
   for(let y of [78,309]){
    r(x+9,y,97,212,'#212b47');r(x+14,y+4,87,204,'#0a1123');
    for(let j=0;j<8;j++){r(x+20,y+19+22*j,76,15,'#192541');r(x+20,y+18+22*j,76,2,'#43567b')}
    r(x+50,y+8,17,193,'#0b1325');r(x+54,y+13,9,182,'#1c2e4b');r(x+57,y+49,3,110,'#5895a9')
   }
   r(x,281,119,22,'#0a0f20');r(x,286,119,3,'#574f75');r(x+14,293,32,3,'#d1986f')
  }
  r(0,0,width,64,'#090e1f');r(0,539,width,61,'#090e1f');r(0,538,width,1,'#364769')
 }
 const a=mainPen;a.save();a.setTransform(1,0,0,1,0,screenView.y);a.globalAlpha=paused?.32:1;
 a.drawImage(flank,0,0);a.translate(cv.width,0);a.scale(-1,1);a.drawImage(flank,0,0);a.restore()
}
function pauseInfo(txt,r){
 txt('ПЕРЕГРУЗКА',430,164,20,white);txt('ФАЗА 0'+(phase+1),870,164,15,mint,'right');
 for(let b of bots){
  const y=215+57*b.i,C=b.hp?col[b.i]:'#8296ae';
  txt(codes[b.i],430,y,16,C);txt(names[b.i],540,y,13,'#b5c7e3');
  txt(b.hp?b.hp+' / '+b.maxHp:'Уничтожен',870,y,15,C,'right');
  r(430,y+15,440,5,'#263551');r(430,y+15,440*b.hp/b.maxHp,5,C)
 }
 txt('Разряд   /   '+floor(p.charge)+'%',430,392,18,mint);
 txt('Уклоняйся впритирку и наноси урон для зарядки.',430,421,14,'#ccdbf7','left',440);
 txt((mobile?'Нажми «Разряд»':'Нажми '+progressKey('KeyE'))+', чтобы убрать снаряды рядом и усилить урон.',430,445,14,'#ccdbf7','left',440);
 r(429,470,445,1,'#354361');
 if(usesMechUlt())txt('Ульта   /   +'+MECH_ULT.heal+' ХП при входе   •   Заряд от ударов до +'+MECH_ULT.hitRate+' в секунду',430,490,14,'#e2c2ff','left',440);
 txt('Это испытание не влияет на статистику забегов.',430,usesMechUlt()?515:500,14,'#9aacca','left',440)
}

// The mech choreography has its own clock and 1400x840 coordinates. The native
// player, projectiles, input, invincibility and damage stay in world space.
const scale=960/1400,top=12;
const X=x=>x*scale,Y=y=>top+y*scale;
let actors;
function bounds(o){
  o.x=clamp(o.x,X(L)+o.r,X(R)-o.r);
  o.y=clamp(o.y,Y(U)+o.r+11,Y(D)-o.r)
}
function syncActors(){
  enemies.length=0;
  for(const b of bots){
    const e=actors[b.i];
    e.x=X(b.x);e.y=Y(b.y-(b.lift||0));
    e.alive=!!(b.active&&b.hp);e.hidden=!e.alive;
    e.hp=b.hp;e.maxHp=b.maxHp;e.kx=e.ky=0;
    if(e.alive)enemies.push(e)
  }
}
function start(id){
  reset();
  actors=bots.map(b=>({type:'mech',mechId:b.i,r:[45,32,29][b.i],t:0,dotT:0,dotAcc:0,flash:0,slowT:0,stunT:0,kx:0,ky:0}));
  select(id);beginOpening();P.x=X(p.x);P.y=Y(p.y)+14;
  P.view='back';P.aim=-PI/2;
  syncActors()
}
function receive(e,amount,opt){
  const b=bots[e.mechId];
  if(!canFight()||!b?.hp||!b.active||!(amount>0)||!Number.isFinite(amount))return;
  const n=min(b.hp,max(1,round(amount*(p.boost?1.48:1))));
  gainHitTension(n,opt);e.flash=.09;lock=b.i;
  if(!p.boost)p.charge=min(100,p.charge+n*.08);
  if(!opt?.dot)sfx('hit');
  text(e.x+rand(-9,9),e.y-e.r-12,n,opt?.dot?'#cba6ff':p.boost?gold:'#ff8f58',opt?.dot?13:18);
  damage(b,n);e.hp=b.hp;
  if(!b.hp){e.alive=false;e.hidden=true}
}
function canFight(){
  return state==='run'&&!p.scene&&!p.stop&&!p.reflect&&!delay&&!P.dead
}
function hurt(n){
  if(state!=='run'||p.scene||p.stop||p.inv>0||P.inv>0||P.dead||p.dash>0)return;
  const before=P.hp;
  hurtPlayer(n);
  if(P.hp<before){shake=7;flash=.26;burst(p.x,p.y,red)}
  if(P.dead){state='lost';scoreStop();release()}
}
function update(dt){
  ac=AC;mobile=touch.on;
  if(p.scene?.kind==='launch'){tickOpening(dt);return}
  if(p.scene){
    updFx(dt);
    if(pressed.has('Enter')||mouse.clicked&&(mobile||mouse.x>X(1095)&&mouse.y>Y(676)))tickCue(0,true);
    else step(dt);
    syncActors();
    if(!p.scene){release();P.inv=max(P.inv,.46)}
  }else if(p.stop||p.reflect){
    if(p.stop&&(mouse.clicked||pressed.has('Space')||pressed.has('KeyF')||pressed.has('Enter')))counter();
    step(dt);syncActors()
  }else{
    if(pressed.has('KeyE'))discharge();
    const x=P.x,y=P.y;
    updPlayer(dt);bounds(P);
    P.dashCd=min(P.dashCd,1.1);
    if(!p.scene){
      p.vx=(P.x-x)/(dt*scale);p.vy=(P.y-y)/(dt*scale);
      p.x=P.x/scale;p.y=(P.y-14-top)/scale;
      p.dash=P.dashing||P.warden?.dash||(['rush','dash'].includes(P.gold?.attack?.kind)&&P.gold.attack.age<.21)?1:0;
      step(dt)
    }
    syncActors();
    if(!p.scene&&!p.stop&&!P.dead)updWorld(dt);
    if(P.dead&&state==='run'){state='lost';scoreStop()}
  }
  if(p.scene){
    P.x=X(p.x);P.y=Y(p.y)+14;P.moving=false;
    P.dashing=false;P.dashT=0;
  }
  if(state==='lost'||state==='win')finishMechFight()
}
function release(){
  padClear();clearInput()
}
function menu(dt){
  t+=dt;mobile=touch.on;ac=AC;
  const mx=mouse.x/scale,my=(mouse.y-top)/scale;
  if(pressed.has('Escape')){leaveMechTrial();return}
  if(mouse.clicked&&mx<276&&my<125){leaveMechTrial();return}
  if(state==='ready'){
    for(let i=0;i<3;i++){
      if(pressed.has('Digit'+(i+1))||mouse.clicked&&abs(mx-bx(i))<208&&my>=192&&my<=678){
        startMechFight(i);return
      }
    }
  }else{
    const button=mouse.clicked&&my>444&&my<547;
    if(pressed.has('KeyR')||pressed.has('Enter')||button&&mx>=401&&mx<693)leaveMechTrial(true);
    else if(pressed.has('KeyE')||button&&mx>=703&&mx<=1000)leaveMechTrial()
  }
}
function syncSound(){
  if(paused||muted)scoreStop()
}

// Commissioning sequence, followed by the same boss announcement as the campaign.
// Scene time, poses and the selected bay never advance any combat state.
const reelLength=7.05;
function phaseSound(){
 snd(75,34,.82,.1,'sawtooth');snd(196,784,.49,.038,'triangle')
}
function beginOpening(){
 p.scene={kind:'launch',age:0,length:reelLength};
 release()
}
function skipClicked(){
 return mouse.clicked&&(mobile||mouse.x>=X(1106)&&mouse.x<=X(1390)&&mouse.y>=Y(750)&&mouse.y<=Y(845))
}
function tickOpening(dt){
 const s=p.scene,u=s.age;
 if(u>.12&&(pressed.has('Enter')||skipClicked())||u+dt>=reelLength){
  scoreStop();release();p.scene={kind:'card'};
  bossCards.start(22,()=>{
   p.scene=null;release();phaseSound();
   P.inv=max(P.inv,.46)
  });
  return
 }
 s.age+=dt;
 openingAudio(u,s.age)
}
function skipPrompt(){
 if(mobile)return;
 paint(()=>{
  const over=mouse.x>X(1106)&&mouse.y>Y(750);
  box(1127,772,238,49,7,'#070c1de6',over?white:'#455576',1.8);
  txt('ENTER   /   ПРОПУСТИТЬ',1246,803,16,over?mint:'#dbe7ff')
 })
}
// Events are scheduled from the film clock, on the disposable encounter bus.
// A pause or skip can never leave an engine sound running over the next scene.
function openingAudio(u,v){
 const band=scoreBus();if(!band)return;
 const {tone,kick,hiss,pitch}=band,now=ac.currentTime+.004;
 const on=a=>u<=a&&a<v;
 if(on(0)||on(1.42)||on(3.06)||on(5.03)){
  tone(now,36.71,1.9,.106,'triangle',36.71,.2,.34,true);
  tone(now,55,1.69,.042,'sawtooth',54.7,.32,.18,true,280)
 }
 for(let j=0;j<3;j++)if(on(.32+.41*j)){
  kick(now,.67);hiss(now,.21,.074,1440);
  tone(now,132,.35,.086,'triangle',44);
  tone(now+.045,pitch([57,62,65][j]),.37,.039,'sine',pitch([57,62,65][j]),.012,.06,true)
 }
 if(on(1.69)){
  tone(now,45,.9,.088,'sawtooth',265,.15,.49,true,520);
  hiss(now,.93,.065,670)
 }
 if(on(2.48)||on(4.93)){
  kick(now,1.18);hiss(now,.77,.129,690);
  tone(now,148,.68,.112,'triangle',34,.008,.29,true)
 }
 if(on(3.32)){
  for(let j=0;j<3;j++)tone(now+.09*j,93+120*j,.16,.05,'square',180+140*j,.012,.03,false,1600)
 }
 if(on(3.77)){
  const hz=[587,293.66,440][first];
  kick(now,.94);
  for(let j of [1,1.505,2])tone(now,hz*j*.34,.71,.035,first===2?'square':'triangle',hz*j,.101,.06,true,2000)
 }
 if(on(4.5))tone(now,115,.49,.092,'sawtooth',56,.16,.36,true,750);
 if(on(5.79)){
  kick(now,1.27);hiss(now,.93,.165,first===1?505:1250);
  for(let j=0;j<4;j++)tone(now+.042*j,[73.42,110,146.83,220][j],1.06,.073,'sawtooth',first===2?47:73.42*(1+j),.043,.06,true,1190);
  tone(now,first===0?293:980,.85,.064,'triangle',first===0?1174:115,.029,.045,true)
 }
}
// A short D-minor brass/metal hit for the native title, with its peak at .42s.
function fanfare(context){
 const rate=24000,buffer=context.createBuffer(1,rate*3.7,rate),out=buffer.getChannelData(0);
 function note(at,a,b,d,vol,attack=.005,grit=0){
  let z=0,r=(b/a)**(1/(d*rate)),seed=7147;
  for(let j=0,i=round(at*rate);j<rate*d&&i<out.length;j++,i++){
   let q=j/rate;
   seed=Math.imul(seed,48271)|0;
   let body=sin(z)+.31*sin(2.01*z)+.14*sin(3*z)+grit*seed/2147483648;
   out[i]+=body*vol*min(1,q/attack)*Math.exp(-4.4*max(q-attack,0)/d)*clamp((d-q)/.03);
   z+=tau*a/rate;a*=r
  }
 }
 note(0,47,589,.43,.13,.32,1.4);
 note(.42,152,29,.66,.32,.003,.52);
 for(const x of [73.416,110,146.83,174.61,220]){
  note(.42,x*.92,x,2.48,.072,.028);
  note(.48,x*2,x*2.007,1.47,.034,.07)
 }
 for(const [j,x] of [293.66,440,587.33].entries()){
  note(.42+j*.176,x,x,1.83,.111,.008);
  note(.43+j*.176,x*3.01,x*3,1.17,.024,.003,.41);
  note(.79+j*.176,x,x,1.74,.037,.011)
 }
 note(1.13,73.416,73.416,2.29,.152,.04);
 note(2.68,154,31,.71,.114,.15,.48);
 return buffer
}

function veil(color,v){
 if(v<=0)return;
 g.save();g.globalAlpha*=clamp(v);rect(-2,-24,W+4,H+48,color);g.restore()
}
function both(fn){
 for(let j of [-1,1]){g.save();g.scale(j,1);fn(j);g.restore()}
}
function vertical(y,h,colors){
 const z=g.createLinearGradient(0,y,0,y+h);
 colors.forEach((c,j)=>z.addColorStop(j/(colors.length-1),c));return z
}
function flare(x,y,C,r,power,star=true){
 if(power<=0)return;
 g.save();g.globalAlpha*=clamp(power);
 glow(x,y,r,C+'b8',r*.39);glow(x,y,r*2,C+'de',12);
 electric(x-r*.84,y,x+r*.84,y,C,3.7);
 if(star)spark(x,y,8+28*power,white);
 g.restore()
}
// Coordinates below describe the physical axes of the in-game rigs.
function rig(i,x,y,size,pose=0,fold=0,u=0,mirror=false,kick=0,lean=0,elbow=0){
 at(x,y,lean,()=>{
  g.scale(mirror?-size:size,size);
  g.translate(-[0,25,117][i],0);
  machine(g,i,kick,u,0,0,{pose,fold,elbow,run:0})
 })
}
function embers(u,C,x,y,w,h,n=64){
 for(let j=0;j<n;j++){
  const z=(j*.41384+u*(.126+.041*(j%6)))%1;
  let xx=x+w*((j*.6237)%1-.5)+sin(j+z*4)*28,yy=y-z*h;
  g.save();g.globalAlpha*=sin(PI*z)*.76;
  path(xx,yy,xx-1,yy+2+j%5,j%4?C:white,j%3===0?2.5:1.3);
  g.restore()
 }
}
function shrapnel(u,C,x,y,dir=1,n=60){
 if(u<0||u>1.25)return;
 g.save();g.globalAlpha=clamp(1.3-u*1.1);
 for(let j=1;j<n;j++){
  const a=j*2.4,v=115+8*(j%43),dx=cos(a)*v,dy=(sin(a)-.71)*v;
  const z=u*(1+j%5*.11),X=x+dx*z*dir,Y=y+dy*z+340*z*z;
  path(X,Y,X+dx*.044*dir,Y+(dy+680*z)*.044,j%3?C:'#ffefba',1+j%3)
 }
 g.restore()
}

// Three lift cradles. Metal restraints pull free before the camera enters the
// selected capsule. Each glass panel and its reflections slide as a unit.
function cradle(i,u){
 const C=col[i],live=first===i;
 const power=smooth((u-.32-i*.41)/.19);
 const open=live?smooth((u-2.42)/.44):0;
 const keyed=live?smooth((u-1.65)/.63):0;
 const glowC=power?C:'#415470';
 const D='#060a19',rim='#586383';
 box(-208,-332,416,666,43,'#0e162b',D,12);
 box(-190,-313,380,626,34,vertical(-313,626,['#26304e','#10162f','#202643']),rim,4);
 box(-175,-301,350,590,36,'#030815','#070c1e',6);
 g.save();g.beginPath();g.rect(-174,-296,348,581);g.clip();
 const lift=(1-power)*31;
 for(let j=-1;j<=1;j++){
  rect(j*116-14,-295,28,590,'#152036');rect(j*116-8,-294,16,580,'#0e1427');
  for(let k=-8;k<=8;k++)rect(j*116-7,34*k,14,8,'#222d45')
 }
 glow(0,-20,240,C+(power?'4c':'12'),357);
 for(let j=0;j<3;j++)orb(0,-12,113+13*j,null,C+'47',2);
 both(()=>{
  poly('M50 -318Q102 -244 67 -173T75 -52',null,D,22);
  poly('M52 -318Q104 -244 69 -173T77 -52',null,'#33455e',4);
  poly('M139 -228Q172 -164 98 -68T138 61',null,D,12);
  poly('M139 -228Q172 -164 98 -68T138 61',null,'#263856',4)
 });
 const k=[.56,.705,.669][i];
 rig(i,[0,13,54][i],lift+12,k,0,.24*(1-open),u*.32);
 g.save();g.globalAlpha=.94-.34*power-.52*keyed;rect(-180,-304,360,600,'#020619');g.restore();
 if(power){
  glow(0,-213,170,C+'39',240);
  glow(0,226,220,C+'72',92);
  const scan=-260+520*clamp((u-.35-i*.41)/1.14);
  if(scan<260){
   glow(0,scan,185,C+'6d',17);path(-174,scan,174,scan,C+'9e',1.5)
  }
 }
 both(()=>{
  g.save();g.translate(175*open,0);
  poly('M0 -283H175V286H0Z','#628acc0c','#b8deff22',2);
  poly('M0 -95L114 -290H160L0 -18ZM0 19L175 -253V-226L0 40Z','#adceff0e');
  rect(160,-278,7,544,'#abc9ff19');rect(0,-248,2,490,'#cce6ff27');
  rect(144,-194,5,248,glowC+'55');
  g.restore()
 });
 g.restore();
 both(()=>{
  box(173,-244,28,462,7,'#080e20',rim,2);
  rect(183,-230,6,431,'#202e47');
  if(power){
   rect(183,-231,6,431*power,C);
   glow(186,-19,21,C+'77',308)
  }
  for(let m of [-1,1])at(178+open*110,137*m,0,()=>{
   g.scale(1,m);
   poly('M-62 -12L-42 -35H33V27H-35L-62 9Z','#344562',D,5);
   poly('M-59 -10L-40 -31H28L14 -21H-33Z','#91a3b9');
   poly('M-49 -6H-26L-13 10H27V19H-31Z','#101a32');
   orb(4,-7,11,D,'#8194b7',2);orb(4,-7,5,glowC);
   for(let a=0;a<3;a++)poly('M'+(-40+a*9)+' 0l5 0 7 9h-5Z','#efb551')
  });
  box(111,-274,73,19,5,D,rim,2);
  rect(120,-269,52,7,glowC)
 });
 box(-93,-304,186,38,8,D,'#485872',2);
 for(let j=-3;j<=3;j++)rect(j*22-8,-291,16,9,power?C:'#34374b');
 box(-154,224,308,82,18,'#1b263f',D,6);
 box(-143,231,286,61,13,'#050b1a','#394960',2);
 txt(codes[i],0,274,33,power?C:'#525f78');
 for(let side of [-1,1]){
  rect(side*118-4,244,8,34,glowC);if(power)glow(side*118,259,30,C+'6a',54)
 }
 if(keyed){
  g.save();g.globalAlpha=keyed;
  flare(0,-267,C,163,.73);flare(0,215,C,169,.82);
  g.restore()
 }
 if(open){
  both(()=>{glow(154,138,61,C+'81',170);shrapnel(u-2.51,C,119,136,1,22)})
 }
}
function hangar(u){
 const C=col[first],pick=(first-1)*436;
 const push=smooth((u-1.69)/1.41),rush=clamp((u-2.56)/.55)**2;
 const zoom=.886+u*.043+push*.4+rush*2.48;
 at(700,406+10*sin(u*1.6),-.016+.016*push,()=>{
  g.scale(zoom,zoom);g.translate(-pick*push,99*rush);
  rect(-1320,-640,2640,1370,vertical(-360,840,['#03081b','#202d49','#060a1c']));
  for(let z=-9;z<=9;z++){
   let x=z*103;
   rect(x,-530,15,915,'#050a19');rect(x+2,-530,3,929,'#314269');
   path(x,325,x*1.66,540,'#435a7a',3)
  }
  for(let i=-4;i<=4;i++){
   const x=i*216;
   poly('M'+(x-92)+' -517q2 175 96 181t78 -178',null,'#030713',19);
   rect(x-43,-464,86,135,'#181e37');rect(x-32,-397,64,5,'#ea925a')
  }
  const startX=(first-1)*436;
  for(let i=0;i<3;i++)at((i-1)*436,0,0,()=>cradle(i,u));
  for(let j of [-1,1]){
   rect(-1090,j*351-10,2180,26,'#030615');
   rect(-1090,j*351-14,2180,4,'#384767');
   for(let i=-20;i<20;i++)rect(i*53,j*351+1,26,3,'#a4744e')
  }
  for(let i=0;i<3;i++){
   const x=(i-1)*436;
   glow(x,345,202,col[i]+'42',74);
   for(let j of [-1,1])at(x+j*113,387,.22*j,()=>rect(-4,0,8,111,col[i]+'37'))
  }
  if(u>1.72)glow(startX,33,300,C+'22',481)
 });
 for(let j of [-1,1])at(700,419,0,()=>{
  g.scale(j,1);
  g.translate(240*push,0);
  poly('M555 -460H830V481H633L682 71V-199Z','#050814','#222e4b',7);
  for(let z=0;z<4;z++)rect(677,79+z*52,9,27,'#4e678a')
 });
 embers(u,'#b1ddff',700,801,W,758,71);
 veil('#010318',1-smooth(u/.47));
 veil(C,smooth((u-2.86)/.24)*.3)
}
function closeUp(u){
 const C=col[first],focus=smooth((u-.16)/1.64);
 const wake=smooth((u-.65)/.147),size=[4.56,5.29,4.67][first]+.76*focus;
 const kick=first===2?.78*(1-focus):0;
 const y=414+[149,160,163][first]*size;
 const x=first===2?744+12*focus:700;
 rect(0,0,W,H,'#040819');
 glow(x,467,840,C+'9a',734);
 rig(first,x,y,size,.09,.15,u*.55,false,kick);
 veil('#020718',.8-.71*wake);
 const X=first===2?x-27*size:x,Y=first===1?388:first===0?411:359;
 const h=.09+clamp((u-.71)*6);
 if(first===2&&wake){
  for(let j=0;j<7;j++){
   const l=60+(j*189+floor(u*18)*63)%719;
   rect((j*276+floor(18*u)*33)%1180,l,89+32*j,3+j%9,j%2?'#ff174749':'#47fffd4a')
  }
 }
 if(first===1){
  flare(X,Y-9,C,318,h*.76,false)
 }else flare(X,Y,C,258,h*.8);
 const gap=23+smooth((u-.12)/.69)*472;
 for(let d of [-1,1])at(700,416,0,()=>{
  g.scale(1,d);
  rect(-710,gap,1420,460,'#070c1c');
  rect(-710,gap+3,1420,5,'#4c5f7c');
  for(let i=-7;i<=7;i++){
   const x=i*113;
   rect(x-5,gap+21,103,60,'#121e34');rect(x+8,gap+26,73,4,'#3c4960');
   if(!(i%2))rect(x+21,gap+50,45,6,C)
  }
 });
 veil('#ebfaff',.28*clamp(1-abs(u-.74)/.15));
 embers(u,C,700,802,W,730,32)
}

// Payoff shots use the arena's actual floor, sky and broken lip. Each arm
// rotates at its own grip, and the emitter spars unfold at their hinges.
function breakOut(u){
 const i=first,C=col[i],wind=smooth(u/.74),burst=smooth((u-.72)/.215);
 const settle=smooth((u-1.01)/.72),impact=clamp(1-abs(u-.89)*2.8);
 const size=1.39-.39*wind+.128*burst+.046*settle;
 const kick=impact*impact*10;
 at(700+sin(131*u)*kick,410+cos(139*u)*kick,0,()=>{
  g.scale(size,size);g.translate(-700,-410);
  g.drawImage(sky,0,73,W,320,-33,-66,1466,665);
  glow(700,405,646,C+'78',550);
  at(700,354,u*.135,()=>{
   for(let j=0;j<3;j++)orb(0,0,251+j*17,null,C+'62',2);
   for(let j=0;j<52;j++)at(0,0,j*tau/52,()=>path(0,261,0,j%4?278:292,C+'ba',j%4?2:4))
  });
  if(!i){
   const y=608-94*wind-44*burst+12*settle;
   rig(0,700,y,1.30,0,.49*(1-burst)-.039*impact,u,false,impact);
   flare(700,y-199,C,330,burst*(1-.69*settle));
   flare(700,y-25,'#64fff6',235,impact);
   if(burst)for(let j of [-1,1]){
    shrapnel(u-.8,C,700+237*j,y-125,j,33);
    glow(700+292*j,y-113,154,C+'74',168)
   }
  }
  g.save();g.translate(0,174);
  g.clip(new Path2D(lip+'L1400 820H0Z'));
  g.drawImage(bg,0,0,W,H);
  glow(700,405,620,C+'72',324);
  poly(lip,null,'#050813',14);poly(lip,null,'#9dcef6',5);
  g.restore();
  if(i){
   const x=i===1?751:844,y=440-49*wind+53*burst-25*settle;
   const z=1.08;
   const a=i===1?-.4+.76*wind-3.21*burst+2.81*settle:.52*wind-1.35*burst+.81*settle;
   const arm=i===2?1.12*wind-1.45*burst+.41*settle:0;
   orb(x,727,217,'#030518c4',null,1,32);
   glow(x,708,293,C+'50',69);
   if(i===2&&impact>0){
    // Red and cyan images lag behind the cut for just a few frames.
    for(let j of [-1,1]){
     g.save();g.globalAlpha=.21*impact;g.translate(56*j*impact,7*j);
     rig(i,x,y,z,a-.35*j,0,u,false,wind-burst,0,arm);
     g.restore()
    }
   }
   rig(i,x,y,z,a,0,u,false,wind-burst,.038*wind-.075*burst+.04*settle,arm);
   if(i===1){
    flare(x,y-173,C,144,.44+.48*impact);
    const wave=smooth((u-.86)/.8);
    if(wave>0){
     g.save();g.globalAlpha=1-wave;
     for(let j=0;j<3;j++)orb(x-304,693,1120*wave+j*11,null,C,j?3:9,129*wave+j*3);
     g.restore()
    }
    shrapnel(u-.86,'#ccff55',x-286,695,1,88);
    shrapnel(u-.86,'#ffb845',x-354,691,1,53)
   }else{
    flare(x-34,y-173,C,168,.7+impact);
    if(burst>0){
     g.save();g.globalAlpha=1-smooth((u-.93)/.66);
     g.translate(0,74*(1-burst));
     poly('M-74 657Q347 341 1322 141Q469 339 -74 736Z','#ff214a8d');
     poly('M-74 698Q498 316 1430 114',null,'#fb174f',16);
     poly('M-74 698Q498 316 1430 114',null,'#fffafa',4);
     g.restore()
    }
    shrapnel(u-.87,C,321,458,-1)
   }
  }
  embers(u*1.7,C,700,798,W,693,93)
 });
 veil('#070a16',.6*(1-smooth(u/.18)));
 veil(C,.22*impact);
 veil('#040617',.36*smooth((u-1.59)/.52))
}
function drawOpening(){
 paint(()=>{
  const card=p.scene.kind==='card',u=card?reelLength:p.scene.age;
  rect(0,-24,W,H+48,'#040511');
  g.save();g.beginPath();g.rect(0,66,W,704);g.clip();
  if(u<3.04)hangar(u);
  else if(u<4.94)closeUp(u-3.04);
  else breakOut(u-4.94);
  if(card){
   veil('#020415',smooth(bossCards.age/.34)*.83+.17*smooth((bossCards.age-2.91)/.38))
  }
  g.restore()
 })
}
// The controller supplies the slide, speed lines, pixel type and rank ribbon.
// VZS in the rear, two foreground machines framing it, weapons facing out.
function cardArt(id,u){
 const before=g;g=ctx;g.save();
 try{
  g.lineJoin='round';g.lineCap='round';
  const open=smooth(u/.47),hero=smooth((u-.03)/.52),v=sin(u*3.2);
  const sy=315+18*(1-open)+v*5;
  glow(660,216,472,'#b770ff79',296);
  rig(0,660,sy,.97+.018*u,.04,.28*(1-open),u,false,1-open);
  flare(660,sy-152,col[0],142,(first===0?.91:.42)+.16*v);
  for(let i of [1,2]){
   const side=i===1?-1:1;
   const x=(i===1?337:892)+side*(1-hero)*162,y=411+58*(1-hero)+side*4*v;
   const z=(i===1?1.087:.986)+(first===i?.055:0)+.009*u;
   glow(x,y-138,246,col[i]+'71',215);
   const a=(i===1?.12:.56)+.22*(1-hero)+.04*sin(u*3+i);
   rig(i,x,y,z,a,0,u,i===2,1-hero,-side*.035,i===2?1.36*hero:0);
   flare(x+(i===2?33:0),y-z*(i===1?161:166),col[i],132,first===i?.93:.46,i!==1)
  }
  embers(u,col[first],680,560,1280,522,54)
 }finally{g.restore();g=before}
}

return {drawOpening,skipPrompt,skipClicked,cardArt,fanfare,
 get opening(){return p?.scene?.kind==='launch'||p?.scene?.kind==='card'},
 get accent(){return col[first]||mint},
 reset,start,receive,bounds,update,menu,syncSound,stop:scoreStop,world,overlay,panel,canFight,
 get scene(){return p?.scene},
 get cinematic(){return !!(p?.scene||p?.stop||p?.reflect)},
 get charged(){return p?.charge>=100},
 get phaseName(){return phases[phase]},
 pauseInfo,margins,get remaining(){return 3-order.length},
 get index(){return phase+1}
}
})();
