// Tesla's suit, its weapons and the pilot use one world scale.
const teslaPlayer=(()=>{
 const tapped=code=>pressed.has(code),clock=()=>time;
 const spark=(x,y,n,c)=>burst(x,y,n,[c,'#f1ffff'],145,3,.32);
 const playerStats=()=>{
   const q=P.tesla,v=q.values,m=run?.mods||defMods(),foot=q.onFoot;
   const hp=foot?30:v.hp,speed=foot?244:v.speed;
   return {hp,maxHp:foot?hp:Math.min(225,hp+m.maxHp),def:Math.min(.75,(foot?0:v.armor/100)+m.def+(m.neo?.30:0)),
    speed,spd:speed*m.speed,reach:92*m.reach,dmgMul:m.dmg,atkCd:1/(v.rate*m.atkSpd),spread:0,waveR:0}
 };
 const partsAPI=(()=>{
function aimMount(s,tx,ty,dt=1/60){
 const {abs,atan2,cos,sin,hypot,min,max,sqrt}=Math;
 const barrel=rig.gun==='rail'?121:84,h=min(.06,max(0,dt));
 const off=inFight&&p?weight(p.driveStep??0,p.move??0):weight(step,travel);
 const base={x:off.x,y:off.y-101},u=tx-base.x,v=ty-base.y;
 const upper=75,lower=89,reach=148;
 // The lower joint leads a long reach, keeping each link at its real
 // length through the vertical position with no elbow flip.
 const elbowX=x=>x*(.085+.38*(x/reach)**2);
 // Fold the articulated mount sideways at the top of the playfield.
 // The aim solver, sight and actual shot all use this same wrist position.
 const live=p===P?.tesla;
 const top=live?(room.cam?camY:room.kind==='lobby'?57-screenView.lift:room.kind==='workshop'?62:0):0;
 const space=live?(p.y-top)/S+base.y:Infinity;
 const fold=clamp((290-space)/264,0,1);
 if(!fold)s.edgeSide=0;
 else if(!s.edgeSide){
  const x=p.x-(room.cam?camX:0);
  s.edgeSide=x<70?1:x>890?-1:u<0?-1:1
 }
 function jointsAt(x){
  let ex=elbowX(x),fx=x-ex;
  let ey=-sqrt(upper*upper-ex*ex),fy=-sqrt(lower*lower-fx*fx);
  if(fold){
   const a=atan2(ex,-ey)*(1-fold)+s.edgeSide*1.63*fold;
   const b=atan2(fx,-fy)*(1-fold)+s.edgeSide*1.99*fold;
   ex=upper*sin(a);ey=-upper*cos(a);fx=lower*sin(b);fy=-lower*cos(b)
  }
  return {ex,ey,x:ex+fx,y:ey+fy}
 }
 const low=min(1,max(0,(v+72)/144));
 let target=77*u/hypot(220,u)+37*low/(1+(u/180)**2);
 // Make room for the barrel as the cursor crosses the breech. The
 // tapered vertical margin starts the fold before the sight gets close.
 function clear(x){
  const tip=jointsAt(x),dx=abs(u-tip.x),dy=abs(v-tip.y);
  return hypot(dx,min(dy,.68*dy+.33*dx))>=barrel+8
 }
 if(!clear(target)){
  if(!s.pass)s.pass=(s.boom??target)<u?-1:1;
  if(!clear(s.pass*reach))s.pass=-s.pass;
  let edge=s.pass*reach;
  for(let i=0;i<11;i++){
   const mid=(edge+target)*.5;
   if(clear(mid))edge=mid;else target=mid
  }
  target=edge
 }else s.pass=0;
 // Accelerate through large changes of direction. Small tracking
 // corrections stay exact, including a stationary cursor on the canopy.
 const delta=target-(s.boom??target);
 const speed=min(1320,max(640,(s.slide||0)*Math.sign(delta))+h*15000);
 const slide=min(speed*h,max(-speed*h,delta*(1-Math.exp(-45*h))));
 if(h)s.slide=slide/h;
 s.boom=(s.boom??target)+slide;
 const pose=jointsAt(s.boom);
 const elbow={x:base.x+pose.ex,y:base.y+pose.ey};
 const wrist={x:base.x+pose.x,y:base.y+pose.y};
 const x=tx-wrist.x,y=ty-wrist.y,ready=hypot(x,y)>=barrel;
 // As the wrist passes the cursor, the instantaneous direction can be
 // undefined. Aim for the exit direction until the muzzle clears it.
 const goal=ready?pose:jointsAt(target),a=atan2(v-goal.y,u-goal.x);
 const turn=s.angle==null?0:atan2(sin(a-s.angle),cos(a-s.angle));
 const limit=h*min(21,max(10,(s.spin||0)*Math.sign(turn))+h*210);
 const spin=min(limit,max(-limit,turn));
 if(h)s.spin=spin/h;
 s.angle=(s.angle??a)+spin;
 const dx=cos(s.angle),dy=sin(s.angle);
 s.safe=true;
 s.canFire=ready&&abs(turn)<=limit+1e-6;
 if(abs(dx)>.10||!s.flip)s.flip=dx<0?-1:1;
 return Object.assign(s,{base,elbow,wrist,dx,dy,muzzle:{x:wrist.x+barrel*dx,y:wrist.y+barrel*dy}})
}

// Tesla • local space in drawing units. The pilot uses the same rig inside and outside the cabin.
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
 if(seat&&p?.parked)return;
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
function cockpit(g,t,turn,kick,damage=0){
 const {P,F,L,R,O,grad,pair,glow,bolt,ink,mint,white,shadow,steel}=pens(g);
 g.save();
 // Single faceted pressure dome. The canopy is transparent between its ribs.
 const hull='M-93 36L-90 -40L-43 -97H43L90 -40L93 36L55 79H-55Z';
 P('M-27 -93L-21 -107H21L27 -93Z',steel,ink,5);
 P(hull,'#202648',ink,14);L(hull,'#908add',8);
 P('M-86 29V-38L-40 -89H40L86 -38V30L54 62H-54Z',grad(0,-89,0,56,'#6967ae80','#5a80bf44','#8779ce7d'),shadow,2);
 glow(0,-20,80,'#826dff77');
 P('M-60 52V-5L-47 -23H47L60 -5V52Z','#222241');
 pair(s=>{
  P('M32 -12L45 -16L53 -6V39H38Z','#404575',ink,3);R(45,-6,4,19,mint)
 });
 g.save();
 g.clip(new Path2D(hull));g.translate(turn*3,-32+2*kick);g.scale(seatedScale,seatedScale);
 scientist(g,t,true,turn,kick);g.restore();
 P('M-64 36H-33L-19 27H19L33 36H64V65H-64Z','#21223e',ink,3);
 for(let x=-12;x<=12;x+=6)R(x,34,4,3,x>6?'#ffb97b':mint);
 F('M-86 6L-85 -35L-38 -87H-13L-67 -47Z','#d8f8ff36');
 F('M43 -66L76 -29L80 24L65 31L63 -18Z','#d6c2ff28');
 F('M-83 4L-57 -50L-65 -21L-84 18Z','#e2fffe68');
 L('M-91 11L-88 -40L-42 -95H29','#e0deff',4.3);L('M-80 -31L-40 -77H-28','#f7fcff',3.1);
 L('M47 -90L85 -42','#ccccff',3.5);
 pair(s=>{P('M79 -50L93 -42L95 -25L84 -29Z','#525482',ink,2.7);R(86,-41,4,8,'#abb5ef')});
 P('M-99 33L-88 24L-32 50H32L88 24L99 33L76 95L60 106H-60L-76 95Z',grad(0,31,0,104,'#333255','#17172e','#211436'),ink,5);
 P('M-60 83L-51 84H51L60 83L55 108H-55Z','#12152b',ink,4);
 R(-35,99,70,3,'#b98dff');
 pair(s=>{
  P('M20 53L89 24L100 34L87 64L47 85L15 77Z',grad(41,39,61,80,'#6d659e','#403e74','#27254e'),ink,3.7);
  F('M24 54L88 27L94 32L84 35L38 56Z','#ada8e6');
  F('M22 63L59 60L84 48L79 58L39 74L23 71Z','#201c40');
  L('M38 66L73 52',mint,3);glow(56,59,30,'#40fff339',10);
  P('M21 79L47 85L81 67L72 91L60 100H21Z','#282947',ink,3);
  for(let i=0;i<3;i++)R(32+i*8,88,4,6,'#0d1022');
 });
 P('M-28 47H28L35 65L21 93L0 102L-21 93L-35 65Z','#575786',ink,4);
 P('M-20 52H20L27 66L15 86L0 93L-15 86L-27 66Z','#16172e',ink,3);
 glow(0,70,30,'#78f3fa55');bolt(0,72,1.21,kick>.2?'#fffcd6':mint,ink);
 if(damage>0){g.globalAlpha=damage;L(hull,'#ff858a',6);glow(0,8,130,'#ff465b8c')}
 g.restore()
}

// Measure phase by ground travelled. Half a cycle covers one planted
// step and one complete transfer of weight to the opposite foot.
const strideLength=156;
function driveAdvance(drive,distance){
  return drive==='tank'?distance/22:Math.PI*distance/strideLength
}
function driveWeight(drive,phase,v,dir=driveFacing()){
  const effort=Math.min(1,Math.abs(v)||0);
  if(drive==='legs'){
    const side=Math.abs(dir)===1;
    return {
      x:(side?-2*dir*Math.sin(2*phase):(dir===2?-8:8)*Math.sin(phase))*effort,
      y:(2+5*Math.cos(2*phase-.42))*effort
    }
  }
  return {x:0,y:drive==='tank'?1.5*Math.sin(phase*.82)*effort:0}
}
function legPose(s,dir,phase,v){
  const {sin,cos,abs,min,max,PI,hypot,sqrt}=Math;
  const speed=min(1,abs(v)||0);
  const side=abs(dir)===1;
  // Screen-side and depth ordering change through a turn. Keep the
  // lift and landing phases attached to the same physical hip.
  const hip=side?-s*dir:dir===2?-s:s;
  const a=phase/PI+(hip<0?1:0),cycle=(a%2+2)%2;
  const free=max(0,cycle-1);
  // A planted foot travels backwards exactly as fast as the chassis.
  // Match that velocity on both ends of the airborne recovery arc.
  const path=1-2*cycle+4*free*free*(3-2*free);
  const arc=sin(PI*free)**2*speed;
  const offset=driveWeight('legs',phase,v,dir);
  const toe=side?dir:s,away=dir===2?-1:1;
  const advance=path*speed*strideLength/2;
  const depth=away*advance/strideLength;
  const neutral=s*38*(1-speed),far=side&&s<0;
  // Solve the hinge in the sagittal plane, then project its depth
  // into front and rear views. Projection never switches its bend.
  const dx=side?advance+neutral-s*16-offset.x*toe:advance;
  const dy=195-(side?43:36)*arc-offset.y-(far?10:0);
  const reach=hypot(dx,dy),bend=sqrt(max(0,109*109-.25*reach*reach));
  const kneeX=.5*dx+dy*bend/reach,kneeY=.5*dy-dx*bend/reach;
  const hx=side?s*16*dir:s*43,hy=105;
  const x=side?hx+dir*dx:s*(77+10*depth-4*arc)-offset.x;
  const floor=326-offset.y-(far?10:0)+(side?0:10*depth-6.5*speed);
  const y=floor-26-(side?43:36)*arc;
  const kx=side?hx+dir*kneeX:(hx+x)*.5+s*(26+6*depth+5*arc);
  // Keep the near-plane shin visible during a head-on stride.
  const ky=side?hy+kneeY:(hy+y)*.5+(kneeY-dy*.5)*.52+away*(kneeX-48)*.06;
  const pitch=arc*cos(PI*free)*toe*(side?.53:.19);
  return {x,y,hx,hy,kx,ky,pitch,toe,far,depth:side?0:depth,arc,floor}
}
// step is the accumulated phase of the drive, including signed track rotation.
function drawDrive(g,drive,t,move=0,step=0){
  const {sin,cos,PI,abs,min,max,atan2,hypot}=Math;
  const ink='#090b20',dark='#151529',mid='#30304c',alloy='#545882',lit='#9994cb',white='#dcdcff',ice='#56f3dd',amber='#ffca60',iris='#b286ff';
  const cache=drawDrive.cache||(drawDrive.cache=new Map());
  // Tone down all of the far leg together, including its indicator lights.
  const shade=drawDrive.shade||(drawDrive.shade={
    [white]:'#8b8fbf',[lit]:'#626897',[alloy]:'#363958',
    [mid]:'#262840',[ice]:'#429caa',[amber]:'#be9457'
  });
  let dim=false;
  const paint=c=>dim&&shade[c]||c;
  function shape(d,c,edge=ink,w=4.5){
    let p=cache.get(d);
    if(!p){p=new Path2D(d);cache.set(d,p)}
    if(c){g.fillStyle=paint(c);g.fill(p)}
    if(edge){g.lineWidth=w;g.strokeStyle=paint(edge);g.stroke(p)}
  }
  const f=(d,c)=>shape(d,c,null),l=(d,c,w=2)=>shape(d,null,c,w);
  function disk(x,y,r,c,s=ink,w=3.5){
    g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=paint(c);g.fill();
    if(s){g.lineWidth=w;g.strokeStyle=paint(s);g.stroke()}
  }
  function at(x,y,r,draw){g.save();g.translate(x,y);g.rotate(r);draw();g.restore()}
  function pair(cb){for(const s of [-1,1])cb(s)}
  function bloom(x,y,w,h,color){
    g.save();g.translate(x,y);g.scale(w,h);
    const a=g.createRadialGradient(0,0,0,0,0,1);
    a.addColorStop(0,color);a.addColorStop(.52,color.slice(0,7)+'45');a.addColorStop(1,color.slice(0,7)+'00');
    g.fillStyle=a;g.fillRect(-1,-1,2,2);g.restore()
  }
  function grad(...stops){
    const v=g.createLinearGradient(0,0,0,100);
    stops.forEach((c,i)=>v.addColorStop(i/(stops.length-1),c));return v
  }
  function bolt(x,y,r,c){
    disk(x,y,r,alloy,ink,3);
    disk(x,y,r*.64,dark,ink,1.5);
    disk(x,y,r*.39,c,null);
  }
  // A wrapped arc-length path, shared by the tread pads and their retaining pins.
  function belt(){
    const a=.85,b=PI/2-a,R=19,d=27/cos(a),dx=R*cos(a),dy=R*sin(a),L=97-d*sin(a);
    const u=R*(PI/2+a),v=R*b,z=194+2*(u+v+d+L);
    function link(s){
      let mirror=1;
      if(s>z/2){s=z-s;mirror=-1}
      let x,y,k;
      if(s<97){x=s;y=144;k=0}
      else if((s-=97)<u){k=s/R;x=97+R*sin(k);y=163-R*cos(k)}
      else if((s-=u)<d){x=97+dx-s*sin(a);y=163+dy+s*cos(a);k=a+PI/2}
      else if((s-=d)<v){k=s/R+a+PI/2;x=L+R*sin(k);y=163+d*cos(a)-R*cos(k)}
      else{x=L-(s-v);y=163+d*cos(a)+R;k=PI}
      at(mirror*x,y,mirror*k,()=>{
        shape('M-6 -4L-4 -6H4L6 -4V5H-6Z',alloy,ink,2);
        f('M-4 -5H4L3 -2H-4Z',lit);
        f('M-5 2H5V4H-5Z',mid)
      })
    }
    const n=40,pitch=z/n,phase=((step*22%pitch)+pitch)%pitch;
    for(let i=0;i<n;i++)link(i*pitch+phase)
  }
  function wheel(x,y,r){
    disk(x,y,r,mid,ink,4);
    disk(x,y,r-4,dark,alloy,2);
    at(x,y,step*22/r,()=>{
      g.scale(r/20,r/20);
      for(let i=0;i<6;i++){
        f('M-2 -15H2L4 -8L-3 -8Z',alloy);
        g.rotate(PI/3)
      }
      f('M-2 -15H2L2 -11H-2Z',amber)
    });
    disk(x,y,r*.4,alloy,ink,2.5);
    disk(x,y,3.1,lit,null)
  }
  function tank(){
    shape('M-54 94H54L68 131H-68Z',alloy);
    pair(s=>at(43*s,100,-s*.54,()=>{
      shape('M-10 0H10V36H-10Z',alloy);
      f('M-6 0H-1V35H-6Z',white)
    }));
    shape('M-101 144Q-129 156 -104 184L-76 208H76L104 184Q129 156 101 144Z',dark);
    wheel(0,186,21);
    pair(s=>{wheel(s*46,186,21);wheel(s*89,168,20)});
    belt();
    // Forged guard sits over the return run, leaving toe and heel visible.
    shape('M-110 146L-97 122L-55 114L-42 108H42L55 114L97 122L110 146L78 149L60 157H-60L-78 149Z',mid);
    pair(s=>at(0,0,0,()=>{
      g.scale(s,1);
      f('M47 115L95 124L104 143L77 145L55 150Z',alloy);
      f('M48 116L95 124L97 129L53 123Z',s<0?white:lit);
      f('M64 131L97 135L101 142L74 143Z',dark);
      l('M73 136L77 142M80 136L84 142M87 136L91 142',amber,3);
      shape('M36 111L58 116L71 143L57 155H32L18 130Z',mid,ink,3);
      f('M43 116L56 119L63 135L51 132Z',alloy);
      bolt(47,141,9,ice)
    }));
    shape('M-44 108H44L28 149L18 155H-18L-28 149Z',dark);
    f('M-37 113H37L32 123H-33Z',alloy);
    for(const y of [117,125,133])at(0,y,0,()=>{
      const k=1-(y-117)/53;g.scale(k,1);
      shape('M-27 0H27L21 6H-21Z',alloy,ink,2);
      l('M-24 1H24',lit,1.5)
    });
    l('M-12 147H12',ice,3);bloom(0,147,28,8,'#46ffdd44')
  }
  function strut(x,y,tx,ty,shin){
    at(x,y,atan2(x-tx,ty-y),()=>{
      g.scale(1,hypot(tx-x,ty-y)/55);
      shape('M-9 0H9V55H-9Z',alloy);
      f('M-6 0H-1V55H-6Z',white);f('M4 3H7V52H4Z',lit);
      if(shin){
        shape('M-17 3H16L20 27L13 48H-13L-20 27Z',mid);
        f('M-14 11H13L16 26L11 31L0 36L-16 27Z',alloy);
        f('M-14 14L-7 19L-8 28L-15 25Z',lit);
        f('M0 22L13 15L16 27L0 34Z',mid);
        f('M-14 32L0 39L14 32L11 45H-11Z',dark);
        l('M-10 25L0 30L10 25',ice,3);
      }else{
        shape('M-12 3H13L17 11L14 38L0 47L-14 39L-16 11Z',mid);
        f('M-11 7H12L14 12L0 18L-13 12Z',alloy);
        l('M-10 9L-11 32',lit,3);
        f('M0 24L14 17L12 36L0 44Z',dark);
        l('M-4 20L6 24M-4 26L6 30',ink,2.5)
      }
    })
  }
  function footprint({x,toe,floor,arc}){
    g.save();
    g.globalAlpha*=.68*(1-arc);
    g.fillStyle=ink;
    g.beginPath();g.ellipse(x+toe*5,floor,43,5,0,0,2*PI);g.fill();
    g.restore()
  }
  function leg({x,y,hx,hy,kx,ky,pitch,toe,far,depth,arc}){
    dim=far;
    function segment(x,y,X,Y,shin){
      at(x,y,atan2(x-X,Y-y),()=>{
        const len=hypot(X-x,Y-y);
        const sy=min(1.42,len/73);
        g.scale(far?1.44:1.55,sy);
        const h=len/sy;
        shape('M-13 0H13V63H-13Z',dark);
        g.fillStyle=paint(lit);g.fillRect(-7,12,14,h-12);g.fillStyle=paint(white);g.fillRect(-6,16,4,h-17);
        strut(0,0,0,55,shin);
        at(0,h-9,0,()=>{shape('M-14 -6L0 -2L14 -6V10H-14Z',mid,ink,3);l('M-9 0L0 3L9 0',ice,2)})
      })
    }
    segment(hx,hy,kx,ky,false);segment(kx,ky,x,y,true);
    bolt(hx,hy,19,ice);
    at(x,y,pitch,()=>{
      const k=far?.94:1+.105*depth;
      g.scale(toe*k,k);
      shape('M-27 -6L-14 -17H13L30 -4L46 4V23H-32L-35 10Z',mid,ink,6);
      f('M-28 4L-11 -11H10L25 0L41 6L20 8Z',lit);
      f('M-24 3L-9 -9H7L-4 0Z',white);
      shape('M-34 12H46V24H-34Z',dark,ink,4);
      l('M-24 17H-8M15 17H39',amber,4);bolt(0,-7,13,ice)
    });
    at(kx,ky,0,()=>{
      const k=far?1.33:1.47+.09*depth+.08*arc;
      g.scale(k,k);
      shape('M-20 -8L-10 -16H10L20 -8L16 8L0 18L-16 8Z',mid);
      f('M-17 -8L-9 -13H9L16 -7L0 -1Z',lit);
      f('M-15 -8L-8 -13H5L-5 -10Z',white);
      f('M16 -7L13 6L0 14L0 0Z',dark);
      if(driveFacing()===2){disk(0,0,11,dark);l('M-6 -3H6M-6 3H6',lit,2)}
      else bolt(0,0,10,ice)
    })
    dim=false
  }
  function plume(x,y,w,h,hot,seed){
    if(p?.parked)return;
    const col=hot?'#ff8035':'#e363ff',pink=hot?'#ff3c28':'#9744ff',flick=.92+.06*sin(36*t+seed)+.05*sin(23*t+seed*3);
    at(x,y,0,()=>{
      g.scale(w/15,h*flick/100);
      const alpha=g.globalAlpha;
      bloom(0,18,44,72,col+'da');bloom(0,56,22,68,pink+'b0');
      f('M-15 0L-13 24L-6 78L-4 68L0 112L6 67L9 71L15 14L15 0Z',grad(col,'#ffbcffda',pink+'a6',pink+'00'));
      f('M-13 0L-10 26L-6 34L-6 47L0 91L7 45L12 12L12 0Z',grad('#fff','#fffbd9',hot?'#ffac48':'#ffa1ee',pink+'00'));
      f('M-9 0L-7 22L-4 28L0 56L5 26L8 20L9 0Z',hot?'#fffefa':'#fff8ff');
      for(let i=0;i<5;i++){
        const k=(i*.22+t*.83+seed*.072)%1;
        g.globalAlpha=alpha*.75*(1-k);
        at((i%2?1:-1)*(14-7*k+4*sin(i+seed+t)),7+k*85,.06,()=>{
          l('M0 0V5',hot?'#ffed94':'#ffd7fe',1.25)
        })
      }
    })
  }
  const thrust=min(1,abs(move)||0);
  function pod(s,boost){
    at(s*(boost?64:45),98,(boost?.184*move-s*.173:.36*move-s*.075)+.021*sin(t*4+s),()=>{
      shape('M-9 -4H9V27H-9Z',alloy);f('M-6 -3H-1V23H-6Z',white);
      disk(0,10,10,mid);disk(0,10,4,iris,null);
      if(boost)g.scale(1.14,1.03);
      plume(0,49,boost?13:12,(boost?85:76)*(1+.24*thrust),false,s+4);
      shape('M-11 16H10L17 23V37L13 43L15 51H-15L-13 43L-17 37V23Z',mid);
      f('M-14 24L-10 18H9L13 23Z',lit);
      f('M-14 25H-9V35L-12 36L-14 33Z',alloy);
      f('M7 25H15V35L10 40H5Z',dark);
      shape('M-9 25H9V37H-9Z','#ad6aff',ink,2.6);
      f('M-6 27H5L1 34H-6Z','#fed7ff');
      bloom(0,30,21,15,'#de65ff77');
      l('M-13 42H13',ink,3);
      f('M-10 44H11L12 49H-11Z',alloy);l('M-10 49H10','#ffe3ff',3);
      bloom(0,52,25,17,'#ff8dffdd')
    })
  }
  function booster(){
    at(0,96,move*.11,()=>{
      at(0,48,.21*move,()=>{
        plume(0,0,39,90+16*thrust,true,11);
        plume(-17,0,14,71,true,9);plume(17,0,14,74,true,12)
      });
      shape('M-50 1H50L45 25L51 41L43 50H-43L-51 41L-45 25Z',mid);
      f('M-45 4H44L40 17H-42Z',alloy);
      shape('M-40 11H40L30 28H-30Z',dark,ink,3);
      l('M-31 15H31M-26 22H26',amber,3);
      pair(s=>at(0,0,0,()=>{
        g.scale(s,1);
        f('M19 30L44 20L48 38L35 40Z',alloy);
        l('M39 27L42 37',lit,3)
      }));
      shape('M-37 35H37L42 49H-42Z','#e65b28',ink,3);
      f('M-33 38H33L36 45H-36Z','#ffbd47');
      l('M-34 44H34','#fffed7',4);bloom(0,47,64,22,'#ff783aaa')
    })
  }
  g.save();g.lineJoin='round';g.lineCap='butt';
  function tankEnd(rear){
   const lamp=rear?'#ff5969':'#aaffff';
   shape('M-55 83H55L67 121L50 167H-50L-67 121Z',alloy,ink,5);
   shape('M-78 116H78V174L46 184H-46L-78 174Z',dark,ink,5);
   shape('M-48 120H48L34 175H-34Z',mid);
   pair(side=>at(0,0,0,()=>{
    g.scale(side,1);
    shape('M44 141L49 127H97L105 143V202L97 213H51L44 204Z',dark,ink,6);
    // Tread pads pass under the mudguard and roll under the vehicle.
    g.save();g.clip(new Path2D('M46 139H102V202L96 211H52L46 204Z'));
    const phase=((step*22)%14+14)%14;
    for(let n=-1;n<6;n++)at(74,145+phase+14*n,0,()=>{
     shape('M-28 -3L-24 -6H24L28 -3V5H-28Z',alloy,ink,2);
     f('M-24 -5H24L21 -2H-21Z',lit);
     f('M-16 -1L0 2L16 -1V4H-16Z',mid);
     l('M-23 0V3M23 0V3',dark,3)
    });
    g.restore();
    shape('M32 118L56 108H90L109 127V150L45 151L35 141Z',mid,ink,5);
    f('M46 120L58 111H88L100 124L71 119Z',lit);
    f('M42 125L66 121L103 131V145L51 144Z',alloy);
    shape('M58 128H97V144H58Z',dark,ink,3);
    l('M63 136H92',lamp,5);bloom(78,136,28,13,lamp+'6a');
    bolt(45,129,8,amber)
   }));
   shape('M-37 108H37L33 142L23 163H-23L-33 142Z',dark);
   if(rear){
    pair(s=>{disk(s*15,130,10,alloy);disk(s*15,130,5,ink,null)});
    l('M-13 150H13',amber,3)
   }else{
    for(let i=0;i<3;i++)at(0,118+10*i,0,()=>{g.scale(1-.13*i,1);shape('M-27 -3H27L22 3H-22Z',alloy,ink,2);l('M-22 -2H22',lit,2)});
    l('M-12 152H12',ice,4);bloom(0,152,22,9,'#4fffd688')
   }
  }
  if(drive==='tank'){
   // Only the sprung hull bobs. The belt stays flush with the ground.
   g.translate(0,-driveWeight('tank',step,move).y);
   if((abs(driveFacing())===1)){
    tank();g.save();g.scale(driveFacing(),1);
    l('M-101 142H-85','#ff675a',4);l('M85 142H101',white,4);g.restore()
   }else tankEnd(driveFacing()===2)
  }
  else if(drive==='legs'){
   shape('M-58 84H58V119L29 135H-29L-58 119Z',mid,ink,6);
   shape('M-29 99H29L15 140H-15Z',dark);l('M-13 120H13M-9 128H9',ice,3);
   const a=legPose(-1,driveFacing(),step,move),b=legPose(1,driveFacing(),step,move);
   footprint(a);footprint(b);
   leg(a);leg(b)
  }
  else{
    const boost=drive==='boost';
    if((abs(driveFacing())===1)){
     g.save();g.scale(driveFacing(),1);move=thrust;
     at(boost?4:8,-6,0,()=>{g.scale(.88,.98);pod(boost?1:-1,boost)});
     if(boost)at(0,0,0,()=>{g.scale(.79,1);booster()});
     at(boost?3:-31,0,0,()=>pod(boost?-1:1,boost));g.restore()
    }else{
     move=0;if(boost)booster();pair(s=>pod(s,boost))
    }
  }
  g.restore()
}

// The beam, the cannon artwork and the small arm emitters share the same muzzle coordinates.
function barrelLength(kind,kick=0){
 return kind==='rail'?121-kick*11:kind==='pulse'?84-kick*3:84
}
// The forward armour covers only the shoulder pin on the far side.
const nosePanels={
 plain:'M24 47L107 19L96 55L47 75Z',
 light:'M24 43L92 25L127 9L104 46L49 74Z',
 reinforced:'M26 31L111 14L127 29V55L103 77H46L26 61Z'
};
const teslaGuns = (()=>{
 const behindPlate=Object.fromEntries(Object.entries(nosePanels).map(([id,d])=>[id,new Path2D('M-600 -600H600V600H-600Z'+d)]));
 const ink='#090b20',black='#14152c',dark='#22243e',steel='#404466',edge='#7278a5',lilac='#aaa8df',white='#e8f2ff',
       teal='#56f3dd',gold='#ffce59',violet='#df91ff';
 const paths=new Map();
 function kit(g){
  function p(s,c,b=ink,w=4){
   let q=paths.get(s);if(!q){q=new Path2D(s);paths.set(s,q)}
   if(c){g.fillStyle=c;g.fill(q)}
   if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke(q)}
  }
  function f(s,c){p(s,c,null)}
  function l(s,c,w=2){p(s,null,c,w)}
  function ring(x,y,r,c,b=ink,w=3){
   g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=c;g.fill();
   if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
  }
  function flare(x,y,r,c,k=1){
   if(k<=0)return;
   const a=g.createRadialGradient(x,y,0,x,y,r);
   a.addColorStop(0,c+'d9');a.addColorStop(.45,c+'52');a.addColorStop(1,c+'00');
   const old=g.globalAlpha;g.globalAlpha*=k;g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=old;
  }
  function hub(x,y,r,c){
   g.save();g.translate(x,y);g.scale(r/14,r/14);
   ring(0,0,14,steel,ink,4);
   f('M-13 -3Q-8 -16 5 -12L-1 -9L-10 -4L-11 4Z',lilac);
   f('M-10 8L0 10L11 3L12 -4Q16 3 7 11Q-2 16 -10 8Z',dark);
   ring(0,0,8.5,black,ink,2);
   p('M-5 0L0 -5L5 0L0 5Z',c,null);l('M-3 0L0 -3L2 -1',white,1.5);
   g.restore()
  }
  function link(a,b,rad,c){
   const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(16,Math.hypot(dx,dy));
   g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(dy,dx));if(dx<0)g.scale(1,-1);
   const cap=Math.min(47,d*.67),k=rad/12;
   g.scale(1,k);g.lineCap='butt';
   g.beginPath();g.moveTo(0,0);g.lineTo(d,0);
   for(const [h,col] of [[19,ink],[11,steel],[5,lilac]]){
    g.lineWidth=h;g.strokeStyle=col;g.stroke()
   }
   // The darker sheath slides over the bright hydraulic strut.
   for(let x=d-15;x>cap+1;x-=16){
    g.fillStyle=ink;g.fillRect(x,-8,4,16);
    g.fillStyle=edge;g.fillRect(x,-6,1.7,11)
   }
   g.scale(cap/40,1);
   p('M-3 -9L7 -13H34L41 -7V8L35 12H4L-3 7Z',dark,ink,4.8);
   f('M1 -8L8 -11H33L38 -6H8Z',edge);
   f('M5 -11H31L23 -9H5Z',lilac);
   f('M8 5H28L34 1V-6L39 -3V7L34 10H8Z',black);
   l('M9 -3H31L27 2H11',ink,3);l('M12 -2H26',c,2.2);
   l('M35 -9L31 -5V6L35 10',ink,2.2);
   g.restore()
  }
  g.lineJoin='round';g.lineCap='round';
  return {p,f,l,ring,flare,hub,link}
 }
 function turret(g,kind,m,t,shot=0){
  if(!m?.wrist||kind==='none')return;
  g.save();
  const {p,f,l,ring,flare,hub,link}=kit(g);
  const a=m.base,b=m.elbow,d=m.wrist,c=kind==='rail'?violet:kind==='pulse'?teal:gold;
  const lit=.5+.18*Math.sin(t*4);
  link(a,b,15,c);link(b,d,13,c);
  hub(a.x,a.y,19,c);hub(b.x,b.y,16,c);
  g.translate(d.x,d.y);g.rotate(m.angle);if(m.flip===-1)g.scale(1,-1);
  if(kind==='laser'){
   // Two outer prongs put the beam precisely in the channel at (84,0).
   p('M43 -6H80V6H43Z',steel);l('M64 -4H77',lilac);
   for(let i of [67,73]){g.fillStyle=ink;g.fillRect(i,-4,3,9)}
   p('M75 -8H84V8H75Z',black,ink,3);l('M81 -5V5',gold,2.5);
   g.save();g.translate(-shot*5,0);
   p('M23 7L56 5L50 21L33 26H22L31 16H24Z',dark);
   f('M28 23L48 17L44 20Z',edge);
   l('M36 15L46 12',gold,2.5);
   p('M-6 -8L3 -15H49L58 -12L62 -7V7L56 12H23L15 16H4L-5 8Z',steel,ink,4.8);
   f('M2 -12H49L56 -9L42 -8H16L9 -4Z',edge);
   f('M4 -13H34L27 -11H4Z',white);
   f('M5 5L16 1L28 8L58 5L53 10H22L16 13H3Z',black);
   p('M8 -8H24L20 2H6Z',gold,ink,2.7);
   l('M11 -6H21','#fffbdc',2.1);
   p('M27 -10H53L56 -6V3L51 7H24Z',ink,ink,1.5);
   for(let i=0;i<4;i++){
    g.save();g.translate(29+i*6.3,0);
    f('M0 -8H4L2 5H-2Z',gold);l('M1 -7L0 1','#fff9cb',2.1);g.restore()
   }
   flare(39,-2,19,gold,lit*.5+shot*.5);
   p('M55 -12H62L66 -8V6L62 10H54L57 3V-6Z',dark,ink,3);
   f('M57 -10H61L64 -6H59Z',lilac);l('M62 1V6',edge);
   g.restore()
  }else if(kind==='pulse'){
   g.save();g.translate(barrelLength(kind,shot)-84,0);
   for(const [z,y] of Array.from({length:6},(_,i)=>[Math.sin(spin+i*Math.PI/3),13*Math.cos(spin+i*Math.PI/3)]).sort((a,b)=>a[0]-b[0])){
    g.save();g.translate(0,y);
    p('M19 -3.6H84V3.6H19Z',z>0?edge:steel,ink,2);
    l('M30 -1H82',z>.42?white:lilac,1.5);g.restore()
   }
   for(let x of [40,68]){g.save();g.translate(x,0);p('M0 -20H9V20H0Z',dark,ink,2.5);l('M4 -17V-6',lilac,3);l('M5 0V11',teal,2);g.restore()}
   p('M-6 -14L3 -23H24L35 -16V17L25 24H2L-6 14Z',steel);
   f('M-2 -13L6 -20H24L30 -14Z',lilac);
   for(let i=0;i<3;i++){g.save();g.translate(10+i*7,0);l('M0 10V20',gold,4);g.restore()}
   l('M12 -6H25',teal,4);g.restore()
  }else{
   g.save();g.translate(barrelLength(kind,shot)-121,0);
   p('M-8 -25L6 -34H34L53 -20H76V20H53L34 34H6L-8 25Z',steel,ink,5);
   f('M-4 -22L7 -30H31L43 -22Z',lilac);f('M0 16H43L31 30H6Z',dark);
   p('M29 -15H105V15H29Z',edge);l('M40 -8H92',lilac,4);l('M36 9H93',dark,5);
   p('M88 -23H112L121 -17V17L112 23H88Z',dark,ink,4);
   l('M93 -17V17',gold,4);l('M115 -12V12',ink,6);
   p('M5 -18H41L50 -12V12L41 18H5Z',dark);
   for(let j=0;j<3;j++){g.save();g.translate(19+9*j,0);l('M-3 8L3 -8',gold,4);g.restore()}
   if(rig.drive==='tank')l('M7 24H32',gold,4);
   g.restore()
  }
  hub(0,0,11,c);
  if(shot>0){
   const nose=barrelLength(kind,shot);flare(nose,0,29,c,shot);g.translate(nose,0);g.scale(.5+shot,shot);
   f('M-7 0L-2 -3L0 -12L2 -3L11 0L2 3L0 12L-2 3Z',white)
  }
  g.restore()
 }
 function arm(g,kind,side,t,shot=0,move=0,steps=0){
  if(!kind||kind==='none')return;
  g.save();g.scale(axis(side),1);
  const {p,l,f,ring,flare,hub,link}=kit(g);
  const c=toolColor(kind);
  const pose=toolPose(kind,side,t,shot,move,steps);
  const {b,end,angle,base}=pose;
  const far=profile()&&side===facing(),near=profile()&&!far;
  // A side-mounted rotary bearing and a recessed pin replace the
  // front-view pauldrons when the cabin turns to profile.
  if(far){
   // The far shoulder is seated behind the metal nose plate. Only the
   // root of the upper strut passes under the panel, never the weapon.
   g.save();
   g.clip(behindPlate[rig.armor],'evenodd');
   link(b,base,16,c);
   if(use.limbs[side]?.shift)hub(base.x,base.y,15,c);
   g.restore()
  }else link(base,b,19,c);
  link(b,end,far?17:20,c);
  g.save();g.translate(base.x,base.y);
  if(near&&rig.armor!=='plain'){
   hullSocket(g,rig.armor,c)
  }else if(near){
   g.scale(facing(),1);
   ring(0,0,36,dark,ink,5);
   f('M-34 -4Q-30 -30 -4 -34L13 -31L-8 -25L-26 -12L-30 6Z',lilac);
   f('M-13 31L9 23L28 10L32 -3L32 10L18 29L4 33Z',edge);
   ring(0,0,25,black,ink,4);
   p('M-1 -18H12L4 -4H17L-8 20L-3 5H-15Z',teal,ink,3);
   l('M-12 30L1 32L14 28',c,3.8);
   l('M18 -21L23 -15',c,3.2)
  }else if(!far){
   g.rotate(.08);
   p('M-21 -20L-6 -36L29 -33L53 -10L48 12L19 25L-15 18Z',steel,ink,6);
   f('M-16 -20L-4 -32L26 -29L42 -14L11 -18Z',lilac);
   f('M-11 -22L-3 -30L18 -28L10 -24Z',white);
   f('M-14 6L12 13L48 -4L45 10L18 21L-12 15Z',dark);
   l('M14 3L39 -7',ink,10);l('M14 3L39 -7',c,4);hub(0,0,13,c)
  }
  g.restore();
  g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.x-end.x,end.y-b.y));
  const length=Math.hypot(end.x-b.x,end.y-b.y);
  g.scale(far?.89:1,Math.min(1.18,length/90));
  p('M-17 11L-26 33L-20 72L-12 83H15L24 71L28 29L14 12Z',steel,ink,5);
  f('M-21 32L-12 15L15 17L21 28L0 37Z',lilac);
  f('M-20 34L-12 43L-9 71L-16 66Z',edge);
  f('M-9 44L4 39L22 31L17 69L3 76L-6 70Z',dark);
  l('M-3 49L15 42M-2 57L14 51',c,3);
  if(kind!=='sword')p('M-21 68L0 76L21 68V81L0 90L-21 81Z',dark,ink,3);
  g.restore();hub(b.x,b.y,far?16:19,c);
  if(kind!=='sword')hub(end.x,end.y,far?14:16,c);
  g.translate(end.x,end.y);g.rotate(angle);
  if(kind==='sword'){
   // One solid blade. The luminous cutting edge is inset into a bevel,
   // with a separate power cell behind the crossguard.
   const hot=pose.active, pulse=.52+.15*Math.sin(t*5)+.33*hot;
   const edgeLight=g.createLinearGradient(0,36,0,252);
   edgeLight.addColorStop(0,'#9627be');edgeLight.addColorStop(.36,'#ff36b3');
   edgeLight.addColorStop(.82,'#ff85dd');edgeLight.addColorStop(1,'#fff2fc');
   const bevel=g.createLinearGradient(-35,0,33,0);
   bevel.addColorStop(0,'#ada2ff');bevel.addColorStop(.39,'#534c88');
   bevel.addColorStop(.56,'#282547');bevel.addColorStop(1,'#8b93dd');
   g.save();
   if(hot>.03){g.shadowColor='#f139cd';g.shadowBlur=10*hot}
   p('M-27 32L-35 65L-25 84L-26 146L-16 201L0 252L30 183L36 61L25 31Z',bevel,ink,6);
   g.restore();
   f('M-20 45L-26 65L-17 87L-17 138L-6 188L0 232L16 163L17 53Z','#211835');
   f('M-32 66L-23 41H-13L-21 68L-12 87L-13 131L-21 146L-21 83Z','#9a97ef');
   f('M-23 150L-14 139L0 201L0 235L-12 196Z','#827bbb');
   f('M15 55L30 43L32 68L26 179L0 245L2 181L9 142L6 103Z',edgeLight);
   f('M25 61L31 60L25 174L1 241L14 185Z','#fff4ff');
   f('M-12 53L9 56L-4 105L6 100L-7 154L-3 117L-12 121L-3 73L-15 85Z','#64fbff');
   f('M-7 57L5 57L-6 89L-2 68L-11 77Z','#f5ffff');
   l('M-19 148L-12 184L2 216','#6dffff',3);
   for(let i=0;i<3;i++)l('M-15 '+(94+8*i)+'l4 -3','#ed49c8',2.5);
   // The guard is bolted directly to the forearm's tapered armour.
   p('M-21 -31L0 -23L21 -31L19 19L29 39L18 57L0 67L-17 60L-29 42L-18 20Z',steel,ink,5);
   f('M-17 -24L-9 -20L-11 20L-23 39L-15 51L-10 43L-15 39L-8 22L-8 -14Z',lilac);
   f('M-7 -16L0 -13L16 -20L14 19L24 40L0 62L-12 48L-15 34L-7 19Z',dark);
   l('M-13 -13L0 -8L13 -13',ink,5);
   l('M-10 -12L0 -8L10 -12',c,2.6);
   l('M0 -1V18',ink,10);l('M0 -1V17',c,4);
   for(const j of [-1,1]){
    g.save();g.scale(j,1);
    p('M9 23L33 5L51 4L40 27L19 44L7 39Z',steel,ink,5);
    f('M13 25L34 9L43 8L35 16L21 26Z',lilac);
    l('M19 35L35 23L40 15',j>0?'#ff59b8':'#6bfffa',4);
    g.restore()
   }
   p('M-16 22L0 13L16 22V42L0 53L-16 42Z','#29233e',ink,4);
   p('M0 19L11 29V38L0 46L-11 38V29Z','#120d29','#fc4db3',3);
   f('M0 24L6 33L0 42L-6 33Z','#c7ffff');flare(0,33,24,'#ff68d5',pulse*.62)
  }else if(kind==='beam'||kind==='coil'){
   const coil=kind==='coil';
   p('M-19 -10H16L23 8L17 43L10 53H-12L-24 28Z',steel);
   f('M-19 4L-11 -7H-5V38L-14 35Z',lilac);
   if(coil){
    p('M-13 22H13V60H-13Z',dark);
    for(let i=0;i<4;i++){g.save();g.translate(0,24+i*9);l('M-18 0H18',ink,10);l('M-16 -1H16','#ff9651',5);l('M-9 -2H-3',white,2);g.restore()}
    ring(0,63,13,c,ink,4);ring(0,63,7,white,null);
    const charge=use.discharge?.q||use.charge;
   if(charge>0){flare(0,72,42,c,.9);ring(0,76,7+charge*14,c,white,2);l('M-17 25L-27 41L-19 47L-22 56L0 76',white,2.4)}
   }else{
    p('M-13 25H13L18 66H-18Z',dark);
    l('M0 29V65',c,10);l('M0 33V70',white,3);
    for(const d of [-1,1]){g.save();g.scale(d,1);p('M9 23L25 14L27 47L16 73L9 54Z',edge,ink,3);l('M19 30L17 54',c,3);g.restore()}
   }
   hub(0,3,14,c)
  }else{
   const grab=kind==='grab';
   g.scale(1.32,1.32);
   p('M-20 -10L-10 -21H11L20 -10V10L10 17H-10L-21 9Z',steel);
   for(const j of [-1,1]){
    g.save();g.scale(j,1);g.translate(9,7);g.rotate(-.25+((grab?.46:.48)*pose.active));
    p('M-5 -3L12 -4L24 12L18 33L1 44L6 22L-1 12Z',grab?steel:edge,ink,4);
    f('M9 1L20 14L17 24L15 13L3 3Z',lilac);
    f('M14 30L5 38L10 22L5 12L13 15Z',c);
    if(grab){l('M5 5L13 12',c,3)}g.restore()
   }
   if(grab){p('M-7 12H7L0 38Z',c);l('M-16 -9H16',c,4)}
   hub(0,0,13,c)
  }
  g.restore()
 }
 return {turret,arm}
})();
function drawTurret(g,kind,m,t,shot){teslaGuns.turret(g,kind,m,t,shot)}
function drawLimb(g,kind,side,t,shot,move,steps){teslaGuns.arm(g,kind,side,t,shot,move,steps)}
let spin=0;
function toolColor(k){return ({sword:'#ff59c5',beam:'#ff525f',coil:'#47ecff',grab:'#62ffe1',fist:'#ffd160'})[k]}
function axis(side){return profile()?facing():facing()===2?-side:side}
// Two rigid links per side, measured from the shoulder pin to the elbow
// and from the elbow to the tool axis. All orientations use the same parts.
const upperLink=104,lowerLink=112;
const mixArm=(a,b,q)=>a+(b-a)*q;
const armTurn=a=>Math.atan2(sin(a),cos(a));
function armMount(side){
 const dir=facing(),profile=Math.abs(dir)===1,near=profile&&side===-dir;
 const base=near?{x:-27,y:9}:profile?{x:67,y:43}:{x:114,y:-15};
 return {base,near,far:profile&&!near,fac:axis(side)}
}
function joints(base,A,B){
 const b={x:base.x+upperLink*cos(A),y:base.y+upperLink*sin(A)};
 return {b,end:{x:b.x+lowerLink*cos(B),y:b.y+lowerLink*sin(B)}}
}
// A short melee tool still has to reach the other side. Turn only for
// blows beyond its physical reach, and lock the socket during the swing.
function faceArm(side,a,distance=Infinity,reach=165){
 const dir=driveFacing(),x=cos(a),out=abs(dir)===1?dir:dir===2?-side:side;
 use.cabin=out*x<-.58&&distance>reach?Math.sign(x):dir;
 use.hold=.17
}
function foldArm(r,w){
 return [
  w+Math.acos((upperLink**2+r*r-lowerLink**2)/(2*r*upperLink)),
  w-Math.acos((lowerLink**2+r*r-upperLink**2)/(2*r*lowerLink))
 ]
}
function idleAngles(kind,m,t,stride){
 if(p?.parked)return [1.12,.75,.49];
 let A=1.30+.06*stride+.018*sin(2.7*t),B=1.205-.14*stride+.025*sin(2.7*t+.3);
 let tip=kind==='beam'||kind==='coil'?.93:1.38;
 if(m.near){
  A=1.10+.051*stride+.017*sin(2.7*t);
  B=.048-.041*stride+.012*sin(2.7*t+.35);
  tip=kind==='beam'||kind==='coil'?.10:.23
 }else if(m.far){
  // Keep the second tool clear of a raised blade. An empty near
  // socket leaves the same space below the far arm.
  const other=m.fac===1?rig.left:rig.right;
  const low=other==='sword'||other==='none';
  A=(low?.88:-.12)+.04*stride+.014*sin(2.7*t+.55);
  B=(low?-.28:-.53)-.052*stride;
  tip=(kind==='beam'||kind==='coil'?.035:.14)+(low?.07:0)
 }
 return [A,B,tip+(m.near||m.far?.043:.09)*stride]
}
function gunAngles(m){
 // Solve the wrist in shoulder space, then point the actual barrel at
 // the cursor. The elbow folds more for nearby targets. No hull test.
 const tx=m.fac*use.target.x,ty=use.target.y;
 const dx=tx-m.base.x,dy=ty-m.base.y,d=hypot(dx,dy);
 const r=111+67*d*d/(d*d+290*290);
 const angle=use.bearing??Math.atan2(dy,dx);
 const bias=.14+1.62/(1+(d/155)**3);
 const w=angle+bias;
 const [A,B]=foldArm(r,w);
 const end=joints(m.base,A,B).end;
 const tip=Math.atan2(ty-end.y,tx-end.x);
 return [A,B,tip]
}
// Angles are measured in the local outward-facing half-plane of the arm.
// Both guards are expressed in the same space, including mirrored views.
const swordLength=252;
const easeCut=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const mixBlade=(a,b,t)=>a.map((v,i)=>v+armTurn(b[i]-v)*t);
// The sword has only two degrees of freedom. Its tang, blade, impact
// segment and trail all continue straight along the elbow-to-guard link.
function swordRest(m,t,stride){
 if(p?.parked)return [1.12,-1.36];
 const drift=.025*sin(2.7*t)+.042*stride;
 if(m.near)return [.98+drift,-.86+drift];
 if(m.far)return [-.14+drift,-.90+drift];
 return [1.27+drift,-.83+drift]
}
function swordGeometry(m,angles,active){
 return armGeometry(m,'sword',angles,active)
}
function swordJoints(m,theta,lead=0){
 // Aim the whole shoulder-to-tip vector along the arc. Raise a bent
 // elbow on the way up, then extend through the low part of the cut.
 const bend=(m.near?1.34:m.far?1.51:1.75)-.53*sin(theta)+lead;
 const reach=lowerLink+swordLength;
 const forearm=theta-Math.atan2(upperLink*sin(bend),reach+upperLink*cos(bend));
 return [forearm+bend,forearm]
}
function cutPose(m,a,q){
 return swordJoints(m,mixArm(a.start,a.finish,q)+a.rotate,.08*a.direction*sin(q*Math.PI))
}
// Poses live in the mech's unmirrored coordinate system. Sprite directions
// are only a projection. Changing weapon slots cannot move a joint.
function localArmAngles(world,fac){
 return fac===1?world.slice():world.map(a=>Math.PI-a)
}
function makeArm(kind,side,t,move,steps){
 const m=armMount(side),stride=rig.drive==='legs'?sin(steps)*min(1,abs(move))*side:0;
 const rest=kind==='sword'?swordRest(m,t,stride):idleAngles(kind,m,t,stride);
 return {kind,dir:facing(),x:m.fac*m.base.x,y:m.base.y,angles:localArmAngles(rest,m.fac),
         mode:'rest',clock:0,grip:0}
}
function armGeometry(m,kind,angles,active){
 const {base,fac}=m,[A,B]=angles,{b,end}=joints(base,A,B);
 const tip=kind==='sword'?B:angles[2];
 const dx=fac*cos(tip),dy=sin(tip);
 const len=({fist:65,coil:76,beam:70,grab:60,sword:swordLength})[kind]||0;
 return {base,b,end,angle:tip-Math.PI/2,active,dx,dy,x:fac*end.x+len*dx,y:end.y+len*dy}
}
function toolPose(kind,side,t,k,move,steps){
 const arm=use.limbs?.[side];
 if(arm?.pose&&arm.kind===kind&&arm.dir===facing())return arm.pose;
 const m=armMount(side),rest=makeArm(kind,side,t,move||0,steps||0);
 return armGeometry(m,kind,localArmAngles(rest.angles,m.fac),0)
}
// Move through the short arc, keeping the previous angle when the goal
// crosses the -pi/pi seam. The time envelope runs once per action.
function followAngles(arm,goal,dt,duration){
 const f=duration?easeCut(arm.clock/duration):1;
 const last=duration?easeCut((arm.clock-dt)/duration):0;
 const mix=f===1?1:(f-last)/(1-last);
 const tracking=arm.mode==='track',rate=tracking?16:12;
 for(let i=0;i<goal.length;i++){
  const delta=armTurn(goal[i]-arm.angles[i]),cap=(i===2?rate*1.25:rate)*dt;
  arm.angles[i]+=clamp(delta*mix,-cap,cap)
 }
}
function tickArms(dt,battle){
 const u=use,move=(battle?p.move:travel)||0,steps=(battle?p.driveStep:step)||0;
 const stride=rig.drive==='legs'?sin(steps)*min(1,abs(move)):0;
 for(const side of [-1,1]){
  const kind=side<0?rig.left:rig.right;
  if(!kind||kind==='none'){delete u.limbs[side];continue}
  let arm=u.limbs[side];
  if(arm?.kind!==kind)arm=u.limbs[side]=makeArm(kind,side,time,move,steps);
  const m=armMount(side),fac=m.fac,chosen=u.side===side&&slot!==3;
  const carrying=cargo?.side===side;
  const blade=chosen&&kind==='sword'&&u.blade;
  const punching=chosen&&kind==='fist'&&u.swing;
  const tracking=chosen&&u.target&&(u.tracking||carrying)&&kind!=='sword';
  const mode=blade?'cut':punching?'punch':tracking?'track':carrying?'carry':'rest';
  const turned=arm.dir!==facing();
  if(turned){
   arm.dir=facing();
   arm.shift={x:arm.x,y:arm.y,clock:0};
  }
  if(mode!==arm.mode||turned){arm.mode=mode;arm.clock=0}
  arm.clock+=dt;
  const windup=(blade?cutBegin:.092)/(stats.rate/4);
  if(arm.shift){
   // If a strike starts mid-turn, carry the pin along its existing arc.
   const slide=arm.shift;
   slide.clock+=dt;
   const untilStrike=windup-(blade||punching?u.swing.age/(stats.rate/4):0);
   const goalTime=blade||punching?min(.146,slide.clock+untilStrike):.146;
   slide.duration=min(slide.duration||.146,goalTime);
   const q=slide.duration<=0?1:easeCut(slide.clock/slide.duration);
   arm.x=mixArm(arm.shift.x,fac*m.base.x,q);arm.y=mixArm(arm.shift.y,m.base.y,q);
   if(q===1)arm.shift=null
  }else{arm.x=fac*m.base.x;arm.y=m.base.y}
  m.base={x:fac*arm.x,y:arm.y};
  let goal;
  if(blade)goal=u.blade;
  else if(punching){
   const w=Math.atan2(310*sin(u.a)-arm.y,fac*(310*cos(u.a)-arm.x));
   const [U,V]=foldArm(102+96*u.push,w);
   goal=[U,V,w]
  }else if(tracking)goal=gunAngles(m);
  else if(carrying)goal=[1.11,-.48,-.17];
  else goal=kind==='sword'?swordRest(m,time,side*stride):idleAngles(kind,m,time,side*stride);
  const wanted=localArmAngles(goal,fac);
  if(blade)arm.angles=wanted;
  else if(punching){
   const f=easeCut(u.swing.age/.092),prev=easeCut((u.swing.age-dt*stats.rate/4)/.092);
   arm.angles=mixBlade(arm.angles,wanted,f>=1?1:(f-prev)/(1-prev))
  }else followAngles(arm,wanted,dt,tracking?.115:kind==='sword'?.235:.185);
  const angles=localArmAngles(arm.angles,fac);
  arm.ready=false;
  if(tracking){
   // Track from the actual moving wrist. Do not fire through the back
   // of the barrel when the cursor passes directly over the hand.
   const end=joints(m.base,angles[0],angles[1]).end;
   const dx=u.target.x-fac*end.x,dy=u.target.y-end.y;
   const tip=Math.atan2(dy,dx),prev=arm.lastTip??arm.angles[2];
   const err=armTurn(tip-prev),limit=23*dt;
   arm.angles[2]=prev+clamp(err,-limit,limit);
   angles[2]=fac===1?arm.angles[2]:Math.PI-arm.angles[2];
   arm.ready=abs(err)<=limit+.00001&&hypot(dx,dy)>=(kind==='coil'?76:kind==='beam'?70:0)
  }
  arm.lastTip=arm.angles[arm.angles.length-1];
  const grip=carrying&&!cargo.pull?1:punching?easeCut((u.swing.age-.04)/.085)*(1-easeCut((u.swing.age-.245)/.12)):0;
  arm.grip+=clamp(grip-arm.grip,-11*dt,16*dt);
  arm.pose=armGeometry(m,kind,angles,kind==='fist'||kind==='grab'?arm.grip:chosen?u.power:0)
 }
}

