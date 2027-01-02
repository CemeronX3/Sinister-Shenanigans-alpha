// Plan state is local to this floor of this run. Only cleared rooms are
// revisitable. Retain their physical objects, not a second enemy simulation.
const route92=(()=>{
 const {dirs,opposite}=floorGraph92;
 const final=n=>n.type==='exit'||n.type==='boss';
 const safe=n=>n.type==='start'||n.type==='exit'||n.bonus==='loot';
 const mapButton={x:248,y:68,w:131,h:40};
 const miniMap={x:37,y:4,w:136,h:65};
 const station={x:480,y:323};
 const interact=()=>pressed.has('KeyE')||pressed.has('Enter');
 const ready=()=>room?.routeNode&&
  (room.routeNode.type==='exit'||room.routeNode.bonus==='loot'&&!room.routeNode.claimed);
 const nearby=()=>Math.hypot(P.x-station.x,P.y-station.y)<104;
 let direction=null;
 function start(level){
  run.level=level;run.roomIdx=0;
  run.route=floorGraph92.create(level,run.zone);
  visit(0,null)
 }
 function tune(){
  if(run.zone===6){sanScore.play('hall');return}
  if(run.zone===2&&run.hard){
   if(!musicOn||musicSrc!=='arch-world.mp3')musicPlay('arch-world.mp3');
   return
  }
  musStart(['',run.hard?'wastelandWrath':'wasteland','architects','depths','debug','lavaLands'][run.zone])
 }
 function position(){
  const side=run.route.entry;
  const [dx,dy]=dirs[side]||[0,0];
  P.x=480+dx*(A.w/2-57);
  P.y=MIDY+dy*(A.h/2-(side==='n'?85:57));
  P.grabbed=false;P.dashing=false;P.dashT=0;P.inv=room.cleared?0:.55;
  P.moving=false;P.paraT=0;
  if(side)faceTravel(-dx,-dy);else P.view='front';
  if(run.pet)Object.assign(run.pet,{x:P.x-15,y:P.y+22});
  if(run.observer)Object.assign(run.observer,{x:P.x-36,y:P.y-40,mode:'follow',target:null,maw:false})
 }
 // Keep the path from each used door to the centre passable, including
 // props added by the lava and temple layouts before the floor is painted.
 function prep(r){
  const plan=run?.route;
  if(!plan||r.kind!=='combat')return;
  const n=r.routeNode=plan.nodes[plan.here];
  if(safe(n)){
   r.cleared=r.exitOpen=true;
   r.props=[];r.mimicSpots=[];
   r.rocks=r.rocks.filter(o=>o.decor)
  }
  function fits(x,y,w,h){
   if(x<516&&x+w>444&&(n.links.n!=null&&y<MIDY+24||n.links.s!=null&&y+h>MIDY-24))return false;
   if(y<MIDY+34&&y+h>MIDY-34&&(n.links.w!=null&&x<504||n.links.e!=null&&x+w>456))return false;
   return true
  }
  r.rocks=r.rocks.filter(o=>fits(o.x,o.y,o.w,o.h));
  r.permanentDecor=(r.permanentDecor||[]).filter(o=>fits(o.x-28,o.y-70,56,78)&&
   r.rocks.some(k=>k.decor&&Math.abs(k.x+k.w/2-o.x)<32&&Math.abs(k.y+k.h-o.y)<25));
  r.props=r.props.filter(o=>fits(o.x-o.r,o.y-o.r,2*o.r,2*o.r));
  r.mimicSpots=(r.mimicSpots||[]).filter(o=>fits(o.x-20,o.y-20,40,40))
 }
 function leave(){
  questDesk.gather(0,true);
  for(const c of pickups)if(!c.got)run.coins+=c.val;
  pickups=[];
  const n=room.routeNode;
  if(n.type==='shop')musicStop();
  else{
   const {props,rocks,permanentDecor,layout,teslaParts}=room;
   n.saved={props,rocks,permanentDecor,layout,teslaParts,potions}
  }
  expireField();
  endUlt(true);P.dashing=false;P.dashT=0;direction=null;ui.banner=null;ui.cmLine=null;ui.hintSig=''
 }
 function visit(id,entry){
  const plan=run.route,n=plan.nodes[id];
  plan.here=id;plan.entry=entry;plan.mapOpen=false;
  n.seen=true;run.roomIdx=n.slot??(n.type==='special'?plan.need:0);
  ui.banner=null;
  if(n.type==='boss'){
   run.route=null;run.roomIdx=0;
   musicStop();musStop(.15);
   if(run.zone===4)enterOfficeApproach();
   else if(run.zone===5)enterLavaCastle();
   else enterRoom();
   return
  }
  if(n.type==='shop'){
   enterShop(null,n);room.routeNode=n;n.clear=true;
   position();return
  }
  if(n.saved){
   clearArrays();A=ROOM_A;
   const {potions:kept,...layout}=n.saved;
   potions=kept;delete n.saved;
   room={...layout,kind:'combat',routeNode:n,cleared:true,exitOpen:true,
    endT:null,solids:[],mimicSpots:[],wavesLeft:0,lavaEffects:[]};
   room.floor=makeFloor(room);
   position();tune();return
  }
  if(safe(n)){
   clearArrays();room=newRoom('combat');lavaRoom(room);
   n.clear=true;position();tune();
   if(n.type==='start'){
    if(run.level===6&&run.zone<=4)musicPreload(['','mus/boss.mp3','mus/titan.mp3','mus/levi12.mp3','mus/error_boss.mp3'][run.zone]);
    banner(trainingZones[run.zone-1].toUpperCase()+'   ·   УРОВЕНЬ '+run.level,
     'Зачисти '+plan.need+' комнаты'+(run.level===6?' перед боссом':' и найди шлюз'));
   }
   return
  }
  enterRoom();
  if(n.bonus==='elite')banner('УСИЛЕННЫЕ ВРАГИ','За каждого врага в этой комнате — двойные токены')
 }
 function clear(){
  const n=room.routeNode;
  if(n.clear||!room.cleared||P.dead)return;
  n.clear=true;
  const plan=run.route;
  if(n.type==='fight')plan.done++;
  run.stages=(run.stages||0)+1;
  if(n.type==='fight'&&plan.done===plan.need){
   text(480,MIDY-92,plan.level===6?'ПУТЬ К БОССУ ОТКРЫТ':'ШЛЮЗ ОТКРЫТ',C.acid,20)
  }else if(!n.mini)text(480,MIDY-92,n.bonus?'ЭЛИТА ПОВЕРЖЕНА':'КОМНАТА ЗАЧИЩЕНА',C.acid,18)
 }
 function canVisit(n){
  return room.exitOpen&&(!final(n)||run.route.done>=run.route.need)
 }
 function edge(side){
  const [dx,dy]=dirs[side];
  return {x:480+dx*A.w/2,y:MIDY+dy*A.h/2}
 }
 function step(mx,my){direction=[mx,my]}
 function update(){
  if(state!=='run'||P.dead||room.endT!=null||room.bossCard||room.omegaFilm)return;
  const plan=run.route,n=room.routeNode;
  clear();
  if(!room.exitOpen)return;
  if(ready()&&nearby()&&interact()){
   if(n.type==='exit'){
    leave();sfx('door');start(run.level+1);return
   }
   n.claimed=true;n.opened=time;
   const amount=4+run.level;
   run.coins+=amount;
   potions.push({x:480,y:MIDY+53,t:0});
   burst(480,MIDY-24,28,['#b491ff','#ffe38a','#bcfdff'],162,3,.59);
   text(480,MIDY-80,'+'+amount+' ТОКЕНОВ',C.tech,20);sfx('coin')
  }
  const [mx,my]=direction||[0,0];
  for(const side in n.links){
   const dest=plan.nodes[n.links[side]];
   if(!canVisit(dest))continue;
   const {x,y}=edge(side),[dx,dy]=dirs[side];
   const dist=(x-P.x)*dx+(y-P.y)*dy,offset=Math.abs((y-P.y)*dx-(x-P.x)*dy);
   if(offset>39||dist>P.r+28)continue;
   if(!interact()&&(dist>P.r+3||mx*dx+my*dy<.14))continue;
   leave();sfx('door');visit(dest.id,opposite[side]);return
  }
 }
 function strengthen(e){
  if(room.routeNode?.bonus!=='elite')return;
  e.maxHp=e.hp=Math.ceil(e.maxHp*1.5);
  e.dmg*=1.2;e.elite92=true
 }
 function doors(g){
  const plan=run.route,n=room.routeNode;
  if(run.zone===6&&room.kind==='combat')glassTemple.live(g);
  if(safe(n))routeStation92.draw(g,n,plan,nearby());
  if(n.bonus==='elite')routeArt92.elite(g);
  for(const side in n.links){
   const dest=plan.nodes[n.links[side]],{x,y}=edge(side);
   routeArt92.door(g,x,y,side,dest,canVisit(dest),Math.hypot(x-P.x,y-P.y)<94,plan)
  }
 }
 const names={fight:'Бой',start:'Площадка высадки',shop:'Магазин',special:'Особая комната',exit:'Шлюз',boss:'Босс'};
 function status(){
  const plan=run.route,n=room.routeNode;
  const where=n.type==='fight'?(n.mini?'Мини-босс':'Зачищено'):n.type==='special'?(n.bonus==='loot'?'Тайник':'Элита ×2'):n.type==='start'?'Высадка':names[n.type];
  return 'УР. '+plan.level+' / 6    ·    '+where.toUpperCase()+'   '+plan.done+' / '+plan.need
 }
 function hud(g){
  if(paused||P.dead||room.bossCard||room.omegaFilm)return;
  const plan=run.route,n=room.routeNode;
  const {x,y,w,h}=miniMap;
  routeArt92.map(g,plan,x,y,w,h);
  if(!room.exitOpen)return;
  if(ready()&&nearby()){
   hintBox('[E]  '+(n.type==='exit'?'На уровень '+(run.level+1):'Открыть сундук'),480,MIDY+107,n.type==='exit'?'#bdff91':'#dfbbff')
  }
  for(const side in n.links){
   const dest=plan.nodes[n.links[side]],pt=edge(side);
   if(Math.hypot(P.x-pt.x,P.y-pt.y)>88)continue;
   const opened=canVisit(dest);
   let label=dest.mini?'Мини-босс':names[dest.type];
   if(dest.type==='fight'&&dest.clear)label='Зачищено';
   if(dest.type==='shop'&&dest.shopSale92?.bought>=0)label='Магазин · куплено';
   if(dest.seen&&dest.type==='special')label=dest.bonus==='loot'?(dest.claimed?'Пустой сундук':'Тайник'):'Элита повержена';
   if(!opened)label+='   ·   Зачищено '+plan.done+' / '+plan.need;
   const tx=side==='n'?pt.x+148:clamp(pt.x,144,816),ty=side==='n'?pt.y+55:side==='s'?pt.y-127:pt.y-94;
   hintBox(label,tx,ty,opened?'#d8fcff':'#ffce87')
  }
 }
 function toggle(){
  const plan=run.route;
  if(!plan||room.bossCard||room.omegaFilm||room.endT!=null||confirmLeave)return;
  if(paused&&plan.mapOpen&&plan.quick){paused=false;plan.mapOpen=plan.quick=false}
  else{
   if(!paused){dropSentonCharge();inspectId=null}
   plan.quick=!paused;
   plan.mapOpen=!paused||!plan.mapOpen;paused=true
  }
  clearInput();padClear();sfx('pick')
 }
 function pause(){
  const {action}=bridge(),plan=run.route;
  action(mapButton,plan.mapOpen?'УСИЛЕНИЯ':touch.on?'КАРТА':'КАРТА   [TAB]','#87eaff',true,plan.mapOpen);
  if(plan.mapOpen)routeArt92.pause(ctx,plan);
  return plan.mapOpen
 }
 return {start,prep,position,update,step,strengthen,doors,hud,status,ready,nearby,toggle,pause,mapButton,miniMap}
})();
