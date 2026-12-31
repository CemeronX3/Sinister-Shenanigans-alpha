// Training destinations use the same room and difficulty logic as the campaign.
const LOCATIONS=trainingZones.map((name,i)=>({
 name:name.toUpperCase(),zone:i+1,c:trainingColors[i],
 x:34+i%3*303,y:148+Math.floor(i/3)*221,w:286,h:205
}));
const BOSS_UNLOCK={x:282,y:520,w:396,h:43};

function openTrainingMenu(){
 ui.locations=false;state='trainingmenu';sfx('pick')
}
function updateTrainingMenu(){
 const back=pressed.has('Escape')||mouse.clicked&&hit(navExit);
 if(back){
  if(ui.locations)openTrainingMenu();else state='lobby';
  return
 }
 const choose=(b,i)=>pressed.has('Digit'+(i+1))||mouse.clicked&&hit(b);
 if(ui.locations){
  const tab=mouse.clicked&&BOSS_DIFFICULTIES.find(b=>hit(b));
  if(tab||pressed.has('KeyQ')){
   ui.locationHard=tab?tab.hard:!ui.locationHard;
   sfx('pick');return
  }
  const dest=LOCATIONS.find(choose);
  if(dest){
   clearInput();ui.locations=false;ui.hint=ui.banner=ui.npcLine=null;paused=false;
   sfx('door');startRun(dest.zone,null,1,0,ui.locationHard)
  }
  return
 }
 if(choose(TRAINING_MENU.waves,0))startTraining();
 else if(choose(TRAINING_MENU.bosses,1))openBossGate();
 else if(choose(TRAINING_MENU.locations,2)){
  ui.locations=true;ui.locationHard=!!save.hard;sfx('pick')
 }
}
function drawTrainingMenu(){
 const {g,txt,r,header,tile,dim,ink,cyan,red,acid,gold,bg}=bridge();
 const violet='#bda5ff';
 if(ui.locations){
  header('ЛОКАЦИИ',violet,'ТРЕНИРОВКА   /   УРОВЕНЬ 1');
  const {action}=bridge();
  for(const b of BOSS_DIFFICULTIES)action(b,b.label,b.hard?red:acid,true,b.hard===ui.locationHard);
  txt('Выбери локацию',34,110,15,dim);
  if(!touch.on)txt('[Q]  Сменить режим',926,110,14,dim,'right');
  for(const dest of LOCATIONS){
   const {x,y,w,h,name,c,zone}=dest,hot=hit(dest);
   tile(dest,hot?c:'#3b4561',hot?'#232e49':'#141c30',hot?3:1);
   locationArt(x+4,y+4,w-8,134,zone,c);
   r(x+4,y+138,w-8,2,c);
   txt(name,x+14,y+163,17,ink,'left',w-54);
   txt('УРОВЕНЬ 1',x+14,y+185,12,c);
   if(!touch.on)txt('['+zone+']',x+w-52,y+175,14,dim,'right');
   drawTravelArrow(x+w-28,y+173,c,hot)
  }
  return
 }
 header('ТРЕНИРОВОЧНЫЙ ЗАЛ',gold,'БАЗА   /   ТРЕНИРОВКА');
 const ready=BOSS_TARGETS.filter(t=>bossUnlocked(t.id)).length;
 const cards=[
  [TRAINING_MENU.waves,cyan,'БЕСКОНЕЧНЫЕ ВОЛНЫ','Враги из всех локаций','Босс каждые пять волн','НАЧАТЬ'],
  [TRAINING_MENU.bosses,gold,'БОССФАЙТЫ','Боссы и минибоссы','Открыто '+ready+' из '+BOSS_TARGETS.length,'ВЫБРАТЬ БОССА'],
  [TRAINING_MENU.locations,violet,'ЛОКАЦИИ','В любую из шести локаций','Старт с первого уровня','ВЫБРАТЬ ЛОКАЦИЮ']
 ];
 cards.forEach(([b,c,name,desc,note,go],i)=>{
  const {x,y,w,h}=b,hot=hit(b);
  tile(b,hot?c:'#424968',hot?'#202e48':'#141c30',hot?3:1);
  const art={x:x+4,y:y+4,w:w-8,h:207};
  if(i===2)travelPortal(art,c);else sectorArt(art,i+2,c);
  r(x+4,y+211,w-8,2,c);
  txt(name,x+16,y+250,19,c,'left',w-32);
  txt(desc,x+16,y+286,15,ink,'left',w-32);
  txt(note,x+16,y+312,15,dim,'left',w-32);
  r(x+15,y+h-68,w-30,49,hot?'#f7fbff':c);
  txt(go+(touch.on?'':'   ['+(i+1)+']'),x+w/2,y+h-43,15,bg,'center',w-42)
 })
}
function drawTravelArrow(x,y,c,hot){
 const {g,p,r}=bridge();
 g.save();g.translate(x,y);
 p('M-16 -16H16V16H-16Z',hot?c:'#10182b',c,1.3);
 const stroke=hot?'#10182b':c;
 r(-8,-1,14,2,stroke);p('M0 -7L7 0 0 7',null,stroke,2.2);g.restore()
}
function unlockBossReplays(){
 if(BOSS_TARGETS.every(t=>bossUnlocked(t.id)))return;
 save.allBossReplays=true;
 persist();sfx('pick')
}
function drawBossUnlock(ready){
 const {g,p,r,tile,txt,acid,bg,cyan,gold}=bridge();
 const b=BOSS_UNLOCK,hot=!ready&&hit(b),c=ready?acid:gold,col=hot?bg:c;
 tile(b,c,hot?c:'#162039',1.5);
 g.save();g.translate(b.x+24,b.y+21);
 if(ready)p('M-8 0L-2 6 9 -6',null,col,3);
 else{
  p('M-5 0V-5Q-5 -14 3 -11Q7 -10 7 -6',null,col,2.2);
  r(-8,-2,16,11,col);r(-1,-.5,2,6,hot?c:'#162039')
 }
 g.restore();
 txt(ready?(storageUnavailable?'БОССЫ ОТКРЫТЫ ДО ПЕРЕЗАГРУЗКИ':'ВСЕ БОССЫ ДОСТУПНЫ'):'РАЗБЛОКИРОВАТЬ ВСЕХ БОССОВ'+(touch.on?'':'   [U]'),490,542,ready?15:16,col,'center',337)
}
function travelPortal(b,c){
 const {g,p,r,glow,crop,grad}=bridge();
 crop(b,()=>{
  g.translate(b.x+b.w/2,b.y+104);
  r(-148,-106,296,217,grad(-106,210,'#11132e','#503277','#8a78d4'));
  for(let j=0;j<66;j++)r(j*37%284-142,(j*59)%194-102,j%4?1:2,2,'#cecafe80');
  glow(0,0,125,114,'#aa89ff84');
  for(const d of [-1,1]){
   g.save();g.scale(d,1);
   p('M-1 60L42 29 59 34 104 -12 123 4 161 -38V120H-1Z','#372652');
   p('M-1 97L64 65 94 28 117 32 152 -6V114H-1Z','#12152c');
   for(let i=0;i<2;i++){g.save();g.translate(92+i*36,50-i*22);g.rotate(.1+i*.05);p('M-10 56V-58L0 -77 10 -58V56Z','#12152d','#947ace',1.5);r(-4,-55,3,52,c);g.restore()}
   g.restore()
  }
  g.save();g.translate(0,-6);
  for(let i=0;i<3;i++){
   g.beginPath();g.arc(0,0,73-i*6,0,Math.PI*2);
   if(!i){g.fillStyle='#111937';g.fill()}
   g.strokeStyle=[c,'#534583','#66ecffab'][i];g.lineWidth=i===1?4:2;g.stroke()
  }
  glow(0,0,67,67,'#648dffc9');
  for(let i=0;i<6;i++){
   g.save();g.rotate(Math.PI*i/3+time*.13);g.translate(0,-70);
   p('M0 -13L10 0 0 13 -10 0Z',trainingColors[i],'#14152f',3);
   p('M0 -7V7L-5 0Z','#fff9');g.restore()
  }
  g.translate(0,Math.sin(time*2)*4);
  p('M0 40Q-30 9 -30 -9A30 30 0 0 1 30 -9Q30 9 0 40Z','#e4e1ff','#141332',4);
  p('M0 32V-6L25 -11Q25 2 0 32Z','#a792fd');
  p('M0 -28L18 -10 0 8 -18 -10Z','#1e2146');
  p('M0 -20L10 -10 0 0 -10 -10Z','#86fcff');
  g.restore()
 })
}