const tau=Math.PI*2,{hypot,cos,sin,abs,min,max,round}=Math,clamp=(v,a,b)=>min(b,max(a,v));
const bare=['none','Нет',0,0,0,0,'Свободное крепление. Здесь можно поставить сменную руку.'];
const fist=['fist','Клешня',14,-6,4,-3,'Бьёт вблизи. Наведи на ящик или баллон и нажми, чтобы подобрать. Повторное нажатие ставит предмет.'];
const leftList=[bare,fist,
 ['sword','Экзо-меч',6,4,1,3,'Удерживай огонь для серии широких рубящих взмахов в сторону прицела.'],
 ['beam','Лучевая пушка',-6,11,-2,10,'Непрерывный луч из левой руки. Веди его за целью, удерживая огонь.']];
const grabCooldown=3;
const rightList=[bare,fist,
 ['grab','Захват',10,-7,3,-3,'Нажми на дрона, ящик или баллон, чтобы притянуть. Нажми ещё раз для броска. Перезарядка — '+grabCooldown+' с.'],
 ['coil','Тесла-пушка',-4,9,-1,7,'Зажми от 0,2 с и отпусти. Заряженная сфера оглушает дрона до 1,6 с.']];
let slot=3;
const parts=[
 ['drive','Передвижение','drive',[
 ['base','Базовые турбины',0,0,0,0,'Два маневровых двигателя. Стандартная платформа Теслы первого уровня.'],
 ['legs','Меха-ноги',20,-8,5,-4,'Поступь меха. Средняя защита с небольшой потерей скорости.'],
 ['tank','Гусеницы танка',60,-44,14,-13,'Самое тяжёлое шасси. Выдерживает больше попаданий, но медленно разгоняется.'],
 ['boost','Улучшенные турбины',-12,48,-3,12,'Центральная турбина разгоняет платформу. Ради неё пришлось облегчить корпус.']]],
 ['left','Левая рука','limb',leftList],['right','Правая рука','limb',rightList],
 ['gun','Третья рука','turret',[
 ['laser','Лазер',0,0,0,0,'Золотой луч из верхнего орудия. Удерживай огонь для серии выстрелов.'],
 ['pulse','Миниган',-8,16,-2,34,'Удерживай огонь. Блок стволов раскручивается и выпускает поток пуль.'],
 ['rail','Танковое дуло',17,-19,4,-32,'Тяжёлый снаряд взрывается при попадании. Гусеницы дают +30% урона.']]],
 ['armor','Корпус','armor',[
 ['plain','Стандартный',0,0,0,0,'Стеклянный купол и универсальная рама. Базовые характеристики.'],
 ['light','Облегчённый',-14,29,-4,14,'Узкая кабина. Выше скорость и темп атак, меньше брони и здоровья.'],
 ['reinforced','Бронированный',39,-24,11,-10,'Прочная рубка. Больше брони и здоровья, ниже скорость и темп атак.']]]
];
const maxHullHP=225;
const baseline=[120,214,14,100];
let config={},pilot=false,moving=false,sel=0,rig={},stats={},time=0,inFight=true,shot=0,engage=false,tapTime=0,swap=0,step=0;
function fitted(id){return config.modules.includes(id)}
function calculate(cfg){
 const s=baseline.slice(),model={};
 for(let [key,,,arr] of parts){const mod=arr[cfg[key]];model[key]=mod[0];for(let i=0;i<4;i++)s[i]+=mod[2+i]}
 return {model,hp:min(maxHullHP,s[0]),speed:s[1],armor:clamp(s[2],0,70),rate:round(max(25,s[3])*4)/100}
}
let use={},cargo=null,props=[],movingObjects=[],flashNote='',noteUntil=0;
function cleanUse(){return {limbs:{},a:0,side:0,hold:0,power:0,push:0,charging:0,charge:0,wait:0,down:false,sign:1,roll:0}}
use=cleanUse();
function cancelUse(reset=false){
 const old=use;
 use=cleanUse();
 if(!reset){use.limbs=old.limbs;use.roll=old.roll}
 tapTime=tapBattle=0;engage=pressed=aim.down=false;fireTime=0;fireFlash=null;
}
function targetInReach(x,y,reach,onlyProps){
 let best=Infinity,result=null;
 for(const d of (onlyProps?props:props.concat(drones))){
  if(!d.liftable||d.hp<=0||d===cargo||d.flying||d.hide||hypot(d.x-p.x,d.y-p.y)>reach)continue;
  const q=hypot(d.x-x,d.y-y);
  if(q<best&&q<max(46,d.r+18)){result=d;best=q}
 }
 return result
}
function handTip(side){
 const kind=side<0?rig.left:rig.right;
 const a=toolPose(kind,side,time,0,p.move,p.driveStep),o=weight(p.driveStep,p.move);
 return {x:p.x+(a.x+o.x)*S,y:p.y+(a.y+o.y)*S,dx:a.dx,dy:a.dy}
}
// The timer belongs to this battle, independent of the equipped slot.
function grabRemaining(){
 const remaining=p.grabReadyAt-elapsed;
 return remaining>1e-8?remaining:0
}
function releaseCargo(){
 const d=cargo;
 cargo=null;
 if(!d.basic){p.grabReadyAt=elapsed+grabCooldown;noteUntil=0}
 return d
}
function handleGrab(side,x,y){
 if(cargo){
  if(cargo.side!==side){say('Переключись на руку с грузом');return}
  if(cargo.pull){say('Подожди, пока цель подтянется');return}
  const d=releaseCargo();
  const a=Math.atan2(y-d.y,x-d.x);
  if(d.basic){d.x=clamp(d.x+30*cos(a),A.x+d.r,A.x+A.w-d.r);d.y=clamp(d.y+30*sin(a),A.y+d.r,A.y+A.h-d.r);tone(156,68,.1);return}
  d.flying=true;d.dx=965*cos(a);d.dy=965*sin(a);movingObjects.push(d);
  tone(116,580,.16);return
 }
 const basic=rig[side<0?'left':'right']==='fist';
 if(!basic&&grabRemaining())return;
 const d=targetInReach(x,y,basic?150:540,basic);
 if(!d){say(basic?'Подойди ближе к предмету':'Выбери обычного врага или предмет');return}
 noteUntil=0;cargo=d;d.side=side;d.basic=basic;d.pull=true;tone(710,145,.21)
}
function segmentDistance(d,x,y,X,Y){
 const u=X-x,v=Y-y,t=clamp(((d.x-x)*u+(d.y-y)*v)/(u*u+v*v||1),0,1);
 return hypot(d.x-x-u*t,d.y-y-v*t)
}
const cutBegin=.112,cutDuration=.197,cutEnd=cutBegin+cutDuration;
function bladeAction(dt,on,dir,battle,distance){
 const u=use, stride=rig.drive!=='legs'?0:-(battle?sin(p.driveStep)*abs(p.move):sin(step)*abs(travel));
 const prev=u.swing;
 if(on&&(!prev||prev.age>=.468)){
  const lastArm=u.limbs[-1];
  faceArm(-1,dir,distance,285);
  const m=armMount(-1),r=max(distance,220);
  const aim=Math.atan2(r*sin(dir)-m.base.y,m.fac*r*cos(dir)-m.base.x);
  const local=clamp(aim,-.86,.86),rotate=aim-local;
  const center=local+(m.near?-.13:.035);
  const upper=clamp(center-1.27,-2.14,-.24),lower=clamp(center+1.33,.24,2.2);
  const from=lastArm?.kind==='sword'?localArmAngles(lastArm.angles,m.fac):swordRest(m,time,stride);
  // Start at the nearer guard when aiming across the body. Held attacks
  // keep their alternating direction and the same strike timing.
  function windupCost(edge){
   const [arm,blade]=swordJoints(m,edge+rotate);
   return abs(armTurn(blade-from[1]))+.24*abs(armTurn(arm-from[0]))
  }
  const down=prev?prev.direction<0:windupCost(upper)<=windupCost(lower)+.12;
  u.sign=down?-1:1;
  u.swing={age:0,hit:new Set(),a:dir,from,rotate,
   start:down?upper:lower,finish:down?lower:upper,direction:down?1:-1,progress:0};
  tone(260,470,.085,'triangle',.034)
 }
 const a=u.swing;
 if(!a){
  if((u.hold-=dt)<=0)u.cabin=null;
  return
 }
 u.hold=.12;
 const m=armMount(-1),last=a.age;
 a.age+=dt*(stats.rate/4);
 const q=easeCut((a.age-cutBegin)/cutDuration);
 if(last<cutBegin&&a.age>=cutBegin)tone(1040,120,.174,'triangle',.063);
 if(a.age<cutBegin){
  const f=a.age/cutBegin;
  // A side guard may have to travel almost half a turn. Spread the
  // wind-up over the same time with a gentler peak angular speed.
  const wind=profile()?(f<.2?3.125*f*f:f>.8?1-3.125*(1-f)**2:1.25*f-.125):easeCut(f);
  u.blade=mixBlade(a.from,cutPose(m,a,0),wind);
  u.blade[0]+=.09*sin(Math.PI*f)**2
 }else if(a.age<cutEnd)u.blade=cutPose(m,a,q);
 else {
  const v=easeCut((a.age-cutEnd)/.16);
  const pose=cutPose(m,a,1);
  pose[0]+=.055*v;
  pose[1]+=a.direction*(.048*sin(Math.PI*v)-.10*v);
  if(!on&&a.age>=.341&&!a.returning)a.returning={time:a.age,from:pose};
  if(a.returning){
   const r=(a.age-a.returning.time)/.236;
   const prevR=easeCut((last-a.returning.time)/.236);
   u.blade=mixBlade(u.blade||a.returning.from,swordRest(m,time,stride),r>=1?1:(easeCut(r)-prevR)/(1-prevR));
   if(r>=1){u.swing=null;u.blade=null;u.power=0;return}
  }else u.blade=pose
 }
 u.power=easeCut(a.age/cutBegin)*(1-easeCut((a.age-cutEnd)/.13));
 u.a=Math.atan2(sin(u.blade[1]),m.fac*cos(u.blade[1]));
 if(battle&&q>a.progress){
  // Subdivide the swept blade even on a slow frame. One hit per target.
  const o=weight(p.driveStep,p.move),ox=p.x+o.x*S,oy=p.y+o.y*S;
  const n=Math.ceil((q-a.progress)*abs(a.finish-a.start)/.075);
  for(let i=0;i<=n;i++){
   const k=mixArm(a.progress,q,i/n),pt=swordGeometry(m,cutPose(m,a,k),1);
   const wx=ox+pt.end.x*m.fac*S,wy=oy+pt.end.y*S;
   const x=ox+pt.x*S,y=oy+pt.y*S;
   for(const d of drones){
    if(d===cargo||d.hp<=0||a.hit.has(d))continue;
    const along=(d.x-p.x)*cos(a.a)+(d.y-p.y)*sin(a.a);
    const close=along>0&&segmentDistance(d,p.x,p.y,wx,wy)<d.r+7;
    if(!close&&segmentDistance(d,wx,wy,x,y)>d.r+22*S)continue;
    a.hit.add(d);hit(d,43,toolColor('sword'))
   }
  }
 }
 a.progress=q
}
function bladeTrail(g,battle,a){
 const end=a.progress,begin=easeCut((a.age-cutBegin-.099)/cutDuration);
 if(end-begin<.003)return;
 const m=armMount(-1),scale=battle?S:1;
 const o=battle?weight(p.driveStep,p.move):weight(step,travel);
 g.save();
 g.translate((battle?p.x:0)+o.x*scale,(battle?p.y:0)+o.y*scale);
 g.scale(scale,scale);
 const path=[];
 for(let i=0;i<=28;i++){
  const t=i/28,cut=cutPose(m,a,mixArm(begin,end,t));
  // Follow the tip as the arm decelerates after contact.
  const angles=a.age>cutEnd?mixBlade(cut,use.blade,t*t*t):cut;
  path.push({...swordGeometry(m,angles,1),t})
 }
 const tail=path[0],head=path[path.length-1];
 const ramp=g.createLinearGradient(tail.x,tail.y,head.x,head.y);
 ramp.addColorStop(0,'#6924ff00');ramp.addColorStop(.42,'#c527fa59');
 ramp.addColorStop(.87,'#ff49c19b');ramp.addColorStop(1,'#ffb8eea0');
 // Ribbons narrow to nothing behind the tip, following the actual cut.
 function ribbon(edge,width,color){
  g.beginPath();
  for(let i=0;i<path.length;i++){
   const p=path[i],r=edge*p.t;
   g.lineTo(p.x-p.dx*r,p.y-p.dy*r)
  }
  for(let i=path.length-1;i>=0;i--){
   const p=path[i],r=(edge+width)*p.t;
   g.lineTo(p.x-p.dx*r,p.y-p.dy*r)
  }
  g.closePath();g.fillStyle=color;g.fill()
 }
 g.globalAlpha=1-easeCut((a.age-cutEnd)/.097);
 ribbon(0,123,ramp);ribbon(0,15,'#ff3da6c9');ribbon(0,6,'#fff5ff');
 ribbon(26,6,'#ff88eeee');ribbon(98,4,'#65fffbd2');
 g.restore()
}
function sideAction(dt,on,x,y,battle){
 const u=use,side=slot===1?-1:1,kind=rig[side<0?'left':'right'];
 const start=on&&!u.down,release=!on&&u.down;
 u.down=on;u.wait-=dt;u.laser=null;
 if(u.tail&&(u.tail.t-=dt)<=0)u.tail=null;
 u.roll=clamp(u.roll+(slot===3&&on?dt*3:-dt*2),0,1);spin+=dt*u.roll*24;
 if(slot===3){tickArms(dt,battle);return}
 const X=battle?p.x:0,Y=battle?p.y:0,dir=Math.atan2(y-Y,x-X);
 u.side=side;
 const distance=hypot(x-X,y-Y)/(battle?S:1);
 if(kind==='sword'){bladeAction(dt,on,dir,battle,distance);tickArms(dt,battle);return}
 u.a=dir;
 // Preserve quick taps until the real barrel can line up. Shots queued
 // during a turn remember their own target, including after release.
 if(kind==='beam'&&start)u.tap={x,y,life:.27};
 if(kind==='coil'&&release&&u.charging>=.195)u.discharge={x,y,q:u.charge,life:.27};
 if(on&&u.tap)Object.assign(u.tap,{x,y});
 const pending=u.discharge||u.tap;
 if(pending){
  x=pending.x;y=pending.y;
  if((pending.life-=dt)<0&&!on)u.tap=u.discharge=null
 }
 const bob=battle?weight(p.driveStep,p.move):weight(step,travel),unit=battle?S:1;
 u.target={x:(x-X)/unit-bob.x,y:(y-Y)/unit-bob.y};
 const boost=stats.rate/4, heldHere=cargo&&cargo.side===side;
 if(start&&battle&&(kind==='grab'||kind==='fist'&&(heldHere||targetInReach(x,y,150,true)))){
  handleGrab(side,x,y);u.consume=true;u.reach=.16
 }
 if(!on)u.consume=false;
 u.reach=max(0,(u.reach||0)-dt);
 u.tracking=!!(u.tap||u.discharge||u.reach||on&&(kind!=='fist'||u.consume));
 if(kind==='fist'&&!u.consume&&on&&!u.swing&&u.wait<=0&&!heldHere){
  u.sign=-u.sign;u.swing={age:0,hit:new Set(),a:dir};tone(170,88,.18,'triangle',.067)
 }
 const a=u.swing;
 u.push=0;
 if(a){
  a.age+=dt*boost;
  const q=clamp((a.age-.092)/.179,0,1);

  u.push=sin(q*Math.PI);
  u.power=clamp(min(a.age/.09,(.433-a.age)/.152),0,1);
  if(a.age>=.433){u.swing=null;u.wait=.035/boost}
 }else if(kind==='fist'&&!heldHere&&!u.consume)u.power=max(0,u.power-dt*6);
 else u.power=clamp(u.power+dt*(on||heldHere?13:-6),0,1);
 if(kind==='beam'||kind==='coil'||kind==='grab'){
  if(u.tracking||heldHere){
   if(kind!=='grab')u.power=1;
   // At the shoulder the bearing is undefined. Ease the elbow through
   // that singularity while the barrel keeps tracking the cursor.
   const m=armMount(side),dx=m.fac*u.target.x-m.base.x,dy=u.target.y-m.base.y;
   const angle=Math.atan2(dy,dx);
   const maxTurn=15*dt;
   u.bearing=u.bearing==null||hypot(dx,dy)>34?angle:
    u.bearing+clamp(armTurn(angle-u.bearing),-maxTurn,maxTurn)
  }
 }
 if(on||heldHere||a||release){
  const angle=a?a.a:u.a;
  if(kind==='fist'&&(!a||!a.locked)){faceArm(side,angle,distance);if(a)a.locked=true}
  if(a)u.a=a.a;
  u.hold=.17
 }else if((u.hold-=dt)<=0&&!u.power)u.cabin=null;
 tickArms(dt,battle);
 const ready=u.limbs[side]?.ready;
 const pt=battle?handTip(side):{...toolPose(kind,side,time,0,travel,step)};
 if(!battle){const o=weight(step,travel);pt.x+=o.x;pt.y+=o.y}
 const ang=Math.atan2(pt.dy,pt.dx);
 if(a&&battle&&a.age>=.092&&a.age<=.271){
  const r=65*S;
  const wx=pt.x-r*pt.dx,wy=pt.y-r*pt.dy;
  // The fist and inter-frame sweep all use the very same endpoints
  // as the drawing. Keep contact on the inside of a close-range punch.
  for(const d of drones){
   if(d===cargo||d.hp<=0||a.hit.has(d))continue;
   const dist=min(segmentDistance(d,wx,wy,pt.x,pt.y),
      a.prev?segmentDistance(d,a.prev.x,a.prev.y,pt.x,pt.y):Infinity);
   const close=segmentDistance(d,p.x,p.y,wx,wy)<d.r+8&&
    (d.x-p.x)*cos(a.a)+(d.y-p.y)*sin(a.a)>0;
   if(!close&&dist>d.r+34*S)continue;
   a.hit.add(d);hit(d,49,toolColor(kind));
   if(d.liftable){d.actor.kx=(d.actor.kx||0)+cos(u.a)*250;d.actor.ky=(d.actor.ky||0)+sin(u.a)*250;}tone(111,48,.14,'square',.025)
  }
  a.prev=pt
 }
 if(kind==='beam'&&(on||u.tap)&&(ready||u.beaming)){
  u.beaming=on;u.tap=null;
  const ca=cos(ang),sa=sin(ang),{len,target,part}=ray(pt.x,pt.y,ca,sa,4);
  u.laser={x:pt.x,y:pt.y,X:pt.x+ca*len,Y:pt.y+sa*len};u.tail={len,t:.049};
  if(u.wait<=0){u.wait=.08;tone(490,385,.095,'sine',.022);if(target)hit(target,6.5*boost,'#ff647f',true,part)}
 }
 if(!on)u.beaming=false;
 if(kind==='coil'){
  if(on){u.charging+=dt;u.charge=min(1,u.charging*boost);if(u.wait<=0){tone(225+u.charge*410,360+u.charge*420,.12,'sine',.033);u.wait=.1}}
  if(release){
   if(u.charging<.195&&battle)say('Удерживай огонь, чтобы накопить заряд');
   u.charge=u.charging=0
  }
  if(u.discharge&&ready){
   const q=u.discharge.q;u.discharge=null;
   const dx=cos(ang),dy=sin(ang);
   if(battle)projectiles.push({x:pt.x,y:pt.y,dx:dx*685,dy:dy*685,life:3,friendly:true,electric:q,dmg:round(11+21*q)});
   else bullets.push({x:pt.x,y:pt.y,dx,dy,age:0,electric:q});
   tone(1060,69,.22,'sawtooth',.042)
  }
 }
}
function electricity(g,x,y,r){
 const {O,glow,ink}=pens(g);
 glow(x,y,r*2.6,'#309effc0');O(x,y,r,'#3874df','#5ffeff',2);O(x,y,r*.52,'#efffff',null);
 g.beginPath();for(let i=0;i<=16;i++){
  const a=i*tau/16,v=r*(1.4+.35*sin(i*16+time*65));g.lineTo(x+v*cos(a),y+v*sin(a))
 }
 g.strokeStyle='#b0ffff';g.lineWidth=1.7;g.stroke()
}
function handFX(g,battle){
 const u=use,a=u.laser;
 if(a)beam(g,a.x,a.y,a.X,a.Y,'#ff295d',battle?4:7,.96);
 else if(u.tail&&slot===1&&rig.left==='beam'){
  const tip=battle?handTip(-1):toolPose('beam',-1,time,0,travel,step);
  const o=battle?{x:0,y:0}:weight(step,travel),x=tip.x+o.x,y=tip.y+o.y;
  beam(g,x,y,x+tip.dx*u.tail.len,y+tip.dy*u.tail.len,'#ff295d',battle?4:7,u.tail.t/.049)
 }
 if(u.swing&&slot===1&&rig.left==='sword')bladeTrail(g,battle,u.swing)
}
let view=0;
function driveFacing(){return inFight&&p?p.view:view}
function facing(){return pilot?view:use.cabin??driveFacing()}
function profile(){return Math.abs(facing())===1}
function pilotView(g,t,seat,turn,kick,pace,phase,armedView=null){
 if(seat&&p?.parked)return;
 const dir=armedView??facing();
 if(dir===0)return scientist(g,t,seat,turn,kick);
 const {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}=pens(g);
 const back=dir===2,grey='#a1afcf',sea='#54ceb9',aqua='#2c998f';
 g.save();if(!back&&!seat)g.scale(dir,1); // seated pilot inherits the shell transform
 if(seat)g.translate(0,1.4*sin(t*2.6));
 if(back){
  P('M-19 20H19V57H-19Z',sea);
  P('M-20 40L-46 54L-36 155L-38 171H38L36 155L46 54L20 40Z',white,ink,5);
  pair(()=>F('M37 80L29 157L34 161L35 155Z',grey));
  P('M-27 44L0 53L27 44L19 67H-19Z',grey,ink,3);
  P('M-19 80L0 70L19 80V104L0 116L-19 104Z',shadow,ink,3);
  bolt(0,93,.93,mint,null);
  L('M0 121V163',grey,2);
  P('M-38 159L38 159V174H-38Z',shadow);R(-10,164,20,5,mint)
 }else{
  P('M-20 17H16V57H-20Z',sea);
  P('M-21 39L20 48L31 70L23 147L25 170H-29L-36 69Z',white,ink,5);
  F('M-34 68L-17 74L-18 161L-26 165L-33 78Z',grey);
  P('M10 49L28 56L32 75L22 150L15 92Z','#18b9ce',ink,3);
  P('M-22 38L22 52L16 76L-16 55Z',grey,ink,3);
  P('M-29 155H25V173H-28Z',shadow);R(12,161,9,5,mint);
  if(seat){
   g.save();g.translate(-6,64);g.rotate(.16);
  P('M-17 -2L-6 -12L12 -6L17 42L48 26L59 47L9 77L-12 67Z',white);
  F('M-13 1L-3 6L-1 57L8 69L-9 64Z',grey);L('M-8 51L11 47',steel,3);
  P('M32 33L46 23L58 47L45 57Z',steel);L('M42 31L50 46',mint,3);
  P('M46 26L55 17L69 20L74 35L59 46Z',sea);g.restore()
  }
 }
 g.translate(0,-1+sin(2.6*t)-kick);g.rotate(-.02*kick);
 if(back){
  P('M-32 -31L-24 -39H24L32 -31V21L20 36H-20L-32 21Z',grad(0,-38,0,39,sea,aqua),ink,5);
  P('M-38 -23L-31 -28H31L38 -23V10L29 16H-29L-38 10Z',shadow);
  pair(()=>{P('M28 -29V-43H38V-29Z',grey);L('M25 -15V3M31 -13V1',steel,3)});
  P('M-19 -17H19V6H-19Z',steel,ink,3);L('M-12 -6H12',ink,7);L('M-9 -6H4',mint,2.5);
  L('M-16 19H16',aqua,4)
 }else{
  P('M-32 -26L-19 -39H25L32 -29V16L37 21L31 23V32L25 37H-15L-32 18Z',sea,ink,5);
  F('M-29 6H-8L3 30L23 35H-14L-29 18Z',aqua);
  P('M-33 -17H7V8H-33Z',shadow);
  P('M-16 -25V-43H-6V-21Z',grey);
  P('M-1 -25H32L39 -19V14H-2L-9 6V-16Z',steel);
  P('M8 -19H34V8H8L3 2V-12Z',grad(0,-19,0,8,'#e9ecff','#9094ec'),ink,2.5);
  F('M8 -16H24L6 -3Z','#ffffff85');
  L('M17 -10L30 -9',ink,3.2);R(23,-9,3,13*(1-Math.pow(max(0,sin(t*1.57+.6)),110)),ink);
  O(-11,-6,13,steel,ink,4);O(-11,-6,7,shadow,ink,2);R(-14,-9,6,6,mint);L('M18 28H31',ink,2.5)
 }
 g.restore()
}
// The shoulder, roof pivot and chassis rail have the same coordinates on
// every frame, so changing the hull does not move a weapon or its hitbox.
function hullSocket(g,armor,signal){
 const {ink,white,shadow,steel,P,F,L,O,bolt}=pens(g);
 const heavy=armor==='reinforced',light=heavy?'#ffbc43':'#69f6ff';
 g.save();g.scale(facing(),1);
 if(heavy){
  P('M-37 -19L-19 -37H19L37 -19V19L19 37H-19L-37 19Z','#555a72',ink,5);
  F('M-34 -18L-18 -34H17L26 -25H-13L-34 -6Z','#a2aabf');
  F('M-26 22L-10 28H12L34 8V18L18 34H-17Z','#28293c');
  for(const a of [-1,1])for(const b of [-1,1])O(a*23,b*22,3,ink,null);
  P('M-15 -26H15L26 -15V15L15 26H-15L-26 15V-15Z','#191c30',ink,4);
  L('M-13 -30H13',light,4);L('M-12 31H12',signal||light,4)
 }else{
  O(0,0,33,'#b9daf7',ink,5);
  L('M-27 12Q-13 38 15 26','#5077ac',5);
  O(0,0,24,'#173850',ink,4);
  L('M-27 -9Q-20 -28 0 -28',white,3);
  L('M25 13L16 23',signal||light,4)
 }
 bolt(0,0,1.24,light,ink);g.restore()
}
function customHull(g,t,turn,k,armor,damage){
 const {ink,white,mint,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}=pens(g);
 const heavy=armor==='reinforced',rear=facing()===2,side=profile();
 const cyan='#57efff',snow='#ecfaff',ice='#b1d1ef',blue='#587cb0',navy='#173052';
 const gold='#ffb53e',ember='#eb692a',cream='#ffe3a0',iron='#4c526a',edge='#969fb8',carbon='#1a1c2c';
 const lamp=heavy?gold:cyan,hot=k>.32?white:lamp;
 const metal=grad(0,-97,0,94,'#656c84','#41485e','#23283a');
 const pearl=grad(0,-64,0,90,white,'#bbdbf8','#7094c8');
 const pulse=.56+(reduced?0:.17*sin(t*3.1))+.25*k;
 const port=side?nosePanels[armor]:null;
 g.save();
 if(side)g.scale(facing(),1);
 // All four glass shapes use the live pilot, including recoil and blinks.
 function glass(d,x,y){
  P(d,heavy?grad(0,-78,0,44,'#1b2338','#485070','#1e263f'):grad(0,-86,0,52,'#154374','#35769a','#182953'),ink,6);
  g.save();g.clip(paths.get(d));
  glow(x,y,76,heavy?'#a1b2ff50':'#71deff68');
  P('M-55 48V-4L-41 -22H37L51 -4V49Z',shadow,ink,4);
  if(!side)pair(()=>{
   P('M34 -10L44 -15L51 -8V40H36Z',steel,ink,3);
   L('M44 -6V11',lamp,3)
  });
  g.save();g.translate(x+(side?0:turn*3),y+2*k);g.scale(seatedScale,seatedScale);
  if(side)pilotView(g,t,true,turn,k,0,0);else scientist(g,t,true,turn,k);
  g.restore();
  if(side){
   F('M-48 -90H-22L-90 -5H-107ZM57 -90H68L108 -36V-12Z','#cef6ff36');
   P('M54 34L63 -2L96 -16L119 29Z',navy,ink,4);
   L('M69 3L88 -5',lamp,4)
  }else{
   F('M-34 -84H-17L-88 23H-102ZM35 -81H47L85 0L71 -11Z','#e8ffff33');
   P('M-72 37H-34L-20 26H20L34 37H72V68H-72Z',shadow,ink,4);
   for(let n=0;n<5;n++)R(-14+6*n,33,4,3,n===4?gold:mint)
  }
  g.restore()
 }
 function pin(x,y){
  O(x,y,3.9,carbon,ink,1.7);L('M'+(x-1.3)+' '+(y+1.2)+'l2.6 -2.4',edge,1.8)
 }
 function bars(x,y,n,w,pitch=10){
  g.save();g.translate(x,y);
  for(let i=0;i<n;i++){
   R(0,i*pitch,w,6,ink);R(2,1+i*pitch,w-4,1.6,'#7c879f');
   if(i===n-1)R(4,3+i*pitch,w-8,2,ember)
  }
  g.restore()
 }
 function stripes(x,y,count){
  g.save();g.translate(x,y);
  for(let i=0;i<count;i++){F('M0 10L5 0H12L7 10Z',gold);g.translate(12,0)}
  g.restore()
 }
 function core(y,scale){
  g.save();g.translate(0,y);g.scale(scale,scale);
  if(heavy){
   P('M-33 -14L-20 -29H20L33 -14V14L18 30H-18L-33 14Z',metal,ink,5);
   F('M-27 -14L-18 -26H18L24 -20H-14Z',edge);
   P('M-23 -10L-13 -20H13L23 -10V11L12 21H-12L-23 11Z',carbon,ink,3);
   L('M-20 -8L-11 -17H11L20 -8M-19 10L-10 18H10L19 10',gold,2.5)
  }else{
   P('M-26 -13L0 -27L26 -13L21 10L0 31L-21 10Z',blue,ink,4);
   P('M-20 -10L0 -21L20 -10L15 8L0 24L-15 8Z',navy,ink,3)
  }
  bolt(0,0,heavy?1.12:1,hot,ink);
  g.globalAlpha=pulse;glow(0,0,30,heavy?'#ff983a77':'#50efff89');
  g.restore()
 }
 function lightFins(){
  pair(()=>{
   // A gap between spar and canopy keeps the flight silhouette open.
   P('M52 66L74 17L86 -39L120 -89L116 -32L95 27L73 72Z',navy,ink,5);
   F('M77 16L89 -39L116 -81L108 -35L89 0Z',snow);
   F('M81 18L108 -35L115 -64L111 -32L91 23L75 58Z',blue);
   L('M95 -28L84 10',cyan,4);
   P('M64 37L80 5L94 -3L81 45L64 68L48 70Z',pearl,ink,4);
   F('M67 38L88 5L75 42L58 61Z',blue);
   P('M64 -21L89 -28L104 -17L92 0L62 3Z',steel,ink,4);
   L('M72 -12L89 -16',cyan,3)
  })
 }
 function lightFront(){
  lightFins();
  const d='M-64 36Q-85 -22 -51 -72Q-36 -94 -22 -97H22Q36 -94 51 -72Q85 -22 64 36L0 76Z';
  P(d,pearl,ink,6);
  glass('M-58 34Q-77 -20 -44 -68Q-31 -87 -18 -88H18Q31 -87 44 -68Q77 -20 58 34L0 68Z',0,-30);
  L('M-63 -23Q-59 -64 -26 -84',snow,3.6);
  L('M-52 -59L-39 -74M59 -34L55 -46','#a7faff',2.3);
  P('M-50 77L-62 98L-49 105H49L62 98L50 77Z',shadow,ink,5);
  pair(()=>{
   P('M0 56L46 39L82 7L74 52L48 83L0 105Z',pearl,ink,5);
   F('M5 58L44 43L77 17L59 43L29 58Z',snow);
   F('M21 79L62 54L70 39L63 60L43 81L14 94Z',blue);
   P('M12 69L47 53L69 34L59 55L43 68L19 81Z',navy,ink,3);
   L('M23 73L46 61L58 50',cyan,3.5);
   L('M31 91L52 79',navy,3.5)
  });
  core(73,1)
 }
 function lightRear(){
  lightFins();
  P('M-54 63L-72 4L-64 -55L-31 -96H31L64 -55L72 4L54 63L34 105H-34Z',pearl,ink,6);
  P('M-37 -70L-23 -88H23L37 -70L55 6L31 79L0 98L-31 79L-55 6Z',navy,ink,5);
  pair(()=>{
   F('M37 -76L58 -50L68 -4L48 -28Z',snow);
   L('M43 -48L53 -10',cyan,4);
   P('M30 74L60 13L68 35L53 81L38 98H18Z',blue,ink,4);
   L('M56 45L46 73L32 88','#ff6789',4)
  });
  for(let n=0;n<3;n++){R(-16-3*n,-74+n*10,32+6*n,5,ink);R(-13-3*n,-73+n*10,26+6*n,2,ice)}
  O(0,3,45,steel,ink,6);O(0,3,37,navy,cyan,3.5);
  g.save();g.translate(0,3);if(!reduced)g.rotate(t*1.8);
  for(let i=0;i<8;i++){
   g.rotate(Math.PI/4);
   F('M-5 -16L-12 -30L-3 -34L3 -32L4 -17Z',blue);
   L('M0 -30L2 -22',cyan,2.5)
  }
  g.restore();O(0,3,19,shadow,ink,3);bolt(0,3,.92,hot,ink);
  L('M-20 58L0 70L20 58M-13 74L0 82L13 74',cyan,3.4)
 }
 function lightSide(){
  P('M-88 12L-73 -68L-32 -96H13Q68 -87 110 14L79 55H-49Z',pearl,ink,6);
  glass('M-51 9L-45 -64L-24 -87H12Q59 -80 101 14L49 51H-20Z',11,-30);
  L('M27 -81Q67 -64 96 3',snow,3.5);
  L('M62 -48L76 -29',cyan,3);
  P('M-82 -35L-41 -88L-28 -90L-43 7L-75 24Z',blue,ink,5);
  F('M-79 -33L-44 -81L-64 -20Z',snow);
  P('M-103 8L-57 -7L17 40L70 26L115 17L96 51L32 101H-62L-98 68Z',navy,ink,6);
  P('M-41 24L13 44L77 43L93 53L43 87L-15 94L-69 74Z',pearl,ink,5);
  F('M-34 51L0 62L70 59L37 81L-8 86Z',blue);
  L('M-10 91L35 88',cyan,4);
  P(port,pearl,ink,5);F('M33 44L102 25L120 15L92 36L49 51Z',snow);
  P('M51 53L110 25L99 42L53 65Z',navy,ink,3);L('M60 56L96 38',cyan,3);
  P('M-67 79L-101 56L-130 -72L-100 -52L-53 27L-41 65Z',pearl,ink,6);
  F('M-123 -62L-105 -47L-74 18L-98 -4Z',snow);
  F('M-110 -23L-78 15L-56 66L-94 45Z',blue);
  P('M-107 -5L-79 25L-62 60L-94 43Z',navy,ink,3);
  L('M-99 10L-79 41',cyan,4);L('M-95 51L-78 63','#ff6789',4)
 }
 function heavyPods(){
  pair(()=>{
   P('M62 -65L78 -82H105L124 -61V-14L130 5V63L107 89H81L66 73Z',metal,ink,6);
   F('M75 -66L82 -78H103L118 -62H97L83 -54Z',edge);
   P('M78 -35L92 -53H120V-26L100 -17H78Z',carbon,ink,4);
   L('M90 -40H113',gold,5);
   P('M82 2H122L127 16V56L104 81H83Z',iron,ink,4);
   F('M87 6H119L123 15H87Z',edge);
   P('M89 22H119V51L105 67H89Z',carbon,ink,3);
   bars(94,27,3,19,9);
   L('M93 72L104 71L115 60',rear?'#ff656b':gold,4)
  })
 }
 function heavyBrow(){
  P('M-91 -52V-73L-70 -96H-29L-21 -103H21L29 -96H70L91 -73V-52L70 -44L51 -71H-51L-70 -44Z',metal,ink,6);
  F('M-85 -73L-68 -92H68L80 -80H-60L-73 -69Z',edge);
  P('M-38 -95H38L30 -77H-30Z',carbon,ink,4);
  L('M-21 -86H21',gold,4);
  pair(()=>{
   pin(51,-84);
   P('M59 -75L72 -77L85 -66V-54L74 -51Z','#bb5b25',ink,3);
   F('M64 -73L73 -73L83 -64L82 -58L73 -58Z',gold)
  })
 }
 function heavyFront(){
  heavyPods();
  P('M-95 -56L-63 -87H63L95 -56V70L74 102H-74L-95 70Z',metal,ink,6);
  glass('M-75 -35L-52 -78H52L75 -35V24L44 42H-44L-75 24Z',0,-28);
  pair(()=>{
   P('M55 -71L73 -64L95 -41L100 18L82 40L57 32L64 -29Z',iron,ink,5);
   F('M61 -61L76 -52L89 -35L74 -31Z',edge);
   P('M74 -31L88 -35L92 7L76 22Z',carbon,ink,3);
   L('M80 -22L83 7',gold,4);
   pin(73,26)
  });
  heavyBrow();
  P('M-94 4L-57 10L-31 36H31L57 10L94 4L105 57L83 92L60 108H-60L-83 92L-105 57Z',metal,ink,6);
  pair(()=>{
   P('M31 38L57 12L92 6L105 20V50L87 70L29 63Z',iron,ink,5);
   F('M40 35L60 15L91 10L98 19L63 25Z',edge);
   P('M43 43L64 29L98 23V43L80 53L45 53Z',carbon,ink,3);
   L('M55 44L69 37L91 33',gold,5);
   L('M70 36L86 33',cream,2);
   P('M23 63L85 59L98 71L79 96H24Z',carbon,ink,4);
   stripes(40,68,3);pin(85,72);
   L('M35 88H73',iron,4)
  });
  P('M-44 51L-31 35H31L44 51V92L28 106H-28L-44 92Z',iron,ink,5);
  F('M-39 51L-28 38H29L34 45H-25Z',edge);
  core(70,1.03)
 }
 function heavyRear(){
  heavyPods();
  P('M-96 -54L-72 -91H72L96 -54V75L74 104H-74L-96 75Z',metal,ink,6);
  heavyBrow();
  pair(()=>{
   P('M41 -56L58 -69L86 -51V58L69 81H41Z',carbon,ink,5);
   F('M48 -49L60 -64L81 -49V-40Z',edge);
   bars(49,-33,7,30,11);
   P('M48 51L57 43H80L74 62L58 69H48Z','#482339',ink,3);
   L('M55 56L72 52','#ff6766',5);
   L('M46 89H70',gold,4)
  });
  P('M-38 -65H38L44 -44V63L29 99H-29L-44 63V-44Z',iron,ink,6);
  bars(-22,-57,3,44,9);
  P('M-43 -10L-22 -28H22L43 -10V30L23 50H-23L-43 30Z',carbon,ink,5);
  core(11,1.12);
  pair(()=>{pin(34,-12);pin(34,32)});
  stripes(-24,59,4);
  L('M-20 83H20',gold,4);glow(0,83,31,'#ff9c383f',9)
 }
 function heavySide(){
  P('M-107 -58L-77 -89H37L73 -69L109 -23L113 66L76 102H-82L-108 77Z',metal,ink,6);
  glass('M-48 7V-65L-27 -77H44L62 -59L91 -17V23L47 50Z',12,-28);
  P('M-92 -23L-74 -67L-33 -86H-14L-29 -52L-39 4Z',iron,ink,5);
  P('M-74 -80L-53 -99H40L68 -82L87 -57L69 -48L47 -70H-44L-57 -57H-74Z',metal,ink,6);
  F('M-62 -81L-50 -95H38L52 -85H-46Z',edge);
  P('M31 -89H45L64 -78L81 -59L70 -54L53 -71L37 -79Z',gold,ink,3);
  L('M-45 -78H-17',gold,4);
  P('M64 -52L82 -56L113 -14L117 29L92 28L87 -14Z',iron,ink,5);
  F('M74 -51L80 -52L108 -15L96 -17Z',edge);
  L('M100 -6L104 12',gold,5);
  P('M-89 -3L-7 13L32 31L111 5L128 22L118 71L85 102H-76L-99 80Z',metal,ink,6);
  P('M-65 41L32 49L91 71L73 93H-62Z',carbon,ink,4);
  stripes(-37,70,5);L('M-43 85H29',iron,4);
  P(port,iron,ink,5);
  F('M35 34L108 18L119 28L50 43L31 42Z',edge);
  P('M46 50L119 35V53L102 67H52Z',carbon,ink,4);
  L('M59 57L107 47',gold,5);L('M88 51L106 47',cream,2);
  pin(36,53);pin(92,86);
  P('M-128 -44L-111 -77H-77L-64 -54V75L-81 94H-112L-128 72Z',iron,ink,6);
  F('M-122 -44L-108 -72H-81L-72 -57H-101L-109 -44Z',edge);
  P('M-120 -32L-107 -45H-76V50L-92 65H-120Z',carbon,ink,4);
  bars(-113,-26,6,31,11);L('M-111 46H-90','#ff6366',6);
  L('M-105 79H-87',gold,4)
 }
 if(heavy){
  if(side)heavySide();else if(rear)heavyRear();else heavyFront()
 }else{
  if(side)lightSide();else if(rear)lightRear();else lightFront()
 }
 if(side&&(facing()===1?rig.left:rig.right)==='none'){
  g.save();g.translate(-27,9);hullSocket(g,armor);g.restore()
 }
 if(damage>0){g.globalAlpha=damage;glow(0,5,heavy?141:118,'#ff545bbf')}
 g.restore()
}

