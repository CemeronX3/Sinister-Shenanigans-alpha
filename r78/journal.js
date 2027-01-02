// Engine events drive the journal. Nothing in the renderer awards progress.
const questDesk=(()=>{
const price={"drive:1":600,"drive:2":1100,"drive:3":900,"left:1":300,"left:2":850,"left:3":1000,"right:1":300,"right:2":950,"right:3":1050,"gun:1":900,"gun:2":1300,"armor:1":550,"armor:2":950,"mod:core":1200,"mod:survival":1800,"mod:shield":900};
const chains={
 tesla:[
  {title:'Запасные части',event:'salvage',need:8,reward:120,
   goal:'Собери 8 катушек в боевых комнатах. Подойди к бирюзовым деталям, которые выпадают из врагов.',
   lines:['Можешь отступить на полшага? Ты стоишь на последней целой катушке.','Я собираю три машины. Выгорела вся проводка, а у местных железяк ещё цела. Принесёшь восемь катушек?'],
   during:'Подойди к катушке. Магнит сделает остальное. И держи её подальше от экрана.',
   after:'Восемь. Хватит на три силовых контура. Странно… я подключил один, а проснулись все три.'},
  {title:'Обратный ток',event:'block',need:6,reward:180,
   goal:'Отрази щитом 6 атак в забеге. Направляй щит в сторону удара. На компьютере удерживай ПКМ.',
   lines:['Смотри на осциллограф. Каждый раз, когда я трогаю один контур, два других бьют током.','Я подключил датчик к твоему щиту. Мне нужны шесть импульсов снаружи. Свои пальцы я уже проверил.'],
   during:'Попробуй против стрелков. Поверни щит к ним и дай им выстрелить.',
   after:'Поймал скачок. Когда один контур гаснет, остальные забирают его мощность. Запомни это.'},
  {title:'Чистый сигнал',event:'clean',need:3,reward:250,
   goal:'Зачисти 3 боевые комнаты без потери здоровья. Можно за несколько забегов. Щитами пользоваться можно.',
   lines:['Ты спрашивал, что у меня с глазами. Я однажды решил, что при сварке можно обойтись без фильтра.','Теперь смотрю через экран. Он же пишет твои движения. Проведи три чистых боя, и я научу машины уклоняться.'],
   during:'Попадание сбивает запись только в этой комнате. Всё, что мы уже записали, у меня на диске.',
   after:'Чисто. Ярим уже повторяет твои шаги. Он, кстати, сам выбрал себе меч.'},
  {title:'Отпечаток звезды',event:'star',need:1,reward:350,
   goal:'Победи Звезду смерти или Звезду Опустошителя в Пустоши. Победа в режиме боссфайтов тоже подходит.',
   lines:['Я восстановил Ярима и Еррора. А вот копия Вечной звезды молчит. Ей не хватает первого импульса.','У Звезды в Пустоши такой же ритм перед гибелью. Победи её. Я успею снять показания.'],
   during:'Если ты уже побеждал Звезду, можешь вызвать её через боссфайты в тренировке.',
   after:'Есть сигнал! Подожди… Это не запись. Она отвечает. Все три машины заперли меня в мастерской.'},
  {title:'Перегрузка',event:'trio',need:1,reward:600,
   goal:'Выключи три машины за один бой. Выбери первую цель. После каждой победы оставшиеся мехи поглощают энергию павшего.',
   lines:['Они выучили твою манеру боя. У каждой машины по пять тысяч прочности. Когда останется одна, будет десять.','Какую бы ты ни оставил напоследок, она вспомнит атаки двух других. Я открою шлюз по твоему сигналу.'],
   during:'Порядок выбираешь ты. Если не вышло, у стола меха-машин можно сразу запустить бой снова.',
   after:'Я впервые слышу, как здесь тихо. Спасибо. С этого дня я сам сажусь в кабину. А чем её оснастить, решай ты.'}
 ]
};
const sideTalk=[
 ['А что с твоей рукой?', 'Магнит. Я уронил в шахту ключ на двенадцать. Вместо него достал дверь от лифта. С тех пор мощность регулируется.'],
 ['Зачем тебе мой щит?', 'На стенде щит всегда стоит прямо. А ты разворачиваешься в последний момент. Я хочу измерить именно этот скачок.'],
 ['Ты видишь меня через экран?', 'Вижу. Даже царапину на левом плече. Единственный минус — когда экран обновляется, я на секунду вижу собственный затылок.'],
 ['Почему именно Звезда?', 'С Вечной звезды я успел снять только внешний контур. А здесь, в Пустоши, у её младшей копии та же частота. Проверял трижды.'],
 ['Кого оставить напоследок?', 'Звезду, если умеешь читать лучи. Ярима, если умеешь держать дистанцию. Еррора… если у тебя со зрением лучше, чем у меня.']
];
const jobs=chains.tesla,parts=['drive','left','right','gun','armor'];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function equipment(src,owned){
 const rig={};
 for(const k of parts)rig[k]=Number.isInteger(src?.[k])&&owned.includes(k+':'+src[k])?src[k]:0;
 rig.modules=[...new Set(Array.isArray(src?.modules)?src.modules:[])].filter(x=>typeof x==='string'&&owned.includes('mod:'+x)).slice(0,2);
 return rig
}
function restore(raw,target){
 const q=raw.questLog?.tesla,num=(v,n)=>Number.isInteger(v)?clamp(v,0,n):0;
 const stage=num(q?.stage,jobs.length),active=stage<jobs.length&&q?.active===true;
 target.tesla=stage===jobs.length;
 target.questLog={...target.questLog,tesla:{stage,active,count:active?num(q.count,jobs[stage].need):0}};
 const data=raw.teslaGarage;
 const owned=target.tesla&&Array.isArray(data?.owned)?Object.keys(price).filter(id=>data.owned.includes(id)):[];
 target.teslaGarage={owned,config:equipment(data?.config,owned)};
 if(!target.tesla&&target.char==='tesla')target.char='warden'
}
const log=()=>save.questLog?.tesla||{stage:0,count:0,active:false};
let origin='lobby',selected=0,page=0,toast='',toastUntil=0,box=null,notice='',debrief=false;
const done=()=>log().stage===jobs.length;
const ready=()=>log().active&&log().count>=jobs[log().stage].need;
function commit(patch){
 if(spritePreviewSave)return false;
 const next={...save,...patch};
 if(!persist(next)){notice='Сохранение недоступно. Проверь место в браузере.';sfx('deny');return false}
 Object.assign(save,patch);return true
}
function storeLog(q,patch={}){
 return commit({...patch,questLog:{...save.questLog,tesla:q}})
}
function accept(){
 const q=log();if(q.active||done()||selected!==q.stage)return;
 if(storeLog({...q,active:true,count:0})){
  sfx('pick');page=0;
  if(q.stage===4)launch();else close()
 }
}
function redeem(){
 const q=log(),job=jobs[q.stage];
 if(!job||!ready())return false;
 const final=q.stage===jobs.length-1,patch={coins:save.coins+job.reward};
 if(final)patch.tesla=true;
 if(!storeLog({stage:q.stage+1,active:false,count:0},patch))return false;
 sfx('ult');selected=Math.min(jobs.length-1,q.stage+1);page=0;
 notice='Получено  +'+job.reward+' монет';return true
}
function eligible(){
 return state==='run'&&run&&P&&!P.dead&&!spritePreviewSave&&!paused&&!run.mech&&!run.trainingCircuit&&!run.trainingBoss&&!run.bossStart&&!run.starPractice&&!run.questPractice&&!run.rewarded
}
function listening(name){
 const q=log(),job=jobs[q.stage];
 return !!(q.active&&job?.event===name&&q.count<job.need)
}
function earn(name){
 const q=log(),job=jobs[q.stage];
 if(!listening(name)||spritePreviewSave)return false;
 const count=q.count+1;
 if(!storeLog({...q,count}))return false;
 toast=count===job.need?'Готово  ·  '+job.title:job.title+'   '+count+' / '+job.need;
 toastUntil=time+2.25;
 if(count===job.need)sfx('pick');
 return true
}
function combatEvent(name){
 if(!eligible()||!listening(name))return;
 if(name==='block'){
  if(!P.shield)return
 }
 if(name==='clean'&&(room.questHit||room.kind!=='combat'))return;
 earn(name)
}
function drop(e){
 if(!eligible()||!listening('salvage')||room.kind!=='combat'||e.noToken||e.goldAlly)return;
 const left=jobs[0].need-log().count,loot=room.windings??=[];
 if(loot.length<left)loot.push({x:clamp(e.x,A.x+16,A.x+A.w-16),y:clamp(e.y,A.y+18,A.y+A.h-16),t:time});
}
function gather(dt){
 if(!room?.windings?.length||!eligible())return;
 room.windings=room.windings.filter(c=>{
  if(!listening('salvage'))return false;
  const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy);
  if(d<26){
   if(!earn('salvage'))return true;
   burst(c.x,c.y,8,['#76ffe6','#e1fff9'],105,2,.28);sfx('coin');return false
  }
  if(d<96||room.cleared){
   const f=Math.min(1,dt*(room.cleared?690:340)/d);
   c.x+=dx*f;c.y+=dy*f
  }
  return true
 })
}
function boss(id){
 if(id==='boss'&&state==='run'&&P&&!P.dead&&!run.mech&&!run.trainingCircuit&&!run.starPractice&&!run.questPractice&&!spritePreviewSave)earn('star')
}
function victory(){
 if(!room?.mech||mechTrial.remaining!==0||P.dead||!listening('trio'))return;
 if(earn('trio'))debrief=redeem()
}
function afterTrial(){
 if(debrief&&state==='workshop'){debrief=false;show();notice='Тесла открыт   ·   +600 монет'}
}
function exitFrame(){
 if(!box)return;
 box.remove();box=null;close()
}
function armory(){
 if(!done()||state==='run'||origin==='run'&&state==='journal'||box)return;
 if(state!=='journal')origin=state;
 clearInput();padClear();state='teslaBay';syncPause();
 box=document.createElement('iframe');
 const pending=box;
 box.onload=()=>{
  if(box===pending&&!pending.contentDocument?.getElementById('order')){
   exitFrame();banner('КОНСТРУКТОР НЕ ЗАГРУЗИЛСЯ','Попробуй открыть ещё раз')
  }
 };
 box.src='./r78/armory.html?v=a462e921d49e';box.title='Конструктор Теслы';
 box.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#0b1021;z-index:2147483645';
 (document.fullscreenElement||document.body).append(box);box.focus()
}
window.TeslaBay={
 snapshot(){
  const o=save.teslaGarage?.owned||[];
  return {coins:save.coins,unlocked:done(),owned:o.slice(),config:equipment(save.teslaGarage?.config,o)}
 },
 buy(id){
  if(!box||!done()||state!=='teslaBay'||typeof id!=='string'||!own(price,id))return false;
  const bay=save.teslaGarage;
  if(bay.owned.includes(id)||save.coins<price[id])return false;
  return commit({coins:save.coins-price[id],teslaGarage:{...bay,owned:[...bay.owned,id]}})
 },
 equip(src){
  if(!box||!done()||state!=='teslaBay'||!src)return false;
  const owned=save.teslaGarage.owned,config=equipment(src,owned);
  if(parts.some(k=>src[k]!==config[k])||JSON.stringify(src.modules)!==JSON.stringify(config.modules))return false;
  if(!commit({teslaGarage:{owned,config}}))return false;
  if(P.kind==='tesla')refit();return true
 },
 exit:exitFrame
};
function refit(){
 const {x,y,view,face}=P;
 P=makePlayer();Object.assign(P,{x,y,view,face})
}
function show(){
 if(!['lobby','charselect','workshop','run'].includes(state)||spritePreviewSave||box)return;
 if(state==='run'&&(done()||!eligible()||room.endT!=null||room.bossCard||room.kind!=='combat'))return;
 origin=state;selected=Math.min(log().stage,jobs.length-1);page=0;notice='';
 clearInput();padClear();state='journal';syncPause();sfx('pick')
}
function close(){
 clearInput();padClear();state=origin;syncPause();ui.hintSig='';
 cv.focus({preventScroll:true});sfx('door')
}
function launch(){
 if(!done()&&!listening('trio'))return;
 if(state==='journal')close();
 if(state==='run')return;
 if(state==='charselect')state='lobby';
 if(state==='lobby')enterWorkshop();
 if(state==='workshop')openMechTrial()
}
function selectTesla(){
 if(!done()||origin==='run')return;
 if(!commit({char:'tesla'}))return;
 close();if(state==='charselect')state='lobby';
 refit();sfx('ult')
}
function atBench(key){
 const s=WORKSHOP_STANDS.find(x=>x.icon===key);
 const x=clamp(P.x,s.x-s.w/2,s.x+s.w/2),y=clamp(P.y,s.y,s.y+s.h);
 return Math.hypot(P.x-x,P.y-y)<52
}
function workshop(confirm){
 const mech=mechConsole.interact(confirm);
 if(mech){
  if(listening('trio')||done())launch();else show();
  return true
 }
 for(const s of WORKSHOP_STANDS){
  if(!['quests','upgrade'].includes(s.icon)||!atBench(s.icon))continue;
  if(confirm||mouse.clicked&&hit({x:s.x-s.w/2,y:s.y-28,w:s.w,h:s.h+28})){
   if(s.icon==='upgrade'&&done())armory();else show();
   return true
  }
 }
 return false
}
function prompt(){
 const key=touch.on?'':'['+progressKey('KeyE')+']  ';
 if(room.workshopMechNearby){hintBox(key+(done()?'Повторить «Перегрузку»':listening('trio')?'Выбрать первого меха':'Квесты Теслы  ·  '+log().stage+' / 5'),805,311,'#80ffe5');return true}
 if(atBench('quests')){hintBox(key+(ready()?'Забрать награду':'Журнал заданий'),518,104,'#ffd57f');return true}
 if(atBench('upgrade')){hintBox(key+(done()?'Конструктор Теслы':'Как открыть конструктор'),274,368,'#91ffee');return true}
 return false
}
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
function scientist(g,t,seat,turn=0,kick=0){
 const {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}=pens(g),sea='#54ceb9',aqua='#03b3cb',pale='#c4cce5';
 const idle=Math.sin(2.6*t),breathe=1.55*idle;
 g.save();
 if(seat)g.translate(0,breathe);
 // High-collared lab coat, teal waistcoat and three small toggles.
 P('M-16 23L-22 45L-43 56L-39 130L-42 180H42L39 130L43 56L22 45L16 23Z',white,ink,5);
 F('M-41 67L-31 90L-32 163L-39 177L-38 128ZM39 75L31 105L28 160L40 178L38 124Z','#a1afcf');
 P('M-21 45H21L8 174H-8Z',grad(-22,53,22,58,'#046a94','#26d6e5','#0795b4'),ink,3);
 F('M-13 65L-2 81L-4 155Z','#84f6ee');L('M0 79V168','#286f9b',1.7);
 P('M-16 19H16V50L0 65L-16 50Z',sea);
 F('M-14 37H14V49L0 57L-13 45Z','#268892');
 pair(s=>{
   P('M18 40L34 48L27 69L38 77L10 152L7 171L15 71Z',s<0?white:'#edf3ff',ink,3);
   F('M26 52L21 73L31 79L13 128L18 70Z','#bcc7e1');
   L('M18 139L34 133',steel,4);L('M22 151L36 146',pale,2);
   if(seat){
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
function drawTeslaHangar(g,w,h,range=false,platforms=null){
  if(!(w>0&&h>0))return;
  g.save();
  const height=range?680:800,W=w*height/h,X=W/2,pi=Math.PI;
  g.scale(h/height,h/height);
  g.beginPath();g.rect(0,0,W,height);g.clip();
  const ink='#080b20',mint='#77ffed',lilac='#c3a8ff';
  let seed=14797;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function grad(y,end,...stops){
    const a=g.createLinearGradient(0,y,0,end);
    stops.forEach((c,i)=>a.addColorStop(i/(stops.length-1),c));return a
  }
  function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(x,y,a,b)}
  function stroke(c,n){g.strokeStyle=c;g.lineWidth=n;g.stroke()}
  function path(points,c,b,n=1){
    g.beginPath();g.moveTo(points[0],points[1]);
    for(let j=2;j<points.length;j+=2)g.lineTo(points[j],points[j+1]);
    if(c){g.closePath();g.fillStyle=c;g.fill()}
    if(b)stroke(b,n)
  }
  function line(p,c,n=1){path(p,null,c,n)}
  function ellipse(x,y,a,b,c,edge,n=1,start=0,end=2*pi){
    g.beginPath();g.ellipse(x,y,a,b,0,start,end);
    if(c){g.fillStyle=c;g.fill()}
    if(edge)stroke(edge,n)
  }
  function light(x,y,a,b,c){
    g.save();g.translate(x,y);g.scale(a,b);
    const v=g.createRadialGradient(0,0,0,0,0,1);
    v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');
    box(-1,-1,2,2,v);g.restore()
  }
  function both(draw){
    for(const d of [1,-1]){
      g.save();if(d<0){g.translate(W,0);g.scale(-1,1)}
      draw(d);g.restore()
    }
  }
  function arena(){
    box(0,0,W,680,grad(0,680,'#141e36','#1d2945','#111831'));
    light(X,336,600,540,'#595fa82e');
    for(let i=-6;i<6;i++)for(let j=-4;j<4;j++){
      const x=X+i*96,y=340+j*80;
      path([x+1,y+6,x+6,y+1,x+90,y+1,x+95,y+6,x+95,y+74,x+90,y+79,x+6,y+79,x+1,y+74],
        rnd()<.25?'#0f133321':'#33486b1e','#090f254c',1.8);
      box(x+8,y+2,80,1,'#c1d6ff12');
      for(const k of [6,87])for(const m of [7,71])box(x+k,y+m,3,2,'#7ea0cb35');
      if((i*7+j*3)%5===0)for(let k=0;k<5;k++)box(x+31+k*7,y+35,4,10,'#0c142d61')
    }
    for(const r of [84,102,114])ellipse(X,340,r,r*.84,'','#7c9dcc38',r===102?3:1.5);
    for(let j=0;j<60;j++){
      let a=j*pi/30,b=j%5?109:104;
      line([X+b*Math.cos(a),340+.84*b*Math.sin(a),X+114*Math.cos(a),340+.84*114*Math.sin(a)],'#8ea7dd48',2)
    }
    line([X+3,302,X-19,343,X-1,343,X-6,378,X+19,337,X+2,337,X+3,302],'#98b7e231',3);
    both(d=>{
      const col=d===1?mint:lilac;
      for(const sy of [1,-1]){
        g.save();if(sy<0){g.translate(0,680);g.scale(1,-1)}
        light(40,15,300,150,col+'15');
        line([30,160,30,56,56,30,X-6,30],'#80afe238',2);
        line([50,107,50,73,73,50,154,50],col+'42',2);
        path([0,340,0,0,X,0,X,15,116,15,104,23,47,23,21,49,21,138,14,145,14,340],ink,'#394564',1.5);
        path([3,5,158,5,142,11,99,11,93,16,39,16,15,40,15,113,6,124],'#323f63');
        line([8,95,8,37,36,9,92,9],col,3);
        for(const u of [162,360]){
          box(u,5,143,4,'#344160');box(u+12,5,96,4,col+'c9');
          light(u+64,8,100,27,col+'2e')
        }
        for(let i=0;i<6;i++)line([512+12*i,11,519+12*i,4],'#4b5074',4);
        for(let y of [159,248]){box(5,y,4,58,col+'b8');light(4,y+30,23,69,col+'38')}
        g.restore()
      }
    })
  }
  function city(){
    box(0,0,W,555,grad(0,340,'#080e2e','#192458','#38458c','#7956a6','#f99590'));
    light(.23*W,329,530,110,'#ffad7966');
    light(.78*W,318,490,380,'#527beb6a');
    // High clouds, thin contrails and the sunlit edge of the moon.
    for(let i=0;i<82;i++){
      const x=W*rnd(),y=180+222*rnd(),a=39+rnd()*232;
      path([x-a,y,x+2,y-3,x+21,y-6,x+a*.39,y-4,x+a,y-1,x+6,y+2],i%2?'#ffc8ef0c':'#281f6e13')
    }
    for(let i=0;i<W*.24;i++){
      const x=W*rnd(),y=rnd()*318,s=rnd()*1.6+.55;
      box(x,y,s,s,'#e0e4ff8f');
      if(i%14===0){
        line([x-4,y,x+4,y],'#eef8ff85');line([x,y-5,x,y+5],'#eef8ff85');
        light(x,y,14,14,'#9fb8ff2e')
      }
    }
    const mx=W*.682,my=148;
    light(mx,my,125,125,'#c6b4ff54');
    g.save();g.translate(mx,my);g.rotate(-.58);
    g.beginPath();g.arc(0,0,32,-pi,0);g.bezierCurveTo(28,-18,-22,-36,-32,0);g.fillStyle='#e0e7ff';g.fill();g.restore();
    for(let i=0;i<8;i++){
      const x=rnd()*W,y=105+rnd()*141;
      line([x-83,y+38,x,y],'#aeb8fe34');line([x-13,y+6,x,y],'#ede2ff62',1.4)
    }
    // Multi-layer city with gradually increasing contrast toward the window.
    const band=['#886397','#584e8a','#383867','#242855','#131a3e'];
    for(let j=0;j<5;j++){
      let x=-22;
      while(x<W){
        const a=10+6*j+rnd()*(21+j*9),edge=Math.abs(x-X)/X;
        const y=Math.floor(378+j*25-(25+62*rnd())*(1+j*.16)-edge*edge*(45+j*13));
        const c=band[j],rise=3+Math.floor(rnd()*20);
        box(x+4,y-rise,a*.63,rise+3,c);box(x,y,a,535-y,c);
        box(x,y,a,2,j>2?'#ffa1be80':'#ffc5c342');box(x,y,3,533-y,'#ffa0b733');
        box(x+a*.79,y,a*.21,533-y,'#090f3d36');
        if(rnd()<.38){
          box(x+9,y-rise-25,2,26,c);box(x+9,y-rise-26,2,3,'#ffd4cc');
          light(x+10,y-rise-26,9,9,'#ff618bc4')
        }
        if(j>=1)for(let u=6;u<a*.77-4;u+=9)for(let v=8;v<526-y;v+=10){
          if(rnd()>.56)box(x+u,y+v,4,4,rnd()>.47?'#8bcbff84':'#ffbdac8e')
        }
        x+=a+rnd()*4
      }
      if(j===1||j===2)box(0,242,W,296,grad(242,519,'#ffc4d600','#ff9da83d'))
    }
    both(d=>{
      g.translate(d>0?.17*W:.155*W,d>0?234:263);
      const accent=d>0?'#f8a1bf':'#a4cbff';
      box(-2,-65,4,83,'#1f2554');box(-6,-23,12,26,'#202851');
      light(0,-65,12,12,'#ff7097');
      box(-1,-67,3,4,'#ffdcce');box(-13,-13,26,17,'#1d2450');
      path([-37,300,-37,47,-29,40,-29,15,-22,10,-22,0,19,0,20,16,31,28,31,300],'#101638');
      box(-26,18,4,278,'#98659f');box(-21,11,37,2,accent);
      for(let y=25;y<278;y+=12)box(-17,y,11,4,y%5?accent+'9e':'#455081');
      for(let y=44;y<268;y+=12)box(6,y,16,3,'#6676b0');
      box(0,5,3,81,accent);light(2,12,52,38,accent+'52');
      box(-51,134,35,191,'#141b3d');box(-47,140,3,109,accent+'ae')
    });
    box(0,381,W,157,grad(381,533,'#352f6600','#171c4c88','#090f2d'));
    // Glazing and structural beams, kept clear of the machinery silhouette.
    both(d=>{
      const x=.25*W;
      path([x+20,0,x+64,0,x-92,528,x-127,528],'#d2deff0e');
      path([x+77,0,x+84,0,x-67,528,x-74,528],'#d2deff12');
      path([x-18,0,x+18,0,x+5,69,x+5,469,x+15,486,x+15,535,x-16,535,x-16,485,x-5,468,x-5,71],'#131a3a');
      box(x-4,72,2,398,'#9a85bd7d');box(x+4,75,1,391,'#5f689bc4');
      box(x-9,94,18,49,'#191f44');box(x-5,104,10,2,'#a6ddea7b')
    });
    light(X,301,Math.max(W*.27,260),388,'#22215268');
  }
  function deck(){
    box(0,509,W,47,grad(509,554,'#0d1230','#303656','#171d37'));
    box(0,511,W,3,'#56547e');box(0,518,W,2,'#0b0d23');
    box(0,532,W,10,ink);
    for(let u=X-45;u<W;u+=110)both(()=>{box(u,535,90,3,'#8ba8cc');light(u+46,535,75,18,'#87c9ff3a')});
    box(0,553,W,247,grad(553,800,'#282e53','#151b36','#0c1129'));
    light(X,552,W*.39,154,'#6269ae54');
    for(let i=-12;i<=12;i++){
      const t=i*71;
      line([X+t*.52,553,X+t*1.9,800],'#58648b55',1.6)
    }
    for(let y of [555,564,578,601,633,678,746]){
      box(0,y,W,2,'#626e9855');box(0,y+2,W,2,'#090e2455')
    }
    both(d=>{
      const col=d===1?mint:lilac;
      g.translate(X,0);
      for(const a of [218,318,434,560]){
        line([a,557,a*2.2,777,a*2.5,777],ink,10);
        line([a,557,a*2.2,777,a*2.5,777],'#63718f66',6);
        line([a,557,a*2.2,777,a*2.5,777],col+'7d',1.4)
      }
    })
  }
  function structure(){
    both(d=>{
      const edge=Math.min(1,W/950),col=d===1?mint:lilac;
      g.scale(edge,1);
      for(let k=0;k<3;k++){
        g.beginPath();g.moveTo(57,100+k*46);g.bezierCurveTo(112,71+k*48,171,162-k*32,264+k*91,-39);
        stroke('#0a0f2a',k===0?6:3)
      }
      path([0,0,44,0,44,50,65,79,65,168,45,207,45,370,68,412,68,561,0,597],ink);
      path([0,11,32,12,32,64,53,86,53,161,32,200,32,382,55,420,55,546,0,574],'#252c50','#485175',3);
      box(5,195,21,175,'#0a102d');box(10,207,9,144,'#414864');
      for(const y of [95,439]){
        box(13,y,33,65,'#101730');box(28,y+4,7,55,col+'ae');
        light(32,y+30,46,88,col+'2f');box(30,y+4,2,55,col)
      }
      for(const y of [70,173,408,526])box(3,y,31,5,'#566389');
      path([0,0,267,0,241,21,153,21,94,79,0,79],'#101430','#050a1e',4);
      path([0,0,204,0,187,13,118,13,75,64,0,64],'#2a3254');
      line([0,71,86,71,152,6],col+'a0',3);
      for(let i=0;i<4;i++)line([24+14*i,49,44+14*i,20],ink,8)
    })
  }
  function pad(cx=X,cy=684,z=1){
    const a=Math.min(W*.35,272),b=59.2;
    g.save();g.translate(cx,cy);g.scale(z,z);
    light(0,20,a*1.29,98,'#02061dac');
    ellipse(0,17,a+4,b+2,ink);
    box(-a,0,a*2,14,'#303451');
    ellipse(0,11,a,b,grad(2,70,'#1e2342','#27315b','#10162f'));
    ellipse(0,5,a,b,'#0b1329','#646699',2);
    ellipse(0,0,a,b,grad(-b,b,'#283256','#161d3d','#26315d'),'#090b20',4);
    for(const [k,c,n] of [[.975,'#535e92',3],[.83,'#080e24',3],[.69,'#535e9255',2]]){
      ellipse(0,0,a*k,b*k,'',c,n)
    }
    ellipse(0,0,a*.81,b*.81,'#101731','#4e577c',2);
    light(0,1,a*.86,b*.92,'#5557a54d');
    for(let i=0;i<80;i++){
      const t=i*pi/40,u=Math.cos(t),v=Math.sin(t),s=i%5?.907:.862;
      line([u*a*s,v*b*s,u*a*.936,v*b*.936],i%5?'#7e8bb09f':'#acb1d4',i%5?1.5:3)
    }
    for(let i=0;i<8;i++){
      const t=i*pi/4+.055,col=i>=2&&i<=5?mint:lilac;
      ellipse(0,0,a*.975,b*.975,'','#0a0f22',7,t,t+.67);
      ellipse(0,0,a*.975,b*.975,'',col,3,t,t+.67)
    }
    for(let i=-3;i<=3;i++){
      const u=i*.22,v=Math.sqrt(1-u*u),col=i<0?mint:lilac;
      line([a*u-14,(v+u*.044)*b+11,a*u+14,(v-u*.044)*b+11],col+'a8',3);
      light(a*u,v*b+7,64,15,col+'45')
    }
    light(-a*.75,31,109,30,'#83fffb33');light(a*.75,31,109,30,'#c48cff42');
    g.restore()
  }
  if(range)arena();
  else{city();deck();structure();if(platforms)platforms.forEach(([x,y,z])=>pad(x*height/h,y*height/h,z));else pad()}
  g.restore()
}


const ice='#78ffe0',white='#f3f5ff',dim='#a9bada',gold='#ffd581',ink='#10172e';
const tones=['#70f7dd','#76d4ff','#c6a5ff','#ffbf71','#ff80ac'];
const row=i=>({x:34,y:112+i*80,w:288,h:70}),back={x:812,y:21,w:114,h:37};
const primary={x:674,y:497,w:226,h:51},secondary={x:370,y:497,w:283,h:51};
const number=i=>String(i+1).padStart(2,'0');
function plate(g,b,bg,edge,cut=7,width=1.5){
 const {x,y,w,h}=b;
 g.beginPath();g.moveTo(x+cut,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h-cut);g.lineTo(x+w-cut,y+h);
 g.lineTo(x,y+h);g.lineTo(x,y+cut);g.closePath();g.fillStyle=bg;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
}
function txt(g,text,x,y,size,c=white,align='left',maxW=900,mono=false){
 g.textAlign=align;g.font=size+'px '+(mono?FM:FD);g.textBaseline='middle';g.fillStyle=c;g.fillText(text,x,y,maxW)
}
function wrap(g,text,x,y,size,width,dy,c,mono=false){
 g.font=size+'px '+(mono?FM:FD);
 let l='';
 for(const w of text.split(' ')){
  if(l&&g.measureText(l+' '+w).width>width){txt(g,l,x,y,size,c,'left',width,mono);l='';y+=dy}
  l+=l?' '+w:w
 }
 txt(g,l,x,y,size,c,'left',width,mono)
}
function rune(g,i,x,y,s,c){
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';
 const {P,L,F,glow}=pens(g);
 glow(0,0,24,c+'42');
 if(i===0){
  g.rotate(-.35);P('M-9 -10H9V10H-9Z','#183951',c,1.8);
  L('M-12 -14H12M-12 14H12M-12 -7L12 -3M-12 -2L12 2M-12 3L12 7',c,3)
 }else if(i===1){
  P('M0 -16L14 -10L12 4L6 12L0 16L-6 12L-12 4L-14 -10Z','#25395d',c,2);
  F('M-1 -9L-6 1H-1L-3 9L6 -2H1L4 -9Z',c)
 }else if(i===2){
  L('M-17 1H-10L-6 -8L-1 14L4 -14L9 5L12 1H17',c,2.7);L('M-13 12H-8M9 -11H14',c,1.6)
 }else if(i===3){
  P('M0 -17L4 -6L14 -12L9 -2L18 3L6 6L5 16L-3 9L-13 14L-9 3L-17 -3L-5 -5Z',ink,c,1.6);
  F('M0 -10L3 -2L11 0L2 2L0 9L-2 2L-10 0L-2 -2Z',white)
 }else{
  L('M-10 7L0 -10L10 7Z',c,2);
  for(const [x,y,a] of [[-11,7,ice],[0,-10,'#c69bff'],[11,7,c]]){g.save();g.translate(x,y);P('M0 -7L6 0L0 7L-6 0Z',a,ink,1.4);g.restore()}
 }
 g.restore()
}
let scenery;
function transmission(g,line){
 const x=346,y=100,w=580,h=172;
 if(!scenery){
  scenery=document.createElement('canvas');scenery.width=1200;scenery.height=660;
  drawTeslaHangar(scenery.getContext('2d'),1200,660,false,[])
 }
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 g.drawImage(scenery,x,y-6,w,319);
 const dimmer=g.createLinearGradient(x,0,x+w,0);
 for(const [k,v] of [[0,'#0e203135'],[.18,'#181e3970'],[.33,'#101932ee'],[1,'#0c142afb']])dimmer.addColorStop(k,v);
 g.fillStyle=dimmer;g.fillRect(x,y,w,h);
 g.save();g.translate(x+86,y+70);g.scale(1.23,1.23);
 scientist(g,time,true,.4+.16*Math.sin(time*.85));g.restore();
 for(let i=0;i<42;i++){g.fillStyle='#809aff0b';g.fillRect(x,y+4*i,w,1)}
 g.fillStyle='#121c38cc';g.fillRect(x,y+h-10,w,10);
 for(let i=0;i<16;i++){
  const m=3+Math.pow(Math.cos(i*13.4+time*3),2)*(4+Math.sin(i*.72)*5);
  g.fillStyle=ice;g.fillRect(849+i*3,130-m*.5,1.7,m)
 }
 txt(g,'ТЕСЛА',533,132,17,ice);
 txt(g,'/  МАСТЕРСКАЯ',613,132,11,dim,'left',176,true);
 wrap(g,line,533,164,15,365,21,white);
 g.restore()
}
function seat(g,x,y){
 if(save.char==='tesla')return;
 g.save();g.beginPath();g.rect(x-31,y-61,62,54);g.clip();g.translate(x,y-44);g.scale(.33,.33);
 scientist(g,time,true,clamp((P.x-x)*.008,-1,1));g.restore()
}
function portrait(g,x,y,k){
 g.save();g.translate(x,y-95*k);g.scale(k*1.12,k*1.12);scientist(g,time,true,.16);
 g.restore()
}
const status=(i,q)=>i<q.stage?'Завершено':i>q.stage?'Закрыто':!q.active?'Доступно':ready()?'Забрать награду':'В работе';
function commands(){
 const q=log(),job=jobs[selected],hub=origin!=='run';
 const ask={name:sideTalk[selected][0],click:()=>{page=2;notice=''}};
 const resume={name:hub?'Закрыть':'Продолжить забег',click:close};
 if(done()&&!hub)return [resume];
 if(selected!==q.stage){
  if(done()&&hub)return [{name:'В конструктор',click:armory},{name:save.char==='tesla'?'Тесла выбран':'Выбрать Теслу',click:save.char==='tesla'?close:selectTesla}];
  return [{name:'К текущему заданию',click:()=>{selected=q.stage;page=0;notice=''}}]
 }
 if(ready())return [{name:'Забрать  +'+job.reward,click:redeem}];
 if(page===2)return [{name:'К заданию    ›',click:()=>{page=1}}];
 if(!q.active&&page+1<job.lines.length)return [{name:'Дальше    ›',click:()=>{page++;notice=''}},{...ask,click:()=>{page=3;notice=''}}];
 if(page===3)return [{name:'Дальше    ›',click:()=>{page=1}}];
 if(selected===4&&!hub)return [resume];
 if(!q.active)return [{name:selected===4?'Выбрать меха':'Принять задание',click:accept},ask];
 if(selected===4)return [{name:'Начать испытание',click:launch},resume];
 return [resume,ask]
}
function drawJournal(){
 const g=ctx,q=log(),job=jobs[selected],accent=tones[selected],complete=selected<q.stage,locked=selected>q.stage;
 const count=complete?job.need:locked?0:q.count;
 const line=page>=2?sideTalk[selected][1]:locked?'Сначала закончим текущее задание. Дальше покажу, для чего всё это нужно.':complete||ready()?job.after:q.active?job.during:job.lines[page];
 g.save();g.setTransform(DPR,0,0,DPR,screenView.x,screenView.y);
 const bg=g.createLinearGradient(0,0,850,590);bg.addColorStop(0,'#172947');bg.addColorStop(.52,'#0a1429');bg.addColorStop(1,'#24223f');
 g.fillStyle=bg;g.fillRect(-screenView.left,-screenView.lift,screenView.width+2,610+2*screenView.lift);
 for(let i=-500;i<960;i+=29){g.fillStyle='#90b1e808';g.save();g.transform(1,0,.7,1,i,0);g.fillRect(0,0,2,600);g.restore()}
 g.fillStyle='#0a1125';g.fillRect(0,0,960,79);
 g.fillStyle='#324564';g.fillRect(0,78,960,2);
 g.fillStyle=ice;g.fillRect(35,78,95,2);
 const {P,L,bolt}=pens(g);g.save();g.translate(54,39);
 P('M-21 -12L0 -23L21 -12V12L0 23L-21 12Z','#1d3852',ice,2);bolt(0,0,1.08,ice,null);g.restore();
 txt(g,'ЖУРНАЛ ЗАДАНИЙ',93,41,23);
 txt(g,'МАСТЕРСКАЯ    /    ТЕСЛА',377,41,13,ice,'left',220,true);
 coinIcon(776,39,10);txt(g,save.coins,753,41,18,gold,'right',130);
 plate(g,back,hit(back)?'#2a435b':'#141f37','#506886');txt(g,touch.on?'Назад':'Esc   Назад',869,40,14,white,'center');
 for(let i=0;i<jobs.length;i++){
  const b=row(i),sel=i===selected,hot=hit(b),c=tones[i],future=i>q.stage;
  if(i<4){g.fillStyle=i<q.stage?ice:'#354965';g.fillRect(63,b.y+b.h,2,11)}
  plate(g,b,sel?'#263752':hot?'#1e2d48':'#111e36',sel?c:hot?'#597292':'#304460',7,sel?2:1.2);
  g.save();if(future&&!sel)g.globalAlpha=.6;rune(g,i,65,b.y+35,.92,c);g.restore();
  txt(g,jobs[i].title,96,b.y+24,15,future&&!sel?dim:white,'left',208);
  txt(g,number(i)+'   /   '+status(i,q),96,b.y+48,12,i===q.stage?gold:i<q.stage?ice:dim,'left',190,true);
  if(i<q.stage){g.save();g.translate(297,b.y+47);L('M-6 0L-2 4L6 -5',ice,2.5);g.restore()}
 }
 txt(g,done()?'ТЕСЛА ОТКРЫТ':'ЦЕПОЧКА ТЕСЛЫ',35,543,12,dim);
 txt(g,q.stage+' / 5',318,543,14,ice,'right');
 for(let i=0;i<5;i++){g.fillStyle=i<q.stage?ice:'#334760';g.fillRect(35+58*i,560,52,5)}
 plate(g,{x:345,y:99,w:582,h:468},'#111c34','#405677',10);
 transmission(g,line);
 g.fillStyle=accent;g.fillRect(346,270,580,2);
 txt(g,'ЗАДАНИЕ   '+number(selected),371,300,12,accent,'left',155,true);
 if(!locked&&!complete&&(!q.active||page>=2))txt(g,page>=2?'ОТВЕТ':'РЕПЛИКА   '+(page+1)+' / '+job.lines.length,900,300,11,dim,'right',176,true);
 txt(g,job.title,370,332,26);
 txt(g,selected===4?'Тесла  + 600':(complete?'Получено  +':'+')+job.reward,871,331,16,gold,'right',163);coinIcon(891,330,9);
 wrap(g,job.goal,371,369,15,517,20,'#d0dbf1');
 const bar=419;
 g.fillStyle='#344564';g.fillRect(371,bar,454,7);
 if(count){g.fillStyle=accent;g.fillRect(371,bar,454*count/job.need,7)}
 for(let i=1;i<job.need;i++){g.fillStyle='#111c34';g.fillRect(370+454*i/job.need,bar,3,7)}
 txt(g,count+' / '+job.need,900,bar+4,15,accent,'right');
 let tip=notice||(
  locked?'Сначала заверши задание «'+jobs[q.stage].title+'».':
  selected===4&&origin==='run'?'Вернись в мастерскую и подойди к столу меха-машин.':
  done()?'Конструктор доступен в мастерской. Повторный бой у стола меха-машин.':
  complete?'Награда уже получена.':ready()?'Задание выполнено. Забери награду.':
  selected===4?'Порядок уничтожения меняет финальную атаку.':selected===3?'Подойдёт обычный режим или «Гнев сущностей».':'Прогресс сохраняется между забегами.');
 txt(g,tip,371,466,13,notice?gold:dim,'left',528);
 commands().forEach((a,i)=>{
  const b=i?secondary:primary,hot=hit(b);
  plate(g,b,i?hot?'#30435f':'#1c2a43':hot?white:ice,i?'#49617f':null,8);
  txt(g,a.name,b.x+b.w/2,b.y+26,15,i?white:ink,'center',b.w-26)
 });
 g.restore()
}
function input(dt){
 if(state==='teslaBay'){if(pressed.has('Escape'))exitFrame();return true}
 if(state==='journal'){
  time+=dt;
  const click=mouse.clicked;
  if(pressed.has('Escape')||pressed.has('KeyJ')||click&&hit(back)){close();return true}
  let idx=selected;
  if(pressed.has('ArrowDown')||pressed.has('KeyS'))idx++;
  if(pressed.has('ArrowUp')||pressed.has('KeyW'))idx--;
  for(let i=0;i<5;i++)if(click&&hit(row(i))||pressed.has('Digit'+(i+1)))idx=i;
  idx=clamp(idx,0,4);
  if(idx!==selected){selected=idx;page=0;notice='';sfx('pick');return true}
  const actions=commands();
  if(pressed.has('KeyE')||pressed.has('Enter')||click&&hit(primary)){sfx('pick');actions[0].click()}
  else if(click&&hit(secondary)&&actions[1]){sfx('pick');actions[1].click()}
  return true
 }
 if(!['lobby','workshop','run'].includes(state)||spritePreviewSave)return false;
 const b=badge();
 if(pressed.has('KeyJ')||b&&mouse.clicked&&hit(b)){
  show();return state==='journal'
 }
 return false
}
function badge(){
 if(state==='lobby')return {x:484,y:10-screenView.lift,w:143,h:36};
 if(state==='workshop')return {x:557,y:12,w:145,h:36};
 if(eligible()&&log().active&&room.kind==='combat'&&!room.bossCard&&room.endT==null)return {x:12,y:559,w:177,h:28};
}
function overlay(){
 if(spritePreviewSave)return;
 const b=badge(),g=ctx;
 if(!b)return;
 g.save();g.setTransform(DPR,0,0,DPR,screenView.x,screenView.y);
 const q=log(),a=jobs[q.stage],hub=state!=='run',hot=hit(b),color=ready()?gold:ice;
 if(!hub){
  for(const drop of room.windings||[]){
   const y=drop.y+Math.sin((time-drop.t)*4)*2;
   g.fillStyle='#070e20b3';g.beginPath();g.ellipse(drop.x,drop.y+11,12,4,0,0,Math.PI*2);g.fill();
   rune(g,0,drop.x,y,.62,ice)
  }
  if(time<toastUntil){
   const msg={x:202,y:559,w:268,h:28};plate(g,msg,'#0a172eed',color,5,1);
   txt(g,toast,336,574,12,white,'center',245)
  }
 }
 plate(g,b,hot?'#25405b':'#0e1e32ee',hot?white:color+'90',6,1);
 rune(g,ready()?4:hub?1:q.stage,b.x+18,b.y+b.h/2,.53,color);
 const shortcut=touch.on||actionForKey('KeyJ')!=='KeyJ'?'':'[J]  ';
 const name=hub?shortcut+(ready()?'Награда':'Квесты  '+q.stage+'/5'):ready()?'Забрать награду':q.stage===2&&room.questHit?'Есть урон  ·  '+q.count+'/3':a.title+'  '+q.count+'/'+a.need;
 txt(g,name,b.x+35,b.y+b.h/2+1,12,color,'left',b.w-42);
 g.restore()
}
function seatTalk(){
 if(!done()){show();return}
 ui.npcLine={t:0,txt:pick(['Левую клешню я уже починил. Если она снова укусит тебя, проверь правую.','Гусеницы держат отдачу. Поставь на них танковое дуло и увидишь разницу.','На полигоне можно сломать что угодно. Особенно рекорд.'])};sfx('pick')
}
restore(save,save);
SEATS[6].tesla=true;SEATS[6].name='ТЕСЛА';SEATS[6].color=ice;
return {prize:()=>debrief,resetPrize:()=>{debrief=false},input,overlay,drawJournal,show,armory,restore,boss,drop,gather,combatEvent,victory,afterTrial,workshop,prompt,seat,seatTalk,portrait,log,done,refit,ready}
})();
