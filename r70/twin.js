// Второй дубль. One decision per trigger, with two independently aimed barrels.
// No input log, secondary player, separate energy drain or second damage roll.
const SENTON_TWIN_SECONDS=5;
const sentMirror=(()=>{
 const DURATION=SENTON_TWIN_SECONDS,POWER=.75,RETURN=.34;
 const {sin,cos,atan2,hypot,max,min,abs}=Math;
 const level=()=>P.ult?4:(state==='lobby'&&lvPreview)||save.sentonLv||1;
 const height=()=>WS*(P.ult?44:27.5);
 const live=()=>P?.kind==='senton'&&P.twinT>0&&!P.dead&&run&&state==='run'&&P.twinRoom===room;
 function clear(){
  focus=null;P.twinT=0;P.twinRoom=P.twinEnd=null;P.sentRaise=P.sentKick=0;
 }
 let focus=null;
 function decoy(){
  if(!live())return null;
  if(focus&&focus.t===time&&focus.x===P.x&&focus.y===P.y&&focus.ult===P.ult)return focus.point;
  const point=place();
  focus={t:time,x:P.x,y:P.y,ult:P.ult,point};
  return point
 }
 function place(){
  const h=height(),d=h*.72,margin=h*(P.ult?.51:.34);
  let side=P.twinSide||1,at=P.x+side*d;
  // Keep the side stable across changes of facing, even when aiming behind.
  if(at<A.x+margin||at>A.x+A.w-margin){side=-side;at=P.x+side*d}
  const blocked=(x,y)=>room.rocks.some(k=>x>k.x-8&&x<k.x+k.w+8&&y>k.y-8&&y<k.y+k.h+8)||
   room.solids?.some(k=>x>k.x-8&&x<k.x+k.w+8&&y>k.y-8&&y<k.y+k.h+8);
  if(blocked(at,P.y)){
   const alt=P.x-side*d;
   if(alt>=A.x+margin&&alt<=A.x+A.w-margin&&!blocked(alt,P.y)){side=-side;at=alt}
   else for(let v of [1,-1]){
    const y=P.y+v*d;
    if(y>A.y+13&&y<A.y+A.h-13&&!blocked(P.x,y))return {x:P.x,y}
   }
  }
  P.twinSide=side;
  return {x:at,y:P.y}
 }
 function pose(at=P){
  let tx=mouse.x+(room?.cam?camX:0),ty=mouse.y+(room?.cam?camY:0);
  return {x:at.x,y:at.y+14,h:height(),level:level(),t:time,walk:P.walk,
   dir:P.view==='back'?3:P.view==='side'?(P.face<0?1:2):0,
   tx,ty,aim:atan2(ty-at.y+20,tx-at.x),weapon:P.tw,move:P.sentStride??Number(P.moving),
   detached:!!(live()||P.twinEnd),dash:P.dashing?min(1,P.dashT*18):0,
   charge:P.chg||0,raise:P.sentRaise||0,fire:(P.sentKick||0)**2}
 }
 function cast(charged){
  if(!run||state!=='run'||P.dead||P.grabbed||P.paraT>0||P.ult||live()||(!charged&&P.twinCd>0))return false;
  focus=null;P.twinT=DURATION;P.twinCd=SENTON_SKILL_COOLDOWN;P.twinRoom=room;P.twinEnd=null;
  P.twinSide=P.x<=A.x+A.w*.5?1:-1;
  const other=decoy();
  burst(other.x,other.y-18,14,['#e3faff','#7bceff','#86ffff'],84,3,.31);sfx('zap');
  text(P.x,P.y-67,'ВТОРОЙ ДУБЛЬ','#90f6ff',13);
  return true
 }
 function dashTouch(){
  const q=decoy();
  if(!q)return;
  const touched=P.dashHit.twin??=new Set();
  for(const e of enemies){
   if(!e.alive||e.hidden||e.goldAlly||touched.has(e))continue;
   if(hypot(e.x-q.x,e.y-q.y+14)>=e.r+P.r+12)continue;
   touched.add(e);
   burst(e.x,e.y,5,['#68fff2','#fff'],160,3,.2);
   damageEnemy(e,10*POWER,{tensionHit:P.dashHit})
  }
 }
 function update(dt,wasDashing){
  focus=null;
  if(P.twinEnd&&(P.twinEnd.left-=dt)<=0)P.twinEnd=null;
  if(P.twinT>0){
   if(!live())clear();
   else if(P.twinT<=dt+1e-7){
    P.twinEnd={p:pose(decoy()),left:RETURN};P.twinT=0;P.twinRoom=null;
   }else P.twinT-=dt
  }
  P.twinCd=P.twinCd>dt+1e-7?P.twinCd-dt:0;
  P.sentKick=max(0,(P.sentKick||0)-dt/.21);
  const held=!P.dead&&!P.shield&&!P.grabbed&&P.paraT<=0&&(mouse.down||P.sentKick>0);
  P.sentRaise=held?1:max(0,(P.sentRaise||0)-dt*5);
  if(run&&save.sentonLv>=3&&!P.ult&&pressed.has(SENTON_SKILL_KEY)&&!cast(false))sfx('deny');
  if(wasDashing&&P.twinT>0)dashTouch()
 }
 function attack(dt,s){
  const count=P.ult?3:s.maxTw+1;
  if(pressed.has('KeyQ')){
   P.tw=(P.tw+1)%count;dropSentonCharge();P.sentKick=0;sfx('pick');
   text(P.x,P.y-85,(P.ult?['ПУШКА','ТРОЙНОЙ НЕО','ВОЛНА']:['ПУШКА','ВЕЕР','РЕПУЛЬСОР'])[P.tw],C.tech,14)
  }
  P.tw=min(P.tw,count-1);
  if(P.tw===2){tickSentonCharge(dt,s,P.ult);return}
  dropSentonCharge();
  if(mouse.down&&!P.shield&&!P.dead&&P.sentonLock<=0){
   // Keep the original sustained-fire cadence.
   P.atkT-=dt;
   if(P.atkT<=0){P.atkT=s.atkCd;P.thrust=.2;sfx('shoot');fire(s,0)}
  }
 }
 function barrel(p){
  const m=senton.barrel(p);
  // If the pointer lies inside the extended arm, shoot towards it from the chest.
  if((p.tx-m.x)*cos(m.angle)+(p.ty-m.y)*sin(m.angle)<0)
   return {x:p.x,y:p.y-34,a:p.aim};
  return {x:m.x,y:m.y,a:m.angle}
 }
 function sight(){return barrel({...pose(),raise:1})}
 function fire(s,k){
  P.sentKick=1;P.sentRaise=1;
  const twin=decoy(),fan=P.tw===1,ult=P.ult;
  if(ult&&k){
   const damage=k*(60+20*k)*s.dmgMul;
   for(const at of twin?[P,twin]:[P]){
    rings.push({x:at.x,y:at.y-14,r:0,max:120+k*140,t:0,dur:.42,dmg:damage*(at===P?1:POWER),
      hit:new Set(),col:at===P?'#3fd6ff':'#67fff0',stun:3*k*k,bolt:true})
   }
   return
  }
  const spread=ult?.30:.28;
  const angles=fan?[-spread,0,spread]:k?[0]:[0,0];
  const rolls=angles.map(()=>s.dmgMul*(k?k*(s.chgMax-s.chgRamp*(1-k)):fan?rand(s.dmg3Min,s.dmg3Max):rand(s.dmgMin,s.dmgMax)));
  const speed=k?480:ult?600:560,life=k?1.2:ult?1:.9,r=k?7+10*k:ult?7:4;
  for(const at of twin?[P,twin]:[P]){
   const copy=at!==P,m=barrel(pose(at)),col=copy?'#69fff0':level()===1?'#6bffa9':'#3fd6ff';
   if(k&&!copy)burst(m.x,m.y,6+k*24,[col,'#fff'],240,5,.5);
   angles.forEach((angle,i)=>{
    const a=m.a+angle,off=angles.length===2?(i?1:-1)*1.15:0;
    let x=m.x-off*sin(a),y=m.y+off*cos(a);
    // The extended gauntlet must not reach through a crate or a point-blank enemy.
    const ox=at.x,oy=at.y-20,dx=x-ox,dy=y-oy,len=hypot(dx,dy);
    for(let n=0;n<len;n+=4){
     const px=ox+dx*n/len,py=oy+dy*n/len;
     if(inRock(px,py)||hitProp(px,py,r)||enemies.some(e=>e.alive&&!e.hidden&&!e.goldAlly&&hypot(px-e.x,py-e.y)<e.r+r)){
      const f=max(0,n-4)/len;x=ox+dx*f;y=oy+dy*f;break
     }
    }
    if(y<A.y&&!room.cel)y=A.y;
    pbul.push({senton:true,copy,x,y,vx:cos(a)*speed,vy:sin(a)*speed,dmg:rolls[i]*(copy?POWER:1),life,r,big:ult||!!k,col})
   })
  }
 }
 function draw(g){
  const p=pose(),at=decoy();
  sentFx.draw(g,p,at?pose(at):null,DURATION-P.twinT,P.twinEnd);
 }
 return {cast,update,clear,attack,fire,draw,decoy,sight,bolt:sentFx.projectile}
})();

// Only intentions (walking, targeting, choosing an attack) use the decoy.
// Hit tests still use the physical player. Stage hazards and bosses do not retarget.
const sentTarget=(()=>{
 const fixed=new Set(['drillworm','leviShard','mikeEyeL','mikeEyeF','mikeSaw',
    'sanMine','sanEye','sanObelisk','sanBook','lavaVent','yarimHealer','yarimArcher']);
 return function(e){
   if(P?.kind!=='senton'||e.goldAlly||e.archIndex===4||fixed.has(e.type)||BIG(e))return P;
   return sentMirror.decoy()||P;
 };
})();