function shellView(g,t,turn,k,armor,damage){
 if(armor==='light'||armor==='reinforced')return customHull(g,t,turn,k,armor,damage);
 if(!facing())return cockpit(g,t,turn,k,damage);
 const {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,pair,bolt}=pens(g);
 const accent=mint;
 const rim='#aba7e4',base=grad(0,-94,0,100,'#60638c','#282a48','#15152a');
 g.save();
 if(profile()){
  g.scale(facing(),1);
  const hull='M-91 34L-82 -50L-42 -97H36L92 -46L112 23L84 66L43 99H-64Z';
  P(hull,'#242847',ink,12);L(hull,rim,6);
  g.save();g.clip(new Path2D(hull));glow(24,-19,112,'#7779efaa');
  P('M-52 -58L-25 -57L-15 8H35V40H-53Z',steel,ink,6);
  g.save();g.translate(12,-31);g.scale(seatedScale,seatedScale);pilotView(g,t,true,turn,k,0,0);g.restore();
  P('M55 29L66 -4L95 -17L110 32Z',shadow);L('M69 0L86 -7',mint,4);
  F('M-35 -89H-3L-70 -20L-65 -54ZM10 -89H19L-62 10L-62 -4Z','#dbeaff54');
  g.restore();
  L('M44 -82L83 -43L96 -1',white,3);
  P('M-99 25L-103 -26L-57 -86L-29 -93L-44 25Z',base,ink,6);
  L('M-86 -24L-54 -70',rim,6);
  P('M-90 4H-45L31 39L110 12L99 58L56 101H-63L-94 66Z',base,ink,7);
  P(nosePanels.plain,steel);
  L('M44 50L96 32',accent,5);L('M55 87L83 65',rim,3);
  P('M-113 -20H-75L-68 64L-94 81L-116 61Z',shadow,ink,6);
  L('M-107 -10V29',rim,5);L('M-106 38V57','#ff677a',5);
  for(let j=0;j<3;j++)R(-84+j*12,58,6,15,ink);
  if((facing()===1?rig.left:rig.right)==='none'){
   O(-27,9,33,steel,ink,6);O(-27,9,24,shadow,ink,4);g.save();g.translate(-27,9);g.scale(facing(),1);bolt(0,0,1.14,mint,ink);g.restore()
  }
  if(damage)glow(5,0,110,'#ff557799')
 }else{
  P('M-91 37V-44L-44 -97H44L91 -44V37L58 99H-58Z',base,ink,10);
  L('M-85 -8V-42L-41 -91H41L85 -42V-8',rim,5);
  pair(()=>{
   P('M44 -77L74 -42V9L48 -9Z','#181d39',ink,4);
   L('M50 -62L67 -39V-20',mint,3);
   P('M52 -23L86 -12L99 48L75 86L48 71Z',steel,ink,6);
   F('M59 -14L79 -5L93 42L81 32Z',rim);
   for(let i=0;i<4;i++){g.save();g.translate(60,2+i*11);L('M0 0L19 7',ink,6);g.restore()}
   L('M62 55L81 61',damage?'#fff':'#ff607c',6);
  });
  P('M-42 -78H42L54 21L36 92H-36L-54 21Z',shadow,ink,6);
  for(let i=0;i<3;i++){R(-28,-68+10*i,56,6,steel);R(-22,-67+10*i,44,2,rim)}
  P('M-43 -12L-22 -35H22L43 -12V32L20 55H-20L-43 32Z',steel,ink,6);
  O(0,10,33,shadow,ink,5);O(0,10,25,ink,accent,3);
  bolt(0,10,1.32,mint,null);glow(0,10,49,'#3bffe866');
  L('M-22 68H22M-16 78H16',accent,4)
 }
 g.restore()
}

