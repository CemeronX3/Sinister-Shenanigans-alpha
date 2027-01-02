// R88 · Combat in the deep. State belongs to the creature, including the
// whirlpool: killing or recruiting its owner cancels the pending strike.
const tide88=(()=>{
 const {sin,cos,hypot,atan2,PI,min,max,abs}=Math;
 const water=['#51d4ee','#c5ffff','#3884c4'],gold=['#fff6ba','#ffbc52','#77d8e6'],ink=['#8a75ed','#ee7899','#9df6fc'];
 const angleStep=(a,b,step)=>a+clamp(atan2(sin(b-a),cos(b-a)),-step,step);
 const within=(x,y,r)=>hypot(P.x-x,P.y-y)<r+P.r;
 function place(e,rate,ang,dt){e.x+=cos(ang)*rate*dt;e.y+=sin(ang)*rate*dt}
 function begin(e,atk,warn,ang){
   e.atk=atk;e.at=0;e.warn=warn;e.ang=ang;e.hit=false
 }
 function end(e,cd){e.atk=null;e.cd=cd;e.at=0}
 function splash(x,y,colors,n,power=150){burst(x,y,n,colors,power,3.6,.38)}
 // Stop a body, including its radius, at the edge of the arena, a bulkhead
 // or a solid prop. The warning and the actual movement share this query.
 function corridor(e,dx,dy,maxLen,r){
   const wx=dx>0?A.x+A.w-r:A.x+r,wy=dy>0?A.y+A.h-r:A.y+r;
   let len=min(maxLen,abs(dx)>1e-6?(wx-e.x)/dx:Infinity,abs(dy)>1e-6?(wy-e.y)/dy:Infinity);
   if(len<=0)return 0;
   for(const tile of [room.rocks,room.solids||[]])for(const k of tile){
     const x=clamp(e.x,k.x,k.x+k.w),y=clamp(e.y,k.y,k.y+k.h);
     if((e.x-x)*dx+(e.y-y)*dy>=0)continue;
     // Intersect the sides of the padded box and its four rounded corners.
     for(const [a,b,v,w,start,stop,lo,hi] of [[e.x,e.y,dx,dy,k.x,k.x+k.w,k.y,k.y+k.h],[e.y,e.x,dy,dx,k.y,k.y+k.h,k.x,k.x+k.w]]){
       if(abs(v)<1e-6)continue;
       const time=((v>0?start-r:stop+r)-a)/v;
       if(time>=-.001&&time<len&&b+time*w>=lo&&b+time*w<=hi)len=max(0,time)
     }
     for(const x of [k.x,k.x+k.w])for(const y of [k.y,k.y+k.h])circle(x,y,r)
   }
   for(const p of room.props||[])if(!p.dead)circle(p.x,p.y,p.r+r);
   function circle(x,y,rad){
     const ax=x-e.x,ay=y-e.y,b=ax*dx+ay*dy;if(b<=0)return;
     const dist=rad*rad-(ax*dy-ay*dx)**2;
     if(dist>0)len=min(len,max(0,b-Math.sqrt(dist)))
   }
   return len
 }
 function shark(e,dt,speed,d,a,prey){
   const side=e.seed>.5?1:-1;
   if(!e.atk){
     const angle=a+side*(d<126?1.28:.34)*cos(e.t*1.31);
     e.swim88=angleStep(e.swim88??a,angle,dt*3.2);
     place(e,speed*.53,e.swim88,dt);
     if(within(e.x,e.y,e.r))meleeHit(e,e.dmg*.5);
     e.cd-=dt;
     if(e.cd>0||d> (e.nextVortex?560:440))return;
     if(e.nextVortex){
       begin(e,'vortex',1.12,a);e.poolX=prey.x;e.poolY=prey.y;
       e.poolR=58;sfx('spawn');
     }else{
       begin(e,'warn',.7,a);e.cdx=cos(a);e.cdy=sin(a);sfx('beamWarn')
     }
     return
   }
   e.at+=dt;
   if(e.atk==='warn'){
     e.swim88=angleStep(e.swim88??a,e.ang,dt*7.6);
     if(e.at>=e.warn){e.atk='charge';e.swim88=e.ang;shake=max(shake,4);sfx('swing')}
   }else if(e.atk==='charge'){
     const step=640*dt,m=corridor(e,e.cdx,e.cdy,step,e.r);
     const x=e.x,y=e.y;e.x+=e.cdx*m;e.y+=e.cdy*m;
     if(!e.hit&&shotDistance(x,y,e.x,e.y,P.x,P.y)<e.r+P.r+8){e.hit=true;meleeHit(e,e.dmg)}
     if(m<step-.0001||e.at-e.warn>2.25){
       splash(e.x,e.y,water,20,215);shake=max(shake,8);sfx('aoe');
       e.atk='recover';e.at=0;e.nextVortex=true
     }
   }else if(e.atk==='recover'){
     if(e.at>.39)end(e,rand(1.92,2.55));
   }else if(e.atk==='vortex'){
     e.swim88=angleStep(e.swim88??a,e.ang,dt*6);
     if(!e.hit&&e.at>=e.warn){
       e.hit=true;
       splash(e.poolX,e.poolY,water,26,205);shake=max(shake,6);sfx('aoe');
       if(within(e.poolX,e.poolY,e.poolR))meleeHit(e,e.dmg*.85)
     }
     if(e.at>=e.warn+.41){e.nextVortex=false;end(e,rand(1.5,2.15))}
   }
 }
 function serpent(e,dt,speed,d,a){
   e.st-=dt;
   if(e.state==='under'){
     place(e,speed*1.03,a,dt);
     if(e.st<=0&&(d<200||e.st< -2.5)){
       collideRocks(e);e.state='emerge';e.st=.65
     }
     return
   }
   if(e.state==='emerge'){
     if(e.st>0)return;
     e.state='surface';e.st=3.2;e.hidden=false;e.ang=a;
     for(const s of e.segs){s.x=e.x;s.y=e.y;s.hitT=0}
     splash(e.x,e.y,ink,18,190);
     if(within(e.x,e.y,e.r+18))meleeHit(e,e.dmg);
     return
   }
   // A finite turning radius lets a sidestep carry the head past the target.
   // The real trail drives both collision and the rendered ribbon of scales.
   const weave=sin((3.2-e.st)*5.6+e.seed*6.28)*min(.54,d*.005);
   e.ang=angleStep(e.ang,a+weave,dt*3.95);
   place(e,speed*(e.st>2.78?1.12:.8),e.ang,dt);collideRocks(e);
   if(within(e.x,e.y,e.r))meleeHit(e,e.dmg);
   if(e.st<=0){e.hidden=true;e.state='under';e.st=rand(1.3,2);splash(e.x,e.y,water,12);return}
   let q=e;
   for(const s of e.segs){
     let dx=s.x-q.x,dy=s.y-q.y,dist=hypot(dx,dy);
     if(dist>10){s.x=q.x+dx/dist*10;s.y=q.y+dy/dist*10}
     q=s;s.hitT=max(0,(s.hitT||0)-dt);
     if(!s.hitT&&within(s.x,s.y,14)){s.hitT=.5;meleeHit(e,Math.round(e.dmg*.6))}
   }
 }
 function tentacle(e,dt,speed,d,a){
   if(!e.atk){
     e.cd-=dt;if(e.cd>0)return;
     begin(e,'whip',.94,a);e.ink88=d>194;
     e.reach=corridor(e,cos(a),sin(a),168,12);
     return
   }
   e.at+=dt;
   e.reach=min(e.reach,corridor(e,cos(e.ang),sin(e.ang),168,12));
   if(!e.hit&&e.at>=e.warn){
     e.hit=true;
     const x=e.x+cos(e.ang)*e.reach,y=e.y+sin(e.ang)*e.reach;
     splash(x,y,ink,14);shake=max(shake,6);sfx('swing');
     if(shotDistance(e.x,e.y,x,y,P.x,P.y)<P.r+17)meleeHit(e,e.dmg);
     if(e.ink88&&e.reach>165)eShoot(x,y,e.ang,268,e.dmg*.54,'#2a1f52',7,1.8)
   }
   if(e.at>=e.warn+.46)end(e,rand(2.2,2.85))
 }
 function crab(e,dt,speed,d,a,prey){
   e.cd-=dt;e.cd2-=dt;
   if(!e.atk){
     if(d<112&&e.cd<=0){begin(e,'pinch',.54,a)}
     else if(e.cd2<=0&&d<420){
       begin(e,'volley',.65,a);
       e.targetX=prey.x;e.targetY=prey.y-6;e.centerFired=false
     }else{
       const side=sin(e.t*1.55+e.seed*6);
       const move=d<155?.54:1;
       place(e,speed*move,a+side*(d<155?.96:.64),dt);
       e.walk88=(e.walk88||0)+dt*move*speed*.17
     }
   }
   e.scuttle88=(e.scuttle88||0)+((e.atk?0:1)-(e.scuttle88||0))*min(1,dt*13);
   if(!e.atk)return;
   e.at+=dt;
   if(e.atk==='pinch'){
     if(!e.hit&&e.at>=e.warn){
       e.hit=true;splash(e.x,e.y,gold,15);shake=max(shake,6);sfx('aoe');
       if(within(e.x,e.y,e.r+28)&&tennClearShot(e.x,e.y,P.x,P.y))meleeHit(e,e.dmg*1.4)
     }
     if(e.at>=e.warn+.38){end(e,rand(1.55,2.05));e.cd2=max(.34,e.cd2)}
   }else{
     const shard=(side)=>{
       const x=e.x+side*16,y=e.y-(side?16:24);
       const dir=atan2(e.targetY-y,e.targetX-x);
       eShoot(x,y,dir+side*.215,side?264:333,e.dmg*.7,'#f4d93e',6);
       splash(x,y,gold,4,63)
     };
     if(!e.hit&&e.at>=e.warn){e.hit=true;shard(-1);shard(1);sfx('arrow')}
     if(!e.centerFired&&e.at>=e.warn+.26){e.centerFired=true;shard(0);sfx('arrow')}
     if(e.at>=e.warn+.52){end(e,max(.26,e.cd));e.cd2=rand(1.8,2.36)}
   }
 }
 function mimic(e,dt,speed,d,a){
   if(e.state==='dormant'){
     if(d<90||e.hp<e.maxHp){
       e.state='wake';e.st=.5;text(e.x,e.y-44,'ВОДОЛАЗНЫЙ МИМИК!',C.ember,16);
       sfx('boss');splash(e.x,e.y-10,water,12)
     }
     return
   }
   e.st-=dt;
   if(e.state==='wake'||e.state==='land'){
     e.open=e.state==='wake'?min(1,e.open+dt*2.4):max(.13,e.open-dt*3);
     if(e.st<=0){e.state='aim';e.st=.55;e.ang=a}
   }else if(e.state==='aim'){
     if(e.st>.32)e.ang=a;
     e.open=.46+.10*sin(e.t*23);
     if(e.st<=0){
       e.state='leap';e.st=.38;e.bit=false;e.vx=cos(e.ang)*speed;e.vy=sin(e.ang)*speed;
       sfx('swing')
     }
   }else if(e.state==='leap'){
     const x=e.x,y=e.y,u=max(0,e.st)/.38,v=min(1,(e.st+dt)/.38);
     // Ease into the landing. Integrate analytically for the same leap at low FPS.
     const travel=.38*(v-u+(sin(PI*u)-sin(PI*v))*.48/PI);
     e.x+=e.vx*travel;e.y+=e.vy*travel;collideRocks(e);
     e.open=e.bit?.18:1;
     if(!e.bit&&shotDistance(x,y,e.x,e.y,P.x,P.y)<e.r+P.r+6){e.bit=true;meleeHit(e,e.dmg)}
     if(e.st<=0){e.state='land';e.st=.62;splash(e.x,e.y+7,water,8,75)}
   }
   if(e.state==='aim'||e.state==='leap')e.face=cos(e.ang)<0?-1:1
 }
 const kinds={shark,tentacle,crystalcrab:crab,eidalon:serpent,scallop:mimic};
 function update(e,dt,sp,d,prey){
   const act=kinds[e.type];if(!act)return false;
   const a=atan2(prey.y-e.y,prey.x-e.x);
   act(e,dt,sp,d,a,prey);
   if(!e.hidden)collideRocks(e);
   return true
 }
 return {update,corridor}
})();
