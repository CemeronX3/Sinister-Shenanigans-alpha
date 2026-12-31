// Wasteland • use a single articulated model per boss for the fight, title and replay.
const wastelandArt=(()=>{
 const {sin,cos,PI,atan2,hypot}=Math, tau=PI*2, ink='#100d20', deep='#21182a', ivory='#fff3d8';
 const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
 const copper=['#37253a','#66414a','#b56c43','#efa562','#ffe0a8'];
 const bone=['#463340','#875e51','#d09968','#ffe0a8','#fff7df'];
 const slate=['#1a162b','#383044','#635366','#a1888d','#ffdfc0'];
 const frost=['#111127','#252644','#454e78','#969dd7','#e3f6ff'];
 const ice=['#1c274e','#354e8a','#659fda','#adf3ff','#fcffff'];
 function art(g,flash){
  g.lineJoin='round';g.lineCap='round';
  function at(x,y,r,s,fn){
   g.save();g.translate(x,y);if(r)g.rotate(r);
   if(s!==1)g.scale(s,s);fn();g.restore()
  }
  function pair(fn){
   for(const d of [-1,1]){g.save();g.scale(d,1);fn(d);g.restore()}
  }
  function path(q){g.beginPath();g.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)g.lineTo(q[i],q[i+1])}
  function poly(q,c,e=ink,w=1.65){
   path(q);g.closePath();
   if(c){g.fillStyle=flash&&c!==ink?'#fff5eb':c;g.fill()}
   if(e){g.lineWidth=w;g.strokeStyle=e;g.stroke()}
  }
  function fill(q,c){poly(q,c,null)}
  function line(q,c,w=1){path(q);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
  function disc(x,y,r,c,edge=null,w=1,ry=r){
   g.beginPath();g.ellipse(x,y,r,ry,0,0,tau);if(c){g.fillStyle=c;g.fill()}
   if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke()}
  }
  function halo(x,y,r,c,power=.5){
   const z=g.createRadialGradient(x,y,0,x,y,r);
   z.addColorStop(0,c);z.addColorStop(.42,c+'66');z.addColorStop(1,c+'00');
   g.save();g.globalAlpha*=power;g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
  }
  function gem(x,y,w,h,light,mid,dark,edge=ink,z=1){
   poly([x,y-h,x+w,y,x,y+h,x-w,y],mid,edge,z);
   fill([x,y-h+.5,x,y+.8,x-w+.4,y],light);
   fill([x,y+h-.5,x,y+.8,x+w-.4,y],dark)
  }
  function bolt(x,y,r,pal,energy){
   at(x,y,0,r/10,()=>{
    poly([-9,-5,-3,-10,5,-9,10,-3,9,5,3,10,-5,9,-10,3],pal[1],ink,2.25);
    fill([-8,-5,-3,-9,4,-8,7,-5,2,-6,-7,3],pal[3]);
    disc(0,0,6,ink,pal[2],1);
    gem(0,0,3.65,4.5,ivory,energy||pal[2],pal[1],null);
    if(energy)halo(0,0,11,energy,.4)
   })
  }
  // Billet along a bone or a mechanical arm, local +x points to the next joint.
  function beam(x,y,X,Y,r,pal,taper=.72){
   const d=hypot(Y-y,X-x);
   if(d<4)return;
   at(x,y,atan2(Y-y,X-x),1,()=>{
    const a=d*.18,b=d*.79,w=taper*r;
    poly([0,-r*.6,a,-r,b,-w*.83,d,-w,d,w,b,w*.8,a,r,0,r*.65],pal[0],ink,1.9);
    fill([.7,-r*.38,a,-r+.85,b,-w*.7,d-.7,-w+.88,b,w*.36,a,r*.52],pal[2]);
    fill([1,-r*.38,a,-r+.85,b,-w*.7,d-.7,-w+.88,b,-w*.3,a,-r*.36],pal[4]);
    fill([a,r*.52,b,-w*.02,d,w*.7,b,w*.53],pal[1]);
    line([a,-r*.32,d*.55,-w*.31],pal[3],.8)
   })
  }
  function blink(x,y,w,h,color,dx=0,dy=0){
   at(x,y,0,1,()=>{
    poly([-w,0,-.48*w,-h,.48*w,-h,w,0,.48*w,h,-.48*w,h],ink,color,1.4);
    halo(dx,dy,1.09*w,color,.59);
    gem(dx,dy,h*.41,h*.89,'#fff',color,color,null);
    line([dx,dy-h*.57,dx,dy+h*.55],'#fffcef',1.03)
   })
  }
  function burst(x,y,r,c){
   fill([x-r,y,x-r*.16,y-.16*r,x,y-r*1.22,x+.16*r,y-r*.16,x+r,y,x+.16*r,y+.16*r,x,y+1.22*r,x-.16*r,y+.16*r],c)
  }
  return {at,pair,poly,fill,line,disc,halo,gem,bolt,beam,blink,burst}
 }
 function chief(g,b,x,y,t,target,card){
  g.save();g.translate(x,y);
  const {at,pair,poly,fill,line,disc,halo,gem,bolt,beam,blink,burst}=art(g,b.flash>0);
  const rage=b.phase===2, fire=rage?'#ff482d':'#ff8b3d',spark=rage?'#ffd384':'#ffb558';
  const bob=u=>sin(t*2.2+u),h=bob(.6)*1.5,wind=ease(t/.24),snap=ease((t-.20)/.43);
  const gaze=(u,v)=>target?atan2(target.y-y-v,target.x-x-u):1.4;
  if(!card)disc(0,112,116,'#0c081d62',null,0,12);
  function hand(x,y,ang,scale,clenched){
   at(x,y,ang,scale,()=>{
    const flex=clenched?6:1+sin(t*4);
    for(let i=-2;i<=2;i++){
     const j=Math.abs(i),u=-16+2*j,v=i*(5.95-flex*.33),fx=-23+2.25*j;
     line([-5,i*2.8,u,v,fx-2,v-i*.62],ink,4.1);
     line([-5,i*2.8,u,v],bone[2],1.7);
     poly([u+1,v-1,u-2,v+1.6,fx-1,v+1.2,fx-4+flex*.33,v-i*1.43+flex*.47,fx,v-1.5],bone[3],ink,.85);
     disc(u,v,1.41,copper[3],ink,.65)
    }
    poly([7,-6,-2,-9,-10,-6,-9,6,-3,9,7,5],slate[1],ink,1.8);
    fill([7,-5,-1,-7,-8,-5,-4,-1,3,-3],bone[2]);
    gem(-1,0,4,5,ivory,clenched?fire:copper[2],copper[1])
   })
  }
  // The jaw and the cannon retain their distinct shot origins.
  function pod(x,y,maw,scale){
   const live=b.atk===(maw?'spray':'volley'), color=maw?'#b7ff54':'#ff4245';
   const turn=maw?(card?.29:.52):-.34;
   const theta=(maw&&live&&b.sprayAng!=null?b.sprayAng:gaze(x,y))-turn;
   at(x,y,turn,scale,()=>{
    poly([-18,-10,-10,-17,10,-17,18,-10,15,9,9,15,-9,15,-15,9],slate[0],ink,2);
    pair(()=>{
     poly([4,-14,13,-21,12,-14,19,-10,14,3,11,-8],copper[2],ink,1.34);
     fill([6,-14,12,-19,9,-13,16,-10,12,-10],bone[3]);
     line([15,1,12,8,9,10],bone[2],1.65)
    });
    poly([-14,-10,-8,-14,9,-14,14,-10,8,-8,-8,-8],bone[3],ink,1);
    blink(0,maw?-4:0,11.2,maw?5.25:8,color,cos(theta)*3,sin(theta)*1.1);
    if(maw){
     const open=live?(card?snap:1):0,bot=11+open*(4+sin(t*25));
     fill([-11,2,11,2,9,bot,-9,bot],ink);
     for(let i=-2;i<=2;i++){
      const a=i*4.1;
      fill([a-1.8,2,a+1.8,2,a+.65,5.9+Math.abs(i)*.6],ivory);
      fill([a-1.6,bot,a+1.6,bot,a-1,bot-3.6],bone[3])
     }
     poly([-10,bot,-4,bot+1,5,bot+1,10,bot,5,bot+4,-6,bot+4],bone[1],ink,1.1);
     if(open)halo(0,8,17,color,.72*open)
    }else{
     pair(()=>line([1,12,7,10,10,7],copper[3],1.2));
     if(live)burst(0,0,8,'#fff')
    }
    if(live)halo(0,0,24,color,.38)
   })
  }
  for(const s of [-1,1]){
   const left=s<0,o=bob(left?2.1:3);
   const foot=left?FOOT_L:FOOT_R,fx=card?(left?-76-5*snap:84):foot[0],fy=card?34+o*2:foot[1]+o*1.6;
   const kx=card?50*s:left?-78:69,ky=card?11+o*3:46+o*4;
   beam(11*s,24+h,kx,ky,7.3,bone);
   beam(kx,ky,fx,fy,7.1,slate);
   at(kx,ky,atan2(fy-ky,fx-kx),1,()=>{
    const z=hypot(fy-ky,fx-kx);
    poly([4,-6,z*.44,-8,z*.8,-2,z*.39,3,5,5],copper[1],ink,1.3);
    fill([6,-5,z*.44,-7,z*.8,-2,z*.46,-3],bone[3])
   });
   bolt(kx,ky,8.6,copper,fire);
   pod(fx,fy,left,(left?1:.9)*(card?1.09:1));
   const anchor=left?HAND_L:HAND_R,slam=b.atk==='slam'&&left===(b.hand<0);
   let hx=anchor[0],hy=anchor[1]+bob(left?0:1.3)*3;
   let ex=left?-73:68,ey=(left?-56:-34)+bob(left?-.4:1)*5;
   if(card){hx=left?-112+22*wind-36*snap:98;hy=left?-28-27*wind+50*snap:-23-21*snap;ey=left?-49+21*snap:-7}
   if(slam){ey-=15;hx-=s*9;hy-=18}
   beam(25*s,-29+h,ex,ey,7.1,bone);
   beam(ex,ey,hx,hy,8,slate);
   at(ex,ey,atan2(hy-ey,hx-ex),1,()=>{
    const d=hypot(hy-ey,hx-ex);
    poly([3,-5,d*.3,-10,d*.84,-6,d*.88,5,d*.28,10,3,4],copper[1],ink,1.65);
    fill([5,-5,d*.3,-9,d*.82,-5,d*.41,-2,6,-1],bone[2]);
    line([8,-5,d*.3,-8,d*.73,-5],bone[4],1.4);
    fill([d*.3,8,d*.4,1,d*.85,-3,d*.84,4],slate[0]);
    for(let j=0;j<3;j++)line([d*(.45+.127*j),2,d*(.51+.127*j),5],copper[3],1.5)
   });
   bolt(ex,ey,9.1,copper,fire);
   if(!slam)hand(hx,hy,left?-.05+(card?.29*wind-.3*snap:0):PI+(card?-.46:.46),card?1.02:1,false);
   else{
    const u=b.count===0?Math.min(1,b.at/b.warn):1,xx=b.tx-x,yy=b.ty-y-130*(1-u)-8;
    bolt(hx,hy,6,slate,fire);
    halo(xx,yy,38,fire,.53);
    hand(xx,yy,left?0:PI+.5,1.2+.45*u,true)
   }
  }
  at(0,h,0,1,()=>{
   // Ribbed bronze gorget, split spinal keel and two bone mantles.
   poly([-25,-34,25,-34,18,2,12,31,1,54,-13,46,-19,10],deep,ink,2.5);
   fill([0,-8,-13,-2,-7,42,0,50,8,23],slate[1]);
   pair(s=>{
    poly([3,18,19,12,24,25,15,36,10,28,4,34],slate[1],ink,1.8);
    fill([6,19,18,14,20,19,8,25],copper[2]);
    poly([8,-36,25,-49,46,-39,41,-22,30,-18,25,-26,17,-18],bone[1],ink,2.25);
    fill([10,-36,25,-47,44,-39,29,-39,21,-29],s<0?bone[4]:bone[3]);
    fill([24,-32,29,-39,44,-39,39,-32],bone[2]);
    fill([25,-30,40,-30,34,-22],slate[0]);
    gem(32,-32,4,5,ivory,fire,copper[1],ink,1.35);
    for(let j=0;j<4;j++){
     const a=22-j*1.85,y=-29+10.3*j;
     poly([a,y,a-1,y+8,4,y+16,0,y+11],j===0?copper[2]:bone[1],ink,1.6);
     fill([a-1,y+1,a-3,y+5,4,y+13,2,y+11],s<0?bone[3]:bone[2])
    }
    line([10,26,5,42,.5,48],copper[3],1)
   });
   poly([-20,-38,0,-34,20,-38,13,-25,0,-16,-13,-25],slate[0],ink,2);
   gem(0,-21,10,14,copper[2],slate[1],deep,ink,2);
   gem(0,-21,6,9,ivory,fire,'#a31b24');
   halo(0,-21,rage?32:20,fire,.5);burst(0,-21,4.1,ivory);
   gem(0,27,6,10,bone[4],copper[2],copper[1])
  });
  beam(0,-51,0,-32,5.1,slate);
  const a=gaze(0,-63);
  at(1+cos(a)*1.5,-62+2*bob(.3),.05*cos(a),1,()=>{
   // A scorched crown, single eye and hinged tooth row.
   pair(()=>{
    poly([8,-12,15,-17,24,-26,21,-10,14,2],copper[1],ink,2);
    fill([12,-10,23,-24,19,-13],bone[3])
   });
   poly([-19,-10,-11,-18,0,-15,11,-18,19,-10,16,5,11,10,9,17,-9,17,-12,10,-17,5],bone[1],ink,2.3);
   fill([-17,-10,-9,-16,2,-13,13,-15,16,-8,9,-5,-10,-4,-15,2],bone[3]);
   fill([-14,-10,-8,-15,-2,-12,-8,-11],bone[4]);
   poly([-16,-5,-4,-8,11,-7,16,-3,12,8,0,12,-13,7],ink,copper[3],1.15);
   blink(0,0,12.6,6.9,fire,cos(a)*3.4,sin(a)*1.34);
   halo(0,0,22,fire,rage?.8:.24);
   const jaw=13+(rage?1+sin(10*t):.42*sin(t*3));
   fill([-11,9,11,9,10,jaw+6,-10,jaw+6],ink);
   for(let i=-2;i<=2;i++){
    const u=i*4.1;
    fill([u-1.6,9.8,u+1.6,9.8,u+.9,15+Math.abs(i),u-1,14],ivory)
   }
   poly([-10,jaw+3,0,jaw+5,10,jaw+3,7,jaw+8,-7,jaw+8],copper[1],ink,1.3);
   gem(0,-14,4,7,ivory,spark,copper[1],ink,1.45)
  });
  g.restore()
 }
 // Compass head, iris, armoured claws and vortex are shared by the two incarnations.
 function insignia(g,b,cold,energy,t){
  const {at,poly,fill,line,disc,halo,gem,bolt,burst,beam}=b;
  const metal=cold?frost:copper,edge=cold?ice:bone,white=cold?'#f6fdff':ivory,mid=cold?'#6eaffc':'#fd9643';
  function iris(x,y,r,ox,oy){
   at(x,y,0,r/15,()=>{
    disc(0,0,15,ink,metal[3],.8);
    halo(0,0,22,energy,.28);
    const ray=[0,-14.8,12.82,7.4,-12.82,7.4];
    for(let d=0;d<2;d++){
     poly(ray,null,ink,2.7);poly(ray,null,energy,1.25);g.rotate(PI)
    }
    halo(ox,oy,9,energy,.8);
    gem(ox,oy,4.3,7.3,white,energy,mid,ink,.9);
    burst(ox,oy,3.5,white)
   })
  }
  function crown(x,y,tilt,size,ox,oy,power){
   at(x,y,tilt,size,()=>{
    const r=cold?34:35;
    halo(0,0,55,mid,.22+power*.28);
    disc(0,0,r,null,metal[3]+'b3',.55);
    disc(0,0,r-2.8,null,edge[3]+'8c',.42);
    for(let i=0;i<8;i++){
     at(0,0,(i+.5)*PI/4+t*.16,1,()=>{
      gem(0,-r,1.45,3.2,white,energy,metal[1],ink,.78)
     })
    }
    // Each point has a split polished facet and an inset bevel.
    for(let j=0;j<2;j++)for(let i=0;i<4;i++){
     const theta=i*PI/2+(1-j)*PI/4;
     const top=j&&i===0,h=j?(top?43:38):30+2*sin(2*t);
     at(0,0,theta,1,()=>{
      poly([-11,-12,-8,-22,0,-h,8,-22,11,-12],metal[0],ink,2);
      fill([-9,-14,-7,-22,0,-h+2,0,-24],metal[3]);
      fill([0,-h+2,6,-22,9,-14,0,-20],metal[1]);
      fill([0,-h+2,0,-25,-4,-21],edge[4]);
      poly([-7,-15,0,-26,7,-15,0,-11],metal[0],metal[2],.77);
      if(j)gem(0,-25,1.85,4,white,energy,mid,ink,.72)
     })
    }
    for(let i=0;i<8;i++){
     g.rotate(PI/4);
     fill([0,-22,8,-19,12,-12,0,-16],i<4?metal[1]:metal[2]);
     line([0,-22,8,-19,12,-12],metal[3],.67)
    }
    disc(0,0,18.6,ink,metal[3],1.26);
    iris(0,0,17.7,ox,oy);
    if(power){disc(0,0,19.4,null,energy,1.2+power);halo(0,0,34,energy,.25*power)}
    burst(-13.5,-12.5,2.8+sin(t*3)*.79,white)
   })
  }
  function claw(x,y,angle,size,spread){
   at(x,y,angle,size,()=>{
    for(let i=-2;i<=2;i++){
     const k=Math.abs(i),u=i*4.73,v=15-k*1.7,dx=u*(1+spread*.34),dy=v+9-1.4*k+sin(t*3+i)*1.4;
     beam(i*2.8,3,u,v,2.3,metal);
     poly([u-2,v,u,v-2,u+2,v,dx,dy,dx-2,dy+3],edge[2],ink,1.08);
     line([u,v,dx-.4,dy-1],edge[4],.9)
    }
    poly([-9,-2,-5,-8,6,-8,9,-2,7,7,0,10,-8,6],metal[1],ink,1.4);
    fill([-8,-2,-5,-7,5,-7,1,-4,-3,-2,-7,4],metal[3]);
    gem(0,0,4.5,6,white,energy,mid);
    burst(0,0,3,white)
   })
  }
  function vortex(x,y,scale,spin,power){
   at(x,y,spin,scale,()=>{
    halo(0,0,27+power*13,energy,.35+power*.4);
    disc(0,0,18,ink,metal[3],1.2);
    disc(0,0,15.6,metal[0],ink,1.3);
    for(let i=0;i<4;i++){
     g.rotate(PI/2);
     poly([-4,-17,0,-23,5,-17,0,-15.2],metal[2],ink,1.12);
     fill([-3,-17,0,-22,0,-16],white)
    }
    const spiral=[];
    for(let i=0;i<52;i++){
     const a=i*.225,r=1+i*.248;
     spiral.push(cos(a)*r,sin(a)*r)
    }
    line(spiral,mid+'94',4.9);line(spiral,energy,2.37);line(spiral,white,.83);
    burst(0,0,4,white);
    if(power>.05){
     g.save();g.globalAlpha*=power;
     disc(0,0,23+4*power,null,energy,.65);
     for(let i=0;i<6;i++){g.rotate(PI/3);burst(0,-23-4*power,2.4,white)}
     g.restore()
    }
   })
  }
  return {iris,crown,claw,vortex}
 }
 function star(g,b,x,y,sc,t,target,mode){
  const hot=b.phase===2,stop=b.atk==='stoplight',card=mode==='card',body=mode==='battle';
  const energy=stop?(b.eyeCol==='blue'?'#56dcff':'#ff8424'):hot?'#ff7229':'#ffe1a4';
  const intensity=stop?1:b.atk==='glow'?ease(b.at/2):hot?.64:0;
  const bob=sin(t*2)*(card?1.2:4);
  const angle=target?atan2(target.y-20-y+72*sc,target.x-x):PI/2;
  const face=target&&target.x<x?-1:1,lx=cos(angle)*face,ly=sin(angle);
  const lift=ease(t/.57);
  g.save();g.translate(x,y+bob);g.scale(face*sc,sc);
  const tools=art(g,b.flash>0);
  const {at,pair,poly,fill,line,disc,halo,gem,bolt,beam,blink,burst}=tools;
  const {crown,claw,vortex}=insignia(g,tools,false,energy,t);
  if(body)disc(0,104-bob,47,'#0b081b58',null,0,9);
  // Two elongated split greaves, hanging below a floating breastplate.
  pair(s=>{
   const tilt=.067+.025*sin(t*2+s);
   at(9,29,tilt,1,()=>{
    beam(0,0,8,35,6.7,slate);
    poly([-4,4,6,0,10,30,5,26,2,32],copper[1],ink,1.92);
    fill([-3,5,1,5,5,26],bone[2]);
    poly([1,34,7,28,14,32,13,61,16,71,10,77,4,68],slate[0],ink,2);
    fill([2,35,6,36,8,64,11,73,5,67],slate[2]);
    fill([7,40,12,36,10,68],copper[2]);
    line([4,59,10,69,13,64],bone[2],1.2);
    gem(7,33,7,8,bone[3],copper[2],copper[1],ink,1.4)
   });
   poly([6,-5,19,-12,26,17,33,44,21,36,18,53,10,28],slate[0],ink,2);
   fill([17,-3,22,18,30,40,20,30],slate[2]);
   line([12,21,18,45,21,32,26,36],copper[3],1.1)
  });
  for(let j=0;j<4;j++)poly([-12+j,2+6*j,0,6+6*j,12-j,2+6*j,9-j,10+6*j,0,14+6*j,-9+j,10+6*j],j%2?slate[1]:slate[2],ink,1.55);
  pair(s=>{
   poly([0,32,0,26,18,21,25,26,20,36,5,39],copper[1],ink,2);
   fill([1,28,18,22,23,26,17,25,2,32],bone[3])
  });
  gem(0,31,8,10,ivory,copper[3],copper[1],ink,2);
  gem(0,31,3.2,5,ivory,energy,copper[2]);
  // Swept shoulder vanes; the copper edges separate them from the head.
  pair(s=>{
   at(23,-28,.038*sin(t*1.92+s),1,()=>{
    poly([-12,0,1,-20,21,-54,19,-30,11,-14,27,-22,48,-40,37,-14,12,7],slate[1],ink,2.2);
    fill([-7,-1,20,-51,15,-25],copper[2]);
    fill([11,-14,36,-28,47,-38,31,-15,10,-6],bone[3]);
    fill([13,-4,42,-26,33,-14,16,-4],copper[2]);
    line([1,-17,18,-48],ivory,1.2)
   });
   const w=s<0,hx=w?(card?72+7*lift:48+2*sin(t*2)):card?42:48;
   const hy=w?(card?14-19*lift:49+sin(t*2)*3):card?14:55+sin(t*2.4)*4;
   const ex=card?50:46,ey=card?(w?8:-3):15+sin(t*2+s)*2;
   beam(31,-28,ex,ey,6.3,slate);beam(ex,ey,hx,hy,7,copper);
   at(31,-28,-atan2(ex-31,ey+28),1,()=>{
    poly([-7,2,6,-2,9,17,3,29,-4,22],slate[1],ink);
    fill([5,2,7,17,4,24,2,14],copper[2]);
    line([-4,10,0,15,6,12],bone[2],1.1)
   });
   bolt(ex,ey,7.5,slate,energy);
   if(w){
    const rot=card?.28-.25*lift:-.14-.06*sin(t*2),z=card?-70:55;
    at(hx,hy,rot,1,()=>{
     const dir=Math.sign(z);
     beam(0,-dir*17,0,z-dir*13,3.95,bone,.79);
     gem(0,-dir*17,4.2,7.6,ivory,copper[2],copper[1]);
     gem(0,z-dir*19,6,9,ivory,copper[2],copper[1]);
     vortex(0,z,card?1.02:.92,t*1.5+lift,card?lift:b.atk==='spiral'?1:intensity);
     bolt(0,0,8.6,slate,energy);
     for(let i=-1;i<2;i++)line([-6,i*3,-2,i*3-1],bone[3],1.7)
    })
   }else claw(hx,hy,card?.33:-.07+.11*sin(t*2),.97,.7)
  });
  poly([-36,-36,-16,-41,0,-35,17,-41,36,-36,30,-12,17,3,0,11,-17,3,-30,-12],slate[0],ink,2.4);
  pair(s=>{
   poly([5,-30,20,-39,36,-44,47,-29,35,-13,27,-19,18,-10],slate[1],ink,2);
   fill([9,-30,35,-42,45,-30,34,-35],s<0?bone[3]:copper[2]);
   fill([25,-25,43,-29,35,-16],slate[2]);
   gem(34,-28,6.8,7.8,bone[3],copper[2],copper[1],ink,1.3);
   for(let j=0;j<3;j++){
    const u=23-j*3,v=-19+j*7;
    poly([u+6,v,u+5,v+7,0,v+20,0,v+14],copper[1],ink,1.4);
    fill([u+5,v+1,u+3,v+5,0,v+17,0,v+15],j===1?slate[3]:bone[2])
   }
  });
  poly([-24,-18,-12,-34,12,-34,24,-18,13,-3,0,1,-13,-3],copper[1],ink,2.5);
  line([-22,-18,-11,-32,11,-32,16,-26],bone[3],1.7);
  blink(0,-18,17,10.5,energy,lx*6,ly*2);
  if(intensity)halo(0,-18,32,energy,.36*intensity);
  crown(lx*3,-72+ly*2,.05*lx,.99,lx*2.6,ly*1.8,intensity);
  if(b.atk==='ring'||b.atk==='glow'||stop)halo(0,-50,23,energy,.52);
  g.restore()
 }
 function ruin(g,t,flash,hot,pose,card){
  g.save();g.scale(3,3);
  const tools=art(g,flash),{at,pair,poly,fill,line,disc,halo,gem,bolt,beam,burst}=tools;
  const energy=hot?'#d2acff':'#92eaff',cold='#f0faff',amethyst='#849bff';
  const {iris,crown,claw,vortex}=insignia(g,tools,true,energy,t);
  const wind=ease(t/.43),strike=1-(1-Math.max(0,Math.min(1,(t-.40)/.42)))**4,settle=ease((t-.78)/.44);
  const power=card?.24+.75*wind-.21*settle:pose.charge;
  function strut(x,y,X,Y,r,wrist=false){
   beam(x,y,X,Y,r,frost,.65);
   const d=hypot(X-x,Y-y);
   at(x,y,atan2(Y-y,X-x),1,()=>{
    poly([3,-r*.8,d*.25,-r*1.3,d*.66,-r*.99,d-3,-r*.33,d*.65,r*.8,d*.26,r,3,r*.5],frost[0],ink,1.5);
    fill([3,-r*.6,d*.25,-r*1.19,d*.65,-r*.86,d-3,-r*.33,d*.66,-r*.39,d*.28,-r*.42],frost[3]);
    fill([d*.15,r*.25,d*.41,-r*.34,d*.83,-r*.3,d*.57,r*.46,d*.28,r*.71],frost[1]);
    line([3,-r*.66,d*.25,-r*1.22,d*.64,-r*.95,d-2,-r*.33],cold,1.05);
    line([d*.42,r*.86,d*.65,r*.7,d*.82,r*.15],frost[3],.67);
    gem(d*.39,.1,d*.19,r*.39,cold,wrist?energy:frost[3],ice[1],ink,.9)
   })
  }
  const elbowX=(259+63*wind-35*strike)/3,elbowY=(76-83*wind+87*strike)/3;
  if(card){
   const ex=(-229-16*wind+14*strike)/3,ey=(71+15*strike)/3;
   const wx=(-162+33*strike)/3,wy=(175-29*strike)/3;
   strut(-49,-28,ex,ey,8);
   strut(ex,ey,wx,wy,6,true);
   bolt(ex,ey,7,ice,energy);
   claw(wx,wy,-.16-.2*strike,.94,1);
   strut(48,-29,elbowX,elbowY,8)
  }else{
   // Keep (153,-84) and the (60,437) local staff tip in sync with staffTip().
   at(-51,-28,-.012*sin(t*2.1),1,()=>{
    strut(0,0,-4,63,7.3);strut(-4,63,-1,144,6,true);
    bolt(-4,63,7.1,frost,energy);claw(-1,144,.02+.06*sin(t*2.8),1.05,1)
   });
   at(51,-28,pose.angle,1,()=>{
    strut(0,0,5,55,7.5);
    strut(5,55,12,110,7.8,true);
    bolt(5,55,7.6,frost,energy);
    beam(12,108,20,437/3,3.7,ice,.83);
    bolt(12,110,7.5,frost,energy);
    vortex(20,437/3,.76+.07*pose.recoil,t*.9+power*6,power)
   })
  }
  // The dark shell tapers to a suspended ice crystal instead of legs.
  poly([0,-17,39,-23,30,16,15,33,14,45,27,55,0,91,-27,55,-14,45,-15,33,-30,16,-39,-23],frost[0],ink,2.4);
  pair(s=>{
   const edge=s<0?ice[4]:frost[3];
   at(26,-16,.019*sin(t*2),1,()=>{
    poly([0,6,9,-23,26,-56,22,-24,55,-32,31,-8,14,9,1,29,-12,37],frost[1],ink,2.2);
    fill([4,-4,23,-51,17,-21],frost[3]);
    fill([9,-17,25,-54,19,-29],cold);
    fill([17,-12,54,-31,32,-9,11,-3],frost[2]);
    line([0,0,11,-25,25,-54,21,-23,52,-31],edge,1.27);
    poly([-7,9,2,-8,51,-29,26,-3,11,10,8,1],frost[0],ink,1.7);
    fill([1,-7,49,-27,22,-10,6,-4],edge);
    fill([5,-2,39,-18,24,-5,11,5],frost[2]);
    gem(15,-7,5.8,5.2,cold,ice[2],ice[1],ink,1.31)
   });
   poly([2,23,25,11,36,-8,31,17,19,33,2,40],frost[1],ink,1.5);
   line([3,32,19,25,27,17],edge,1.36);
   fill([3,37,20,27,29,18,17,34,3,40],frost[2]);
   poly([0,42,17,38,14,43,29,54,0,90],frost[1],ink,1.8);
   fill([1,43,15,39,9,46,25,54,0,85],frost[0]);
   fill([11,46,23,55,4,78,18,56],frost[2]);
   line([15,45,27,54,0,88],edge,1.11);
   line([14,48,19,55,6,72],amethyst,.82);
   gem(23,54,2.6,3.6,cold,energy,ice[1],null)
  });
  const c=56+sin(t*3);
  halo(0,c,21,energy,.45);
  disc(0,c,11.4,null,frost[3],.66);
  gem(0,c,6,14,cold,ice[2],ice[1],cold,.83);burst(0,c-2,3.5,cold);
  // Two-tone tongues of frost swirl past the socket and stay behind the iris.
  halo(0,0,46,energy,.45);
  for(let i=0;i<16;i++){
   const a=i*tau/16-.06*t,flare=.95+.19*sin(t*6+i*3.6),rise=(12+(i%3)*1.9+Math.max(0,-sin(a))*20)*flare;
   at(cos(a)*10,sin(a)*10,a,1,()=>{
    const bend=2.6*sin(t*4+i)+4.1;
    fill([-4,-6,rise*.34,-4,rise*.57,bend,rise,bend-1,rise*.66,bend+3,rise*.32,6,-4,6],i%3?ice[3]:amethyst);
    fill([-5,-5,rise*.33,-3,rise*.54,bend,rise*.86,bend,rise*.56,bend+1,rise*.27,5,-5,6],cold)
   })
  }
  disc(0,0,14.5,cold);iris(0,0,13.5,0,0);
  for(let j=0;j<9;j++){
   const f=(t*.73+j*.37)%1;
   g.save();g.globalAlpha*=(1-f)*.9;
   burst(sin(j*3.46)*21+sin(4*t+j)*3,-13-f*32,1.05+j%3*.41,cold);g.restore()
  }
  at(0,-63+sin(t*2.7)*1.3,.023*sin(t*1.8),1,()=>{
   pair(s=>{
    poly([6,-20,20,-31,18,-17,39,-4,31,3,44,13,42,26,32,34,35,16,23,12,26,26,8,16],frost[1],ink,1.75);
    fill([13,-14,19,-28,17,-15,36,-4,26,-4],frost[3]);
    fill([31,5,43,14,41,23,35,30,39,15],frost[2]);
    line([19,-29,18,-16,38,-4,30,3,43,14,41,26,33,33,36,15,24,12],cold,.99);
    gem(36,14,2.5,4.8,cold,energy,ice[1],ink,.8)
   });
   // A broken, hooked corona with a dark centre distinguishes the awakened form.
   halo(0,-1,52,energy,.39);
   disc(0,0,33,null,ice[3]+'a8',.63);
   disc(0,0,30,null,frost[3]+'98',.44);
   pair(s=>{
    poly([0,-41,10,-21,22,-28,19,-16,36,-13,24,-3,33,2,21,8,22,18,10,14,0,32,-1,2],frost[0],ink,2.2);
    fill([0,-39,9,-19,20,-26,16,-11,4,-9],frost[2]);
    fill([0,-39,4,-19,0,-14],s<0?cold:ice[2]);
    fill([5,-9,34,-12,23,-5,16,-4],frost[3]);
    fill([2,9,9,14,0,30],frost[2]);
    line([0,-39,10,-20,21,-27,18,-16,35,-13,23,-3,32,2,20,8,21,17,10,13,0,30],s<0?cold:ice[3],1.11);
    gem(12,-26+sin(t*3+s),2.1,4.1,cold,energy,ice[1],ink,.85)
   });
   disc(0,0,21,ink,ice[4],1.08);
   halo(0,0,27,energy,.56);
   for(let j=0;j<2;j++){
    poly([0,-18.7,16.2,9.35,-16.2,9.35],null,cold,1.18);
    g.rotate(PI)
   }
   gem(0,0,6.5,8.1,cold,energy,ice[2],ice[4],.84);
   burst(0,0,5.8,cold)
  });
  if(card){
   const x=(134+70*wind-536*strike+34*settle)/3,y=(142-47*wind+strike+12*settle+5*sin(t*4))/3;
   const handX=(elbowX+x)*.5,handY=elbowY+(y-elbowY)*.64+(46-32*strike)/3;
   strut(elbowX,elbowY,handX,handY,7.6,true);bolt(elbowX,elbowY,8,ice,energy);
   beam(handX,handY,x,y,4,ice);bolt(handX,handY,7,frost,energy);
   vortex(x,y,.82+.2*wind+.87*strike-.16*settle,t*2+strike*3.6,power)
  }
  g.restore()
 }
 return {chief,star,ruin}
})();
