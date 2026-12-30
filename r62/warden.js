// Warden v15. The game stores its walking phase in radians.
function wardenStrideRate(lv){
  return Math.PI*2*[1.965,1.935,1.903,1.874,1.85][lv-1];
}
function createWardenStride({PLAYER_HEIGHT,drawSpear,drawWardenArm,drawWardenHead,ellipse,line}){
let ctx;
function drawSleeve(h,dir,root,p){
  const side=dir===1||dir===2;
  const x0=side?root.x:Math.sign(root.x)*.118*h;
  const y0=side?root.y:-.704*h;
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x0,y0);
  if(!side)ctx.lineTo(root.x,root.y);
  const fx=p.x-p.elbowX,fy=p.y-p.elbowY;
  const clip=Math.min(.44,.045*h/Math.max(.01,Math.hypot(fx,fy)));
  ctx.lineTo(p.elbowX,p.elbowY);ctx.lineTo(p.x-clip*fx,p.y-clip*fy);
  ctx.strokeStyle='#0b0e19';ctx.lineWidth=.092*h;ctx.stroke();
  ctx.strokeStyle='#1b1c28';ctx.lineWidth=.080*h;ctx.stroke();
  const x=p.elbowX-root.x,y=p.elbowY-root.y;
  ctx.translate(root.x,root.y);ctx.rotate(Math.atan2(y,x));
  const sign=(x<0?1:-1)*(side?-1:1);
  ctx.lineWidth=.006*h;ctx.strokeStyle='#414251';
  ctx.beginPath();ctx.moveTo(.01*h,sign*.029*h);ctx.lineTo(.103*h,sign*.029*h);ctx.stroke();
  ctx.restore()
}
function launcher(arm,h,flash){
  ctx.save();
  ctx.translate(arm.elbowX,arm.elbowY);
    ctx.rotate(arm.a);
    const muzzle=h*.255;
    ctx.fillStyle='#101116';
    ctx.fillRect(2,-9,muzzle-5,18);
    ctx.fillStyle='#373842';
    ctx.fillRect(5,-7,h*.137,14);
    ctx.fillStyle='#6b6b75';
    ctx.fillRect(7,-6,h*.106,2);
    ctx.fillStyle='#d71b25';
    ctx.fillRect(9,-1,h*.097,2);
    for(const side of [-1,1]){
      line(h*.106,side*6,muzzle-4,side*7,4,'#545560');
      line(muzzle-9,side*7,muzzle,side*10,3,'#ec1723');
    }
    if(flash)for(const side of [-1,1])line(muzzle,side*7,muzzle+9,side*7,3,'#ffc794');
  ctx.restore()
}
function advancedChest(h,dir){
  const facing=dir===1?-1:1;
  ctx.save();
  ctx.scale(facing*h,h);
  function plate(points,fill,edge='#101117'){
    ctx.beginPath();
    points.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo'](x,y));
    ctx.closePath();
    ctx.fillStyle=fill;ctx.fill();
    ctx.strokeStyle=edge;ctx.lineWidth=.009;ctx.stroke();
  }
  plate([[-.079,-.747],[.038,-.744],[.082,-.677],[.061,-.559],[.054,-.361],[-.073,-.357],[-.087,-.53]],'#15151e');
  plate([[-.103,-.715],[-.059,-.722],[-.030,-.664],[-.038,-.502],[-.077,-.487],[-.108,-.55]],'#1b1b24');
  plate([[-.050,-.721],[.040,-.717],[.061,-.685],[.038,-.660],[-.041,-.670]],'#34353f');
  plate([[-.051,-.659],[.063,-.655],[.049,-.487],[.032,-.449],[-.047,-.462]],'#373843','#2d2e39');
  line(-.079,-.690,-.066,-.531,.015,'#a81522');
  line(-.057,-.675,-.032,-.641,.012,'#e31922');
  line(.075,-.675,.065,-.617,.014,'#e31922');
  line(.065,-.617,.047,-.607,.014,'#e31922');
  plate([[-.052,-.665],[.049,-.663],[.044,-.588],[.025,-.561],
    [.031,-.480],[.005,-.450],[-.035,-.468],[-.045,-.551]],'#15151e','#101117');
  line(-.046,-.657,.043,-.655,.010,'#43444e');
  line(-.039,-.643,-.032,-.553,.007,'#31323d');
  const coreCenter=.018;
  const coreTriangle=(radius,top,tip,fill,edge)=>
    plate([[coreCenter-radius,top],[coreCenter+radius,top],[coreCenter,tip]],fill,edge);
  coreTriangle(.058,-.607,-.508,'#111218','#53545e');
  coreTriangle(.045,-.595,-.523,'#cc1826','#771722');
  coreTriangle(.029,-.582,-.539,'#fff4ee','#ff7b82');
  line(-.039,-.505,-.016,-.480,.012,'#d01d27');
  line(.042,-.518,.026,-.478,.012,'#e31922');
  for(let i=0;i<2;i++)line(-.016,-.503+i*.015,.014,-.499+i*.015,.007,'#63646e');
  plate([[-.072,-.451],[.053,-.445],[.052,-.365],[-.072,-.362]],'#292a33');
  line(-.062,-.426,.043,-.420,.019,'#e31922');
  line(-.062,-.390,.043,-.385,.009,'#9b1924');
  line(-.11,-.763,.137,-.745,.022,'#111219');
  line(-.10,-.763,.126,-.747,.011,'#3b3d48');
  plate([[.114,-.764],[.152,-.761],[.150,-.733],[.110,-.736]],'#272730');
  for(let i=0;i<3;i++)line(.120+i*.009,-.755,.119+i*.009,-.741,.004,'#ef2830');
  ctx.restore();

}

