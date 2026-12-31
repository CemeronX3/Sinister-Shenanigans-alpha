// Астрал Звезды смерти. World-space emitters and rendered hands share a pose.
const voidAstral=(()=>{
const TAU=2*Math.PI,clip=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
function ln(g,c,width,...xy){
 g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(...xy.slice(0,2));for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.stroke()
}
function oval(g,x,y,w,h,c,s=0){
 g.beginPath();g.ellipse(x,y,Math.abs(w),Math.abs(h),0,0,TAU);
 if(s){g.strokeStyle=c;g.lineWidth=s;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function poly(g,c,pts){
 g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=c;g.fill()
}
function glow(g,x,y,r,c,amount=1){
 g.save();g.globalAlpha*=amount;
 const v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=v;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
 const ice='#bdfaff',white='#f5ffff',blue='#50dbff',deep='#0a254d';
 const smooth=x=>{x=clip(x);return x*x*(3-2*x)};
 const mix=(a,b,t)=>a+(b-a)*t;
 const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
 function polygon(g,f,...pts){poly(g,f,pts)}
 function outline(g,c,w,...pts){ln(g,c,w,...pts,pts[0],pts[1])}
 function jewel(g,x,y,w,h,c=white){
   polygon(g,c,x-w,y,x,y-h,x+w,y,x,y+h);
 }
 function ray(g,x,y,w,h,color){
   polygon(g,color,x,y-h,x+w*.22,y-.18*h,x+w,y,x+w*.22,y+.18*h,x,y+h,x-w*.22,y+.18*h,x-w,y,x-w*.22,y-.18*h);
 }
 function segment(g,ax,ay,bx,by,r,lower){
   const l=Math.hypot(bx-ax,by-ay);
   g.save();g.translate(ax,ay);g.rotate(Math.atan2(by-ay,bx-ax));
   polygon(g,'#153565',0,-r*.64,l*.37,-r,l,-r*.39,l,r*.4,l*.33,r,0,r*.71);
   polygon(g,'#2174ae',0,-r*.52,l*.42,-r*.89,l,-r*.25,l,.27*r,l*.4,.71*r,0,.48*r);
   polygon(g,'#51bbe6',0,-r*.52,l*.37,-r*.89,l,-r*.25,l*.44,-.07*r);
   ln(g,ice,1.15,0,-r*.57,l*.38,-r*.94,l,-r*.34);
   if(lower){
      polygon(g,'#123867',l*.05,0,l*.36,-r*1.38,l*.87,-r*.55,l,r*.29,l*.36,r,0,r*.6);
      polygon(g,'#488ec3',l*.08,0,l*.36,-r*1.13,l*.78,-r*.49,l*.35,.05*r);
      ln(g,blue,1.6,l*.14,0,l*.37,-r*.4,l*.77,-r*.23);
      ln(g,ice,1.2,l*.17,r*.51,l*.46,r*.28);
   }
   g.restore()
 }
 function elbow(g,x,y,r){
   oval(g,x,y,r,r,deep);oval(g,x,y,r*.77,r*.77,'#368ecc');
   oval(g,x,y,r*.57,r*.57,'#0d416d');jewel(g,x,y,r*.39,r*.51,ice)
 }
 function arm(side,tm,k,cast,space){
   const left=side<0;
   const rx=side*37,ry=-35,active=k==='wave'||(left?k==='orb':k==='star');
   const level=cast*(active?1:.11);
   const angle=-side*((k==='wave'?(left?1.07:1.18):left?1.13:1.35)*level+.032*Math.sin(tm*2.8+side*.9));
   const tilt=side*(.11*Math.cos(tm*1.64+side*.72)+.22*level);
   const above=rot(side*16,41,angle+tilt);
   const below=rot(side*5,34,angle-tilt);
   const handAngle=angle-side*.19*level;
   const end=rot(side*(left?4:0),left?36:8,handAngle);
   const openW=Math.abs(rx+above[0]+below[0]+end[0])+(left?20:22);
   const reserve=37+(left?20:22);
   const kx=clip((space-reserve)/Math.max(1,openW-reserve),.28,1);
   const ex=rx+above[0]*kx,ey=ry+above[1],wx=ex+below[0]*kx,wy=ey+below[1];
   const tx=wx+end[0]*kx,ty=wy+end[1];
   return {rx,ry,ex,ey,wx,wy,tx,ty,side,angle:handAngle,level,left}
 }

 // The game fires on the input frame, then plays the follow-through.
 function pose(x,base,scale,awake,k,amount,live){
   const tm=time,cast=smooth(amount),begin=smooth(awake/.45);
   const opening=smooth((awake-.3)/.35),show=smooth((awake-.66)/.42);
   const weight=live?(P.voidStride??Number(!!P.moving)):0;
   const u=scale/3.25;
   const lift=u*begin*(26+(1.65+1.8*weight)*Math.sin(tm*4));
   const left=live&&room?.cam?camX:0,top=live&&room?.cam?camY:0;
   // Fold the apparition near the viewport edge. This never changes player movement.
   const edge=live?smooth((top+215*u-base)/(122*u)):0;
   const y=base-lift*(1-.62*edge);
   const unit=u*(1-edge*.25);
   const shift=live?edge*(P.astralSide??side())*72*u:0;
   const gx=live?clip(x+shift,left+102*unit,left+W-102*unit):x;
   const rest=y-unit*(87-1.8*Math.sin(tm*2)-5*(1-show));
   const gy=live?Math.max(top+121*unit,rest):rest;
   const arms=[-1,1].map(side=>arm(side,tm,k,cast,live?clip(((side<0?gx-left:W+left-gx)-2)/unit,87,170):170));
   const emit=k==='wave'?[0,-16]:k==='star'?[arms[1].tx,arms[1].ty]:[arms[0].tx,arms[0].ty];
   return {gx,gy,y,unit,scale,opening,show,arms,cast,tm,k,weight,edge,
     origin:{x:gx+unit*emit[0],y:gy+unit*emit[1]}}
 }
 // Keep the head beside the hero along the top wall. Change sides gradually,
 // only when approaching the opposite edge, even if movement stops mid-turn.
 function side(){
   return P.x-(room?.cam?camX:0)<W*.5?1:-1
 }
 function follow(dt){
   const x=P.x-(room?.cam?camX:0);
   if(x<W*.28||x>W*.72||P.astralFacing==null)P.astralFacing=side();
   const a=P.astralSide??P.astralFacing;
   P.astralSide=a+clip(P.astralFacing-a,-dt*7,dt*7)
 }
 function origin(kind,scale){
   return pose(P.x,P.y+14,scale,P.voidAwaken,kind,1,true).origin
 }
 function armArt(g,a,tm){
   const {rx,ry,ex,ey,wx,wy,tx,ty,angle,left,level}=a;
   segment(g,rx,ry,ex,ey,5.2,false);
   segment(g,ex,ey,wx,wy,6.5,true);
   elbow(g,ex,ey,5.1);
   if(left){
     const v=Math.atan2(tx-wx,ty-wy);
     g.save();g.translate(wx,wy);g.rotate(-v);
     ln(g,deep,5.8,0,-12,0,28);ln(g,'#53b9ee',3.9,0,-11,0,28);ln(g,ice,1.4,-.9,-10,-.9,28);
     polygon(g,deep,-7,0,-4,-5,5,-4,7,1,3,8,-4,7);
     polygon(g,'#54b8e4',-5,0,-3,-3,4,-2,5,1,2,6,-3,5);
     for(let i=0;i<3;i++)ln(g,ice,1.25,-3,-1+i*2.2,3,i*2.2);
     g.restore();
     g.save();g.translate(tx,ty);g.rotate(1.56*tm+level*.88);
     glow(g,0,0,27+6*level,blue,.31+.41*level);
     g.beginPath();
     for(let i=0;i<=52;i++){
       const t=i/52,a=10.8*t,r=1.7+t*14.5;
       g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)
     }
     for(const [w,c] of [[6,deep],[4.3,blue],[1.9,white]]){
       g.strokeStyle=c;g.lineWidth=w;g.stroke()
     }
     jewel(g,0,0,3.7,5.2,white);g.restore()
   }else{
     // Fingers fan apart from the wrist during the star cast.
     g.save();g.translate(wx,wy);g.rotate(angle);
     polygon(g,deep,-8,-2,6,-4,11,5,8,14,-7,14,-10,5);
     polygon(g,'#449dce',-7,0,5,-2,9,5,6,12,-6,12,-8,5);
     for(let i=-1.5;i<2;i++){
       g.save();g.translate(4*i,12);g.rotate(-i*(.058+.15*level));
       const l=13-Math.abs(i)*2.4+(i<0?1.6:0);
       ln(g,deep,4.8,0,0,0,l*.59,1.3,l);
       ln(g,'#5ac9f1',3,0,0,0,l*.59,1.3,l);ln(g,ice,1.15,0,l*.66,1.2,l);
       g.restore()
     }
     ln(g,deep,5.6,7,2,14,4,18,9);ln(g,'#67d0ef',3.3,7,2,14,4,18,9);
     g.restore();glow(g,tx,ty,18,ice,.24+.44*level);
     ray(g,tx,ty,5+level*2,6+level*3,white)
   }
 }
 function crown(g,tm,lx,ly,cast){
   g.save();g.translate(lx*3,-74+ly*2);g.rotate(.038*lx);
   glow(g,0,0,61,'#47e5ff',.37+.14*cast);
   for(const [r,c,v] of [[40,'#b0f7ff61',.1],[36,'#78dfffc4',-.25]]){
     g.save();g.rotate(tm*v);g.strokeStyle=c;g.lineWidth=.8;
     for(let i=0;i<4;i++){
        g.beginPath();g.arc(0,0,r,.11,1.36);g.stroke();jewel(g,r,0,1.55,2.5,c);g.rotate(Math.PI/2)
     }
     g.restore()
   }
   const pts=[];
   for(let i=0;i<16;i++){
     const a=i*Math.PI/8-Math.PI/2,r=i%2?18:i%4?32:i===0?44:i===8?37:42;
     pts.push([Math.cos(a)*r,Math.sin(a)*r])
   }
   polygon(g,'#12345e',...pts.flat());
   for(let i=0;i<16;i+=2){
     const [x,y]=pts[i],[l,u]=pts[(i+15)%16],[r,v]=pts[(i+1)%16];
     polygon(g,i%4?'#329bdb':'#52d6fa',0,0,l,u,x,y);
     polygon(g,i%4?'#2269ab':'#2a89cc',0,0,r,v,x,y);
     polygon(g,ice,x,y,l,u,l*.89,u*.89);
     polygon(g,'#1186c3',x*.71,y*.71,r,v,0,0)
   }
   outline(g,'#8ceaff',1.15,...pts.flat());
   oval(g,0,0,18,18,'#142857');oval(g,0,0,17.6,17.6,'#409ddd',1.2);
   for(let s of [-1,1])outline(g,ice,1.55,0,s*15.6,-13.51,-s*7.8,13.51,-s*7.8);
   glow(g,lx*3,ly*3,10,'#00deff',.84);
   jewel(g,lx*3,ly*2.8,2.9,7.5,white);
   g.restore()
 }
 function apparition(g,d,aim){
   const {gx,gy,show,unit,tm,k,cast,arms}=d;
   if(show<=0)return;
   const a=Math.atan2(aim.y-gy+74*unit,aim.x-gx),lx=Math.cos(a),ly=Math.sin(a);
   g.save();g.translate(gx,gy);g.scale(unit,unit);g.lineCap='round';g.lineJoin='round';
   g.globalAlpha*=show*(.9+.045*Math.sin(tm*2.7));
   glow(g,0,-32,109,'#248bff',.37);
   for(let i=0;i<24;i++){
     const t=(i*.613+tm*.19)%1, x=(i%2?1:-1)*(39+(i*31%54)+5*Math.sin(t*5+i));
     g.save();g.globalAlpha*=.82*Math.sin(t*Math.PI);
     jewel(g,x,64-154*t,i%3===1?1.52:.94,i%3===1?3.7:2.2,i%3?blue:ice);g.restore()
   }
   for(let s of [-1,1]){
     g.save();g.scale(s,1);
     const w=1.4*Math.sin(tm*2)+6*cast;
     polygon(g,deep,6,-24,25,-53,46+w,-88,40,-51,26,-32);
     polygon(g,'#2c8dda',12,-28,27,-53,45+w,-85,36,-50,24,-36);
     polygon(g,'#89edff',19,-39,45+w,-85,30,-52);
     polygon(g,deep,23,-23,44,-44,80+w,-72,59,-42,37,-27);
     polygon(g,'#2495c6',29,-29,43,-43,78+w,-70,54,-42);
     polygon(g,ice,39,-40,78+w,-70,56,-49);
     polygon(g,'#48bde7',52,-32,70,-43,58,-31,45,-27);
     g.restore()
   }
   for(const arm of arms)armArt(g,arm,tm);
   ln(g,deep,9,0,-37,lx*2,-54);ln(g,blue,4,0,-37,lx*2,-54);
   polygon(g,deep,-40,-38,-16,-40,0,-34,16,-40,40,-38,31,-8,11,3,-11,3,-31,-8);
   for(let s of [-1,1]){
     g.save();g.scale(s,1);
     polygon(g,'#1b548a',0,-31,16,-38,37,-36,28,-10,9,1,0,-1);
     polygon(g,'#2893cc',0,-31,16,-38,36,-36,27,-29,12,-23);
     polygon(g,ice,5,-30,18,-38,36,-36,26,-34);
     polygon(g,'#47cefb',34,-33,29,-12,19,-7,26,-18);
     polygon(g,'#3662af',14,-5,28,-19,24,-10);
     elbow(g,39,-34,8);
     g.restore()
   }
   const pulse=k==='wave'?cast:0;
   glow(g,0,-16,30+12*pulse,blue,.4+.48*pulse);
   polygon(g,deep,-19,-16,-10,-28,10,-28,19,-16,10,-4,-10,-4);
   outline(g,ice,1.8,-19,-16,-10,-28,10,-28,19,-16,10,-4,-10,-4);
   polygon(g,'#196ab4',-15,-16,-8,-25,8,-25,15,-16,8,-7,-8,-7);
   jewel(g,lx*6,-16+ly*2,3+pulse*6,8+pulse*2,white);
   crown(g,tm,lx,ly,pulse);
   g.restore()
 }
 function burst(g,x,y,r,f){
   if(f>=1||f<0)return;
   g.save();g.translate(x,y);g.globalAlpha*=1-f;
   glow(g,0,0,r*1.9,blue,.8);oval(g,0,0,r*(.6+f),r*(.6+f),ice,1.35);
   ray(g,0,0,(1-f)*r*1.5,(1-f)*r*1.65,white);
   g.restore()
 }

 // Use the active target and simulation coordinates, including retargets and stuns.
 function projectile(g,shot){
   const {x,y}=shot;
   g.save();g.lineCap='round';g.lineJoin='round';
   if(shot.type==='orb'){
     const a=shot.from,b=shot.lastTarget;
     if(a&&b){
       const now=clip(shot.t/.64);
       let tx=x,ty=y;
       for(let i=1;i<=7;i++){
         const f=clip(now-.012*i);
         const px=mix(a.x,b.x,f),py=mix(a.y,b.y,f)-Math.sin(f*Math.PI)*70;
         ln(g,'#86edff90',(8-i)*.84,tx,ty,px,py);
         tx=px;ty=py
       }
     }
     glow(g,x,y,19,blue,.86);oval(g,x,y,8,8,'#188ee5');
     oval(g,x,y,7.4,7.4,ice,1.35);oval(g,x-1,y-1,4.7,4.7,white);
   }else if(shot.type==='star'){
     g.translate(x,y);g.rotate(shot.lane+shot.t*4.5);
     glow(g,0,0,23,blue,.7);
     const pts=[];
     for(let i=0;i<10;i++){
       const angle=i*Math.PI/5,r=i%2?5.85:12.5;pts.push(Math.cos(angle)*r,Math.sin(angle)*r)
     }
     polygon(g,'#2694ea',...pts);outline(g,ice,1.8,...pts);
     polygon(g,white,...pts.map(v=>v*.6));
   }else{
     g.translate(x,y);g.rotate(shot.angle);
     ln(g,'#4feaff8b',2,-26,0,-2,0);
     polygon(g,'#56ddff',11,0,-8,-4,-5,0,-8,4);polygon(g,white,9,0,-6,-1.9,-6,1.9)
   }
   g.restore()
 }
 function wave(g,o){
   const {t}=o,u=1;
   const r=Math.max(.2,o.r);
   g.save();g.translate(o.x,o.y);g.globalAlpha*=1-smooth((t-o.dur)/.25);
   const a=g.createRadialGradient(0,0,r*.4,0,0,r);
   a.addColorStop(0,'#68a2ff00');a.addColorStop(.68,'#38a9ff14');a.addColorStop(.97,'#59deff66');a.addColorStop(1,'#92ffff09');
   oval(g,0,0,r,r,a);
   for(let [d,c,w] of [[1,'#498cff66',10],[.999,white,1.85],[.93,blue,1.45],[.78,'#7be2ff99',1.15]]){
     oval(g,0,0,r*d,r*d,c,w*u)
   }
   for(let i=0;i<24;i++){
     g.rotate(TAU/24);
     if(i%3===0)ray(g,0,r,3.5*u,9*u,ice);
     else ln(g,ice,u,0,r*.95,0,r*1.01)
   }
   g.restore();burst(g,o.x,o.y,33*u,clip(t/.33))
 }

 function draw(g,x,base,scale,view,face,awake,k,amount,target){
   const live=!!(P?.kind==='void'&&P.ult&&x===P.x&&base===P.y+14);
   const d=pose(x,base,scale,awake,k,amount,live);
   const {tm,y,opening,show,cast}=d,u=scale/3.25;
   const p={x,y:base,h:218*u};
   const focus=target||{x,y:base+24};
   g.save();g.lineJoin='round';g.lineCap='round';
   const ease=smooth(awake/.67),size=mix(scale/1.4,scale,ease);
   oval(g,p.x,p.y,5.6*size,size*1.18,'#040819a3');
   if(ease){
     g.save();g.globalAlpha*=ease;
     glow(g,p.x,p.y-6*u,38*u,blue,.27);
     for(let i=0;i<2;i++){
        const r=21+i*6+1.7*Math.sin(tm*3);
        oval(g,p.x,p.y,r*u,r*u*.18,i?'#94f7ff7a':blue,Math.max(1,u))
     }
     g.restore()
   }
   if(awake>0&&awake<1.08){
     const phase=clip(awake/1.08);
     g.save();g.translate(p.x,p.y);
     g.globalAlpha*=Math.sin(phase*Math.PI);
     for(let i=0;i<16;i++){
       const angle=i*TAU/16+phase*3.2;
       const radius=(.095+phase*.25)*p.h;
       const h=phase*p.h*(.68+.32*Math.sin(i*7.3));
       const x=radius*Math.sin(angle),y=radius*.22*Math.cos(angle)-h;
       ln(g,'#6de9ff82',u,x,y,x*.98,y+u*11);
       ray(g,x,y,u*1.6,5*u,i%2?blue:white)
     }
     const rr=p.h*(.13+.36*phase);
     oval(g,0,0,rr,rr*.14,ice,u*.98);
     glow(g,0,-p.h*.54,p.h*.58,'#369dff',.6);
     g.restore()
   }

   g.save();
   if(live)g.globalAlpha*=.85-.18*d.edge;
   apparition(g,d,focus);
   g.restore();
   g.save();g.translate(x,y);
   if(view==='side')g.rotate(opening*face*d.weight*.068);
   if(opening)glow(g,0,-size*12,size*17,'#4483ff',.35*opening);
   voidArt.draw(g,0,0,size,3,view,face,0,false,0,false,false,null,{opening,kind:k,cast});
   g.restore();
   if(show&&cast){
      const h=d.origin;
      glow(g,h.x,h.y,26*u,blue,cast*.66);
      ray(g,h.x,h.y,cast*10*u,cast*13*u,white)
   }
   g.restore()
 }
 return {draw,origin,projectile,burst,wave,side,follow}
})();