const held=new Set(),cursor={x:0,y:0,active:false},stick={id:null},aim={id:null};
let width,height,W=1200,H=680,S=.31,activePointer=null,previewMount={},turn=0,travel=0,fireTime=0,fireFlash=null,anim=0,pressed=false;
let tapBattle=0,p=null,shots=[],drones=[],projectiles=[],bits=[],delay=0,cd=0,serial=0,score=0,paused=false,dead=false,elapsed=0;
const ammo={laser:{color:'#ffd355',dmg:21},pulse:{color:'#59ffe9',dmg:7},rail:{color:'#ffbe65',dmg:90}};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ground(g,x,y,w,col){
 const {O,glow}=pens(g);O(x,y,w,'#06071981',null,0,w*.183);
 glow(x,y,w*.91,col,w*.21)
}
let hand=0,bullets=[];
function sole(){return rig.drive==='legs'?326:216}
function weight(phase=0,v=0){
 if(inFight&&!p?.parked&&!reduced&&(rig.drive==='base'||rig.drive==='boost'))return {x:0,y:4*sin(time*2.7)};
 return driveWeight(rig.drive,phase,v)
}
function parkedSide(){
 // Keep the resting boom on the side where it was last aimed.
 // Turning the chassis or alternating hands cannot reverse it.
 const m=inFight&&p?p.stand:previewMount;
 if(m.park==null)m.park=abs(m.dx)>.1?Math.sign(m.dx):-axis(slot===1?-1:1);
 return m.park
}
function gunPose(m,kick=0){
 if(slot===3)m.park=null;
 const reach=barrelLength(rig.gun,kick);
 m.muzzle={x:m.wrist.x+reach*m.dx,y:m.wrist.y+reach*m.dy};
 return m
}
function renderUnit(g,m,t,k,motion,steps,head,damage,feet=true){
 const off=weight(steps,motion);
 g.save();g.translate(off.x,off.y);
 const dir=facing(),prof=profile(),far=prof?dir:0;
 const layer=side=>drawLimb(g,side===-1?rig.left:rig.right,side,t,hand,motion,steps);

 if(feet)drawDrive(g,rig.drive,t,motion,steps);

 function top(){
  g.save();g.translate(-off.x,-off.y);
  drawTurret(g,rig.gun,{...m,base:{x:off.x,y:-101+off.y}},t,k);
  g.restore()
 }
 // The cabin is a continuous backdrop for all three weapons. Draw the
 // selected weapon last, even if it is the far arm in a side view.
 shellView(g,t,head,k,rig.armor,damage);
 if(slot===3){
  const first=prof?far:-1;
  layer(first);layer(-first);top()
 }else{
  const active=slot===1?-1:1;
  top();layer(-active);layer(active)
 }
 g.restore()
}
function roundSprite(g,x,y,angle,rocket,z){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(z,z);
 const {P,F,L,ink,glow}=pens(g);
 if(rocket){
 glow(-12,0,26,'#ff7d41c0');F('M-10 -4L-31 0L-10 4Z','#ff9937');F('M-10 -2L-24 0L-10 2Z','#fffcc1');
 P('M-12 -7H7L16 -2V2L7 7H-12Z','#c5a17a',ink,2);L('M-8 -6V6','#fff09d',3);
 F('M5 -4H7L15 0L7 4H5Z','#ff632c');L('M-6 -2H2','#fff',2);
 }else{
 glow(0,0,12,'#ffbb5588');P('M-8 -3H4L10 0L4 3H-8Z','#ffb252',ink,1.5);L('M-5 0H5','#fff6ba',2)
 }
 g.restore()
}
function beam(g,a,b,x,y,color,w,alpha=1){
 g.save();g.globalAlpha=alpha;g.lineCap='round';
 for(const [d,col] of [[5,color+'20'],[2.65,color+'58'],[1.4,color],[.6,'#fffefa']]){
  g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.strokeStyle=col;g.lineWidth=w*d;g.stroke()
 }
 const {glow}=pens(g);glow(a,b,w*5,color+'c2');glow(x,y,w*4,color+'bb');g.restore()
}
function feedback(){
 const heavy=rig.gun==='rail',pulse=rig.gun==='pulse';
 if(pulse||heavy){tone(heavy?157:280,44,heavy?.24:.07,'sawtooth',.042);tone(520,86,.045,'square',.015);return}
 tone(heavy?355:pulse?1400:950,heavy?47:pulse?455:210,heavy?.32:.14,'triangle',heavy?.095:.053)
}
// Match the pilot in the cockpit to the standing sprite. One world unit
// scale drives the render, inverse aim, weapon origins and stride length.
const suitScale=WS/10, seatedScale=.83;
const pilotScale=()=>suitScale*seatedScale;
function pilotPose(actor=p,z=pilotScale()){
 // Four movement views, with aim overriding travel only while the pistol is in use.
 const tx=((actor.aimX??actor.x)-actor.x)/z,ty=((actor.aimY??actor.y)-actor.y)/z;
 const movingView=actor.view??0,aiming=actor.aiming&&hypot(tx,ty)>1e-5;
 const view=aiming?(abs(ty)>abs(tx)?(ty>0?0:2):(tx<0?-1:1)):movingView;
 const front=view===0,back=view===2,side=!front&&!back;
 // In local coordinates the dominant shoulder is on the right.
 const dir=side?view:front?-1:1;
 const walk=walkPose(actor,view),shoulder=pilotShoulder(walk,dir*(side?-7:42));
 const sx=dir*shoulder.x,sy=shoulder.y,bob=walk.bob;
 const sign=side?1:dir,opposite=walk.feet[sign>0?1:0].sweep*walk.amp;
 let ox=sx+(side?64:43),oy=sy+(side?64:86),angle=side?.76:1.34;
 if(side){
  ox-=32*opposite;oy+=12*opposite-10*opposite*opposite;
  angle+=.31*opposite
 }else{
  ox+=opposite*6;oy-=15*opposite*opposite;
  angle+=.115*opposite
 }
 if(aiming){
  ox=side?76:front?94:100;
  oy=(side?-80:front?-30:-143)+bob;
  // For a cross-body overhead shot, raise the forearm until the line
  // to the actual target clears the outer corner of the helmet.
  const factor=back&&ty>-250?250/-ty:1;
  const X=tx*factor*dir,Y=ty*factor;
  if(back&&X<54)oy=min(oy,-211+(ox-54)*(-211-Y)/(54-X));
  angle=Math.atan2(Y-oy,side?max(X-ox,1):X-ox)
 }
 const a=cos(angle),b=sin(angle),reach=25-10*actor.kick;
 const grip=back&&aiming?-1:1;
 const x=ox+reach*a,y=oy+reach*b,wx=x-22*b*grip,wy=y+22*a*grip;
 const r=hypot(wx-sx,wy-sy),h=clamp((r*r+66*66-62*62)/(2*r*66),-1,1);
 const elbow=Math.atan2(wy-sy,wx-sx)+(front||back&&!aiming?-1:1)*Math.acos(h);
 return {view,dir,bob,angle,grip,walk,x:actor.x+dir*(x+80*a)*z,y:actor.y+(y+80*b)*z,dx:a*dir,dy:b,
  palmX:x,palmY:y,wx,wy,sx,sy,ex:sx+66*cos(elbow),ey:sy+66*sin(elbow)}
}
// In pilot coordinates the hip is at y=25 and the floor is at y=192.
// A stance sweeps by exactly the distance the player travels in that time.
// The returning foot lifts off the toe and lands on the opposite heel.
const pilotCycle=500;
function walkPose(actor,view){
 const phase=(actor.driveStep%tau+tau)%tau,amp=clamp(actor.move,0,1);
 const march=actor.preview,run=march?0:amp;
 const duty=march?.54:.30,extent=(march?222:pilotCycle)*duty/2;
 const side=abs(view)===1,legs=amp>.08?actor.view:view,profileLegs=abs(legs)===1;
 const stepX=actor.stepX??(profileLegs?legs:0),stepY=actor.stepY??(profileLegs?0:legs===2?-1:1);
 const weight=cos(phase-Math.PI*duty)*amp;
 const pulse=cos(2*(phase-Math.PI*(march?.23:.27)))*amp;
 const bob=(1-amp)*sin(time*2.6)*1.5+pulse*(4+run*2)+amp*1.1;
 const sway=(profileLegs?.95:5.6)*weight;
 const lean=(actor.aiming?.38:1)*(.085*amp*stepX+(side?.009:.028)*weight);
 const feet=[];
 for(const sign of [-1,1]){
  const u=(phase/tau+(sign>0?0:.5))%1,t=clamp((u-duty)/(1-duty),0,1);
  const contact=u<=duty,land=u/duty;
  const sweep=contact?1-2*land:2*easeCut(t)-1-1.55*t*(1-t)*(1-2*t);
  const flight=contact?0:sin(Math.PI*t);
  const lift=amp*flight*flight*(31+run*19+7*cos(t*Math.PI));
  const roll=amp*(contact?
   -.16*(1-easeCut(land/.24))+.36*easeCut((land-.66)/.34):
   .36-.52*easeCut(t)+.28*sin(t*tau));
  const stride=extent*amp*sweep;
  const dx=sign*(profileLegs?25-21*amp:37-10*amp);
  // In the frontal projection the coat separates the two leg lanes.
  const x=dx+stride*stepX*(profileLegs?1:.32);
  const toe=profileLegs?34:19;
  const tilt=profileLegs?roll:roll*.52;
  const sole=14*cos(tilt)+(tilt>0?toe:-15)*sin(tilt);
  const depth=stepY*stride*(profileLegs?.14:.20);
  const y=192+depth-sole-lift*(profileLegs?1:.69);
  const hip={x:sway+sign*(profileLegs?7:21),y:25+bob};
  const knee={x:0,y:0};
  if(profileLegs){
   const vx=x-hip.x,vy=y-hip.y,d=max(1,hypot(vx,vy));
   const hinge=Math.sqrt(max(0,84*84-d*d*.25))*(.25+.75*amp);
   knee.x=(hip.x+x)*.5+legs*hinge*vy/d;
   knee.y=(hip.y+y)*.5-legs*hinge*vx/d
  }else{
   knee.x=.53*hip.x+.47*x+sign*(3+6*flight*amp);
   knee.y=hip.y+(y-hip.y)*.49-9*amp*flight+depth*.28
  }
  feet.push({sign,x,y,hip,knee,depth,roll,lift,flight,contact,sweep,footY:y+sole})
 }
 return {amp,bob,sway,lean,weight,feet,legs,side,stepX,stepY,profileLegs}
}
function pilotLegs(g,w){
 const {P,F,O,L,R,ink,mint}=pens(g);
 const {amp,legs,profileLegs,feet}=w;
 const side=profileLegs;
 function trouser(a,b,upper,far){
  const length=hypot(b.x-a.x,b.y-a.y);
  g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(a.x-b.x,b.y-a.y));
  g.scale(1,length/80);
  const cloth=far?'#171a33':'#292c4b',fold=far?'#323858':'#494f73';
  if(upper){
   P('M-18 -7H18L16 70L12 87H-14L-17 70Z',cloth,ink,4.4);
   F('M-15 3H-6L-11 64L-14 72Z',fold);
   F('M-14 57L9 44L14 63L5 69Z','#171a32')
  }else{
   P('M-16 3L-10 -9H9L16 0L13 79H-14Z',cloth,ink,4.4);
   F('M-13 4L-5 3L-9 62L-12 67Z',fold);
   F('M13 17L8 68L-9 69L-4 52Z','#181a34');
   L('M-12 61H12',far?'#373c61':'#636d91',3);
   L('M-11 67H12','#101329',3)
  }
  g.restore()
 }
 function boot(f,far){
  g.save();g.translate(f.x,f.y);
  const light=far?'#52bbbe':mint;
  if(side){
   g.scale(legs,1);g.rotate(f.roll);
   P('M-15 -13H12L17 -6L32 1L35 6V13H-16Z','#171a33',ink,4);
   F('M-12 -10H10L14 -3L-11 0Z','#505879');
   F('M-13 6H32V11H-13Z','#616a8a');R(16,6,13,4,light)
  }else{
   const z=1+f.depth*.003;
   g.scale(f.sign*z,z);g.rotate(-.04+.065*amp*f.sweep);
   P('M-14 -12H13L19 1L23 8L21 14H-15L-17 5Z','#171a33',ink,4);
   if(legs===2){
    F('M-13 -9H11L14 1H-12Z','#474f71');L('M-8 -4H6',light,3);
    F('M-14 6H19V11H-13Z','#606a8a');
    if(f.roll>.08){g.translate(0,12);g.scale(1,f.roll);P('M-13 0H20L15 14H-11Z','#303751',ink,3);L('M-7 7H11','#77829b',2)}
   }else{
    F('M-10 -8H9L16 2H-13Z','#3b4265');
    F('M-12 6H20V11H-13Z','#687699');R(2,6,14,4,light)
   }
  }
  g.restore()
 }
 const order=side?feet:feet[0].depth<=feet[1].depth?feet:[feet[1],feet[0]];
 for(const f of feet){
  g.save();g.globalAlpha=.37*max(0,1-f.lift/48);
  O(f.x+(side?legs*8:0),192+f.depth,side?31:23,'#0c0b22',null,0,4);g.restore()
 }
 for(const f of order){
  const far=side&&f.sign===-1;
  trouser(f.hip,f.knee,true,far);
  trouser(f.knee,f,false,far);
  boot(f,far)
 }
}
function coatTails(g,w,view){
 const {P,F,L,ink,white}=pens(g);
 const sway=sin(time*2.6)*.013*(1-w.amp);
 g.save();g.translate(w.sway,25+w.bob);
 if(abs(view)===1){
  g.scale(view,1);
  const trail=w.amp*w.stepX*view;
  // The split tail trails the hip, while the leading hem lifts over the knee.
  g.save();g.translate(-9,0);g.rotate(.24*trail+.065*w.weight+sway);
  P('M-21 -13L15 -10L22 85L-34 104L-26 43Z','#8191b4',ink,4);
  F('M-18 9L9 2L-4 84L-31 98Z','#5a668a');g.restore();
  g.save();g.rotate(.14*trail-.09*w.weight);
  P('M-29 -11L24 -10L30 22L21 95L-38 108L-30 45Z',white,ink,4.7);
  F('M-28 2L-16 7L-25 97L7 91L-34 104Z','#a1afcf');
  L('M-10 11L16 7','#7e8cb1',3);g.restore()
 }else{
  const back=view===2;
  for(const sign of [-1,1]){
   const leg=w.feet[sign===-1?0:1];
   const fan=w.amp*(.046+.08*leg.flight)+.033*sign*w.weight;
   g.save();g.scale(sign,1);g.rotate(-fan+sway*sign);
   g.scale(1,1-min(.18,leg.lift*.003));
   if(back){
    P('M-5 -11H37L54 106L11 111L-2 41Z',white,ink,4.5);
    F('M28 10L35 3L51 102L17 107L43 99Z','#a1afcf')
   }else{
    P('M6 -9H40L54 106L21 110L10 21Z',white,ink,4.5);
    F('M36 6L40 38L51 102L25 105L42 99Z','#a1afcf');
    F('M15 20L29 96L23 102Z','#c5d2e8')
   }
   L('M20 9L37 13','#7e8cb1',2.8);
   g.restore()
  }
 }
 g.restore()
}
// Attach the supporting arm and the weapon arm to the same moving shoulder line.
function pilotShoulder(w,x){
 return {x:w.sway+x*cos(w.lean)+108*sin(w.lean),y:25+w.bob+x*sin(w.lean)-108*cos(w.lean)}
}
function coatArm(g,w,view,s){
 const {P,F,L,mint,ink,white}=pens(g);
 const side=abs(view)===1,far=side&&s<0;
 const a=pilotShoulder(w,side?s*7*view:42*s);
 const leg=w.feet[s>0?1:0],swing=leg.sweep*w.amp;
 let X,Y,x,y;
 if(side){
  const b=-.20-.60*swing,c=1.16-.62*w.amp-.65*swing;
  X=a.x+view*sin(b)*62;Y=a.y+cos(b)*62;
  x=X+view*sin(c)*58;y=Y+cos(c)*58
 }else{
  const z=swing*(view===0?-1:1);
  X=a.x+s*(36-14*w.amp+5*z);Y=a.y+53-7*z*z;
  x=a.x+s*(6+10*w.amp-10*z);y=a.y+99+9*w.amp-13*z-24*z*z
 }
 function sleeve(u,v,X,Y,cuff){
  g.save();g.translate(u,v);g.rotate(Math.atan2(Y-v,X-u)-Math.PI/2);g.scale(1,hypot(X-u,Y-v)/62);
  P('M-14 4L-7 -8H8L15 -1L14 60L8 68H-11L-15 61Z',far?'#9eabcb':white,ink,4.5);
  F('M-12 7L-7 15L-7 50L10 58L-11 61Z',far?'#7485ac':'#b0bcdb');
  if(cuff){P('M-15 41H15V61H-15Z','#414d71',ink,3.2);L('M-11 50H11',mint,3)}
  g.restore()
 }
 sleeve(a.x,a.y,X,Y,false);sleeve(X,Y,x,y,true);
 g.save();g.translate(x,y);g.rotate(Math.atan2(y-Y,x-X)-Math.PI/2);
 P('M-13 1H12L15 13L8 23H-9L-14 16Z',far?'#358e90':'#54d3ba',ink,4);
 L('M-9 9H4M-9 15H6','#207c82',2.3);g.restore()
}
function drawEscapePilot(g,actor=p,z=pilotScale(),armed=true){
 const r=pilotPose(actor,z);
 const {ink,mint,white,steel,shadow,P,F,L,R,O,grad,glow,bolt}=pens(g);
 g.save();g.translate(actor.x,actor.y);g.scale(z,z);
 const w=r.walk;
 pilotLegs(g,w);
 if(w.side)coatArm(g,w,r.view,-1);
 coatTails(g,w,r.view);
 g.save();g.translate(w.sway,25+w.bob);g.rotate(w.lean);g.translate(0,-174);
 pilotView(g,time,false,armed?0:turn,actor.kick,0,0,r.view);g.restore();
 if(!armed){
  if(!w.side)coatArm(g,w,r.view,-1);
  coatArm(g,w,r.view,1);
  g.restore();return
 }
 if(!w.side)coatArm(g,w,r.view,-r.dir);
 g.scale(r.dir,1);
 // Two jointed sleeves meet the pistol at the same wrist used by the shot.
 function sleeve(x,y,X,Y,cuff){
  const length=hypot(X-x,Y-y);
  g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));g.scale(length/64,1);
  P('M-12 -7L-3 -17L19 -16L64 -12L68 12L11 16L-12 8Z',white,ink,5);
  F('M-8 2L14 8L66 4L65 10L11 13L-8 7Z','#9ca9cc');
  if(cuff){
   P('M35 -15H54L58 -9V12L38 16Z',steel);
   L('M44 -9L46 10',mint,4)
  }else L('M15 -12L18 -5L24 -5',mint,4);
  g.restore()
 }
 sleeve(r.sx,r.sy,r.ex,r.ey,false);
 sleeve(r.ex,r.ey,r.wx,r.wy,true);
 g.save();g.translate(r.palmX,r.palmY);g.rotate(r.angle);g.scale(1,r.grip);
 P('M-9 -4H17L8 38H-17Z',shadow,ink,5);
 P('M-25 -9L-13 -20H16L23 -16H54L66 -10V11H18L12 17H-18L-25 8Z',shadow,ink,5);
 F('M-19 -9L-10 -17H15L22 -13H47L43 -7H1L-9 -1H-20Z','#bbc2f0');
 P('M54 -11H79V11H54Z',steel,ink,5);
 L('M68 -7V7',mint,5);L('M18 1H46',mint,5);
 O(-4,-1,13,steel,ink,4);bolt(-4,-1,.75,mint,ink);
 P('M-15 15L0 10L14 16L11 32L-8 35L-18 27Z','#55dec6',ink,4);
 L('M-8 18H6','#c8fff9',3);
 if(actor.kick>.4){
  g.globalAlpha=actor.kick;glow(81,0,62,'#41ffedc0');F('M77 -6L93 -10L125 0L93 10L77 6Z',mint);F('M78 -3L109 0L78 3Z',white)
 }
 g.restore();
 if(actor.pain>0){g.globalAlpha=actor.pain;glow(0,-34,125,'#ff5369d9',211)}
 g.restore()
}

