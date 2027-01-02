// One reversible restart, independent of the whole-profile "beforeReset" slot.
const teslaRestart=(()=>{
 const button={x:253,y:514,w:454,h:44};
 const cancel={x:222,y:391,w:248,h:49},accept={x:490,y:391,w:248,h:49};
 const accent='#6ff5db';
 let origin='',confirming=false,error='',message='',until=0;
 const progressed=p=>p.tesla||p.questLog.tesla.powered;
 const allowed=()=>!spritePreviewSave&&!run&&(room?.kind==='lobby'||room?.kind==='workshop');
 const hasCopy=()=>!!save.teslaUndo;
 const assigned=()=>actionForKey('KeyP')!=='KeyP';
 const shortcut=()=>state!=='title'&&assigned()?'Shift + P':'P';

 // The existing quest loader makes independent copies of the quest, parts and
 // equipped modules. Never copy coins, unrelated quests, or the rest of a save.
 function snapshot(source){
  const copy={selected:source.char==='tesla'};
  questDesk.restore(source,copy);
  return copy
 }
 function readCopy(raw){
  if(!raw||raw.questLog?.tesla?.version!==2||typeof raw.selected!=='boolean'||
    typeof raw.tesla!=='boolean'||!Array.isArray(raw.teslaGarage?.owned))return null;
  const copy=snapshot(raw);
  if(!progressed(copy)||copy.tesla!==raw.tesla)return null;
  copy.selected=raw.selected&&copy.tesla;
  return copy
 }
 function nextProfile(){
  const current=questDesk.log(),next={...save,questLog:{...save.questLog}};
  if(!hasCopy()){
   if(!progressed(save))return null;
   next.teslaUndo=snapshot(save);
   // Campaign credit and single-payment history survive both directions.
   next.questLog.tesla={version:2,titan:questDesk.titanWon(),paid:current.paid};
   next.tesla=false;
   delete next.teslaGarage;
   if(next.char==='tesla')next.char='warden'
  }else{
   const copy=readCopy(save.teslaUndo);
   if(!copy)return null;
   const q=copy.questLog.tesla;
   q.paid=Math.max(q.paid,current.paid);
   q.titan=q.titan||questDesk.titanWon();
   next.questLog.tesla=q;
   next.tesla=copy.tesla;
   next.teslaGarage=copy.teslaGarage;
   if(copy.tesla&&save.tesla){
    // Parts bought after finishing the replay still belong to the same hero.
    const all=[...copy.teslaGarage.owned,...save.teslaGarage.owned];
    next.teslaGarage.owned=[...new Set(all)]
   }
   if(copy.selected)next.char='tesla';
   delete next.teslaUndo
  }
  return next
 }
 function clear(){clearInput();padClear();ui.volDrag=null}
 function apply(){
  if(!allowed())return;
  clear();
  const restoring=hasCopy(),next=nextProfile();
  if(next)switchProgress(next);
  // switchProgress persists the whole transaction before switching the player.
  if(!next||save!==next){
   error=next?'Не удалось сохранить. Освободи место в браузере.':'Не удалось прочитать копию Теслы.';
   if(state!=='teslaConfirm'){message=error;until=time+5}
   return
  }
  questDesk.resetPrize();
  ui.hint=ui.npcLine=null;
  error='';
  message=restoring?'Прогресс Теслы восстановлен':'Сюжет Теслы сброшен';
  until=time+4;sfx('pick')
 }
 function request(){
  if(!allowed()||(!hasCopy()&&!progressed(save)))return;
  clear();error='';ui.progressError='';
  origin=state;confirming=false;state='teslaConfirm';sfx('pick')
 }
 function hotkey(e){
  if(e.code!=='KeyP'||!hasCopy()||!allowed()||paused||room.kind!=='lobby'||
     (state!=='lobby'&&state!=='title')||e.isComposing||e.target?.isContentEditable||
     /^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName))return false;
  // Respect an existing binding for P in the playable lobby.
  if(e.shiftKey!==(state==='lobby'&&assigned()))return false;
  e.preventDefault();
  // One press is enough for an untouched restart. Ask before replacing new work.
  if(progressed(save))request();else apply();
  return true
 }
 function input(){
  const click=mouse.clicked,key=k=>pressed.has(k);
  if(key('ArrowLeft')||key('KeyA'))confirming=false;
  if(key('ArrowRight')||key('KeyD'))confirming=true;
  const choose=key('Enter')||key('Space')||key('KeyE');
  if(key('Escape')||click&&hit(cancel)||choose&&!confirming){
   clear();state=origin;error='';ui.progressError='';sfx('door')
  }else if(click&&hit(accept)||choose&&confirming)apply()
 }
 function settings(){
  const on=allowed()&&(hasCopy()||progressed(save));
  btn(button,hasCopy()?'ВЕРНУТЬ ПРОГРЕСС ТЕСЛЫ':'СБРОСИТЬ СЮЖЕТ ТЕСЛЫ',accent,on);
  const c=on?accent:C.muted;
  deckKit(ctx).p('M283 523L271 538H280L276 549L291 533H282L287 523Z',c);
  if(ui.progressError)label(ui.progressError,480,581,13,'#ff8380');
  else label(!allowed()?'Сюжет Теслы и загрузка прогресса доступны на базе.':
   !on?'Сброс станет доступен после ремонта станции Теслы.':
   hasCopy()?(touch.on?'Можно вернуть сюжет, персонажа и сборку до сброса.':'На базе можно вернуть прогресс Теслы клавишей '+shortcut()+'.'):
   'Сброс затронет только Теслу. Копия сохранится в профиле.',480,581,13,'#bfc9dc')
 }
 function draw(){
  const {g,r,p,txt,dim,gold,ink,tile,action,grad}=bridge();
  const undo=hasCopy(),c=undo?accent:gold;
  g.save();
  r(0,0,960,600,'#030713df');
  tile({x:193,y:127,w:574,h:346},'#465978','#10192c',2);
  r(195,129,570,78,grad(129,78,'#243553','#18253c'));r(193,127,574,3,c);
  p('M246 145L267 157V181L246 193L225 181V157Z','#101b2a',c,2);
  p('M248 152L234 172H244L240 185L258 164H248L252 152Z',c);
  txt(undo?'Вернуть прогресс Теслы?':'Сбросить сюжет Теслы?',286,170,24,ink,'left',451);
  const rows=undo?[
   'Вернутся задания, станция и сборка на момент сброса.',
   progressed(save)?'Текущий прогресс сюжета Теслы будет заменён.':'Восстановится и доступ к персонажу, если он был открыт.',
   save.tesla&&!save.teslaUndo.tesla?'Новые покупки для меха будут потеряны.':'Монеты и остальные герои сохранятся.'
  ]:[
   'Станцию придётся чинить, а задания проходить заново.',
   'Тесла и детали меха снова будут закрыты.',
   'Монеты и остальные герои сохранятся.'
  ];
  rows.forEach((s,i)=>txt(s,223,239+30*i,16,i===2?dim:ink,'left',514));
  r(222,326,516,1,'#344360');
  const help=undo?'Повторная выдача наград за задания отключена.':
   touch.on?'Вернуть прогресс можно в настройках.':'Чтобы вернуть прогресс, нажми '+shortcut()+' на базе.';
  txt(error||help,223,354,15,error?'#ff8b89':accent,'left',514);
  action(cancel,touch.on?'ОТМЕНА':'ОТМЕНА   [ESC]','#c7d7f0',true,!confirming);
  action(accept,undo?'ВОССТАНОВИТЬ':'СБРОСИТЬ СЮЖЕТ',c,true,confirming);
  g.restore()
 }
 function hint(){
  if(!allowed()||state!=='lobby'&&state!=='title')return '';
  const flash=time<until?message:'';
  const restore=hasCopy()?(touch.on?'Вернуть Теслу в настройках':'['+shortcut()+'] Вернуть прогресс Теслы'):'';
  return flash&&restore&&!error?'Сюжет сброшен   ·   '+restore:flash||restore
 }
 return {settings,readCopy,hotkey,input,draw,hint,request,button}
})();
