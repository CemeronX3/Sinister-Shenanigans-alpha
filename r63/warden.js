// Warden R63, based on the v15 walking and throwing study. The game stores its walking phase in radians.
function wardenStrideRate(lv){
  return Math.PI*2*[1.965,1.935,1.903,1.874,1.85][lv-1];
}
function createWardenStride({PLAYER_HEIGHT,drawSpear,drawWardenArm,drawWardenHead,ellipse,line}){
let ctx;
// Material accents are painted in the native space of each articulated part.
// The original four masks (including their distinct cracks) remain underneath.
function shape(g,fill,...xy){
  g.beginPath();g.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
  g.closePath();g.fillStyle=fill;g.fill();
}
function maskFinish(g,x,y,w,h,dir,level){
  g.save();g.translate(x,y);g.scale(w,h);
  const rear=dir===3,armored=level>=3;
  shape(g,'#272b6145',.04,.953,.54,.913,.932,.63,.93,.047,.99,.046,.99,.99,.04,.99);
  shape(g,'#161a3c4a',.9,.034,.985,.037,.985,.955,.87,.955,.895,.86);
  shape(g,'#ffffff4f',.025,.018,.823,.018,.45,.099,.024,.135);
  shape(g,'#ffffff86',.03,.03,.063,.03,.061,.854,.03,.9);
  shape(g,'#ffffff35',.042,.899,.38,.868,.556,.909,.167,.953,.042,.945);
  g.strokeStyle='#0b0e1c';g.lineWidth=.032;g.strokeRect(.01,.012,.98,.976);
  // Narrow angled reflections follow the original eye slits.
  if(!rear){
    const x0=dir===1?0:dir===2?.72:.135;
    const col=armored&&dir===2?'#ffffff':'#bbccff';
    shape(g,col,x0+.037,.368,x0+.222,.37,x0+.136,.438,x0+.081,.432);
    if(!dir)shape(g,'#c0ceff',.608,.37,.754,.373,.688,.441,.604,.441);
  }
  g.restore()
}
function visorFinish(g,x,y,w,h,dir,level){
  const tint=level===5?'#e3d9ff':level===4?'#ff4950':level===3?'#ff883e':'#d7ed8a';
  g.save();g.translate(x,y);g.scale(w,h);
  shape(g,'#373a48',-.053,-.05,1.058,-.05,.965,.088,.645,.088,.54,.026,.07,.026,.096,.163,.01,.163);
  shape(g,'#717583',-.053,-.052,.669,-.052,.592,-.02,.007,-.02);
  g.fillStyle=tint;
  g.fillRect(.715,-.024,.217,.039);
  if(dir===3){
    shape(g,'#323544',.113,.234,.836,.234,.734,.764,.532,.888,.186,.764);
    for(let i=0;i<3;i++){
      g.fillStyle=i===0?tint:'#141523';g.fillRect(.274,.396+i*.12,.442,.055);
    }
  }
  g.restore()
}
function armourFinish(g,x,l,w,e,ribs){
  if(l<=0)return;
  if(!ribs){
    shape(g,'#ffffff63',x+e,e-w*.5,x+l-e,e-w*.5,x+l*.51,w*.02,x+e,w*.18);
    shape(g,'#190e2448',x+e,w*.5-e,x+l-e,w*.5-e,x+l-e,-w*.31,x+l*.8,w*.24);
    g.fillStyle='#ffffff90';g.fillRect(x+e,-w*.43,l-2*e,w*.08);
  }else{
    g.fillStyle='#ffffff53';g.fillRect(x+e,-w*.34,l-2*e,w*.13);
  }
}
function sleeveFinish(g,h,root,p){
  g.save();g.lineCap='butt';
  for(const [x,y,X,Y] of [[root.x,root.y,p.elbowX,p.elbowY],[p.elbowX,p.elbowY,p.x,p.y]]){
    const l=Math.hypot(X-x,Y-y);
    if(l<h*.055)continue;
    g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));
    const lit=Y-y>X-x?1:-1;
    g.scale(1,lit);
    shape(g,'#313348',0,h*.038,l*.94,h*.037,l*.72,h*.022,0,h*.013);
    shape(g,'#08091773',0,-h*.037,l*.88,-h*.036,l*.77,-h*.021,l*.14,-h*.026);
    g.restore();
  }
  const angle=Math.atan2(p.y-p.elbowY,p.x-p.elbowX);
  g.translate(p.x,p.y);g.rotate(angle);
  g.fillStyle='#979ab7';g.fillRect(-h*.058,-h*.04,h*.014,h*.08);
  g.restore()
}
function facet(g,tip,tail,len,w,level){
  const base=tip-len,red=level>=3;
  shape(g,red?'#ff884f':'#ffffff',tip,0,base,-w,tip-len*.7,-w*.39);
  shape(g,red?'#a20f34':'#898da9',tip,0,base,w,tip-len*.75,w*.33);
  if(level>=2){
    shape(g,red?'#ff4f52':'#f2ffd2',tip-.5,0,base+len*.42,-w*.21,tip-len*.59,w*.21);
  }
  // Inset collar and end cap keep the thin silhouette readable at game scale.
  const close=base-4;
  g.fillStyle='#212333';g.fillRect(close-4,-3.3,5,6.6);g.fillRect(tail+4,-2.8,3,5.6);
  g.fillStyle=red?'#ff7943':level===2?'#d1fa63':'#a5adfc';
  g.fillRect(close-2.8,-2.45,2.8,4.9);g.fillRect(tail+4,-1.9,2,3.8);
  g.fillStyle='#ffffffa9';g.fillRect(tail+8,-1.64,Math.max(1,close-tail-13),.96)
}
function flare(g,x,y,r,col){
  g.save();g.translate(x,y);
  shape(g,col,0,-r,.19*r,-.19*r,.68*r,0,.19*r,.19*r,0,r,-.19*r,.19*r,-.68*r,0,-.19*r,-.19*r);
  g.fillStyle='#fff';g.fillRect(-.12*r,-.12*r,.24*r,.24*r);g.restore()
}
function slipstream(g,p,len){
  const width=Math.min(6,len*.082),tail=-len*.33;
  const tint=p.lv>=3?'#ff8452':p.lv===2?'#d9fc77':'#bdcfff';
  g.save();g.translate(p.x,p.y);g.rotate(p.a);
  g.globalAlpha*=Math.min(1,p.time*16);
  for(const s of [1,-1]){
    const d=width*s;
    shape(g,tint+'a5',len*.44,d*.78,tail-(s===1?14:8),d*.58,len*.22,d*.42);
  }
  shape(g,tint+'66',tail,-1.6,tail-19,0,tail,1.6);
  g.restore()
}
function tailoring(g,level,dir,tie,cycle){
  const rear=dir===3,side=dir===1||dir===2;
  const a=side?.068:.108;
  const tint=level===4?'#ff4e51':level===3?'#ff9d54':level>=1?'#c8f155':'#737bd7';
  shape(g,'#ffffff19',-a,-.733,-a+.015,-.733,-a+.013,-.388,-a,-.359);
  shape(g,'#03061766',a,-.738,a,-.35,a-.027,-.398,a-.023,-.541);
  if(side){
    const d=dir===1?-1:1;
    g.save();g.scale(d,1);
    shape(g,level?'#343642':'#262839',-.063,-.719,.01,-.7,.027,-.601,-.03,-.447,-.057,-.464);
    shape(g,'#43455a',-.068,-.719,.035,-.695,.03,-.662,-.067,-.698);
    if(!level){
      // The short rear vent drags slightly behind each forward step.
      shape(g,'#131521',-.067,-.561,-.007,-.419,-.036,-.333,-.091-.033*cycle,-.307);
      shape(g,'#36374c',-.067,-.541,-.063,-.401,-.091-.033*cycle,-.307,-.096-.033*cycle,-.307);
    }else{
      g.fillStyle=tint;g.fillRect(.048,-.574,.021,.039);
    }
    g.restore();return;
  }
  if(!level){
    if(!rear){
      for(const d of [-1,1]){
        g.save();g.scale(d,1);
        shape(g,'#acafc6',.024,-.727,.083,-.727,.048,-.58,.033,-.659);
        shape(g,'#f9faff',.011,-.722,.066,-.731,.046,-.625);
        shape(g,'#343647',.055,-.746,.109,-.716,.081,-.664,.096,-.632,.044,-.472);
        shape(g,'#212332',.063,-.735,.099,-.706,.071,-.658,.083,-.628,.044,-.497);
        shape(g,'#242535',.1,-.526,.1,-.338,.024,-.32,.035,-.4);
        g.restore();
      }
      g.save();g.translate(0,-.718);g.rotate(tie);
      shape(g,'#8d99fa',-.026,-.006,.019,.002,-.014,.033);
      shape(g,'#4c54a2',.014,.033,.02,.254,0,.278,.003,.043);
      g.restore();
    }else{
      shape(g,'#303245',-.109,-.718,0,-.655,.109,-.718,.093,-.646,0,-.611,-.093,-.646);
      shape(g,'#202333',-.08,-.641,0,-.595,.082,-.641,.073,-.397,0,-.419,-.079,-.386);
      g.fillStyle='#151623';g.fillRect(-.005,-.605,.01,.226);
      for(const d of [-1,1]){
        g.save();g.scale(d,1);
        shape(g,'#1e202e',0,-.425,.105,-.439,.102,-.313-d*.008*cycle,.016,-.328);g.restore();
      }
    }
  }else if(level<4){
    if(!rear){
      for(const d of [-1,1]){
        g.save();g.scale(d,1);
        shape(g,'#ffffff33',.03,-.73,.083,-.729,.071,-.674,.033,-.694);
        shape(g,'#040a2255',.08,-.72,.071,-.667,.095,-.668,.082,-.493,.047,-.405,.056,-.587);
        shape(g,'#ffffff45',.017,-.425,.051,-.451,.048,-.413,.018,-.401);
        g.restore()
      }
      g.fillStyle='#181a25';g.fillRect(-.052,-.62,.104,.098);
      ellipse(0,-.571,.042,.042,'#737791');
      ellipse(0,-.571,.036,.036,'#181a2c');
      ellipse(0,-.571,.029,.029,level>1?'#dbffa8':'#d9e3ff');
      ellipse(-.006,-.578,.017,.017,'#fff');
    }else{
      shape(g,'#535461',-.049,-.688,.049,-.688,.044,-.656,-.044,-.644);
      for(let i=0;i<3;i++){
        g.fillStyle=i?'#171923':tint;g.fillRect(-.034,-.615+.029*i,.068,.013);
      }
    }
    g.fillStyle='#1c1e2b';g.fillRect(-.026,-.393,.052,.047);
    g.fillStyle='#9197a8';g.fillRect(-.019,-.386,.038,.032);
    g.fillStyle='#1c1e2b';g.fillRect(-.012,-.378,.024,.016);
  }
}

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

