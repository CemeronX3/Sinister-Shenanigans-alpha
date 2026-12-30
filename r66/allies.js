/* Hexogold — hired enemies keep their own stats and sprites. While contracted,
   they are absent from all hostile targeting, AI, collision and loot loops. */
const goldAlliance=(()=>{
  const duration=10,cap=3;
  const gold='#ffca47',pale='#fff4b0',lime='#baff52',ink='#131629';
  const excluded=new Set(['drillworm','lavaVent','sanMine','leviShard','sanEye',
    'sanObelisk','sanBook','mikeEyeL','mikeEyeF','mikeSaw','yarimHealer','yarimArcher']);
  const melee=new Set(['skeleton','giant','mimic','archMimic','saw','worm','eidalon',
    'scallop','shark','crystalcrab','c1a8','imgenemy','archFused','lavaKnight',
    'lavaGoliath','lavaRider','lavaMimic','sanWorm','sanSkull','sanPrime','archHM2','archHM7']);
  const mimic=new Set(['mimic','archMimic','scallop']);
  const colors=[gold,pale,lime];
  function neutralize(e){
    // Cancel wind-ups. Resuming a frozen attack ten seconds later would
    // let it hit the player without a new warning.
    e.atk=e.turretPhase=e.lavaAction=e.fuse=null;
    e.kx=e.ky=e.dotT=e.dotAcc=e.slowT=e.stunT=e.flameOn=e.goldStep=0;
    e.cd=.72;e.st=.48;
    if(e.type==='worm'||e.type==='eidalon'){e.state='surface';e.st=2.5;}
    else if(mimic.has(e.type)){e.state='land';e.open=1;}
    else e.state='move';
    if(e.wrath)Object.assign(e.wrath,{phase:e.type==='mimic'?'mimicRest':'idle',
      age:0,cd:.72,duration:.68,staff:null});
    if(e.model)Object.assign(e.model,{state:'idle',timer:.72,lift:0,age:0});
    const s=e.sanctuary;
    if(s){
      s.phase=({sanWorm:'chase',sanMimic:'stalk',sanSkull:'recover',sanPrime:'recover',sanStar:'float'})[e.type]||'idle';
      s.age=s.windup=s.chime=0;s.left=s.cooldown=.72;s.nav=null;
      for(const list of [s.waves,s.copies,s.tracks])if(list)list.length=0;
    }
  }
  function charm(e){
    if(!e?.alive||e.hp<=0||e.dying||e.hidden||e.state==='dormant'||e.model?.state==='hidden'||
       e.goldAlly||BIG(e)||!EDEF[e.type]||excluded.has(e.type)||e.archIndex===4||
       room.endT!=null||!enemies.includes(e))return false;
    const allies=room.goldAllies??=[];
    if(allies.length>=cap)return false;
    enemies=enemies.filter(target=>target!==e);
    e.goldAlly={left:duration,cd:.19,melee:melee.has(e.type),side:e.seed<.5?-1:1,
      route:[],replan:0,shot:null};
    allies.push(e);
    neutralize(e);
    e.flash=.11;
    burst(e.x,e.y-12,14,colors,132,4,.38);
    return true;
  }
  function release(e,alone){
    e.goldAlly=null;
    const hp=e.hp;
    if(alone)e.hp=Math.min(hp,e.maxHp*.5);
    e.stunT=.35;e.flash=.15;e.moving=false;
    enemies.push(e);
    const loss=Math.round(hp-e.hp);
    text(e.x,e.y-e.r-24,loss>0?'−'+loss+' HP':'СНОВА ВРАГ',C.ember,13);
    burst(e.x,e.y-12,10,[C.ember,pale,gold],110,3,.28);
  }
  function nearest(e){
    let best=null,min=Infinity;
    for(const t of enemies){
      if(!t.alive||t.hidden||t.dying||t.state==='dormant'||t.hp<=0)continue;
      const d=(t.x-e.x)**2+(t.y-e.y)**2;
      if(d<min){best=t;min=d;}
    }
    return best;
  }
  function trackParts(e,dx,dy,dt){
    if(e.wrath){
      e.wrath.face=e.wrath.look=e.ang;
      for(const link of e.wrath.links||[]){link.x+=dx;link.y+=dy;}
    }
    const s=e.sanctuary;
    if(s){
      s.t+=dt;s.a=e.ang;
      for(const h of s.hands||[]){h.x+=dx/.75;h.y+=dy/.75;}
      for(const link of s.joints||[]){link.x+=dx/.75;link.y+=dy/.75;}
    }
    if(e.segs){
      let p=e;
      for(const link of e.segs){
        const a=Math.atan2(link.y-p.y,link.x-p.x);
        link.x=p.x+10*Math.cos(a);link.y=p.y+10*Math.sin(a);p=link;
      }
    }
  }
  function approach(e,t,dt,d,clear){
    const a=e.goldAlly,r=e.r+(t.r||14);
    const reach=a.melee?r+54:r+253;
    if(clear&&d<=reach){
      a.route.length=0;
      return true;
    }
    if(e.type==='tentacle')return clear;
    const map=sanctuary.skullMap(e.r);
    let next=t;
    if(!sanctuary.skullLane(e,t,map,e.r-.25)){
      if(a.replan<=0||a.goal!==t||a.map!==map){
        a.route=sanctuary.planSkull(e,a,map,a,false,t);
        a.goal=t;a.map=map;a.replan=.36;
      }
      while(a.route.length&&Math.hypot(a.route[0].x-e.x,a.route[0].y-e.y)<4)a.route.shift();
      next=a.route[0]||t;
    }
    const dx=next.x-e.x,dy=next.y-e.y;
    const step=Math.min(1,clamp(e.spd||125,110,182)*dt/(Math.hypot(dx,dy)||1));
    e.x+=dx*step;e.y+=dy*step;
    return false;
  }
  function fight(e,dt,list){
    const a=e.goldAlly;
    e.t+=dt;e.flash=Math.max(0,e.flash-dt);
    a.cd-=dt;a.replan-=dt;
    if(a.shot&&(a.shot.age+=dt)>=.21)a.shot=null;
    const t=nearest(e);
    if(!t)return;
    const x=e.x,y=e.y,dx=t.x-x,dy=t.y-y,d=Math.hypot(dx,dy);
    e.face=dx<0?-1:1;e.ang=Math.atan2(dy,dx);
    const ready=approach(e,t,dt,d,tennClearShot(x,y,t.x,t.y));
    for(const other of list){
      if(other===e)continue;
      const vx=e.x-other.x,vy=e.y-other.y,m=Math.hypot(vx,vy)||1;
      const push=Math.max(0,e.r+other.r+7-m)*Math.min(.5,dt*6)/m;
      e.x+=vx*push;e.y+=vy*push;
    }
    collideRocks(e);
    e.moving=Math.hypot(e.x-x,e.y-y)>.05;
    trackParts(e,e.x-x,e.y-y,dt);
    if(!ready||a.cd>0)return;
    a.cd=a.melee?.84:1.07;
    const tx=t.x,ty=t.y-(t.sanctuary?25:10);
    a.shot={x:tx,y:ty,age:0};
    // Allies don't activate the player's perks or generate tension per strike.
    damageEnemy(t,clamp(e.dmg*(a.melee?1.18:1),9,31),{dot:true});
    burst(tx,ty,5,colors,88,3,.23);
  }
  function tick(dt){
    const list=room.goldAllies;
    if(P.dead||room.endT!=null){list.length=0;return;}
    for(const e of list){
      if(!e.alive)continue;
      const a=e.goldAlly;
      a.left-=dt;
      if(a.left>1e-8)fight(e,dt,list);
      if(room.endT!=null){list.length=0;return;}
    }
    // Decide once for the whole group. Returning one fighter must not hide
    // the fact that all three were the last enemies in the room.
    const alone=!enemies.some(e=>e.alive&&e.state!=='dormant');
    for(let i=list.length-1;i>=0;i--){
      const e=list[i];
      if(e.alive&&!alone&&e.goldAlly.left>1e-8)continue;
      list.splice(i,1);
      if(e.alive)release(e,alone);
    }
  }
  function drawAlly(e){
    const g=ctx,a=e.goldAlly;
    if(!a)return;
    const r=e.r+6;
    g.save();
    g.beginPath();g.ellipse(e.x,e.y+9,r,r*.37,0,0,Math.PI*2);
    g.fillStyle='#baff5226';g.fill();
    g.lineWidth=2;g.strokeStyle=lime;g.stroke();
    if(!e.archUnit){g.save();drawEnemy(e,g);g.restore();}
    if(a.shot){
      const s=a.shot,p=s.age/.21;
      g.save();g.globalAlpha=1-p*p;
      g.translate(e.x,e.y-10);
      const dx=s.x-e.x,dy=s.y-e.y+10,d=Math.hypot(dx,dy);
      g.rotate(Math.atan2(dy,dx));g.lineCap='round';
      g.beginPath();
      if(a.melee)g.arc(0,0,d,-.85+p*.57,.3+p*.55);
      else{g.moveTo(r*.55+p*d*.5,0);g.lineTo(d,0);}
      g.strokeStyle=gold;g.lineWidth=(1-p)*(a.melee?9:6)+1;g.stroke();
      g.strokeStyle=pale;g.lineWidth=2;g.stroke();
      g.restore();
    }
    // Contract coin + countdown. Red warns of imminent expiry.
    const h=e.type==='archFused'?105:e.sanctuary?84:Math.max(45,e.r*2+12);
    g.translate(e.x,Math.max(A.y+14,e.y-h+1.5*Math.sin(e.t*4)));
    hexPath(g,0,0,10,11);g.fillStyle=ink;g.fill();
    g.lineWidth=1.5;g.strokeStyle=gold;g.stroke();
    g.font='bold 13px '+FD;g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=gold;g.fillText('$',0,.7);
    g.beginPath();g.arc(0,0,13,-Math.PI/2,Math.PI*(2*a.left/duration-.5));
    g.lineWidth=3.7;g.strokeStyle=ink;g.stroke();
    g.lineWidth=2;g.strokeStyle=a.left<1.5?C.red:lime;g.stroke();
    g.restore();
  }
  function draw(ents){
    for(const e of room.goldAllies)ents.push({y:e.y+e.r,d:()=>drawAlly(e)});
  }
  return {charm,tick,draw};
})();
function goldCharm(e){return goldAlliance.charm(e);}