function freshSystems(){
 return {onFoot:false,rebuildUsed:false,energy:0,tension:0,shield:false,shEn:100,shBroken:0,shDelay:0,guardAngle:null,shieldHit:0,safeUntil:0,arcAt:0,arc:null,transition:null,
         pistolAt:0,aimUntil:0,aiming:false,trace:null,aimX:null,aimY:null,broken:false}
}
const arcCost=50;
function activateSkill(){
 if(!run||room.noTension||P.dead||P.shield)return;
 if(p.onFoot){
  if(p.tension<100){say('Для сборки нужно 100 напряжения');return}
  recoverSuit();return
 }
 if(p.arcAt>elapsed){say('Разряд ещё не готов');return}
 if(p.energy+1e-6<arcCost){say('Нужно 50 заряда');return}
 // Stop at the first gap in the chain. Stored coordinates keep the arc
 // visible when the target is removed during the same update.
 const chain=[],points=[{x:p.x,y:p.y}];
 for(let n=0;n<4;n++){
  const from=points[n];let closest=null,distance=n?400:460;
  for(const e of drones){
   if(e.hp<=0||e===cargo||chain.includes(e))continue;
   const r=hypot(e.x-from.x,e.y-from.y);
   if(r<distance){distance=r;closest=e}
  }
  if(!closest)break;
  chain.push(closest);points.push({x:closest.x,y:closest.y})
 }
 if(!chain.length){say('Нет целей рядом');return}
 P.tension=p.energy=max(0,p.energy-arcCost);p.arcAt=elapsed+2;
 p.arc={points,at:elapsed};
 chain.forEach((e,i)=>{
  e.stun=max(e.stun||0,.8);
  hit(e,[42,35,29,24][i],'#74eaff',false);
  spark(e.x,e.y,9,'#c3fffb')
 });
 tone(1260,100,.21,'sawtooth',.042);tone(150,47,.26,'triangle',.064);
 noteUntil=0;
}
function drawBreach(g,e){
 const {P,F,L}=pens(g);
 g.save();
 const life=clamp((e.breachUntil-elapsed)/3,0,1);
 g.globalAlpha=min(1,life*6);
 g.translate(0,-46);
 P('M-10 0L-5 -8H5L10 0L5 8H-5Z','#402335','#ffb55a',1.8);
 F('M0 -7L-5 1H-1L-3 7L5 -1H1L4 -7Z','#ffdf8c');
 g.translate(0,46);
 L('M-24 -10L-28 0L-23 11M24 -10L28 0L23 11','#ffab53',2.1);
 g.restore()
}
function arcFlash(g,a,b,seed,alpha){
 const {glow}=pens(g),dx=b.x-a.x,dy=b.y-a.y,len=hypot(dx,dy);
 if(len<1)return;
 const steps=max(4,round(len/17)),path=new Path2D(),branches=new Path2D();
 g.save();g.globalAlpha=alpha;g.translate(a.x,a.y);g.rotate(Math.atan2(dy,dx));
 const frame=reduced?0:Math.floor(time*30);
 path.moveTo(0,0);
 for(let i=1;i<=steps;i++){
  const u=i/steps,x=u*len,y=sin(u*Math.PI)*(10*sin(i*17.71+seed+frame)+6*sin(i*8+seed));
  path.lineTo(x,y);
  if(i%5===2){
   const dir=sin(i+seed)>0?1:-1;
   branches.moveTo(x,y);branches.lineTo(x+12,y+dir*15);branches.lineTo(x+6,y+dir*19);branches.lineTo(x+20,y+dir*34)
  }
 }
 for(const [col,w] of [['#3274ff37',21],['#37bfff76',10],['#54efff',5],['#f4ffff',2.3]]){
  g.strokeStyle=col;g.lineWidth=w;g.stroke(path);g.lineWidth=w*.31;g.stroke(branches)
 }
 glow(len,0,38,'#70f6ffee');g.restore()
}
function transitionArt(g,f){
 const a=p.broken?f.age:elapsed-f.at;
 const q=min(1,a/.8),rebuild=f.kind==='rebuild',fallen=f.kind==='fallen';
 if(q>=1){p.transition=null;return}
 const {glow,O,P,F,L}=pens(g);
 g.save();g.translate(f.x,f.y);
 g.globalAlpha=(1-q)*(reduced?.58:1);
 if(rebuild){
  glow(0,0,100,'#51fffbc0',149);
  const r=98-42*q;
  for(let i=0;i<3;i++)O(0,108-210*q-i*11,r,null,i?'#77ffe595':'#ccfff7',i?1.6:3,r*.28);
  for(let i=0;i<16;i++){
   const x=sin(i*5)*80;
   g.fillStyle=i%2?'#76ffed':'#bdabff';
   g.fillRect(x,90-230*((q+i*.17)%1),2,12+8*sin(i))
  }
  for(let i=0;i<8;i++){
   g.rotate(tau/8);g.save();g.translate(0,-56-93*(1-q)**3);
   P('M-20 -2L-12 -13H12L20 -2L12 5H-12Z','#364c77','#8dffe6',2);
   L('M-8 -6H8','#e5ffff',3);g.restore()
  }
 }else{
  const size=fallen?.44:1;
  g.scale(size,size);
  if(!reduced){
   for(let i=0;i<22;i++){
    const v=1-(1-q)**2,x=cos(i*2.4)*v*(104+59*sin(i*13)),y=sin(i*2.4)*v*120+87*q*q-28;
    g.save();g.translate(x,y);g.rotate(i+q*(i%7)*1.5);
    const z=.52+.28*sin(i*2);
    g.scale(z,z);
    P('M-16 -8L2 -15L20 -2L12 12L-16 8Z',i%4?'#4a5068':'#a6aad1','#0c1121',4);
    F('M-12 -5L-2 -9L11 -2L5 1Z',i%2?'#ffba5b':'#70fffa');g.restore()
   }
  }
  O(0,0,24+133*(1-(1-q)**3),null,'#ffaa6455',6*(1-q)+1);
  glow(0,0,135,'#ff7748cb');
  for(let i=0;i<10;i++){
   const x=cos(i*2.4)*78*q,y=sin(i*2.4)*76*q-30*q;
   const r=(36+sin(i*17)*11)*(1-q)+1;
   O(x,y,r,i%3?'#ff813d99':'#ff544477',null);
   O(x,y,r*.67,'#ffc15ab8',null)
  }
  glow(0,0,80*(1-q)+2,'#fffbe5ee')
 }
 g.restore()
}
function drawSystems(g){

 if(p.arc){
  const points=p.arc.points,t=elapsed-p.arc.at;
  for(let i=1;i<points.length;i++){
   const age=t-.032*(i-1);
   if(age>=0&&age<.34)arcFlash(g,points[i-1],points[i],i*7,min(1,(.34-age)*4.5))
  }
  if(t>.5)p.arc=null
 }
 if(p.trace){
  const v=p.trace,k=1-(elapsed-v.at)/.11;
  if(k<=0)p.trace=null;
  else beam(g,v.x,v.y,v.X,v.Y,'#33ffdc',3.2,k)
 }
 if(p.transition)transitionArt(g,p.transition)
}