function chest(h,level,dir,tie,cycle){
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
  tailoring(ctx,level,dir,tie,cycle);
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
    lift:(.093-level*.002)*Math.pow(Math.sin(q*Math.PI),1.35)*(1+.32*Math.cos(q*Math.PI)),
    pitch:mix(toe,heel,ease((q-.139)/.665))+.11*Math.sin(Math.PI*2*q)}
}
function poseLeg(sign,m){
  const {side,front,facing,level,phase,weight,hipX,hipY}=m;
  const f=foot(phase+(sign>0?0:.5),level),near=sign===facing;
  // Keep the profile's contact times but project the stride along the floor
  // in the other two views. The swing foot clears the floor, not the shin.
  const d=sign*front,travel=f.x*weight,lift=f.lift*weight*(side?1:.45);
  const rot=side?f.pitch*weight:0,depth=side?0:-travel*front;
  const hip=side?sign*.016:d*.065;
  const hipx=hipX+hip,hipy=hipY;
  const arm=m.weapon?.motion;
  const brace=arm?arm.fade+.58*arm.jab:0;
  const reach=brace*(1-.92*weight);
  const sx=side?(travel+sign*facing*(.029-.019*weight))*facing-sign*facing*.054*reach:
    d*(.065-depth*.009+.022*reach);
  const ground=floor-depth*.143;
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
  const rim=dark?'#ffffff0e':orange?'#ff9945':'#ffffff1f';
  ctx.save();ctx.translate(-.031,0);stroke(rim,.012);ctx.restore();
  ctx.save();ctx.translate(.028,.004);stroke('#04041d3d',.022);ctx.restore();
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
  shape(ctx,dark?'#ffffff41':orange?'#495064':'#fbfcff',-.046,-.055,.036,-.055,.048,-.043,-.028,-.038);
  shape(ctx,'#2020393b',-.046,-.045,-.02,-.045,-.02,-.011,-.046,-.011);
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
    const arc=gun?.035:armed?.048:.137;
    x=d*(carry-force*arc+.009*shift*sign);
    y=armed?(gun?-.446:-.458)+.012*drive-.009*shift-.004*breath:
      -.37-.046*Math.abs(force)-.003*breath-.009*(1-Math.cos(2*beat-.28))*weight;
    [ex,ey]=joint(sx,sy,x,y,.189,.172,-d)
  }else{
    // Compact pendulum swing. The wrist stays beside the thigh; the elbow
    // bends slightly on the forward reach instead of lifting the shoulder.
    const forward=-sign*Math.cos(beat-.18)*weight, bend=forward*forward;
    x=d*((gun?.198:armed?.205:.183)+.003*breath+.002*forward);
    y=(gun?-.398:armed?-.392:-.365)-.004*breath
      -(armed?.004:.015)*forward-(armed?.003:.011)*bend;
    ex=d*(.17+.003*bend);ey=mix(sy,y,.542)+.004*forward
  }
  const p={x:x*h,y:y*h,elbowX:ex*h,elbowY:ey*h};
  const shoulder={x:sx*h,y:sy*h};
  // A relaxed carry settles after heel strike; the weapon tip trails the wrist.
  const lag=Math.sin(2*beat-.42)*weight;
  const tilt=(side?.287:.229)+.01*breath-.01*weight+Math.cos(beat-.54)*weight*(side?.083:.014)
    +lag*(side?.019:.011);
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
  // Snap after release, then draw the elbow back before the hand settles.
  // The impulse is zero at 500 ms, leaving the precise release pose untouched.
  const catchBeat=ease((time-500)/51)*(1-ease((time-551)/137));
  v[4]+=catchBeat*7;v[5]+=catchBeat*(m.side?18:11);
  const fade=mix(a.fade,b.fade,strideBlend)*(1-reset);
  const push=jab+(1-reset)*ease((time-405)/95);
  // The stance settles on its planted feet before a new cast can start.
  const lean=(v[6]*fade*(1-jab)+(m.side?5:-3)*jab)*rad*d;
  const sink=.001*v[7]*fade*(1-jab)+.012*jab;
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
    // Retract the counter-arm on impact. It follows the sternum back to rest
    // while the point of the spear stays on the shared combat pivot.
    if(jab>0){
      const pull=side?ux:counter*.30;
      off.elbowX-=pull*h*.094*jab;off.elbowY-=h*.041*jab;
      off.x-=pull*h*.083*jab;off.y-=h*.073*jab;
    }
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
    m.grip={x:p.x,y:p.y,a,length,slide:p.grip||0,motion:m.weapon?.motion};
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
  const m=grip.motion;
  if(m){
    const t=m.time/500,snap=m.jab||ease((t-.81)/.15);
    const gleam=level===3?'#ff864a':level===2?'#e2ff7b':'#cad8ff';
    if(snap>0){
      g.save();g.globalAlpha*=snap;
      for(const d of [-1,1])shape(g,gleam+'9c',length*.6,d*.022*h,-length*.09,d*.062*h,length*.32,d*.022*h);
      g.restore();
    }
  }
  drawSpear(slide,0,0,length,level);
  if(m){
    const sparkle=ease((m.time-183)/206)*(1-m.reset)+m.jab*.6;
    if(sparkle>.02)flare(g,length*.55,0,h*(.048*sparkle),level===2?'#f6ffb0':'#eff6ff');
  }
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
  const loaded=weapon?.motion;
  const lag=Math.sin(beat-.86)*weight+(loaded?.fade||0)*.42+(loaded?.jab||0)*.49;
  const swing=lag*front*(side?.091:.066)+.013*breath-(loaded?.lean||0)*.78;
  chest(h,level,dir,swing,lag);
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
return {maskFinish,visorFinish,armourFinish,sleeveFinish,facet,slipstream,flare,drawSleeve,draw,project,recovery,spear,launcherPose}
}
