// The terminal tells the story. Only the physical noticeboard shows the log.
const questDesk=(()=>{
const price=Object.freeze({"drive:1":650,"drive:2":1200,"drive:3":1000,"left:1":350,"left:2":950,"left:3":1100,"right:1":350,"right:2":1050,"right:3":1150,"gun:1":1000,"gun:2":1450,"armor:1":600,"armor:2":1050,"mod:core":4000,"mod:survival":6000,"mod:shield":3500});
const jobs=[
 {event:'gear',title:'Шестерни',need:10,reward:120,goal:'Добудь и принеси Тесле 10 шестерён.',where:'Пустошь и Мир архитекторов',how:'В Пустоши шестерня выпадает с врага с шансом 5%, в Мире архитекторов — 10%.'},
 {event:'steel',title:'Сталь',need:15,reward:180,goal:'Принеси Тесле 15 единиц стали.',where:'Глубоководье',how:'Разбивай декорации. В каждой из них с вероятностью 10% можно найти сталь.'},
 {event:'error',title:'Энергия Еррора',need:1,reward:250,goal:'Победи Еррора и принеси его энергию Тесле.',where:'Отладка',how:'Победи хранителя Отладки. Его энергия попадёт к тебе после боя.'},
 {event:'yarim',title:'Энергия Ярима',need:1,reward:350,goal:'Победи Лавового короля Ярима и принеси его энергию Тесле.',where:'Лавовые земли',how:'Одержи победу над королём. Его энергия попадёт к тебе после боя.'},
 {event:'star',title:'Энергия Звезды',need:1,reward:500,goal:'Победи Вечную звезду смерти и принеси её энергию Тесле.',where:'Святилище',how:'Нужна энергия именно Вечной звезды смерти из Святилища.'},
 {event:'trio',title:'???',need:1,reward:600,goal:'Тесла ждёт тебя у стола меха-машин.',where:'Мастерская',how:'Вернись к платформе и нажми на кнопку.'}
];
const intro=[
 'Ну что ж, приветствую.',
 'Спасибо, что починил мою платформу.',
 'Я давно хотел сделать кое-что на ней… Но совсем не было времени починить.',
 'Моё имя Тесла, я здешний инженер.',
 'Для моего творения необходимо достать пару элементов, но они разбросаны по различным локациям.',
 'Я могу предложить тебе помочь мне. Тогда я смогу закончить своё изобретение и помогать вам.',
 'Ты согласен?'
];
const steps=[
 ['Отлично! Тогда твоё первое задание — добыть и принести мне 10 шестерён.', 'Приступай, а я пока вернусь к своим механизмам…'],
 ['Ого, ты правда добыл все шестерни?', 'Похвально, но это не всё.', 'Для моих механизмов нужна сталь.', 'Иди в Глубоководье и добудь 15 штук.', 'Желаю удачи, а я пока вернусь к своим механизмам…'],
 ['Да ну, тебе и это задание было по зубам!', 'Но не расслабляйся, сейчас будет уже РЕАЛЬНО СЕРЬЁЗНОЕ задание.', 'Иди в Отладку… И добудь мне энергию Еррора.', 'Удачи, а я пока вернусь к своим механизмам…'],
 ['Удивительно… Ты справился с самим хранителем Отладки!', 'Я в тебе не сомневался, друг мой.', 'Теперь… Нужно идти в Лавовые земли и сразить Ярима, забрав его энергию.', 'Верю, что ты и это сможешь сделать, а я пока вернусь к своим механизмам…'],
 ['Невероятно! Ты сразил Лавового короля!', 'Я уже говорил, что в тебе не сомневался?', 'Но это ещё не всё… Остался… Последний компонент…', 'Тебе нужно идти в Святилище, сразить ВЕЧНУЮ ЗВЕЗДУ и забрать её энергию.', 'Это будет твоё последнее задание. Не подведи.'],
 ['Не верю! Ты достал последний компонент!', 'Теперь моё изобретение будет полностью готово!', 'Но слушай… Помнишь, я тебе говорил, что это будет последнее задание?', 'Так вот… Я соврал.', 'Увидев, как ты убиваешь сильнейших врагов, я захотел проверить, на что ты действительно способен!', 'Поэтому… Я использую энергию, которую ты мне принёс…', 'И покажу тебе… МОИ ЛУЧШИЕ ТВОРЕНИЯ!', 'А теперь… выбирай.']
];
const awaken=['Ты хорошо подумал перед тем, как выбрать?', 'Впрочем… Это не особо важно…','А теперь…','ВОССТАНЬТЕ! МОИ МЕХА-МАШИНЫ!'];
const ending=deaths=>['Ну что, ты победил мои творения…','Я даже в тебе не сомневался.',
 deaths?'Тебе было нелегко, но ты справился!':'И ты даже ни разу не умер! Похвально.',
 'Я думаю, что ты заслужил это.','Теперь я буду вам помогать в забегах.','А ещё у меня где-то завалялся мой старый костюм…','Думаю, он поможет.','Поздравляю.'];
const smallTalk=[
 'Только не трогай красный провод. Я ещё не решил, за что он отвечает.',
 'Ещё четверть оборота… Вот. Теперь клешня разжимается, когда я прошу.',
 'Слышишь? Тихо. Наконец-то нашёл, какая шестерня скрипела.',
 'На гусеницах отдача почти не чувствуется. Поставь танковое дуло, сам увидишь.',
 'Смотрю на экран и вижу там свои же глаза. Всё ещё не привык.',
 'Если что-нибудь отвалится, принеси обратно. Особенно если это я.'
];
const parts=['drive','left','right','gun','armor'];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function equipment(src,owned){
 const rig={};
 for(const k of parts)rig[k]=Number.isInteger(src?.[k])&&owned.includes(k+':'+src[k])?src[k]:0;
 rig.modules=[...new Set(Array.isArray(src?.modules)?src.modules:[])].filter(x=>typeof x==='string'&&owned.includes('mod:'+x)).slice(0,2);
 return rig
}

function restore(raw,target){
 const q=raw.questLog?.tesla||{},num=(v,n)=>Number.isInteger(v)?clamp(v,0,n):0;
 // R78 tracked different objectives. Keep the unlock, the garage and the
 // history of payouts without counting an old shield block as a new pickup.
 const legacy=q.version!==2,wasOpen=legacy&&q.stage===5&&raw.tesla===true;
 const stage=legacy?(wasOpen?6:0):num(q.stage,6),unlocked=stage===6||(!legacy&&q.replay===true&&raw.tesla===true);
 const active=stage<6&&!legacy&&q.active===true;
 const titan=legacy?raw.bossWins?.titan===true:q.titan===true;
 const powered=(!legacy&&q.powered===true)||active||stage>0;
 const met=powered&&(active||stage>0||q.met===true);
 const history=legacy?(wasOpen?6:num(q.stage,4)):num(q.paid,6);
 target.tesla=unlocked;
 target.questLog={...target.questLog,tesla:{version:2,titan,powered,met,stage,active,paid:Math.max(stage,history),
  count:active?num(q.count,jobs[stage].need):0,deaths:legacy?0:num(q.deaths,99999),replay:unlocked&&stage<6,
  script:(!legacy&&q.script===true&&(active||stage===6)),page:legacy?0:num(q.page,9)}};
 const data=raw.teslaGarage;
 const owned=unlocked&&Array.isArray(data?.owned)?Object.keys(price).filter(id=>data.owned.includes(id)):[];
 target.teslaGarage={owned,config:equipment(data?.config,owned)};
 if(!target.tesla&&target.char==='tesla')target.char='warden'
}
const log=()=>save.questLog.tesla;
const done=()=>save.tesla===true;
const ready=()=>log().active&&log().count>=jobs[log().stage].need;
let origin='workshop',selected=0,page=0,box=null,notice='',debrief=false;
let mode='',lines=[],endAction=null,option=0,link='',lastChat=-1,onlineUntil=0;
function commit(patch){
 if(spritePreviewSave)return false;
 const next={...save,...patch};
 if(!persist(next)){notice='Сохранение недоступно. Проверь место в браузере.';sfx('deny');return false}
 Object.assign(save,patch);return true
}
function storeLog(q,patch={}){
 return commit({...patch,questLog:{...save.questLog,tesla:q}})
}

function stamp(patch,more={}){
 return storeLog({...log(),...patch},more)
}
function listening(name){
 const q=log(),job=jobs[q.stage];
 return !!(q.active&&job?.event===name&&q.count<job.need)
}
function earn(name){
 const q=log(),job=jobs[q.stage];
 if(!listening(name)||spritePreviewSave)return false;
 const count=q.count+1;
 if(!stamp({count}))return false;
 if(name==='gear'||name==='steel'){
  const last=run.teslaPickup;
  const amount=last?.name===name&&time<last.until?last.amount+1:1;
  const label=name==='steel'?'Сталь':amount===1?'Шестерня':'Шестерни';
  run.teslaPickup={name,amount,until:time+1.6,text:label+'   +'+amount}
 }
 if(count===job.need)sfx('pick');
 return true
}
function titanWon(){
 return log().titan ?? (save.bossWins?.titan===true)
}
// Direct location starts and their subsequent portals use normal material
// drops. Only boss credit needs to distinguish these runs from the campaign.
function activeWorld(){
 return state==='run'&&run&&room&&P&&!P.dead&&!spritePreviewSave&&!paused&&!run.mech&&!run.trainingCircuit&&!run.starPractice
}
function partsRun(){
 return activeWorld()&&!run.trainingBoss&&!run.bossStart&&!run.rewarded&&(room.kind==='combat'||room.kind==='boss')
}
function scatterPart(name,source,odds){
 if(!listening(name)||!partsRun())return;
 const q=log(),cap=jobs[q.stage].need-q.count;
 if((room.teslaParts?.length||0)>=cap||Math.random()>=odds)return;
 const x=clamp(source.x,A.x+16,A.x+A.w-16),y=clamp(source.y,A.y+19,A.y+A.h-16);
 (room.teslaParts??=[]).push({x,y,t:time,name})
}
function drop(e){
 if(!run||!e||e.noToken||e.goldAlly)return;
 if(run.zone===1)scatterPart('gear',e,.05);
 if(run.zone===2)scatterPart('gear',e,.10)
}
function scrapPart(prop){
 if(run?.zone===3)scatterPart('steel',prop,.10)
}
function gather(dt,finish=false){
 if(!room?.teslaParts?.length||!activeWorld())return;
 const magnet=room.cleared||room.endT!=null;
 room.teslaParts=room.teslaParts.filter(part=>{
  if(!listening(part.name))return false;
  const dx=P.x-part.x,dy=P.y-part.y,d=Math.hypot(dx,dy);
  if(finish||d<25){
   if(!earn(part.name))return true;
   if(!finish){
    burst(part.x,part.y,8,[part.name==='gear'?'#ffbf57':'#7efcff','#fcffff'],100,2,.29);
    sfx('coin')
   }
   return false
  }
  if((d<110||magnet)&&time-part.t>.22){
   const f=Math.min(1,dt*(magnet?730:415)/d);
   part.x+=dx*f;part.y+=dy*f
  }
  return true
 })
}
// The regular Error ending does not call trainingBossVictory. Yarim gives
// his crystal before the exit portal; credit him there, once, even on quit.
function boss(id){
 if(!activeWorld()||run.questPractice)return;
 if(id==='titan'&&!run.hard&&!titanWon()){
  storeLog({...log(),titan:true});
  return
 }
 const name=id==='vzs'?'star':id==='error'||id==='yarim'?id:null;
 if(name&&listening(name)&&earn(name))run.teslaEnergy={name,t:time}
}
const energyArt={
 error:['Энергия Еррора','#ff7780','#a31554'],
 yarim:['Энергия Ярима','#ffbf57','#dc421c'],
 star:['Энергия Звезды','#d7baff','#774bd8']
};
function partIcon(g,name,x,y,k=1){
 g.save();g.translate(x,y);g.scale(k,k);
 const {ink,P,F,L,O,grad,glow}=pens(g);
 if(name==='gear'){
  glow(0,0,25,'#ffc45066');
  const teeth='M-3 -16H3L4 -11L6 -10L10 -12L13 -9L10 -5L11 -3L16 -2V3L11 4L10 6L13 10L9 13L5 10L3 11L2 16H-3L-4 11L-6 10L-10 13L-13 9L-10 5L-11 3L-16 2V-3L-11 -4L-10 -6L-13 -10L-9 -13L-5 -10L-3 -11Z';
  P(teeth,grad(-6,-14,5,14,'#fff6b8','#ffbf55','#c5692d'),ink,2.2);
  L('M-10 -8L-9 -9M-2 -13H1M9 -9L10 -8M-13 0H-12M13 0H12','#ffffdc',1.8);
  O(0,0,8,'#a85424','#ffed92',1.6);O(0,0,5,'#10233b','#ffca68',2);
  L('M-3 1L0 -2L3 1','#6ffbe7',1.7)
 }else if(name==='steel'){
  glow(0,0,26,'#6be8ff77');
  P('M-16 -2L2 -12L13 -8L17 2L-3 13L-17 8Z','#586c9c',ink,2.4);
  F('M-15 -1L2 -10L13 -7L-5 3Z',grad(-10,-5,9,0,'#ade8ff','#ffffff','#a6bfe6'));
  F('M-5 3L13 -7L16 1L-3 11Z',grad(-1,4,10,-3,'#488eb3','#97e7ff','#446291'));
  L('M-14 -1L-5 3L12 -6M-5 3L-3 10','#dcfeff',1.6);
  L('M-12 4L-8 5','#93fdff',2.2);
  L('M3 5L12 0','#4bdfff',1.6)
 }else if(energyArt[name]){
  const [,c,base]=energyArt[name];
  glow(0,0,26,c+'68');
  P('M0 -16L12 -7L11 6L0 16L-11 7L-12 -7Z',grad(0,-14,0,14,base,'#11192f'),ink,2.4);
  L('M-10 1L-10 -6L0 -14L10 -6V-3M-9 5L0 13L9 6',c,1.6);
  if(name==='error'){
   L('M-6 -4L-1 -5L1 -2H6M-6 1H-2L2 5H5','#ff647b',2.7);
   L('M-5 -5L5 5M-4 6L5 -6','#fff0e5',1.7)
  }else if(name==='yarim'){
   P('M0 -11L4 -1L0 9L-4 -1Z','#fff6aa','#ffe469',1.4);
   L('M-7 -4L-5 3L0 9L5 3L7 -4','#ff9341',1.7)
  }else{
   O(0,0,7,null,c,1.1);F('M0 -12L2 -2L10 0L2 2L0 12L-2 2L-10 0L-2 -2Z','#fff')
  }
 }
 g.restore()
}
function paintDrops(g){
 if(paused||!run||spritePreviewSave)return;
 if(state==='run'&&room?.teslaParts?.length&&!room.bossCard&&!room.omegaFilm&&!P.dead){
  for(const part of room.teslaParts){
   const age=time-part.t,y=part.y-4-2*Math.sin(age*5)-9*Math.sin(Math.min(1,age*3.5)*Math.PI);
   g.save();g.fillStyle='#061027ad';g.beginPath();g.ellipse(part.x,part.y+9,13,4,0,0,Math.PI*2);g.fill();
   partIcon(g,part.name,part.x,y,.78);
   g.restore()
  }
 }
 const item=run.teslaEnergy;
 if(!item||!['run','bosschoice','win'].includes(state))return;
 const dt=time-item.t;
 if(dt<0||dt>3.1)return;
 const [title,c]=energyArt[item.name];
 g.save();g.globalAlpha=Math.min(1,(3.1-dt)*3.4);
 g.translate(W/2,75-12*Math.max(0,1-5*dt)**2);
 plate(g,{x:-133,y:-25,w:266,h:50},'#0b1229f5',c,8,1.5);
 partIcon(g,item.name,-103,0,1.12);
 txt(g,'ПОЛУЧЕНО',-73,-9,10,c,'left',184,true);
 txt(g,title,-73,8,16,'#f8f6ff','left',189);
 g.restore()
}

function payout(){
 const q=log(),i=q.stage;
 if(!ready()||i>5)return false;
 const coins=i<q.paid?0:jobs[i].reward;
 if(!stamp({stage:i+1,active:i<5,count:0,script:true,page:0,paid:Math.max(i+1,q.paid),replay:q.replay&&i<5},
  {coins:save.coins+coins,...(i===5?{tesla:true}:{})}))return false;
 if(coins)notice='+'+coins+' монет';
 sfx('ult');return true
}
function victory(){
 if(!room?.mech||log().stage!==5||!log().active)return;
 if(P.dead){stamp({deaths:log().deaths+1});return}
 if(mechTrial.remaining===0&&(ready()||earn('trio'))){
  const paid=log().paid<6;
  debrief=payout()?(paid?'reward':'replay'):false
 }
}
function afterTrial(){
 if(debrief&&state==='workshop'){debrief=false;resume()}
}
function choose(id){
 if(log().stage!==5||!log().active){startMechFight(id);return}
 talk(awaken,()=>{close();startMechFight(id)},'awaken')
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
 box.src='./r84/armory.html?v=7591daab7bae';box.title='Конструктор Теслы';
 box.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#0b1021;z-index:2147483645';
 (document.fullscreenElement||document.body).append(box);box.focus()
}
window.TeslaBay={
 prices:price,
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

// Only the page number belongs in the quest save. Animation restarts on reopen.
const speech={shown:0,wait:0,age:0,voice:0,previous:null};
let dissolve=null;
function fadeFromScreen(duration){
 if(!cv.width||!cv.height)return;
 const frame=document.createElement('canvas');
 const ratio=Math.min(1,1600/cv.width,1000/cv.height);
 frame.width=Math.round(cv.width*ratio);frame.height=Math.round(cv.height*ratio);
 frame.getContext('2d').drawImage(cv,0,0,frame.width,frame.height);
 dissolve={frame,duration,started:null}
}
function transition(){
 if(!dissolve)return;
 const now=performance.now();
 dissolve.started??=now;
 const u=(now-dissolve.started)/dissolve.duration;
 if(u>=1){dissolve=null;return}
 mainPen.save();mainPen.resetTransform();
 mainPen.globalAlpha=1-u*u*(3-2*u);
 mainPen.drawImage(dissolve.frame,0,0,cv.width,cv.height);
 mainPen.restore()
}
function utterance(){return {text:lines[page],type:link,index:page}}
function beginLine(previous){
 Object.assign(speech,{shown:0,age:0,voice:0,wait:previous ? .15 : .30,previous})
}
function typing(){return mode==='talk'&&speech.shown<lines[page].length}
function revealLine(){
 speech.shown=lines[page].length;speech.previous=null;speech.voice=0;dissolve=null
}
function tickLine(dt){
 speech.age+=dt;
 if(speech.age>=.13)speech.previous=null;
 speech.voice*=Math.exp(-dt*18);
 if(!typing())return;
 const line=lines[page],emphatic=link==='awaken'&&page===3;
 speech.wait-=dt;
 while(speech.shown<line.length&&speech.wait<=0){
  const ch=line[speech.shown++];
  if(ch==='…')speech.wait+=(link==='reveal'&&page===7) ? .58 : .38;
  else if('.!?'.includes(ch))speech.wait+=.22;
  else if(',:;—'.includes(ch))speech.wait+=.125;
  else if(ch===' ')speech.wait+=.018;
  else{
   speech.wait+=emphatic ? .047 : .033;
   speech.voice=/[аеёиоуыэюя]/i.test(ch)?1:.44
  }
 }
}
function enter(view){
 if(state!=='journal')origin=state;
 clearInput();padClear();state='journal';mode=view;option=page=0;notice='';syncPause();sfx('pick')
}
function close(){
 if(mode==='talk')fadeFromScreen(220);
 clearInput();padClear();state=origin;syncPause();ui.hintSig='';mode='';endAction=null;
 cv.focus({preventScroll:true});sfx('door')
}
function launch(){
 if(!done()&&!listening('trio'))return;
 if(state==='journal')close();
 if(state==='workshop')openMechTrial()
}
function talk(seq,then=close,type='talk',startPage=0){
 const previous=mode==='talk'?utterance():null;
 if(!previous)fadeFromScreen(310);
 enter('talk');lines=seq;endAction=then;link=type;
 page=Math.min(startPage,lines.length-1);beginLine(previous)
}
function resume(){
 const q=log(),final=q.stage===6;
 talk(final?ending(q.deaths):steps[q.stage],()=>{
  if(!stamp({script:false,page:0}))return;
  if(q.stage===5)launch();else close()
 },final?'ending':q.stage===5?'reveal':'step',q.page)
}
function advance(){
 if(page+1<lines.length){
  if(log().script&&['step','reveal','ending'].includes(link)&&!stamp({page:page+1}))return;
  const previous=utterance();
  page++;option=0;notice='';beginLine(previous);sfx('pick')
 }else endAction()
}
function phone(){
 talk(log().met?[intro.at(-1)]:intro,()=>{
  if(stamp({met:true,active:true,script:true,page:0}))resume()
 },'intro')
}
function decline(){
 if(stamp({met:true}))talk(['Понимаю, возвращайся, как будешь готов.'])
}
function powerUp(){
 if(stamp({powered:true})){
  close();onlineUntil=time+3.5;sfx('ult')
 }else close()
}
function board(){
 enter('board');selected=Math.min(5,log().stage)
}
function chat(){
 const i=(lastChat+1+Math.floor(Math.random()*(smallTalk.length-1)))%smallTalk.length;
 lastChat=i;talk([smallTalk[i]])
}
function terminal(){
 if(done()&&log().replay&&!log().script&&!ready()){enter('bay');return}
 story()
}
function story(){
 const q=log();
 if(q.script){resume();return}
 if(q.active&&ready()){
  if(payout()){const paid=notice;resume();notice=paid}
  return
 }
 if(q.active&&q.stage===5){launch();return}
 if(done()&&!q.replay){enter('bay');return}
 if(!q.powered){
  if(!titanWon()){enter('locked');return}
  enter('power');circuit.start();return
 }
 if(!q.active){phone();return}
 talk(['Я пока занят механизмами. Загляни на квест-доску, если забыл, что нужно принести.'])
}
function replay(){
 if(!done()||log().stage!==6||!titanWon())return;
 if(stamp({stage:0,active:false,replay:true,script:false,met:false,powered:false,count:0,page:0,deaths:0})){
  close();story()
 }
}
function atBench(key){
 const s=WORKSHOP_STANDS.find(x=>x.icon===key);
 const x=clamp(P.x,s.x-s.w/2,s.x+s.w/2),y=clamp(P.y,s.y,s.y+s.h);
 return Math.hypot(P.x-x,P.y-y)<52
}
function workshop(confirm){
 const mech=mechConsole.interact(confirm);
 const b=WORKSHOP_STANDS.find(x=>x.icon==='quests');
 const onBoard=atBench('quests'),atMech=room.workshopMechNearby;
 const clicked=mouse.clicked&&hit({x:b.x-b.w/2,y:b.y-22,w:b.w,h:b.h+22});
 const preferBoard=onBoard&&(!atMech||P.x<(b.x+b.w/2+WORKSHOP_STANDS[3].x-WORKSHOP_STANDS[3].w/2)/2);
 if(onBoard&&(confirm&&preferBoard||clicked)){board();return true}
 if(mech){terminal();return true}
 return false
}
function prompt(){
 const key=touch.on?'':'['+progressKey('KeyE')+']  ',q=log();
 const b=WORKSHOP_STANDS[1],s=WORKSHOP_STANDS[3];
 if(atBench('quests')&&(!room.workshopMechNearby||P.x<(b.x+b.w/2+s.x-s.w/2)/2)){
  hintBox(key+'Квест-доска',b.x,b.y-38,'#ffd57f');return true
 }
 if(room.workshopMechNearby){
  const msg=q.script?'Продолжить разговор':ready()?'Передать Тесле':q.active&&q.stage===5?'Сделать выбор':done()&&!q.replay?'Стол меха-машин':!q.powered?titanWon()?'Восстановить питание':'Нет питания':!q.met?(time<onlineUntil?'Питание есть! Нажать кнопку':'Нажать кнопку'):'Связаться с Теслой';
  hintBox(key+msg,s.x,410,'#80ffe5');return true
 }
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
function scientist(g,t,seat,turn=0,kick=0,voice=0){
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
 if(voice>.10){
  g.save();g.translate(0,28);g.scale(1-voice*.19,voice);
  F('M-9 -1Q0 -3 9 -1Q8 5 0 5Q-8 5 -9 -1Z',ink);
  F('M-5 3Q0 0 5 3Q0 5 -5 3','#dd6c90');g.restore()
 }else L('M-8.5 28H8.5',ink,2.65);
 g.restore();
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
function plate(g,b,bg,edge,cut=7,width=1.5){
 const {x,y,w,h}=b;
 g.beginPath();g.moveTo(x+cut,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h-cut);g.lineTo(x+w-cut,y+h);
 g.lineTo(x,y+h);g.lineTo(x,y+cut);g.closePath();g.fillStyle=bg;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
}
function txt(g,text,x,y,size,c=white,align='left',maxW=900,mono=false){
 g.textAlign=align;g.font=size+'px '+(mono?FM:FD);g.textBaseline='middle';g.fillStyle=c;g.fillText(text,x,y,maxW)
}
function wrap(g,text,x,y,size,width,dy,c,mono=false,limit=Infinity){
 // Lay out whole words even while only the first few letters are visible.
 g.font=size+'px '+(mono?FM:FD);
 let l='';
 for(const w of text.split(' ')){
  if(l&&g.measureText(l+' '+w).width>width){
   txt(g,l.slice(0,limit),x,y,size,c,'left',width,mono);
   limit-=l.length+1;if(limit<=0)return;
   l='';y+=dy
  }
  l+=l?' '+w:w
 }
 txt(g,l.slice(0,limit),x,y,size,c,'left',width,mono)
}
function portrait(g,x,y,k){
 g.save();g.translate(x,y-95*k);g.scale(k*1.12,k*1.12);scientist(g,time,true,.16);
 g.restore()
}

// The maintenance dock occupies the top-right bay. The desk, controls and
// mech all share the stand's transform and z-order.
function drawPlatform(g){
 const {mint,ink,P:path,F,L,R,O,glow,grad,pair,bolt}=pens(g);
 const q=log(),complete=done()&&!q.replay,on=q.powered||complete,near=room.workshopMechNearby;
 const suit=complete&&P.kind!=='tesla',t=time;
 const pulse=.5+.5*Math.sin(t*3.4),amber='#ffba61',light=on?mint:amber;
 const lamp=on?mint:'#885952',silver='#96abcb',steel='#3a4969',dark='#131c32';
 const metal=grad(0,66,0,139,'#7f92b4','#384967','#263656','#121e34');
 const cfg=save.teslaGarage?.config||{},suspended=![1,2].includes(cfg.drive);
 const bayX=-31,base=101;
 function at(x,y,f){g.save();g.translate(x,y);f();g.restore()}
 function screw(x,y){O(x,y,2.4,'#0d162a',null);R(x-1,y-1,2,1.4,silver)}
 function chain(x,end){
  at(x,-24,()=>{
   path('M-9 -4H9V5L5 10H-5L-9 5Z',steel,ink,2);
   O(0,3,4,amber,ink,2);
   const count=Math.ceil((end+19)/6),d=(end+19)/count;
   for(let i=0;i<count;i++){
    const y=8+i*d;
    O(0,y,i%2?1.2:2.6,ink,ink,2.6,d*.7);
    O(0,y,i%2?.6:2.3,null,i%2?'#7b8faf':'#cad4e8',1.45,d*.7)
   }
  })
 }
 function latch(x,y){
  at(x,y,()=>{
   path('M-3 -8H3L5 0L3 5H-3L-5 0Z',steel,ink,1.7);
   O(0,0,2.6,amber,ink,1.2)
  })
 }
 g.save();
 glow(0,67,180,on?'#2bfaff39':'#e567362a',118);
 path('M-133 104H138L129 139L114 151H-113L-129 139Z','#05091688',null);
 // Raised rear rail and columns frame the empty working space.
 path('M-125 84V-18L-112 -30H110L122 -18V85Z',grad(0,-29,0,70,'#202d49','#0d172b','#24324e'),ink,4);
 path('M-102 75V-3L-91 -14H27L40 -3V75Z','#101a30','#3c5071',1.7);
 at(bayX,24,()=>{
  for(let i=-3;i<=3;i++)R(-59,i*10,118,1,'#34496770');
  for(let i=-5;i<=5;i++)R(i*10,-34,1,71,'#34496770');
  O(0,0,28,null,on?'#3f7a8b':'#30405c',1);
  O(0,0,24,null,'#334e6b',1);
  bolt(0,0,1.18,on?'#427588':'#2e405e',ink);
  for(let i of [-1,1]){R(i*42-4,0,8,1,silver);R(i*42,-3,1,7,silver)}
 });
 path('M-129 -10V-22L-115 -36H112L127 -21V-10H104L98 -18H-98L-105 -10Z',steel,ink,3);
 L('M-125 -20L-112 -32H110L122 -20',silver,2);
 R(-96,-30,129,9,ink);R(-91,-28,119,2,'#7b8eac');
 R(57,-28,49,4,'#1b243a');
 for(let i=0;i<6;i++)R(60+i*7,-28,4,4,on&&i<3+pulse*3?mint:'#495974');
 for(const x of [-111,46,112])at(x,0,()=>{
  path('M-7 -16H7V80H-7Z',steel,ink,2);
  R(-4,-10,2,77,silver);R(-2,3,6,56,ink);R(0,6,2,50,lamp);
  for(let y of [-8,63])screw(1,y)
 });
 // Wide, bevelled platform with an elliptical registration track.
 path('M-135 97H135L129 130L111 143H-111L-129 130Z',metal,ink,3);
 path('M-117 66H116L135 96V105L119 115H-119L-135 105V96Z',metal,ink,3);
 L('M-133 97L-121 109H121L133 97','#adb5d2',2);
 at(bayX,90,()=>{
  O(0,0,80,dark,'#111a31',2,19);
  O(0,0,75,'#202f49',silver,1.5,16);
  O(0,0,66,'#13223c',on?mint:'#58607a',2,13);
  O(0,0,48,null,'#3b5271',1,9);
  for(let i=0;i<22;i++){
   const a=2*Math.PI*i/22;
   R(70*Math.cos(a)-1,14.4*Math.sin(a)-.7,2,1.5,i%3?silver:light)
  }
  if(on)glow(0,0,92,'#1fffc426',23)
 });
 for(let s of [-1,1])at(s*102,126,()=>{
  R(-17,-6,34,11,ink);R(-14,-4,28,2,light);
  for(let i=0;i<6;i++)R(-13+4.5*i,0,2,4,steel);
  screw(20*s,0)
 });
 path('M-81 115H81L86 125L76 141H-76L-86 125Z',ink,near?mint:'#758aa6',1.5);
 txt(g,'СТОЛ МЕХА-МАШИН',0,128,12,near?mint:on?'#cdf9ff':amber,'center',144);
 // Screen and independent latching pushbutton. Restoring power alone
 // does not pick up Tesla's call.
 at(86,28,()=>{
  path('M-23 23H23L29 69H-29Z',steel,ink,3);
  path('M-41 -29L-34 -36H34L41 -29V19L34 26H-34L-41 19Z',metal,ink,3);
  path('M-35 -26L-31 -30H31L35 -26V15L31 19H-31L-35 15Z','#071126','#546585',1.5);
  g.save();g.clip(new Path2D('M-34 -26L-31 -29H31L34 -26V15L31 18H-31L-34 15Z'));
  if(on&&(q.met||complete)){
   R(-35,-29,70,47,grad(0,-30,0,18,'#14305a','#17495b'));
   glow(0,1,41,'#3cffec46');
   if(q.met&&!complete){
    at(0,-8,()=>{g.scale(.436,.436);scientist(g,t,false,Math.sin(t*.85),0)})
   }else{
    O(0,-6,16,null,'#55969b',1);
    bolt(0,-6,.87,mint,ink);glow(0,-6,19,'#46ffe438')
   }
   for(let j=0;j<16;j++)R(-34,-29+j*3,68,1,'#030e2c29');
   R(-34,-29+(t*12)%50,68,2,'#7fffff2b')
  }
  F('M-30 -30H-10L-35 3V-24ZM-3 -30H2L-32 19H-36Z','#c3d6fd14');
  g.restore();
  R(-8,21,16,2,on?mint:'#ec5665');
  path('M-24 34H24L33 59V74H-33V59Z',metal,ink,2.8);
  L('M-31 59H31',silver,1.8);
  for(let i=0;i<3;i++){R(-23+5*i,65,3,4,on?mint:'#9c5e56');R(10+5*i,65,3,4,steel)}
  O(0,48,19,dark,ink,1.7,10);O(0,47,16,'#3c475f',silver,1.2,8);
  const c=on?(q.met?mint:'#ff6264'):'#b13f47';
  if(on)glow(0,41,21+pulse*5,c+'6e',16);
  O(0,46,13,on&&q.met?'#126669':'#7f232e',ink,1.6,6);
  O(0,41,13,c,ink,1.6,6);
  L('M-8 39Q-2 36 6 38','#ffffffb0',1.5)
 });
 if(suit){
  const rigH=cfg.drive===1?138:124,z=rigH/(cfg.drive===1?641:531);
  const lift=suspended?11+.85*Math.sin(t*1.6):0;
  const foot=base-lift;
  const anchor=foot-(216+59)*z;
  if(suspended)for(const s of [-1,1])chain(bayX+s*66*z,anchor);
  O(bayX,base-1,suspended?24:31,'#03081880',null,0,4);
  teslaPlayer.preview(g,bayX,foot,rigH,0,cfg,0,0,true);
  if(suspended)for(const s of [-1,1])latch(bayX+s*66*z,anchor);
  const pinX=bayX-(cfg.left?159:80)*z,pinY=foot-((cfg.drive===1?326:216)-(cfg.left?79:53))*z;
  drawMechanic(g,pinX-31,base+2,t,near,pinY)
 }
 g.restore()
}
function drawMechanic(g,x,y,t,near,socket){
 const {mint,ink,P:path,F,L,R,O,glow,grad}=pens(g);
 const cycle=t%4.5, working=cycle<3.12,twist=working?Math.sin(cycle*Math.PI*3.2):0;
 const rest=Math.min(1,Math.max(0,Math.sin((cycle-3.12)*2.276)));
 const lean=1.6*twist-2*rest,wrench=-.4+.55*twist;
 g.save();g.translate(x,y);
 O(0,0,18,'#040a1b99',null,0,3.8);
 for(const d of [-1,1]){
  g.save();g.scale(d,1);
  path('M1 -28H8L10 -5H3Z','#283754',ink,1.7);
  path('M2 -6H10L14 -3V0H2Z','#222940',ink,1.7);R(5,-3,6,1.2,mint);
  path('M5 -31H11L14 -14L7 -17Z','#becae1',ink,1.4);g.restore()
 }
 g.save();g.translate(lean,-63+twist*.6);g.rotate(.052+.044*twist);
 g.scale(.235,.235);scientist(g,t,false,near?-.6:1.55,twist);
 path('M-35 54L-54 57L-66 110L-54 128L-37 120L-41 104L-29 85Z','#dae2ff',ink,6);
 path('M-55 124L-42 119L-28 132L-41 146L-57 141Z','#48c9bd',ink,5);
 g.restore();
 // Ratchet turns around the service port; the arm follows its handle.
 const a=31-9*rest,b=socket-y-8*rest,dx=a-15*Math.cos(wrench),dy=b-15*Math.sin(wrench);
 const ax=8+lean,ay=-48,ex=14+lean,ey=(dy+ay)*.5+5;
 for(const [w,c] of [[8.7,ink],[5.3,'#ebeeff']]){
  g.beginPath();g.moveTo(ax,ay);g.lineTo(ex,ey);g.lineTo(dx,dy);g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 g.save();g.translate(a,b);g.rotate(wrench);
 L('M-18 0H-2',ink,6);L('M-18 0H-2','#94b0cb',3);
 path('M-4 -1L-2 -5H4L1 -2V2L4 5H-2L-4 1Z','#d4e5fc',ink,1.5);
 g.restore();
 O(dx,dy,4.2,'#4ad2bc',ink,1.7);
 if(working&&twist>.75)glow(a,b,11,'#ffd56ba1');
 g.restore()
}

// Clockwise contact masks. Bits 1, 2, 4 and 8 correspond to N, E, S and W.
const circuit=(()=>{
 const initial=[0,3,5,10,5, 10,11,3,6,0, 0,9,9,3,5];
 const target=[0,6,10,10,10, 10,13,6,12,0, 0,3,9,3,10];
 const leave={x:798,y:19,w:128,h:42},reset={x:739,y:503,w:184,h:56},turn={x:488,y:503,w:237,h:56};
 const square=i=>({x:235+98*(i%5),y:162+98*Math.floor(i/5),w:98,h:98});
 let tiles,spins,live,sel,clock,idle,finished,out;
 function trace(){
  live=Array(15).fill(-1);
  const stack=[];
  if(tiles[5]&8){live[5]=0;stack.push(5)}
  for(const i of stack){
   for(const [a,step,b] of [[1,-5,4],[2,1,8],[4,5,1],[8,-1,2]]){
    const j=i+step;
    if(Math.abs(j%5-i%5)>1||live[j]!==-1||!(tiles[i]&a)||!(tiles[j]&b))continue;
    live[j]=live[i]+1;stack.push(j)
   }
  }
  out=[4,14].map(i=>live[i]>=0&&!!(tiles[i]&2))
 }
 function start(){
  tiles=initial.slice();spins=tiles.map(()=>0);sel=1;clock=idle=0;finished=null;trace()
 }
 function rotate(i){
  if(!tiles[i])return;
  const old=out;
  sel=i;idle=0;
  tiles[i]=((tiles[i]<<1)&15)|(tiles[i]>>3);
  spins[i]=Math.min(.22,spins[i]+.115);trace();
  if(out[0]&&out[1]){finished=clock;sfx('ult')}
  else sfx(out.some((v,i)=>v&&!old[i])?'door':'pick')
 }
 function update(dt){
  clock+=dt;idle+=dt;
  for(let i=0;i<15;i++)spins[i]=Math.max(0,spins[i]-dt);
  const key=k=>pressed.has(k),click=mouse.clicked;
  if(finished!==null){
   if(clock-finished>=.75){start();powerUp()}
   return true
  }
  if(key('Escape')||click&&hit(leave)){close();return true}
  if(key('KeyR')||click&&hit(reset)){start();sfx('pick');return true}
  if(click)for(let i=0;i<15;i++)if(hit(square(i))){rotate(i);return true}
  const dx=(key('ArrowRight')||key('KeyD'))-(key('ArrowLeft')||key('KeyA'));
  const dy=(key('ArrowDown')||key('KeyS'))-(key('ArrowUp')||key('KeyW'));
  if(dx||dy){
   let x=sel%5,y=Math.floor(sel/5);
   do{x=(x+dx+5)%5;y=(y+dy+3)%3}while(!tiles[x+5*y]);
   sel=x+y*5;idle=0
  }
  if(key('Enter')||key('KeyE')||key('Space')||click&&hit(turn))rotate(sel);
  return true
 }
 function draw(){
  const g=ctx;
  g.save();g.setTransform(DPR,0,0,DPR,screenView.x,screenView.y);
  const {R,O,L,grad,glow,bolt,ink,white,mint}=pens(g);
  const amber='#ffd078',dim='#acbfdd',low='#405678',done=finished!==null;
  const center=(s,x,y,n,c=white,w=185,mono=false)=>txt(g,s,x,y,n,c,'center',w,mono);
  const btn=(b,s,on=false)=>{
   const hot=hit(b);plate(g,b,on?(hot?white:mint):hot?'#2a405d':'#182842',on?null:'#526c91',8);
   center(s,b.x+b.w/2,b.y+b.h/2+1,15,on?ink:white,b.w-15)
  };
  R(-screenView.left,-screenView.lift,screenView.width+2,610+screenView.lift*2,grad(0,0,960,590,'#162a47','#0a152a','#222440'));
  R(0,0,960,78,'#0a1125');R(0,78,960,2,'#324564');R(35,78,95,2,mint);
  g.save();g.translate(54,39);O(0,0,21,'#163452',mint,2);bolt(0,0,1.05,mint,null);g.restore();
  txt(g,'ПИТАНИЕ ПЛАТФОРМЫ',93,41,23,white,'left',390);
  txt(g,'КОНТУРЫ   '+out.filter(Boolean).length+' / 2',757,41,15,done?mint:amber,'right',220,true);
  btn(leave,touch.on?'Назад':'Esc   Назад');
  center(done?'Питание восстановлено!':'Поверни контакты и подай ток на оба выхода.',480,119,21,done?mint:white,865);
  plate(g,{x:35,y:146,w:890,h:326},'#0a1226',low,12);
  for(let x=50;x<925;x+=15)for(let y=160;y<466;y+=15)R(x,y,1.5,1.5,'#758bbb34');
  plate(g,{x:228,y:155,w:504,h:308},'#070d1d','#233854',8);
  // Energized ports. The output symbol changes from a socket to a check mark.
  for(let k=-1;k<2;k++){
   const input=k<0,active=input||out[k],x=input?130:830,y=input?309:211+196*k;
   const c=active?mint:amber;
   R(input?x:725,y-7,105,14,'#263855');
   R(input?x:725,y-3,105,6,active?mint:'#7587aa');
   if(active){
    R((input?x:725)+(clock*104)%88,y-2,16,4,white);
    glow(x,y,79,'#36ffd839')
   }
   O(x,y,34,'#0d1b32',low,2);O(x,y,28,active?'#10373f':'#302b33',c,2);
   if(input)bolt(x,y,1.25,c,null);
   else if(active){g.save();g.translate(x,y);L('M-12 0L-3 9L13 -10',c,5);g.restore()}
   else O(x,y,9,ink,amber,4);
   center(input?'ВХОД':k?'КНОПКА':'ЭКРАН',x,y+51,14,c,161)
  }
  const hint=idle>8?[5,6,1,2,3,4,11,12,7,8,13,14].find(i=>tiles[i]!==target[i]):-1;
  for(let i=0;i<15;i++){
   const b=square(i),hot=tiles[i]&&hit(b),active=live[i]>=0,focus=sel===i&&!done;
   const x=b.x+49,y=b.y+49;
   g.save();g.translate(x,y);
   if(!tiles[i]){
    for(let n=-1;n<=1;n++)R(-21,n*10-2,42,5,'#1b2b46');
    for(let s of [-1,1])O(32*s,32*s,3,'#33486a',null);
    g.restore();continue
   }
   plate(g,{x:-46,y:-46,w:92,h:92},active?'#143242':'#192945',focus?amber:hot?white:active?'#2d7b83':'#364b6d',8,hot||focus?2.4:1.3);
   if(active)glow(0,0,48,'#35ffdf36');
   if(i===hint){
    g.globalAlpha=.6+.35*Math.sin(6*clock);O(0,0,34,null,amber,3);g.globalAlpha=1
   }
   g.rotate(-Math.PI/2*(spins[i]/.115)**2);
   for(let d=0;d<4;d++){
    if(tiles[i]&(1<<d)){
     R(-11,-46,22,47,ink);
     R(-7,-49,14,50,active?'#2bbfae':'#647b9f');R(-3,-49,6,50,active?mint:'#a6bad7');
     if(active)R(-2,-44+((clock*86+live[i]*7)%31),4,10,white)
    }
    g.rotate(Math.PI/2)
   }
   O(0,0,15,ink,active?mint:'#869cc1',2);
   O(0,0,8,active?mint:'#7588aa',null);
   if(active)O(0,0,3,white,null);
   g.restore()
  }
  if(done)center('Все системы готовы',480,532,20,mint,700);
  else{
   txt(g,touch.on?'Коснись контакта для поворота':'WASD   Выбор контакта',37,521,16,white,'left',437);
   txt(g,hint>=0?'Поверни контакт в жёлтом кольце.':'Каждый поворот — на 90° по часовой стрелке.',37,547,13,hint>=0?amber:dim,'left',437);
   btn(turn,touch.on?'Повернуть':'E   Повернуть',true);
   btn(reset,touch.on?'Сбросить':'R   Сбросить')
  }
  g.restore()
 }
 return {start,draw,update}
})();

const tones=['#ffbe62','#83dcff','#ff7b99','#ffac50','#d1acff','#79ffe6'];
const back={x:794,y:19,w:132,h:41};
const btn=(name,fn,x=663,y=479,w=216,h=56)=>({name,fn,x,y,w,h});
const row=i=>({x:38,y:105+i*74,w:291,h:64});
let scenery;
function backdrop(g){
 if(!scenery){
  scenery=document.createElement('canvas');scenery.width=1600;scenery.height=1000;
  drawTeslaHangar(scenery.getContext('2d'),1600,1000,false,[])
 }
 g.drawImage(scenery,0,0,W,H)
}
function top(g,title,sub){
 const {R,P,bolt}=pens(g);
 R(0,0,960,79,'#091025ef');R(0,77,960,2,'#344360');R(39,77,81,2,ice);
 g.save();g.translate(57,40);
 P('M-21 -12L0 -23L21 -12V12L0 23L-21 12Z','#1d3852',ice,2);bolt(0,0,1.08,ice,null);g.restore();
 txt(g,title,96,42,23,white,'left',331);txt(g,sub,450,41,12,dim,'left',186,true);
 coinIcon(748,39,10);txt(g,save.coins,727,41,18,gold,'right',92);
 plate(g,back,hit(back)?'#2a435b':'#141f37','#506886');
 txt(g,touch.on?'Назад':'Esc   Назад',860,41,14,white,'center')
}
function actions(){
 const last=page===lines.length-1;
 if(mode==='power')return [];
 if(mode==='talk'){
  if(typing())return [btn('Показать текст',revealLine)];
  if(link==='intro'&&last)return [btn('Согласен',advance),btn('Чуть позже',decline,425,479,217)];
  return [btn(last?link==='reveal'?'Выбрать':link==='awaken'?'В бой':link==='step'?'Приступить':'Завершить':'Дальше',advance)]
 }
 if(mode==='board'){
  if(!log().active&&!log().stage)return [btn('Закрыть',close,371,431,218)];
  const items=[btn('Закрыть',close,707,472,187)];
  if(done()&&log().stage===6&&titanWon())items.push(btn('Пройти сюжет заново',()=>enter('again'),386,472,305));
  return items
 }
 if(mode==='again')return [btn('Начать заново',replay),btn('Отмена',board,425,479,217)];
 if(mode==='locked')return [btn('Понятно',close)];
 const menu=[btn('Конструктор',armory,548,247,316),btn('Повторить бой',launch,548,389,316)];
 if(P.kind!=='tesla')menu.splice(1,0,btn('Поговорить',chat,548,318,316));
 else menu[1].y=318;
 if(log().replay)menu.splice(1,0,btn('Продолжить сюжет',story,548,247,316));
 menu.forEach((v,i)=>{v.h=50;v.y=220+64*i});
 return menu
}
function drawButton(g,b,i){
 const primary=i===option,hot=hit(b),c=link==='awaken'&&mode==='talk'&&page===3?'#ff8b74':ice;
 if(typing()){
  plate(g,b,hot?'#24394c':'#14233b',hot?c:'#4a617d',8);
  txt(g,b.name,b.x+b.w/2,b.y+b.h/2+1,16,hot?white:c,'center',b.w-28);return
 }
 plate(g,b,primary?hot?white:c:hot?'#314967':'#1a2841',primary?null:hot?white:'#516889',8);
 txt(g,b.name,b.x+b.w/2,b.y+b.h/2+1,16,primary?ink:white,'center',b.w-28)
}
function boardArt(g){
 const q=log(),{R,L,bolt,glow}=pens(g);
 const known=q.stage===6?6:q.stage+(q.active?1:0);
 top(g,'КВЕСТ-ДОСКА','МАСТЕРСКАЯ');
 if(!known){
  plate(g,{x:88,y:139,w:784,h:375},'#0d1930f5','#425879',16);
  glow(480,237,126,'#6cfcea37');bolt(480,235,2.55,ice,ink);
  txt(g,'Заданий пока нет',480,323,29,white,'center');
  wrap(g,q.powered?'Нажми кнопку на столе меха-машин и поговори с Теслой.':titanWon()?'На столе меха-машин нет питания. Подойди к нему и проверь контакты.':'В мастерской есть обесточенная платформа. Осмотри её после победы над Архитектором Титаном.',217,366,17,534,24,dim);
  return
 }
 const i=selected,j=jobs[i],c=tones[i],finished=i<q.stage,n=finished?j.need:q.count;
 for(let k=0;k<known;k++){
  const b=row(k),sel=i===k,past=k<q.stage,C=tones[k];
  if(k<known-1)R(70,b.y+64,2,10,'#4e728a');
  plate(g,b,sel?'#263956':hit(b)?'#1b2b47':'#101b33',sel?C:'#324968',7,sel?2:1.3);
  if(k<5)partIcon(g,jobs[k].event,70,b.y+32,1);
  else bolt(70,b.y+32,1.16,C,ink);
  txt(g,k===5?(past?'Меха-машины':'Квест 6 — ???'):jobs[k].title,101,b.y+22,16,white,'left',214);
  txt(g,'0'+(k+1)+'   /   '+(past?'Сдано':ready()?'Можно сдать':'В работе'),101,b.y+44,12,past?ice:gold,'left',180,true);
  if(past){g.save();g.translate(305,b.y+41);L('M-7 0L-2 5L7 -5',ice,2.6);g.restore()}
 }
 plate(g,{x:355,y:105,w:572,h:453},'#101c34f8','#3d5874',12);
 g.save();g.beginPath();g.rect(357,110,568,128);g.clip();
 glow(792,153,220,c+'26');
 for(let k=0;k<7;k++)R(691,132+12*k,196,1,'#accaff13');
 if(i<5)partIcon(g,j.event,833,168,2.75);
 else bolt(833,168,2.4,c,ink);
 g.restore();
 txt(g,'КВЕСТ '+(i+1)+'     /     ТЕСЛА',388,139,14,c,'left',360,true);
 txt(g,finished&&i===5?'Меха-машины':j.title,387,183,28,white,'left',370);
 R(388,222,504,1,'#43506a');
 txt(g,j.where,388,251,17,c);
 wrap(g,finished&&i===5?'Три машины повержены. Тесла теперь участвует в забегах.':j.goal,388,285,17,492,22);
 if(!(finished&&i===5))wrap(g,j.how,388,344,15,497,21,dim);
 if(i<5||finished){
  R(389,400,415,8,'#2a3d5d');R(389,400,415*n/j.need,8,c);
  for(let k=1;k<j.need;k++)R(388+415*k/j.need,400,2,8,ink);
  txt(g,n+' / '+j.need,891,405,15,c,'right');
  txt(g,finished?'Сдано':ready()?'Отнеси добычу Тесле на платформу.':'Прогресс сохраняется между забегами.',389,435,14,finished||ready()?ice:dim)
 }
 if(!(done()&&q.stage===6&&titanWon())&&i!==5&&q.paid<=i){
  coinIcon(399,499,9);txt(g,'+'+j.reward+' за задание',419,501,15,gold)
 }
}
function drawLine(g,{text,type,index},count){
 if(type==='reveal'&&index===7){
  // The final word has its own emphasis, after the long pause.
  const last=text.lastIndexOf(' ')+1;
  txt(g,text.slice(0,Math.min(last-1,count)),425,284,24);
  if(count>last)txt(g,text.slice(last,count),425,346,45,'#ff4967');
  return
 }
 const shout=type==='awaken'&&index===3;
 wrap(g,text,425,281,shout?28:22,435,32,shout?'#ff6c7f':white,false,count)
}
function booth(g){
 const {R,P,L,grad,glow,bolt}=pens(g);
 const dramatic=mode==='talk'&&(link==='reveal'&&page>=3||link==='awaken'),c=dramatic?'#ff6c7f':ice;
 top(g,mode==='bay'?'СТОЛ МЕХА-МАШИН':mode==='again'?'ПОВТОР СЮЖЕТА':'ПЛАТФОРМА',mode==='locked'?'СВЯЗЬ ПРЕРВАНА':mode==='bay'?'МАСТЕРСКАЯ':'КАНАЛ СВЯЗИ');
 plate(g,{x:45,y:118,w:870,h:434},'#081225','#516389',16,2);
 g.save();g.beginPath();g.rect(56,131,848,408);g.clip();
 g.save();g.translate(50,97);g.scale(.88,.88);backdrop(g);g.restore();
 if(mode==='locked')R(55,131,850,405,'#10182dce');
 R(55,131,855,417,grad(60,0,900,0,'#18153533','#08132633','#09152ae3','#0a1125','#0b1429'));
 const cx=mode==='bay'?280:220;
 glow(cx,308,236,c+'35');
 if(mode==='bay'){
  teslaPlayer.preview(g,cx,487,276,0)
 }else if(mode==='locked'){
  g.save();g.translate(cx,317);bolt(0,0,3.8,'#e6aa55',ink);L('M-50 47L48 -48',ink,15);L('M-50 47L48 -48','#ff8d63',5);g.restore()
 }else{
  g.save();g.translate(cx,290);g.scale(2.42,2.42);
  scientist(g,time,true,.44+.22*Math.sin(time*1.6),dramatic?.55:0,mode==='talk'?speech.voice:0);g.restore()
 }
 for(let i=0;i<101;i++)R(56,132+i*4,420,1,'#b3d4ff0d');
 R(56,493,412,46,grad(0,493,0,539,'#0a112500','#0a1125ce'));
 R(56,136+398*(time*.18%1),345,2,'#acfff416');g.restore();
 for(const x of [70,889])for(const y of [145,524]){
  if(y===524&&x===889)continue;
  g.save();g.translate(x,y);g.scale(x===70?1:-1,y===145?1:-1);L('M0 17V0H21',c,2);g.restore()
 }
 if(mode==='bay'){
  txt(g,'ТЕСЛА',548,171,28,white);
  txt(g,'Два слота для модулей',548,486,15,dim);return
 }
 const tag=mode==='locked'?'НЕТ ПИТАНИЯ':mode==='again'?'НАЧАТЬ ЗАНОВО?':'ТЕСЛА';
 txt(g,tag,424,199,24,mode==='locked'?gold:c);
 if(mode==='talk'){
  for(let i=0;i<22;i++){
   const h=3+(2+17*speech.voice)*Math.pow(Math.sin(i*.62+time*6),2)*(.6+.4*Math.sin(time*2.7+i*.22));
   R(767+i*4,198-h/2,2,h,c)
  }
  txt(g,'0'+(page+1)+'  /  0'+lines.length,425,452,13,dim,'left',120,true)
 }
 R(425,233,437,1,'#3b516e');R(425,232,60,3,c);
 if(mode==='locked')wrap(g,'Сначала победи Архитектора Титана в Мире архитекторов. Тогда можно будет восстановить питание платформы.',425,281,21,430,31,white);
 else if(mode==='again')wrap(g,'Ты снова пройдёшь все задания Теслы с ремонта платформы. Костюм и покупки сохранятся. Второй раз монеты за задания не выдаются.',425,281,20,437,30,white);
 else if(mode==='talk'){
  if(speech.previous){
   g.save();g.globalAlpha*=1-speech.age/.13;
   drawLine(g,speech.previous,Infinity);g.restore()
  }else drawLine(g,utterance(),speech.shown)
 }
 if(notice)txt(g,notice,856,452,14,gold,'right',292);
 if(typing())return;
 if(link==='ending'&&page===lines.length-1&&mode==='talk')txt(g,'ТЕСЛА ОТКРЫТ',425,350,18,ice);
 if(link==='step'&&page===lines.length-1&&mode==='talk')txt(g,'Подробности на квест-доске',425,409,14,ice)
}
function drawJournal(){
 const g=ctx;
 g.save();g.setTransform(DPR,0,0,DPR,screenView.x,screenView.y);
 g.fillStyle='#080e20';g.fillRect(-screenView.left-2,-screenView.lift-2,screenView.width+6,606+2*screenView.lift);
 if(state==='teslaBay'){g.restore();return}
 if(mode==='power'){circuit.draw();g.restore();return}
 backdrop(g);g.fillStyle='#071027de';g.fillRect(0,0,W,H);
 if(mode==='board')boardArt(g);else booth(g);
 for(const [i,b] of actions().entries())drawButton(g,b,i);
 g.restore()
}
function input(dt){
 if(state==='journal'||state==='teslaBay')touchFrame();
 if(state==='teslaBay'){if(pressed.has('Escape'))exitFrame();return true}
 if(state!=='journal')return false;
 time+=dt;
 if(mode==='power')return circuit.update(dt);
 const click=mouse.clicked,key=k=>pressed.has(k);
 if(key('Escape')||click&&hit(back)){close();return true}
 // Consume a reveal input before the last character can enable a choice.
 if(mode==='talk'){
  const printing=typing();
  tickLine(dt);
  if(printing){
   if(key('KeyE')||key('Enter')||key('Space')||click&&mouse.y>112&&mouse.y<552)revealLine();
   return true
  }
 }
 const list=actions();
 if(mode==='board'){
  const max=Math.min(5,log().stage-(log().active?0:1));
  if(max>=0){
   if(key('ArrowDown')||key('KeyS'))selected=Math.min(selected+1,max);
   if(key('ArrowUp')||key('KeyW'))selected=Math.max(selected-1,0);
   for(let i=0;i<=max;i++)if(click&&hit(row(i))||key('Digit'+(i+1)))selected=i
  }
 }
 if(click){
  const button=list.find(hit);
  if(button)button.fn();
  else if(mode==='talk'&&mouse.y>112&&mouse.y<445&&!(link==='intro'&&page===lines.length-1))advance();
  return true
 }
 const d=(key('ArrowRight')||key('KeyD')||mode==='bay'&&(key('KeyS')||key('ArrowDown'))?1:0)-(key('ArrowLeft')||key('KeyA')||mode==='bay'&&(key('KeyW')||key('ArrowUp'))?1:0);
 if(d){option=(option+d+list.length)%list.length;sfx('pick')}
 if(key('KeyE')||key('Enter')||key('Space'))list[option]?.fn();
 return true
}
function overlay(){
 if(spritePreviewSave||!['run','bosschoice','win'].includes(state))return;
 const g=ctx;
 g.save();g.setTransform(DPR,0,0,DPR,screenView.x,screenView.y);
 paintDrops(g);
 const pickup=run?.teslaPickup;
 if(state==='run'&&pickup&&time<pickup.until&&!paused&&!room.mech&&!P.dead){
  plate(g,{x:410,y:108,w:140,h:30},'#0a172eee','#94dfd7',5,1);
  txt(g,pickup.text,480,124,14,white,'center')
 }
 g.restore()
}

restore(save,save);
return {get talking(){return state==='journal'&&mode==='talk'},transition,prize:()=>debrief,resetPrize:()=>{debrief=false},input,overlay,drawJournal,armory,restore,boss,drop,gather,scrapPart,titanWon,victory,afterTrial,choose,workshop,prompt,portrait,log,done,refit,ready,drawPlatform}
})();