function chest(h,level,dir,tie){
  const profile=dir===1||dir===2;
  if(level===4&&profile){
    advancedChest(h,dir);
    return;
  }
  const rear=dir===3;
  const facing=dir===1?-1:1;
  const armored=level>0;
  const orange=level===3;
  const plate=level===4?'#373840':orange?'#e35b24':'#555565';
  const jacket='#15151e';
  const pants=level===4?'#262730':orange?'#d44917':armored?'#171821':'#171a37';
  const chestWidth=profile?.136:.216;

  ctx.save();
  ctx.scale(h,h);
  function panel(x,y,w,h,fill){
    ctx.fillStyle='#0d0e16';
    ctx.fillRect(x-.005,y-.005,w+.01,h+.01);
    ctx.fillStyle=fill;
    ctx.fillRect(x,y,w,h);
  }
  panel(-chestWidth/2,-.75,chestWidth,.406,jacket);
  panel(-chestWidth/2,-.75,chestWidth,.024,orange?'#e35b24':'#343543');
  if(profile){
    panel(facing*.042-.022,-.727,.044,.30,armored?plate:'#d4d6e0');
    if(armored)panel(facing*.064-.029,-.576,.058,.061,'#d8d9e4');
  }else if(rear){
    if(armored){
      panel(-.085,-.723,.17,.258,plate);
      panel(-.062,-.700,.124,.205,'#30323e');
    }
  }else{
    ctx.fillStyle=armored?(orange?'#913b22':'#41424f'):'#d9dae4';
    ctx.beginPath();
    ctx.moveTo(-.083,-.731);ctx.lineTo(.083,-.731);
    ctx.lineTo(.05,-.398);ctx.lineTo(-.05,-.398);
    ctx.closePath();ctx.fill();
    if(armored){
      panel(-.050,-.621,.100,.100,'#252732');
      if(level!==4)ellipse(0,-.571,.031,.031,'#d9dce6');
      if(level>=2&&level!==4){
        panel(-.088,-.659,.176,.027,'#aac939');
        panel(-.081,-.501,.162,.027,'#aac939');
      }
    }else{
      ctx.save();ctx.translate(0,-.718);ctx.rotate(tie);ctx.translate(0,.718);ctx.fillStyle='#626bc1';
      ctx.beginPath();
      ctx.moveTo(-.026,-.724);ctx.lineTo(.026,-.724);ctx.lineTo(.014,-.685);
      ctx.lineTo(.02,-.464);ctx.lineTo(0,-.441);ctx.lineTo(-.02,-.464);
      ctx.lineTo(-.014,-.685);ctx.closePath();ctx.fill();ctx.restore();
    }
  }
  if(armored)panel(-chestWidth/2,-.387,chestWidth,.038,level===4?'#c91922':rear?'#484955':'#98b639');
  if(armored&&!profile){
    for(const side of [-1,1]){
      panel(side*.135-.026,-.758,.052,.027,plate);
      panel(side*.175-.019,-.760,.038,.033,orange?'#e35b24':'#b1b4c4');
    }
  }
  if(level===4){
    const width=chestWidth*.47,red='#e31922',steel='#3e3f49';
    panel(-width,-.735,width*2,.045,'#252630');
    panel(-width*.73,-.731,width*1.46,.012,steel);
    for(const side of [-1,1]){
      const flank=side*width;
      line(flank,-.705,side*width*.73,-.651,.019,red);
      line(side*width*.73,-.558,side*width*.91,-.463,.018,red);
      line(side*width*.91,-.463,side*width*.40,-.418,.016,red);
      for(let i=0;i<3;i++){
        const y=-.548+i*.027;
        line(side*width*.24,y,side*width*.64,y+.011,.012,steel);
      }
    }
    const triangle=(halfWidth,top,tip,fill,edge,weight)=>{
      ctx.beginPath();
      ctx.moveTo(-halfWidth,top);ctx.lineTo(halfWidth,top);ctx.lineTo(0,tip);ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();
      ctx.strokeStyle=edge;ctx.lineWidth=weight;ctx.stroke();
    };
    if(!rear){
      triangle(width*.89,-.668,-.552,'#101117',steel,.012);
      triangle(width*.68,-.650,-.569,'#e31922','#76141d',.008);
      triangle(width*.45,-.631,-.584,'#f4f3ef','#ff7779',.004);
      for(const side of [-1,1])panel(side*width*.68-.009,-.662,.018,.012,'#8e8d96');
    }else{
      panel(-width*.65,-.666,width*1.30,.095,'#292a33');
      for(let i=0;i<3;i++)panel(-width*.39,-.654+i*.025,width*.78,.009,steel);
    }
    panel(-width*.32,-.476,width*.64,.034,'#111219');
    panel(-width*.20,-.471,width*.40,.020,red);
    for(const side of [-1,1])panel(side*width*.61-.008,-.408,.016,.025,'#c51a22');
  }
  if(orange||level===4){
    const barrels=profile?[facing]:[-1,1];
    for(const side of barrels){
      panel(Math.min(side*.077,side*.22),-.769,.143,.013,'#393a46');
      panel(side*.216-.014,-.778,.028,.033,level===4?'#a11c23':'#aa341d');
      if(level===4){
        panel(side*.157-.037,-.759,.074,.026,'#252630');
        panel(side*.157-.028,-.734,.056,.018,'#343541');
        for(let i=0;i<3;i++)panel(side*.216-.009+i*.007,-.771,.005,.017,'#ff2b34');
      }
    }
  }
  ctx.restore();



}


