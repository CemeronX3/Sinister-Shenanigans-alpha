const hzKit=(()=>{
const {PI,cos,sin,sqrt,hypot,atan2,abs,min,max}=Math,TAU=PI*2,clamp=(n,a=0,b=1)=>min(max(a,n),b),ease=r=>clamp(r)**2*(3-2*clamp(r));
let g,t;
function stroke(c,w,...v){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);g.stroke()}
function circle(x,y,r,c,line=0,start=0,end=TAU){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,start,end);if(line){g.strokeStyle=c;g.lineWidth=line;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function mist(x,y,r,col,a){
 if(a<=0||r<=0)return;g.save();g.globalAlpha*=clamp(a);let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,col);z.addColorStop(1,col+'00');circle(x,y,r,z);g.restore()
}
function flare(x,y,w,a,c='#fff'){
 g.save();g.translate(x,y);g.globalAlpha*=clamp(a);g.scale(w,w);g.fillStyle=c;g.beginPath();g.moveTo(0,-1);g.lineTo(.11,-.11);g.lineTo(1.47,0);g.lineTo(.11,.11);g.lineTo(0,1);g.lineTo(-.11,.11);g.lineTo(-1.47,0);g.lineTo(-.11,-.11);g.fill();g.restore()
}
const SLAM_HIT=.68,SLAM_LIFT=1.095,SLAM_END=1.69;
function hammerPose(age){
 const ready=ease(age/.115);
 const lift=ease((age-.07)/.33);
 const swing=clamp((age-.43)/(SLAM_HIT-.43));
 const plant=fallPhase(swing);
 const hit=max(0,age-SLAM_HIT);
 const pull=ease((age-SLAM_LIFT)/.30);
 const returning=ease((age-1.395)/(SLAM_END-1.395));
 const morph=ease((age-.145)/.23)*(1-ease((age-1.185)/.209));
 const charge=ease((age-.22)/.21)*(1-ease(hit/.38));
 const settle=hit<.315?sin(hit/.315*PI*2)*Math.exp(-9*hit):0;
 return {lift,swing,morph,returning,pull,charge,settle,ready,
   dock:plant*(1-pull),wind:lift*(1-plant),coil:ready*(1-lift)}
}
function applySmash(p,age){
 p.slam=hammerPose(age);
 p.raise=p.slam.lift*(1-p.slam.returning);
 p.blast=age>=SLAM_HIT?1-ease((age-SLAM_HIT)/.18):0
}
function hammerWave(m,h,reach,display){
 const s=makePulse({x:m.x,y:m.y,sources:[m]},0,h,4,true,reach,display?1.05:1.08);
 s.hammer=true;s.display=display;
 return s
}
function groundFlash(s,age){
 const {x,y,h}=s,u=age/.58;
 if(u>=1)return;
 const e=1-u;
 g.save();g.translate(x,y);g.globalAlpha=e;
 g.scale(1,.29);
 const size=min(h*.55,s.reach);
 const radius=size*(.095+.9*ease(u*3));
 circle(0,0,radius,'#360d2499');
 for(let j=0;j<12;j++){
   const a=j*2.39996,L=radius*(.47+.52*(.5+.5*sin(j*115)));
   g.save();g.rotate(a);
   const v=[0,0,.4*L,L*.06,.63*L,-L*.083,L,0];
   stroke('#100e1c',max(3,h*.019),...v);stroke('#fc532c',max(1,h*.008),...v);g.restore()
 }
 g.globalCompositeOperation='lighter';
 circle(0,0,radius,'#f85725',max(1,h*.024*e));
 circle(0,0,radius*.94,'#fff0ae',max(.7,h*.01*e));
 mist(0,0,h*.46,'#ff5f1e',.86*e);g.restore();
 g.save();g.translate(x,y);g.globalAlpha=e;
 for(let j=1;j<=24;j++){
   const v=sin(j*42.31)*.4,peak=.13+.29*(.5+.5*cos(j*17.2));
   const px=(v*u+Math.sign(v)*.12)*h,py=-h*(peak*u*(1-u)*2.7);
   const size=(.006+.008*(j%3))*h*e;
   g.save();g.translate(px,py);g.rotate(j+u*6);
   g.fillStyle=j%3===1?'#ffca6a':'#30223b';g.fillRect(-size,-size*.55,2*size,1.2*size);
   stroke('#ff7a3b',max(1,size*.35),-size,-size*.55,size,-size*.55);
   g.restore()
 }
 g.globalCompositeOperation='lighter';
 mist(0,0,h*.235,'#ff7c36',e*.6);
 g.scale(1,.42);flare(0,0,h*.21,e**3,'#fff5c8');g.restore()
}
function disco(s,d,age){
 const r=span(s,d),q=ease((age/s.join-.37)/.63)*(1-ease((age/s.life-.81)/.19));
 if(q<=0)return;
 g.save();g.translate(s.x+d*s.dx,s.y+d*s.dy);g.rotate(s.a);
 g.globalAlpha=q;g.lineCap='round';g.lineJoin='round';
 const grad=g.createLinearGradient(0,-r,0,r);
 grad.addColorStop(0,'#52e7ff');grad.addColorStop(.26,'#9362ff');
 grad.addColorStop(.52,'#ff4677');grad.addColorStop(.77,'#b279ff');grad.addColorStop(1,'#55f4ff');
 g.beginPath();g.moveTo(-r*.43,-r);g.quadraticCurveTo(.43*r,0,-r*.43,r);
 g.lineTo(-r*1.11,0);g.closePath();g.fillStyle='#8117ae38';g.fill();
 g.globalCompositeOperation='lighter';
 const arc=(z,width,col,scale=1)=>{
   const h=r*scale;g.beginPath();g.moveTo(-h*.43-z,-h);
   g.quadraticCurveTo(h*.43-z,0,-h*.43-z,h);
   g.lineWidth=max(.77,width);g.strokeStyle=col;g.stroke()
 };
 for(let i=0;i<3;i++){
   g.globalAlpha=q*(1-.29*i);const dx=i*.255*r,k=1-.161*i;
   arc(dx,.205*r,'#622eaf48',k);arc(dx,.091*r,grad,k);
   arc(dx,.027*r,'#ffefe7',k)
 }
 g.globalAlpha=q;
 for(let j=-13;j<=13;j++){
   const k=j/13,v=k*.925*r,u=bow(r,v)-.086*r;
   const len=(.14+.49*(.5+.5*cos(1.5*j+24*age))**2)*(1-.58*abs(k))*r;
   stroke(grad,max(1,.044*r),u-len,v,u,v);
   if(j%3===0){
     const x=u-(.74+.53*((age*2.4+j*.28+10)%1))*r;
     flare(x,v,r*.066,.88,j%2?'#70dbff':'#ffbbf7')
   }
 }
 flare(-r*.43,-r,r*.15,1,'#c0faff');flare(-r*.43,r,r*.15,1,'#c0faff');g.restore()
}
function slowBadge(u,r){
 g.save();g.translate(0,-2.05*r);
 const w=max(6,.5*r);
 for(const d of [-1,1])stroke(d<0?'#efaaff':'#79f2ff',max(1.65,.103*r),-w,(d*.39-.27)*w,0,(d*.39+.23)*w,w,(d*.39-.27)*w);
 g.restore();circle(0,0,r*1.19,'#c495ff',max(1.6,r*.08),-PI/2,TAU*u.slow/3-PI/2)
}
function beamPower(){return .96+.035*sin(24*t)+.02*cos(43*t)}
function energize(p){
 p.beam=true;p.buildup=.82+.12*sin(18*t);
 p.blast=.19+.035*cos(22*t)
}
function hzBeam(x,y,a,length,r,power){
 const w=r*(.2+.8*power);
 g.save();g.translate(x,y);g.rotate(a);g.globalAlpha*=clamp(power*2.5);
 mist(0,0,4*r,'#ff3453',.85);
 g.globalCompositeOperation='lighter';
 stroke('#ff17374f',w*3.3,0,0,length,0);stroke('#ff1737d0',w*1.85,0,0,length,0);
 stroke('#ffcdad',w*.79,0,0,length,0);stroke('#fffef0',w*.33,0,0,length,0);
 for(let j=0;j<2;j++){
  let points=[];for(let q=0;q<86;q++)points.push(length*q/85,sin(q*.45-22*t+j*PI)*w*1.08*min(1,q/5));
  stroke('#ff7886a1',max(w*.13,.65),...points)
 }
 // Small moving highlights travel along the steady core.
 for(let j=0;j<12;j++){
   const q=(t*1.6+j/12)%1,d=length*q;
   const y=(j%2?1:-1)*w*(.8+.32*sin(19*j+t*14));
   stroke('#ffe0d078',max(.6,w*.13),d,y,min(length,d+2.1*w),y)
 }
 flare(0,0,2.35*w,.87);g.restore()
}
// Cabinet coordinates are snapshotted at launch. The pulse continues in world
// space even if the character turns, moves or starts another animation.
function makePulse(m,a,h,level,mega,reach,life){
 const src=m.sources;
 const avg=k=>src.reduce((sum,e)=>sum+e[k],0)/src.length;
 const x=mega?avg('x'):m.x,y=mega?avg('y'):m.y;
 return {x,y,a,h,mega,reach,life,level,src,pulse:true,age:0,join:mega?.145:.115,
   disco:level===4&&!mega,power:mega?58:[0,22,32,42,55][level],used:new Set(),dx:cos(a),dy:sin(a)}
}
function travel(s,age){
 const u=clamp((age-s.join)/(s.life-s.join)),start=min(s.reach*.4,s.h*(s.mega?.31:.29));
 return start*clamp(age/s.join)+(s.reach-start)*(s.mega?u*(1.30-.30*u):u)
}
function span(s,d){return s.h*(s.scale||1)*(.148+.025*s.level+.145*clamp(d/(s.h*1.25)))}
function bow(half,y){return -.43*half*(y/half)**2}
function primeDrivers(m,q,mega){
 if(!q||!m.sources)return;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(q);
 const col=mega?'#ff9655':m.sources.some(e=>e.r>0&&e.part==='rack'&&e.prime)?'#aa55ff':'#ff244d';
 for(const e of m.sources){
   const r=e.r*(1.52-.52*q);
   mist(e.x,e.y,e.r*(mega?3:2.15),col,.73);
   circle(e.x,e.y,r,col,max(.8,e.r*.14));
   circle(e.x,e.y,e.r*.53,'#fff6db');
   if(mega&&e.part==='rack')flare(e.x,e.y,e.r*1.72*q,.81)
 }
 g.restore()
}
// Individual pressure ripples split out from real cones, then coalesce into
// one front. The shorter echo trails do not deal a second hit.
function emit(s,age){
 const q=age/s.join;if(q<0||q>2.1)return;
 const z=clamp(q),mega=s.mega,col=mega?'#ffad50':s.disco?'#c067ff':'#ff2449',d=travel(s,s.join);
 const a0=s.a;
 g.save();g.globalCompositeOperation='lighter';
 for(const e of s.src){
   const a=mega?atan2(e.y-s.y,e.x-s.x):a0;
   const x=e.x,y=e.y,r=e.r,focus=e.part!=='ear';
   g.globalAlpha=(1-clamp(q*.65))*(focus?1:.72);
   const rr=r*(.8+2.1*q);
   mist(x,y,r*(mega?3.6:2.5),col,.7);
   circle(x,y,rr,col,max(.9,r*.22),a-1.86,a+1.86);
   circle(x,y,rr*.88,'#fff1c5',max(.55,r*.105),a-1.35,a+1.35);
   if(focus||mega)flare(x,y,r*1.75,clamp(1-q*.82));
   if(!focus&&!mega)continue;
   const k=mega?0:clamp(((e.y-s.y)*s.dx-(e.x-s.x)*s.dy)/(s.h*.155),-1,1);
   const hh=span(s,d),offset=hh*k*.77;
   const dist=mega?d:d+bow(hh,offset);
   const vx=s.x+cos(a)*dist-sin(a)*offset-x,vy=s.y+sin(a)*dist+cos(a)*offset-y;
   const fade=1-ease((q-.82)/.51),tail=max(0,q-.42);
   g.globalAlpha=fade*.63;
   stroke(col,max(1.2,r*.31),x+vx*tail,y+vy*tail,x+vx*z,y+vy*z);
   stroke('#fff2d1',max(.75,r*.13),x+vx*tail,y+vy*tail,x+vx*z,y+vy*z);
   g.save();g.translate(x+vx*z,y+vy*z);g.rotate(a);
   const rad=r*1.5+.087*s.h*z;
   circle(-rad,0,rad,col,max(1,r*.29),-1.1,1.1);
   circle(-rad,0,rad,'#fff1df',max(.6,r*.11),-.92,.92);g.restore()
 }
 g.restore()
}
function wavefront(s,d,age){
 const r=span(s,d),q=clamp(age/s.join);
 g.save();g.translate(s.x+d*s.dx,s.y+d*s.dy);g.rotate(s.a);
 const fade=ease((q-.48)/.52)*(1-ease((age/s.life-.82)/.18));
 g.globalAlpha=fade;g.lineJoin='round';g.lineCap='round';
 // The hot leading edge is also the curve tested by hitPulse().
 function crescent(dx,half,w,col){
   g.beginPath();g.moveTo(dx-.43*half,-half);
   g.quadraticCurveTo(dx+.43*half,0,dx-.43*half,half);
   g.lineWidth=max(w,.7);g.strokeStyle=col;g.stroke()
 }
 const wash=g.createLinearGradient(-r*1.45,0,r*.06,0);
 wash.addColorStop(0,'#ec093000');wash.addColorStop(.76,'#fa193446');wash.addColorStop(1,'#ff35589f');
 g.beginPath();g.moveTo(-.43*r,-r);g.quadraticCurveTo(.43*r,0,-.43*r,r);
 g.lineTo(-1.5*r,.47*r);g.lineTo(-1.5*r,-.47*r);g.fillStyle=wash;g.fill();
 g.globalCompositeOperation='lighter';
 for(let j=0;j<2;j++){
   const width=r*(.84-.16*j),offset=-r*(.24+j*.31);
   crescent(offset,width,r*.072,j?'#fe1e405f':'#ff304aab');
   crescent(offset,width,r*.022,j?'#ff7578aa':'#ffcb99');
 }
 // Spectrum bars and small streaks taper off behind each crest.
 for(let j=-10;j<=10;j++){
   const v=j/10,y=v*r*.91,b=bow(r,y)-r*.103;
   const amp=.5+.5*cos(1.7*j-age*28);
   const len=r*(.05+(.14+.45*amp**2)*(1-abs(v)**1.45));
   stroke('#ff183eab',max(1,r*.047),b-len,y,b,y);
   stroke('#ffc09f',max(.7,r*.021),b-len*.48,y,b,y);
   if(j%2===0){
     const x=b-r*(.67+.5*((j*17.13+age*4+200)%1));
     stroke('#ff8b88a8',max(.75,r*.018),x-.22*r,y,x,y)
   }
 }
 crescent(0,r,r*.245,'#d9113230');
 crescent(0,r,r*.126,'#ff2942ca');
 crescent(0,r,r*.042,'#fff3d9');
 crescent(r*.095,r*.76,r*.016,'#ff8d85');
 for(let j of [-1,1])flare(-r*.43,j*r,.11*r,.82);
 mist(0,0,r*.4,'#ff414a',.55);
 g.restore()
}
function shockfront(s,d,age){
 const pct=age/s.life,a=ease((age/s.join-.45)/.55)*(1-ease((pct-.73)/.27));
 if(a<=0||d<2)return;
 const w=clamp(s.h/165,.63,3.5);
 g.save();g.translate(s.x,s.y);g.globalAlpha=a;
 const z=g.createRadialGradient(0,0,max(0,d-min(.56*d,w*140)),0,0,d);
 z.addColorStop(0,'#ff204500');z.addColorStop(.7,'#ff1a433b');z.addColorStop(1,'#ff794763');
 circle(0,0,d,z);g.globalCompositeOperation='lighter';
 circle(0,0,d,'#ff34412f',w*22);circle(0,0,d,'#ff4929bd',w*10);
 circle(0,0,d,'#fff6ce',w*3.1);
 const inner=d-min(d*.24,w*23);
 circle(0,0,inner,'#ff8762ad',w*1.45);
 for(let j=0;j<16;j++){
   const b=j*PI/8+age*.51;
   circle(0,0,d+6*w,'#ffc474b0',w*1.4,b+.03,b+.31);
   circle(0,0,inner*.88,'#ff3a5ae6',w*2.8,b+.13,b+.37);
   if(j%2===0)flare(cos(b)*d,sin(b)*d,10*w,.82,'#fff2bd')
 }
 const n=clamp(Math.round(s.reach/(w*7)),56,144);
 for(let j=0;j<n;j++){
   const b=TAU*j/n,u=cos(b),v=sin(b),pulse=(.5+.5*cos(13*b+age*14))**3;
   const len=min(d*.24,w*(4+8*(.5+.5*cos(j*5))+25*pulse));
   const r=d-6*w;
   stroke(j%4?'#ff8055bb':'#fff3c2',w*(j%3?1.3:2.3),u*(r-len),v*(r-len),u*r,v*r);
   if(j%4===0){
    const q=(.25+age*2+j*.371)%1,m=d+w*(12+28*q);
    stroke('#ffb47ea8',w*1.45,u*m,v*m,u*(m+12*w),v*(m+12*w))
   }
 }
 g.restore()
}
function drawPulse(s,age){
 const d=travel(s,age);
 if(s.hammer){
   g.save();
   if(s.display){g.translate(s.x,s.y);g.scale(1,.215);g.translate(-s.x,-s.y)}
   shockfront(s,d,age);g.restore();
   groundFlash(s,age)
 }else{
   emit(s,age);
   if(s.mega)shockfront(s,d,age);
   else if(s.disco)disco(s,d,age);
   else wavefront(s,d,age)
 }
}

// World and menu bindings. The points used for collision come from the same
// animated rig as the speakers, striking shoe and lens on screen.
const probeCanvas=document.createElement('canvas');
probeCanvas.width=probeCanvas.height=1;
const measure=probeCanvas.getContext('2d');
const facing=(view,face)=>view==='back'?3:view==='side'?(face<0?1:2):0;
const currentLevel=()=>P.ult?4:state==='lobby'&&lvPreview||save.cainLv||1;
const targetDir=(x,y)=>abs(x)>=abs(y)?(x<0?1:2):(y<0?3:0);
const names=['ДИСКОТЕКА','ЛАЗЕР','МЬЁЛЬНИР'];
function fresh(){
 return P.hz={prime:!!P.ult,raise:0,guard:0,flash:0,charge:0,casting:false,laser:false,
  clock:0,beamTicks:new WeakMap(),smash:0,hammerCD:0,move:0,waveCD:0,dir:0,head:null,shotDir:0}
}
function model(c,x,y,h,lv,dir,walk=0,move=false,aim=0,raise=0,inv=0,weapon=0){
 c.save();
 if(inv>0&&Math.floor(inv*20)%2===0)c.globalAlpha*=.45;
 hertz.draw(c,{x,y,h,level:lv,dir,t:time,walk,move:+!!move,aim,raise,weapon});
 c.restore()
}
function portrait(c,x,y,s,lv,face,walk,aim,thrust,moving,inv,view){
 model(c,x,y,s*28.1,lv||1,facing(view,face),walk,moving,aim,thrust,inv)
}
function posture(f,listen=false){
 const level=currentLevel(),prime=level===4,h=prime?WS*61:WS*32.3;
 const tx=mouse.x+(room.cam?camX:0),ty=mouse.y+(room.cam?camY:0);
 const lift=neoActive()?room.neoLift??1:0;
 const dx=(room.neoDX||0)*lift,dy=((room.neoDY||0)-16+sin(time*4)*2)*lift;
 const x=P.x+dx,y=P.y+14+dy;
 const tracking=prime&&(f.laser||f.flash>0||P.shield||mouse.down||mouse.clicked);
 const dir=f.smash?f.shotDir:tracking?targetDir(tx-x,ty-y+.59*h):facing(P.view,P.face);
 const p={x,y,h,dir,level,move:f.move,walk:P.walk,t:time,aim:P.aim,tx,ty,raise:f.raise,guard:f.guard,
    weapon:prime?P.tw:0,mega:!!f.charge,blast:ease(f.flash/.25),dash:P.dashing?1:0,
    listen:listen||f.charge>0||f.raise>0,dx,dy};
 if(f.laser)energize(p);
 if(f.smash){p.bounds=room.cam?A.x+A.w:W;applySmash(p,f.smash)}
 return p
}
function beamLen(m){
 const dx=cos(m.angle),dy=sin(m.angle);
 const edge=(p,d,a,b)=>abs(d)<1e-6?Infinity:((d<0?a:b)-p)/d;
 return max(0,min(edge(m.x,dx,A.x,A.x+A.w),edge(m.y,dy,room.cel?0:A.y,A.y+A.h)))
}
function draw(c){
 const f=P.hz&&P.hz.prime===!!P.ult?P.hz:fresh();
 const p=posture(f,true);
 t=time;g=c;g.save();g.translate(-p.dx,-p.dy);
 if(P.inv>0&&Math.floor(P.inv*20)%2===0)g.globalAlpha*=.45;
 const m=hertz.draw(g,p);
 f.head=m;
 if(m.sources){
   const power=f.casting?ease((.61-f.charge)/.26):mouse.down&&!P.shield&&f.waveCD<.16?f.raise*(1-f.waveCD/.16):0;
   primeDrivers(m,power,f.casting)
 }
 if(f.laser&&mouse.down&&!P.shield&&!P.dead&&P.ult&&P.tw===1){
   hzBeam(m.x,m.y,m.angle,beamLen(m),laserWidth(),beamPower())
 }
 g.restore()
}
function sight(q){
 const f=P.hz;
 if(P.ult&&P.tw===2){
   const h=WS*61,dir=f?.smash?f.shotDir:targetDir(q.mx-P.x,q.my-P.y-14+h*.59);
   const margin=2+35*h/470;
   q.x=clamp(P.x+strikeOffset(dir,h),margin,(room.cam?A.x+A.w:W)-margin);
   q.y=P.y+14;q.radial=20;q.charge=1;return
 }
 if(f?.head&&f.prime===!!P.ult){
   const m=f.head;
   if(m.sources||P.ult&&P.tw===1){
     q.x=m.x;q.y=m.y;q.a=atan2(q.my-q.y,q.mx-q.x)
   }
 }
 if(P.ult&&P.tw===1)return;
 q.rocks=true;q.wave=stats().waveR*(P.ult?1.8:1);q.projectile=q.wave
}
function cast(s,charged){
 if(!charged&&P.aoeCd>0)return false;
 const f=P.hz||fresh();
 if(f.casting)return false;
 P.aoeCd=15*(run?.mods.aoeCd??1);
 f.charge=.61;f.casting=true;f.flash=0;f.laser=false;f.raise=0;
 P.atkT=.26;sfx('zap');return true
}
function locked(){return P?.kind==='cain'&&P.ult&&P.hz?.smash>0}
function stride(){
 const age=P.hz?.smash;
 return locked()?age>.41&&age<SLAM_LIFT+.115?0:.4:1
}
function update(dt,s){
 const f=P.hz&&P.hz.prime===!!P.ult?P.hz:fresh();
 const prime=!!P.ult,blocked=P.dead||P.grabbed||P.paraT>0;
 if(prime&&pressed.has('KeyQ')&&!blocked){
   P.tw=(P.tw+1)%3;P.atkT=0;f.raise=f.smash=f.flash=0;f.laser=false;f.head=null;
   sfx('pick');text(P.x,P.y-100,names[P.tw],C.ember,14)
 }
 const heavy=prime&&P.tw===2,gun=prime&&P.tw===1;
 f.clock+=dt;const old=f.smash;
 for(const key of ['hammerCD','waveCD','charge','flash'])f[key]=max(0,f[key]-dt);
 if(f.smash){f.smash+=dt;if(f.smash>=SLAM_END)f.smash=0}
 f.move=P.hzStride||0;
 f.guard=clamp(f.guard+(P.shield?12:-8)*dt);
 const held=!blocked&&!P.shield&&(mouse.down||(!gun&&mouse.clicked))&&!f.casting;
 const wasLaser=f.laser;
 f.laser=!!(held&&gun);
 if(f.laser&&!wasLaser)sfx('zap');
 f.raise=heavy?0:clamp(f.raise+(held||f.flash||f.charge?dt/(gun?.135:1/12):-dt*5));
 const release=f.casting&&f.charge<=.35;
 if(release){f.casting=false;f.flash=.25}
 if(heavy&&held&&!P.dashing&&!f.smash&&!f.hammerCD){
   f.shotDir=posture(f).dir;f.smash=dt;f.hammerCD=2.55/max(.1,run?.mods.atkSpd||1);
   P.atkT=f.hammerCD;sfx('swing')
 }
 const impact=heavy&&old<SLAM_HIT&&f.smash>=SLAM_HIT;
 const wave=held&&!heavy&&!gun&&!release&&!f.charge&&f.waveCD<=1e-7;
 if(wave){
   f.waveCD=prime?.5/max(.1,run?.mods.atkSpd||1):s.atkCd;P.atkT=f.waveCD;
   f.flash=.245;P.thrust=.30;sfx('shoot')
 }
 if(!wave&&!release&&!f.laser&&!impact)return;
 // Freeze only the origin of a departing pulse. Laser sampling continues
 // every frame, even between its damage ticks.
 t=time;
 const p=posture(f,true),m=hertz.draw(measure,p);
 f.head=m;
 if(f.laser){laserDamage(f,m,s,dt);return}
 const mega=impact||release;
 const extent=hypot(A.w,A.h);
 const reach=mega?.72*extent:extent+p.h;
 const speed=s.waveSpd*(prime?1.3:1);
 const a=atan2(p.ty-m.y,p.tx-m.x);
 const w=impact?hammerWave(m,p.h,reach,false):makePulse(m,a,p.h,p.level,mega,reach,mega?1.08:.115+(reach-.29*p.h)/speed);
 w.power=(mega?rand(55,60)*(run?.mods.aoeDmg??1):prime?rand(35,40):rand(s.dmgMin,s.dmgMax))*s.dmgMul;
 w.stun=2+(run?.mods.skillStun||0);
 w.r=s.waveR*(prime?1.8:1);w.scale=run?.mods.sizeMul||1;
 waves.push(w);
 if(mega){
   shake=max(shake,impact?12:8);sfx('aoe');
   burst(w.x,w.y,impact?18:10,['#ffa253','#fff7cb',C.red],140,4,.28)
 }
}
function laserWidth(){return 8*(run?.mods.sizeMul||1)}
function laserDamage(f,m,s,dt){
 const length=beamLen(m);
 if(!length)return;
 const dx=length*cos(m.angle),dy=length*sin(m.angle),r=laserWidth();
 const damage=12*(s.dmgMul/1.5)*(run?.mods.aoeDmg??1);
 const tick=.25/max(.1,run?.mods.atkSpd||1);
 const wait=u=>{
   const deadline=f.beamTicks.get(u);
   if(deadline>f.clock+1e-7)return true;
   const lag=f.clock-deadline;
   f.beamTicks.set(u,f.clock+tick-(lag>0&&lag<=dt+1e-7?lag:0));return false
 };
 const credit={};
 for(const e of enemies){
   if(!e.alive||e.hidden||e.goldAlly)continue;
   const contact=enemySegmentContact(e,m.x,m.y,dx,dy,r);
   if(contact.first===Infinity||wait(e))continue;
   shotImpact(m.x+dx*contact.first,m.y+dy*contact.first,C.red);
   damageEnemy(e,damage,{tensionHit:credit,part:contact.part})
 }
 for(const p of room.props)if(!p.dead&&shotDistance(m.x,m.y,m.x+dx,m.y+dy,p.x,p.y)<p.r+r&&!wait(p))damageProp(p,damage)
}
// Intersect the swept sound front, including the leading edge at low FPS.
// One pulse shares one hit set for all its speakers and one tension credit.
function pulseContact(w,e,lo,hi){
 const zones=sanctuaryHitZones(e);
 const half=span(w,hi);
 for(const a of zones??[{x:e.x,y:e.y-(e.type==='boss'?10:0),r:e.r||12}]){
   const x=a.x-w.x,y=a.y-w.y;
   if(w.mega){
     const near=zones?hypot(max(0,abs(x)-a.w),max(0,abs(y)-a.h)):hypot(x,y)-a.r;
     const far=zones?hypot(abs(x)+a.w,abs(y)+a.h):hypot(x,y)+a.r;
     if(near<=hi+3&&far>=lo-3)return a
   }else{
     const along=x*w.dx+y*w.dy,lateral=abs(y*w.dx-x*w.dy);
     const across=zones?abs(a.w*w.dy)+abs(a.h*w.dx):a.r;
     const forward=zones?abs(a.w*w.dx)+abs(a.h*w.dy):a.r;
     const edge=bow(half,min(half,lateral));
     if(lateral<=half+across+2&&along>=max(0,lo+edge)-forward-2&&along<=hi+edge+forward+2)return a
   }
 }
 return null
}
function advance(w,dt,combat=true){
 const lo=travel(w,w.age);
 w.age=min(w.age+dt,w.life);
 let hi=travel(w,w.age),alive=w.age<w.life;
 if(!w.mega){
   const segments=max(1,Math.ceil((hi-lo)/4));
   for(let i=0;i<=segments;i++){
     const z=lo+(hi-lo)*i/segments,x=w.x+w.dx*z,y=w.y+w.dy*z;
     const beyond=(x<A.x&&w.dx<0)||(x>A.x+A.w&&w.dx>0)||
       (y<(room.cel?0:A.y)&&w.dy<0)||(y>A.y+A.h&&w.dy>0);
     const prop=combat&&hitProp(x,y,w.r);
     if(beyond||inRock(x,y)||prop){
       if(prop)damageProp(prop,w.power);
       if(combat)shotImpact(x,y,C.red);
       hi=z;alive=false;break
     }
   }
 }
 if(!combat)return alive;
 if(w.mega)for(const p of room.props){
   if(!p.dead&&!w.used.has(p)&&propHitDistance(p,w.x,w.y)<=hi+p.r){w.used.add(p);damageProp(p,w.power)}
 }
 for(const e of enemies){
   if(!e.alive||e.hidden||e.goldAlly||w.used.has(e))continue;
   const point=pulseContact(w,e,lo,hi);
   if(!point)continue;
   w.used.add(e);
   if(w.disco)e.hzSlow=3;
   if(w.mega&&!BIG(e)&&!['sanObelisk','sanBook'].includes(e.type)){
     const angle=atan2(e.y-w.y,e.x-w.x);
     e.kx=(e.kx||0)+520*cos(angle);e.ky=(e.ky||0)+520*sin(angle);
     e.stunT=max(e.stunT||0,w.stun)
   }
   burst(point.x,point.y,5,[w.disco?'#bd79ff':C.red,'#fff'],130,3,.23);
   damageEnemy(e,w.power,{part:point.hand,tensionHit:w})
 }
 return alive
}
function paint(c){
 g=c;t=time;
 for(const w of waves)drawPulse(w,w.age);
 if(P?.kind==='cain')for(const e of enemies){
   if(!e.alive||e.hidden||!(e.hzSlow>0))continue;
   g.save();g.translate(e.x,e.y);
   slowBadge({slow:e.hzSlow},min(40,max(12,e.r||16)));
   g.restore()
 }
}
return {model,draw,portrait,sight,advance,paint,cast,locked,update,stride}
})();
