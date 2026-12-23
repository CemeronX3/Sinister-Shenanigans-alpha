const archHard=(()=>{
const active=()=>run?.zone===2&&run.hard&&!run.trainingCircuit;
function soundtrack(name){
 const src='arch-'+name+'.mp3';
 musStop(.15);
 if(!musicOn||musicSrc!==src)musicPlay(src);
}
function sync(p,c){p.x=(P.x-A.x)*c.width/A.w;p.y=(P.y-A.y)*(c.height-2*(c.omegaPad||0))/A.h}
function place(e,c,x,y){e.x=A.x+x*A.w/c.width;e.y=A.y+y*A.h/(c.height-2*(c.omegaPad||0))}
function scaleHP(e,h,r){e.r=r;e.hp=e.maxHp=Math.round(h);return e}
function makeOmega(portraitOnly=false){
let sim=1000,alive=[true,true],lastStation=null,wait=0;
function randomAttack(list,previous){const pool=list.filter(v=>v!==previous);return pool[Math.floor(Math.random()*pool.length)]}
const document=globalThis.document.createElement('div'),addEventListener=()=>{},window={addEventListener};
 document.createElement=t=>globalThis.document.createElement(t);
 document.innerHTML="<main>\n<h1>Омега Майк</h1>\n<nav aria-label=\"Режим просмотра\">\n<button id=\"mike-mode\" aria-pressed=\"true\">Омега Майк</button>\n<button id=\"omega\" aria-pressed=\"true\">Омега</button>\n<button id=\"original\" aria-pressed=\"false\">Оригинал</button>\n<button id=\"boost\">Ускорение</button>\n<button id=\"fire\">Показать залп</button>\n<button id=\"arena-mode\" aria-pressed=\"false\">Боевой этюд</button>\n<button id=\"station-mode\" aria-pressed=\"false\">Лазерная станция</button>\n</nav>\n<section id=\"mike\"><canvas id=\"machine\" width=\"1440\" height=\"940\" aria-label=\"Омега Майк, вид спереди\"></canvas><nav id=\"weapons\" style=\"margin:12px;justify-content:center\" aria-label=\"Проверка модулей\"></nav><p id=\"mh\">Выбери оружие для тренировки. Движение — WASD, стрелки или пальцем по арене.</p></section>\n<div id=\"eyes\">\n<section><h2>Огненный глаз</h2><canvas id=\"flame\" width=\"740\" height=\"420\" aria-label=\"Зелёный глаз с четырьмя огнемётами\"></canvas></section>\n<section><h2>Лазерный глаз</h2><canvas id=\"laser\" width=\"740\" height=\"420\" aria-label=\"Красный глаз с четырьмя лазерными пушками\"></canvas></section>\n</div>\n<section id=\"combat\" hidden>\n<nav id=\"patterns\" aria-label=\"Атаки глаз\"></nav>\n<p id=\"combat-hint\"></p>\n<canvas id=\"combat-canvas\" width=\"960\" height=\"540\" aria-label=\"Боевая арена глаз Омега Майка\" tabindex=\"0\"></canvas>\n<p id=\"combat-status\" role=\"status\"></p>\n<p>WASD или стрелки — движение, R — повтор. На сенсорном экране веди пальцем по арене.</p>\n</section>\n<section id=\"station\" hidden>\n<h2>Лазерная станция Омега Майка</h2>\n<nav aria-label=\"Испытание лазерной станции\">\n<button id=\"station-fan\">Рикошет</button>\n<button id=\"station-spin\">Лазерный вихрь</button>\n<button id=\"station-ring\">Кольцо батарей</button>\n<button id=\"station-training\" aria-pressed=\"false\">Тренировка</button>\n</nav>\n<p id=\"guide\">Выбери атаку для просмотра или включи тренировку, чтобы уклоняться.</p>\n<canvas id=\"station-canvas\" width=\"960\" height=\"540\" aria-label=\"Осмотр лазерной станции Омега Майка\"></canvas>\n<p id=\"station-status\" role=\"status\">Наведи курсор на арену, чтобы повернуть излучатель.</p>\n</section>\n</main>\n";
'use strict';
// Geometry used by the current game (architectArtwork.eyeFire / eyeLaser).
const gameArt={
 flame:[
  ["M-100 -85 H55 V-77 H-100Z","#24303d","#131923",3.0,0,0,-4.0],
  ["M-94 -81 H49","none","#a0d644",2.0,0,0,-4.0],
  ["M-100 77 H55 V85 H-100Z","#24303d","#131923",3.0,0,0,4.0],
  ["M-94 81 H49","none","#a0d644",2.0,0,0,4.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-26.0,-48.0,-9.0],
  ["M4 0 H94","none","#a0d644",2.0,-26.0,-48.0,-9.0],
  ["M91 -11 H115 L120 -7 V7 L115 11 H91Z","#3e4b5a","#131923",3.0,-26.0,-48.0,-9.0],
  ["M94.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,-48.0,-9.0],
  ["M101.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,-48.0,-9.0],
  ["M108.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,-48.0,-9.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-20.0,-26.0,-5.0],
  ["M4 0 H94","none","#a0d644",2.0,-20.0,-26.0,-5.0],
  ["M91 -11 H115 L120 -7 V7 L115 11 H91Z","#3e4b5a","#131923",3.0,-20.0,-26.0,-5.0],
  ["M94.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,-26.0,-5.0],
  ["M101.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,-26.0,-5.0],
  ["M108.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,-26.0,-5.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-20.0,26.0,5.0],
  ["M4 0 H94","none","#a0d644",2.0,-20.0,26.0,5.0],
  ["M91 -11 H115 L120 -7 V7 L115 11 H91Z","#3e4b5a","#131923",3.0,-20.0,26.0,5.0],
  ["M94.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,26.0,5.0],
  ["M101.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,26.0,5.0],
  ["M108.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-20.0,26.0,5.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-26.0,48.0,9.0],
  ["M4 0 H94","none","#a0d644",2.0,-26.0,48.0,9.0],
  ["M91 -11 H115 L120 -7 V7 L115 11 H91Z","#3e4b5a","#131923",3.0,-26.0,48.0,9.0],
  ["M94.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,48.0,9.0],
  ["M101.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,48.0,9.0],
  ["M108.0 -8.0h3.0v16.0h-3.0Z","#a0d644","none",2.0,-26.0,48.0,9.0],
  ["M-112 -43 L-46 -29 -13 -20 V20 L-46 29 -112 43 -95 0Z","#1b2029","#131923",3.0,0,0,0],
  ["M-34 -43 L-16 -52 60 -43 67 -32 60 44 -16 46 -34 34 -43 0Z","#24303d","#131923",3.0,0,0,0],
  ["M-20 -44 L-34 -26 -39 0 -32 29 -20 39","none","#a0d644",2.0,0,0,0],
  ["M-17 -43 L61 -38 54 39 -16 35 -26 0Z","#c9d2da","#131923",3.0,0,0,0],
  ["M24 -18 L59 -16 56 19 21 16Z","#a0d644","#131923",3.0,0,0,0],
  ["M29 -12 L53 -11 51 13 27 10Z","#131923","none",3.0,0,0,0]
 ],
 laser:[
  ["M-100 -85 H55 V-77 H-100Z","#24303d","#131923",3.0,0,0,-4.0],
  ["M-94 -81 H49","none","#f32e40",2.0,0,0,-4.0],
  ["M-100 77 H55 V85 H-100Z","#24303d","#131923",3.0,0,0,4.0],
  ["M-94 81 H49","none","#f32e40",2.0,0,0,4.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-26.0,-48.0,-9.0],
  ["M4 0 H94","none","#f32e40",2.0,-26.0,-48.0,-9.0],
  ["M89 -11 H103 L110 -7 H121 V7 H110 L103 11 H89Z","#65252e","#131923",3.0,-26.0,-48.0,-9.0],
  ["M96 -8 H103 L109 -4 H122 V4 H109 L103 8 H96Z","#f32e40","#131923",3.0,-26.0,-48.0,-9.0],
  ["M115 -7 H124 V7 H115Z","#24303d","#131923",3.0,-26.0,-48.0,-9.0],
  ["M123 -4 V4","none","#ffb0a3",2.0,-26.0,-48.0,-9.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-20.0,-26.0,-5.0],
  ["M4 0 H94","none","#f32e40",2.0,-20.0,-26.0,-5.0],
  ["M89 -11 H103 L110 -7 H121 V7 H110 L103 11 H89Z","#65252e","#131923",3.0,-20.0,-26.0,-5.0],
  ["M96 -8 H103 L109 -4 H122 V4 H109 L103 8 H96Z","#f32e40","#131923",3.0,-20.0,-26.0,-5.0],
  ["M115 -7 H124 V7 H115Z","#24303d","#131923",3.0,-20.0,-26.0,-5.0],
  ["M123 -4 V4","none","#ffb0a3",2.0,-20.0,-26.0,-5.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-20.0,26.0,5.0],
  ["M4 0 H94","none","#f32e40",2.0,-20.0,26.0,5.0],
  ["M89 -11 H103 L110 -7 H121 V7 H110 L103 11 H89Z","#65252e","#131923",3.0,-20.0,26.0,5.0],
  ["M96 -8 H103 L109 -4 H122 V4 H109 L103 8 H96Z","#f32e40","#131923",3.0,-20.0,26.0,5.0],
  ["M115 -7 H124 V7 H115Z","#24303d","#131923",3.0,-20.0,26.0,5.0],
  ["M123 -4 V4","none","#ffb0a3",2.0,-20.0,26.0,5.0],
  ["M0 -6 H94 V6 H0Z","#24303d","#131923",3.0,-26.0,48.0,9.0],
  ["M4 0 H94","none","#f32e40",2.0,-26.0,48.0,9.0],
  ["M89 -11 H103 L110 -7 H121 V7 H110 L103 11 H89Z","#65252e","#131923",3.0,-26.0,48.0,9.0],
  ["M96 -8 H103 L109 -4 H122 V4 H109 L103 8 H96Z","#f32e40","#131923",3.0,-26.0,48.0,9.0],
  ["M115 -7 H124 V7 H115Z","#24303d","#131923",3.0,-26.0,48.0,9.0],
  ["M123 -4 V4","none","#ffb0a3",2.0,-26.0,48.0,9.0],
  ["M-112 -43 L-46 -29 -13 -20 V20 L-46 29 -112 43 -95 0Z","#1b2029","#131923",3.0,0,0,0],
  ["M-34 -43 L-16 -52 60 -43 67 -32 60 44 -16 46 -34 34 -43 0Z","#24303d","#131923",3.0,0,0,0],
  ["M-20 -44 L-34 -26 -39 0 -32 29 -20 39","none","#f32e40",2.0,0,0,0],
  ["M-17 -43 L61 -38 54 39 -16 35 -26 0Z","#c9d2da","#131923",3.0,0,0,0],
  ["M24 -18 L59 -16 56 19 21 16Z","#f32e40","#131923",3.0,0,0,0],
  ["M29 -12 L53 -11 51 13 27 10Z","#131923","none",3.0,0,0,0]
 ]
};
const racks=[[-65,-77,-8],[-49,-52,-5],[-49,52,5],[-65,77,8]];
const skins=[
 {id:'flame',accent:'#a0d644',dark:'#526338',hot:'#f1ffb4',jet:'126,240,153',core:'#ecffe0',nozzles:[0]},
 {id:'laser',accent:'#f32e40',dark:'#692e3d',hot:'#ffc1b4',jet:'251,104,144',core:'#fff1ed',nozzles:[-13,13]}
];
for(const eye of skins){
 eye.canvas=document.querySelector('#'+eye.id);
 eye.g=eye.canvas.getContext('2d');
 eye.parts=gameArt[eye.id].map(([d,...style])=>[new Path2D(d),...style]);
}
let original=false,attackAt=-10000,boostAt=-10000;
const omegaButton=document.querySelector('#omega'),originalButton=document.querySelector('#original'),fireButton=document.querySelector('#fire');
const boostButton=document.querySelector('#boost');
function setOriginal(value){
 showStation(false);
 showArena(false);
 original=value;attackAt=-10000;boostAt=-10000;
 omegaButton.setAttribute('aria-pressed',String(!value));
 originalButton.setAttribute('aria-pressed',String(value));
 fireButton.disabled=value;
 boostButton.disabled=value;
}
omegaButton.onclick=()=>setOriginal(false);
originalButton.onclick=()=>setOriginal(true);
fireButton.onclick=()=>{attackAt=sim;};
boostButton.onclick=()=>{boostAt=sim;};
function path(g,points){
 g.beginPath();
 points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 g.closePath();
}
function plate(g,points,fill,width=3){
 path(g,points);g.fillStyle=fill;g.fill();
 if(width){g.strokeStyle='#131923';g.lineWidth=width;g.stroke();}
}
function rail(g,points,color,width){
 g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 g.strokeStyle=color;g.lineWidth=width;g.stroke();
}
function disk(g,x,y,rx,ry,color){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=color;g.fill();
}
function steel(g,y1,y2,dark,light){
 const fill=g.createLinearGradient(0,y1,0,y2);
 fill.addColorStop(0,light);fill.addColorStop(1,dark);return fill;
}
function drawParts(g,parts){
 for(const [shape,fill,stroke,width,x,y,angle] of parts){
   g.save();g.translate(x,y);g.rotate(angle*Math.PI/180);
   if(fill!=='none'){g.fillStyle=fill;g.fill(shape);}
   if(stroke!=='none'){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(shape);}
   g.restore();
 }
}
function fuelAssembly(g,eye,pressure){
 const hose=[[-137,-64],[-123,-46],[-91,-44],[-76,-22],[-54,-17]];
 rail(g,hose,'#121e27',13);
 rail(g,hose,'#536856',8);
 rail(g,hose,eye.accent,2);
 plate(g,[[-158,-62],[-119,-68],[-87,-49],[-86,-37],[-113,-36],[-158,-45]],'#354b4a',3.4);
 g.save();g.translate(-128,-83);g.rotate(-.16);
 plate(g,[[-54,-11],[-45,-21],[-34,-22],[34,-22],[45,-15],[51,-6],[51,6],[42,17],[33,21],[-39,21],[-51,13]],steel(g,-22,21,'#304541','#637b59'),3.8);
 plate(g,[[-51,-10],[-44,-17],[-31,-18],[-28,-11],[-28,11],[-34,17],[-43,16],[-50,9]],'#314841',2.8);
 rail(g,[[-24,-16],[18,-16],[30,-12]],'#b2ba8b',1.55);
 plate(g,[[-19,-10],[21,-10],[31,-5],[31,6],[21,11],[-19,11],[-25,6],[-25,-5]],'#253934',2.3);
 for(let i=0;i<5;i++){
   const x=-16+i*8;
   rail(g,[[x,-4],[x,5]],i<=pressure*5?eye.accent:'#596d4e',3.2);
 }
 plate(g,[[34,-18],[43,-13],[45,10],[36,17],[29,14],[30,-13]],'#526a68',2.4);
 rail(g,[[36,-13],[39,-9],[40,9]],'#9aaea4',1.4);
 disk(g,-39,0,5,5,'#13232a');disk(g,-39,0,2.4,2.4,'#859989');
 g.restore();
}
function radiatorAssembly(g,eye,heat){
 plate(g,[[-182,-53],[-162,-58],[-140,-40],[-107,-41],[-88,-47],[-87,-25],[-119,-14],[-162,-16],[-183,-33]],'#30455a',3.7);
 rail(g,[[-177,-48],[-163,-50],[-143,-37],[-113,-37]],'#8da6ba',1.6);
 plate(g,[[-149,-47],[-155,-91],[-164,-105],[-146,-137],[-135,-141],[-122,-97],[-104,-112],[-97,-129],[-86,-130],[-79,-82],[-58,-66],[-64,-39],[-99,-33]],steel(g,-141,-36,'#2b3950','#6a7c94'),4);
 plate(g,[[-144,-54],[-145,-94],[-153,-106],[-141,-131],[-133,-103],[-126,-87],[-119,-48]],'#34455b',2.7);
 plate(g,[[-115,-63],[-106,-96],[-95,-109],[-90,-123],[-86,-85],[-69,-68],[-74,-54],[-95,-48]],'#35465e',2.7);
 rail(g,[[-151,-104],[-140,-126],[-136,-111],[-129,-94]],'#a1aabe',1.55);
 rail(g,[[-112,-68],[-103,-94],[-93,-109],[-91,-118]],'#8e9bb1',1.55);
 const cooling=[[-139,-106],[-131,-83],[-127,-58],[-113,-49],[-102,-50]];
 rail(g,cooling,'#4c2537',7);
 rail(g,cooling,heat>.35?eye.hot:eye.accent,2.6);
 for(let i=0;i<3;i++){
   const y=-78+i*8;
   rail(g,[[-110,y],[-99,y+5]],'#182837',2.5);
 }
 for(const [x,y] of [[-142,-66],[-110,-53],[-160,-44]]){
   disk(g,x,y,3.8,3.8,'#1a283a');disk(g,x,y,1.65,1.65,'#99a9b8');
 }
}
function silhouette(g,eye,charge){
 for(const side of [-1,1]){
   g.save();g.scale(1,side);
   if(eye.id==='flame')fuelAssembly(g,eye,charge);
   else radiatorAssembly(g,eye,charge);
   g.restore();
 }
}
function drawExhaust(g,eye,time,boost){
 const split=eye.nozzles.length>1;
 for(const [i,y] of eye.nozzles.entries()){
   const t=time+i*.13;
   const wobble=Math.sin(t*37)*.62+Math.sin(t*57)*.38;
   const length=(split?95:102)+boost*86+wobble*5.7;
   const width=(split?8:15)+boost*(split?3:6);
   const drift=width*.28*Math.sin(t*26);
   const rgb=eye.jet;
   g.save();g.translate(-180,y);
   const halo=g.createRadialGradient(-7,0,1,-7,0,width*3.2);
   halo.addColorStop(0,'rgba('+rgb+',.56)');halo.addColorStop(1,'rgba('+rgb+',0)');
   disk(g,-7,0,width*3.2,width*3.2,halo);

   const fringe=g.createLinearGradient(0,0,-length,0);
   fringe.addColorStop(0,'rgba('+rgb+',.74)');
   fringe.addColorStop(.38,'rgba('+rgb+',.43)');
   fringe.addColorStop(1,'rgba('+rgb+',0)');
   g.beginPath();g.moveTo(0,-width);
   g.bezierCurveTo(-length*.28,-width*1.72,-length*.63,-width*.88+drift,-length,drift);
   g.bezierCurveTo(-length*.64,width*.73+drift,-length*.29,width*1.63,0,width);
   g.closePath();g.fillStyle=fringe;g.fill();

   const jet=g.createLinearGradient(0,0,-length*.86,0);
   jet.addColorStop(0,eye.core);jet.addColorStop(.23,'rgba('+rgb+',.94)');
   jet.addColorStop(.62,'rgba('+rgb+',.66)');jet.addColorStop(1,'rgba('+rgb+',0)');
   g.beginPath();g.moveTo(0,-width*.54);
   g.bezierCurveTo(-length*.22,-width*.94,-length*.56,-width*.45,-length*.86,drift*.7);
   g.bezierCurveTo(-length*.55,width*.38,-length*.18,width*.95,0,width*.54);
   g.closePath();g.fillStyle=jet;g.fill();

   for(let j=0;j<4;j++){
     const p=.12+j*.145;
     const x=-length*p,open=width*(.43-j*.075)*(1+wobble*.12);
     const size=length*(.077-j*.012);
     g.globalAlpha=(.88-j*.16)*(.85+.15*Math.sin(t*48+j));
     plate(g,[[x+size*.7,0],[x,-open],[x-size,0],[x,open]],eye.core,0);
   }
   for(let j=0;j<7;j++){
     const p=(t*(1.12+boost*.58)+j*.377)%1;
     const x=-(length*.13+p*length*.93);
     const y=Math.sin(j*12.7+t*4)*width*(.25+p*.69);
     g.globalAlpha=(1-p)*(.44+boost*.24);
     rail(g,[[x,y],[x-(4+boost*7+p*4),y+drift*.12]],'rgb('+rgb+')',1.45);
   }
   g.restore();
 }
}
function thrusterCollar(g,eye){
 const split=eye.nozzles.length>1;
 for(const y of eye.nozzles){
   g.save();g.translate(-170,y);g.scale(1,split?.56:1);
   plate(g,[[-10,-16],[-1,-19],[13,-13],[18,-8],[18,8],[13,13],[-1,19],[-10,16],[-13,8],[-13,-8]],steel(g,-19,19,'#314758','#71899c'),3.2);
   plate(g,[[-10,-13],[-5,-14],[2,-8],[2,8],[-5,14],[-10,13],[-12,6],[-12,-6]],'#172631',2);
   rail(g,[[-10,-10],[-10,10]],eye.core,2.1);
   rail(g,[[5,-11],[13,-7],[13,7]],'#a2b3c1',1.3);
   g.restore();
 }
}
function hull(g,eye){
 plate(g,[[-172,-37],[-143,-47],[-107,-38],[-77,-55],[-44,-55],[-11,-64],[52,-57],[72,-43],[74,36],[58,53],[-10,60],[-61,61],[-89,49],[-118,41],[-169,40],[-158,17],[-158,-16]],'#202e3d',4);
 plate(g,[[-170,-34],[-139,-44],[-115,-35],[-93,-37],[-62,-23],[-79,23],[-115,35],[-142,31],[-170,36],[-158,17],[-156,0],[-162,-20]],steel(g,-44,38,'#263744','#687d91'));
 plate(g,[[-155,-25],[-135,-32],[-106,-22],[-71,-16],[-65,12],[-91,23],[-139,24],[-155,19],[-149,0]],'#273b4d');
 rail(g,[[-151,-24],[-135,-30],[-109,-21],[-78,-16]],'#a1b3c2',1.45);
 for(let i=0;i<5;i++){
   const x=-137+i*10;
   rail(g,[[x,-11],[x+5,9]],'#12202d',4.4);
   rail(g,[[x+2,-12],[x+7,8]],'#718898',1.2);
 }
 plate(g,[[-166,-22],[-153,-17],[-148,-10],[-148,11],[-154,20],[-166,23],[-173,11],[-173,-10]],'#213141');
 rail(g,[[-168,-10],[-169,0],[-168,10]],eye.accent,2.1);
 for(const side of [-1,1]){
   g.save();g.scale(1,side);
   plate(g,[[-135,-40],[-107,-54],[-77,-59],[-56,-51],[-31,-53],[-21,-42],[-41,-28],[-85,-30],[-106,-35]],'#465e73',3.2);
   rail(g,[[-128,-40],[-105,-50],[-80,-55],[-60,-49]],'#8da5b7',1.65);
   rail(g,[[-117,-40],[-98,-45],[-78,-46]],eye.dark,5.6);
   rail(g,[[-117,-40],[-98,-45],[-78,-46]],eye.accent,1.8);
   g.restore();
 }
 plate(g,[[-37,-48],[-17,-57],[59,-52],[73,-38],[65,43],[53,52],[-16,48],[-38,39],[-50,0]],steel(g,-60,54,'#2f4759','#5c748a'),3.6);
 rail(g,[[-18,-52],[53,-47],[66,-39]],'#94aaba',1.5);
 rail(g,[[-31,-40],[-42,-17],[-46,0],[-40,23],[-28,39]],eye.dark,5.6);
 rail(g,[[-31,-40],[-42,-17],[-46,0],[-40,23],[-28,39]],eye.accent,1.6);
 for(const [x,y] of [[-25,-45],[-23,42],[61,-41],[59,42],[-143,-36],[-139,29]]){
   disk(g,x,y,3.8,3.8,'#1d2b37');disk(g,x,y,1.45,1.45,'#a5bac7');
 }
 drawParts(g,eye.parts.slice(-3));
}
function mount(g,eye,far,charge,trigger){
 const laser=eye.id==='laser',length=barrelLength(far);
 plate(g,[[-32,-11],[-20,-16],[11,-16],[21,-8],[22,9],[9,16],[-20,14],[-33,8]],'#25384a',3.6);
 plate(g,[[-23,-10],[-15,-12],[7,-12],[13,-7],[12,7],[-13,10],[-24,4]],'#536d80');
 disk(g,-16,0,5.6,5.6,'#1d2f3e');disk(g,-16,0,2.5,2.5,'#7f98a8');
 g.translate(-trigger*4,0);
 const barrel=steel(g,-15,14,'#2f4354','#637f95');
 plate(g,[[1,-11],[36,-14],[50,-11],[101,-10],[115,-7],[length-26,-7],[length-19,-4],[length-19,4],[length-26,7],[114,8],[100,11],[50,11],[37,14],[1,11]],barrel,3.4);
 rail(g,[[52,-7],[103,-6],[114,-3],[length-28,-3]],'#a2bac9',1.2);
 rail(g,[[56,4],[101,4],[114,2],[length-28,2]],eye.dark,4.7);
 rail(g,[[56,4],[101,4],[114,2],[length-28,2]],eye.accent,1.65);
 for(let i=0;i<4;i++){
   const x=18+7*i;
   rail(g,[[x,-8],[x-3,6]],'#182837',4);
   if(i<charge*4)rail(g,[[x,-6],[x-2,4]],eye.accent,1.9);
 }
 if(laser){
   plate(g,[[length-39,-11],[length-20,-13],[length-6,-9],[length,-5],[length,6],[length-8,10],[length-21,13],[length-39,10]],'#394b5e',3.1);
   plate(g,[[length-30,-6],[length-17,-8],[length-9,-4],[length-9,4],[length-17,7],[length-30,5]],'#4d303b',2);
   rail(g,[[length-27,0],[length-12,0]],eye.accent,2.4);
   plate(g,[[length-8,-7],[length,-5],[length,5],[length-8,7]],'#1b2b36',2);
   rail(g,[[length-2,-3],[length-2,3]],trigger?eye.hot:eye.accent,2.1);
 }else{
   plate(g,[[length-43,-10],[length-29,-15],[length-7,-14],[length,-8],[length,8],[length-8,14],[length-32,14],[length-43,9]],'#526750',3.1);
   plate(g,[[length-10,-9],[length,-7],[length,7],[length-10,9],[length-16,4],[length-16,-4]],'#172633',2.2);
   for(let i=0;i<3;i++)rail(g,[[length-36+i*7,-8],[length-36+i*7,8]],eye.accent,1.9);
   disk(g,length-3,0,2.7,4.1,trigger?eye.hot:eye.accent);
 }
 return length-trigger*4;
}
function barrelLength(far){return far?199:202;}
function drawOmegaCore(g,eye,t,thrust,charge){
 if(thrust!==null)drawExhaust(g,eye,t,thrust);
 silhouette(g,eye,charge);
 hull(g,eye);
 thrusterCollar(g,eye);
}
function discharge(g,eye,age,charge,x,time){
 const fire=eye.id==='flame',start=.66;
 const active=age>=start&&age<(fire?1.54:1.26);
 if(!active&&charge<=0)return;
 if(!active){
   if(age>start)return;
   g.save();g.setLineDash([6,8]);
   rail(g,[[x,0],[x+240,0]],fire?'#e4aa6367':'#f668716f',1.35);
   g.restore();
   return;
 }
 if(!fire){
   for(const [width,color] of [[18,'#ff315644'],[8,'#ff5769d5'],[3.4,'#ffaea2'],[1.4,'#fff5de']]){
     rail(g,[[x,0],[x+325,0]],color,width);
   }
   disk(g,x,6.6,8,7,'#ffd3c556');
   return;
 }
 const p=.9+.1*Math.sin(time*43+x);
 g.save();g.translate(x,0);g.scale(p,1);
 const fill=g.createLinearGradient(0,0,174,0);
 fill.addColorStop(0,'#fffbc1');fill.addColorStop(.24,'#f9d862ea');fill.addColorStop(.66,'#ff843bc4');fill.addColorStop(1,'#fb643500');
 g.beginPath();g.moveTo(0,-3);g.quadraticCurveTo(64,-22,174,0);g.quadraticCurveTo(73,24,0,3);g.closePath();
 g.fillStyle=fill;g.fill();
 rail(g,[[1,0],[26,0],[62,-1]],'#fff4b8',2.2);
 for(let i=0;i<6;i++){
   const u=(time*3+i*.379)%1;
   disk(g,u*167,Math.sin(i*12+time*11)*u*10,3-u*1.6,1.1,'#ffd88295');
 }
 g.restore();
}
function stage(eye,now){
 const {g,canvas}=eye,w=canvas.width,h=canvas.height;
 const bg=g.createRadialGradient(w*.45,h*.44,24,w*.45,h*.44,w*.67);
 bg.addColorStop(0,'#2b3c50');bg.addColorStop(1,'#151c2a');
 g.fillStyle=bg;g.fillRect(0,0,w,h);
 g.lineWidth=1;g.strokeStyle='#92a9c716';
 for(let y=16;y<h;y+=25){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}
 for(let x=14;x<w;x+=25){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
 const t=now/1000,age=(now-attackAt)/1000,boostAge=(now-boostAt)/1000;
 const thrust=original?0:Math.max(0,Math.min(1,boostAge/.23,(1.62-boostAge)/.47));
 const camera=original?0:Math.max(0,Math.min(1,age/.28,(1.96-age)/.32));
 const scale=1.34-camera*.31;
 const x=original?w*.5:w*.59-camera*61+thrust*70;
 g.save();g.translate(x,h*.49+Math.sin(t*2)*3-thrust*8);g.scale(scale,scale);
 g.lineJoin='round';g.lineCap='round';
 if(original){drawParts(g,eye.parts);g.restore();return;}
 disk(g,-18,146,153,9,'#0d141e9a');
 const charge=age>=0&&age<1.6?Math.min(1,age/.66):0;
 drawOmegaCore(g,eye,t,thrust,charge);
 for(const [i,[x,y,angle]] of racks.entries()){
   const firing=age>=.66&&age<(eye.id==='laser'?1.26:1.54);
   const trigger=firing?.6+.4*Math.sin(age*39+i*1.7):0;
   g.save();g.translate(x,y);g.rotate(angle*Math.PI/180);
   g.save();
   const muzzle=mount(g,eye,i===0||i===3,charge,trigger);
   g.restore();
   discharge(g,eye,age,charge,muzzle,t+i*.17);
   g.restore();
 }
 g.restore();
}
const combatPanel=document.querySelector('#combat');
const combatCanvas=document.querySelector('#combat-canvas');
const battleG=combatCanvas.getContext('2d');
const arenaButton=document.querySelector('#arena-mode');
const patternBar=document.querySelector('#patterns');
const combatHint=document.querySelector('#combat-hint');
const combatStatus=document.querySelector('#combat-status');
const eyeScale=.42;
const width=combatCanvas.width,height=combatCanvas.height;
const pi=Math.PI;
const mouse={held:false,x:0,y:0};
const heldKeys=new Set();
let arenaVisible=false,round=null,lastArenaFrame=0;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const step=(seconds,end,mode='move',options={})=>({seconds,end,mode,...options});
const dashA=[[135,145,.37],[825,145,pi-.37]];
const dashB=[[825,410,.37],[135,410,pi-.37]];
const dashC=[[825,340,pi],[135,200,0]];
const dashD=[[135,340,pi],[825,200,0]];
const rotorCenter=[width*.5,height*.49],rotorBase=-.62,rotorSpeed=1.27;
const rotorRun=3.38,rotorWarn=.72,rotorRecover=1.34;
const rotorRacks=[0,1,2,3],emberOrder=[0,3,1,2];
const emberStart=.12,emberCadence=.14,emberFlight=.48,emberFuse=.29,emberFlash=.42;
const emberCount=Math.ceil((rotorRun-emberStart)/emberCadence);
function rotorPose(angle){
 const [x,y]=rotorCenter,dx=Math.cos(angle)*81,dy=Math.sin(angle)*81;
 return [[x-dx,y-dy,angle+pi],[x+dx,y+dy,angle]];
}
const attackPhase=(seconds,mode,guns,options={})=>({seconds,mode,guns,...options});
const yellowLead=[4,2];
const patterns=[
 {name:'Парный рывок',hint:'Сначала глаза пересекают арену крестом. Затем разворачиваются и делают второй проход по двум параллельным линиям.',start:dashA,phases:[
   step(.88,dashA,'dashWarn',{target:dashB}),step(.94,dashB,'dash'),step(.85,dashC),
   step(.72,dashC,'dashWarn',{target:dashD}),step(.90,dashD,'dash'),step(.60,dashD)
 ]},
 {name:'Вращающаяся связка',hint:'Глаза крутятся хвостом к хвосту. Красный ведёт четырьмя лазерами, а жёлтый стреляет на разную дальность. Снаряды тормозят, замирают и взрываются в оранжевых кругах.',start:[[238,369,2.50],[731,131,-.64]],phases:[
   step(.90,rotorPose(rotorBase-.28)),
   step(rotorWarn,rotorPose(rotorBase),'spinWarn'),
   step(rotorRun,rotorPose(rotorBase+rotorSpeed*rotorRun),'spin'),
   step(rotorRecover,rotorPose(rotorBase+rotorSpeed*rotorRun+.24),'spinCool')
 ]},
 {name:'Огненная погоня',hint:'Жёлтый преследует тебя с непрерывным огнём из четырёх стволов. Красный коротко простреливает путь отхода в начале и конце погони. Уходи вбок, пока жёлтый доворачивает корпус.',start:[[183,362,-.3],[769,149,2.64]],
  flight:[{radius:134,orbit:1,speed:292},{radius:314,orbit:-1,speed:180,lead:.24}],phases:[
   attackPhase(.40,'move'),attackPhase(.68,'warn',yellowLead),
   attackPhase(.22,'fire',[0,2]),attackPhase(.25,'fire',yellowLead,{chase:true}),
   attackPhase(1.00,'fire',[4,0],{chase:true}),attackPhase(.44,'fire',[4,0],{chase:true,cue:[0,2]}),
   attackPhase(.34,'fire',yellowLead,{chase:true}),attackPhase(.51,'move')
 ]}
];
for(const pattern of patterns){
 pattern.duration=pattern.phases.reduce((sum,p)=>sum+p.seconds,0);
}
function getAttackFrame(pattern,elapsed){
 let start=pattern.start,time=elapsed;
 for(const phase of pattern.phases){
   if(time<phase.seconds){
     const u=clamp(time/phase.seconds,0,1);
     const progress=phase.mode==='spin'?u:u*u*(3-2*u);
     let spinAngle;
     if(phase.mode==='spinWarn')spinAngle=rotorBase-.28*(1-progress);
     else if(phase.mode==='spin')spinAngle=rotorBase+rotorSpeed*time;
     else if(phase.mode==='spinCool')spinAngle=rotorBase+rotorSpeed*rotorRun+.24*progress;
     const pose=spinAngle!==undefined?rotorPose(spinAngle):pattern.flight?start:start.map(([x,y,a],i)=>{
       const [tx,ty,ta]=phase.end[i],turn=Math.atan2(Math.sin(ta-a),Math.cos(ta-a));
       return [x+(tx-x)*progress,y+(ty-y)*progress,a+turn*progress];
     });
     return {phase,pose,time,u};
   }
   start=phase.end??start;time-=phase.seconds;
 }
 return {phase:{mode:'move'},pose:start,time:0,u:1};
}
function restartArena(index,all=false,from=null){
 round={index,all,elapsed:0,done:false,x:width*.5,y:height*.55,hp:100,inv:0,hit:0};
 prepareFlight();
 if(from){
   round.transition=from;
   round.travelTime=Math.max(.85,...from.map(([x,y,a],i)=>{
     const [tx,ty,ta]=patterns[index].start[i];
     return Math.max(Math.hypot(tx-x,ty-y)/235,Math.abs(Math.atan2(Math.sin(ta-a),Math.cos(ta-a)))/2.5);
   }));
   round.elapsed=-round.travelTime;
 }
 combatHint.textContent=patterns[index].hint;
 for(let i=0;i<patternButtons.length;i++){
   patternButtons[i].setAttribute('aria-pressed',String(i===index&&!all||i===patterns.length&&all));
 }
}
function prepareFlight(){
 round.eyes=patterns[round.index].start.map(([x,y,a])=>({x,y,a,vx:0,vy:0,locked:false}));
 round.emberRanges=round.index===1?Array.from({length:emberCount},()=>76+Math.random()*344):[];
 round.vx=0;round.vy=0;round.beat=0;
}
function liveFrame(pattern){
 if(round.elapsed<0&&round.transition){
   const u=clamp(1+round.elapsed/round.travelTime,0,1),k=u*u*(3-2*u);
   return {phase:{mode:'move'},time:0,u,pose:round.transition.map(([x,y,a],i)=>{
     const [tx,ty,ta]=pattern.start[i],turn=Math.atan2(Math.sin(ta-a),Math.cos(ta-a));
     return [x+(tx-x)*k,y+(ty-y)*k,a+turn*k];
   })};
 }
 const result=getAttackFrame(pattern,round.elapsed);
 if(pattern.flight)result.pose=round.eyes.map(({x,y,a})=>[x,y,a]);
 return result;
}
const patternButtons=patterns.map((pattern,i)=>{
 const b=document.createElement('button');b.textContent=(i+1)+'. '+pattern.name;
 b.onclick=()=>restartArena(i);patternBar.append(b);return b;
});
const playAll=document.createElement('button');
playAll.textContent='Все подряд';playAll.onclick=()=>restartArena(0,true);
patternBar.append(playAll);patternButtons.push(playAll);
const repeat=document.createElement('button');
repeat.textContent='Повторить';repeat.onclick=()=>restartArena(round.all?0:round.index,round.all);
patternBar.append(repeat);
function showArena(visible){
 if(visible)showStation(false);
 arenaVisible=visible;
 combatPanel.hidden=!visible;
 document.querySelector('#eyes').hidden=visible||stationVisible;
 arenaButton.setAttribute('aria-pressed',String(visible));
 if(visible){
   lastArenaFrame=0;
   fireButton.disabled=true;boostButton.disabled=true;
   restartArena(0);
 }else{
   fireButton.disabled=original||stationVisible;boostButton.disabled=original||stationVisible;
   heldKeys.clear();mouse.held=false;
 }
}
arenaButton.onclick=()=>showArena(!arenaVisible);
const moveKeys=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
window.addEventListener('keydown',e=>{
 if(!arenaVisible&&!(stationVisible&&stationPlayer))return;
 if(moveKeys.includes(e.code)){
   e.preventDefault();heldKeys.add(e.code);
 }
 if(e.code==='KeyR'&&!e.repeat){
   if(arenaVisible)repeat.onclick();
   else{
     resetStationPlayer();
     startStationShot(stationSelection);
   }
 }
});
window.addEventListener('keyup',e=>heldKeys.delete(e.code));
window.addEventListener('blur',()=>{heldKeys.clear();mouse.held=false;});
function pointPointer(e){
 const bounds=combatCanvas.getBoundingClientRect();
 mouse.x=(e.clientX-bounds.left)*width/bounds.width;
 mouse.y=(e.clientY-bounds.top)*height/bounds.height;
}
combatCanvas.addEventListener('pointerdown',e=>{
 mouse.held=true;pointPointer(e);combatCanvas.setPointerCapture(e.pointerId);
});
combatCanvas.addEventListener('pointermove',pointPointer);
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 combatCanvas.addEventListener(name,()=>{mouse.held=false;});
}
function emitter(pose,index,kick=0){
 const [x,y,a]=pose,[dx,dy,degrees]=racks[index];
 const rackAngle=degrees*pi/180,length=barrelLength(index===0||index===3)-kick*4;
 const localX=(dx+Math.cos(rackAngle)*length)*eyeScale,localY=(dy+Math.sin(rackAngle)*length)*eyeScale;
 return [x+localX*Math.cos(a)-localY*Math.sin(a),y+localX*Math.sin(a)+localY*Math.cos(a),a+rackAngle];
}
function rotorEmbers(frame){if(!alive[0])return [];
 const mode=frame.phase.mode;
 if(mode!=='spin'&&mode!=='spinCool')return [];
 const elapsed=frame.time+(mode==='spinCool'?rotorRun:0);
 const embers=[];
 for(let i=0;i<emberCount;i++){
   const release=emberStart+i*emberCadence;
   const age=elapsed-release;
   if(age<0||age>emberFlight+emberFuse+emberFlash)continue;
   const nozzle=emberOrder[i%emberOrder.length];
   const [x,y,direction]=emitter(rotorPose(rotorBase+rotorSpeed*release)[0],nozzle,.67);
   const c=Math.cos(direction),s=Math.sin(direction);
   const xWall=Math.abs(c)<.0001?Infinity:((c>0?width-39:39)-x)/c;
   const yWall=Math.abs(s)<.0001?Infinity:((s>0?height-39:39)-y)/s;
   const distance=Math.max(0,Math.min(round.emberRanges[i],xWall,yWall));
   embers.push({x,y,tx:x+c*distance,ty:y+s*distance,age,radius:nozzle===0||nozzle===3?38:42});
 }
 return embers;
}
function emberPosition(p,age){
 const t=clamp(age/emberFlight,0,1),travel=1-(1-t)**3;
 return [p.x+(p.tx-p.x)*travel,p.y+(p.ty-p.y)*travel];
}
function rotorFiringRack(time){
 const i=Math.floor((time-emberStart)/emberCadence);
 if(i<0||time-emberStart-i*emberCadence>.073)return [];
 return [emberOrder[i%emberOrder.length]];
}
function rotorDamage(frame){
 if(frame.phase.mode==='spin'){
   if(alive[1]&&shotHits(frame.pose[1],1,{racks:rotorRacks,reach:1100}))return 20;
 }
 const detonate=emberFlight+emberFuse;
 return rotorEmbers(frame).some(p=>p.age>=detonate&&p.age<=detonate+.14&&
   Math.hypot(round.x-p.tx,round.y-p.ty)<p.radius+7)?16:0;
}
function eyeWeapons(frame,eye,queued=false){
 const count=(queued?frame.phase.cue:frame.phase.guns)?.[eye]??0;
 if(count===0)return {racks:[],reach:0};
 if(count===2)return {racks:[1,2],reach:eye===0?240:960};
 return {racks:[0,1,2,3],reach:eye===0?(frame.phase.chase?268:328):1100};
}
function aimedAngle(state,tx,ty,gun){
 const [x,y,degrees]=racks[gun],a=degrees*pi/180;
 const dx=tx-state.x,dy=ty-state.y;
 const offset=(y*Math.cos(a)-x*Math.sin(a))*eyeScale;
 return Math.atan2(dy,dx)-a-Math.asin(clamp(offset/Math.max(1,Math.hypot(dx,dy)),-.8,.8));
}
function advanceFlight(pattern,frame,dt){
 const {phase}=frame;
 for(let i=0;i<round.eyes.length;i++){
   const state=round.eyes[i],other=round.eyes[1-i],profile=pattern.flight[i];
   const dx=round.x-state.x,dy=round.y-state.y,d=Math.max(1,Math.hypot(dx,dy));
   const chase=phase.chase&&i===0;
   const near=chase?profile.radius-20:profile.radius;
   const radial=clamp((d-near)/117,-.75,1);
   const turning=profile.orbit*(chase?.34:phase.mode==='fire'?.72:.90);
   const speed=profile.speed*(chase?1:phase.mode==='fire'?.74:phase.mode==='warn'?.82:1);
   const sx=state.x-other.x,sy=state.y-other.y,spacing=Math.max(1,Math.hypot(sx,sy));
   const push=clamp((155-spacing)*2.1,0,145);
   const vx=(dx*radial-dy*turning)/d*speed+sx/spacing*push;
   const vy=(dy*radial+dx*turning)/d*speed+sy/spacing*push;
   const blend=1-Math.exp(-4.5*dt);
   state.vx+=(vx-state.vx)*blend;state.vy+=(vy-state.vy)*blend;
   state.x=clamp(state.x+state.vx*dt,78,width-78);
   state.y=clamp(state.y+state.vy*dt,75,height-75);
   if(phase.mode==='move')state.locked=false;
   const reaim=phase.cue?.[i]??0;
   if(reaim)state.locked=frame.time>=phase.seconds-.16;
   if(chase||(phase.mode!=='fire'||reaim)&&!state.locked){
     const lead=profile.lead??.10;
     const gun=(round.beat+i)%2===0?1:2;
     const tx=clamp(round.x+round.vx*lead,19,width-19);
     const ty=clamp(round.y+round.vy*lead,19,height-19);
     const target=aimedAngle(state,tx,ty,gun);
     const gap=Math.atan2(Math.sin(target-state.a),Math.cos(target-state.a));
     const turnLimit=chase?.80:3.4;
     state.a+=clamp(gap,-turnLimit*dt,turnLimit*dt);
     if(phase.mode==='warn'&&frame.time>=phase.seconds-.16)state.locked=true;
   }
 }
}
function shotHits(pose,eye,weapon){
 for(const i of weapon.racks){
   const [x,y,a]=emitter(pose,i,.67),dx=round.x-x,dy=round.y-y;
   const along=dx*Math.cos(a)+dy*Math.sin(a);
   const cross=Math.abs(dy*Math.cos(a)-dx*Math.sin(a));
   if(along>=0&&along<=weapon.reach&&cross<(eye===0?13+along*.066:10))return true;
 }
 return false;
}
function dashHits(pose,previous){
 for(let i=0;i<pose.length;i++){
   if(!alive[i])continue;const [x,y]=pose[i],last=previous[i],dx=x-last[0],dy=y-last[1];
   const p=clamp(((round.x-last[0])*dx+(round.y-last[1])*dy)/(dx*dx+dy*dy||1),0,1);
   if(Math.hypot(round.x-last[0]-dx*p,round.y-last[1]-dy*p)<35)return true;
 }
 return false;
}
function movePlayer(player,dt){sync(player,combatCanvas);
}
function updateArena(now){
 const dt=lastArenaFrame?clamp((now-lastArenaFrame)/1000,0,.033):0;
 lastArenaFrame=now;
 if(round.done||round.hp===0)return;
 const pattern=patterns[round.index];
 const prev=liveFrame(pattern),oldX=round.x,oldY=round.y;
 round.elapsed+=dt;
 round.inv=Math.max(0,round.inv-dt);
 round.hit=Math.max(0,round.hit-dt);
 movePlayer(round,dt);
 round.vx=dt?(round.x-oldX)/dt:0;
 round.vy=dt?(round.y-oldY)/dt:0;
 if(round.elapsed<0)return;
 let frame=liveFrame(pattern);
 if(pattern.flight){
   if(frame.phase.mode==='warn'&&prev.phase!==frame.phase)round.beat++;
   advanceFlight(pattern,frame,dt);
   frame=liveFrame(pattern);
 }
 if(round.inv===0){
   let damage=rotorDamage(frame);
   if(frame.phase.mode==='dash'&&dashHits(frame.pose,prev.pose))damage=23;
   if(frame.phase.mode==='fire'){
     for(let i=0;i<frame.pose.length;i++){
       if(alive[i]&&shotHits(frame.pose[i],i,eyeWeapons(frame,i)))damage=Math.max(damage,i===0?12:19);
     }
   }
   if(damage){
     hurtPlayer(damage);
     round.inv=.76;round.hit=.21;
   }
 }
 if(round.elapsed>=pattern.duration){
   if(round.all&&round.index+1<patterns.length&&round.hp>0){
     round.index++;round.elapsed=0;prepareFlight();combatHint.textContent=patterns[round.index].hint;
   }else round.done=true;
 }
}
function drawDashGuide(g,pose,target,i){
 const color=i===0?'#ead574':'#ff8294';
 const [x,y]=pose,[tx,ty]=target;
 rail(g,[[x,y],[tx,ty]],color+'22',65);
 g.setLineDash([9,8]);rail(g,[[x,y],[tx,ty]],color,2);g.setLineDash([]);
 const a=Math.atan2(ty-y,tx-x);
 g.save();g.translate(tx,ty);g.rotate(a);
 rail(g,[[-17,-10],[0,0],[-17,10]],color,2.2);g.restore();
}
function drawWeaponLine(g,eye,muzzle,reach,warning,locked,now){
 const [x,y,a]=muzzle;
 g.save();g.translate(x,y);g.rotate(a);
 if(warning){
   const color=eye===0?'#f5bc69':'#ff768c';
   rail(g,[[0,0],[reach,0]],color+(locked?'32':'1e'),eye===0?22:14);
   g.setLineDash(locked?[13,5]:[7,9]);
   rail(g,[[0,0],[reach,0]],color+(locked?'f2':'a5'),locked?2.1:1.35);
 }else if(eye===0){
   const fill=g.createLinearGradient(0,0,reach,0);
   fill.addColorStop(0,'#fff8c6');fill.addColorStop(.24,'#fbd572e8');fill.addColorStop(.61,'#ff934ace');fill.addColorStop(1,'#ff603900');
   const wave=Math.sin(now*.04+y)*4;
   g.beginPath();g.moveTo(0,-5);
   g.bezierCurveTo(reach*.30,-19,reach*.73,-24+wave,reach,0);
   g.bezierCurveTo(reach*.71,24+wave,reach*.27,17,0,5);
   g.closePath();g.fillStyle=fill;g.fill();
   for(let j=0;j<5;j++){
     const p=(now*.002+j*.237+y*.04)%1;
     const sx=reach*p,sy=Math.sin(j*9+now*.018)*p*13;
     rail(g,[[sx-6,sy],[sx,sy]],'#ffe48c8e',2);
   }
 }else{
   for(const [w,color] of [[15,'#fd36574d'],[6,'#ff4e70'],[2.2,'#fff0dd']])rail(g,[[0,0],[reach,0]],color,w);
 }
 g.restore();
}
function drawRotor(g,frame){
 const mode=frame.phase.mode;
 if(!mode.startsWith('spin'))return;
 const [cx,cy]=rotorCenter;
 g.save();g.translate(cx,cy);g.rotate(frame.pose[1][2]);
 disk(g,0,9,25,11,'#1017229a');
 plate(g,[[-24,-6],[-8,-10],[8,-10],[24,-6],[24,6],[8,10],[-8,10],[-24,6]],'#5a738a',2.4);
 disk(g,0,0,10,10,'#203044');disk(g,0,0,6.2,6.2,'#90a5bb');disk(g,0,0,2.4,2.4,'#e1ebf3');
 rail(g,[[-17,-2],[-8,-2]],'#bedc91',1.8);
 rail(g,[[8,2],[17,2]],'#ff879d',1.8);
 g.restore();
 if(alive[1]&&mode!=='spinCool')for(const rack of rotorRacks){
   const [x,y,a]=emitter(frame.pose[1],rack,mode==='spin'?.67:0);
   g.save();g.translate(x,y);g.rotate(a);
   if(mode==='spinWarn'){
     g.setLineDash([12,9]);rail(g,[[0,0],[1100,0]],'#ff9aa7cf',2.5);
   }else{
     for(const [w,color] of [[19,'#fd36574d'],[9,'#ff315dbc'],[4.4,'#ff9b9f'],[1.9,'#fff2e0']]){
       rail(g,[[0,0],[1100,0]],color,w);
     }
     disk(g,0,0,8,7,'#ffe4d5');
   }
   g.restore();
 }
 for(const p of rotorEmbers(frame))drawEmber(g,p);
}
function drawEmber(g,p){
 const {tx,ty,age,radius}=p,detonate=emberFlight+emberFuse;
 if(age<detonate){
   const u=age/detonate,stopped=age>=emberFlight;
   const [bx,by]=emberPosition(p,age),[tailX,tailY]=emberPosition(p,age-.057);
   const flash=stopped?.5+.5*Math.sin(age*69):0;
   g.save();g.beginPath();g.arc(tx,ty,radius,0,pi*2);
   g.fillStyle='rgba(255,136,54,'+(.055+u*.16)+')';g.fill();
   g.setLineDash([6,5]);g.strokeStyle='#ffae73';g.lineWidth=2;g.stroke();
   g.setLineDash([]);
   g.beginPath();g.arc(tx,ty,radius-4,-pi*.5,-pi*.5+pi*2*u);g.strokeStyle='#ffd28c';g.stroke();
   const glow=g.createRadialGradient(bx,by,0,bx,by,14+flash*6);
   glow.addColorStop(0,'#ffd991ee');glow.addColorStop(.4,'#ff824bb4');glow.addColorStop(1,'#ff502800');
   disk(g,bx,by,14+flash*6,14+flash*6,glow);
   if(!stopped){
     rail(g,[[tailX,tailY],[bx,by]],'#ff793a87',8);
     rail(g,[[tailX,tailY],[bx,by]],'#ffc875d4',2.4);
   }
   disk(g,bx,by,4.6+flash,4.6+flash,'#fff2b0');g.restore();
   return;
 }
 const t=clamp((age-detonate)/emberFlash,0,1),reach=radius*Math.min(1,.50+t*3.1);
 const glow=g.createRadialGradient(tx,ty,0,tx,ty,reach);
 glow.addColorStop(0,'#fff0ab');glow.addColorStop(.45,'#ffac57c4');glow.addColorStop(1,'#fb583300');
 g.save();g.globalAlpha=1-t;disk(g,tx,ty,reach,reach,glow);
 g.beginPath();g.arc(tx,ty,reach,0,pi*2);g.strokeStyle='#ffa46d';g.lineWidth=3.2;g.stroke();
 for(let i=0;i<8;i++){
   const a=i*pi/4+.2,d=reach*(.52+i%3*.17);
   rail(g,[[tx+Math.cos(a)*d,ty+Math.sin(a)*d],[tx+Math.cos(a)*(d+9),ty+Math.sin(a)*(d+9)]],'#ffcf84',2);
 }
 g.restore();
}
function drawBattleEye(g,eye,pose,frame,index,now){
 const age=now*.001;
 const dash=frame.phase.mode==='dash';
 const spinning=frame.phase.mode.startsWith('spin');
 const active=frame.phase.mode==='fire'?eyeWeapons(frame,index).racks:
   frame.phase.mode==='spin'?(index===1?rotorRacks:rotorFiringRack(frame.time)):[];
 const warning=frame.phase.mode==='warn'&&eyeWeapons(frame,index).racks.length||frame.phase.cue?.[index];
 const charge=frame.phase.mode==='spinWarn'||warning?
   frame.u:active.length||frame.phase.mode==='spin'?.97:0;
 const [x,y,a]=pose;
 disk(g,x,y+34,47,10,'#0c131d9a');
 g.save();g.translate(x,y);g.rotate(a);g.scale(eyeScale,eyeScale);
 g.lineCap='round';g.lineJoin='round';
 const moving=patterns[round.index].flight?clamp(Math.hypot(round.eyes[index].vx,round.eyes[index].vy)/370,.2,.79):.12;
 drawOmegaCore(g,eye,age,spinning?null:dash?1:frame.phase.mode==='dashWarn'?.38:moving,charge);
 for(const [i,[rx,ry,degrees]] of racks.entries()){
   g.save();g.translate(rx,ry);
   g.rotate(degrees*pi/180);
   mount(g,eye,i===0||i===3,charge,active.includes(i)?.67:0);g.restore();
 }
 g.restore();
}
function drawArena(now){
 const g=battleG,pattern=patterns[round.index],frame=liveFrame(pattern);
 g.save();g.beginPath();g.rect(11,11,width-22,height-22);g.clip();
 if(frame.phase.mode==='dashWarn')for(let i=0;i<2;i++)if(alive[i])drawDashGuide(g,frame.pose[i],frame.phase.target[i],i);
 drawRotor(g,frame);
 const warning=frame.phase.mode==='warn',live=frame.phase.mode==='fire';
 if(warning||live){
   for(let i=0;i<2;i++){
     if(!alive[i])continue;const queued=Boolean(frame.phase.cue?.[i]),weapon=eyeWeapons(frame,i,queued);
     for(const rack of weapon.racks){
       drawWeaponLine(g,i,emitter(frame.pose[i],rack,live&&!queued?.67:0),weapon.reach,warning||queued,round.eyes[i].locked,now);
     }
   }
 }
 for(let i=0;i<2;i++)if(alive[i])drawBattleEye(g,skins[i],frame.pose[i],frame,i,now);
 g.restore();
}

const stationButton=document.querySelector('#station-mode');
const stationPanel=document.querySelector('#station');
const stationCanvas=document.querySelector('#station-canvas');
const stationG=stationCanvas.getContext('2d');
const stationStatus=document.querySelector('#station-status');
const trainingButton=document.querySelector('#station-training');
const stationLayout={x:stationCanvas.width/2,y:stationCanvas.height/2,scale:.74};
const stationTests={
 fan:{name:'Рикошет',warm:.68,hold:.24,gap:.14,waves:4,damage:16,color:'#ff445e'},
 spin:{name:'Лазерный вихрь',warm:1.05,hold:4.65,gap:.1,waves:1,damage:14,color:'#c477ff'},
 ring:{name:'Кольцо батарей',warm:.55,hold:.30,gap:.17,waves:3,damage:18,color:'#ff962f'}
};
let stationVisible=false,stationAim=-.15,stationTarget=-.15,stationShot=null,stationTick=0;
let stationPlayer=null,stationSelection='fan';
function showStation(visible){
 if(visible)showArena(false);
 stationVisible=visible;
 stationPanel.hidden=!visible;
 document.querySelector('#eyes').hidden=visible||arenaVisible;
 stationButton.setAttribute('aria-pressed',String(visible));
 fireButton.disabled=visible||arenaVisible||original;
 boostButton.disabled=visible||arenaVisible||original;
 stationShot=null;stationTick=0;stationPlayer=null;
 trainingButton.setAttribute('aria-pressed','false');
 heldKeys.clear();mouse.held=false;
}
stationButton.onclick=()=>showStation(!stationVisible);
function resetStationPlayer(){
 stationPlayer={x:713,y:316,hp:100,inv:0};
}
function startStationShot(id){
 stationSelection=id;
 document.querySelector('#guide').textContent={fan:'Отражение наводится на тебя. Когда пунктир застынет, шагни в сторону.',spin:'Станция набирает обороты. Проскальзывай между витками лазерной спирали.',ring:'Три волны. Следи за пунктиром — батареи доворачиваются перед выстрелом.'}[id];
 for(const k of Object.keys(stationTests))document.querySelector('#station-'+k).setAttribute('aria-pressed',String(k===id));
 if(stationPlayer?.hp===0)resetStationPlayer();
 const angle=stationPlayer?Math.atan2(stationPlayer.y-stationLayout.y,stationPlayer.x-stationLayout.x):stationAim;
 stationShot={id,test:stationTests[id],angle,initial:angle,start:sim};
}
trainingButton.onclick=()=>{
 if(stationPlayer)stationPlayer=null;
 else resetStationPlayer();
 mouse.held=false;heldKeys.clear();stationShot=null;
 trainingButton.setAttribute('aria-pressed',String(Boolean(stationPlayer)));
};
for(const id of Object.keys(stationTests))document.querySelector('#station-'+id).onclick=()=>startStationShot(id);
function stationPointer(event){
 const bounds=stationCanvas.getBoundingClientRect();
 const px=(event.clientX-bounds.left)*stationCanvas.width/bounds.width;
 const py=(event.clientY-bounds.top)*stationCanvas.height/bounds.height;
 if(stationPlayer){mouse.x=px;mouse.y=py;return;}
 const x=px-stationLayout.x,y=py-stationLayout.y;
 if(Math.hypot(x,y)>12)stationTarget=Math.atan2(y,x);stationPointer.pos={x:clamp(px,20,940),y:clamp(py,20,520)};
}
stationCanvas.addEventListener('pointermove',stationPointer);
stationCanvas.addEventListener('pointerdown',event=>{
 stationPointer(event);
 if(stationPlayer){mouse.held=true;stationCanvas.setPointerCapture(event.pointerId);}
});
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 stationCanvas.addEventListener(name,()=>{mouse.held=false;});
}
function stationRing(sides,radius,phase=0){
 return Array.from({length:sides},(_,i)=>{
   const a=phase+i*Math.PI*2/sides;
   return [Math.cos(a)*radius,Math.sin(a)*radius];
 });
}
function stationBolt(g,x,y){
 disk(g,x,y,4.7,4.7,'#182431');
 disk(g,x,y,2.4,2.4,'#a4b9c9');
}
function flux(g,x,y,r,color,alpha=1){
 const l=g.createRadialGradient(x,y,0,x,y,r);
 l.addColorStop(0,color);l.addColorStop(1,color+'00');
 g.save();g.globalAlpha*=alpha;g.globalCompositeOperation='lighter';disk(g,x,y,r,r,l);g.restore();
}
function arcS(g,r,a,b,c,w){
 g.beginPath();g.arc(0,0,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function stationBody(g,t,p,ports,angle,kick,accent,twist){
 g.save();g.rotate(twist);
 const shell=steel(g,-140,-65,'#304055','#c4d6e5'), dark='#0a111e';
 disk(g,0,13,141,139,'#03091399');
 for(const [r,c] of [[132,dark],[128,'#465871'],[124,'#142234'],[106,'#080e19'],[99,'#687a91'],[96,dark]])disk(g,0,0,r,r,c);
 for(let i=0;i<8;i++){
  g.save();g.rotate(i*pi/4);
  const on=ports.includes(i), z=on?p:0;
  arcS(g,116,-1.34,-1.01,'#080f1c',12);
  for(let j=0;j<5;j++)arcS(g,116,-1.31+j*.063,-1.28+j*.063,j<2+Math.sin(t*3+i)*2?accent:'#506276',6);
  g.translate(0,-z*6);
  plate(g,[[-30,-79],[-24,-120],[-15,-135],[15,-135],[24,-120],[30,-79],[17,-67],[-17,-67]],'#243449',3);
  for(const s of [-1,1]){
   g.save();g.scale(s,1);
   plate(g,[[10,-124],[17,-134],[25,-126],[32,-94],[21,-77],[10,-88]],shell,2);
   rail(g,[[18,-130],[22,-125],[28,-97]],'#e4f1fa',1.5);
   stationBolt(g,21,-94);g.restore();
  }
  plate(g,[[-10,-134],[10,-134],[9,-88],[0,-81],[-9,-88]],dark,2);
  for(let j=0;j<5;j++)rail(g,[[-5,-94-j*7],[5,-94-j*7]],on||j<3*p?'#ffcd86':'#963743',4);
  rail(g,[[-8,-134],[8,-134]],on?'#fffbd9':'#ee5961',4);
  if(on)flux(g,0,-134,28,'#ff7025',.5+z);
  g.restore();
 }
 for(let i=0;i<36;i++)arcS(g,86,i*pi/18+t*.14,i*pi/18+.108+t*.14,i%3?'#576d85':accent,6);
 g.restore();g.rotate(angle-pi/2);stationGun(g,t,p,kick,accent);
}
function stationGun(g,t,p,kick,accent){const dark='#0a111e';
 const armor=steel(g,-90,105,'#313e58','#bcd4e5'),red=steel(g,-85,80,'#52182e','#ef5353');
 plate(g,[[-54,-29],[-45,-82],[-24,-101],[24,-101],[45,-82],[54,-29],[40,58],[0,86],[-40,58]],armor,4);
 for(let j=0;j<4;j++)rail(g,[[-19-j*3,-91+j*7],[19+j*3,-91+j*7]],dark,4);
 for(const side of [-1,1]){
  g.save();g.scale(side,1);
  plate(g,[[38,-54],[81,-74],[98,-49],[91,28],[62,66],[39,39]],dark,4);
  g.translate(p*5,0);
  plate(g,[[51,-39],[74,-79],[87,-74],[96,-55],[91,28],[70,55],[51,36]],armor,3);
  plate(g,[[58,-40],[75,-72],[84,-68],[89,-51],[85,19],[68,41],[58,30]],red,2);
  plate(g,[[64,-34],[78,-50],[83,-42],[79,16],[68,26],[63,16]],dark,2);
  for(let j=0;j<7;j++)rail(g,[[68,13-j*7],[75,8-j*7]],j<1+p*6?accent:'#653447',3.6);
  rail(g,[[74,-75],[84,-70],[92,-54]],'#fbe5da',2);
  stationBolt(g,75,-58);stationBolt(g,72,32);
  g.restore();
 }
 g.save();g.translate(0,-kick);
 plate(g,[[-31,27],[31,27],[26,100],[12,123],[-12,123],[-26,100]],'#101725',4);
 rail(g,[[0,48],[0,125]],accent,9);rail(g,[[0,50],[0,124]],'#fff7cf',3);
 for(const side of [-1,1]){
  g.save();g.scale(side,1);g.translate(4*p,0);
  plate(g,[[10,48],[41,29],[46,62],[37,123],[21,148],[10,146],[8,109]],armor,4);
  plate(g,[[16,56],[39,47],[39,67],[30,117],[16,139],[14,101]],red,2);
  plate(g,[[14,72],[31,65],[26,107],[16,121]],dark,2);
  for(let j=0;j<4;j++)rail(g,[[18,80+j*8],[26-j,76+j*8]],'#7691a6',3);
  rail(g,[[11,80],[11,130],[15,143]],accent,3);
  rail(g,[[42,60],[34,120],[22,139]],'#d9ebf7',2);
  g.restore();
 }
 flux(g,0,128,20+p*22,accent,.4+p);
 disk(g,0,128,3+6*p,4+6*p,'#fffada');g.restore();
 for(const [r,c] of [[61,dark],[57,armor],[51,'#263248'],[44,dark]])disk(g,0,0,r,r,c);
 for(let j=0;j<6;j++){
  const a=j*pi/3+t*(.42)+p*.65;
  arcS(g,48,a,a+.82,accent,3);
  arcS(g,38,a+.12,a+.94,'#556a80',7);
 }
 const lens=g.createRadialGradient(0,5,0,0,0,34);
 lens.addColorStop(0,'#fff5b9');lens.addColorStop(.38,accent);lens.addColorStop(.85,'#461932');lens.addColorStop(1,dark);
 disk(g,0,0,33,33,lens);flux(g,0,0,49,accent,.2+.55*p);
 for(let j=0;j<3;j++){
  const a=j*2*pi/3-t*.56;
  arcS(g,25,a,a+1.68,'#ffe7ce95',1.8);
 }
 plate(g,stationRing(6,14+p*3,pi/6),'#fff2cd',0);
 flux(g,0,0,24,accent,.65);
}
function stationFrame(shot,now){
 if(!shot)return {mode:'idle',wave:0,time:0};
 const {test}=shot,age=Math.max(0,(now-shot.start)/1000);
 const cycle=test.warm+test.hold+(test.gap??0),waves=test.waves??1;
 if(age>=cycle*waves+.34)return {mode:'done',wave:waves-1,time:0};
 const wave=Math.min(waves-1,Math.floor(age/cycle)),time=age-wave*cycle;
 return {mode:time<test.warm?'charge':time<test.warm+test.hold?'fire':'cool',wave,time};
}
function stationBatteryPorts(angle,wave){
 const gap=Math.round((angle+pi*.5)/(pi*.25))+wave;
 return [0,1,2,3,4,5,6,7].filter(i=>((i-gap)%4+4)%4!==0);
}
function updateStationPlayer(dt,frame){
 if(!stationPlayer||stationPlayer.hp===0)return;
 const player=stationPlayer;
 movePlayer(player,dt);
 player.inv=Math.max(0,player.inv-dt);
}
function stationPaths(s,f){
 if(!s||!['charge','fire'].includes(f.mode))return [];
 const {x,y,scale}=stationLayout,lines=[];
 function add(a,b,r,port){lines.push({a,b,r,port})}
 if(s.id==='ring'){
  if(s.wave!==f.wave){
   s.wave=f.wave;
   const a=stationPlayer?Math.atan2(stationPlayer.y-y,stationPlayer.x-x):s.initial;
   s.twist=a-Math.round(a/(pi/4))*pi/4;
  }
  for(const i of stationBatteryPorts(s.angle,f.wave)){
   const a=i*pi/4-pi/2+s.twist,pt=d=>[x+d*Math.cos(a),y+d*Math.sin(a)];
   add(pt(134*scale),pt(850),9,i);
  }
  return lines;
 }
 if(s.id==='spin'){
  const u=f.time-s.test.warm,run=3.55;
  // Integral of angular speed: ramp, cruise, coast.
  const turn=v=>{
   if(v<0)return 2.2*(v+s.test.warm)**2/s.test.warm;
   const q=Math.min(run,v),brake=clamp(v-run,0,.94);
   return 2.2*s.test.warm+4.4*q+.56*q*q+(4.4+1.12*run)*(brake-brake*brake/1.88);
  };
  const theta=v=>s.initial+turn(v)-turn(0);
  s.angle=theta(u);
  if(u<0){
   const tip=d=>[x+d*Math.cos(s.angle),y+d*Math.sin(s.angle)];
   add(tip(129*scale),tip(129*scale+66),5);return lines;
  }
  for(let n=0;n<=90;n++){
   const launch=n*.039,age=u-launch;
   if(age<0||age>1.1)continue;
   const a=theta(launch),r=129*scale+470*age;
   const pt=d=>[x+d*Math.cos(a),y+d*Math.sin(a)];
   const head=pt(r+31);
   if(head[0]<-35||head[0]>995||head[1]<-35||head[1]>575)continue;
   add(pt(r),head,6);
  }
  return lines;
 }
 const target=stationPlayer||stationPointer.pos||{x:x+315*Math.cos(s.initial),y:clamp(y+315*Math.sin(s.initial),22,518)};
 if(s.wave!==f.wave){
  s.wave=f.wave;s.locked=false;
  s.horizontal=f.wave%2===0;
  s.wall=s.horizontal?(target.y>y?13:527):(target.x>x?13:947);
 }
 if(!s.locked){
  const h=s.horizontal,w=s.wall;
  const vx=(h?target.x:2*w-target.x)-x,vy=(h?2*w-target.y:target.y)-y;
  const k=h?(w-y)/vy:(w-x)/vx;
  s.node=[x+k*vx,y+k*vy];
  s.angle=Math.atan2(vy,vx);
  const dx=target.x-s.node[0],dy=target.y-s.node[1];
  const distance=(d,pos,lim)=>Math.abs(d)<1e-8?Infinity:((d>0?lim:12)-pos)/d;
  const end=Math.min(distance(dx,s.node[0],948),distance(dy,s.node[1],528));
  s.end=[s.node[0]+end*dx,s.node[1]+end*dy];
  s.locked=f.time>=s.test.warm-.30;
 }
 add([x+Math.cos(s.angle)*129*scale,y+Math.sin(s.angle)*129*scale],s.node,8);
 add(s.node,s.end,8);
 return lines;
}
function stationDamage(frame,lines){
 const p=stationPlayer;
 if(!p||!p.hp||p.inv>0||frame.mode!=='fire')return;
 if(lines.some(({a,b,r})=>{
  const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((p.x-a[0])*u+(p.y-a[1])*v)/(u*u+v*v||1),0,1);
  return Math.hypot(p.x-a[0]-t*u,p.y-a[1]-t*v)<r+9;
 })){hurtPlayer(stationShot.test.damage);p.inv=.55}
}
function drawStationBeams(g,lines,warn,c,t,f){
 if(!lines.length)return;
 g.save();g.lineCap='round';
 if(stationShot.id==='spin'){
  g.save();g.translate(stationLayout.x,stationLayout.y);
  for(let j=0;j<14;j++){
   const a=stationShot.angle-j*.07;
   g.globalAlpha=(1-j/14)*.65;
   arcS(g,187*stationLayout.scale/1.28,a-.07,a,c,5-j*.28);
   arcS(g,196*stationLayout.scale/1.28,a-.07+pi,a+pi,c,2);
  }
  g.restore();
 }
 if(stationShot.id==='fan'&&stationShot.locked&&warn)c='#ffad49';
 for(const {a,b,r} of lines){
  if(warn){
   rail(g,[a,b],c+'36',2*r);g.setLineDash([12,7]);g.lineDashOffset=stationShot.locked?0:-t*65;
   rail(g,[a,b],c,2);g.setLineDash([]);
  }else{
   for(const [w,color] of [[4,c+'26'],[2,c+'aa'],[1.1,c],[.46,'#fff7e6']])rail(g,[a,b],color,w*r);
  }
  for(const [X,Y] of [a,b]){
   flux(g,X,Y,warn?17:31,c,warn?.55:.95);
   disk(g,X,Y,5,5,'#fffbe8');
  }
 }
 if(stationShot.id==='fan'){
  const [a,b]=[stationShot.node,stationShot.end];
  const dir=Math.atan2(b[1]-a[1],b[0]-a[0]);
  g.save();g.translate(...a);g.rotate(dir);
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  for(let i=0;i<length;i+=85){
   const d=i+(stationShot.locked?36:(t*155)%85);
   if(d+7<length)rail(g,[[d-6,-6],[d+1,0],[d-6,6]],'#fff7cf',2.4);
  }
  g.restore();
  g.translate(...stationShot.node);g.rotate(t*3);
  plate(g,stationRing(4,15),c,2);plate(g,stationRing(4,8),'#fffce8',1);
 }
 g.restore();
}
let baseRotation=0;
function drawStation(now){
 const g=stationG,w=stationCanvas.width,h=stationCanvas.height,{x,y,scale}=stationLayout;
 const dt=stationTick?clamp((now-stationTick)/1000,0,.05):0;
 stationTick=now;
 const frame=stationFrame(stationShot,now);
 if(frame.mode==='done')stationShot=null;
 updateStationPlayer(dt,frame);
 const beams=stationPaths(stationShot,frame);
 const turn=Math.atan2(Math.sin(stationTarget-stationAim),Math.cos(stationTarget-stationAim));
 if(stationShot)stationAim=stationShot.angle;else stationAim+=turn*(1-Math.exp(-10*dt));
 const angle=stationShot?.angle??stationAim;
 const warning=frame.mode==='charge',firing=frame.mode==='fire';
 const turret=stationShot?.id!=='ring';
 const power=stationShot?.id==='spin'&&firing?clamp((4.6-frame.time)*2,0,1):warning?clamp(frame.time/stationShot.test.warm,0,1):firing?1:0;
 const kick=firing&&stationShot.id==='fan'?Math.max(0,1-(frame.time-stationShot.test.warm)/.16)*9:0;
 const accent=stationShot?.test.color||'#ff4f47';
 stationDamage(frame,beams);
 const ports=turret?[]:beams.map(b=>b.port);
 g.save();g.beginPath();g.rect(11,11,w-22,h-22);g.clip();
 g.save();g.translate(x,y);g.scale(scale,scale);g.lineJoin='round';g.lineCap='round';
 g.save();
 for(let i=0;i<72;i++)arcS(g,156,i*pi/36,i*pi/36+.042,'#a8c9ec55',i%3?2:6);
 g.restore();
 baseRotation+=((stationShot?.twist||0)-baseRotation)*(1-Math.exp(-22*dt));
 stationBody(g,now*.001,power,ports,angle,kick,accent,baseRotation);g.restore();
 drawStationBeams(g,beams,warning,accent,now*.001,frame);
 g.restore();
 let message=stationPlayer?'Выбери атаку. WASD / стрелки или веди пальцем · R — повтор.':
   'Наведи курсор на арену, чтобы повернуть излучатель.';
 if(stationShot){
   const wave=stationShot.id==='spin'?'':' · волна '+(frame.wave+1)+' / '+stationShot.test.waves;
   message=stationShot.test.name+wave+' · '+(stationShot.id==='spin'?(warning?'раскрутка':frame.time<4.6?'вращение':'торможение'):stationShot.id==='fan'&&warning?(stationShot.locked?'цель захвачена':'наведение'):warning?'зарядка':firing?'выстрел':'перезарядка');
 }
 if(stationPlayer){
   message='Здоровье '+stationPlayer.hp+' / 100 · '+(stationPlayer.hp?message:'R — повтор');
 }
 if(stationStatus.textContent!==message)stationStatus.textContent=message;
}

const mike=document.querySelector('#mike'),mb=document.querySelector('#mike-mode'),mc=document.querySelector('#machine'),mg=mc.getContext('2d');
let action=-1,epoch=0;
function mikeView(on){stopMike();
 if(on){showStation(false);showArena(false);document.querySelector('#eyes').hidden=true;boostButton.disabled=fireButton.disabled=true;}
 mike.hidden=!on;mb.setAttribute('aria-pressed',String(on));omegaButton.setAttribute('aria-pressed',String(!on&&!original));originalButton.setAttribute('aria-pressed',String(!on&&original));
}
mb.onclick=()=>mikeView(true);
for(const btn of [omegaButton,originalButton,stationButton,arenaButton])btn.addEventListener('click',()=>mikeView(false),true);
const modules=['Огнемёт','Лазер','Ракетница','Молот','Пила','Розетка','Пушка'];
const controls=modules.map((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>{startMike(i)};document.querySelector('#weapons').append(b);return b
});
let training=false,chain=false,hero,prevMike=0,dragMike=null,targets=[];
const mh=document.querySelector('#mh'),mkKeys=new Set();
const moves=['Огненный прилив','Световой шов','Каскад','Сейсмоудар','Веер искр','Шесть контактов','Расщепление'];
const hints=['Уходи от струи во время паузы между проходами.','После вспышки линия вспыхнет повторно.','Уходи с помеченных мест до приземления ракет.','Проходи через разрывы в волнах.','Искры летят туда, где ты был при выстреле.','Уходи с шести отмеченных линий до разряда.','Ядро распадается на два веера осколков.'];
function mikeBtn(label,cb){const b=document.createElement('button');b.textContent=label;b.onclick=cb;document.querySelector('#weapons').append(b);return b}
const loopMike=mikeBtn('Все подряд',()=>startMike(0,true,true));
mikeBtn('Повторить',()=>startMike(lastMike,chain,true));
mikeBtn('Осмотр',()=>stopMike());
let lastMike=0,assist=true,sparks=[],nodes=[],mounts=[];
const sequence=[0,1,2,3,6];
const supportButton=mikeBtn('Поддержка включена',()=>{
 assist=!assist;supportButton.setAttribute('aria-pressed',String(assist));
 supportButton.textContent=assist?'Поддержка включена':'Поддержка выключена';
 if(training&&sequence.includes(lastMike))startMike(lastMike,chain,true)
});
supportButton.setAttribute('aria-pressed','true');
const weaponRow=document.querySelector('#weapons');
weaponRow.insertBefore(controls[6],controls[4]);
for(const id of [4,5])controls[id].textContent=modules[id]+' отдельно';
function enabled(id){return action===id||(assist&&sequence.includes(action))}

function stopMike(){training=false;action=-1;chain=false;mkKeys.clear();dragMike=null;loopMike.setAttribute('aria-pressed','false');mh.textContent='Выбери оружие для тренировки. Движение — WASD, стрелки или пальцем по арене.'}
function startMike(i,all=false,reset=false){
 if(reset||!all||!hero||!hero.hp)hero={x:720,y:728,hp:100,inv:0};
 training=true;chain=all;action=lastMike=i;targets=[];sparks=[];nodes=[];epoch=prevMike=sim;
 loopMike.setAttribute('aria-pressed',String(chain));
 mh.textContent=moves[i]+(assist&&sequence.includes(i)?' + пила и розетка':'')+' · '+hints[i]+'  WASD / стрелки / касание · R — повтор';
}
window.addEventListener('keydown',e=>{if(!training||mike.hidden)return;
 if(moveKeys.includes(e.code)){mkKeys.add(e.code);e.preventDefault()}
 if(e.code==='KeyR'&&!e.repeat)startMike(lastMike,chain,true)
});
window.addEventListener('keyup',e=>mkKeys.delete(e.code));
window.addEventListener('blur',()=>{mkKeys.clear();dragMike=null});
mc.style.touchAction='none';
function mikePoint(e){const b=mc.getBoundingClientRect();dragMike=[1440*(e.clientX-b.left)/b.width,940*(e.clientY-b.top)/b.height]}
mc.onpointerdown=e=>{if(training){mc.setPointerCapture(e.pointerId);mikePoint(e)}};
mc.onpointermove=e=>{if(dragMike)mikePoint(e)};
mc.onpointerup=mc.onpointercancel=mc.onlostpointercapture=()=>dragMike=null;
function stepHero(now){sync(hero,mc);
 const dt=clamp((now-prevMike)*.001,0,.06);prevMike=now;
 hero.inv=Math.max(0,hero.inv-dt)
}
const flameX=s=>720+665*Math.sin((s-1.6)*pi/2);
const laserX=s=>[720,290,1130,620][Math.min(3,Math.floor(s/1.35))];
function battleFX(g,s,M,t){
 const p=hero,orange='#ff7233',red='#ff3356',ice='#6ddaff',vio='#c888ff',gold='#ffd379';
 const line=(a,b,c,w)=>rail(g,[a,b],c,w),dot=(q,r,c)=>disk(g,...q,r,r,c);
 const light=(q,r,c)=>flux(g,...q,r,c,.67);
 const near=q=>Math.hypot(q[0]-p.x,q[1]-p.y);
 const hurt=(test,n=14)=>{if(test&&p.inv<=0&&p.hp>0){hurtPlayer(n);p.inv=.65}};
 const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 const point=(q,r,a)=>[q[0]+r*Math.cos(a),q[1]+r*Math.sin(a)];
 function ring(q,r,c,w){g.beginPath();g.arc(...q,r,0,2*pi);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function stripe(a,b,c,r,live){
 if(!live){g.setLineDash([14,11]);line(a,b,c,3);g.setLineDash([]);return}
 line(a,b,c+'35',r*3.5);line(a,b,c,2*r);line(a,b,'#fff8df',r*.6);
 const dx=b[0]-a[0],dy=b[1]-a[1],k=clamp(((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);
 hurt(near(mix(a,b,k))<r+13)
 }
 g.save();
 if(action===0){
 g.save();g.beginPath();g.rect(16,16,1408,940+(mc.omegaPad||0));g.clip();
 const aimEnd=[flameX(s),910],extend=(940+(mc.omegaPad||0)+90-M[1])/Math.max(1,910-M[1]),end=mix(M,aimEnd,extend),v=(s+.1)%2;
 if(s<.75||v<.52||s>5.3)stripe(M,end,gold,2,false);
 else{
 const beam=[],dx=end[0]-M[0],dy=end[1]-M[1],len=Math.hypot(dx,dy),nx=dy/len,ny=-dx/len;
 const samples=Math.ceil(60*extend);
 for(let j=0;j<=samples;j++){
 const fraction=j/samples,k=fraction*extend,q=mix(M,end,fraction),r=6+38*k,offset=Math.sin(k*21-t*12)*13*k;
 q[0]+=nx*offset;q[1]+=ny*offset;beam.push({q,r,k});
 hurt(near(q)<r+13);
 if(j%6===0)light(q,r*2.7,orange)
 }
 for(let z=0;z<4;z++){
 const edges=[[],[]];
 for(const {q,r,k} of beam)for(let side=0;side<2;side++){
 const d=(side?1:-1)*r*[1.45,1,.65,.25][z]*(1+.17*Math.sin(k*35-t*14+side*2+z)+.12*Math.cos(k*67-t*20+side));
 edges[side].push([q[0]+nx*d,q[1]+ny*d])
 }
 plate(g,edges[0].concat(edges[1].reverse()),['#ff432347','#ff6028','#ffac30','#fff7a4'][z],0)
 }
 for(let j=0;j<42;j++){const v=(j*.137+t*1.3)%1,q=mix(M,end,v),d=Math.sin(j*23)*(22+v*73);dot([q[0]+nx*d,q[1]+ny*d],2+v*2,gold)}
 }g.restore();}
 g.beginPath();g.rect(16,16,1408,908);g.clip();
 if(action===1)for(let i=0;i<4;i++){
 let v=s-1.28*i;if(v<0||v>1.82)continue;
 const old=targets[i]??={origin:M.slice(),q:[p.x,p.y]};
 if(v<.48){old.q=[p.x,p.y];old.origin=M.slice()}
 const a=v<1?M:old.origin,b=mix(a,old.q,1850/Math.max(1,Math.hypot(old.q[0]-a[0],old.q[1]-a[1])));
 if(v<1)old.origin=M.slice();
 const live=v>=.82&&v<1.01||v>=1.55&&v<1.76;
 stripe(a,b,v>1?vio:red,12,live);if(v<.82)ring(old.q,22,red,3)
 }
 if(action===2)for(let i=0;i<6;i++){
 const v=s-.55-i*.65;if(v<0||v>1.24)continue;
 const h=targets[i]??={a:M.slice(),b:[p.x,p.y]};
 const q=h.b;
 if(v<.93){
 ring(q,85,orange,3);ring(q,85*(1-v/.93),gold,3);
 const pos=k=>{const z=mix(h.a,q,k);z[1]-=Math.sin(k*pi)*265;return z};
 const z=pos(v/.93);line(pos(Math.max(0,v/.93-.12)),z,orange,9);light(z,36,orange);dot(z,12,gold)
 }else{const r=85*Math.min(1,(v-.93)*9);dot(q,r,'#ff522672');ring(q,r,gold,7);light(q,110,orange);hurt(near(q)<r+12,17)}
 }
 if(action===3)for(let j=0;j<2;j++){
 const v=s-1.2-2.55*j;if(v<-.55||v>2.05)continue;
 if(v<0){if(s>=j*2.55)ring([1042,482],32-v*80,gold,4);continue}
 const q=targets[j]??=M.slice(),radius=v*605;
 for(let k=0;k<16;k++){
 const angle=.11+k*pi/8+j*.14,r=radius;
 if(r<42)continue;
 const a=point(q,r,angle),b=point(q,r,angle+.128);
 stripe(a,b,gold,8,true);light(a,20,orange)
 }
 if(v<.3)light(q,150*(1-v/.3),orange)
 }
 if(enabled(4)){
 const origin=mounts[4];
 if(s<.85||s>3.55&&s<4.05){
 ring(origin,25+5*Math.sin(16*s),gold,2);light(origin,54,orange)
 }
 for(const [j,start] of [.86,1.2,1.54,4.05,4.36,4.67].entries()){
 const age=s-start;if(age<0||age>2.65)continue;
 const shot=sparks[j]??={q:origin.slice(),a:Math.atan2(p.y-origin[1],p.x-origin[0])};
 for(const spread of [-.205,0,.205]){
 const a=shot.a+spread,r=23+age*548,b=point(shot.q,r,a);
 if(b[0]<0||b[1]<0||b[0]>1440||b[1]>940)continue;
 const tail=point(shot.q,r-30,a);
 line(tail,b,'#ff54268f',9);line(mix(tail,b,.32),b,gold,4);
 dot(b,8,orange);dot(b,4,'#fff9bf');light(b,25,orange);
 hurt(near(b)<20,8)
 }
 }
 }
 if(enabled(5)&&s>=1.92&&s<3.93){
 const q=mounts[5];
 if(!nodes.length){
 nodes.push([p.x,p.y]);
 for(let j=0;j<5;j++){
 let best,score=-1;
 for(let k=0;k<34;k++){
 const b=[65+Math.random()*1310,75+Math.random()*792];
 const dist=Math.min(...nodes.map(n=>Math.hypot(n[0]-b[0],n[1]-b[1])),Math.hypot(q[0]-b[0],q[1]-b[1]));
 if(dist>score){best=b;score=dist}
 }
 nodes.push(best)
 }
 }
 for(const [j,b] of nodes.entries()){
 const v=s-3.04-j*.09;if(v>.36)continue;
 const live=v>=0;
 ring(b,live?28:20+Math.min(1,-v)*17,ice,3);dot(b,5,ice);
 if(!live){
 g.setLineDash([9,12]);line(q,b,'#75e7ffad',2.5);g.setLineDash([]);
 for(let h=0;h<4;h++)line(point(b,13,h*pi/2),point(b,24,h*pi/2),ice,3)
 }else{
 stripe(q,b,ice,7,true);light(b,62,ice);hurt(near(b)<40,12);
 let last=q;for(let n=1;n<=19;n++){
 const a=mix(q,b,n/19);
 if(n<19){a[0]+=Math.sin(n*53+j+t*81)*12;a[1]+=Math.cos(n*27+t*66)*12}
 line(last,a,'#cdfcff',3);last=a
 }
 }
 }
 }
 if(action===6)for(let i=0;i<3;i++){
 const v=s-i*1.6;if(v<0||v>2.55)continue;
 const h=targets[i]??={a:M.slice(),b:[p.x,620+80*i]};
 if(v<.76){h.a=M.slice();stripe(M,h.b,orange,2,false);light(M,30+v*60,red)}
 else if(v<1.13){const q=mix(h.a,h.b,(v-.76)/.37);light(q,66,red);dot(q,25,orange);dot(q,16,'#fffbd9');hurt(near(q)<38,20)}
 else{
 const time=v-1.13;for(let k=0;k<16;k++){
 const a=k*pi/8+i*.23,q=point(h.b,time*(k%2?365:535),a);
 light(q,26,red);dot(q,10,red);dot(q,5,'#fffad9');hurt(near(q)<23)
 }
 }}
 g.restore();
 
}

function renderMike(now){
 const g=mg,t=now/1000;
 let sec=(now-epoch)/1000;
 if(action>=0&&sec>=5.8){if(chain&&hero.hp>0)startMike(randomAttack(sequence,action),true);else action=-1;sec=0}
 const u=action<0?0:Math.max(0,sec/5.8);
 if(training)stepHero(now);
 let muzzle;
 const anchor=(x,y)=>{const p=g.getTransform().transformPoint(new DOMPoint(x,y));muzzle=[p.x,p.y-(mc.omegaPad||0)]};
 const smooth=z=>{z=clamp(z,0,1);return z*z*(3-2*z)};
 const pose=smooth(sec/.55)*smooth((5.8-sec)/.55);
 const beat=sec%2.55,load=smooth(beat/.88),hit=smooth((beat-.88)/.32),back=smooth((beat-1.42)/.82);
 const lift=load-hit,slam=hit-back;
  controls.forEach((b,i)=>{if((b.getAttribute('aria-pressed')==='true')!==(i===action))b.setAttribute('aria-pressed',i===action)});
 const A=i=>i===4?enabled(4)?pose:0:i===5?enabled(5)?smooth((sec-1.6)/.55)*smooth((4.1-sec)/.55):0:action===i?pose:0;
 const ink='#170e1c',hot='#ff5430',gold='#ffac55',white='#fff2ba',steelC='#955060',body='#442434';
 function L(a,c,w){rail(g,a,c,w)}
 function P(a,c,w=3){plate(g,a,c,w)}
 function D(x,y,r,c){disk(g,x,y,r,r,c)}
 function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function glow(x,y,r,c,v=.65){flux(g,x,y,r,c,v)}
 function at(x,y,r,fn){g.save();g.translate(x,y);g.rotate(r);fn();g.restore()}
 function shine(a,c,w){L(a,c+'22',w+15);L(a,c+'57',w+5);L(a,c,w);L(a,white,w*.32)}
 function bolt(x,y,r){D(x,y,r,ink);D(x,y,r*.84,steelC);D(x,y,r*.67,body);D(x,y,r*.4,hot);D(x,y,r*.22,gold);glow(x,y,r*1.6,hot)}
 function arm(x,y,X,Y,w){
 const len=Math.hypot(X-x,Y-y);
 at(x,y,Math.atan2(Y-y,X-x),()=>{
 R(0,-w*.35,len,w*.7,ink);R(0,-w*.21,len,w*.42,'#ba6e62');
 P([[6,-w*.37],[20,-w*.56],[len-34,-w*.56],[len-20,-w*.33],[len-20,w*.33],[len-34,w*.56],[20,w*.56],[6,w*.37]],steel(g,-w*.55,w*.55,'#301826','#864151'),4);
 L([[17,-w*.29],[len-38,-w*.29],[len-29,-w*.12]],'#dc8172',2);
 L([[18,3],[len-36,3]],ink,14);shine([[21,3],[len-39,3]],hot,5);
 for(let i=0;i<3;i++)L([[28+i*11,-w*.45],[22+i*11,-w*.15]],ink,4)
 });bolt(x,y,w*.55);bolt(X,Y,w*.52)
 }
 g.save();g.setTransform(1,0,0,1,0,mc.omegaPad||0);g.lineJoin='round';g.lineCap='round';
 g.save();
 if(training){
 g.fillStyle='#110e213b';g.fillRect(16,16,1408,908);
 for(let i=0;i<17;i++)L([[32+i*86,16],[32+i*86,924]],'#cf91901a',2);
 for(let i=0;i<11;i++)L([[16,40+i*86],[1424,40+i*86]],'#cf91901a',2);
 g.strokeStyle='#c6716880';g.lineWidth=3;g.strokeRect(16,16,1408,908);
 g.beginPath();g.rect(16,-(mc.omegaPad||0),1408,940+(mc.omegaPad||0)*2);g.clip();
 }
 const cy=training?174:377,zoom=training?.63:1;
 g.translate(720,cy+7*Math.sin(t*1.8)*zoom);g.scale(zoom,zoom);
 for(const side of [-1,1]){
 g.save();g.scale(side,1);
 for(let k=0;k<2;k++){
 const pts=k?[[99,8],[327,18+6*Math.cos(t)],[546,25],[training?1550:766,-35]]:[[119,-92],[248,-244],[305,-430],...(training?[[373,-650]]:[])];
 L(pts,ink,65);L(pts,k?'#b64939':'#632837',56);L(pts,'#331524',46);
 g.save();g.lineDashOffset=-t*54;
 if(k){g.setLineDash([17,32]);g.lineCap='butt';shine(pts,gold,18)}
 else{g.setLineDash([46,16]);L(pts,hot,26);g.setLineDash([]);L(pts,'#321523',14)}
 g.restore();
 }
 // Articulated upper and lower weapon mounts
 for(let row=0;row<2;row++){
 const i=(side>0?1:0)+row*2,a=A(i),b=Math.sin(t*1.9+i)*6;
 const ex=row?319:260,ey=row?121:-106;
 let x=row?473:411,y=(row?232:training?-143:-205)+b;
 if(i===3){x+=a*(25*lift-22*slam);y+=a*(-145*lift+142*slam)}
 if(i===0||i===1){x+=a*177;y+=a*(training?224:286)}
 arm(87,row?64:-39,ex,ey+b*.6,44);arm(ex,ey+b*.6,x,y,39);
 let rot=(row?.63:training?-.22:-.58)+.03*Math.cos(t+i);
 if(i===0||i===1){
 const dest=i===0?flameX(sec):laserX(sec);
 const mark=i===1?(targets[Math.floor(sec/1.28)]?.q||[hero?.x||720,hero?.y||728]):[dest,910];const aim=Math.atan2(mark[1]-cy-y*zoom,side*(mark[0]-720)-x*zoom);
 rot+=(aim-rot)*a;
 }else if(i===2)rot+=1.17*a;
 at(x,y,rot,()=>{
 if(i===3){
 g.rotate(-.53+a*(-1.16*lift+.16*slam+.09*slam*Math.sin((beat-1.2)*24)*Math.exp(-Math.max(0,beat-1.2)*8)));
 if(action===3)anchor(110,88);
  L([[-53,0],[118,0]],ink,29);L([[-51,0],[118,0]],'#b45e54',19);L([[22,-3],[107,-3]],gold,5);
 for(let j=0;j<5;j++)R(-49+j*12,-12,6,24,ink);
 P([[68,-72],[83,-86],[138,-86],[152,-69],[152,69],[138,86],[83,86],[68,72]],steel(g,-76,78,'#481c31','#c55a47'),6);
 for(const d of [-1,1]){R(62,d*76-12,96,24,ink);R(68,d*76-6,84,12,gold);shine([[78,d*49],[142,d*49]],hot,7)}
 bolt(110,0,29);glow(110,0,120,hot,a);
 bolt(0,0,23);
 if(a&&beat>=1.2&&beat<1.53)for(let j=0;j<13;j++){const v=(beat-1.2)*180;D(110+(j-6)*v*.42,90+v*(j%4-2),3,gold)}
  return;
 }
 if(i===2){
 P([[-28,-38],[6,-64],[94,-64],[121,-39],[121,39],[94,64],[6,64],[-28,38]],steel(g,-64,64,'#3f1e2d','#ba544b'),5);
 for(let j=0;j<3;j++)R(-5+j*13,-39,7,78,ink);
 P([[42,-56],[106,-56],[128,-35],[128,35],[106,56],[42,56],[26,36],[26,-36]],'#301d2d',4);
 for(let j=0;j<6;j++){
 const xx=56+42*(j%2),yy=-34+34*Math.floor(j/2);D(xx,yy,16,'#a45958');D(xx,yy,13,ink);D(xx,yy,8,hot);D(xx,yy,4,gold);
 }
 if(action===2)anchor(92,0);
  return;
 }
 const col=i?'#fa3056':'#ff922d';
 P([[-23,-25],[9,-42],[67,-42],[90,-22],[90,22],[67,42],[9,42],[-23,25]],steel(g,-42,42,'#462037','#bc625a'),5);
 if(i===0){
 // Jacket, pilot nozzle and return hose
 L([[-12,12],[0,48],[58,52],[94,21]],ink,15);L([[-12,12],[0,48],[58,52],[94,21]],'#b25437',7);
 P([[0,-32],[8,-51],[64,-51],[78,-35],[72,-19],[6,-19]],'#a74331',4);
 for(let j=0;j<2;j++)R(15+j*36,-50,9,31,ink);
 R(22,-12,110,24,ink);
 P([[44,-24],[98,-24],[120,-15],[120,15],[98,24],[44,24]],steel(g,-24,24,'#572733','#d97850'),4);
 for(let j=0;j<5;j++)L([[56+j*10,-12],[53+j*10,12]],ink,5);
 P([[118,-17],[147,-23],[158,-16],[158,16],[147,23],[118,17]],body,4);
 R(141,-20,7,40,'#da7251');L([[155,-13],[155,13]],gold,4);
 L([[102,21],[127,33],[156,31],[163,19]],ink,8);
 glow(164,16,19,hot);D(164,16,3,gold);
 if(action===0)anchor(159,0);
  }else{
 for(const d of [-1,1]){
 g.save();g.scale(1,d);P([[34,14],[79,14],[132,9],[157,18],[117,35],[61,40]],'#a45662',4);
 shine([[66,26],[126,19]],col,6);g.restore()
 }
 shine([[45,0],[133,0]],col,12);glow(136,0,46,col);
 if(action===1)anchor(136,0);
 }
 bolt(11,0,22);glow(141,0,84,col,a)
 })
 }
 // Original pair of hands
 const Y=239+Math.sin(t*2.3)*8;
 L([[78,57],[168,174],[293,Y]],ink,49);L([[78,57],[168,174],[293,Y]],'#852c2e',40);shine([[78,57],[168,174],[293,Y]],'#ff8632',17);
 at(242,Y-28,.49,()=>{
 P([[-39,-22],[4,-33],[60,-23],[70,23],[4,33],[-39,22]],'#481526',4);
 P([[-31,-14],[4,-23],[42,-14],[42,14],[4,23],[-31,14]],'#be4b30',3);
 shine([[-19,0],[29,0]],'#ff802f',9);
 bolt(50,0,20);
 at(64,0,.1*Math.sin(t*2),()=>{
 P([[-8,-19],[18,-25],[35,-15],[32,19],[15,26],[-7,17]],steel(g,-24,26,'#722532','#e16943'),4);
 for(let j=0;j<4;j++)at(25,-15+j*10,(j-1.5)*.11,()=>{
 const l=[16,22,20,13][j];
 L([[0,0],[l,0],[l+5,6]],ink,12);L([[0,0],[l,0],[l+5,6]],'#f58048',7);D(l,0,3,'#994741')
 });
 L([[5,-14],[14,-30],[30,-31]],ink,14);L([[5,-14],[14,-30],[30,-31]],'#ef7843',8)
 });
  });
 g.restore();
 }
 for(const side of [-1,1]){
 g.save();g.scale(side,1);
 L([[41,62],[62,180],[116,250]],ink,46);shine([[41,62],[62,180],[116,250]],hot,14);
 L([[65,-81],[94,-171]],steelC,11);R(83,-183,22,22,gold);glow(94,-173,35,hot);
 for(let k=0;k<2;k++){
 at(119,k?9:-81,k?0:-.81,()=>{
 L([[0,0],[39,0]],steelC,11);
 L([[70,-60],[40,-43],[34,0],[40,43],[70,60]],'#b45a57',10);
 })
 }
 L([[0,-206],[48,-230],[57,-269]],'#713338',8);
 const idx=side<0?4:5,a=A(idx);
 let X=158+52*a,Y=369+23*a+5*Math.sin(t*2+side);
 L([[49,221],[105,248],[145,295],[X,Y]],ink,15);
 shine([[49,221],[105,248],[145,295],[X,Y]],'#ff7839',6);
 at(X,Y,.26,()=>{const loc=g.getTransform().transformPoint(new DOMPoint(0,idx===4?0:44));mounts[idx]=[loc.x,loc.y-(mc.omegaPad||0)];
 if(idx===4){
 at(0,0,t*2+(enabled(4)?(sec<.82?sec*sec*22:14.792+(sec-.82)*36):0),()=>{
 const pts=Array.from({length:48},(_,j)=>{const r=j%2?29:38;return [r*Math.cos(j*pi/24),r*Math.sin(j*pi/24)]});
 P(pts,'#c0867e',2);D(0,0,26,ink);bolt(0,0,18)
 });
 L([[-34,0],[-29,-22],[-13,-31],[14,-31],[30,-22],[34,0]],body,10);
 if(a)for(let j=0;j<13;j++){const v=(t*4+j*.22)%1;D((j-6)*v*12,32+v*60,2,gold)}
 }else{
 P([[-28,-11],[-16,-25],[16,-25],[28,-11],[28,17],[-28,17]],body,4);
 R(-23,9,46,6,hot);
 for(const d of [-1,1]){R(d*15-4,17,8,28,'#ffb175');if(a)shine([[d*15,44],[d*27,54],[d*18,64],[d*39,78+12*Math.sin(t*40)]],'#acacff',3)}
 D(0,-3,8,ink);D(0,-3,4,gold)
 }
 });g.restore()
 }
 L([[0,-83],[0,-248]],'#7d3e40',14);
 for(let i=0;i<4;i++)R(-41+i*6,-147-i*13,82-i*12,5,'#79333c');
 R(-11,-257,22,22,hot);glow(0,-246,48,hot);
 L([[-68,191],[-50,79],[-22,175],[17,175],[48,79],[63,191]],'#ff903b',25);
 function tv(w,h){
 const shape=(d)=>[[-w+d,-h+d],[w-d,-h+d],[w*.83-d,h-d],[-w*.83+d,h-d]];
 P(shape(-8),'#542333',5);P(shape(-2),steel(g,-h,h,'#8e3f49','#d17a6a'),3);
 P(shape(8),steel(g,-h,h,'#460312','#100714'),4);
 L([[-w+7,-h+3],[w-7,-h+3]],'#ee9b78',2);
 }
 at(0,221,0,()=>tv(65,44));
 P([[-39,265],[39,265],[45,306],[27,331],[-27,331],[-45,306]],'#4e2331',5);
 for(const d of [-1,1]){L([[28*d,276],[34*d,307],[26*d,325]],'#ba6359',8);bolt(29*d,288,9)}
 D(0,279,6,hot);glow(0,279,19,hot);
 const recoil=action===6?Math.exp(-Math.max(0,(sec%1.6)-.76)*12)*(sec%1.6>.76?1:0):0;
 at(0,352-recoil*11,Math.sin(t*.85)*.065*(1-A(6)),()=>{
 const a=A(6);g.save();g.scale(.67,.64);stationGun(g,t,a,6*recoil,'#ff5135');g.restore();
 for(const d of [-1,1]){L([[d*34,-35],[d*41,7],[d*29,28]],'#842e39',8);L([[d*34,-35],[d*41,7]],'#d16c52',3)}
 if(action===6)anchor(0,85);
 });
  tv(151,95);
 glow(0,11,153,'#f7110b',.85);
 for(const d of [-1,1])for(let j=0;j<3;j++){
 const x=d*[23,66,103][j],y=[20,6,-18][j],w=[41,33,24][j],h=[66,55,42][j]*(1+.035*Math.sin(t*3));
 at(x,y,-d*j*.079,()=>{glow(0,0,56,'#ff3910',.85);R(-w/2,-h/2,w,h,steel(g,-h/2,h/2,'#ff832d','#ffe18e'))})
 }
 g.restore();
 if(training)battleFX(g,sec,muzzle,t);
 g.restore()
}

if(portraitOnly){renderMike(1000);return mc;}
mc.omegaPad=120;mc.height=940+2*mc.omegaPad;
return function(dt,phase,units){
 const surface=[null,combatCanvas,stationCanvas,mc][phase];
 if(!surface||!units.length)return null;
 sim+=dt*1000;
 surface.getContext('2d').clearRect(0,0,surface.width,surface.height);
 if(phase===1){
  const eyes=['mikeEyeF','mikeEyeL'].map(type=>units.find(e=>e.type===type));
  if(!round||round.done){
   const index=randomAttack([0,1,2],round?.index);
   const from=round?liveFrame(patterns[round.index]).pose:eyes.map((e,i)=>e?[(e.x-A.x)*width/A.w,(e.y-A.y)*height/A.h,patterns[index].start[i][2]]:patterns[index].start[i]);
   restartArena(index,false,from);sync(round,surface);
  }
  alive=eyes.map(Boolean);updateArena(sim);drawArena(sim);
  liveFrame(patterns[round.index]).pose.forEach(([x,y],i)=>{if(eyes[i])place(eyes[i],surface,x,y)});
 }else if(phase===2){
  if(!stationPlayer){resetStationPlayer();sync(stationPlayer,surface)}
  if(!stationShot&&sim>=wait)startStationShot(lastStation=randomAttack(['fan','ring','spin'],lastStation));
  place(units[0],surface,stationLayout.x,stationLayout.y);blockPlayer(P);
  const shot=stationShot;drawStation(sim);if(shot&&!stationShot)wait=sim+530;
 }else{
  if(!training)startMike(randomAttack(sequence),true,true);
  place(units[0],surface,720,270+4.41*Math.sin(sim*.0018));blockPlayer(P);renderMike(sim);
 }
 return surface;
}
}
function makeTroops(){
const document=globalThis.document.createElement('div'),addEventListener=()=>{},window={addEventListener};
 document.createElement=t=>globalThis.document.createElement(t);
 document.innerHTML="<main><h1>Мир архитекторов · Гнев сущностей</h1><p id=\"description\"></p><nav id=\"roster\" aria-label=\"Выбор врага\"></nav>\n<canvas width=\"1000\" height=\"560\" aria-label=\"Этюд врагов Мира архитекторов\"></canvas>\n<div class=\"controls\" id=\"poses\" aria-label=\"Поза спрайта\"><button data-pose=\"hidden\" hidden>Маскировка</button><button data-pose=\"idle\">Покой</button><button data-pose=\"walk\" hidden>Ходьба</button><button data-pose=\"charge\">Подготовка</button><button data-pose=\"strike\">Атака</button><button data-pose=\"throw\" hidden>Бросок топора</button></div>\n<div class=\"controls\" id=\"mech-actions\" hidden aria-label=\"Режим меха\">\n<button data-mech=\"0\" aria-pressed=\"true\">Кулаки</button><button data-mech=\"1\" aria-pressed=\"false\">Огнемёт</button><button data-mech=\"2\" aria-pressed=\"false\">Лазер</button>\n</div>\n<div id=\"general-controls\" hidden><label for=\"general-allies\">Союзников в комнате</label> <input id=\"general-allies\" type=\"range\" min=\"0\" max=\"7\" value=\"4\"> <output id=\"general-count\" for=\"general-allies\">4</output></div>\n<div class=\"controls\"><button id=\"inspect\">Осмотр</button><button id=\"compare\" aria-pressed=\"false\">Спрайты из игры</button><button id=\"fight\">Тест атаки</button><button id=\"support\" hidden>Тест поддержки</button><button id=\"wave\">Все враги</button></div>\n<p id=\"status\" aria-live=\"polite\"></p><p>В бою: WASD или стрелки — движение, ЛКМ — выстрел, R — перезапуск. На сенсорном экране веди пальцем, чтобы двигаться и стрелять.</p></main>\n";
'use strict';
const roster=[
 {name:'Стрелок',form:'Стрелок с лазерной пушкой',hp:100,speed:105,reach:340,wind:.49,cool:1.22,desc:'Выпускает две серии по три лазера. Между сериями берёт игрока на прицел заново.'},
 {name:'Турельщик',form:'Осадный танк',hp:155,speed:50,reach:434,wind:1.15,cool:2.12,desc:'Основная пушка копит заряд и выпускает взрывной снаряд. Малая пушка на корме ведёт огонь очередями, в том числе во время зарядки основной.'},
 {name:'Пила',form:'Пила Архитекторов',hp:96,speed:145,reach:276,wind:.62,cool:2.55,desc:'Вращается и стреляет на ходу. Перед рывком быстро раскручивается и помечает траекторию. Попадание рывком отнимает 30 здоровья.'},
 {name:'Мех Архитектора',form:'Четырёхрукий мех',hp:260,speed:89,reach:174,desc:'Бьёт левым, правым и обоими кулаками, дважды проводит огнём по дуге, затем сводит парные лазеры к центру.'},
 {name:'Капкан',form:'Капкан Архитекторов',hp:85,reach:82,wind:.58,cool:1.65,desc:'Напольная ловушка. При приближении раскрывает челюсти и подсвечивает зону захвата. Если остаться внутри, капкан наносит урон и на миг удерживает игрока.'},
 {name:'Паук-мимик',form:'Механический паук-мимик',hp:116,speed:158,reach:380,wind:.54,cool:1.24,desc:'Прячется в груде металлолома. Подойди ближе, и паук выпрыгнет из засады. Затем он преследует игрока, кусает вблизи и выпускает три металлических шипа веером издалека.'},
 {name:'Заряд-мобиль',form:'Заряд-мобиль Архитекторов',hp:124,speed:96,reach:332,wind:.66,cool:1.62,desc:'Ремонтирует ближайших союзников и на 25% ускоряет их движение и атаки. Когда рядом никого нет, помечает точку и бьёт по ней молнией.'},
 {name:'Генерал',form:'Генерал Архитекторов',hp:184,speed:112,reach:100,damage:18,cool:1.12,desc:'Рубит двулезвийным топором вблизи и бросает его по дуге издалека. Топор опасен в обе стороны и возвращается в руку. Чем меньше у Генерала союзников, тем он быстрее и сильнее. Идея Tretemm.'},
];
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d');
const W=canvas.width,H=canvas.height,TAU=Math.PI*2;
const ink='#0c1020',edge='#8993c4',metal='#43486c',dark='#262946',bright='#bcc4ed',red='#fa6f7e',gold='#ffb284';
const keys=new Set(),pointer={x:500,y:280,held:false,touch:false};
const ui={description:document.querySelector('#description'),status:document.querySelector('#status')};
let selected=0,mode='inspect',player,enemies,shots,effects,clock=0,last=performance.now(),message='';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function polygon(points,fill,stroke=ink,width=2.5){
 g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function rect(x,y,w,h,fill,stroke=ink){polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,stroke)}
function oval(x,y,rx,ry,c){g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=c;g.fill()}
function line(x,y,a,b,color,width){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=color;g.lineWidth=width;g.stroke()}
let showOriginal=false,previewPose='idle',previewAttack=0,compareSmall=false,generalPreviewStart=0;
const generalSlider=document.querySelector('#general-allies');
const generalCount=document.querySelector('#general-count');
generalSlider.oninput=()=>{generalCount.textContent=generalSlider.value;};
const mechButtons=[...document.querySelectorAll('#mech-actions button')];
for(const button of mechButtons)button.onclick=()=>{
 previewAttack=Number(button.dataset.mech);
 for(const option of mechButtons)option.setAttribute('aria-pressed',String(option===button));
};
const poseButtons=[...document.querySelectorAll('#poses button')];
for(const button of poseButtons)button.onclick=()=>{
 previewPose=button.dataset.pose;
 if(selected===generalIndex&&(previewPose==='strike'||previewPose==='throw'))generalPreviewStart=clock;
 for(const option of poseButtons)option.setAttribute('aria-pressed',String(option===button));
};
const originalShape={"gunner":[-46,-141,166,198,"<g transform=\"scale(-1 1)\"><path d=\"M5 -19 H24 L27 34 35 43 V51 H9 L5 40Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M8 6 H23 L26 32 11 34Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M10 9 H21 M13 25 H22\" fill=\"none\" stroke=\"#627184\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><g transform=\"scale(1 1)\"><path d=\"M5 -19 H24 L27 34 35 43 V51 H9 L5 40Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M8 6 H23 L26 32 11 34Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M10 9 H21 M13 25 H22\" fill=\"none\" stroke=\"#627184\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><path d=\"M-27 -78 L-11 -83 H11 L28 -77 25 -34 14 -16 H-15 L-23 -34Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-34 -80 L-20 -80 0 -68 23 -81 35 -79 36 -69 0 -56 -35 -69Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-31 -75 L0 -63 31 -75 M-12 -55 L-7 -28 M12 -55 L7 -28\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-31 -75 L0 -63 31 -75 M-12 -55 L-7 -28 M12 -55 L7 -28\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-31 -75 L0 -63 31 -75 M-12 -55 L-7 -28 M12 -55 L7 -28\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"-6\" y=\"-59\" width=\"12\" height=\"28\" fill=\"#111922\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-2\" y=\"-45\" width=\"4\" height=\"4\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-12 -97 L-31 -110 -41 -133 -35 -137 -24 -116 -5 -107Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 -104 L23 -116 28 -134 33 -133 31 -115 21 -100Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-23 -112 L-12 -121 H14 L27 -111 24 -87 11 -76 -10 -82 -21 -94Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-19 -111 L-12 -117 -9 -90 4 -81 -10 -85 -17 -95Z\" fill=\"#3e4b5a\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-10 -113 H15 L23 -106 20 -90 10 -82 -4 -89Z\" fill=\"#19222e\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"-18\" y=\"-100\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M21 -75 L31 -75 39 -52 35 -43 28 -47 24 -58 17 -69Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M29 -70 L35 -53\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M9 -59 H25 L38 -64 H63 L71 -61 H89 L94 -58 H111 L115 -54 V-49 L110 -46 H83 L78 -42 H48 L42 -46 H37 L33 -32 H24 L26 -47 H19 L9 -49Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M35 -60 H64 L71 -57 H84 V-47 H72 L66 -44 H43 L35 -48Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M43 -55 H70 L74 -51 H43Z\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"88\" y=\"-55\" width=\"19\" height=\"5\" fill=\"#15202b\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"108\" y=\"-57\" width=\"7\" height=\"10\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"2\"/><rect x=\"46\" y=\"-59\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"74\" y=\"-50\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M29 -51 L35 -50 37 -45 34 -38 28 -39 25 -44Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M28 -46 L33 -44\" fill=\"none\" stroke=\"#3e4b5a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M-29 -75 L-19 -71 -19 -52 -10 -43 12 -39 49 -44 53 -39 48 -33 13 -29 -15 -32 -28 -45 -35 -65Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-29 -67 L-24 -48 -14 -38 11 -34 42 -38\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M46 -42 L53 -48 62 -47 64 -43 61 -37 52 -34 47 -36Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M54 -44 L59 -43 M53 -40 L59 -39\" fill=\"none\" stroke=\"#3e4b5a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>"],"turret":[-105,-162,220,235,"<g transform=\"translate(0 6) scale(.74 .68)\"><path d=\"M-90 27 L-77 16 H83 L101 29 V52 L89 65 H-80 L-96 52 V36Z\" fill=\"#131923\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-83 34 L-72 24 H80 L93 34 V49 L85 57 H-78 L-88 47 V37Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-74 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-67\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-46 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-39\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-18 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-11\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M10 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"17\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M38 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"45\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M66 32 h17 l5 8 -5 9 h-17 l-5 -9Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"73\" y=\"38\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-74 60 H83\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><path d=\"M-69 -26 L-70 -55 -60 -62 -46 -62 -40 -35 30 -35 37 -24Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-64 -52 H-52 L-47 -31 H-60Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-62 -54 H-52\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-33 -104 L-23 -102 -17 -81 18 -74 17 -66 -23 -70 -30 -75 -38 -98Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-23 -97 L-18 -79 15 -72\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-49 -117 H-35 V-106 H-49Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-58 -105 L-49 -111 H-34 L-25 -103 -28 -67 -32 -34 H-56 L-61 -68Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-51 -103 L-41 -97 -32 -103 -34 -75 -42 -65 -49 -75Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-55 -103 L-41 -96 -29 -103 M-41 -93 V-77\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-55 -103 L-41 -96 -29 -103 M-41 -93 V-77\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-55 -103 L-41 -96 -29 -103 M-41 -93 V-77\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M-53 -71 H-34 M-53 -64 H-35\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"-44\" y=\"-55\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-51 -134 L-59 -143 -64 -157 -59 -159 -52 -145 -44 -138Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-32 -137 L-24 -145 -21 -158 -16 -156 -19 -141 -26 -133Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-56 -141 H-29 L-22 -134 -25 -114 H-51 L-56 -122Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-52 -138 H-48 V-117 H-51 L-54 -123Z\" fill=\"#3e4b5a\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-45\" y=\"-137\" width=\"16\" height=\"19\" fill=\"#1a202a\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-46 -134 L-38 -119 M-38 -136 V-119 M-29 -134 L-38 -119\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M-46 -134 L-38 -119 M-38 -136 V-119 M-29 -134 L-38 -119\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"-54\" y=\"-132\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M-8 -33 L-1 -63 M14 -33 L25 -70\" fill=\"none\" stroke=\"#627184\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M-7 -66 L5 -65 4 -59 -8 -60Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M19 -73 L30 -72 29 -66 18 -67Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-57 -103 L-48 -101 -47 -89 -46 -78 -40 -75 -12 -70 -8 -64 -14 -59 -43 -63 -54 -69 -59 -78 -62 -94Z\" fill=\"#566778\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-57 -96 L-54 -79 -50 -71 M-42 -71 L-16 -66\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-14 -71 L-8 -72 0 -68 2 -63 -3 -58 -12 -60 -16 -64Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M18 -76 L25 -77 31 -73 31 -68 27 -65 18 -67 15 -71Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"scale(.76 .87)\"><path d=\"M-99 10 L-73 -34 -53 -27 32 -28 52 -39 94 -24 109 0 97 26 -80 31Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-91 9 L-68 -24 -51 -18 31 -20 54 -30 87 -18 99 -1 90 15 -79 22Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-93 10 L-77 21 87 15 96 5\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g transform=\"translate(-56 1)\"><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"translate(-33 1)\"><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"translate(-10 1)\"><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-4 -10 L9 0 -4 11\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><rect x=\"-74\" y=\"12\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"79\" y=\"6\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-86\" y=\"14\" width=\"17\" height=\"5\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"75\" y=\"16\" width=\"17\" height=\"5\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/></g>"],"turretGun":[35,-55,136,43,"<path d=\"M40 -28 L48 -40 H65 L74 -28 68 -17 H43Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M53 -39 L68 -46 146 -50 155 -46 155 -36 147 -31 64 -28 53 -31Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M66 -41 L144 -45\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M146 -50 H161 L166 -45 V-36 L161 -30 H146Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"149\" y=\"-46\" width=\"2\" height=\"12\" fill=\"#bbdf82\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"154\" y=\"-46\" width=\"2\" height=\"12\" fill=\"#bbdf82\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"159\" y=\"-46\" width=\"2\" height=\"12\" fill=\"#bbdf82\" stroke=\"none\" stroke-width=\"2\"/>"],"saw":[-98,-98,196,196,"<g transform=\"rotate(0)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(45)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(90)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(135)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(180)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(225)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(270)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(315)\"><path d=\"M-13 -15 L-16 -54 -8 -79 0 -94 10 -75 15 -50 10 -15Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -51 L0 -85 7 -70 0 -38 -7 -26Z\" fill=\"#768698\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -11 V-60\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/></g><path d=\"M0 -30 L22 -22 30 0 22 22 0 30 -22 22 -30 0 -22 -22Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -21 L19 -8 19 8 0 21 -19 8 -19 -8Z\" fill=\"#563034\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-2\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#ff816a\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-15\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"11\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/>"],"giant":[-68,-141,213,200,"<g transform=\"translate(-3 0) scale(-.94 1)\"><path d=\"M7 -29 H39 V34 L48 41 V54 H3 V41 L7 34Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 -23 H33 V4 H13Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 11 H33 V34 L29 39 H13Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M16 17 H31 M16 27 H31 M10 47 H41\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"32\" y=\"45\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><g transform=\"translate(1 0)\"><path d=\"M7 -29 H39 V34 L48 41 V54 H3 V41 L7 34Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 -23 H33 V4 H13Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 11 H33 V34 L29 39 H13Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M16 17 H31 M16 27 H31 M10 47 H41\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"32\" y=\"45\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><path d=\"M36 -84 L53 -87 85 -59 119 -70 127 -52 84 -38 74 -40 43 -62Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M48 -81 L79 -54 87 -49 115 -60 118 -54 84 -43 77 -45 46 -71Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M54 -75 L84 -50 113 -60\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g transform=\"translate(126 -63) rotate(-17)\"><path d=\"M-13 -10 L-5 -15 8 -14 15 -7 14 7 7 13 H-7 L-15 6Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-9 -7 L-3 -11 7 -10 11 -5 10 1 H-8Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-3 -10 V-3 M3 -10 V-3 M8 -8 V-3\" fill=\"none\" stroke=\"#24303d\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></g><g transform=\"translate(-4 0) scale(.85 1)\"><path d=\"M-49 -79 L-30 -89 H30 L49 -79 53 -57 43 -35 28 -17 19 -12 H-19 L-28 -17 -43 -35 -53 -57Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-45 -76 L-29 -83 0 -73 29 -83 45 -76 47 -61 28 -48 0 -56 -28 -48 -47 -61Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-42 -71 L0 -58 42 -71\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-42 -71 L0 -58 42 -71\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-42 -71 L0 -58 42 -71\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M-31 -45 L-14 -49 -5 -42 -8 -23 H-23Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M31 -45 L14 -49 5 -42 8 -23 H23Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-25 -42 L-17 -27 M25 -42 L17 -27\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-25 -42 L-17 -27 M25 -42 L17 -27\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-25 -42 L-17 -27 M25 -42 L17 -27\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M-25 -19 H25 L21 -11 H-21Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-2\" y=\"-17\" width=\"4\" height=\"4\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/></g><path d=\"M29 -82 L43 -96 64 -92 76 -81 71 -65 53 -59 39 -65Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M39 -85 L47 -91 63 -87 70 -80 65 -75 49 -77Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"64\" y=\"-74\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><g transform=\"translate(0 0) scale(.9 1)\"><path d=\"M-12 -97 L-31 -110 -41 -133 -35 -137 -24 -116 -5 -107Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M13 -104 L23 -116 28 -134 33 -133 31 -115 21 -100Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-23 -112 L-12 -121 H14 L27 -111 24 -87 11 -76 -10 -82 -21 -94Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-19 -111 L-12 -117 -9 -90 4 -81 -10 -85 -17 -95Z\" fill=\"#3e4b5a\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-10 -113 H15 L23 -106 20 -90 10 -82 -4 -89Z\" fill=\"#19222e\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-3 -108 L11 -91 19 -107 M9 -111 L11 -91\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"-18\" y=\"-100\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><path d=\"M-48 -83 L-30 -77 -34 -48 -15 -67 -2 -53 -33 -25 -48 -30 -56 -39Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-46 -75 L-36 -72 -41 -45 -35 -38 -16 -60 -8 -54 -33 -31 -47 -36 -51 -42Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-45 -71 L-49 -44 -38 -36 -18 -54\" fill=\"none\" stroke=\"#627184\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g transform=\"translate(-8 -63) rotate(34)\"><path d=\"M-13 -10 L-5 -15 8 -14 15 -7 14 7 7 13 H-7 L-15 6Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-9 -7 L-3 -11 7 -10 11 -5 10 1 H-8Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-3 -10 V-3 M3 -10 V-3 M8 -8 V-3\" fill=\"none\" stroke=\"#24303d\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></g>"],"miniBody":[-30,-145,60,172,"<path d=\"M-27 -70 L-19 -75 H20 L28 -69 21 -29 9 23 H-9 L-21 -29Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-21 -67 H21 L15 -29 5 16 H-5 L-15 -29Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-18 -62 L-8 -18 0 7 8 -18 18 -62 M0 -66 V5\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-18 -62 L-8 -18 0 7 8 -18 18 -62 M0 -66 V5\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-18 -62 L-8 -18 0 7 8 -18 18 -62 M0 -66 V5\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M-25 -140 L19 -141 25 -135 V-108 L20 -99 12 -93 V-82 H-12 V-93 L-23 -99 -26 -109Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-17 -135 H18 L21 -108 15 -101 H-17Z\" fill=\"#3e4b5a\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-17 -132 H17 V-109 H-17Z\" fill=\"#222936\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -126 L4 -108 15 -126 M3 -130 L4 -108\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-11 -126 L4 -108 15 -126 M3 -130 L4 -108\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-11 -126 L4 -108 15 -126 M3 -130 L4 -108\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><rect x=\"-8\" y=\"-94\" width=\"3\" height=\"10\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-2\" y=\"-94\" width=\"3\" height=\"10\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"4\" y=\"-94\" width=\"3\" height=\"10\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-23\" y=\"-138\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"17\" y=\"-138\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/>"],"miniGun":[13,-87,109,112,"<path d=\"M25 -67 L31 -84 73 -67 81 -57 98 -16 82 -9 63 -52Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M32 -78 L70 -63 77 -54 90 -21 85 -19 66 -55Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(101 -8) rotate(-29)\"><path d=\"M-11 -23 H9 L13 -13 V12 L7 22 H-7 L-13 11 V-14Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-8 -18 H8 V9 H-8Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0 -15 V4\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M0 -15 V4\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0 -15 V4\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/><path d=\"M-9 9 H9 L12 15 8 22 H-8 L-12 15Z\" fill=\"#74343b\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-5 19 H5 V24 H-5Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-4\" y=\"22\" width=\"8\" height=\"3\" fill=\"#ff816a\" stroke=\"none\" stroke-width=\"2\"/></g>"],"miniFire":[-117,-85,96,118,"<path d=\"M-25 -66 L-30 -82 -73 -64 -82 -52 -98 -8 -81 0 -64 -49Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-32 -76 L-70 -60 -77 -49 -88 -15 -82 -12 -67 -51Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(-98 4) rotate(19)\"><path d=\"M-14 -23 H11 L15 -12 V10 L10 18 H-12 L-16 9 V-13Z\" fill=\"#614925\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-11 -20 H8 L11 -13 V6 H-12 V-13Z\" fill=\"#d6a951\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-11\" y=\"-11\" width=\"6\" height=\"15\" fill=\"#ffe09a\" stroke=\"#131923\" stroke-width=\"2\"/><rect x=\"4\" y=\"-11\" width=\"6\" height=\"15\" fill=\"#ffe09a\" stroke=\"#131923\" stroke-width=\"2\"/><path d=\"M-13 7 H12 V14 L8 19 H-9 L-13 14Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-8 17 H8 V24 H-8Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-6\" y=\"21\" width=\"12\" height=\"4\" fill=\"#f6bd5e\" stroke=\"none\" stroke-width=\"2\"/></g>"],"drillPlate":[-51,-21,102,51,"<path d=\"M-48 -10 L-38 -18 H38 L48 -10 V18 L39 26 H-39 L-48 18Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-38 -10 H38 V17 H-38Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-28\" y=\"0\" width=\"12\" height=\"9\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-6\" y=\"0\" width=\"12\" height=\"9\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"16\" y=\"0\" width=\"12\" height=\"9\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-42\" y=\"17\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"38\" y=\"17\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/>"],"drillUp":[-55,-100,110,138,"<g transform=\"translate(0 -50) scale(0.71 1)\"><path d=\"M-46 19 H46 L39 -12 28 -18 H-28 L-39 -12Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-35 -10 H35 L40 8 H-40Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-16 -8 H16 V11 H-16Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-2\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-32\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"28\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><g transform=\"translate(0 -28) scale(0.85 1)\"><path d=\"M-46 19 H46 L39 -12 28 -18 H-28 L-39 -12Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-35 -10 H35 L40 8 H-40Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-16 -8 H16 V11 H-16Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-2\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-32\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"28\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><g transform=\"translate(0 -6) scale(0.99 1)\"><path d=\"M-46 19 H46 L39 -12 28 -18 H-28 L-39 -12Z\" fill=\"#3e4b5a\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-35 -10 H35 L40 8 H-40Z\" fill=\"#627184\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-16 -8 H16 V11 H-16Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"-2\" y=\"-2\" width=\"4\" height=\"4\" fill=\"#eb473f\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"-32\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/><rect x=\"28\" y=\"11\" width=\"4\" height=\"4\" fill=\"#98a4b3\" stroke=\"none\" stroke-width=\"2\"/></g><path d=\"M-30 -78 L-17 -95 0 -82 17 -95 30 -78 22 -64 0 -53 -22 -64Z\" fill=\"#24303d\" stroke=\"#131923\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-16 -73 H16\" fill=\"none\" stroke=\"#7c272a\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M-16 -73 H16\" fill=\"none\" stroke=\"#eb473f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M-16 -73 H16\" fill=\"none\" stroke=\"#ff816a\" stroke-width=\"1\" stroke-linejoin=\"round\"/>"]};
const shooterReference=new Image();
const originals=new Map(Object.entries(originalShape).map(([key,[x,y,w,h,shape]])=>{
 const img=new Image();
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${shape}</svg>`);
 return [key,{img,x,y,w,h}];
}));
function original(key,x=0,y=0,scale=1){
 const entry=originals.get(key);
 if(entry.img.complete&&entry.img.naturalWidth)
   g.drawImage(entry.img,x+entry.x*scale,y+entry.y*scale,entry.w*scale,entry.h*scale);
}
function gameSprite(index,phase){
 if(index===1){original('turret');original('turretGun');}
 else if(index===3&&compareSmall){original('miniFire');original('miniGun');original('miniBody');}
 else original(['gunner','','saw','giant',phase==='idle'?'drillPlate':'drillUp'][index]);
}
const steel='#394758',hot='#ff5850';
function glowLine(points,color=hot,width=3){
 for(let i=1;i<points.length;i++)line(...points[i-1],...points[i],color,width);
}
function saw(t,phase,rotation){
 const fast=phase!=='idle';
 const color=fast?'#ff7858':'#e64b46',glint=fast?'#ffcf9c':'#ff967c';
 g.translate(0,-28);
 if(phase==='strike'){
   g.save();g.rotate(t*6);g.lineWidth=3.5;g.strokeStyle='#ff693f74';
   for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,79,i*TAU/3,i*TAU/3+1.12);g.stroke();}
   g.restore();
 }
 g.rotate(rotation??t*(fast?12:1.9));
 oval(0,0,59,59,'#111a25');
 for(let i=0;i<9;i++){
   g.save();g.rotate(i*TAU/9);
   facet([[-20,-44],[-22,-55],[-11,-64],[5,-67],[18,-75],[19,-63],[11,-51],[19,-44],[12,-34],[-12,-35]],'#41566b');
   facet([[-18,-55],[-8,-62],[7,-65],[16,-71],[15,-63],[6,-57],[-7,-53]],'#91a8ba');
   polygon([[2,-53],[12,-55],[9,-44],[0,-39],[-7,-41]],'#2a3c4e');
   line(-9,-54,-2,-55,'#263746',2.2);
   g.restore();
 }
 oval(0,0,49,49,'#0e1925');
 oval(0,0,45,45,'#2c4154');
 oval(0,0,34,34,'#152231');
 for(let i=0;i<3;i++){
   g.save();g.rotate(i*TAU/3);
   facet([[-15,-33],[-13,-42],[0,-47],[13,-42],[15,-33],[7,-27],[-7,-27]],'#50687e');
   facet([[-8,-34],[-8,-40],[0,-43],[8,-40],[8,-34]],'#162734');
   polygon([[-5,-38],[5,-38],[0,-33]],color,null);
   line(-3,-38,3,-38,glint,1);
   for(const side of [-1,1])oval(side*19,-34,2,2,'#9bafbf');
   g.restore();
 }
 facet([[0,-28],[24,-15],[25,13],[0,28],[-25,13],[-24,-15]],'#31485d');
 facet([[0,-22],[19,-11],[19,10],[0,22],[-19,10],[-19,-11]],'#111e2a');
 polygon([[-14,-8],[14,-8],[0,16]],'#5a282c',color,2.4);
 polygon([[-9,-5],[9,-5],[0,10]],color,null);
 line(-7,-5,7,-5,glint,1.3);
}
const graphite='#171f2c',shadowMetal='#293748',alloy='#485b70',highlight='#8196aa',redCore='#e54b48',emberCore='#ff9d80';
function facet(points,fill=alloy){polygon(points,fill,'#101823',3.2)}
function strut(ax,ay,bx,by,width,color=shadowMetal){
 line(ax,ay,bx,by,'#101823',width+5);line(ax,ay,bx,by,color,width);
 line(ax,ay-2,bx,by-2,highlight,1.3);
}
function hinge(x,y,r){
 oval(x,y,r+1,r+1,'#101823');
 oval(x,y,r,r,shadowMetal);oval(x,y,r*.48,r*.48,highlight);
}
function vent(x,y,length=10,count=3){
 for(let i=0;i<count;i++)line(x,y+i*4,x+length,y+i*4,graphite,1.4);
}
function mark(points){
 glowLine(points,'#5c252c',6);glowLine(points,redCore,3.3);glowLine(points,emberCore,.85);
}
function helm(x,y,scale=1,wide=1){
 g.save();g.translate(x,y);g.scale(scale*wide,scale);
 facet([[-16,-11],[-25,-19],[-31,-35],[-24,-38],[-14,-24],[-6,-17]],steel);
 facet([[13,-16],[21,-23],[26,-39],[32,-37],[29,-21],[19,-9]],steel);
 facet([[-23,-16],[-13,-26],[12,-26],[24,-14],[23,8],[10,22],[-10,22],[-22,10]],shadowMetal);
 facet([[-20,-13],[-12,-22],[-8,13],[-17,6]],alloy);
 facet([[-12,-17],[14,-17],[20,-10],[16,7],[6,15],[-8,10],[-14,0]],graphite);
 mark([[-9,-9],[3,6],[13,-9]]);mark([[1,-12],[3,6]]);
 line(-16,10,-13,11,highlight,2);
 g.restore();
}
function shooterPose(aim,phase){
 return {
   x:34-(phase==='strike'?4:0),y:-50,
   angle:clamp(aim,-1.04,1.04)+(phase==='strike'?-.025:0),
 };
}
function shooterPoint(pose,x,y){
 const c=Math.cos(pose.angle),s=Math.sin(pose.angle);
 return [pose.x+x*c-y*s,pose.y+x*s+y*c];
}
function trooper(t,aim,phase){
 const firing=phase==='strike', pose=shooterPose(aim,phase);
 const rearGrip=shooterPoint(pose,9,12),frontGrip=shooterPoint(pose,55,10);
 const black='#14171e', charcoal='#292e38', armor='#3e4857', bevel='#6b7889', fire='#f3343a';
 const step=phase==='idle'?Math.sin(t*5)*1.5:0;
 function stripe(ax,ay,bx,by,w=3){
   line(ax,ay,bx,by,'#4c2029',w+1.6);
   line(ax,ay,bx,by,fire,w);
 }
 function armPanel(x,y,u,v,shoulderWidth,wristWidth,isFront){
   const width=Math.hypot(u-x,v-y)||1;
   const dx=(u-x)/width,dy=(v-y)/width,nx=-dy,ny=dx;
   const point=(fraction,offset)=>[x+(u-x)*fraction+nx*offset,y+(v-y)*fraction+ny*offset];
   facet([point(0,-shoulderWidth),point(.88,-wristWidth),point(1,-wristWidth*.58),
     point(1,wristWidth*.68),point(.17,shoulderWidth)],isFront?armor:charcoal);
   glowLine([point(.13,-shoulderWidth+.9),point(.82,-wristWidth+.9)],bevel,1);
   stripe(...point(.23,0),...point(.78,0),isFront?3.5:2.8);
 }
 function hand(x,y,support=false){
   g.save();g.translate(x,y);g.rotate(pose.angle);
   const shape=support?[[-7,5],[-8,-3],[-3,-8],[3,-9],[9,-5],[9,3],[4,8],[-3,8]]
     :[[-9,-2],[-4,-8],[3,-9],[9,-5],[9,4],[4,8],[-7,6]];
   facet(shape,support?'#586779':armor);
   for(let i=0;i<3;i++)line(0+i*2.2,-6+i,2+i*2.2,-1+i,black,1.1);
   line(-5,3,1,5,bevel,1.3);g.restore();
 }
 // The support arm stays visibly connected from the right shoulder to the fore-end.
 armPanel(25,-79,36,-54,7.2,5.3,false);
 hinge(36,-54,5);
 armPanel(36,-54,...frontGrip,6.1,4.6,false);
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   const n=side*step;
   facet([[3,-25],[14,-25],[21,-4],[20,3],[7,2],[5,-9]],charcoal);
   facet([[7,-23],[13,-22],[18,-6],[9,-6]],armor);
   for(let i=0;i<5;i++)stripe(8+i*.42,-20+i*3.1,14+i*.65,-18+i*3.1,1.65);
   facet([[7,2],[20,1],[21,19+n],[9,19+n]],charcoal);
   line(18,5,19,15+n,bevel,1.1);
   stripe(7,1,20,0,3.6);
   facet([[8,16+n],[21,16+n],[30,20+n],[29,25+n],[8,25+n]],black);
   line(12,19+n,23,20+n,armor,1.2);g.restore();
 }
 // Straight torso and glowing hourglass motifs from the reference.
 facet([[-27,-80],[-15,-88],[15,-88],[27,-79],[20,-58],[14,-25],[-13,-25],[-19,-60]],black);
 facet([[-19,-79],[-10,-83],[-4,-62],[-7,-37],[-11,-30],[-15,-53]],charcoal);
 facet([[5,-81],[14,-83],[19,-78],[15,-51],[9,-31],[6,-41]],charcoal);
 facet([[-7,-77],[7,-77],[5,-55],[0,-47],[-5,-55]],armor);
 stripe(-15,-76,-10,-52,3.5);stripe(14,-76,10,-52,3.5);
 stripe(-7,-83,8,-83,3.4);
 facet([[-11,-53],[11,-53],[10,-44],[-10,-44]],charcoal);
 rect(-6,-51,12,5,fire,null);
 stripe(-7,-31,7,-31,3.4);
 facet([[-15,-29],[15,-29],[16,-22],[-15,-22]],charcoal);
 rect(-13,-27.5,26,4.4,fire,null);
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   g.save();g.translate(0,-8);
   facet([[9,-115],[18,-128],[21,-145],[26,-145],[24,-127],[17,-111]],charcoal);
   facet([[11,-114],[27,-128],[36,-152],[42,-150],[34,-124],[17,-110]],armor);
   glowLine([[30,-129],[37,-149]],bevel,1.2);
   g.restore();
   facet([[13,-85],[23,-90],[37,-89],[39,-83],[26,-82],[17,-77]],armor);
   glowLine([[17,-82],[26,-86],[36,-85]],fire,4);
   g.restore();
 }
 facet([[-15,-129],[15,-129],[18,-125],[18,-94],[15,-91],[-14,-91],[-17,-95],[-17,-126]],charcoal);
 glowLine([[-13,-126],[13,-126],[15,-123]],bevel,1.25);
 stripe(-5,-118,5,-98,4.7);stripe(5,-121,5,-98,4.7);stripe(15,-118,5,-98,4.7);
 // Keep the grip and ribbed handguard in the same transform as their hands.
 g.save();g.translate(pose.x,pose.y);g.rotate(pose.angle);
 facet([[-23,-6],[-15,-12],[3,-12],[7,-16],[22,-16],[27,-11],[73,-10],[82,-7],[83,5],[74,9],[41,10],[34,7],[18,9],[16,18],[7,18],[4,6],[-21,5]],black);
 facet([[-18,-8],[1,-8],[3,-4],[-17,-2]],armor);
 facet([[6,-12],[20,-12],[25,-7],[38,-7],[38,4],[22,6],[13,2],[6,2]],armor);
 facet([[41,-8],[71,-8],[77,-5],[77,4],[70,7],[41,8]],'#798596');
 for(let i=0;i<7;i++)line(44+i*4,-7,44+i*4,6,black,2);
 rect(76,-5,6,8,charcoal,black);
 line(11,-12,19,-12,bevel,1.3);
 stripe(14,-4,24,-4,2.8);
 if(firing){
   oval(84,0,9,7,'#ff424f76');
   polygon([[83,-3],[91,-5],[102,0],[91,5],[83,3]],'#fff0d4',null);
 }
 g.restore();
 hand(...frontGrip,true);
 // The near arm crosses the body and wraps the rear grip.
 armPanel(-26,-78,-30,-45,8,6.3,true);
 hinge(-30,-45,6.3);
 armPanel(-30,-45,...rearGrip,7.2,5.6,true);
 hand(...rearGrip);
}
function tankGunPose(aim,phase){
 return {x:53-(phase==='strike'?6:0),y:-58,angle:clamp(aim,-.85,.78)};
}
function tankTrack(x,y,phase,t){
 g.save();g.translate(x,y);
 // Links wrap around the end wheels, with separate upper and lower runs.
 facet([[-44,-3],[-39,-17],[-29,-24],[28,-24],[40,-16],[46,-4],[45,11],[36,24],[-33,24],[-43,13]],'#0f1924');
 facet([[-39,-2],[-34,-14],[-26,-19],[27,-19],[36,-12],[41,-2],[40,9],[33,19],[-30,19],[-38,10]],'#3d5366');
 facet([[-32,-1],[-29,-10],[-22,-13],[23,-13],[30,-8],[34,0],[33,8],[27,13],[-27,13],[-33,7]],'#141e29');
 line(-28,-5,29,-5,'#394b5e',5);
 for(let i=0;i<5;i++){
   const u=-28+i*14,r=i===0||i===4?6.6:5.3;
   oval(u,1,r+2,r+2,'#0c1520');oval(u,1,r,r,'#61778a');
   oval(u,1,r*.61,r*.61,'#34495c');oval(u,1,2.05,2.05,'#93a7b7');
 }
 const drift=phase==='idle'?(t*12)%8:0;
 g.save();g.beginPath();g.rect(-31,12,62,11);g.clip();
 for(let i=-5;i<=5;i++){
   const u=i*8+drift;line(u,14,u+2,22,'#16232f',2.8);line(u+2,15,u+4,20,'#8195a7',1.1);
 }
 g.restore();
 for(const [a,b,c,d] of [[-42,0,-35,0],[-39,10,-33,7],[-34,18,-30,13],[41,0,34,0],[39,10,33,7],[34,18,29,13]])
   line(a,b,c,d,'#8195a7',1.5);
 glowLine([[-34,-14],[-26,-19],[27,-19],[36,-12]],'#5f788c',1.35);
 g.restore();
}
const rearTankMount={x:-71,y:-65,length:36};
function drawTankRear(angle,firing){
 const {x,y,length}=rearTankMount;
 facet([[x-15,y+14],[x-11,y+4],[x+10,y+4],[x+17,y+14],[x+10,y+20],[x-10,y+20]],'#2a4051');
 g.save();g.translate(x,y);g.rotate(angle);
 const recoil=firing?3:0;
 facet([[-12,-7],[-7,-11],[8,-10],[14,-6],[13,7],[5,11],[-8,10],[-13,4]],'#344f63');
 glowLine([[-9,-6],[-5,-8],[6,-7]],'#90a7b9',1.25);
 facet([[9-recoil,-5],[30-recoil,-5],[32-recoil,-2],[32-recoil,4],[9-recoil,5]],'#5a7388');
 facet([[29-recoil,-7],[length-recoil,-7],[length-recoil,7],[29-recoil,7]],'#203747');
 line(15-recoil,-2,27-recoil,-2,'#9babb8',1.4);
 line(-7,1,1,1,'#eaa254',2);
 if(firing)polygon([[33,-3],[43,-6],[40,-1],[49,0],[40,3],[43,6],[33,3]],'#ffd390',null);
 g.restore();
}
function newTank(t,aim,phase,rig){
 const firing=phase==='strike',charging=phase==='charge',pose=tankGunPose(aim,phase);
 const power=charging?(rig?.power??.8):0;
 const outer='#182531',steelBlue='#405469',upper='#5b7086',lip='#849aae',recess='#192a3a';
 const signal=charging?'#ffd0a3':redCore;
 tankTrack(-60,23,phase,t);
 tankTrack(62,27,phase,t);

 // A single sloping hull spans the track housings.
 facet([[-106,-13],[-96,-32],[-72,-53],[-38,-62],[39,-62],[76,-49],[99,-28],[109,-10],[95,10],[63,21],[-69,21],[-95,10]],outer);
 facet([[-103,-13],[-93,-30],[-68,-50],[-36,-57],[39,-57],[72,-46],[94,-28],[104,-11],[79,2],[-79,2]],steelBlue);
 facet([[-88,-31],[-67,-46],[-39,-52],[41,-52],[68,-43],[81,-32],[55,-21],[-61,-22]],upper);
 glowLine([[-85,-31],[-66,-44],[-39,-50],[40,-50],[68,-41]],lip,1.3);
 facet([[-98,-14],[-84,-26],[-49,-24],[-37,-7],[-50,2],[-83,4]],'#344959');
 facet([[42,-7],[53,-24],[80,-26],[99,-13],[87,4],[53,5]],'#344959');

 // Fender slopes cover the upper runs of the treads.
 facet([[-106,-13],[-89,-19],[-48,-18],[-38,-8],[-43,8],[-62,13],[-90,11],[-103,2]],'#4e6579');
 facet([[42,-10],[56,-20],[88,-21],[109,-10],[105,3],[90,12],[64,15],[47,9]],'#4e6579');
 glowLine([[-103,-10],[-90,-16],[-51,-15],[-41,-8]],lip,1.25);
 glowLine([[46,-9],[57,-17],[86,-18],[104,-9]],lip,1.25);
 facet([[-36,-18],[39,-18],[46,1],[32,15],[-29,15],[-47,5]],steelBlue);
 facet([[-30,-13],[32,-13],[36,-4],[23,8],[-23,8],[-37,0]],'#293d4e');
 vent(-26,-7,18,3);vent(10,-7,18,3);
 facet([[-9,-7],[10,-7],[11,2],[8,5],[-8,5],[-12,1]],recess);
 line(-5,-1,6,-1,signal,2.6);
 mark([[-88,-7],[-78,-12],[-60,-11],[-53,-4]]);
 mark([[54,-4],[62,-12],[80,-13],[89,-8]]);
 for(const [x,y] of [[-95,-6],[-54,6],[56,7],[96,-6]])oval(x,y,2,2,lip);

 // The gun trunnion sits low on the rotating deck, behind the shoulder of the armor.
 facet([[-50,-48],[-34,-62],[38,-64],[70,-55],[79,-44],[70,-36],[-43,-36]],'#233547');
 facet([[-44,-58],[-35,-65],[40,-66],[67,-59],[70,-51],[56,-47],[-42,-47]],'#4f667c');
 facet([[37,-60],[44,-69],[60,-70],[70,-63],[72,-51],[65,-45],[45,-46],[38,-53]],recess);
 hinge(53,-59,9);

 const glass=[[-33,-68],[-33,-110],[-21,-128],[21,-128],[34,-111],[36,-72],[23,-64],[-22,-64]];
 facet([[-40,-66],[-39,-112],[-26,-135],[25,-135],[40,-113],[43,-69],[27,-56],[-26,-56]],outer);
 polygon(glass,'#0f2436',null);
 g.save();
 g.beginPath();glass.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 // Seated upper body behind the windshield, with the lower body below the dash.
 facet([[-25,-66],[-24,-77],[-16,-84],[-6,-85],[8,-85],[18,-83],[25,-76],[27,-66]],'#253745');
 facet([[-23,-76],[-17,-81],[-12,-79],[-13,-72],[-22,-71]],'#566d81');
 facet([[13,-79],[18,-81],[24,-76],[23,-71],[15,-71]],'#566d81');
 facet([[-8,-88],[8,-88],[8,-78],[-8,-78]],recess);
 facet([[-12,-78],[12,-78],[8,-68],[-8,-68]],'#354b5c');
 mark([[-9,-76],[0,-72],[9,-76]]);
 helm(0,-96,.76,.96);
 g.restore();
 const glassTone=g.createLinearGradient(-25,-128,26,-64);
 glassTone.addColorStop(0,'rgba(129,208,237,.27)');
 glassTone.addColorStop(.55,'rgba(83,161,191,.06)');
 glassTone.addColorStop(1,'rgba(108,188,212,.26)');
 polygon(glass,glassTone,null);
 polygon([[-29,-108],[-19,-124],[-14,-124],[-24,-106],[-29,-101]],'#c6edff45',null);
 polygon([[20,-123],[30,-110],[31,-104],[24,-111]],'#c6edff45',null);
 glowLine([[-35,-110],[-23,-132],[22,-132],[37,-111],[39,-72]],'#a9bdce',1.8);
 facet([[-35,-73],[-20,-65],[22,-65],[37,-73],[38,-63],[25,-55],[-24,-55],[-37,-64]],recess);
 glowLine([[-31,-70],[-20,-64],[23,-64],[32,-69]],lip,1.1);
 line(-8,-59,8,-59,charging?emberCore:redCore,2.2);
 drawTankRear(rig?.rearPitch??-.23,rig?.rearFlash>0);

 // Machined barrel with a recoil sleeve, visible cooling fins and insulated muzzle.
 g.save();g.translate(pose.x,pose.y);g.rotate(pose.angle);
 facet([[-16,-12],[-8,-23],[13,-26],[30,-24],[41,-19],[42,-4],[32,5],[6,10],[-10,6]],recess);
 facet([[-11,-13],[-4,-20],[14,-23],[27,-20],[27,-14],[10,-11],[-7,-9]],upper);
 for(let i=0;i<4;i++)line(3+i*5,-8,6+i*5,-2,'#0e1a25',2);
 facet([[32,-18],[66,-20],[78,-17],[80,-6],[66,-2],[35,-4]],steelBlue);
 facet([[36,-17],[66,-18],[72,-15],[67,-13],[37,-13]],lip);
 facet([[34,-19],[43,-20],[48,-15],[47,-6],[42,-3],[33,-4]],outer);
 facet([[70,-22],[80,-22],[87,-18],[87,-5],[78,-1],[70,-2]],outer);
 facet([[78,-21],[93,-21],[100,-17],[100,-5],[92,-1],[79,-2]],steelBlue);
 facet([[96,-22],[104,-20],[108,-16],[108,-7],[103,-3],[95,-4]],recess);
 line(51,-10,66,-11,signal,2.5);
 for(let i=0;i<3;i++)line(85+i*3,-16,85+i*3,-8,power>(i+.25)/3?'#fff0bd':'#afd9c5',1.55);
 if(charging){
   const pulse=3+power*7+Math.sin(t*23)*power;
   oval(107,-11,pulse*1.65,pulse*1.25,'#ff934950');
   oval(107,-11,pulse*.8,pulse*.68,'#ffbf68aa');
 }
 oval(106,-11,2.7,3.5,firing||charging?'#fff3cc':'#334a57');
 if(firing)polygon([[108,-15],[118,-21],[116,-14],[129,-11],[117,-7],[120,1],[108,-7]],emberCore,null);
 g.restore();
}
const mechAttacks=[
 {name:'Кулаки',reach:174,wind:.46,cool:.48,duration:.63},
 {name:'Огнемёт',reach:238,wind:.37,cool:.44,duration:.66},
 {name:'Лазер',reach:540,wind:.51,cool:.55,duration:.59}
];
function mechGun(pitch,attack){
 return {x:attack===1?-88:87,y:attack===1?-114:-117,angle:clamp(pitch,-.92,.82)};
}
function mechMuzzleLength(attack){return attack===1?49:62}
function mechTool(attack,pitch,live,selected){
 const {x,y,angle}=mechGun(pitch,attack);
 const fireTool=attack===1,color=fireTool?'#ffb05a':'#e994ff';
 g.save();g.translate(x,y);g.rotate(selected?angle:fireTool?-2.84:-.24);
 if(fireTool){
   // A narrow round nozzle runs from an insulated chamber with external fuel plumbing.
   facet([[-16,-8],[-9,-13],[8,-13],[15,-8],[16,7],[8,12],[-10,12],[-17,5]],graphite);
   facet([[-10,-8],[6,-9],[10,-5],[8,5],[-8,7]],'#786044');
   vent(-6,-4,11,2);
   facet([[9,-7],[30,-7],[36,-4],[36,4],[29,7],[10,7]],shadowMetal);
   glowLine([[6,8],[17,13],[26,13],[32,6]],'#422e23',5);
   glowLine([[6,8],[17,13],[26,13],[32,6]],'#d59048',2);
   facet([[32,-9],[45,-9],[49,-6],[49,6],[45,10],[33,9]],graphite);
   facet([[34,-6],[47,-5],[47,5],[34,6]],alloy);
   line(35,-5,35,5,color,2);line(40,-5,40,5,color,1.6);
   if(live)oval(48,0,8,7,'#ff93485f');
   oval(48,0,2.3,4,live?'#fff3c1':'#171b24');
 }else{
   // Rear power block, aligned rails and a single focusing lens.
   facet([[-17,-10],[-9,-14],[10,-14],[16,-8],[16,8],[8,13],[-10,12],[-17,6]],graphite);
   facet([[-12,-8],[7,-9],[12,-6],[11,3],[-9,5]],'#595774');
   facet([[12,-7],[42,-7],[49,-4],[49,4],[42,8],[13,8]],shadowMetal);
   for(const side of [-1,1]){
     g.save();g.scale(1,side);
     facet([[17,4],[46,4],[53,8],[50,11],[19,9]],graphite);
     line(22,5,44,6,'#a391c2',1.6);
     g.restore();
   }
   facet([[47,-9],[57,-9],[62,-5],[62,5],[57,9],[47,8]],graphite);
   if(live)oval(59,0,9,10,'#de74ff57');
   oval(59,0,3.5,5.4,live?'#fff3ff':color);oval(60,0,1.5,3.1,live?'#fff':'#704885');
 }
 g.restore();
}
function mechWeaponArm(attack,pitch,phase,selected){
 const side=attack===1?-1:1;
 const {x,y}=mechGun(pitch,attack);
 const shoulderX=side*27,shoulderY=-83,elbowX=side*59,elbowY=attack===1?-132:-137;
 strut(shoulderX,shoulderY,elbowX,elbowY,11,shadowMetal);
 strut(elbowX,elbowY,x,y,10,alloy);
 hinge(elbowX,elbowY,8);
 strut(side*37,-96,side*52,elbowY+4,3,'#8196a8');
 facet([[elbowX-8,elbowY-6],[elbowX,elbowY-11],[elbowX+9,elbowY-6],[elbowX+7,elbowY+2],[elbowX-7,elbowY+2]],'#3a5469');
 const hx=shoulderX*.46+elbowX*.54,hy=shoulderY*.46+elbowY*.54;
 line(shoulderX+side*6,shoulderY-2,hx+side*7,hy-1,graphite,4);
 line(shoulderX+side*6,shoulderY-2,hx+side*7,hy-1,attack===1?'#d69050':'#9b83ae',1.8);
 hinge(x,y,7.8);
 mechTool(attack,pitch,selected&&phase==='strike',selected);
}
function mech(t,pitch,phase,attack=0,rig){
 const warning=phase==='charge',strike=phase==='strike';
 const punching=attack===0&&(warning||strike);
 const firingPhase=strike&&rig&&attack!==0&&!mechWeaponLive(rig)?'charge':phase;
 mechWeaponArm(1,pitch,firingPhase,attack===1);
 mechWeaponArm(2,pitch,firingPhase,attack===2);

 const step=phase==='idle'?Math.sin(t*4)*2:0;
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   strut(18,-33,28,-12,18);hinge(28,-12,9);
   facet([[18,-12],[33,-18],[43,-8],[42,15],[30,23],[13,17],[12,4]],shadowMetal);
   facet([[20,-9],[32,-13],[38,-6],[35,7],[18,11]],alloy);
   facet([[15,12+step*side],[35,12+step*side],[46,20+step*side],[47,28+step*side],[13,28+step*side],[9,22+step*side]],graphite);
   line(16,22+step*side,39,22+step*side,highlight,2);
   mark([[24,-3],[34,-5]]);
   g.restore();
 }
 // Thick chassis around the open, illuminated cockpit.
 facet([[-39,-61],[-42,-83],[-27,-105],[24,-105],[43,-83],[40,-59],[34,-45],[22,-29],[-19,-29],[-34,-42]],graphite);
 facet([[-37,-82],[-25,-100],[23,-100],[38,-81],[33,-62],[23,-58],[-25,-58],[-34,-64]],shadowMetal);
 facet([[-22,-90],[-12,-96],[13,-96],[23,-87],[24,-65],[18,-56],[-20,-56],[-24,-65]],'#1d3547');
 facet([[-16,-64],[-10,-76],[9,-76],[17,-65],[12,-57],[-12,-57]],alloy);
 mark([[-8,-67],[0,-62],[8,-67]]);
 helm(0,-80,.60,1.0);
 polygon([[-20,-88],[-13,-94],[-8,-95],[-17,-79]],'#b0e6f65c',null);
 glowLine([[-23,-67],[-22,-87],[-12,-96],[13,-96],[22,-86]],'#adc7d3',2);
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   facet([[27,-90],[36,-87],[39,-78],[35,-68],[30,-66],[27,-75]],'#526a80');
   glowLine([[30,-86],[34,-84],[36,-78]],'#92aabd',1.45);
   for(let i=0;i<3;i++)line(31,-79+i*3,35,-78+i*3,'#20344a',1.5);
   g.restore();
 }
 facet([[-36,-65],[-22,-59],[21,-59],[36,-66],[32,-45],[22,-37],[-23,-37],[-32,-47]],shadowMetal);
 facet([[-20,-52],[-13,-56],[14,-56],[21,-51],[15,-44],[-15,-44]],graphite);
 const core=attack===1?'#ffb05a':attack===2?'#e1a1ff':emberCore;
 for(let i=0;i<3;i++)line(-6+i*6,-51,-6+i*6,-46,warning||strike?core:redCore,2.8);
 facet([[-16,-39],[16,-39],[19,-34],[13,-30],[-13,-30],[-19,-34]],'#425d71');
 line(-9,-34,9,-34,'#7e96ac',1.3);
 line(-35,-52,-29,-47,highlight,2);line(33,-53,28,-46,highlight,2);

 // Separate shoulder, elbow and wrist remain visible around each heavy hand.
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   const punchIndex=rig?Math.max(0,rig.event-1):2;
   const activeHand=punchIndex===2||(punchIndex===0?side===-1:side===1);
   const impact=punching&&strike&&activeHand?(rig?clamp(1-Math.abs(rig.age-mechPunchTimes[punchIndex]-.035)/.14,0,1):1):0;
   const raised=punching&&(warning||strike&&rig&&rig.event<3&&!activeHand);
   const shoulder=[40,-64],elbow=[raised?69:60+impact*8,raised?-52:-44+impact*8];
   const x=77+impact*13,y=raised?-64:-14+impact*25;
   strut(...shoulder,...elbow,12,shadowMetal);
   strut(...elbow,x,y,13,alloy);
   hinge(...elbow,8);
   const middleX=(elbow[0]+x)/2,middleY=(elbow[1]+y)/2;
   glowLine([[elbow[0]+3,elbow[1]+4],[middleX+4,middleY+3],[x+4,y-3]],graphite,3.3);
   facet([[29,-71],[39,-79],[50,-77],[56,-66],[50,-56],[39,-54],[30,-61]],shadowMetal);
   facet([[34,-69],[41,-74],[50,-72],[51,-65],[45,-59],[36,-61]],alloy);
   glowLine([[37,-68],[43,-71],[48,-69]],'#8daabf',1.45);
   line(39,-62,48,-64,warning?core:redCore,2);
   g.translate(x,y);g.rotate(Math.atan2(y-elbow[1],x-elbow[0])-Math.PI/2);
   // The wrist cuff follows the forearm; the fingers curl around a separate inner thumb.
   facet([[-8,-12],[8,-12],[10,-6],[8,1],[-7,1],[-10,-5]],shadowMetal);
   line(-6,-8,6,-8,highlight,1.1);
   facet([[-8,-1],[-4,-6],[7,-5],[14,1],[18,11],[17,19],[12,24],[6,24],[3,27],[-4,26],[-8,24],[-14,24],[-18,19],[-19,11],[-15,4]],graphite);
   facet([[-7,-1],[4,-3],[11,1],[15,10],[14,16],[8,18],[3,19],[-4,18],[-10,16],[-12,9]],alloy);
   glowLine([[-7,1],[3,-1],[9,2]],highlight,1.5);
   for(const [a,b,c,d] of [[10,10,11,19],[5,11,5,22],[0,11,-1,22]]){
     line(a,b,c,d,'#202d3b',1.65);
   }
   facet([[-13,1],[-6,2],[-2,7],[-3,12],[-8,14],[-12,12],[-15,18],[-19,16],[-19,8]],'#53697c');
   glowLine([[-15,3],[-9,4],[-5,8]],highlight,1.1);
   line(5,4,11,6,impact>.4?'#ffecc7':redCore,1.6);
   g.restore();
 }
}
function architectTrap(t,phase){
 const open=phase==='charge',snap=phase==='strike';
 const warm=open?'#ffbc62':'#e95650';
 facet([[-57,-24],[-37,-39],[35,-39],[57,-24],[63,-3],[51,17],[36,25],[-38,25],[-56,15],[-63,-2]],'#13212e');
 facet([[-54,-22],[-36,-35],[34,-35],[54,-22],[57,-5],[47,12],[33,20],[-35,20],[-49,11],[-57,-4]],'#41576b');
 facet([[-40,-19],[-28,-27],[28,-27],[40,-18],[43,-6],[35,9],[23,15],[-24,15],[-36,8],[-42,-5]],'#1a2b39');
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   line(32,-30,47,-21,'#728ca1',2);
   for(let i=0;i<4;i++)line(29+i*5,16-i*.9,33+i*5,10-i*.9,i%2?warm:'#253746',2.6);
   oval(47,-15,2.4,2.4,'#95aebb');oval(44,9,2.2,2.2,'#839db0');
   g.restore();
 }
 // The pressure sensor remains on the floor while the two jaws pivot out of their slots.
 facet([[-15,-9],[-9,-17],[9,-17],[16,-9],[15,1],[8,7],[-8,7],[-15,1]],'#233849');
 facet([[-10,-8],[-6,-12],[6,-12],[10,-8],[9,0],[-9,0]],'#111d2a');
 const pulse=open?Math.sin(t*26)*.25+.75:1;
 g.save();g.globalAlpha=pulse;
 for(let i=-1;i<=1;i++)line(i*5,-8,i*5,-2,warm,2.7);
 g.restore();
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   const reach=open?12:snap?-12:1,lift=open?-22:snap?-19:-2;
   strut(40,-4,37+reach*.4,lift+6,8,'#273b4d');
   hinge(40,-4,7);
   g.translate(36+reach,lift);g.rotate(open?-.24:snap?.38:0);
   facet([[-15,-9],[-5,-17],[14,-17],[21,-10],[21,4],[10,13],[-10,13],[-19,6]],'#243749');
   facet([[-14,-7],[-5,-13],[12,-13],[17,-8],[15,1],[5,7],[-14,5]],'#586f83');
   glowLine([[-9,-8],[-3,-10],[9,-10]],open?'#ffbc62':'#a74749',2);
   for(let i=0;i<3;i++){
     const y=-5+i*6;
     polygon([[-14,y-3],[-(snap?26:21),y],[-14,y+3]],'#9bb2c5','#142331',1.2);
   }
   g.restore();
 }
}
const scrapShards=[
 {points:[[-8,2],[-7,-6],[5,-7],[9,0],[4,5]],color:'#514c4d'},
 {points:[[-8,-4],[7,-6],[11,1],[7,4],[-8,5]],color:'#566273'},
 {points:[[-9,-3],[-1,-6],[7,-2],[6,4],[-6,4]],color:'#757078'},
 {points:[[-7,-4],[3,-5],[6,-8],[9,-1],[4,4],[-5,4]],color:'#414957'},
];
function mimicScrap(index,x,y,angle,scale=1){
 const {points,color}=scrapShards[index];
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
 polygon(points,color,'#151d2b',1.8);
 line(-4,-2,2,-3,'#9b9091',.85);
 g.restore();
}
function mimicPile(t,awakening){
 g.save();
 if(awakening)g.translate(Math.sin(t*74)*1.8,Math.cos(t*58)*1.3);
 facet([[-68,8],[-59,-6],[-46,-11],[-40,-24],[-20,-29],[-8,-44],[12,-42],[19,-30],[38,-28],[51,-15],[64,-9],[70,5],[57,13],[-50,14]],'#252835');
 // A spent pipe, a dented grate and broken plates hide the folded legs.
 strut(-50,-2,-44,-21,10,'#645853');
 strut(-44,-21,-31,-26,10,'#726058');
 oval(-31,-26,4,4,'#272733');
 facet([[-33,-24],[-28,-36],[-11,-36],[-7,-29],[-12,-14],[-29,-15]],'#514950');
 line(-27,-32,-14,-32,'#89817f',1.4);
 g.save();g.translate(19,-28);g.rotate(.26);
 facet([[-21,-10],[-14,-15],[16,-15],[22,-9],[20,12],[-20,12]],'#4e5e70');
 glowLine([[-18,-9],[-13,-12],[14,-12],[18,-9]],'#8b9baa',1.5);
 for(let i=0;i<5;i++)line(-11+i*5,-7,-13+i*5,7,'#222c39',2.2);
 g.restore();
 facet([[-32,3],[-39,-8],[-17,-24],[-5,-21],[4,-23],[15,-14],[12,2],[-15,8]],'#465665');
 glowLine([[-34,-7],[-17,-20],[-5,-17],[3,-19]],'#7b8691',1.5);
 facet([[10,5],[20,-10],[34,-10],[46,-19],[57,-11],[51,3],[37,11]],'#59535a');
 glowLine([[26,-7],[36,-8],[46,-15],[53,-10]],'#92898c',1.25);
 for(const [i,x,y,a,s] of [[0,-55,3,.12,1.3],[1,-28,8,-.25,1.25],[2,1,7,.2,1.15],[3,58,4,.28,1.2],[1,40,9,-.15,1],[0,20,-7,.37,.9],[3,-48,13,.08,.72],[2,48,15,-.3,.68]]){
   mimicScrap(i,x,y,a,s);
 }
 if(awakening)line(-8,-14,3,-15,'#ed5c4d',1.7);
 g.restore();
}
const spiderMouthX=45,spiderMouthY=-23;
function spider(t,phase,motion){
 if(phase==='hidden'||phase==='reveal'){mimicPile(t,phase==='reveal');return;}
 const jump=phase==='leap',ready=phase==='charge',shooting=phase==='strike',biting=phase==='bite';
 for(const side of [-1,1]){
   for(let i=0;i<4;i++){
     const walk=jump?0:Math.sin((motion??t*11)+i*1.65+(side===1?Math.PI:0))*4;
     const x=-30+i*20,y=-20+side*8,kneeX=x+(i-1.5)*11;
     const kneeY=y+(side===1?9:-16)+(ready?(side===1?-3:-4):0)-(jump?4:0);
     const footX=kneeX+(i-1.5)*(jump?5:10),footY=kneeY+(side===1?16:-9)+walk-(jump?9:0);
     const metalColor=side===1?'#4f6175':'#344358';
     strut(x,y,kneeX,kneeY,6,metalColor);
     strut(kneeX,kneeY,footX,footY,5,metalColor);
     hinge(kneeX,kneeY,4);
     facet([[footX-4,footY-3],[footX+4,footY-4],[footX+8,footY+1],[footX+2,footY+4],[footX-5,footY+3]],'#202e3d');
   }
 }
 facet([[-59,-26],[-51,-45],[-32,-56],[-10,-52],[5,-41],[7,-20],[-5,-9],[-35,-8],[-54,-15]],'#202f40');
 facet([[-53,-31],[-45,-43],[-28,-50],[-15,-47],[-8,-38],[-19,-32],[-39,-30]],'#485c70');
 facet([[-51,-24],[-40,-27],[-20,-27],[-14,-19],[-24,-13],[-46,-15]],'#33465a');
 for(let i=0;i<3;i++)line(-45+i*8,-23,-41+i*8,-18,ready?'#ffba6d':redCore,2.3);
 facet([[-13,-34],[6,-42],[27,-38],[35,-25],[28,-10],[8,-7],[-12,-16]],'#304253');
 facet([[25,-34],[38,-32],[47,-24],[44,-13],[32,-8],[25,-14]],'#142434');
 for(let i=0;i<3;i++)line(30+i*4,-24,32+i*4,-16,ready?'#ffc091':redCore,2.2);
 const opening=ready||shooting?5:biting?-3:0;
 if(ready||shooting){
   oval(spiderMouthX,spiderMouthY,shooting?11:8,shooting?8:5,shooting?'#ff8b557d':'#ff793740');
   oval(spiderMouthX,spiderMouthY,shooting?5:3,shooting?4:2.4,shooting?'#fff3c9':'#ffad6e');
 }
 for(const y of [-27-opening,-14+opening]){
   facet([[42,y-2],[53,y-4],[61,y],[61,y+4],[51,y+2],[45,y+6]],'#667d93');
   line(51,y,57,y+1,'#b3c2cc',1.15);
 }
}
function mobileTrack(side,motion){
 g.save();g.scale(side,1);
 facet([[20,-6],[28,-20],[52,-23],[63,-17],[70,-3],[69,11],[59,24],[32,24],[20,15]],'#131e2a');
 facet([[24,-5],[32,-16],[52,-18],[61,-13],[65,-1],[64,9],[56,19],[33,19],[24,12]],'#43596d');
 polygon([[27,-1],[33,-10],[52,-12],[60,-7],[62,0],[59,10],[54,14],[34,14],[28,9]],'#1b2a37',null);
 for(const [x,y,r] of [[35,5,7],[47,5,6],[57,2,7]]){
   oval(x,y,r+1.5,r+1.5,'#111f2a');
   oval(x,y,r,r,'#718a9f');
   oval(x,y,r*.54,r*.54,'#2c4154');
   line(x-2,y,x+2,y,'#b3c4d2',1.2);
 }
 const travel=(motion*11)%7;
 g.save();g.beginPath();g.rect(33,14,24,10);g.clip();
 for(let x=28+travel;x<62;x+=7)line(x,16,x+4,23,'#9bafbe',1.45);
 g.restore();
 glowLine([[26,-3],[32,-15],[51,-18],[59,-14]],'#879cad',1.4);
 line(64,-3,68,-5,'#879cad',1.4);line(61,13,65,16,'#879cad',1.4);
 g.restore();
}
function mobileEmitterTip(side,phase){
 return [side*49,phase==='idle'?-56:-66];
}
function mobileEmitter(side,phase,energy,glint,t){
 const [x,y]=mobileEmitterTip(side,phase);
 strut(side*30,-27,x,-37,10);
 hinge(x,-36,8);
 line(x,-40,x,y+7,'#192b3a',8);
 line(x,y+21,x,y+8,'#8299ad',3);
 g.save();g.translate(x,y);
 facet([[-12,0],[-8,-5],[8,-5],[12,0],[12,18],[8,23],[-8,23],[-12,18]],'#344f64');
 polygon([[-7,1],[7,1],[8,18],[-8,18]],'#1a2e3e',null);
 for(let i=0;i<3;i++){
   const h=4+i*5;
   line(-8,h,8,h,'#101d2a',3.9);
   line(-7,h,7,h,energy,1.9);
 }
 facet([[-10,-2],[-7,-6],[7,-6],[10,-2],[7,2],[-7,2]],'#7d96ac');
 oval(0,-2,3.8,1.7,glint);
 if(phase!=='idle')oval(0,-2,6+Math.sin(t*21)*1.4,3.5,energy+'66');
 g.restore();
}
function chargeMobile(t,phase,motion){
 const service=phase==='support',active=phase!=='idle';
 const energy=service?'#69dec5':active?'#ba9bff':'#eb5d54';
 const glint=service?'#d2fff5':active?'#ebddff':'#ffb091';
 for(const side of [-1,1])mobileTrack(side,motion??0);
 facet([[-53,-19],[-37,-31],[37,-31],[53,-19],[57,-11],[51,-4],[23,1],[-23,1],[-51,-4],[-57,-11]],'#253b4c');
 facet([[-52,-17],[-35,-26],[35,-26],[52,-17],[46,-12],[-46,-12]],'#587287');
 for(const side of [-1,1])mobileEmitter(side,phase,energy,glint,t);

 // The beveled shoulder and lid form a single housing around the power cell.
 facet([[-42,-68],[-34,-80],[-22,-89],[22,-89],[34,-80],[42,-68],[42,-33],[33,-17],[22,-11],[-22,-11],[-33,-17],[-42,-33]],'#344d61');
 facet([[-34,-79],[-22,-88],[22,-88],[34,-79],[28,-70],[-28,-70]],'#6c879c');
 facet([[-17,-88],[-17,-98],[-11,-103],[11,-103],[17,-98],[17,-88]],'#334a5d');
 polygon([[-15,-97],[-10,-101],[10,-101],[15,-97],[10,-94],[-10,-94]],'#a1b7c8','#203346',1.3);
 line(-8,-90,8,-90,energy,2.1);

 facet([[-30,-73],[-20,-79],[20,-79],[30,-73],[34,-61],[34,-33],[25,-22],[-25,-22],[-34,-33],[-34,-61]],'#597489');
 glowLine([[-29,-70],[-20,-75],[20,-75],[29,-70]],'#95aebf',1.6);
 facet([[-22,-68],[-15,-72],[15,-72],[22,-68],[25,-61],[25,-34],[18,-28],[-18,-28],[-25,-34],[-25,-61]],'#152737');
 polygon([[-18,-64],[-13,-68],[13,-68],[18,-64],[20,-59],[20,-39],[15,-34],[-15,-34],[-20,-39],[-20,-59]],service?'#294f53':'#294354','#425f74',1.2);
 polygon([[-18,-62],[-13,-67],[2,-67],[-17,-56]],'#4e6b81',null);
 glowLine([[-7,-54],[7,-54]],'#241e2a',5.5);
 line(0,-61,0,-47,'#241e2a',5.5);
 line(-7,-54,7,-54,energy,3.4);line(0,-61,0,-47,energy,3.4);
 line(-6,-54,6,-54,glint,1);
 line(-6,-41,6,-41,energy,2.6);
 for(const side of [-1,1]){
   g.save();g.scale(side,1);
   facet([[35,-63],[40,-65],[40,-36],[35,-29]],'#263e52');
   for(let i=0;i<3;i++)line(36,-53+i*4,39,-54+i*4,'#7793a9',1.2);
   oval(26,-68,1.8,1.8,'#a5bacb');oval(28,-34,1.8,1.8,'#a5bacb');
   g.restore();
 }
 facet([[-18,-21],[18,-21],[24,-15],[17,-10],[-17,-10],[-24,-15]],'#263b4f');
 for(let i=-1;i<=1;i++)line(i*6,-16,i*6,-13,energy,1.8);
}
// Vector shapes from the General etude supplied for this study.
const generalParts={
 leg:[
   ["M5 -19 H23 L26 32 34 44 V51 H8 L4 39Z","#24303d","#131923",3],
   ["M8 3 H23 L25 31 10 34Z","#3e4b5a","#131923",3],
   ["M11 8H21M12 25H23",null,"#627184",2.4],
   ["M16 38h4v4h-4z","#98a4b3"],
 ],
 body:[
   ["M-29 -78 -13 -84 H13 L29 -78 25 -32 14 -14 H-14 L-25 -32Z","#24303d","#131923",3],
   ["M-34 -80 -22 -82 0 -66 22 -82 34 -80 35 -69 0 -55 -35 -69Z","#3e4b5a","#131923",3],
   ["M-31 -75 0 -61 31 -75 M-13 -53 -8 -29 M13 -53 8 -29",null,"#7c272a",8],
   ["M-31 -75 0 -61 31 -75 M-13 -53 -8 -29 M13 -53 8 -29",null,"#eb473f",5],
   ["M-31 -75 0 -61 31 -75 M-13 -53 -8 -29 M13 -53 8 -29",null,"#ff816a",1],
   ["M-5 -58H5V-28H-5Z","#131923"],
   ["M-2 -43H2V-39H-2Z","#eb473f"],
   ["M-23 -29H23L19 -18H-19Z","#3e4b5a","#131923",3],
   ["M-7 -29H7V-19H-7Z","#131923"],
   ["M-3 -26H3V-22H-3Z","#98a4b3"],
 ],
 backarm:[
   ["M20 -75 33 -76 45 -53 41 -41 22 -29 17 -38 31 -49 22 -61Z","#24303d","#131923",3],
   ["M26 -80 43 -76 45 -64 32 -60 22 -68Z","#3e4b5a","#131923",3],
   ["M29 -75 40 -72 41 -67 M37 -50 24 -37",null,"#627184",2.4],
   ["M30 -72 40 -69 39 -66 29 -69Z","#eb473f"],
 ],
 head:[
   ["M-16 -96 -33 -109 -42 -132 -36 -136 -25 -116 -9 -109Z M16 -96 33 -109 42 -132 36 -136 25 -116 9 -109Z","#3e4b5a","#131923",3],
   ["M-24 -111 -12 -122 H12 L25 -111 22 -88 11 -77 -10 -77 -22 -89Z","#24303d","#131923",3],
   ["M-23 -110 -16 -114 -13 -90 -3 -79 -12 -82 -20 -91Z","#3e4b5a","#131923",3],
   ["M-16 -111H17L22 -103 18 -89 2 -82 -12 -90Z","#131923"],
   ["M-12 -103 L0 -87 L12 -103 M0 -107 V-87",null,"#54252c",5.0],
   ["M-19 -95h4v4h-4z","#98a4b3"],
   ["M-31 -113 -25 -123 -28 -130 -38 -139 -34 -145 -15 -148 7 -144 23 -134 35 -119 34 -114Z","#24303d","#131923",3],
   ["M-33 -140 -16 -144 6 -140 21 -130 27 -121 -22 -121 -21 -128Z","#3e4b5a","#131923",3],
   ["M-30 -139 -15 -142 6 -138 21 -130",null,"#627184",2.4],
   ["M-34 -121H31L38 -115 34 -111H-35Z","#131923"],
   ["M-28 -120H29V-117H-28Z","#eb473f"],
   ["M-4 -141 3 -139 7 -133 3 -127 -3 -127 -8 -134Z","#131923"],
   ["M-3 -137 0 -132 4 -137 5 -134 0 -129 -5 -134Z","#eb473f"],
 ],
 axe:[
   ["M-5 -54H5V12H-5Z","#24303d","#131923",3],
   ["M-2 -52H2V9H-2Z","#3e4b5a","#131923",3],
   ["M-4 -46 L-17 -49 Q-24 -55 -20 -65 L-28 -65 Q-44 -61 -49 -47 Q-55 -30 -42 -17 L-30 -16 Q-32 -25 -25 -30 L-4 -32Z","#3e4b5a","#131923",3],
   ["M-20 -65 L-28 -65 Q-45 -63 -51 -47 Q-57 -29 -42 -17 L-32 -16 L-33 -22 Q-50 -31 -44 -46 Q-39 -58 -22 -59Z","#ef5149","#7c272a",3],
   ["M-22 -63 Q-43 -63 -49 -46 Q-54 -30 -40 -19 L-34 -19",null,"#ff9a86",1.4],
   ["M-10 -43 -21 -45 Q-30 -51 -27 -57 M-15 -34 -27 -29",null,"#627184",2.4],
   ["M-4 -46 L-17 -49 Q-24 -55 -20 -65 L-28 -65 Q-44 -61 -49 -47 Q-55 -30 -42 -17 L-30 -16 Q-32 -25 -25 -30 L-4 -32Z","#3e4b5a","#131923",3,true],
   ["M-20 -65 L-28 -65 Q-45 -63 -51 -47 Q-57 -29 -42 -17 L-32 -16 L-33 -22 Q-50 -31 -44 -46 Q-39 -58 -22 -59Z","#ef5149","#7c272a",3,true],
   ["M-22 -63 Q-43 -63 -49 -46 Q-54 -30 -40 -19 L-34 -19",null,"#ff9a86",1.4,true],
   ["M-10 -43 -21 -45 Q-30 -51 -27 -57 M-15 -34 -27 -29",null,"#627184",2.4,true],
   ["M-9 -46H9L13 -39 9 -30H-9L-13 -39Z","#24303d","#131923",3],
   ["M0 -43 4 -39 0 -35 -4 -39Z","#eb473f"],
   ["M-2 7h4v3h-4z","#98a4b3"],
 ],
 weaponArm:[
   ["M-8 -3 8 -3 10 23 8 44 5 54 -8 52 -10 39 -11 16Z","#24303d","#131923",3],
   ["M-14 -7 12 -7 15 7 3 12 -14 7Z","#3e4b5a","#131923",3],
   ["M-10 -3 10 -3 11 1 -10 1Z","#eb473f"],
   ["M-5 14 -5 34 1 43",null,"#627184",2.4],
   ["M-8 39 8 39 7 51 -7 53Z","#3e4b5a","#131923",3],
 ],
 fist:[
   ["M-8 -8 6 -8 10 -2 8 9 -5 11 -10 3Z","#3e4b5a","#131923",3],
   ["M-5 -2H6 M-5 3H6",null,"#627184",2.4],
 ],
 eye:[
   ["M-12 -103 L0 -87 L12 -103 M0 -107 V-87",null,"#7c272a",8.0],
   ["M-12 -103 L0 -87 L12 -103 M0 -107 V-87",null,"#eb473f",5.0],
   ["M-12 -103 L0 -87 L12 -103 M0 -107 V-87",null,"#ffb5a2",1.5],
 ],
};
const generalPaths=Object.fromEntries(Object.entries(generalParts).map(([name,shapes])=>[
 name,shapes.map(([path,...paint])=>[new Path2D(path),...paint])
]));
const generalSlash=new Path2D('M-104 -89 Q-121 -4 12 15 Q-89 27 -104 -89Z');
const generalThrowArm=70,generalAxeHead=37;
function generalPart(name){
 for(const [path,fill,stroke,width,mirror] of generalPaths[name]){
   if(mirror){g.save();g.scale(-1,1);}
   if(fill){g.fillStyle=fill;g.fill(path);}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(path);}
   if(mirror)g.restore();
 }
}
function generalSprite(t,phase,motion,progress,rage){
 const walking=phase==='walk',swing=phase==='charge'||phase==='strike';
 const throwing=phase==='throwWind'||phase==='throwFlight'||phase==='throwCatch';
 const stride=walking?Math.sin(motion):0;
 g.save();g.translate(0,-27+(walking?-Math.abs(stride)*2:throwing?0:Math.sin(t*2)*.7));
 g.lineJoin='round';
 for(const side of [1,-1]){
   g.save();g.translate(0,-8*Math.max(0,-stride*side));g.scale(side,1);
   generalPart('leg');g.restore();
 }
 generalPart('backarm');
 if(phase==='peace'){
   g.save();g.scale(-1,1);generalPart('backarm');g.restore();
 }
 generalPart('body');generalPart('head');
 if(phase!=='peace'){
   g.save();g.globalAlpha*=.85+.15*rage;generalPart('eye');g.restore();
   let degrees=24+(walking?stride*8:Math.sin(t*2.7)*1.5);
   if(swing){
     if(progress<.43)degrees=24+100*progress/.43;
     else if(progress<.65)degrees=124-190*(progress-.43)/.22;
     else degrees=-66+90*(progress-.65)/.35;
   }else if(phase==='throwWind'){
     degrees=progress<.7?24-72*progress/.7:-48+(generalThrowArm+48)*(progress-.7)/.3;
   }else if(phase==='throwFlight'){
     degrees=generalThrowArm;
   }else if(phase==='throwCatch'){
     degrees=generalThrowArm+(24-generalThrowArm)*progress;
   }
   g.save();g.translate(-28,-73);g.rotate(degrees*Math.PI/180);
   generalPart('weaponArm');
   g.translate(-1,54);g.rotate(-84*Math.PI/180);
   if(phase!=='throwFlight')generalPart('axe');
   generalPart('fist');g.restore();
   if(swing&&progress>.43&&progress<.69){
     g.save();g.globalAlpha*=.22+.35*rage;g.fillStyle='#ef5149';g.fill(generalSlash);g.restore();
   }
 }
 g.restore();
}
const mimicIndex=5,mobileIndex=6,generalIndex=7;
const hardSprites=[trooper,newTank,saw,mech,architectTrap,spider,chargeMobile,generalSprite];
function sprite(index,x,y,scale,t,angle=0,phase='idle',attack=0,lift=0,motion,rage=0,rig){
 g.save();g.translate(x,y);g.scale(scale,scale);
 oval(0,14,index===1?48:index===2?35:index===3||index===5?45:index===mobileIndex?42:index===generalIndex?36:29,8,'#080d18a8');
 g.translate(0,-lift/scale);
 if((Math.cos(angle)<0)!==(index===generalIndex))g.scale(-1,1);
 const modelScale=index===2&&!showOriginal?.53:.50;
 g.scale(modelScale,modelScale);
 if(showOriginal){
   if(index===0)g.translate(0,-28);
   if(index===1)g.translate(-24,-23);
   if(index===3&&!compareSmall)g.translate(-10,-30);
   gameSprite(index,phase);
 }
 else if(index===0||index===1)hardSprites[index](t,Math.atan2(Math.sin(angle),Math.abs(Math.cos(angle))),phase,rig);
 else if(index===3)mech(t,rig?mechPitch(rig):Math.atan2(Math.sin(angle),Math.abs(Math.cos(angle))),phase,attack,rig);
 else if(index===generalIndex)generalSprite(t,phase,motion??0,attack,rage);
 else if(index===2||index===mimicIndex||index===mobileIndex)hardSprites[index](t,phase,motion);
 else hardSprites[index](t,phase);
 g.restore();
}
const battleScales=[1.29,1.25,.98,1.55,1.31,1.40,1.22,1.24];
const enemyBounds=[[23,50,39],[62,44,16],[38,38,14],[55,50,32],[39,22,5],[40,23,19],[44,37,24],[29,60,46]];
function enemyHit(e,x,y,r){
 const [rx,ry,lift]=e.state==='hidden'||e.state==='reveal'?mimicPileBounds:enemyBounds[e.i];
 return ((x-e.x)/(rx+r))**2+((y-e.y+lift+(e.lift||0))/(ry+r))**2<=1;
}
function reset(next){
 mode=next;shots=[];effects=[];message='';
 document.querySelector('#poses').hidden=mode!=='inspect';
 player={x:230,y:315,hp:100,inv:0,cool:0,snared:0};
 if(mode!=='inspect'){showOriginal=false;document.querySelector('#compare').setAttribute('aria-pressed','false');}
 document.querySelector('#mech-actions').hidden=mode!=='inspect'||selected!==3||showOriginal;
 document.querySelector('#general-controls').hidden=mode!=='inspect'||selected!==generalIndex;
 const list=mode==='wave'?roster.map((_,i)=>i):mode==='support'?[mobileIndex,0]:[selected];
 enemies=list.map((i,j)=>({i,x:i===4?(mode==='wave'?500:505):mode==='wave'?550+j%3*155:i===mimicIndex?583:740,y:i===4?315:mode==='wave'?135+Math.floor(j/3)*145:295,
   hp:roster[i].hp,angle:Math.PI,state:i===mimicIndex?'hidden':'idle',timer:.65+j*.36,age:0,event:0,attack:0,motion:0,boost:0}));
 if(mode==='support')Object.assign(enemies[1],{x:625,y:254,hp:roster[0].hp*.38});
}
function select(i){
 selected=i;previewPose=i===mimicIndex?'hidden':'idle';compareSmall=false;
 const compare=document.querySelector('#compare');
 compare.hidden=i>=5;
 document.querySelector('#support').hidden=i!==mobileIndex;
 if(i>=5){showOriginal=false;compare.setAttribute('aria-pressed','false');}
 for(const option of poseButtons){
   const pose=option.dataset.pose;
   option.hidden=(pose==='hidden'&&i!==mimicIndex)||((pose==='walk'||pose==='throw')&&i!==generalIndex);
   option.setAttribute('aria-pressed',String(option.dataset.pose===previewPose));
 }
 ui.description.textContent=roster[i].desc;
 document.querySelectorAll('#roster button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 reset('inspect');
}
roster.forEach(({name},i)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);document.querySelector('#roster').append(b);
});
document.querySelector('#inspect').onclick=()=>reset('inspect');
document.querySelector('#compare').onclick=()=>{
 if(selected===3&&showOriginal&&!compareSmall)compareSmall=true;
 else {showOriginal=!showOriginal;compareSmall=false;}
 reset('inspect');
 document.querySelector('#compare').setAttribute('aria-pressed',String(showOriginal));
};
document.querySelector('#fight').onclick=()=>reset('fight');
document.querySelector('#support').onclick=()=>reset('support');
document.querySelector('#wave').onclick=()=>reset('wave');
addEventListener('keydown',e=>{
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)&&mode!=='inspect')e.preventDefault();
 keys.add(e.code);if(e.code==='KeyR'&&!e.repeat)reset(mode);
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>{keys.clear();pointer.held=false});
function aimAt(e){
 const r=canvas.getBoundingClientRect();pointer.x=(e.clientX-r.left)*W/r.width;pointer.y=(e.clientY-r.top)*H/r.height;
}
canvas.addEventListener('pointermove',aimAt);
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;aimAt(e);pointer.held=true;pointer.touch=e.pointerType==='touch';canvas.setPointerCapture(e.pointerId)});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>pointer.held=false);
function bolt(x,y,a,s,foe,r=5,kind,owner){shots.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,foe,r,kind,owner,life:2.5})}
function harm(amount){if(player.inv>0)return;hurtPlayer(amount);player.inv=.65;}
const shooterLaserRange=580;
const shooterLaserTimes=[0,.12,.24,.63,.75,.87];
const shooterLaserSpread=[-.065,0,.065];
function beamTouches(x,y,angle,length,width){
 const px=player.x-x,py=player.y-y,c=Math.cos(angle),s=Math.sin(angle);
 const forward=px*c+py*s;
 return forward>=0&&forward<=length&&Math.abs(py*c-px*s)<=width;
}
function roomBeamLength(x,y,angle,length){
 const c=Math.cos(angle),s=Math.sin(angle);
 const xEdge=Math.abs(c)<.0001?Infinity:((c>0?W-14:14)-x)/c;
 const yEdge=Math.abs(s)<.0001?Infinity:((s>0?H-18:18)-y)/s;
 return Math.max(0,Math.min(length,xEdge,yEdge));
}
function shooterAim(e){
 const scale=battleScales[0]*.5,side=player.x<e.x?-1:1;
 const mount=shooterPose(0,'charge');
 const pitch=Math.atan2(player.y-(e.y+mount.y*scale),Math.max(1,Math.abs(player.x-e.x)-mount.x*scale));
 return side===1?pitch:Math.PI-pitch;
}
function shooterMuzzle(e,phase){
 const scale=battleScales[0]*.5,side=Math.cos(e.angle)<0?-1:1;
 const pose=shooterPose(Math.atan2(Math.sin(e.angle),Math.abs(Math.cos(e.angle))),phase);
 const [x,y]=shooterPoint(pose,83,0);
 return {x:e.x+side*x*scale,y:e.y+y*scale,angle:side===1?pose.angle:Math.PI-pose.angle};
}
function updateShooter(e,dt){
 const spec=roster[0],dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.timer-=dt;
 e.flash=Math.max(0,(e.flash||0)-dt);
 if(e.state==='idle'){
   e.angle=shooterAim(e);
   steerEnemy(e,dx,dy,d,dt,d>spec.reach*.82?spec.speed:0,38);
   if(e.timer<=0&&d<=spec.reach){e.state='charge';e.timer=spec.wind;}
 }else if(e.state==='charge'){
   if(e.timer>.13)e.angle=shooterAim(e);
   if(e.timer<=0){e.state='strike';e.age=0;e.event=0;}
 }else{
   e.age+=dt;
   if(e.age>.35&&e.age<.52)e.angle=shooterAim(e);
   if(e.event<shooterLaserTimes.length&&e.age>=shooterLaserTimes[e.event]){
     const {x,y,angle}=shooterMuzzle(e,'strike');
     const direction=angle+shooterLaserSpread[e.event%3];
     const limit=roomBeamLength(x,y,direction,shooterLaserRange);
     effects.push({kind:'laser',x,y,angle:direction,limit,age:0,life:.155});
     if(beamTouches(x,y,direction,limit,13))harm(11);
     e.flash=.095;e.event++;
   }
   if(e.age>1.08){e.state='idle';e.timer=spec.cool;}
 }
}
function tankAim(e){
 const scale=battleScales[1]*.5,side=player.x<e.x?-1:1;
 const mount=tankGunPose(0,'charge');
 const dx=Math.abs(player.x-e.x)-mount.x*scale,dy=player.y-e.y-mount.y*scale;
 const offset=Math.asin(clamp(11*scale/(Math.hypot(dx,dy)||1),0,.8));
 const pitch=tankGunPose(Math.atan2(dy,Math.max(1,dx))+offset,'charge').angle;
 return side===1?pitch:Math.PI-pitch;
}
function tankMuzzle(e,phase){
 const scale=battleScales[1]*.5,side=Math.cos(e.angle)<0?-1:1;
 const local=Math.atan2(Math.sin(e.angle),Math.abs(Math.cos(e.angle)));
 const pose=tankGunPose(local,phase),[x,y]=shooterPoint(pose,108,-11);
 return {x:e.x+side*x*scale,y:e.y+y*scale,angle:side===1?pose.angle:Math.PI-pose.angle};
}
function updateTankRear(e,dt,d){
 e.rearTimer=(e.rearTimer??.45)-dt;
 e.rearFlash=Math.max(0,(e.rearFlash||0)-dt);
 const scale=battleScales[1]*.5,side=Math.cos(e.angle)<0?-1:1;
 const x=e.x+side*rearTankMount.x*scale,y=e.y+rearTankMount.y*scale;
 const angle=Math.atan2(player.y-y,player.x-x);
 e.rearPitch=side===1?angle:Math.PI-angle;
 if(e.rearTimer>0||d>roster[1].reach+24)return;
 const shot=e.rearShot??0,spread=(shot-2)*.034,muzzle=(rearTankMount.length-3)*scale;
 bolt(x+Math.cos(angle)*muzzle,y+Math.sin(angle)*muzzle,angle+spread,420,true,3.8,'rearRound');
 e.rearFlash=.074;e.rearShot=(shot+1)%5;e.rearTimer=e.rearShot===0?1.67:.105;
}
function updateTank(e,dt){
 const spec=roster[1],dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.timer-=dt;
 if(e.state==='idle'){
   e.angle=tankAim(e);
   if(d>spec.reach*.82)steerEnemy(e,dx,dy,d,dt,spec.speed);
   if(e.timer<=0&&d<=spec.reach){e.state='charge';e.timer=spec.wind;e.power=0;}
 }else if(e.state==='charge'){
   if(e.timer>.24)e.angle=tankAim(e);
   e.power=clamp(1-e.timer/spec.wind,0,1);
   if(e.timer<=0){
     const {x,y,angle}=tankMuzzle(e,'strike');
     bolt(x,y,angle,360,true,10,'tankShell',e);
     e.state='strike';e.timer=.20;e.event++;
   }
 }else if(e.timer<=0){
   e.state='idle';e.timer=spec.cool;e.power=0;
 }
 updateTankRear(e,dt,d);
}
const shellBlastRadius=68;
function updateTankShell(b){
 const playerContact=Math.hypot(player.x-b.x,player.y-b.y)<=b.r+12;
 const wallContact=b.x<=14+b.r||b.x>=W-14-b.r||b.y<=18+b.r||b.y>=H-18-b.r;
 const bodyContact=enemies.some(e=>e!==b.owner&&e.hp>0&&enemyHit(e,b.x,b.y,b.r));
 if(!playerContact&&!wallContact&&!bodyContact)return;
 b.life=0;
 const x=clamp(b.x,14,W-14),y=clamp(b.y,18,H-18);
 effects.push({kind:'blast',x,y,age:0,life:.45,limit:shellBlastRadius});
 if(Math.hypot(player.x-x,player.y-y)<=shellBlastRadius+12)harm(28);
}
const mechPunchTimes=[.04,.21,.42];
const mechPunchWaves=[
 {offset:-.34,reach:92,cone:.61,damage:13},
 {offset:.34,reach:113,cone:.69,damage:14},
 {offset:0,reach:149,cone:1.04,damage:22},
];
function mechFireSweep(age){
 const returning=age>=.34;
 const progress=returning?clamp((age-.34)/.29,0,1):clamp(age/.25,0,1);
 return (returning?1:-1)*(.26-.52*progress);
}
function mechPitch(e){
 const local=Math.atan2(Math.sin(e.angle),Math.abs(Math.cos(e.angle)));
 return local+(e.attack===1&&e.state==='strike'?mechFireSweep(e.age):0);
}
function mechMuzzle(e){
 const scale=battleScales[3]*.5,side=Math.cos(e.angle)<0?-1:1;
 const pose=mechGun(mechPitch(e),e.attack),[x,y]=shooterPoint(pose,mechMuzzleLength(e.attack),0);
 return {x:e.x+side*x*scale,y:e.y+y*scale,angle:side===1?pose.angle:Math.PI-pose.angle};
}
function aimMech(e){
 const side=player.x<e.x?-1:1,scale=battleScales[3]*.5;
 if(e.attack===0)return Math.atan2(player.y-e.y,player.x-e.x);
 const mount=mechGun(0,e.attack);
 const pitch=Math.atan2(player.y-(e.y+mount.y*scale),
   Math.max(1,Math.abs(player.x-e.x)-mount.x*scale));
 return side===1?pitch:Math.PI-pitch;
}
function mechPunchZone(e,step){
 const wave=mechPunchWaves[step],side=Math.cos(e.angle)<0?-1:1,angle=e.angle+wave.offset*side;
 return {x:e.x+Math.cos(angle)*38,y:e.y+Math.sin(angle)*38,angle,limit:wave.reach,cone:wave.cone,damage:wave.damage};
}
function mechBeamSpread(age){
 return .19-.166*clamp((age>=.32?age-.32:age)/.22,0,1);
}
function mechWeaponLive(e){
 if(e.attack===1)return e.age<=.25||(e.age>=.34&&e.age<=.64);
 return e.age<=.23||(e.age>=.32&&e.age<=.56);
}
function updateMech(e,dt){
 const spec=roster[3],attack=mechAttacks[e.attack];
 const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.timer-=dt;
 if(e.state==='idle'){
   if(d>attack.reach*.75)steerEnemy(e,dx,dy,d,dt,spec.speed);
   e.angle=aimMech(e);
   if(e.timer<=0&&d<=attack.reach){e.state='charge';e.timer=attack.wind;}
 }else if(e.state==='charge'){
   if(e.timer>.13)e.angle=aimMech(e);
   if(e.timer<=0){e.state='strike';e.age=0;e.event=0;}
 }else{
   e.age+=dt;
   if(e.attack===0){
     if(e.event<mechPunchTimes.length&&e.age>=mechPunchTimes[e.event]){
       effects.push({kind:'mechWave',...mechPunchZone(e,e.event),age:0,life:e.event===2?.35:.28,hit:false});
       e.event++;
     }
   }else if(mechWeaponLive(e)){
     const {x,y,angle}=mechMuzzle(e);
     if(e.attack===1){
       const forward=(player.x-x)*Math.cos(angle)+(player.y-y)*Math.sin(angle);
       if(beamTouches(x,y,angle,attack.reach,12+forward*.22))harm(13);
     }else{
       const spread=mechBeamSpread(e.age);
       if([-spread,spread].some(offset=>{
         const direction=angle+offset;
         return beamTouches(x,y,direction,roomBeamLength(x,y,direction,attack.reach),13);
       }))harm(20);
     }
   }
   if(e.age>=attack.duration){
     e.timer=attack.cool;e.state='idle';e.attack=(e.attack+1)%mechAttacks.length;
   }
 }
}
function drawMechCone(x,y,angle,reach,cone){
 g.beginPath();g.moveTo(x,y);g.arc(x,y,reach,angle-cone,angle+cone);g.closePath();
}
function drawMechAttack(e,warning){
 if(e.attack===0){
   const {x,y,angle,limit,cone}=mechPunchZone(e,2);
   drawMechCone(x,y,angle,limit,cone);
   g.fillStyle='#ff956a24';g.fill();g.strokeStyle='#ffb68f';g.stroke();return;
 }
 if(!warning&&!mechWeaponLive(e))return;
 const {x,y,angle}=mechMuzzle(e),reach=mechAttacks[e.attack].reach;
 g.save();g.translate(x,y);g.rotate(angle);
 if(e.attack===1){
   if(warning){
     for(const sweep of [-.26,.26]){
       drawMechCone(0,0,sweep,reach,.22);
       g.fillStyle='#ff803414';g.fill();g.strokeStyle='#ffb274';g.stroke();
     }
   }else{
     g.beginPath();g.moveTo(0,-11);g.lineTo(reach,-reach*.22);g.lineTo(reach,reach*.22);g.lineTo(0,11);g.closePath();g.clip();
     for(let i=0;i<18;i++){
       const q=(e.age*2.7+i*.37)%1,cx=q*reach;
       const cy=Math.sin(i*8.9+clock*7)*q*reach*.207;
       const glow=g.createRadialGradient(cx,cy,1,cx,cy,8+q*27);
       glow.addColorStop(0,q<.34?'#fff5b9':'#ffb34ab0');
       glow.addColorStop(.4,'#ff763cae');glow.addColorStop(1,'#ff402500');
       oval(cx,cy,8+q*27,8+q*27,glow);
       line(cx,cy,cx-7-q*15,cy*.85,i%2?'#ffde8299':'#fb744db0',1.8);
     }
     oval(3,0,15,9,'#fff5cb');
   }
 }else{
   const spread=warning?.19:mechBeamSpread(e.age);
   for(const direction of [-spread,spread]){
     const limit=roomBeamLength(x,y,angle+direction,reach);
     g.save();g.rotate(direction);
     if(warning)line(0,0,limit,0,'#e6a2ffb5',1.5);
     else{
       line(0,0,limit,0,'#bb5de049',26);
       line(0,0,limit,0,'#d66cf896',12);
       line(0,0,limit,0,'#ffd3ff',5);
       line(0,0,limit,0,'#fff4ff',1.8);
     }
     g.restore();
   }
   if(!warning)oval(0,0,11,8,'#ffcdff');
 }
 g.restore();
}

const trapBiteRadius=53;
function updateTrap(e,dt){
 const d=Math.hypot(player.x-e.x,player.y-e.y);
 e.timer-=dt;
 if(e.state==='idle'){
   if(e.timer<=0&&d<=roster[4].reach){e.state='charge';e.timer=roster[4].wind;}
 }else if(e.state==='charge'&&e.timer<=0){
   e.state='strike';e.timer=.34;e.event=1;
   if(d<=trapBiteRadius&&player.inv<=0){harm(24);player.snared=.34;}
 }else if(e.state==='strike'&&e.timer<=0){e.state='idle';e.timer=roster[4].cool;}
}
function drawTrapZone(e){
 g.beginPath();g.arc(e.x,e.y,trapBiteRadius,0,TAU);
 g.fillStyle='#ff935128';g.fill();
 g.strokeStyle='#ffc083';g.stroke();
}
const mimicLeapTime=.39,mimicLandingRadius=44,mimicDetectRadius=146,mimicBiteRadius=32;
const mimicPileBounds=[45,22,10],mimicVolley=[-.15,0,.15];
function steerEnemy(e,dx,dy,d,dt,speed,sideways=0){
 e.x=clamp(e.x+(dx*speed-dy*sideways)*dt/(d||1),45,W-45);
 e.y=clamp(e.y+(dy*speed+dx*sideways)*dt/(d||1),72,H-35);
}
function wakeMimic(e){
 const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy),reach=Math.min(d,164);
 e.state='reveal';e.timer=.32;e.angle=Math.atan2(dy,dx);
 e.jumpStart={x:e.x,y:e.y};
 e.target={x:clamp(e.x+dx/(d||1)*reach,45,W-45),y:clamp(e.y+dy/(d||1)*reach,72,H-35)};
}
function mimicMuzzle(e){
 const scale=battleScales[mimicIndex]*.5,side=Math.cos(e.angle)<0?-1:1;
 return [e.x+side*spiderMouthX*scale,e.y+spiderMouthY*scale];
}
function aimMimic(e){
 e.angle=Math.atan2(player.y-e.y,player.x-e.x);
 const [x,y]=mimicMuzzle(e);
 e.shotAngle=Math.atan2(player.y-y,player.x-x);
}
function updateMimic(e,dt){
 const spec=roster[mimicIndex],dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.timer-=dt;
 if(e.debrisAge!==undefined)e.debrisAge+=dt;
 if(e.state==='hidden'){
   if(d<=mimicDetectRadius)wakeMimic(e);
 }else if(e.state==='reveal'){
   if(e.timer<=0){e.state='leap';e.age=0;e.debrisAge=0;e.event++;}
 }else if(e.state==='leap'){
   e.age+=dt;
   const progress=clamp(e.age/mimicLeapTime,0,1);
   e.x=e.jumpStart.x+(e.target.x-e.jumpStart.x)*progress;
   e.y=e.jumpStart.y+(e.target.y-e.jumpStart.y)*progress;
   e.lift=42*Math.sin(progress*Math.PI);
   if(progress===1){
     e.lift=0;e.state='idle';e.timer=.74;
     if(Math.hypot(player.x-e.x,player.y-e.y)<=mimicLandingRadius)harm(22);
     effects.push({x:e.x,y:e.y,age:0,limit:mimicLandingRadius,hit:true});
   }
 }else if(e.state==='idle'){
   e.angle=Math.atan2(dy,dx);
   if(d>23){steerEnemy(e,dx,dy,d,dt,spec.speed);e.motion+=dt*16;}
   if(d<=mimicBiteRadius&&player.inv===0){
     harm(14);e.state='bite';e.biteTimer=.24;
   }else if(e.timer<=0&&d>=104&&d<=spec.reach){
     e.state='charge';e.timer=spec.wind;aimMimic(e);
   }
 }else if(e.state==='bite'){
   e.biteTimer-=dt;
   if(e.biteTimer<=0)e.state='idle';
 }else if(e.state==='charge'){
   if(e.timer>.19)aimMimic(e);
   if(e.timer<=0){
     const [x,y]=mimicMuzzle(e);
     for(const spread of mimicVolley)bolt(x,y,e.shotAngle+spread,365,true,4.5,'spike');
     e.state='strike';e.timer=.19;e.event++;
   }
 }else if(e.timer<=0){
   e.state='idle';e.timer=spec.cool;
 }
}
function drawMimicDebris(e){
 const {x,y}=e.jumpStart,scale=battleScales[mimicIndex]*.5;
 const p=clamp(e.debrisAge/.52,0,1);
 g.save();g.translate(x,y);g.scale(scale,scale);
 const fragments=[[-64,10],[-45,-8],[-29,17],[-12,-14],[17,8],[39,17],[53,-9],[67,8]];
 fragments.forEach(([dx,dy],i)=>{
   const lift=Math.sin(p*Math.PI)*(36+i%3*13);
   mimicScrap(i%scrapShards.length,dx*(.38+.82*p),dy*p-lift-22*(1-p),i*.71+p*(i%2?3:-3),.68+i%3*.15);
 });
 g.restore();
}
function drawMimicWarning(e){
 if(e.state==='reveal'){
   g.beginPath();g.arc(e.target.x,e.target.y,mimicLandingRadius,0,TAU);
   g.fillStyle='#ff935331';g.fill();g.stroke();
   return;
 }
 const [x,y]=mimicMuzzle(e),reach=roster[mimicIndex].reach;
 for(const spread of mimicVolley){
   const a=e.shotAngle+spread;
   line(x,y,x+Math.cos(a)*reach,y+Math.sin(a)*reach,spread===0?'#ffbf90':'#ff9b645c',spread===0?2:1);
 }
}
const sawRushTime=.37,sawContactRadius=38;
function updateSaw(e,dt){
 const spec=roster[2],dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.timer-=dt;
 if(e.state==='idle'){
   e.motion+=dt*2.7;
   steerEnemy(e,dx,dy,d,dt,d>174?spec.speed:d<125?-spec.speed*.5:0,49);
   e.shotTimer=(e.shotTimer??.4)-dt;
   if(e.shotTimer<=0&&d<=350){
     const x=e.x,y=e.y-14,angle=Math.atan2(player.y-y,player.x-x);
     bolt(x+Math.cos(angle)*25,y+Math.sin(angle)*25,angle,290,true,5);
     e.shotTimer=.85;
   }
   if(e.timer<=0&&d<=spec.reach){
     e.state='charge';e.timer=spec.wind;
     e.start={x:e.x,y:e.y};
     const reach=Math.min(d+42,292),angle=Math.atan2(dy,dx);
     e.target={x:clamp(e.x+Math.cos(angle)*reach,45,W-45),y:clamp(e.y+Math.sin(angle)*reach,72,H-35)};
   }
 }else if(e.state==='charge'){
   e.motion+=dt*(5+19*(1-e.timer/spec.wind));
   if(e.timer<=0){e.state='strike';e.timer=sawRushTime;e.event++;e.contact=false;}
 }else{
   e.motion+=dt*31;
   const progress=clamp(1-e.timer/sawRushTime,0,1);
   e.x=e.start.x+(e.target.x-e.start.x)*progress;
   e.y=e.start.y+(e.target.y-e.start.y)*progress;
   if(!e.contact&&Math.hypot(player.x-e.x,player.y-e.y)<=sawContactRadius&&player.inv===0){
     harm(30);e.contact=true;
   }
   if(e.timer<=0){e.state='idle';e.timer=spec.cool;}
 }
}
const supportRadius=174,lightningRadius=38;
function chargeAllies(e){
 return enemies.filter(ally=>ally.i!==mobileIndex&&ally.state!=='hidden'&&ally.hp>0&&Math.hypot(ally.x-e.x,ally.y-e.y)<=supportRadius);
}
function updateChargeMobile(e,dt){
 const allies=chargeAllies(e),dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy),spec=roster[mobileIndex];
 e.timer-=dt;
 const startX=e.x,startY=e.y;
 if(allies.length){
   e.state='support';e.timer=.42;
   for(const ally of allies){
     ally.hp=Math.min(roster[ally.i].hp,ally.hp+14*dt);
     ally.boost=.65;
   }
   const ally=allies.reduce((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)<=Math.hypot(b.x-e.x,b.y-e.y)?a:b);
   const ax=ally.x-e.x,ay=ally.y-e.y,distance=Math.hypot(ax,ay);
   e.angle=Math.atan2(ay,ax);
   if(distance>100)steerEnemy(e,ax,ay,distance,dt,spec.speed);
 }else if(e.state==='charge'){
   if(e.timer<=0){
     e.state='strike';e.timer=.30;e.event++;
     if(Math.hypot(player.x-e.target.x,player.y-e.target.y)<=lightningRadius)harm(18);
   }
 }else if(e.state==='strike'){
   if(e.timer<=0){e.state='idle';e.timer=spec.cool;}
 }else{
   e.state='idle';e.angle=Math.atan2(dy,dx);
   steerEnemy(e,dx,dy,d,dt,d>250?spec.speed:d<132?-spec.speed:0,25);
   if(e.timer<=0&&d<=spec.reach){
     e.state='charge';e.timer=spec.wind;
     e.target={x:player.x,y:player.y};
   }
 }
 e.motion+=Math.hypot(e.x-startX,e.y-startY)/20;
}
function drawSawRush(e){
 const {x,y}=e.target;
 g.setLineDash([]);
 line(e.x,e.y,x,y,'#f9754530',sawContactRadius*2);
 g.setLineDash([8,6]);
 line(e.x,e.y,x,y,'#ffc492',2);
 g.beginPath();g.arc(x,y,sawContactRadius,0,TAU);g.stroke();
}
function chargeCoil(e,side){
 const [x,y]=mobileEmitterTip(side,e.state),scale=battleScales[mobileIndex]*.5;
 return [e.x+x*scale,e.y+(y-2)*scale];
}
function drawChargeMove(e,warning=false){
 if(e.state==='support'){
   for(const ally of chargeAllies(e)){
     const side=ally.x<e.x?-1:1,[x,y]=chargeCoil(e,side);
     const endY=ally.y-enemyBounds[ally.i][2]-(ally.lift||0);
     line(x,y,ally.x,endY,'#52dabb39',9);
     line(x,y,ally.x,endY,'#80e7ce',1.8);
     for(let i=0;i<3;i++){
       const p=(clock*2+i/3)%1;
       oval(x+(ally.x-x)*p,y+(endY-y)*p,2.1,2.1,'#dafff4');
     }
   }
 }else{
   const {x,y}=e.target;
   g.beginPath();g.arc(x,y,lightningRadius,0,TAU);
   g.fillStyle=warning?'#a580f437':'#a580f466';g.fill();
   g.strokeStyle='#d3baff';g.lineWidth=2;g.stroke();
   if(warning){
     line(x-7,y,x+7,y,'#d3baff',1.5);line(x,y-7,x,y+7,'#d3baff',1.5);
   }else{
     for(const side of [-1,1]){
       const [ax,ay]=chargeCoil(e,side),points=[[ax,ay]];
       for(let i=1;i<8;i++){
         const p=i/8,jitter=Math.sin(i*15+side+Math.floor(clock*26)*5)*17;
         points.push([ax+(x-ax)*p+jitter,ay+(y-ay)*p+jitter*.5]);
       }
       points.push([x,y]);
       glowLine(points,'#9b65ff63',12);glowLine(points,'#c6a9ff',5);glowLine(points,'#fff2fd',1.8);
     }
   }
 }
}
const generalSwingTime=.64,generalImpact=.53,generalCone=.76;
const generalThrowRange=398,generalThrowWind=.81,generalThrowFlight=1.28,generalThrowCatch=.24;
const generalThrowDamage=14,generalAxeRadius=29;
function generalRage(allies){
 return clamp(1-allies/6,0,1);
}
function generalDamageMultiplier(rage){return 1+.9*rage;}
function generalSpeedMultiplier(rage){return 1+.55*rage;}
function generalStats(rage){
 const damage=generalDamageMultiplier(rage).toFixed(2).replace('.',',');
 const speed=generalSpeedMultiplier(rage).toFixed(2).replace('.',',');
 return 'Генерал · урон ×'+damage+' · скорость ×'+speed;
}
function generalAxePath(x,y,scale,angle,targetX,targetY){
 const side=Math.cos(angle)<0?1:-1;
 const arm=generalThrowArm*Math.PI/180,heldAngle=arm-84*Math.PI/180;
 // Match the arm, fist and axe head transforms in generalSprite.
 const startX=x+side*scale*(-28-Math.cos(arm)-54*Math.sin(arm)+generalAxeHead*Math.sin(heldAngle));
 const startY=y+scale*(-100-Math.sin(arm)+54*Math.cos(arm)-generalAxeHead*Math.cos(heldAngle));
 const dx=targetX-startX,dy=targetY-startY,d=Math.hypot(dx,dy)||1;
 const reach=Math.min(d,generalThrowRange);
 const endX=clamp(startX+dx/d*reach,22,W-22);
 const endY=clamp(startY+dy/d*reach,22,H-22);
 const axisX=endX-startX,axisY=endY-startY,length=Math.hypot(axisX,axisY)||1;
 const bend=Math.min(56,length*.24)/length;
 return {startX,startY,axisX,axisY,bendX:-axisY*bend,bendY:axisX*bend,side,heldAngle,scale};
}
function generalAxePoint(axe,p){
 const loop=p*TAU,along=(1-Math.cos(loop))*.5,around=Math.sin(loop);
 const x=axe.startX+axe.axisX*along+axe.bendX*around;
 const y=axe.startY+axe.axisY*along+axe.bendY*around;
 return [clamp(x,Math.min(16,axe.startX),Math.max(W-16,axe.startX)),
         clamp(y,Math.min(16,axe.startY),Math.max(H-16,axe.startY))];
}
function generalAxeHits(axe,from,to){
 const [x,y]=generalAxePoint(axe,from),[tx,ty]=generalAxePoint(axe,to);
 const dx=tx-x,dy=ty-y;
 const t=clamp(((player.x-x)*dx+(player.y-y)*dy)/(dx*dx+dy*dy||1),0,1);
 return Math.hypot(player.x-x-dx*t,player.y-y-dy*t)<=generalAxeRadius;
}
function updateGeneralThrow(e,dt,speed){
 const axe=e.axe;
 if(e.state==='throwWind'){
   e.age=Math.min(1,e.age+dt*speed/generalThrowWind);
   if(e.age===1){e.state='throwFlight';e.age=0;e.event++;}
 }else if(e.state==='throwFlight'){
   const before=e.age;
   e.age=Math.min(1,e.age+dt/generalThrowFlight);
   if(player.inv===0){
     const outbound=!axe.hitOut&&before<.5&&generalAxeHits(axe,before,Math.min(e.age,.5));
     const returning=!outbound&&!axe.hitBack&&e.age>=.5&&generalAxeHits(axe,Math.max(before,.5),e.age);
     if(outbound||returning){
       if(outbound)axe.hitOut=true;
       else axe.hitBack=true;
       harm(Math.round(generalThrowDamage*generalDamageMultiplier(e.rage)));
     }
   }
   if(e.age===1){e.state='throwCatch';e.age=0;}
 }else{
   e.age=Math.min(1,e.age+dt*speed/generalThrowCatch);
   if(e.age===1){e.state='idle';e.timer=roster[generalIndex].cool*1.35;e.axe=null;}
 }
}
function updateGeneral(e,dt){
 const spec=roster[generalIndex],dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
 e.rage=generalRage(enemies.filter(ally=>ally!==e&&ally.hp>0).length);
 const speed=generalSpeedMultiplier(e.rage);
 if(e.axe){updateGeneralThrow(e,dt,speed);return;}
 if(e.state==='charge'||e.state==='strike'){
   const before=e.age;
   e.age=Math.min(1,e.age+dt*speed/generalSwingTime);
   if(e.age>=.43)e.state='strike';
   if(before<generalImpact&&e.age>=generalImpact){
     const offset=Math.atan2(dy,dx)-e.angle;
     if(d<=spec.reach&&(d<=18||Math.cos(offset)>=Math.cos(generalCone))){
       harm(Math.round(spec.damage*generalDamageMultiplier(e.rage)));
     }
     e.event++;
   }
   if(e.age===1){e.state='idle';e.timer=spec.cool;}
   return;
 }
 e.timer-=dt*speed;
 e.angle=Math.atan2(dy,dx);
 if(e.timer<=0&&d<=spec.reach*.92){
   e.state='charge';e.age=0;
 }else if(e.timer<=0&&d>=148&&d<=generalThrowRange){
   e.state='throwWind';e.age=0;
   e.axe=generalAxePath(e.x,e.y,battleScales[generalIndex]*.5,e.angle,player.x,player.y);
 }else if(d>56){
   e.state='walk';e.motion+=dt*8*speed;
   steerEnemy(e,dx,dy,d,dt,spec.speed*speed);
 }else{
   e.state='idle';
 }
}
function drawGeneralSweep(e){
 const warning=e.state==='charge',a=e.angle,reach=roster[generalIndex].reach;
 g.beginPath();g.moveTo(e.x,e.y);g.arc(e.x,e.y,reach,a-generalCone,a+generalCone);g.closePath();
 g.fillStyle=warning?'#ef51492d':'#ef51496e';g.fill();
 g.strokeStyle=warning?'#ff9b86':'#ffd4c0';g.stroke();
}
function drawGeneralAxeArc(axe,from,to){
 g.beginPath();g.moveTo(...generalAxePoint(axe,from));
 for(let i=1;i<=16;i++)g.lineTo(...generalAxePoint(axe,from+(to-from)*i/16));
 g.stroke();
}
function drawGeneralThrowWarning(axe){
 g.save();
 g.lineWidth=2;g.setLineDash([6,6]);
 g.strokeStyle='#ff9975b8';drawGeneralAxeArc(axe,0,.5);
 g.strokeStyle='#ff705877';drawGeneralAxeArc(axe,.5,1);
 g.restore();
}
function drawGeneralFlyingAxe(axe,p){
 const [x,y]=generalAxePoint(axe,p);
 g.save();g.lineWidth=7;g.strokeStyle='#f6534655';
 drawGeneralAxeArc(axe,Math.max(0,p-.105),p);
 g.lineWidth=2;g.strokeStyle='#ffac89a8';
 drawGeneralAxeArc(axe,Math.max(0,p-.075),p);
 g.translate(x,y);g.scale(axe.scale*axe.side,axe.scale);
 g.rotate(axe.heldAngle+p*TAU*3);g.translate(0,generalAxeHead);
 g.lineJoin='round';generalPart('axe');g.restore();
}
function updateEnemy(e,dt){
 if(e.hp<=0||!e.rate)return;dt*=e.rate;
 if(e.i===0){updateShooter(e,dt);return;}
 if(e.i===1){updateTank(e,dt);return;}
 if(e.i===generalIndex){updateGeneral(e,dt);return;}
 if(e.i===2){updateSaw(e,dt);return;}
 if(e.i===3){updateMech(e,dt);return;}
 if(e.i===4){updateTrap(e,dt);return;}
 if(e.i===mimicIndex){updateMimic(e,dt);return;}
}

function update(dt){
 if(mode==='inspect'||message)return;
 const mx=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
 const my=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'));
 const [dx,dy]=pointer.touch&&pointer.held?[pointer.x-player.x,pointer.y-player.y]:[mx,my];
 const d=Math.hypot(dx,dy);
 player.snared=Math.max(0,player.snared-dt);
 if(player.snared===0&&d>(pointer.touch&&pointer.held?12:0)){player.x+=dx/d*244*dt;player.y+=dy/d*244*dt;}
 player.x=clamp(player.x,24,W-24);player.y=clamp(player.y,48,H-24);
 player.inv=Math.max(0,player.inv-dt);player.cool-=dt;
 if(pointer.held&&player.cool<=0){
   const closest=enemies.filter(e=>e.hp>0&&e.state!=='hidden').sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y))[0];
   if(!pointer.touch||closest)bolt(player.x,player.y,Math.atan2((pointer.touch?closest.y-enemyBounds[closest.i][2]-(closest.lift||0):pointer.y)-player.y,(pointer.touch?closest.x:pointer.x)-player.x),620,false,4);
   player.cool=.13;
 }
 for(const e of enemies)e.boost=Math.max(0,e.boost-dt);
 for(const e of enemies)if(e.i===mobileIndex&&e.hp>0)updateChargeMobile(e,dt*e.rate);
 for(const e of enemies)if(e.i!==mobileIndex)updateEnemy(e,e.boost>0?dt*1.25:dt);
 for(const b of shots){
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
   if(b.kind==='tankShell'){updateTankShell(b);continue;}
   if(b.foe){if(Math.hypot(player.x-b.x,player.y-b.y)<b.r+12){harm(b.kind==='rearRound'?8:12);b.life=0;}}
   else for(const e of enemies){
     if(e.hp<=0||!enemyHit(e,b.x,b.y,b.r))continue;
     e.hp=Math.max(0,e.hp-12);b.life=0;
     if(e.state==='hidden')wakeMimic(e);
     break;
   }
 }
 shots=shots.filter(b=>b.life>0&&b.x>0&&b.x<W&&b.y>0&&b.y<H);
 for(const e of effects){
   const previous=e.age;
   e.age+=dt;
   if(e.kind==='laser'||e.kind==='blast')continue;
   if(e.kind==='mechWave'){
     const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);
     const angle=Math.atan2(dy,dx)-e.angle;
     const outer=e.limit*clamp(e.age/e.life,0,1),inner=e.limit*previous/e.life;
     if(!e.hit&&d<=outer+12&&d>=inner-12&&(d<=12||Math.cos(angle)>=Math.cos(e.cone))){
       harm(e.damage);e.hit=true;
     }
     continue;
   }
   const r=e.limit*clamp(e.age/.48,0,1);
   const d=Math.hypot(player.x-e.x,player.y-e.y);
   if(!e.hit&&Math.abs(d-r)<17){harm(17);e.hit=true;}
 }
 effects=effects.filter(e=>e.age<(e.life??.55));
}
function arena(){
 g.fillStyle='#181e2d';g.fillRect(0,0,W,H);
 for(let y=25,row=0;y<H;y+=48,row++)for(let x=-40+(row%2)*40,col=0;x<W;x+=80,col++){
   const index=(row*17+col*23)%5;g.fillStyle=['#272c40','#242a3e','#22283a','#2a3045','#252b40'][index];g.fillRect(x+1,y+1,78,46);
   if(index===3){line(x+12,y+28,x+24,y+28,'#3e465c',1);line(x+24,y+28,x+34,y+20,'#3e465c',1)}
 }
 g.strokeStyle='#596383';g.lineWidth=2;g.strokeRect(14,18,W-28,H-36);
 for(const y of [23,H-23])for(let x=30;x<W-30;x+=56)line(x,y,x+18,y,'#9d625b',2);
}
function drawShot(b){
 if(b.kind==='tankShell'||b.kind==='rearRound'){
   g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx));
   if(b.kind==='tankShell'){
     line(-40,0,-6,0,'#ff702a5e',13);
     line(-30,0,-6,0,'#ffb762c9',5);
     oval(0,0,17,14,'#ff8b4059');
     polygon([[-10,-6],[2,-9],[11,-4],[14,0],[11,4],[2,9],[-10,6]],'#f6a14c','#a74532',2);
     line(-3,0,11,0,'#fff0b0',3.3);
   }else{
     line(-11,0,4,0,'#ffd392',3.3);
     line(-4,0,4,0,'#fff0cd',1.8);
   }
   g.restore();
   return;
 }
 if(b.kind==='spike'){
   g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx));
   line(-15,0,-4,0,'#ff815a88',2.2);
   polygon([[-7,-3.5],[1,-3],[8,0],[1,3],[-7,3.5],[-4,0]],'#a5bacc','#6f3a35',1.25);
   line(-3,0,6,0,'#ffe0b6',1.25);
   g.restore();
   return;
 }
 oval(b.x,b.y,b.r+3,b.r+3,b.foe?'#fa6f7e46':'#9de8f14a');
 oval(b.x,b.y,b.r,b.r,b.foe?gold:'#d2f9ff');
}
function drawAttackEffect(e){
 g.save();
 if(e.kind==='laser'){
   const x=e.x+Math.cos(e.angle)*e.limit,y=e.y+Math.sin(e.angle)*e.limit;
   g.globalAlpha=1-e.age/e.life;
   line(e.x,e.y,x,y,'#ff30405a',15);
   line(e.x,e.y,x,y,'#ff5e65da',6);
   line(e.x,e.y,x,y,'#fff1d9',2);
 }else if(e.kind==='blast'){
   const p=e.age/e.life,r=e.limit*Math.min(1,p*2.7);
   const glow=g.createRadialGradient(e.x,e.y,0,e.x,e.y,Math.max(1,r));
   glow.addColorStop(0,'#fff1b7');glow.addColorStop(.4,'#ff9b59dd');glow.addColorStop(1,'#ff432700');
   g.globalAlpha=1-p;
   oval(e.x,e.y,r,r,glow);
   g.beginPath();g.arc(e.x,e.y,r,0,TAU);g.lineWidth=3.5;g.strokeStyle='#ffae74';g.stroke();
   for(let i=0;i<13;i++){
     const a=i*TAU/13+Math.sin(i*3)*.2,d=r*(.47+(i%4)*.13)*(.85+p*.3);
     line(e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,e.x+Math.cos(a)*(d+13),e.y+Math.sin(a)*(d+13),i%2?'#ffe9a3':'#ff713b',2.4);
   }
 }else if(e.kind==='mechWave'){
   const p=e.age/e.life,r=e.limit*p;
   g.globalAlpha=1-p;
   for(const [offset,width,color] of [[0,12,'#fc5c4261'],[0,4,'#ff9770'],[-7,1.8,'#fff1c8']]){
     g.beginPath();g.arc(e.x,e.y,Math.max(0,r+offset),e.angle-e.cone,e.angle+e.cone);
     g.lineWidth=width;g.strokeStyle=color;g.stroke();
   }
   for(let i=0;i<7;i++){
     const a=e.angle+e.cone*(i/3-1),d=r*(.69+(i%3)*.12);
     const x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;
     line(x,y,x+Math.cos(a)*10,y+Math.sin(a)*10,'#ffc384',1.8);
   }
 }else{
   g.globalAlpha=1-e.age/.55;
   g.beginPath();g.arc(e.x,e.y,e.limit*clamp(e.age/.48,0,1),0,TAU);
   g.lineWidth=5;g.strokeStyle=red;g.stroke();
 }
 g.restore();
}
function render(){
 for(const e of enemies){
   const secondSeries=e.i===0&&e.state==='strike'&&e.age>.35&&e.age<.63;
   if(e.hp<=0||(e.state!=='charge'&&e.state!=='reveal'&&!secondSeries))continue;
   g.save();g.setLineDash([7,6]);g.strokeStyle=gold;g.lineWidth=2;
   if(e.i===4)drawTrapZone(e);
   else if(e.i===3)drawMechAttack(e,true);
   else if(e.i===generalIndex)drawGeneralSweep(e);
   else if(e.i===2)drawSawRush(e);
   else if(e.i===mimicIndex)drawMimicWarning(e);
   else if(e.i===mobileIndex){g.setLineDash([5,6]);drawChargeMove(e,true);}
   else if(e.i===1){
     const {x,y,angle}=tankMuzzle(e,'charge'),reach=roster[1].reach;
     line(x,y,x+Math.cos(angle)*reach,y+Math.sin(angle)*reach,'#ffc68b',1.4+2.3*e.power);
   }else if(e.i===0){
     const {x,y,angle}=shooterMuzzle(e,'charge');
     for(const spread of shooterLaserSpread){
       const a=angle+spread;
       const limit=roomBeamLength(x,y,a,shooterLaserRange);
       line(x,y,x+Math.cos(a)*limit,y+Math.sin(a)*limit,spread===0?'#ff8e90ba':'#ff687044',1.2);
     }
   }
   g.restore();
 }
 for(const e of enemies){
   if(e.debrisAge!==undefined)drawMimicDebris(e);
   if(e.hp>0&&e.i===mobileIndex&&(e.state==='support'||e.state==='strike'))drawChargeMove(e);
   if(e.hp>0&&e.i===generalIndex&&e.state==='strike'&&Math.abs(e.age-generalImpact)<.085)drawGeneralSweep(e);
   if(e.hp>0&&e.state==='throwWind')drawGeneralThrowWarning(e.axe);
 }
 for(const e of effects)drawAttackEffect(e);
 for(const e of [...enemies].sort((a,b)=>a.y-b.y)){
   if(e.hp<=0)continue;
   const recoilEnded=e.i===0&&e.state==='strike'&&!(e.flash>0);
   const pose=recoilEnded?'charge':e.state;
   const attack=e.i===generalIndex?e.age:e.attack;
   sprite(e.i,e.x,e.y,battleScales[e.i],clock,e.angle,pose,attack,e.lift||0,e.motion,e.rage,e);
   if(e.i===3&&e.state==='strike'&&e.attack!==0)drawMechAttack(e,false);
   if(e.state!=='hidden'){
     rect(e.x-17,e.y+23,34,4,ink,null);rect(e.x-17,e.y+23,34*e.hp/roster[e.i].hp,4,e.boost>0?'#80e7ce':red,null);
   }
 }
 for(const b of shots)drawShot(b);
 for(const e of enemies)if(e.hp>0&&e.state==='throwFlight')drawGeneralFlyingAxe(e.axe,e.age);
 if(message){rect(260,243,480,62,'#101522');g.fillStyle='#fff';g.textAlign='center';g.font='600 22px system-ui';g.fillText(message,500,282);}

}
reset('wave');
const defaults=enemies;enemies=[];
return function(dt,units){
 clock+=dt;sync(player,canvas);
 enemies=units.map(u=>{
  const i=u.archIndex;
  const e=u.model??={...defaults[i],timer:.65+Math.random()*.95};
  e.rate=u.rate??1;
  e.x=(u.x-A.x)*W/A.w;e.y=(u.y-A.y)*H/A.h+enemyBounds[i][2]+(e.lift||0);
  e.hp=roster[i].hp*u.hp/u.maxHp;
  if(e.state==='hidden'&&u.hp<u.maxHp)wakeMimic(e);
  return e
 });
 update(dt);
 room.archSnare=player.snared;
 units.forEach((u,j)=>{
  const e=enemies[j];place(u,canvas,e.x,e.y-enemyBounds[e.i][2]-(e.lift||0));
  collideRocks(u,false);
  e.x=(u.x-A.x)*W/A.w;e.y=(u.y-A.y)*H/A.h+enemyBounds[e.i][2]+(e.lift||0);
  u.hp=Math.min(u.maxHp,Math.max(u.hp,e.hp*u.maxHp/roster[e.i].hp));
  u.state=e.state==='hidden'?'dormant':'move';
 });
 g.clearRect(0,0,W,H);render();return canvas
}
}
function enter(){
 if(!active()||run.level===6)return false;
 if(run.level===2&&run.roomIdx===2){
  room.rocks=room.rocks.filter(k=>k.decor);
  room.props=room.props.filter(p=>p.y>A.y+A.h-75&&(p.x<A.x+165||p.x>A.x+A.w-165));
  room.permanentDecor=(room.permanentDecor||[]).filter(p=>p.side===1);
  room.rocks=room.rocks.filter(k=>k.y>A.y+A.h-115);
  for(const [x,k] of [[A.x+72,'cell'],[A.x+A.w-72,'pylon']]){
   const y=A.y+A.h-55;
   if(!room.props.some(p=>Math.hypot(p.x-x,p.y-y)<50)&&!room.rocks.some(r=>x>r.x-30&&x<r.x+r.w+30&&y>r.y-30&&y<r.y+r.h+30))room.props.push(makeProp(k,x,y));
  }
  room.floor=makeFloor(room);
  room.wavesLeft=0;room.mikeIntro=1.2;room.mikePhase=0;
  room.archStep=makeOmega();soundtrack('eyes');banner('ОМЕГА МАЙК','Омега-глаза');sfx('boss');
 }else{
  room.archStep=makeTroops();soundtrack('world');room.wavesLeft=run.level>=4?2:1;
  spawnWave();for(const m of room.mimicSpots)spawnEnemy('archMimic',m.x,m.y,true);
 }
 return true
}
function init(e){
 if(!room?.archStep)return;
 e.archUnit=true;
 if(room.mikePhase){
  if(e.type==='mikeStation'){soundtrack('station');scaleHP(e,930,91)}
  else scaleHP(e,480,31);
 }else{
  const i=e.archIndex=e.type==='archMimic'?5:+e.type.slice(6);
  if(i===5)scaleHP(e,120*(1+.14*(run.level-1))*1.3,24);
  e.state=i===5?'dormant':'move';
 }
}
function core(){
 soundtrack('mike');
 enemies.push(scaleHP({type:'mikeCore',x:W/2,y:A.y+A.h*270/940,alive:true,hidden:false,flash:0,kx:0,ky:0,stunT:0,slowT:0,dotT:0,dotAcc:0,t:0,archUnit:true,rig:{shieldDown:true}},2700,88));
}
function blockPlayer(p){
 if(room.mikePhase!==2&&room.mikePhase!==3)return;
 const e=enemies.find(e=>e.alive&&e.archUnit&&(e.type==='mikeStation'||e.type==='mikeCore'));
 if(!e)return;
 const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy),r=e.r+p.r+1;
 if(d>=r)return;
 p.x=e.x+(d?dx/d:0)*r;p.y=e.y+(d?dy/d:1)*r;
 const lo=A.y+p.r,hi=A.y+A.h-p.r;
 if(p.y<lo||p.y>hi){
  p.y=clamp(p.y,lo,hi);
  const x=Math.sqrt(Math.max(0,r*r-(p.y-e.y)**2));
  p.x=e.x+(dx<0?-1:1)*x;
 }
}
function tick(dt){
 if(!room.archStep)return;
 const units=enemies.filter(e=>e.alive&&e.archUnit);
 room.archCanvas=room.mikePhase==null?room.archStep(dt,units):room.archStep(dt*Math.max(0,...units.map(e=>e.rate??1)),room.mikePhase,units);
}
function draw(){
 if(!room.archCanvas)return;
 ctx.save();
 const canvas=room.archCanvas,pad=canvas.omegaPad||0,extra=pad*A.h/(canvas.height-2*pad);
 ctx.drawImage(canvas,A.x,A.y-extra,A.w,A.h+2*extra);
 if(room.mikePhase===1)for(const e of enemies)if(e.archUnit&&e.alive){
 ctx.fillStyle='#160e20';ctx.fillRect(e.x-26,e.y+39,52,5);ctx.fillStyle=e.type==='mikeEyeL'?'#ff5362':'#aade51';ctx.fillRect(e.x-25,e.y+40,50*e.hp/e.maxHp,3)}
 ctx.restore()
}
let portraitCanvas;
function portrait(g){
 if(!portraitCanvas)portraitCanvas=makeOmega(true);
 g.drawImage(portraitCanvas,55,0,1330,880,-108,-79,216,143);
}
return {enter,init,core,tick,draw,portrait,blockPlayer}
})();
