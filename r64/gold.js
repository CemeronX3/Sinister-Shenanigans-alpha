// Hexogold. The same geometry drives the v15 model, attack contacts and the aiming guide.
// Trial forms live only in this page. No trial field enters a save or an export.
let goldTrialLevel=0;
function goldLevel(){
  const owned=clamp(save.hexogoldLv||1,1,3);
  if(save.hexogold&&goldTrialLevel>owned)return goldTrialLevel;
  return Number.isInteger(save.hexogoldActiveLv)?clamp(save.hexogoldActiveLv,1,owned):owned;
}
function equipGoldLevel(lv){
  if(!save.hexogold||!Number.isInteger(lv)||lv<1||lv>3)return;
  goldTrialLevel=lv>save.hexogoldLv?lv:0;
  if(!goldTrialLevel)save.hexogoldActiveLv=lv;
  lvPreview=null;
  if(P?.kind!=='hexogold')return;
  endUlt(true);
  P.gold=P.goldImpact=null;P.goldOpen=0;
  P.tw=P.atkT=P.chg=P.aoeCd=0;
  P.hp=P.maxHp=goldStats(lv).hp;
}
function goldUpgradeTab(){
  lvPreview=null;
  ui.deny=0;
  return save.hexogoldLv===3?goldLevel():goldTrialLevel||save.hexogoldLv+1;
}
function selectGoldForm(lv){
  lvPreview=null;
  ui.deny=0;
  if(lv===goldLevel())return;
  equipGoldLevel(lv);
  if(!goldTrialLevel)persist();
  sfx('pick');
}
function goldUpgradeActions(lv,owned,active){
  const {txt,action,acid,gold,red}=bridge();
  const test=lv>owned,chosen=lv===active;
  const label=test?'Бесплатный тест до перезагрузки страницы':
    chosen?'Текущий уровень':'Куплено  ·  Выбран ур. '+active;
  txt(label,45,476,14,test?gold:acid,'left',462);
  action(LAB.buy,chosen?(test?'ВЫБРАНО ДЛЯ ТЕСТА':'ВЫБРАНО'):'ВЫСТАВИТЬ УРОВЕНЬ   [E]',acid,!chosen,true);
  if(test&&lv>owned+1)txt('Для покупки нужен ур. '+(owned+1),742,532,14,gold,'center',334);
  if(lv===owned+1){
    const denied=ui.deny>0;
    action(LAB.goldBuy,denied?'НЕ ХВАТАЕТ МОНЕТ':'КУПИТЬ УР. '+lv+'  ·  '+HEX_COST[lv]+(lv===2?' МОНЕТЫ':' МОНЕТ'),denied?red:gold);
  }
}
function goldStats(lv){
  return {hp:80+20*lv,def:[0,.1,.2][lv-1],speed:245,atkCd:.34,reach:63,aoe:lv>=3};
}
function goldPreview(g,x,y,h,lv,dir=0,mech=false,weapon=0){
  return GoldArt.draw(g,x,y,h,dir,time,0,0,lv,weapon,mech,null,0,h*3,2);
}
const goldKit=(()=>{
 const H=60, names=['Клинок','Золотой меч','Огнемёт'];
 const stateOf=()=>P.gold??={phase:0,held:false,fuel:100,delay:0,exhausted:false,sign:1,attack:null,slam:null,mechAge:2};
 const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const isRush=a=>a&&(a.kind==='dash'||a.kind==='rush');
 function cancel(g){g.attack=null;P.chg=0}
 function clear(){
   const g=P?.gold;if(!g)return;
   cancel(g);g.slam=null;g.held=mouse.down;
 }
 function form(start){
   const g=stateOf();cancel(g);g.mechAge=start?0:2;g.held=mouse.down;
   P.tw=0;P.atkT=0;
   if(start)banner('ЗОЛОТОЙ МЕХ','[Q] — сменить оружие · Клинок делает рывок сразу');
 }
 function moveFactor(){
   const g=P.gold;
   if(!g)return 1;
   if(g.slam?.age<.42||isRush(g.attack)&&g.attack.age<.215)return 0;
   if(g.attack?.kind==='fire')return P.ult?.68:.45;
   return g.attack?.kind==='wind'?.68:1;
 }
 function cast(){
   const g=stateOf();
   if(P.aoeCd>1e-8||P.dead||P.grabbed||P.paraT>0||P.dashing||P.shield||g.slam||!run||room.kind==='shop')return false;
   cancel(g);P.aoeCd=60;
   const side=Math.cos(P.aim)<0?-1:1;
   g.slam={age:0,side,x:P.x+side*26,y:P.y+9,r:0,reach:260,count:0,seen:new Set()};
   return true;
 }
 function wave(g,dt){
   const w=g.slam;
   if(!w)return;
   const previous=w.age;
   w.age+=dt;
   if(previous<.3){
     w.x=P.x+w.side*26;w.y=P.y+9;
     if(w.age<.3)return;
     shake=Math.max(shake,9);sfx('aoe');burst(w.x,w.y,24,['#ffaf2b','#ffe779','#fffbe9'],220,5,.46);
   }
   w.r=w.reach*clamp((w.age-.3)/.54,0,1);
   if(previous<.84&&w.count<3){
     const dist=e=>Math.hypot(w.x-e.x,w.y-e.y)-(e.r||0);
     const targets=enemies.filter(e=>e.alive&&!e.hidden&&!w.seen.has(e)&&dist(e)<=w.r).sort((a,b)=>dist(a)-dist(b));
     for(const e of targets){
       w.seen.add(e);
       if(goldCharm(e)&&++w.count===3)break;
     }
   }
   if(w.age>=1)g.slam=null;
 }
 function orient(g){
   if(g.slam?.age<.42)return g.slam.side>0?1:3;
   const a=g.attack;
   if(a)return GoldArt.attackView(Math.cos(a.angle),Math.sin(a.angle));
   return P.view==='side'?(P.face<0?3:1):P.view==='back'?2:0;
 }
 function model(ctx,g){
   const lv=(state==='lobby'&&lvPreview)||goldLevel();
   return GoldArt.draw(ctx,P.x,P.y+14,H,orient(g),time,P.moving?1:0,g.phase,lv,P.tw,P.ult,g.attack,P.aim,g.range,g.mechAge,g.slam);
 }
 function ignite(e){
   if(e.alive){e.dotT=Math.max(e.dotT||0,3);e.dotAcc=e.dotAcc||0}
 }
 // A single shared hit set covers every swept segment, including breakable scenery.
 function trace(x,y,a,len,r,targets,seen,dmg,fire=false){
   const vx=len*Math.cos(a),vy=len*Math.sin(a);
   const t=Math.min(1,tennBarrierFraction(x,y,vx,vy,1));
   if(t<=0)return;
   for(const e of targets){
     if(seen.has(e)||e.dead||e.alive===false||e.hidden)continue;
     const hit=enemySegmentContact(e,x,y,vx*t,vy*t,r);
     if(hit.first===Infinity)continue;
     seen.add(e);
     if(e.alive===undefined)damageProp(e,dmg);
     else{damageEnemy(e,dmg,{part:hit.part,tensionHit:seen});if(fire)ignite(e)}
     burst(x+vx*t*hit.first,y+vy*t*hit.first,4,[fire?'#ff8933':'#ffee80','#fff'],95,3,.17);
   }
 }
 function activeTargets(){return enemies.concat(room.props||[])}
 function fire(g,a,s,dt){
   a.angle=P.aim;
   if(!P.ult){
     g.fuel=Math.max(0,g.fuel-14*dt);g.delay=g.fuel>0?.6:2;
     if(!g.fuel){g.exhausted=true;cancel(g);sfx('deny');return}
   }
   a.jet-=dt;a.balls-=dt;
   if(a.jet>0&&a.balls>0)return;
   const edge=model(null,g),angle=Math.atan2(edge.uy,edge.ux),range=H*(P.ult?3.26:2.05)*s.reach/63;
   const x=P.x,y=P.y-18;
   if(a.jet<=0){
     a.jet+=(P.ult?.096:.14)*s.atkCd/.34;
     const seen=new Set(),targets=activeTargets(),dmg=(P.ult?10:4)*s.dmgMul;
     trace(x,y,Math.atan2(edge.ty-y,edge.tx-x),Math.hypot(edge.tx-x,edge.ty-y),11,targets,seen,dmg,true);
     if(tennClearShot(x,y,edge.tx,edge.ty))
       for(let n=-4;n<=4;n++)trace(edge.tx,edge.ty,angle+n*.082,range*(1-.004*n*n),7,targets,seen,dmg,true);
   }
   if(a.balls<=0){
     a.balls+=P.ult?.29:.38;
     if(!tennClearShot(x,y,edge.tx,edge.ty))return;
     const offsets=P.ult?[0,-.21,.21]:[[0,-.155,.155][a.n++%3]];
     for(const off of offsets){
       const v=P.ult?455:375;
       pbul.push({x:edge.tx,y:edge.ty,vx:v*Math.cos(angle+off),vy:v*Math.sin(angle+off),life:1.2,
         dmg:(P.ult?26:12)*s.dmgMul,r:P.ult?7:5,col:'#ff8d24',goldFire:true,big:true});
     }
     sfx('shoot');
   }
 }
 function swing(a,s,prev){
   const start=P.ult?.12:.092,span=P.ult?.26:.179,arc=P.ult?1.775:1.15;
   if(a.age<start||prev>start+span)return;
   const l=ease((prev-start)/span),h=ease((a.age-start)/span),targets=activeTargets(),steps=Math.max(1,Math.ceil((h-l)*arc*2/.115));
   for(let i=0;i<=steps;i++){
     const angle=a.angle+a.sign*arc*(2*(l+(h-l)*i/steps)-1);
     trace(P.x,P.y-18,angle,s.reach*(P.ult?2.08:1.1),P.ult?13:8,targets,a.hit,(P.ult?88:43)*s.dmgMul);
   }
 }
 function stab(a,s,prev){
   const dx=Math.cos(a.angle),dy=Math.sin(a.angle),x=P.x,y=P.y;
   const rush=a.kind==='rush',dashing=isRush(a),start=rush?0:.037;
   if(a.age<start||prev>(dashing?start+.177:.138))return;
   if(dashing){
     const travel=t=>1-Math.pow(1-clamp((t-start)/.177,0,1),2);
     const distance=(travel(a.age)-travel(prev))*(rush?175:127);
     const steps=Math.ceil(distance/5);
     for(let i=0;i<steps;i++){P.x+=distance*dx/steps;P.y+=distance*dy/steps;collideRocks(P,true)}
     P.inv=Math.max(P.inv,.075);
     if(distance>0)burst(P.x,P.y-14,2,['#cdff5c','#fff5a0'],60,3,.17);
   }
   const reach=s.reach*(rush?1.25:1),targets=activeTargets();
   // The flight arena and Error's towers have targets beyond the walkable ground.
   if(dashing&&!a.echo&&(room.cel||targets.some(t=>t.phase4Etude?.towerCount?.()>0))){
     a.echo=true;
     pbul.push({x,y:y-18,vx:dx*600,vy:dy*600,life:1.85,r:6,col:'#c9ff52',dmg:33*s.dmgMul});
   }
   trace(x,y-18,a.angle,reach+Math.max(0,(P.x-x)*dx+(P.y-y)*dy),rush?15:9,targets,a.hit,
         (rush?58:dashing?55:24+2*goldLevel())*s.dmgMul);
 }
 function update(dt,s,mx,my){
   const g=stateOf();
   goldGuard.tick(dt);g.mechAge+=dt;
   if(P.ult&&(P.ultT-=dt)<=0){endUlt();s=stats()}
   const down=mouse.down,click=mouse.clicked||down&&!g.held;g.held=down;
   g.range=Math.hypot(mx-P.x,my-(P.y-18));
   if(P.aoeCd<1e-8)P.aoeCd=0;
   if(P.moving)g.phase=(g.phase+dt*1.94*moveFactor()*s.spd/245)%1;
   wave(g,dt);
   g.delay-=dt;
   if(g.delay<=0&&g.attack?.kind!=='fire')g.fuel=Math.min(100,g.fuel+30*dt);
   if(g.fuel>=14)g.exhausted=false;
   const limit=P.ult?3:goldLevel();
   if(P.tw>=limit){P.tw=0;cancel(g)}
   if(P.dead||P.grabbed||P.paraT>0||P.shield||P.dashing||g.slam?.age<.42){cancel(g);return}
   if(pressed.has('KeyQ')&&limit>1&&!isRush(g.attack)){
     cancel(g);P.tw=(P.tw+1)%limit;sfx('pick');text(P.x,P.y-73,names[P.tw],'#ffdf77',14);
   }
   if(!g.attack&&P.atkT<=0){
     let kind;
     if(P.tw===0&&click)kind=P.ult?'rush':'wind';
     if(P.tw===1&&(down||click))kind='sweep';
     if(P.tw===2&&down&&(P.ult||!g.exhausted&&g.fuel>0))kind='fire';
     if(kind){
       g.sign=P.ult?1:-g.sign;
       g.attack={kind,angle:P.aim,age:0,hit:new Set(),sign:g.sign,charged:0,jet:.09,balls:.115,n:0};
       if(kind==='rush'||kind==='sweep')sfx('aoe');
     }
   }
   const a=g.attack;if(!a)return;
   if(a.kind==='wind'){
     a.angle=P.aim;
     if(down){a.age+=dt;a.charged=P.chg=Math.min(1,(a.age+1e-9)/.5);if(P.chg<1)return}
     a.kind=P.chg>=1?'dash':'jab';a.age=0;P.chg=0;sfx(a.kind==='dash'?'aoe':'shoot');
   }
   const prev=a.age;
   a.age+=dt*(a.kind==='sweep'?.34/s.atkCd:1);
   if(a.kind==='fire'){
     if(down)fire(g,a,s,dt);else cancel(g);
     return;
   }
   if(a.kind==='sweep')swing(a,s,prev);else stab(a,s,prev);
   const duration=a.kind==='sweep'?(P.ult?.84:.433):a.kind==='dash'?.388:a.kind==='rush'?.292:.28;
   if(a.age>=duration){cancel(g);P.atkT=Math.max(P.atkT,a.kind==='rush'?.12:s.atkCd-.28)}
 }
 function draw(){
   const g=stateOf(),a=g.attack;
   ctx.save();
   if(a?.kind==='sweep'){
     const f=clamp((a.age-(P.ult?.12:.092))/(P.ult?.26:.179),0,1);
     if(f>0&&f<1){
       const half=P.ult?1.775:1.15;
       ctx.translate(P.x,P.y-18);ctx.rotate(a.angle);ctx.scale(1,a.sign);
       const end=half*(2*ease(f)-1);
       for(let i=0;i<3;i++){
         ctx.beginPath();ctx.arc(0,0,(P.ult?122:61)-i*5,Math.max(-half,end-1.32+i*.22),end);
         ctx.strokeStyle=['#fff5ad','#ffc336bb','#ff973758'][i];ctx.lineWidth=i?4:2;ctx.stroke();
       }
     }
   }
   if(isRush(a)&&a.age<.23){
     ctx.translate(P.x,P.y-18);ctx.rotate(a.angle);
     const n=Math.sin(a.age/.23*Math.PI);
     for(let i=-2;i<=2;i++){ctx.fillStyle=i%2?'#ffe269a6':'#cdff4bac';ctx.fillRect(-n*(73-i*i*8),i*6,n*(70-i*i*8),1.8)}
   }
   ctx.restore();
   const edge=model(ctx,g);
   if(a?.kind==='fire'){
     const len=H*(P.ult?3.26:2.05)*(run?.mods.reach||1);
     const visible=tennClearShot(P.x,P.y-18,edge.tx,edge.ty)?Math.min(1,tennBarrierFraction(edge.tx,edge.ty,edge.ux*len,edge.uy*len)):0;
     if(visible>0)GoldArt.blaze(ctx,edge,len*visible/(P.ult?3.26:2.05),a.age,time,P.ult);
   }
   if(g.slam?.age<.42)drawGoldBag(ctx,P.x,P.y+14,H,orient(g),P.ult,g.slam);
   if(!P.ult&&!P.shield&&(P.tw===2||a?.kind==='wind')){
     const fuel=P.tw===2,v=fuel?g.fuel/100:P.chg,y=P.y-57;
     ctx.save();ctx.fillStyle='#0a101f';ctx.fillRect(P.x-20,y-1,40,6);
     ctx.fillStyle=fuel?g.exhausted?'#f4444c':'#ff9830':'#baff4f';ctx.fillRect(P.x-19,y,38*v,4);ctx.restore();
   }
 }
 function sight(q){
   const reach=stats().reach;
   q.rocks=true;
   if(!P.tw){
     q.color='#bafb56';q.charge=P.chg;q.min=1;q.reach=reach;
     q.range=room.cel?Infinity:P.ult?175+reach*1.25:127+reach;
   }else if(P.tw===1){q.range=reach*(P.ult?2.08:1.1);q.cone=P.ult?1.775:1.15}
   else{
     q.range=H*(P.ult?3.26:2.05)*(run?.mods.reach||1);q.cone=.33;q.color='#ff9942';
     if(P.gold?.attack?.kind==='fire'){
       const edge=model(null,P.gold);q.x=edge.tx;q.y=edge.ty;q.a=Math.atan2(edge.uy,edge.ux)
     }else q.range+=P.ult?85:49;
   }
 }
 return {names,cast,clear,update,draw,sight,ignite,form,moveFactor};
})();