function topCooldown(){return (rig.gun==='pulse'?1/(1+2.3*use.roll):rig.gun==='rail'?2.75:1)/stats.rate}
function fire(m){
 const nose=gunPose(m,1).muzzle;
 const x=p.x+S*nose.x,y=p.y+S*nose.y;
 const {color,dmg}=ammo[rig.gun],pierce=rig.gun==='rail';
 if(rig.gun==='laser'){
  const {len,target,part}=ray(x,y,m.dx,m.dy,3);
  if(target)hit(target,dmg,color,true,part);
  shots.push({x,y,len,X:x+len*m.dx,Y:y+len*m.dy,c:color,w:4,t:.112})
 }else{
  const speed=pierce?485:1060;
  projectiles.push({friendly:true,rocket:pierce,x,y,dx:m.dx*speed,dy:m.dy*speed,dmg:pierce&&rig.drive==="tank"?round(dmg*1.3):dmg,life:4})
 }
 p.kick=1;feedback()
}

  // The permanent equipment is read only at selection and run start. Only
 // the survival state crosses locations, never a projectile or a held object.
 const piloting=()=>P?.kind==='tesla'&&P.tesla;
 const selectedConfig=()=>{
  const saveState=window.TeslaBay?.snapshot();
  return saveState?.unlocked?saveState.config||{}:null
 };
 function validated(raw){
  const cfg={modules:Array.isArray(raw?.modules)?raw.modules.slice(0,2):[]};
  for(const [key,,,list] of parts)cfg[key]=Number.isInteger(raw?.[key])&&list[raw[key]]?raw[key]:0;
  return cfg
 }
 function create(){
  const raw=selectedConfig();if(!raw)return null;
  const cfg=validated(raw),v=calculate(cfg);
  const old=run?.previousResult?.tesla;
  const onFoot=!!old?.onFoot;
  return {...freshSystems(),config:cfg,values:v,slot:3,stand:{},move:0,driveStep:0,view:0,face:1,kick:0,pain:0,grabReadyAt:0,
          onFoot,rebuildUsed:!!old?.rebuildUsed,age:0}
 }
 function carry(){return {onFoot:P.tesla.onFoot,rebuildUsed:P.tesla.rebuildUsed}}
 function shield(){const t=piloting();return !!t&&!t.onFoot&&t.config.modules.includes('shield')}
 function skills(){
  const t=P.tesla,n=t.slot,key=parts[n][0];
  const equipped=t.config,active=state==='run'&&run&&room.kind!=='shop'&&!room.noTension;
  let name=parts[n][3][equipped[key]][1],wait=0;
  if(t===p&&n===2&&rig.right==='grab'){
   if(cargo?.side===1)name='Бросить';
   else wait=grabRemaining()
  }
  return {kind:'tesla',lv:1,form:'',switchName:t.onFoot||!(equipped.left||equipped.right)?'':name,
    weapon:t.onFoot?'Лазерный пистолет':name,grabTimer:wait,
    skill:active?t.onFoot?'Сборка · 100':'Разряд · 50':'',skillKey:'KeyC',
    cd:t.onFoot?0:max(0,t.arcAt-t.age),buff:0,sword:false,dash:!!run?.mods.dash}
 }
 function indicator(g){
  const t=P.tesla,good=t.config.modules.includes('survival')&&!t.rebuildUsed;
  const color=good?'#ffb0ec':'#74e6e5';
  g.save();g.translate(289,25);g.strokeStyle=color;g.lineWidth=1.6;
  g.stroke(new Path2D('M-16 -7L0 -16L16 -7V8L0 17L-16 8Z'));
  pens(g).bolt(0,0,.78,color,null);
  g.fillStyle=color;g.font='10px '+FD;g.textAlign='center';g.textBaseline='middle';
  g.fillText(t.onFoot?'ПИЛОТ':good?'РЕЗЕРВ':t.rebuildUsed?'ИЗРАСХ.':'МЕХ',0,31,66);g.restore()
 }
 function clearTransient(){
  if(cargo)cargo.pull=false;
  for(const d of movingObjects)d.flying=false;
  use=cleanUse();shots=[];projectiles=[];cargo=null;movingObjects=[];drones=[];props=[];
  cd=0;noteUntil=0;tapBattle=0;spin=0;aim.down=false;
  p.trace=p.transition=p.arc=null;p.stand={};p.move=0;p.kick=0;
  p.aiming=false;p.aimUntil=0;p.lastX=P.x;p.lastY=P.y;
 }
 let lastRoom=null;
 function mount(){
  const changed=P.tesla!==p||lastRoom!==room;
  p=P.tesla;
  config=p.config;stats=p.values;rig=stats.model;slot=p.slot;time=clock();elapsed=p.age;S=suitScale;
  if(changed){clearTransient();lastRoom=room}
  p.x=P.x;p.y=P.y+13-(p.onFoot?192*pilotScale():sole()*S);
  p.view=P.view==='side'?(P.face<0?-1:1):P.view==='back'?2:0
 }
 function resetMode(foot){
  clearTransient();
  P.shield=P.ult=P.dashing=P.grabbed=false;P.paraT=0;
  P.tension=p.tension=p.energy=0;
  P.shEn=100;P.shDelay=P.shBroken=0;
  P.inv=P.reviveT=P.flickerT=foot?1.35:.8;
  p.onFoot=foot;
  p.slot=slot=3;
  P.hp=P.maxHp=playerStats().maxHp;
  p.transition={age:0,kind:foot?'burst':'rebuild',x:p.x,y:p.y,at:elapsed};
  p.pistolAt=elapsed+.22;
  spark(p.x,p.y,25,foot?'#ffa455':'#79ffed');
  text(P.x,P.y-88,foot?'КАТАПУЛЬТИРОВАНИЕ · 30 HP':'КОСТЮМ ВОССТАНОВЛЕН',foot?'#ffdc77':'#a2ffdd',14);
  sfx(foot?'boss':'ult');mount()
 }
 function eject(){
  if(!piloting()||P.tesla.onFoot||P.tesla.rebuildUsed)return false;
  mount();resetMode(true);return true
 }
 function recoverSuit(){
  if(!p.onFoot||P.tension<100||p.rebuildUsed||P.dead)return;
  p.rebuildUsed=true;resetMode(false)
 }
 function say(v){
  if(v===flashNote&&elapsed<noteUntil)return;
  flashNote=v;noteUntil=elapsed+.8;
  text(P.x,P.y-87,v,'#8effe9',12)
 }
 function tone(a,b,d){
  if(d>.15||a===490&&elapsed>(p.soundAt||0)){
   p.soundAt=elapsed+.28;sfx(a>480?'zap':'shoot')
  }
 }
 function change(n){
  if(p.onFoot)return;
  if(!n)for(let i=1;i<=3;i++){
   const j=(slot+i-1)%3+1;
   if(rig[parts[j][0]]!=='none'){n=j;break}
  }
  if(!n||n===slot||rig[parts[n][0]]==='none')return;
  p.slot=slot=n;cancelUse();shots=shots.filter(s=>s.ring);sfx('pick')
 }
 // Keep actor identity across frames. Multi-part bosses retain the engine's
 // precise hit areas and can never be dragged out of an attack animation.
 const adapters=new WeakMap();
 function adapt(e,prop=false){
  if(!adapters.has(e)){
   const liftable=prop||!BIG(e)&&!e.rig&&!e.anchored&&!e.sanctuary?.joints&&!['turret','creatorTower','sanObelisk','sanBook','lavaVent'].includes(e.type);
   const v={actor:e,liftable,prop,
    get x(){return e.x},set x(a){e.x=a},get y(){return e.y},set y(a){e.y=a},
    get hp(){return (prop?e.dead:!e.alive||e.hidden)?0:e.hp??1},
    get r(){return e.r||12},
    get stun(){return e.stunT||0},set stun(a){if(liftable&&!prop)e.stunT=max(a,e.stunT||0)}
   };adapters.set(e,v)
  }
  return adapters.get(e)
 }
 const usable=e=>e.alive&&!e.hidden&&!e.goldAlly&&Number.isFinite(e.x)&&Number.isFinite(e.y);
 function hit(v,damage,col,generates=true,part=null){
  if(!v||v.hp<=0||!run||state!=='run'||P.dead)return;
  const e=v.actor;
  if(v.prop){damageProp(e,damage);return}
  if(fitted('core')){
   if(v.breachUntil>elapsed)damage*=1.25;
   v.breachUntil=elapsed+3;e.slowT=max(e.slowT||0,3)
  }
  damageEnemy(e,damage*run.mods.dmg,{part,tensionHit:generates?{}:{tensionCounted:true}});
 }
 function ray(x,y,dx,dy,padding,range=2400){
  let at=tennBarrierFraction(x,y,dx*range,dy*range,padding),target=null,part=null;
  for(const d of drones){
   if(d.hp<=0||d===cargo)continue;
   const q=enemySegmentContact(d.actor,x,y,dx*range,dy*range,padding);
   if(q.first<at){target=d;at=q.first;part=q.part}
  }
  for(const d of props){
   if(d.hp<=0||d===cargo||d.flying)continue;
   const h=abs((d.x-x)*dy-(d.y-y)*dx),u=(d.x-x)*dx+(d.y-y)*dy;
   if(h>d.r+padding||u< -d.r)continue;
   const dist=max(0,u-Math.sqrt(max(0,(d.r+padding)**2-h*h)));
   if(dist<=range&&dist<at*range){at=dist/range;target=d;part=null}
  }
  return {len:min(1,at)*range,target,part,contact:at<=1}
 }
 function pilotFire(x,y){
  p.aimX=x;p.aimY=y;
  if(!(aim.down||tapBattle>0)||elapsed<p.pistolAt)return;tapBattle=0;
  p.kick=1;p.pistolAt=elapsed+.24;
  const m=pilotPose(),r=ray(m.x,m.y,m.dx,m.dy,2);
  p.trace={x:m.x,y:m.y,X:m.x+r.len*m.dx,Y:m.y+r.len*m.dy,at:elapsed};
  if(r.target)hit(r.target,14,'#6bffdb',true,r.part);
  sfx('shoot')
 }
 function simulateShots(dt){
  for(const b of projectiles){
   const speed=hypot(b.dx,b.dy)||1,ux=b.dx/speed,uy=b.dy/speed;
   const r=ray(b.x,b.y,ux,uy,b.rocket?11:b.electric?8:4,speed*dt);
   b.x+=r.len*ux;b.y+=r.len*uy;b.life-=dt;
   if(!r.contact)continue;
   b.life=0;
   if(b.rocket){
    shots.push({ring:true,x:b.x,y:b.y,t:.3});
    for(const d of drones.concat(props)){
     if(d===r.target||hypot(d.x-b.x,d.y-b.y)<95+d.r)
       hit(d,d===r.target?b.dmg:round(b.dmg*.48),'#ff9651',true,d===r.target?r.part:null)
    }
    spark(b.x,b.y,18,'#ffb978');sfx('aoe')
   }else if(r.target){
    if(b.electric)r.target.stun=.6+b.electric;
    hit(r.target,b.dmg,'#70ffff',true,r.part)
   }
  }
  projectiles=projectiles.filter(b=>b.life>0);
  shots=shots.filter(a=>(a.t-=dt)>0)
 }
 function moveObject(d,dx,dy){
  d.x=clamp(d.x+dx,A.x+d.r,A.x+A.w-d.r);d.y=clamp(d.y+dy,A.y+d.r,A.y+A.h-d.r)
 }
 function updateCargo(dt){
  if(cargo){
   if(cargo.hp<=0)releaseCargo();
   else {
    const d=cargo,a=handTip(d.side),dist=hypot(a.x-d.x,a.y-d.y)||1;
    const u=d.pull?min(1,dt*830/dist):1;
    moveObject(d,(a.x-d.x)*u,(a.y-d.y)*u);
    d.stun=.09;
    if(u>=1||d.pull&&(d.pullTime=(d.pullTime||0)+dt)>.92){d.pull=false;d.pullTime=0}
   }
  }
  for(const d of movingObjects){
   if(d.hp<=0)continue;
   const dx=d.dx*dt,dy=d.dy*dt;
   const wall=tennBarrierFraction(d.x,d.y,dx,dy,d.r);
   moveObject(d,dx*min(1,wall),dy*min(1,wall));d.stun=.09;
   const victim=drones.find(e=>e!==d&&e!==cargo&&e.hp>0&&hypot(d.x-e.x,d.y-e.y)<d.r+e.r);
   if(victim||wall<=1||d.x<=A.x+d.r||d.x>=A.x+A.w-d.r||d.y<=A.y+d.r||d.y>=A.y+A.h-d.r){
    if(victim)hit(victim,d.prop?92:61,'#ffba58');
    hit(d,d.prop?1000:victim?65:100,'#ffc079');d.stun=.6;d.flying=false;
    spark(d.x,d.y,15,'#ffbb51')
   }
  }
  movingObjects=movingObjects.filter(d=>d.flying&&d.hp>0)
 }
 function update(dt,s,tx,ty){
  mount();
  p.age+=dt;elapsed=p.age;
  const dx=P.x-p.lastX,dy=P.y-p.lastY,dist=hypot(dx,dy);
  p.lastX=P.x;p.lastY=P.y;
  p.move=P.moving&&dist<80?clamp(dist/max(.001,s.spd*dt),0,1):0;
  if(p.move){
   p.stepX=dx/dist;p.stepY=dy/dist;
   if(p.onFoot)p.driveStep=(p.driveStep+tau*dist/(pilotCycle*pilotScale()))%tau;
   else {
    const profileStep=abs(p.view)===1?dx:dy;
    const advance=rig.drive==='tank'?profileStep:rig.drive==='legs'?abs(profileStep):dist;
    p.driveStep+=driveAdvance(rig.drive,advance/S)
   }
  }
  p.pain=P.inv>.5?min(1,(P.inv-.5)*5):0;
  p.kick=max(0,p.kick-dt*7);
  const fighting=!!run&&state==='run'&&room.kind!=='shop'&&!P.dead&&room.endT==null;
  const free=!P.shield&&!P.grabbed&&P.paraT<=0&&!P.dashing;
  const useWeapons=free&&(fighting||state==='lobby'||state==='workshop');
  drones=fighting?enemies.filter(usable).map(e=>adapt(e)):[];
  props=fighting?(room.props||[]).filter(o=>!o.dead&&PDEF[o.k]).map(o=>adapt(o,true)):[];
  if(tapped('KeyQ'))change(0);
  for(let n=1;n<4;n++)if(tapped('Digit'+n))change(n);
  if(!useWeapons)tapBattle=0;
  else if(mouse.clicked)tapBattle=.53;
  else tapBattle=max(0,tapBattle-dt);
  aim.down=!!(mouse.down&&useWeapons);
  if(p.onFoot){
   if(aim.down||tapBattle>0)p.aimUntil=elapsed+.25;
   p.aiming=elapsed<p.aimUntil;pilotFire(tx,ty)
  }else{
   stats={...p.values,rate:p.values.rate*(run?.mods?.atkSpd||1)};
   p.face+=(clamp((tx-p.x)/80,-1,1)-p.face)*min(1,9*dt);
   const mountState=gunPose(aimMount(p.stand,slot===3?(tx-p.x)/S:parkedSide()*450,slot===3?(ty-p.y)/S:-285,dt),p.kick);
   cd=max(-dt,cd-dt);
   if(!free){use.charging=use.charge=0;use.discharge=use.tap=null}
   sideAction(dt,aim.down||tapBattle>0,tx,ty,true);updateCargo(dt);
   if(slot!==3)tapBattle=0;
   if(slot===3&&(aim.down||tapBattle>0)&&mountState.canFire&&cd<=0){
    tapBattle=0;
    fire(mountState);cd+=topCooldown();sfx('shoot')
   }
  }
  simulateShots(dt);
  if(free&&fighting&&(tapped('KeyC')||tapped('Space')||tapped('KeyE')&&!interactable())){
   p.tension=p.energy=P.tension;activateSkill()
  }
 }
 function paint(g){
  g.save();
  g.lineJoin='round';g.lineCap='round';
  if(p.onFoot){
   ground(g,p.x,p.y+191*pilotScale(),95*pilotScale(),'#10132a65');drawEscapePilot(g)
  }else{
   if(!p.parked)ground(g,p.x,p.y+sole()*S,120*S,['base','boost'].includes(rig.drive)?'#cd7bed88':'#17244860');
   g.translate(p.x,p.y);g.scale(S,S);
   if(!p.stand.wrist){
    gunPose(aimMount(p.stand,(p.view===-1?-1:1)*670,-344),0);
    tickArms(1/60,true)
   }
   renderUnit(g,p.stand,time,p.kick,p.move,p.driveStep,p.face,p.pain)
  }
  g.restore()
 }
 function draw(g){
  mount();
  const {O,glow,ink}=pens(g);
  g.save();paint(g);
  for(const d of drones)if(d.hp>0&&d.breachUntil>elapsed){
   g.save();g.translate(d.x,d.y-d.r+10);g.scale(.66,.66);drawBreach(g,d);g.restore()
  }
  if(cargo){
   const tip=handTip(cargo.side);
   beam(g,tip.x,tip.y,cargo.x,cargo.y,'#69ffdb',1)
  }
  if(!p.onFoot)handFX(g,true);
  drawSystems(g);
  for(const a of shots){
   if(a.ring){
    g.save();g.globalAlpha=a.t/.3;
    glow(a.x,a.y,100,'#ff9231b8');O(a.x,a.y,95*(1-(a.t/.3)**3),'#f580342f','#ffdb89',3);g.restore()
   }else if(slot===3&&p.stand.muzzle){
    const m=p.stand;
    beam(g,p.x+S*m.muzzle.x,p.y+S*m.muzzle.y,a.X,a.Y,a.c,2.4,min(1,a.t*22))
   }
  }
  for(const b of projectiles){
   if(b.electric)electricity(g,b.x,b.y,6+5*b.electric);
   else roundSprite(g,b.x,b.y,Math.atan2(b.dy,b.dx),b.rocket,b.rocket?1.32:.68)
  }
  g.restore()
 }
 function sight(q){
  mount();q.rocks=true;
  if(p.onFoot)return;
  if(slot===3&&p.stand.muzzle){
   const m=p.stand;q.x=p.x+S*m.muzzle.x;q.y=p.y+S*m.muzzle.y;q.a=m.angle
  }else if(slot!==3){
   const a=handTip(slot===1?-1:1),kind=slot===1?rig.left:rig.right;
   q.x=a.x;q.y=a.y;q.a=Math.atan2(q.my-q.y,q.mx-q.x);
   if(kind==='coil'){q.min=.2;q.charge=use.charge}
   if(kind==='grab')q.range=540;
   if(kind==='sword'||kind==='fist')q.range=48
  }
 }
 // Draw the standing scientist with empty hands in both selection panels.
 function portrait(g,x,y,height){
  const z=height/388,previous=time;
  g.save();
  try{
   time=clock();g.lineJoin='round';g.lineCap='round';
   ground(g,x,y,95*z,'#10132a65');
   drawEscapePilot(g,{x,y:y-192*z,view:0,driveStep:0,move:0,kick:0,pain:0},z,false)
  }finally{time=previous;g.restore()}
 }
 // Workshop displays fit the dock. Cutscenes retain the gameplay scale.
 function preview(g,x,y,h,dir=0,cfg=null,walk=0,motion=0,parked=false){
  const keep=[p,config,stats,rig,time,S,use,slot,cargo,spin];
  try{
   config=validated(cfg||selectedConfig());
   stats=calculate(config);rig=stats.model;S=h==null?suitScale:h/(sole()+315);
   use=cleanUse();slot=3;cargo=null;spin=0;time=clock();
   p={parked,x,y:y-sole()*S,view:dir,move:motion,driveStep:walk,kick:0,face:dir===-1?-1:1,pain:0,stand:{}};
   paint(g)
  }finally{[p,config,stats,rig,time,S,use,slot,cargo,spin]=keep}
 }
 function scene(g,x,y,walk,moving,face){
  if(P.tesla.onFoot){
   const z=pilotScale();drawEscapePilot(g,{x,y:y-192*z,view:face,driveStep:walk,move:moving?1:0,kick:0,pain:0},z);return
  }
  preview(g,x,y,null,face,P.tesla.config,walk,moving?1:0)
 }
 return {draw,update,shield,create,skills,carry,eject,indicator,sight,portrait,preview,scene}

 })();
 return {...partsAPI,stats:playerStats}
})();