// Small landscape illustrations. Paths and immutable layers are rasterized once at 2x.
const destinationViews=new Map();
function paintDestination(zone,c){
 const cv=document.createElement('canvas');
 cv.width=556;cv.height=268;
 const g=cv.getContext('2d');
 g.scale(2,2);g.lineJoin='round';g.lineCap='round';
 const {r,p,glow,grad}=deckKit(g),dark='#0c1226';
 const disk=(x,y,s,f)=>{g.beginPath();g.arc(x,y,s,0,7);g.fillStyle=f;g.fill()};
 const at=(x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);f();g.restore()};
 const sky=[['#3c2d56','#c56653','#ffbd68'],['#101b51','#4755b3','#91f6ff'],['#68ece7','#116c94','#13143d'],['#1a1339','#842665','#fe7090'],['#2a1137','#a92538','#ff912a'],['#141948','#574495','#d296ef']][zone-1];
 r(0,0,278,134,grad(0,124,...sky));
 for(let j=1;j<=52;j++)r(j*83%278,j*j*57%117,j%3?1:2,1,'#ffffff77');
 if(zone===1){
  glow(105,55,95,85,'#ffbd4286');disk(105,55,34,'#fff5a4');
  for(let y=54;y<85;y+=7)r(68,y,74,2,'#f09352');
  p('M0 69L44 54 66 72 101 68 130 78 168 54 230 55 278 30V134H0Z','#924554');
  p('M0 46L18 48 23 69 36 72 40 26 67 34 72 77 93 86 149 93 162 83 166 48 179 44 185 24 210 24 216 67 227 77 242 60 278 57V134H0Z','#532945');
  p('M40 26L67 34 72 77 63 68 59 37ZM185 24L193 28 189 69 183 80Z','#ae5556');
  p('M0 89L49 84 116 96 188 83 235 88 278 77V134H0Z','#c76e53');
  p('M106 92L176 99 138 106 205 120 165 134H61L125 111 161 101Z','#ffc276');
  p('M0 85L95 104 114 117 59 134H0ZM278 61L248 65 238 94 213 97 175 118 198 134H278Z','#241a34');
  at(206,89,.87,()=>{
   g.rotate(.19);
   p('M-28 -4L-18 -24 3 -28 24 -19 30 4 17 11 15 24H-10L-15 13 -26 11Z','#ffdd98','#321d36',3);
   p('M-23 -5L-14 -15 -5 -9 -9 3 -20 3ZM6 -8L17 -17 22 -4 19 4H9ZM-2 0L3 10H-6Z','#491e39');
   for(let j=0;j<3;j++)r(-6+j*7,16,3,8,'#673442')
  });
  for(let [x,y] of [[30,62],[63,83],[249,35]])at(x,y,.75,()=>{g.rotate(-.22);r(-3,0,6,65,dark);r(-18,7,36,4,dark);r(-13,14,26,3,dark)})
 }else if(zone===2){
  glow(153,71,130,94,'#78efffb3');
  for(let j=0;j<19;j++){let y=48+j*23%49;r(j*16,y,13,97,'#29357888')}
  for(const d of [-1,1]){
   g.save();g.translate(139,0);g.scale(d,1);
   p('M26 126L115 32 168 19V31L45 129Z','#192448');p('M45 108L119 35 153 29',null,'#9effff',2);
   for(const [x,y,w] of [[4,30,22],[34,51,22],[72,29,30],[118,6,29]]){
    r(x,y,w,128,'#111944');r(x,y,w,2,'#a0faff');r(x+4,y+4,w*.4,115,'#2d3476');
    r(x+3,y+6,2,80,'#66f9ff');r(x+w-5,y-12,1,24,c);
    for(let j=0;j<9;j++)r(x+w*.55,y+j*7+8,w*.34,2,j%4?'#70bcff':'#fff7be');
    r(x-4,y+18,w+6,4,dark)
   }
   p('M0 134L78 92 155 79V134Z',dark);p('M3 126L78 97 145 86',null,'#50dbff',1.7);g.restore()
  }
  p('M110 124L124 37 139 7 154 37 168 124Z','#171f54','#bcfaff',2);
  p('M139 17L143 46 139 92 135 46Z','#96ffff');glow(139,43,26,51,'#43feff70');
  for(let i=0;i<6;i++)r(124-i,82+6*i,30+i*2,2,'#76dcff')
 }else if(zone===3){
  for(let j=0;j<8;j++)at(j*43,0,1,()=>p('M0 0H24L-21 110H-84Z','#c4ffff29'));
  for(let j=0;j<39;j++){let x=j*67%278,y=j*51%126;disk(x,y,j%3+1,'#c9ffef70');disk(x,y,j%3,'#106a83')}
  p('M0 14L17 25 35 79 64 92 96 95 140 120 164 114 216 90 246 43 278 29V134H0Z','#153464');
  p('M0 41L20 64 27 91 83 117 181 128 257 75 278 63V134H0Z',dark);
  for(let j=0;j<6;j++)at([30,60,81,220,235,263][j],128,.64+j%2*.36,()=>{
   g.rotate((j-2)*.105);p('M0 6Q16 -19 1 -48Q-7 -60 1 -76M0 -14L-15 -32V-51M9 -32L24 -47 23 -62',null,j%2?'#296399':'#29b8c1',5)
  });
  for(const [x,y,s] of [[137,48,1],[199,39,.47],[88,67,.49]])at(x,y,s,()=>{
   glow(0,4,61,53,'#5affeca8');
   for(let u=-2;u<=2;u++)at(u*10,9,1,()=>p('M0 0C-13 24 20 27 -1 52',null,'#a1f9ff',2.6));
   p('M-37 8Q-34 -30 0 -30Q33 -30 37 8L25 15 13 8 0 16 -13 8 -24 15Z',grad(-30,45,'#efffff','#52edf9','#525bc0'),'#c3ffff',2);
   p('M-21 -3Q-19 -19 -4 -20',null,'#fff',4);disk(0,0,5,'#fff')
  })
 }else if(zone===4){
  for(let i=0;i<15;i++){
   const x=(i*53)%282,y=16+(i*37)%99;
   r(x,y,21,100,'#2a1c52');r(x+1,y,19,2,c);
   for(let j=1;j<10;j++)r(x+4,y+j*7,2+((j*i)%14),2,'#f597d86e')
  }
  p('M42 134L110 70H168L236 134Z','#270f3a');
  for(let j=0;j<7;j++)r(108-8*j,74+j*j*1.6,63+16*j,1,c);
  glow(136,57,94,76,'#ff4791b0');
  at(139,59,1,()=>{
   g.rotate(-.11);
   for(const [x,y,f] of [[-6,3,'#21eafa'],[6,-3,'#ff4774'],[0,0,dark]])r(x-52,y-38,104,76,f);
   p('M-32 -15L-16 0 -32 15M-7 15H27',null,'#fb7eac',7);r(12,-19,18,5,'#fff');
   r(-66,7,33,4,'#ff4d8f');r(19,-8,51,3,'#93edfc')
  });
  for(let j=0;j<16;j++)r(j*47%270,j*61%125,16+j%4*9,1+j%3,j%3?'#ff6a9caa':'#78eeff')
 }else if(zone===5){
  glow(143,82,123,102,'#ff5a13ca');
  p('M0 62L49 30 79 62 140 19 160 46 189 49 214 27 278 65V134H0Z','#951931');
  p('M0 96L90 65 185 79 248 52 278 93V134H0Z','#40142b');
  p('M0 134V98L104 82 156 87 278 73V134Z',grad(79,56,'#ffdd60','#ff670f','#b71630'));
  for(let j=0;j<23;j++)r(j*47%278,92+j*23%41,13+j%3*14,2,'#ffdc6f');
  for(const [x,y,k] of [[81,46,.77],[193,38,.9],[135,15,1.21]])at(x,y,k,()=>{
   p('M-24 68L-20 11 -27 -7 -11 5 0 -11 10 5 26 -7 18 11 26 68Z','#291128');
   r(-12,19,4,28,'#ff6f31');r(7,19,4,28,'#ff6f31');r(-2,11,4,28,'#ffb24d')
  });
  p('M0 76L70 85 87 72H175L199 65 266 70 278 64V91L194 82 104 97 64 92 0 99Z','#451129');
  p('M0 60L26 102 97 115 116 134H0ZM278 53L245 92 227 107 174 128 169 134H278Z',dark);
  p('M120 91V70Q135 47 150 70V91Z','#ff8d22');r(132,70,6,20,'#fff6a0');glow(135,83,39,35,'#ffb421ab')
 }else{
  glow(139,53,93,76,'#edc8fd8f');
  for(const [x,y,s] of [[30,36,.8],[85,61,.52],[191,50,.71],[251,26,1]])at(x,y,s,()=>{
   p('M-16 156V11L-8 0 0 -30 9 0 16 11V156Z','#231f4b','#b4a7fb',1.8);
   p('M-5 79V18L0 8 5 18V79Z','#8f72d6');r(-13,24,26,3,'#131635');r(-13,51,26,3,'#131635')
  });
  for(let j=0;j<8;j++){r(74+j*5,128-j*5,130-10*j,5,'#3b2f65');r(74+j*5,128-j*5,130-j*10,1,c)}
  disk(139,49,39,'#efe4fe');disk(139,49,35,'#231a50');glow(139,46,29,34,'#bd7bfbb7');
  p('M139 17L146 40 166 49 146 57 139 81 132 57 112 49 132 40Z','#c496ff','#fff4e6',2);
  p('M139 33L145 49 139 65 133 49Z','#fff9ff');
  p('M0 82L77 111 94 134H0ZM278 68L242 91 201 99 177 134H278Z','#181736');
  for(let x of [61,216]){r(x-4,75,8,41,'#261e4d');glow(x,75,17,17,'#ceb0ffad');disk(x,75,4,'#fff4d7')}
 }
 r(0,0,278,134,grad(0,134,'#10122f11','#0e102a00','#070d2477'));
 return cv
}
function locationArt(x,y,w,h,zone,c){
 let panel=destinationViews.get(zone);
 if(!panel){panel=paintDestination(zone,c);destinationViews.set(zone,panel)}
 const g=ctx;
 g.save();g.translate(x,y);g.drawImage(panel,0,0,w,h);
 for(let j=0;j<14;j++){
  const u=j*71%269+5,v=126-(j*63+time*(j%3+2)*3)%120;
  g.fillStyle=zone===5?'#ffe676':'#fffffb';
  g.globalAlpha=.58+.40*Math.cos(2*time+j);
  g.fillRect(u,v,j%3?1.5:2.5,zone===5?4:1.8)
 }
 g.restore()
}