// The original origin is just above the floor. Rig coordinates are fractions
// of PLAYER_HEIGHT. The drawing order keeps the weapon in the right hand.
const TAU=Math.PI*2, floor=.047, stance=.54;
const mix=(a,b,t)=>a+(b-a)*t;
function ease(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function stride(level){return [.619,.609,.601,.586,.581][level]}
function joint(ax,ay,bx,by,upper,lower,sign){
  const x=bx-ax,y=by-ay,r=Math.max(.00001,Math.hypot(x,y));
  const l=(upper*upper+r*r-lower*lower)/(2*r);
  // Ease into full extension instead of snapping the joint straight at the reach limit.
  const square=upper*upper-l*l,soft=.00114;
  const n=sign*(square>soft?Math.sqrt(square):Math.sqrt(soft)*Math.exp(.5*(square/soft-1)));
  return [ax+(x*l+y*n)/r,ay+(y*l-x*n)/r]
}
function foot(p,level){
  p-=Math.floor(p);
  const step=stride(level),heel=-.135,toe=.369;
  if(p<stance){
    // Horizontal speed exactly cancels translation while the foot bears weight.
    return {x:step*(stance/2-p),lift:0,
      pitch:heel*(1-ease(p/.092))+toe*ease((p-.419)/.121)}
  }
  const q=(p-stance)/(1-stance);
  return {x:step*(-stance/2+ease(q)-q*(1-stance)),
    lift:(.084-level*.002)*Math.pow(Math.sin(q*Math.PI),1.32)*(1+.34*Math.cos(q*Math.PI)),
    pitch:mix(toe,heel,ease((q-.145)/.68))+.081*Math.sin(Math.PI*2*q)}
}
function poseLeg(sign,m){
  const {side,front,facing,level,phase,weight,hipX,hipY}=m;
  const f=foot(phase+(sign>0?0:.5),level),near=sign===facing;
  // Keep the profile's contact times but project the stride along the floor
  // in the other two views. The swing foot clears the floor, not the shin.
  const d=sign*front,travel=f.x*weight,lift=f.lift*weight*(side?1:.32);
  const rot=side?f.pitch*weight:0,depth=side?0:-travel*front;
  const hip=side?sign*.016:d*.065;
  const hipx=hipX+hip,hipy=hipY;
  const sx=side?(travel+sign*facing*(.029-.019*weight))*facing:d*(.065-depth*.009);
  const ground=floor-depth*.126;
  const sy=ground-lift;
  const pivot=rot>=0?.071:-.049;
  const shoeX=sx+pivot*(1-Math.cos(rot))*facing;
  const shoeY=sy-pivot*Math.sin(rot);
  const ankleX=shoeX+(side?.041*Math.sin(rot)*facing:0);
  const ankleY=shoeY-.041*Math.cos(rot);
  const length=.179+.0067*weight;
  const [kx,ky]=side?joint(hipx,hipy,ankleX,ankleY,length+.002,length-.002,facing):
    [mix(hipx,ankleX,.5)+d*(.002+lift*.032),mix(hipy,ankleY,.506)-lift*.24+depth*.033];
  return {hipx,hipy,kx,ky,ankleX,ankleY,shoeX,shoeY,rot,depth,lift,near,sign,d,ground,roll:f.pitch*weight}
}
function leg(l,m){
  const {side,facing,level,front}=m;
  const {hipx,hipy,kx,ky,ankleX,ankleY,shoeX,shoeY,rot,depth,lift,near,sign,d}=l;
  const dark=side&&!near,crimson=level===4,orange=level===3;
  const trousers=crimson?(dark?'#1d1d26':'#2a2b35'):orange?(dark?'#ab3918':'#d44917'):
     level?(dark?'#11121a':'#171821'):(dark?'#11132a':'#171a37');
  const ink='#0d0e16',trim=crimson?'#dc1721':'#333440';
  const lateral=side?facing:d;
  const points=[hipx,hipy-.017,kx,ky,ankleX,ankleY+.004];
  ctx.save();
  ctx.lineJoin='bevel';ctx.lineCap='butt';
  function stroke(c,w){
    ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
    ctx.moveTo(points[0],points[1]);ctx.lineTo(kx,ky);ctx.lineTo(points[4],points[5]);ctx.stroke()
  }
  stroke(ink,.1);stroke(trousers,.09);
  if(crimson){
    stroke(dark?'#8b2129':'#d31922',.012);
    for(const [x,y,X,Y] of [[hipx,hipy,kx,ky],[kx,ky,ankleX,ankleY]]){
      ctx.save();ctx.translate(mix(x,X,.51),mix(y,Y,.51));ctx.rotate(Math.atan2(x-X,Y-y));
      ctx.fillStyle=ink;ctx.fillRect(-.045,-.014,.09,.028);ctx.fillStyle=dark?'#7c1623':'#ca1621';ctx.fillRect(-.042,-.01,.084,.02);
      ctx.restore()
    }
  }
  // Attach the knee guard to the angle bisector of the thigh and shin.
  ctx.save();ctx.translate(kx,ky);ctx.rotate(Math.atan2(hipx-ankleX,ankleY-hipy)*.8);
  if(level){
    const w=side?.076:.084;
    ctx.fillStyle=ink;ctx.fillRect(-w/2-.004,-.055,w+.008,.11);
    ctx.fillStyle=dark?'#23242e':'#30323e';ctx.fillRect(-w/2,-.051,w,.102);
    ctx.fillStyle=dark?'#585968':'#858897';
    for(let k=0;k<3;k++)ctx.fillRect(-w/2+.006,-.04+k*.031,w-.012,.018)
  }else if(lift>.006||side){
    ctx.globalAlpha*=side?.38:Math.min(.7,lift*9);
    line(-.034*lateral,.006,.034*lateral,-.005,.007,'#080a16');
    line(-.016*lateral,.014,.029*lateral,.008,.004,'#424666')
  }
  ctx.restore();
  const direction=side?facing:d;
  ctx.translate(shoeX,shoeY);ctx.scale(direction,1);ctx.rotate(rot);
  // Heel contact reveals the sole from the front. At toe-off the heel
  // rises towards a rear camera and the toe points away from it.
  const soleView=side?0:clamp(front*l.roll,0,.39);
  if(!side&&m.weight>0)ctx.scale(1-depth*.32,1-depth*.34+soleView*.41);
  const shoe=orange?(dark?'#181823':'#292934'):dark?'#9395a8':'#d5d6e1';
  ctx.beginPath();
  ctx.moveTo(-.049,0);ctx.lineTo(-.049,-.058);ctx.lineTo(.038,-.058);
  ctx.lineTo(side?.071:.058,side?-.036:-.05);ctx.lineTo(side?.071:.058,0);ctx.closePath();
  ctx.lineWidth=.009;ctx.strokeStyle=ink;ctx.stroke();ctx.fillStyle=shoe;ctx.fill();
  if(!side&&depth>0){
    ctx.save();ctx.globalAlpha*=Math.min(.185,depth*1.1);ctx.fillStyle=ink;ctx.fill();ctx.restore()
  }
  ctx.fillStyle=orange?'#15151d':dark?'#6c6f87':'#989aa9';
  const edge=soleView*.043;
  ctx.fillRect(-.048,-.011-edge,side?.118:.105,.01+edge);
  if(soleView>.022){
    ctx.save();ctx.globalAlpha*=Math.min(1,soleView*4);
    ctx.fillStyle=orange?'#343646':'#c7cad8';
    ctx.fillRect(-.035,-.007-edge*.6,.079,.003);
    ctx.restore()
  }
  ctx.restore()
}
function armPose(sign,m){
  const {h,dir,side,facing,front,weight,drive,shift,breath,level,beat}=m;
  const armed=sign===1,gun=level===4&&armed;
  const d=side?facing:sign*front;
  const force=sign*drive;
  const sx=side?d*((armed?.02:-.02)-force*.014):d*.135;
  const sy=-.724+(side?.002:.0025)*force;
  let x,y,ex,ey;
  if(side){
    // The loaded hand absorbs the vertical motion, while the free arm balances the stride.
    const carry=gun?.185:armed?.208:-.032;
    const arc=gun?.035:armed?.048:.126;
    x=d*(carry-force*arc+.009*shift*sign);
    y=armed?(gun?-.446:-.458)+.012*drive-.009*shift-.004*breath:
      -.37-.036*Math.abs(force)-.003*breath;
    [ex,ey]=joint(sx,sy,x,y,.189,.172,-d)
  }else{
    // Compact pendulum swing. The wrist stays beside the thigh; the elbow
    // bends slightly on the forward reach instead of lifting the shoulder.
    const forward=-sign*Math.cos(beat-.18)*weight, bend=forward*forward;
    x=d*((gun?.198:armed?.205:.183)+.003*breath+.002*forward);
    y=(gun?-.398:armed?-.392:-.365)-.004*breath
      -(armed?.0035:.010)*forward-(armed?.002:.008)*bend;
    ex=d*(.17+.003*bend);ey=mix(sy,y,.542)+.004*forward
  }
  const p={x:x*h,y:y*h,elbowX:ex*h,elbowY:ey*h};
  const shoulder={x:sx*h,y:sy*h};
  const tilt=(side?.287:.229)+.01*breath-.01*weight+Math.cos(beat-.39)*weight*(side?.075:.009);
  const a=gun?Math.atan2(y-ey,x-ex):armed?-Math.PI/2+d*tilt:null;
  const length=armed&&!gun?h*(level>=2?.73:.69):0;
  return {p,shoulder,a,length,gun,d,armed}
}
// Animated in the character's local coordinates. The two profile views
// share a mirrored action. Front and rear have their own foreshortening.
// Each key stores time in ms, throwing upper/forearm (degrees from the
// horizontal), shaft tilt from vertical, counter-arm angles, spine tilt,
// hip drop and lateral weight transfer in thousandths of body height.
// During a stride the feet keep their existing contact schedule.
const clips={
  profile:[
    [[100, 95, 20, 34, 83, 51,   1, 9, -6],
     [235,147, 49, 66, 56,-31,  -6,22,-19],
     [337,181, 83, 90, 39,-27,  -9,31,-29],
     [405,160, 77, 94, 46,-19,   1,26,  2],
     [466, 83,  5, 86,113, 48,   9,13, 25],
     [500, 27,-12, 88,138, 75,  13, 9, 33],
     [558, 43, 12, 87,144, 91,  14,16, 38],
     [678, 80, 34, 35,122, 73,   5,11, 12]],
    [[ 83, 84, 13, 33, 91, 58,  -1, 2, -2],
     [201,130, 33, 62, 64,-30,  -4, 5, -5],
     [318,164, 63, 84, 53,-38,  -6, 6, -9],
     [397,138, 49, 83, 60,-26,   0, 4,  0],
     [450, 89,  0, 84,102, 31,   4, 1,  4],
     [500, 35,-18, 88,133, 65,   7, 2,  8],
     [541, 51,  8, 85,137, 83,   9, 4,  9],
     [635, 85, 32, 38,108, 74,   2, 1,  1]]
  ],
  front:[
    [[105, 71, 99, 23, 76,112,   1, 7, -4],
     [235, 39,  6, 36, 61,113,   5,18, 14],
     [335, 12,-47, 20, 46,115,   8,29, 24],
     [407, 22,-31, 18, 46,107,   1,21,  8],
     [461, 48,  9, 15, 51,108,  -4,12,-10],
     [500, 69,154,  8, 48, 70,  -7, 9,-21],
     [562, 86,159, 12, 52, 63,  -8,16,-24],
     [673, 83,118, 14, 74, 77,  -2, 8, -7]],
    [[ 85, 69, 91, 21, 70,114,   1, 2,  0],
     [205, 53, 19, 30, 66,119,   3, 6,  4],
     [317, 26,-45, 14, 54,122,   5, 8,  7],
     [389, 33,-37, 12, 54,103,   2, 5,  1],
     [450, 50,  0, 10, 49,110,  -2, 2, -2],
     [500, 68,147,  9, 61, 79,  -5, 2, -6],
     [539, 80,151, 11, 58, 65,  -5, 4, -7],
     [637, 80,108, 14, 75, 82,  -1, 1, -1]]
  ],
  rear:[
    [[105, 70, 95, 20, 76,118,   2, 8, -3],
     [225, 38,  2, 33, 66,121,   6,19, 12],
     [335,  6,-58, 11, 47,125,   9,26, 22],
     [410,  3,-39, 10, 42,130,   2,19,  8],
     [462, 15,-20,  9, 48, 96,  -3, 9,-11],
     [500, 28,-93,  8, 53, 73,  -6, 7,-19],
     [567, 46,-76, 10, 55, 64,  -7,15,-23],
     [670, 73, 31, 12, 73, 80,  -2, 9, -5]],
    [[ 83, 76, 83, 21, 76,123,   1, 1,  1],
     [190, 48, 10, 29, 63,126,   4, 4,  5],
     [310, 16,-53, 12, 51,128,   6, 8,  8],
     [392, 10,-42,  8, 48,144,   1, 5,  0],
     [448, 20,-22,  8, 56,107,  -2, 2, -3],
     [500, 32,-91,  9, 65, 73,  -4, 1, -6],
     [544, 50,-65, 11, 58, 66,  -4, 4, -8],
     [636, 76, 32, 14, 74, 79,  -1, 2, -1]]
  ]
};
const rad=Math.PI/180;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function sampleClip(keys,time,end){
  const fade=ease(time/keys[0][0])*(1-ease((time-keys[7][0])/(end-keys[7][0])));
  if(time<=keys[0][0])return {v:keys[0],fade};
  if(time>=keys[7][0])return {v:keys[7],fade};
  let i=0;
  while(time>keys[i+1][0])i++;
  const a=keys[i],b=keys[i+1],p=keys[Math.max(i-1,0)],q=keys[Math.min(i+2,7)];
  const len=b[0]-a[0],u=(time-a[0])/len,v=[time];
  for(let j=1;j<a.length;j++){
    const delta=b[j]-a[j];
    // Keep extrema on the keys. Tangents carry momentum through the punch.
    const l=(a[j]-p[j])*delta>0?(b[j]-p[j])*len/(b[0]-p[0]):0;
    const r=(q[j]-b[j])*delta>0?(q[j]-a[j])*len/(q[0]-a[0]):0;
    v.push(mix(a[j],b[j],u*u*(3-2*u))+u*(1-u)*(l*(1-u)-r*u))
  }
  return {v,fade}
}
function throwMotion(m,cmd){
  const time=cmd.ms||0,jab=cmd.jab||0,reset=cmd.reset||0;
  if(!time&&!jab)return null;
  const tracks=m.side?clips.profile:m.dir===0?clips.front:clips.rear;
  const a=sampleClip(tracks[0],time,817),b=sampleClip(tracks[1],time,743);
  const strideBlend=ease(m.weight),d=m.side?m.facing:m.front;
  const v=a.v.map((v,i)=>mix(v,b.v[i],strideBlend));
  const fade=mix(a.fade,b.fade,strideBlend)*(1-reset);
  const push=jab+(1-reset)*ease((time-405)/95);
  // The stance settles on its planted feet before a new cast can start.
  const lean=(v[6]*fade*(1-jab)+(m.side?5:-3)*jab)*rad*d;
  const sink=.001*v[7]*fade*(1-jab)+.004*jab;
  const shift=.001*v[8]*d*fade*(1-jab);
  return {v,fade,push,jab,lean,sink,shift,time,d,reset}
}
function setMotion(m,pose){
  if(!pose)return;
  m.hipX+=pose.shift;m.hipY+=pose.sink;m.lean+=pose.lean
}
function animatedArm(base,h,d,upper,lower,fade,depth=1){
  const {p,shoulder}=base;
  const ex=shoulder.x+d*h*.189*Math.cos(upper*rad)*depth;
  const ey=shoulder.y+h*.189*Math.sin(upper*rad)*depth;
  const wx=ex+d*h*.172*Math.cos(lower*rad)*depth;
  const wy=ey+h*.172*Math.sin(lower*rad)*depth;
  return {...p,elbowX:mix(p.elbowX,ex,fade),elbowY:mix(p.elbowY,ey,fade),
    x:mix(p.x,wx,fade),y:mix(p.y,wy,fade)}
}
// Only the last snap directs the spear. The rest, gather and backswing are
// independent of the cursor. Both the projectile and hand use the same pivot.
function weapon(x,y,size,dir,level,t,weight,phase,cmd){
  const h=PLAYER_HEIGHT[level];
  const m=gait(h,dir,level,t,weight,phase);
  const motion=level===4?null:throwMotion(m,cmd);
  setMotion(m,motion);
  const {hipX,hipY,breath,lean,side,facing}=m;
  const c=Math.cos(lean),s=Math.sin(lean);
  const ox=x+size*(hipX-s*.351),oy=y+size*(hipY-.003*breath+c*.351-floor);
  const dx=(cmd.x-ox)/size,dy=(cmd.y-oy)/size;
  const tx=c*dx+s*dy,ty=c*dy-s*dx;
  const rest=armPose(1,m);
  const sx=rest.shoulder.x/h,sy=rest.shoulder.y/h;
  const a0=cmd.flightAngle===undefined?Math.atan2(ty-sy,tx-sx):cmd.flightAngle-lean;
  const ux=Math.cos(a0),uy=Math.sin(a0);
  const gap=cmd.flightDistance??Math.hypot(ty-sy,tx-sx);
  let p=rest.p,a=rest.a,dist=.67*rest.length/h,off=null;
  if(rest.gun){
    const out=side?facing:rest.d;
    const up=ease((-uy-.21)/.6),cross=ease((-ux*out-.13)/.49);
    const edge=out*(1-2*cross);
    const vx=ux*.8+edge*up*(side?.91:.68);
    const vy=uy*.8+.31*Math.abs(ux)+.08*up+up*cross*(side?.13:.48);
    const l=Math.min(.185-cmd.kick*.026,gap*.64)/Math.max(.001,Math.hypot(vx,vy));
    const ex=sx+vx*l,ey=sy+vy*l;
    a=Math.atan2(ty-ey,tx-ex);
    p={elbowX:ex*h,elbowY:ey*h,x:(ex+.17*Math.cos(a))*h,y:(ey+.17*Math.sin(a))*h};
    dist=.255
  }else if(motion){
    const {v,fade,push,jab,time,d,reset}=motion;
    const free=armPose(-1,m);
    const counter=side?d:-d;
    off=animatedArm(free,h,counter,v[4],v[5],fade,side?1:.91);
    p=animatedArm(rest,h,d,v[1],v[2],fade,side?1:.94);
    if(push>0){
      // Reach along the last selected direction. The front and rear
      // project the fist beside the ribs instead of through the head.
      const follow=ease((time-500)/168)*(1-reset);
      const length=Math.min(.34,gap*.69);
      const foreshorten=1-(side?.26:.51)*(1-jab)*Math.abs(uy);
      const reach=length*foreshorten;
      const cross=side?0:ease((.14-ux*d)/.66);
      // A cross-body release travels at chest height and the sleeve
      // folds under the wrist. A reverse shot recovers on the same side.
      const drop=(.066+.077*cross)*(1-jab);
      const rx=ux*reach*(1-.33*follow);
      const ry=uy*reach*(1-.54*follow)+Math.min(drop,gap*.17)+.204*follow;
      const arc=.055*clamp(length/.19,0,1);
      const ex=sx+rx*.48-uy*arc*(side?ux:d)+cross*d*.064;
      const ey=sy+ry*.49+arc*(side?Math.abs(ux):.63)+.043*cross;
      const back=ease((time-564)/mix(241,179,ease(m.weight)))*(1-reset);
      const k=push*(1-back);
      p.x=mix(p.x,(sx+rx)*h,k);
      p.y=mix(p.y,(sy+ry)*h,k);
      p.elbowX=mix(p.elbowX,ex*h,k);
      p.elbowY=mix(p.elbowY,ey*h,k)
    }
    p.aiming=fade>0||jab>0;
    const wind=rest.a+wrap(-Math.PI/2+d*v[3]*rad-rest.a)*fade;
    const target=Math.atan2(ty-p.y/h,tx-p.x/h);
    const turn=jab+(1-reset)*ease((time-374)/114)*(1-ease((time-515)/130));
    a=wind+wrap(target-wind)*turn;
    // Rotate the empty glove with the follow-through. Ease the shaft back
    // into its carrying angle if a point-blank throw returns early.
    if(cmd.empty)a=Math.atan2(p.y-p.elbowY,p.x-p.elbowX)-Math.PI/2;
    else if(time>500)a=rest.a+wrap(a-rest.a)*(1-ease((time-500)/135));
  }
  const fx=(rest.gun?p.elbowX:p.x)/h,fy=(rest.gun?p.elbowY:p.y)/h;
  const ax=ox+(c*fx-s*fy)*size,ay=oy+(s*fx+c*fy)*size;
  const angle=a+lean;
  return {...rest,p,a,motion,off,carryAngle:rest.a+lean,flightAngle:a0+lean,flightDistance:gap,length:cmd.empty?0:rest.length,
    active:!!(rest.gun||p.aiming||cmd.empty),throwing:!!p.aiming,
    x:ax,y:ay,angle,tipX:ax+Math.cos(angle)*dist*size,tipY:ay+Math.sin(angle)*dist*size,
    span:rest.length/h*size}
}
function arm(sign,m){
  const {h,dir,side,level}=m;
  const {p,shoulder,a,length,gun,d,armed}=sign===1&&m.weapon?m.weapon:armPose(sign,m);
  // Join the free sleeve to the jacket at the collar in a throwing stance.
  if(!armed&&m.weapon?.off)Object.assign(p,m.weapon.off);
  if(!side&&m.weapon?.throwing&&!armed){
    ctx.save();
    ctx.translate(shoulder.x,shoulder.y);
    ctx.scale(h*d,h);
    ctx.fillStyle='#15151e';ctx.strokeStyle='#0d0e16';ctx.lineWidth=.005;
    ctx.beginPath();ctx.moveTo(-.061,-.022);ctx.lineTo(-.016,-.022);
    ctx.quadraticCurveTo(.043,-.018,.044,.002);
    ctx.lineTo(.042,.025);ctx.lineTo(-.058,.046);ctx.fill();
    ctx.beginPath();ctx.moveTo(-.061,-.022);ctx.lineTo(-.016,-.022);
    ctx.quadraticCurveTo(.043,-.018,.044,.002);ctx.stroke();
    ctx.restore()
  }else if(!side&&!p.aiming){
    ctx.save();ctx.lineCap='butt';
    line(d*h*.089,-.709*h,shoulder.x,shoulder.y,.05*h,'#15151e');
    ctx.restore()
  }
  if(p.aiming&&length){
    drawWardenArm(level,dir,p,a,0,false,shoulder,false);
    m.grip={x:p.x,y:p.y,a,length,slide:p.grip||0};
    return
  }
  drawWardenArm(level,dir,p,a,length,!armed||(!gun&&!length),shoulder);
  if(length){
    // Fingers cross the shaft. The weapon and grip share their local transform.
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);ctx.scale(h,h);
    ctx.fillStyle='#656775';ctx.fillRect(-.039,-.011,.078,.033);
    ctx.fillStyle='#d4d3dc';
    for(let i=0;i<4;i++)ctx.fillRect(-.038+i*.0195,-.009,.017,.035);
    ctx.restore()
  }
  if(gun)launcher({...p,a},h,m.weapon?.flash)
}
function drawGrip(g,h,level,grip){
  const {x,y,a,length,slide}=grip;
  g.save();g.translate(x,y);g.rotate(a);
  g.fillStyle='#a09faa';g.fillRect(-h*.044,-h*.023,h*.088,h*.073);
  drawSpear(slide,0,0,length,level);
  g.scale(h,h);
  g.fillStyle='#656775';g.fillRect(-.039,-.011,.078,.043);
  g.fillStyle='#d4d3dc';
  for(let i=0;i<4;i++)g.fillRect(-.038+i*.0195,-.009,.017,.039);
  g.restore()
}
function gait(h,dir,level,t,weight,phase){
  const side=dir===1||dir===2,front=dir===3?1:-1,facing=dir===1?-1:1;
  const beat=(phase-.016)*TAU,drive=Math.cos(beat)*weight,shift=Math.sin(beat)*weight;
  const breath=Math.sin(t*2.49)*(1-.86*weight);
  const hipX=side?0:front*shift*.004;
  const bounce=weight*(side?(.002+.013*Math.cos(beat*2-.4)+.002*Math.sin(beat*4-.3)):
      (.0008+.0043*Math.cos(beat*2-.36)));
  const hipY=-.351+bounce;
  const lean=side?facing*(.055*weight+.009*Math.sin(beat*2-.24)*weight):-.005*shift*front;
  return {dir,level,side,front,facing,drive,shift,beat,breath,h,phase,weight,hipX,hipY,lean}
}
function current(g,h,dir,level,t,weight,phase,weapon){
  const m=gait(h,dir,level,t,weight,phase);
  m.weapon=weapon;
  setMotion(m,weapon?.motion);
  const {side,front,facing,drive,shift,beat,breath,hipX,hipY,lean}=m;
  const a=poseLeg(1,m),b=poseLeg(-1,m);
  const first=side?!a.near:a.depth>b.depth;
  g.save();g.scale(h,h);
  if(!side&&weight>0){
    for(const foot of [a,b]){
      g.save();g.globalAlpha*=weight*clamp(1-foot.lift*30,.1,1);
      ellipse(foot.shoeX,foot.ground+.002,.066,.011,'#04061385');
      g.restore()
    }
  }
  leg(first?a:b,m);leg(first?b:a,m);
  g.restore();
  g.save();
  g.translate(hipX*h,(hipY-.003*breath)*h);g.rotate(lean);g.translate(0,.351*h);
  const near=side?facing:1;
  g.fillStyle='#13141c';g.fillRect(-.05*h,-.786*h,.1*h,.055*h);
  const raised=weapon?.active;
  if(raised)arm(-1,m);
  else {arm(-near,m);if(dir===3)arm(near,m)}
  chest(h,level,dir,Math.sin(beat-.64)*weight*(side?.091:.022)*front+.009*breath-(weapon?.motion?.lean||0)*.7);
  if(!raised&&dir!==3)arm(near,m);
  if(weapon?.throwing)arm(1,m);
  g.save();
  // Counter-rotate around the neck so the eyes stay steady through contact.
  g.translate(0,-.762*h);
  g.rotate(-.7*lean+(side?facing*.012*Math.sin(2*beat-.69)*weight:.001*drive)+.005*breath);
  g.translate(0,.762*h);
  drawWardenHead(h,level,dir);
  g.restore();
  if(raised&&!weapon.throwing)arm(1,m);
  if(m.grip)drawGrip(g,h,level,m.grip);
  g.restore()
}
function draw(g,x,y,size,dir,level,walk,weight,arm){
  ctx=g;
  const h=PLAYER_HEIGHT[level];
  g.save();g.translate(x,y-floor*size);g.scale(size/h,size/h);
  ellipse(0,.042*h,.213*h,.04*h,'#0608186b');
  current(g,h,dir,level,time,weight,(walk/TAU)%1,arm);
  g.restore()
}
function recovery(p,empty=true){
  return {ms:p.time>=.317?0:500+1000*p.time,empty,flightAngle:p.flightAngle,flightDistance:p.flightDistance,x:p.targetX,y:p.targetY}
}
function project(level,dir,cmd){
  const weight=P.wardenWeight??Number(!!P.moving);
  return weapon(P.x,P.y+14,25*WS,dir,level,time,weight,(P.walk/TAU)%1,cmd);
}
function spear(x,y,size,dir,level,walk,weight,w,aimX,aimY){
  if(!w?.stab&&w?.hold==null&&!w?.spear&&!w?.catchPose)return null;
  let cmd;
  if(w.stab){
    const {age,start,x,y}=w.stab;
    const reset=ease(age/.05);
    cmd={x,y,ms:start,reset,jab:reset*(1-ease((age-.12)/.15))};
  }else if(w.spear){
    cmd=recovery(w.spear);
  }else if(w.catchPose&&w.hold==null){
    cmd=recovery(w.catchPose,false);
  }else{
    cmd={x:aimX,y:aimY,ms:w.hold*1000};
  }
  return weapon(x,y,size,dir,level,time,weight,(walk/TAU)%1,cmd)
}
function launcherPose(player,aim,world,flash,kick){
  const weight=(world?P.wardenWeight:null)??Number(!!player.walking);
  const arm=weapon(player.x,player.y,PLAYER_HEIGHT[4],player.dir,4,time,weight,
    (player.walk/TAU)%1,{x:aim.x,y:aim.y,kick});
  arm.weight=weight;
  arm.flash=flash;
  return arm
}
return {drawSleeve,draw,project,recovery,spear,launcherPose}
}
