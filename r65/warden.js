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

// R64. The folded-away crystal suit still uses the original renderer above.
// The three playable outfits and the active ultimate use their own articulated parts.
// This factory is hoisted into the Warden combat closure when the engine loads.
function createWardenOutfits(PLAYER_HEIGHT){
let ctx;
  function ellipse(x,y,rx,ry,color){
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    ctx.fill();
  }

  function line(x1,y1,x2,y2,width,color){
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }

// Scale all armour in thousandths of a character, keeping the animation rig in its original units.
const ink='#0d0d16',under='#15151e',base='#252530',steel='#41424f',edge='#696b7b',
   pearl='#d9dae4',light='#f7f7fa',shade='#9698a9',blue='#626bc1',gold='#ffda32',sun='#fff09a';
function cut(c,...xy){
 ctx.beginPath();ctx.moveTo(xy[0],xy[1]);
 for(let i=2;i<xy.length;i+=2)ctx.lineTo(xy[i],xy[i+1]);
 ctx.closePath();ctx.fillStyle=c;ctx.fill();
}
function seam(c,w,...xy){
 ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(xy[0],xy[1]);
 for(let i=2;i<xy.length;i+=2)ctx.lineTo(xy[i],xy[i+1]);ctx.stroke()
}
function mirrors(draw){
 for(let side of [-1,1]){ctx.save();ctx.scale(side,1);draw(side);ctx.restore()}
}
function reactor(x,y,r){
 ctx.save();ctx.translate(x,y);ctx.scale(r,r);
 ellipse(0,0,1.04,1.04,ink);
 ellipse(0,0,.93,.93,'#747681');ellipse(0,0,.83,.83,'#24242d');
 const glow=ctx.createRadialGradient(0,0,.55,0,0,1.29);
 glow.addColorStop(0,'#ffffff9e');glow.addColorStop(.50,'#ffffff21');glow.addColorStop(1,'#ffffff00');
 ellipse(0,0,1.29,1.29,glow);
 ellipse(0,0,.68,.68,'#ffffff');
 ctx.restore()
}
// A common socket, an exposed steel blade, and two progressively larger guard vanes.
// Width is bounded during a thrust so extending the shaft never enlarges the whole weapon.
function drawSpear(x,y,a,length,level){
 const tip=length*.67,tail=-length*.33,hot=level===3,plus=level>=2;
 const l=Math.min(length*(plus?.293:level?.273:.245),plus?37:31);
 const grip=level?10:8,blade=hot?'#ff5329':plus?'#ffdd39':level?'#ffcf34':'#9baaff';
 const metal=hot?'#a21923':plus?'#8c590f':level?'#8c631c':'#485383';
 const alloy=plus?'#bce03b':'#d3d6e2',rim=plus?'#efff9a':light;
 ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.lineJoin='bevel';ctx.lineCap='butt';
 const stop=tip-l*.73,stem=plus?6.05:5.3;
 seam(ink,stem,tail,0,stop,0);seam(alloy,stem-2.22,tail,0,stop,0);
 seam(rim,.95,tail,-1,stop,-1);
 // A dark leather grip and two collars sit on either side of the moving glove.
 seam(ink,stem+.76,-grip,0,grip,0);
 for(const s of [-1,1]){
   seam(steel,stem-.95,grip*s,0,(grip-3.6)*s,0);
   seam(level?blade:pearl,stem-.88,grip*s,0,(grip-1.34)*s,0)
 }
 for(let i=-6;i<7;i+=3)seam('#393946',.88,i-1,-2,i+.6,2);
 ctx.save();ctx.translate(tail,0);ctx.scale(level?1:.82,level?1:.82);
 cut(ink,7,-3.1,2,-3.1,-.1,-5.1,-4.3,-5.1,-8,0,-4.3,5.1,-.1,5.1,2,3.1,7,3.1);
 cut(steel,4,-2,1,-2,-.5,-3.6,-3.6,-3.6,-6.4,0,-3.6,3.6,-.5,3.6,1,2,4,2);
 cut(level?blade:pearl,5,-2.2,6.3,-2.2,6.3,2.2,5,2.2);
 cut(plus?'#ff3341':blade,.7,0,-2.3,-2.8,-5.1,0,-2.3,2.8);
 cut(plus?'#ffad71':'#fffefa',.7,0,-2.3,-2.8,-3.6,-1.4,-1.3,-.6);
 ctx.restore();
 ctx.translate(tip,0);ctx.scale(l,l*(level?1:.88));
 cut(ink,-1.18,-.085,-1.06,-.087,-.94,-.168,-.69,0,-.94,.168,-1.06,.087,-1.18,.085);
 cut(steel,-1.14,-.049,-1.025,-.049,-.97,-.119,-.82,0,-.97,.119,-1.025,.049,-1.14,.049);
 cut(blade,-1.123,-.068,-1.076,-.068,-1.076,.068,-1.123,.068);
 if(level){
   for(let d of [-1,1]){
     ctx.save();ctx.scale(1,d);
     if(plus){
       cut(ink,-.43,.11,-.835,.355,-1.184,.347,-.967,.19,-.879,.059,-.68,.023);
       cut(hot?'#b52920':'#838391',-.535,.124,-.846,.308,-1.057,.31,-.923,.214,-.83,.091);
       cut(hot?'#ff6729':'#efeffb',-.545,.121,-.859,.29,-1.043,.309,-.922,.216);
       cut(hot?'#ffd73e':'#f5c426',-.718,.164,-.882,.28,-1.046,.308,-.938,.234);
     }else{
       cut(ink,-.548,.099,-.968,.32,-1.08,.32,-.921,.13,-.71,.024);
       cut('#ffd84a',-.628,.112,-.963,.274,-.889,.162)
     }
     ctx.restore()
   }
 }
 // Symmetrical polished facets, a dark fuller and a bright spearpoint.
 cut(ink,.056,0,-.653,-.232,-.923,-.215,-1.034,0,-.923,.215,-.653,.232);
 cut(hot?'#f53233':'#f4f7ff',-.054,0,-.663,-.192,-.896,-.176,-.986,0,-.896,.176,-.663,.192);
 cut(hot?'#ae122e':'#7f869e',-.054,0,-.986,0,-.896,.176,-.663,.192);
 cut(hot?'#ff9753':'#fff',-.054,0,-.663,-.192,-.896,-.176,-.628,-.126);
 cut(hot?'#ff5143':'#dce4fb',-.054,0,-.716,.104,-.896,.176,-.663,.192);
 cut(hot?'#851733':'#272938',-.235,0,-.691,-.12,-.878,-.111,-.958,0,-.878,.111,-.691,.12);
 cut(metal,-.332,0,-.758,-.081,-.908,0,-.758,.081);
 cut(hot?'#ffe94b':blade,-.332,0,-.757,-.081,-.904,0,-.757,.031);
 cut('#fffbe1',-.45,0,-.748,-.048,-.804,-.001);
 ctx.restore()
}
// Draw the visible cheek in its own coordinates. Positive x points towards the nose
// in both views. The half-mask is on the character's right, the long fracture on his left.
function wardenProfile(level,left){
 const helmet=level>=2, powered=level===3, mask=powered&&!left;
 const crack='#191a2b';
 // A flat forehead and a short chamfer under the chin keep the square silhouette.
 cut(ink,-105,16,-84,-6,85,-6,105,12,105,164,100,211,75,241,18,244,-57,232,-96,192,-105,125);
 cut('#969fbc',-96,19,-81,2,81,2,96,16,96,162,91,208,71,232,18,235,-54,223,-88,187,-96,124);
 cut('#c4cbe0',-96,19,-80,2,80,2,96,16,96,166,85,205,59,221,-32,210,-83,176,-92,121);
 cut('#f3f5ff',-47,10,81,3,96,16,96,160,86,197,56,216,-5,208,-36,173,-46,97);
 cut('#fff',-81,3,81,3,95,16,95,47,73,28,-39,24,-93,39);
 cut('#dfe4f5',-46,97,-33,145,-7,167,42,149,82,145,54,159,4,176,-10,196,-32,172);
 cut('#fff',90,17,96,21,96,158,86,193,84,90);
 cut('#8c95b4',-95,88,-79,154,-59,178,-43,213,-88,185);
 if(helmet){
   // Recessed cheek plate under the launcher instead of a blank rear face.
   cut(ink,-102,32,-52,35,-46,111,-22,150,-31,177,-12,212,27,237,-57,231,-94,196,-105,129);
   cut(steel,-91,46,-60,48,-55,113,-32,150,-44,174,-25,210,-51,210,-84,173);
   cut(base,-88,55,-70,61,-63,115,-44,151,-57,172,-45,194,-76,171);
   cut(edge,-58,104,-33,149,-42,147,-62,118);
   cut(powered?'#ff782e':gold,-76,121,-54,147,-59,158,-73,146);
   cut('#4a4b59',-26,210,9,233,-48,222,-65,197);
 }
 if(mask){
   // The orange plate wraps around the front and terminates at the jaw hinge.
   cut(ink,-54,39,99,42,99,170,95,210,74,239,21,242,-21,215,-39,170,-28,149,-49,113);
   cut('#ba401b',-45,48,96,47,96,161,91,207,70,231,22,234,-14,210,-30,168,-19,149,-40,112);
   cut('#fb691e',-27,49,96,50,96,160,88,198,63,212,15,205,-10,182,7,157,-22,122);
   cut('#ffad41',-31,50,93,49,96,75,62,65,-12,59);
   cut('#e35214',-23,122,4,144,81,143,13,163,-8,185,3,156);
   cut('#ff8c2e',95,144,93,169,88,174,87,158);
 }else if(left){
   // A broken line above and below the eye, kept clear of the mouth.
   if(helmet)seam(crack,6,35,44,45,59,34,79);
   else seam(crack,6,47,0,37,28,51,49,42,84);
   seam(crack,6,24,124,31,145,2,164,-6,197,13,224,9,233);
   seam(crack,4,12,158,-4,150,-10,137)
 }else{
   if(helmet)seam(crack,6,27,42,16,58,29,81);
   else seam(crack,6,-25,0,-7,29,-22,48,4,83)
 }
 // The lens stays inset. The mouth ends inside the outline of the jaw.
 cut(ink,-19,65,84,82,73,138,5,132);
 if(mask){
   cut('#ffbc43',-4,78,73,91,65,127,13,122);
   cut('#fffbdb',-4,78,73,91,63,116,16,111);
   cut('white',-4,78,73,91,35,101)
 }else{
   cut('#4a59a4',-4,78,73,91,65,127,13,122);
   cut('#8f9eff',-4,78,73,91,26,115,10,112);
   cut('#f6fbff',-4,78,63,90,22,98)
 }
 cut(ink,23,188,61,171,99,173,99,181,63,180,27,196);
}

function drawWardenHead(h,level,dir){
 const side=dir===1||dir===2,rear=dir===3,flip=dir===1;
 ctx.save();ctx.scale(h/1000,h/1000);ctx.translate(0,-1005);
 ctx.lineCap='square';ctx.lineJoin='bevel';
 if(side)ctx.scale(flip?-1:1,1);
 if(side)wardenProfile(level,flip);
 else{
   if(level>=2){
     ctx.save();ctx.beginPath();
     ctx.moveTo(-107,-7);ctx.lineTo(107,-7);ctx.lineTo(107,179);
     ctx.lineTo(73,244);ctx.lineTo(-73,244);ctx.lineTo(-107,179);
     ctx.closePath();ctx.clip()
   }
   cut(ink,-105,-6,101,-6,106,0,106,213,84,244,-94,244,-105,227);
   cut('#ccd4e8',-97,2,97,2,97,210,77,235,-89,235,-97,224);
   cut('#f4f5ff',-97,2,97,2,97,116,32,211,-97,221);
   cut('#fff',-96,3,70,3,-76,25,-96,185);
   cut('#a4afcf',96,97,96,211,78,235,-65,235,58,215,87,163);
   if(rear){
     cut('#c0c9df',-97,2,97,2,97,151,31,200,-97,222);
     cut('#e8eeff',-97,3,82,3,-98,35);
     seam('#5c6383',6,80,0,52,31,70,50,53,77);
   }else{
     const fracture='#151728';
     seam(fracture,7,-60,1,-24,32,-49,59,-24,83);
     seam(fracture,7,55,48,49,82,34,115,43,170,80,214,66,236);
     seam(fracture,5,55,184,75,155,70,145,96,133);
     function eye(x,w){
       ctx.save();ctx.translate(x,79);ctx.scale(w,1);
       cut(ink,-.065,-11,1.06,0,.88,58,.22,54);
       cut('#5362b0',.078,1,.95,8,.8,47,.29,45);
       cut('#96a5ff',.08,0,.95,8,.40,35,.28,34);
       cut('#fbfcff',.14,2,.77,8,.35,17);
       ctx.restore()
     }
     eye(-82,74);eye(82,-74);seam(fracture,8,-60,193,-22,176,37,176)
   }
   if(level>=2)ctx.restore();
 }
 // The two sides of the second-tier headset lock into the roots of the third-tier launchers.
 if(level===1){
   function receiver(){
     cut(ink,83,82,127,66,133,126,104,181,93,169);
     cut(steel,92,91,121,77,124,123,104,162,99,154);
     cut(edge,95,91,121,77,124,94,101,107);
     cut(gold,104,112,124,97,124,116,109,136);
   }
   if(side){
     cut(ink,-105,75,-73,56,-41,77,-35,127,-61,165,-93,145,-105,116);
     cut(steel,-97,80,-72,66,-49,81,-44,124,-63,152,-86,138,-97,113);
     cut(edge,-97,80,-72,66,-49,81,-80,93);
     cut(base,-80,93,-49,81,-44,124,-63,152,-69,125);
     cut(gold,-84,102,-54,91,-52,112,-69,130);
     cut(sun,-84,102,-54,91,-54,99,-76,109);
   }
   else mirrors(receiver)
 }
 if(level>=2){
   const hot=level===3;
   if(rear){
      cut(under,-100,1,99,1,99,211,76,234,-93,234);
      cut(hot?'#ab4123':steel,-69,49,69,49,63,160,0,197,-63,160);
      cut(base,-58,54,58,54,51,150,0,181,-51,150);
      for(let i=0;i<3;i++)seam(i===0?hot?'#ff8834':gold:ink,9,-25,85+i*23,25,85+i*23)
   }else if(hot&&!side){
     const split=3;
     cut(ink,-101,33,split,33,split+6,143,split-5,202,-52,234,-97,217);
     cut('#c5481a',-97,39,split-5,37,split,140,split-12,197,-52,226,-96,208);
     cut('#fe7021',-88,54,split-11,50,split-4,140,split-15,174,-67,184,-88,169);
     cut('#ffab40',-88,58,split-12,54,split-11,68,-88,80);
     cut(ink,-90,66,-2,80,-17,141,-69,137);
     cut('#ffcc50',-78,80,-13,89,-23,130,-62,126);
     cut('#fff',-78,80,-13,89,-25,118,-58,112);
     seam(ink,8,-60,193,-22,176,13,176)
   }
   const pod=()=>{
     if(side)cut(ink,90,6,122,4,122,126,105,205,57,232,48,220,86,181,87,72);
     else cut(ink,91,6,122,4,122,126,105,211,75,244,66,244,86,192,87,72);
     cut('#31323a',97,39,116,37,115,115,101,193,93,198);
     if(!side)cut(hot?'#fc6e23':gold,101,145,112,137,105,167,96,179);
     ctx.save();ctx.translate(side?103:128,6);ctx.rotate(.07);
     cut(ink,-31,-87,26,-87,31,-78,31,78,14,92,-31,80);
     cut('#2f3038',-24,-80,22,-80,23,74,10,82,-24,73);
     cut(hot?'#e5591d':edge,-24,-80,22,-80,22,-69,-24,-69);
     for(let yy of [-47,0,46]){
        cut(hot?'#bc4821':'#737582',-19,yy-18,18,yy-18,18,yy+18,-19,yy+18);
        cut(ink,-14,yy-13,13,yy-13,13,yy+13,-14,yy+13);
        cut(hot?'#ff9536':steel,-7,yy-7,7,yy-7,7,yy+7,-7,yy+7)
     }
     ctx.restore()
   };
   if(side){ctx.save();ctx.scale(-1,1);pod();ctx.restore()}else mirrors(pod);
   if(side)cut(ink,-112,-21,106,-21,117,11,100,50,-101,50);
   else cut(ink,-112,-21,106,-21,112,11,100,50,17,50,0,59,-18,50,-101,50);
   cut('#343541',-104,-13,99,-13,102,13,92,41,-92,41);
   cut('#1b1b24',-91,7,100,7,92,42,-89,42);
   cut('#656672',-104,-13,93,-13,80,-4,-93,-4,-99,16);
   // The centre crest is shaped like the lance. It sits on the brow, never over the eyes.
   if(!rear){
     if(side){
       cut(ink,-3,-27,51,-11,82,-58,122,3,97,50,59,31,30,20);
       cut(steel,16,-13,59,-1,78,30,37,14);
       cut(hot?'#fa6629':gold,25,-8,60,3,64,16,40,10);
       cut(hot?'#fa5c1d':'#e3b42a',59,1,82,-41,111,3,94,38);
       cut(hot?'#ffb347':'#fff28d',59,1,82,-41,94,38);
       cut(ink,78,0,83,-17,98,4,92,19);
       cut('#fffde4',85,0,86,-6,93,4,91,9);
     }else{
       mirrors(()=>{
         cut(ink,9,4,86,-46,80,-16,56,21,18,39);
         cut(steel,20,4,75,-30,71,-13,49,15,21,31);
         cut(hot?'#ef5220':gold,20,11,72,-23,61,-2,25,26)
       });
       cut(ink,0,-59,34,3,23,32,0,59,-23,32,-34,3);
       cut(hot?'#ff6121':'#dab123',0,-42,25,4,0,46,-25,4);
       cut(hot?'#ffc44c':'#fff18d',0,-42,0,46,-25,4);
       cut(ink,0,-18,11,4,0,27,-11,4);
       cut('#fffce8',0,-6,5,4,0,15,-5,4)
     }
   }
 }

 ctx.restore()
}

function spearShoulder(level,dir){
  const h=PLAYER_HEIGHT[level];
  const side=dir===0||dir===1?-1:1;
  const profile=dir===1||dir===2;
  return {x:side*h*(profile?.021:.135),y:-h*.724};
}

// Work along the sleeve. The outer bevel follows the outside of each arm.
function drawArmPlate(ax,ay,bx,by,h,level,outer,cuff){
 const length=Math.hypot(bx-ax,by-ay);
 if(length<h*.032)return;
 const heavy=level>=2,hot=level===3;
 const span=Math.min(length*(cuff?.86:.84),h*(cuff?.125:heavy?.126:.090));
 const width=h*(cuff?(heavy?.099:.090):(heavy?.102:.094));
 ctx.save();ctx.translate(ax,ay);ctx.rotate(Math.atan2(by-ay,bx-ax));
 ctx.translate(length*(cuff?.51:heavy?.478:.39),0);ctx.scale(span,-outer*width);
 if(cuff){
   cut(ink,-.53,-.37,-.41,-.5,.38,-.46,.50,-.34,.5,.36,.35,.49,-.45,.52,-.53,.4);
   cut(steel,-.45,-.32,-.35,-.42,.35,-.37,.44,-.27,.44,.33,.32,.4,-.40,.42);
   cut(base,-.39,-.29,.43,-.27,.43,.23,-.39,.33);
   for(const x of [-.435,-.15,.135]){
     cut(heavy&&x<-.35?gold:heavy?'#b9bbc5':'#989aa9',x,-.36,x+.17,-.36,x+.295,0,x+.19,.36,x,.36,x+.10,0);
     cut(heavy&&x<-.35?'#bd871d':edge,x,-.36,x+.17,-.36,x+.295,0,x+.10,0);
   }
 }else{
   cut(ink,-.56,-.39,-.42,-.52,.32,-.49,.53,-.33,.53,.23,.30,.52,-.51,.52);
   cut(steel,-.48,-.34,-.37,-.44,.28,-.42,.45,-.29,.45,.2,.25,.44,-.43,.44);
   cut(hot?'#c3441a':heavy?'#a6a8b5':'#595b69',-.38,-.32,.26,-.31,.39,-.2,.38,.18,.19,.38,-.35,.38);
   cut(hot?'#ff7525':heavy?'#d1d1d9':'#757786',-.38,.12,.38,-.10,.38,.18,.19,.38,-.35,.38);
   cut(hot?'#95301b':heavy?'#797b8a':'#40424e',.16,-.30,.28,-.30,.40,-.19,.39,.18,.21,.35);
 }
 ctx.restore()
}
function drawWardenArm(level,dir,pose,spearAngle,spearLength,open,shoulderOverride,showHand=true){
  const h=PLAYER_HEIGHT[level];
  const shoulder=shoulderOverride??spearShoulder(level,dir);
  const rear=dir===3;
  if(pose.aiming)rig.drawSleeve(h,dir,shoulder,pose);else{ctx.save();
  ctx.lineCap='butt';
  ctx.lineJoin='bevel';
  ctx.beginPath();
  ctx.moveTo(shoulder.x,shoulder.y);
  ctx.lineTo(pose.elbowX,pose.elbowY);
  ctx.lineTo(pose.x,pose.y);
  const sleeveWidth=h*.094;
  ctx.lineWidth=sleeveWidth;
  ctx.strokeStyle='#0d0e16';
  ctx.stroke();
  ctx.lineWidth=sleeveWidth-h*.006;
  ctx.strokeStyle='#191921';
  ctx.stroke();
  ctx.restore();
  }rig.sleeveFinish(ctx,h,shoulder,pose);
  if(level>0){
    const outer=dir===2?1:dir===1?-1:Math.sign(shoulder.x)||1;
    drawArmPlate(shoulder.x,shoulder.y,pose.elbowX,pose.elbowY,h,level,outer,false);
    drawArmPlate(pose.elbowX,pose.elbowY,pose.x,pose.y,h,level,outer,true);
  }

  if(!showHand)return;
  const angle=spearAngle??Math.atan2(pose.y-pose.elbowY,pose.x-pose.elbowX)-Math.PI/2;
  ctx.save();
  ctx.translate(pose.x,pose.y);
  ctx.rotate(angle);
  ctx.scale(h/1000,h/1000);
  cut(ink,-48,-42,47,-42,47,33,36,52,-34,52,-48,38);
  cut(shade,-42,-34,40,-34,40,32,28,45,-31,45,-42,34);
  cut(pearl,-39,-32,29,-32,36,-14,22,17,-37,17);
  if(!spearLength){
    cut(light,-38,-29,28,-29,9,-10,-30,-5);
    cut(steel,-40,1,38,1,39,10,-37,13);
    for(let i=0;i<4;i++){
      const x=-37+19*i,y=i===0||i===3?33:40;
      cut(ink,x-2,8,x+18,8,x+18,y+4,x-2,y+4);
      cut(i===3?shade:pearl,x,11,x+15,11,x+14,y,x+2,y)
    }
  }
  ctx.restore();
  if(spearLength)drawSpear(pose.x,pose.y,angle,spearLength,level);
}
function gripFingers(){
 cut(ink,-.046,-.026,.036,-.026,.044,-.013,.044,.030,.033,.043,-.035,.043,-.046,.026);
 cut(shade,-.04,-.01,.035,-.018,.036,.026,.026,.035,-.026,.035,-.04,.03);
 for(let i=0;i<4;i++){
   const x=-.040+i*.0204,top=i===3?-.012:-.019;
   cut(i===3?shade:pearl,x,top+.004,x+.004,top,x+.017,top,x+.017,.021,x,.028);
   seam(light,.003,x+.003,top+.006,x+.012,top+.006)
 }
}

function createOutfitRig(){
let ctx;
// Material accents are painted in the native space of each articulated part.
function shape(g,fill,...xy){
  g.beginPath();g.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
  g.closePath();g.fillStyle=fill;g.fill();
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

function flare(g,x,y,r,col){
  g.save();g.translate(x,y);
  shape(g,col,0,-r,.19*r,-.19*r,.68*r,0,.19*r,.19*r,0,r,-.19*r,.19*r,-.68*r,0,-.19*r,-.19*r);
  g.fillStyle='#fff';g.fillRect(-.12*r,-.12*r,.24*r,.24*r);g.restore()
}
function slipstream(g,p,len){
  const width=Math.min(6,len*.082),tail=-len*.33;
  const tint=p.lv===2?'#ffe96e':'#d4d4eb';
  g.save();g.translate(p.x,p.y);g.rotate(p.a);
  g.globalAlpha*=Math.min(1,p.time*16);
  for(const s of [1,-1]){
    const d=width*s;
    shape(g,tint+'a5',len*.44,d*.78,tail-(s===1?14:8),d*.58,len*.22,d*.42);
  }
  shape(g,tint+'66',tail,-1.6,tail-19,0,tail,1.6);
  g.restore()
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
function chest(h,level,dir,tie,cycle){
 const side=dir===1||dir===2,rear=dir===3,heavy=level>=2,hot=level===3;
 ctx.save();ctx.scale(h/1000,h/1000);ctx.lineJoin='bevel';
 // Deep overlapping lapels open into the breastplate as the gear changes.
 if(side){
   if(dir===1)ctx.scale(-1,1);
   const hem=-91-10*cycle,hang=(level?-349:-291)+cycle*8;
   cut(ink,-88,-743,-31,-782,55,-752,82,-679,59,-471,76,-348,12,-334,-22,-362,hem,hang,-84,-467);
   cut(base,-78,-728,-27,-770,21,-727,2,-384,hem+11,hang-24,-74,-479);
   cut(under,-60,-696,7,-638,-6,-418,hem+11,hang-24,-42,-473);
   cut('#494a55',-81,-735,-31,-765,31,-728,-2,-713,-65,-715);
   cut('#515261',hem+11,hang-24,-69,-417,-48,-420);
   if(!level){
     cut(light,23,-743,59,-714,75,-674,54,-467,38,-427,14,-484);
     cut(blue,51,-707,74,-680,62,-577,51,-563,41,-623);
     cut(steel,-6,-749,43,-728,32,-661,45,-633,16,-481,-17,-685);
     cut(base,21,-733,29,-680,11,-638,19,-665);
     cut('#31323e',-14,-399,49,-473,67,-354,17,-349)
   }else{
     cut(ink,-87,-729,42,-746,82,-687,82,-511,55,-439,-66,-439,-87,-537);
     cut(steel,-78,-719,32,-735,74,-680,74,-514,46,-452,-57,-452,-77,-540);
     cut(base,-59,-702,39,-699,61,-662,37,-538,21,-462,-55,-474);
     cut('#626371',20,-723,35,-719,73,-681,76,-635,39,-667);
     cut('#545565',-81,-688,-58,-701,-49,-576,-78,-557);
     cut(ink,-76,-546,-28,-522,60,-556,70,-511,48,-448,-54,-448);
     for(let row=0;row<2;row++){
       const y=-534+row*43;
       cut(steel,-68+row*7,y,-29,y+11,57-row*6,y-11,49-row*6,y+22,-12,y+37,-61+row*6,y+31);
       cut(edge,15,y+2,57-row*6,y-11,50-row*6,y+1,19,y+10)
     }
     if(heavy)cut(gold,56,-699,74,-671,74,-641,60,-652);
     if(hot){
       cut('#a5351e',-79,-700,16,-725,42,-651,18,-547,-53,-530);
       cut('#fb661f',-60,-706,16,-725,37,-656,6,-643,-51,-603);
       cut('#ff9540',-61,-704,16,-724,27,-692,-50,-651);
       cut('#cd411b',-56,-507,27,-524,15,-467,-45,-469)
     }
     cut(ink,-77,-418,70,-418,70,-355,-77,-355);
     cut('#525360',-69,-409,62,-409,62,-364,-69,-364);
     cut('#9fba40',17,-409,62,-409,62,-364,23,-364);
     cut(gold,2,-409,17,-409,23,-364,4,-364);
     cut(ink,64,-621,84,-612,84,-544,65,-532,53,-557,59,-599);
     ctx.save();ctx.translate(76,-578);ctx.scale(.36,1);reactor(0,0,42);ctx.restore()
   }
 }else{
   if(!level){
     cut(ink,-125,-708,-106,-741,-59,-763,59,-763,106,-741,125,-708,93,-484,120,-352,37,-315,0,-343,-37,-315,-120,-352,-93,-484);
     mirrors(d=>{
       const bottom=-302+cycle*d*8;
       cut(ink,d*1,-523,97,-481,123,bottom,24,-330,0,-389);
       cut(base,6,-504,88,-470,113,bottom-18,28,-340,3,-385);
       cut('#2c2d39',29,-395,95,-469,113,bottom-18);
       cut(steel,66,-381,100,-378,109,bottom-24);
     });
     if(!rear){
       cut(shade,-90,-730,90,-730,48,-467,0,-395,-48,-467);
       cut(light,-77,-723,77,-723,26,-446,0,-427,-33,-475);
       ctx.save();ctx.translate(0,-710);ctx.rotate(tie);
       cut(ink,-34,-12,34,-12,14,31,26,188,0,226,-26,188,-14,31);
       cut(blue,-25,-7,25,-7,9,31,18,185,0,210,-18,185,-9,31);
       cut('#8b9fff',-24,-6,9,-6,-8,16,-12,12);
       cut('#7f97ff',-9,30,1,39,0,209,-18,184);
       ctx.restore();
       mirrors(d=>{
         cut(ink,67,-742,114,-723,94,-505,111,-359,38,-330,4,-377,40,-521);
         cut('#20202d',69,-731,107,-717,85,-488,103,-364,44,-345,14,-377,44,-517);
         cut(under,82,-585,77,-465,98,-382,40,-360,17,-382,41,-430);
         cut('#c1cee4',4,-709,42,-750,78,-733,36,-662);
         cut(light,4,-709,43,-749,57,-738,34,-686);
         cut(ink,59,-758,99,-738,73,-681,106,-658,30,-471,4,-439,47,-666);
         cut('#3f4050',62,-750,90,-735,62,-675,97,-655,24,-476,46,-623);
         cut('#2d2e3d',88,-650,26,-495,56,-667);
         seam(shade,4,60,-681,98,-656,56,-555);
         seam('#8493bb',4,54,-457,86,-466)
       });

     }else{
       cut(base,-101,-722,-51,-752,51,-752,101,-722,90,-519,0,-409,-90,-519);
       cut(under,-86,-627,0,-572,86,-627,75,-454,0,-383,-75,-454);
       mirrors(d=>{
          cut(steel,0,-648,94,-712,93,-666,0,-613);
          seam(edge,4,0,-647,90,-708);seam('#0f1323',6,0,-612,0,-409)
       });
       cut(shade,-19,-702,0,-678,19,-702,14,-673,0,-658,-14,-673)
     }
   }else{
     // The core stays the same diameter. A rim separates it from the vest and floating ribs.
     cut(ink,-116,-719,-66,-757,66,-757,116,-719,96,-450,114,-348,74,-319,0,-338,-74,-319,-114,-348,-96,-450);
     mirrors(()=>{
       cut(base,29,-371,103,-374,106,-351,72,-331,34,-338);
       cut('#42434f',55,-351,104,-354,72,-341);
     });
     cut(under,-103,-721,0,-760,103,-721,94,-416,0,-380,-94,-416);
     mirrors(()=>{
       // Flank coverage sits under the chest and clears the belt in every pose.
       cut(ink,47,-670,105,-699,99,-554,95,-451,56,-432,20,-450);
       cut(steel,66,-644,97,-681,94,-571,74,-557,28,-523);
       cut('#535462',77,-618,92,-633,92,-578,73,-559);
       for(let i=0;i<2;i++){
         const y=-552+i*52;
         cut(ink,33,y+24,103-i*6,y-16,99-i*6,y+34,48,y+59,26,y+52);
         cut(i?'#393946':'#454653',39,y+27,95-i*6,y-3,91-i*6,y+28,44,y+49);
         cut(i?'#636473':'#727481',49,y+23,95-i*6,y-4,94-i*6,y+6,49,y+32)
       }
     });
     if(rear){
       cut(ink,-93,-729,93,-729,81,-491,0,-436,-81,-491);
       cut(hot?'#ed5f27':steel,-83,-718,83,-718,72,-498,0,-449,-72,-498);
       cut('#262733',-60,-695,60,-695,52,-511,0,-481,-52,-511);
       cut('#555764',-50,-682,50,-682,44,-649,0,-637,-44,-649);
       for(let i=0;i<3;i++)seam(i===0?(hot?'#ff7a29':edge):ink,10,-30,-597+i*26,30,-597+i*26);
       cut(gold,-34,-668,0,-659,34,-668,23,-651,0,-644,-23,-651);
       mirrors(()=>{
         cut(edge,36,-730,86,-735,79,-715,62,-691);
         if(heavy)cut(gold,65,-664,81,-688,76,-641,63,-630)
       })
     }else{
       cut(ink,-108,-700,-73,-739,73,-739,108,-700,80,-581,50,-540,57,-466,0,-428,-57,-466,-50,-540,-80,-581);
       cut(hot?'#b64420':steel,-97,-697,-68,-729,68,-729,97,-697,73,-584,42,-543,47,-473,0,-441,-47,-473,-42,-543,-73,-584);
       cut(hot?'#cd461c':'#32333e',-51,-570,51,-570,45,-469,0,-440,-45,-469);
       mirrors(()=>{
         cut(hot?'#f56620':'#555663',4,-705,75,-726,97,-697,75,-628,52,-616,17,-651);
         cut(hot?'#ff9d39':edge,6,-708,66,-729,91,-708,75,-705,22,-689);
         cut(hot?'#a4391a':'#353640',5,-685,30,-656,73,-628,47,-594,0,-614);
         cut('#21222c',0,-520,47,-544,57,-515,0,-485);
         cut(hot?'#ff7827':'#464754',0,-510,46,-534,44,-512,0,-494);
         cut(hot?'#ff8138':'#5d5e6b',0,-453,48,-482,45,-466,0,-440);
         if(heavy){
           cut(ink,34,-681,91,-706,78,-647,54,-628);
           cut(gold,45,-677,80,-692,71,-652,58,-641);
           cut(sun,45,-677,80,-692,75,-677,50,-665);
           cut(ink,53,-532,87,-550,82,-518,57,-504);
           cut(hot?'#ff9b30':gold,59,-527,79,-538,76,-522,60,-514);
         }else{
           cut('#22232c',28,-677,87,-703,78,-674,47,-649);
           cut(gold,38,-675,78,-694,72,-677,48,-662);
         }
       });
       cut(ink,-64,-740,0,-757,64,-740,42,-713,0,-692,-42,-713);
       cut(hot?'#df581d':'#30303b',-45,-735,0,-749,45,-735,0,-706);
       cut(ink,-58,-604,-31,-633,31,-633,58,-604,58,-548,31,-517,-31,-517,-58,-548);
       cut('#555664',-50,-600,-26,-625,26,-625,50,-600,50,-552,26,-525,-26,-525,-50,-552);
       if(hot){
         mirrors(()=>{cut(gold,34,-610,50,-602,50,-550,34,-542,42,-571)});
       }
       reactor(0,-575,heavy?47:43);
     }
     cut(ink,-101,-419,101,-419,109,-353,-109,-353);
     mirrors(()=>{
       cut(rear?'#474854':'#95b433',27,-407,92,-407,98,-365,27,-365);
       cut(rear?'#777887':gold,25,-407,52,-407,44,-365,25,-365);
       cut(rear?'#595968':'#b6d549',31,-406,92,-406,85,-396,31,-396);
     });
     cut(ink,-36,-417,36,-417,32,-355,-32,-355);
     cut(rear?'#92939d':gold,-26,-406,26,-406,23,-366,-23,-366);
     cut('#22232c',-16,-397,16,-397,14,-375,-14,-375)
   }
 }

 ctx.restore()
}
// The shell rides on the shoulder pivot. Arm animation is always underneath it.
function shoulderCap(h,level,dir){
 const side=dir===1||dir===2;
 ctx.save();ctx.scale(h/1000,h/1000);
 function cap(sign){
   if(side)ctx.translate(-137,0);
   if(!level){
     cut(ink,87,-745,130,-748,175,-725,177,-694,117,-709);
     cut('#30303d',96,-738,126,-740,167,-719,165,-708,120,-718);
     return
   }
   const heavy=level>=2,hot=level===3;
   if(heavy){
     cut(ink,105,-729,185,-742,204,-686,181,-655,119,-668);
     cut('#41424f',116,-720,178,-731,194,-688,174,-666,126,-677);
     cut('#6a6b7a',127,-700,190,-701,189,-690,130,-689)
   }
   cut(ink,78,-744,112,-768,179,-751,197,-704,175,-682,104,-693);
   cut(hot?'#cd451a':'#525362',89,-740,115,-759,172,-743,186,-706,170,-692,112,-702);
   cut(hot?'#f16b24':'#777886',89,-740,115,-759,168,-744,148,-729,105,-725);
   cut(hot?'#fd973b':heavy?'#acadb9':'#858697',151,-729,171,-743,186,-705,164,-708);
   cut('#373844',112,-716,164,-711,184,-704,170,-692,112,-702);
   if(heavy)cut(hot?'#ffc25a':'#b0b2be',114,-751,158,-743,148,-736,106,-743);
   cut(ink,99,-731,148,-725,163,-711,113,-709);
   cut(gold,106,-727,144,-721,152,-715,114,-714);
   if(heavy)cut(gold,165,-739,173,-735,181,-713,170,-718);

 }
 if(side){ctx.scale(dir===1?-1:1,1);cap(dir===1?-1:1)}else mirrors(cap);
 ctx.restore()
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
  const rot=side?f.pitch*weight+(m.weapon?.fx?.push||0)*(sign===facing?-.11:.44):0,depth=side?0:travel*front;
  const hip=side?sign*.016:d*.065;
  const hipx=hipX+hip,hipy=hipY;
  const arm=m.weapon?.motion;
  const brace=arm?arm.fade+.58*arm.jab:0;
  const reach=brace*(1-.92*weight);
  const dash=side?(m.weapon?.fx?.push||0):0;
  const lead=sign*facing;
  const sx=side?(travel+sign*facing*(.029-.019*weight))*facing-sign*facing*.054*reach+dash*(sign*.115-facing*.036):
    d*(.065-depth*.009+.022*reach);
  const ground=floor-depth*.143;
  const sy=ground-lift-dash*(lead<0?.051:.007);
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
  if(level){
    const dx=ankleX-kx,dy=ankleY-ky,span=Math.hypot(dx,dy);
    const heavy=level>=2,back=m.dir===3;
    ctx.save();ctx.translate(kx,ky);
    ctx.rotate(Math.atan2(-dx,dy));ctx.scale(lateral*.001,span*.001);
    const shell=orange?(dark?'#97381c':'#e8541c'):dark?'#2e2e3b':heavy?'#535463':'#3f404d';
    const bevel=orange?'#ff9944':dark?'#4e4f5d':heavy?'#80818e':'#636472';
    if(back){
      cut(ink,-45,330,45,330,41,heavy?825:635,-41,heavy?825:635);
      cut(shell,-37,370,37,370,35,heavy?764:580,-35,heavy?764:580);
      cut(base,-35,440,35,440,32,520,-32,520);
    }else{
      const low=heavy?850:666;
      const a=side?-21:-46,b=side?52:46;
      cut(ink,a,180,b,180,b-5,low-79,side?18:0,low,a+6,low-79);
      cut(shell,a+7,210,b-7,210,b-12,low-108,side?18:0,low-53,a+13,low-108);
      cut(bevel,b-22,246,b-7,246,b-12,low-108,b-22,low-100);
      cut(orange?'#ad431f':dark?'#1b1b27':'#31323f',a+7,254,side?14:0,360,side?15:0,low-55,a+13,low-108);
      if(heavy){
        cut(ink,a+5,375,side?16:0,478,b-6,375,b-6,433,side?16:0,532,a+5,433);
        cut(dark?'#a97924':gold,a+6,338,side?16:0,440,b-7,338,b-7,389,side?16:0,489,a+6,389);
      }
    }
    ctx.restore()
  }
  // Attach the knee guard to the angle bisector of the thigh and shin.
  ctx.save();ctx.translate(kx,ky);ctx.rotate(Math.atan2(hipx-ankleX,ankleY-hipy)*.8);
  if(level){
    ctx.scale(.001,.001);
    cut('#0d101d',-53,-42,0,-61,53,-42,43,32,0,62,-43,32);
    cut(dark?'#2b2b37':'#393a47',-44,-34,0,-51,44,-34,34,25,0,48,-34,25);
    cut(dark?'#5e5f6b':'#8b8c9b',-44,-34,0,-51,44,-34,34,-10,0,4,-37,-10);
    cut(under,-31,-5,0,9,31,-5,25,19,0,35,-25,19);
    if(level===1)cut(dark?'#a48a2c':gold,-30,-7,0,6,31,-7,25,5,0,19,-25,5);
    ctx.scale(1000,1000);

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
  const shoe=orange?'#32323d':dark?'#92939d':'#d5d6e1';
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
  if(level){
    const m=side?.071:.058;
    shape(ctx,'#10111a',-.051,-.088,.048,-.088,.049,-.051,.030,-.032,-.030,-.032,-.051,-.051);
    shape(ctx,dark?'#33343f':'#484953',-.043,-.082,.040,-.082,.040,-.055,.025,-.040,-.025,-.040,-.043,-.055);
    shape(ctx,dark?'#676775':'#9697a3',-.043,-.081,.040,-.081,.036,-.068,-.040,-.068);
    shape(ctx,orange?'#52535e':'#898a95',.043,-.043,m,-.032,m,-.012,.020,-.012);
    shape(ctx,'#11121b',-.048,-.017,m,-.017,m,0,-.048,0);
    shape(ctx,dark?'#676875':'#acacb6',-.029,-.014,m-.008,-.014,m-.016,-.007,-.027,-.007)
  }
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
    gripFingers();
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
    const gleam=level===3?'#ff7d38':level===2?'#ffeb68':'#dedeee';
    if(snap>0){
      g.save();g.globalAlpha*=snap;
      for(const d of [-1,1])shape(g,gleam+'9c',length*.6,d*.022*h,-length*.09,d*.062*h,length*.32,d*.022*h);
      g.restore();
    }
  }
  drawSpear(slide,0,0,length,level);
  if(m){
    const sparkle=ease((m.time-183)/206)*(1-m.reset)+m.jab*.6;
    if(sparkle>.02)flare(g,length*.55,0,h*(.048*sparkle),'#eff6ff');
  }
  g.scale(h,h);
  gripFingers();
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
  shoulderCap(h,level,dir);
  if(level===3&&weapon?.fx)mounts(g,m,weapon.fx);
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
function charged(p,fx){
  const {x,y,h,dir,weight=0,walk=0}=p;
  const phase=walk/TAU%1;
  if(!fx.push)return {...armPose(1,gait(PLAYER_HEIGHT[3],dir,3,time,weight,phase)),fx};
  const {push,direction:a}=fx;
  const arm=weapon(x,y,h,dir,3,time,weight,phase,
     {x:x+Math.cos(a)*h*4,y:y-h*.55+Math.sin(a)*h*4,ms:0,jab:push,reset:1});
  // Keep the lance aligned with the path, even after passing the cursor.
  const sign=dir===1||dir===3?-1:1;
  const bias=(dir===1||dir===2)?sign*.19*push:sign*.02*push;
  arm.motion.lean+=bias;arm.motion.sink+=.036*push;
  arm.a+=wrap(a-arm.angle-bias)*push;
  arm.length=PLAYER_HEIGHT[3]*(.73+.23*push);
  arm.fx=fx;
  return arm
}

// Counter pose in the same local units as the combat rig. The elbow swings
// out a little, leaving the white core and the collar unobstructed.
function desk(g,x,y,size,level,t){
  const h=PLAYER_HEIGHT[level], m=gait(h,0,level,t,0,0);
  const arm=armPose(1,m);
  arm.p={x:-.24*h,y:-.514*h,elbowX:-.174*h,elbowY:-.505*h};
  arm.a=-Math.PI/2-.115-.031*Math.cos(t*1.21);
  arm.length=.677*h;
  arm.off={x:.181*h,y:-.425*h,elbowX:.211*h,elbowY:-.48*h};
  draw(g,x,y,size,0,level,0,0,arm)
}
return {sleeveFinish,slipstream,flare,drawSleeve,draw,spear,charged,desk}
}
// Attach both muzzle points and the core emitter to the same transform as the shoulder
// sockets. The lookup is local to this pose, including a mid-step or a dash lean.
function mounts(g,m,fx){
 const {dir,h,side,facing}=m;
 const {attack,age,activeFor,aimX,aimY,time:t}=fx;
 const local=fx.world.inverse().multiply(g.getTransform()).scale(h/1000);
 const xy=(x,y)=>local.transformPoint({x,y});
 const isGun=attack==='guns',hot=isGun&&age<activeFor;
 const pulse=fx.barrel;
 const fold=attack==='dash'?fx.push:0;
 const center=xy(side?76*facing:0,-575);
 fx.core=center;
 fx.ports=[];
 for(const sign of (side?[facing]:[-1,1])){
   const x=side?-16:165, y=side?-746:-778;
   const origin=xy(x*sign,y);
   let a=Math.atan2(aimY-origin.y,aimX-origin.x);
   const fires=hot&&(side||pulse%2===+(sign>0));
   const recoil=fires?Math.pow(1-age%.072/.072,2):0;
   const lift=(fires?1:0)*1.7*Math.sin(t*64);
   g.save();g.scale(h*sign/1000,h/1000);g.translate(x,y+lift);
   // Recessed barrels sit outside the head. Only the near one projects in profile.
   cut(ink,-33,51,-33,6,-10,-16,23,-7,36,32,23,52);
   cut(steel,-21,45,-21,13,-6,-5,16,2,26,33,19,43);
   let end;
   if(side){
     const pitch=Math.atan2(Math.sin(a),sign*Math.cos(a));
     const turn=isGun?clamp(pitch,-.09,.28):.016;
     g.rotate(turn);
     const len=172+(!isGun?0:22)-12*recoil-fold*50;
     g.translate(-2,0);
     cut(ink,-41,-18,len,-18,len,16,-41,16,-47,7,-47,-9);
     cut('#63616a',-29,-11,len-8,-11,len-8,7,-29,7);
     cut('#25242f',-29,-3,len-8,-3,len-8,8,-29,8);
     cut('#ff8027',-18,-5,len,-5,len,1,-18,1);
     cut(ink,-33,-30,62,-30,86,-8,68,19,-28,19,-46,2);
     cut('#bf411d',-28,-22,58,-22,71,-7,62,12,-22,12,-36,0);
     cut('#ff802b',-28,-22,58,-22,71,-7,-34,-7);
     for(let i=0;i<3;i++)cut(ink,2+15*i,-17,10+15*i,-17,16+15*i,0,8+15*i,0);
     g.translate(len,0);
     cut(ink,-28,-24,7,-24,7,22,-29,22,-38,8,-38,-12);
     cut('#b5311a',-24,-16,-1,-16,-1,14,-23,14,-31,4,-31,-7);
     cut('#ff9432',-24,-16,-1,-16,-1,-5,-31,-5);
     cut(fires?'#fffacc':'#ff4226',-6,-10,5,-10,5,10,-6,10);
     end=xy(sign*(x+(len+4)*Math.cos(turn)),y+lift+(len+4)*Math.sin(turn))
   }else{
     g.translate(0,4+recoil*5+fold*15);
     cut(ink,-37,-19,-20,-35,23,-35,38,-20,38,18,17,34,-19,34,-37,15);
     cut('#a63b21',-29,-16,-16,-27,20,-27,30,-17,30,15,14,26,-16,26,-29,12);
     cut('#ff8229',-29,-16,-16,-27,20,-27,30,-17,30,-7,-29,3);
     ellipse(0,0,21,21,ink);ellipse(0,0,14,14,'#652028');
     ellipse(0,0,9,9,fires?'#fff9ae':'#ff5626');
     end=xy(x*sign,y+lift+4+5*recoil+fold*15)
   }
   fx.ports.push(end);g.restore()
 }
}
function dashStream(g,p,fx){
 const q=fx.push,h=p.h;
 if(q<.001)return;
 const s=fx.age;
 const a=fx.direction;
 g.save();g.translate(p.x,p.y-h*.55);g.rotate(a);g.scale(h,h);
 g.globalAlpha*=q;
 const tail=Math.min(1.36,.245+6*Math.max(0,s-.16));
 const c=g.createLinearGradient(-tail,0,0,0);
 c.addColorStop(0,'#fb3a1800');c.addColorStop(1,'#ff4e22b8');
 cut(c,.12,0,-tail,-.22,-tail,.19);
 for(let i=-3;i<=3;i++){
   const dy=i*.068,k=.4+.53*((s*3.6+5+i*.38)%1);
   cut(i%2?'#ff912fbd':'#fff2a2b3',.16,dy,-tail*k,dy*1.14,-tail*k*.24,dy-.011)
 }
 g.restore()
}

function glow(g,x,y,r,c,amount=1){
 g.save();g.globalAlpha*=amount;
 const v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=v;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
function gradient(g,x,y,u,v,...stops){
 const c=g.createLinearGradient(x,y,u,v);
 for(let i=0;i<stops.length;i++)c.addColorStop(i/(stops.length-1),stops[i]);return c
}

const rig=createOutfitRig();
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};

// Only the current muzzle flashes. The game's existing bullets carry all travel,
// terrain collisions and damage, including when the player turns after firing.
function muzzle(g,fx,w){
 const {ports,aimX,aimY,h}=fx;
 const m=ports.length===1?ports[0]:ports[+(w.side>0)];
 if(!m||w.laser<=0)return;
 const pulse=clamp((w.laser-.017)/.055,0,1);
 if(!pulse)return;
 g.save();g.translate(m.x,m.y);g.rotate(Math.atan2(aimY-m.y,aimX-m.x));
 glow(g,0,0,h*.124,'#ff522496',pulse);
 rig.flare(g,0,0,h*(.028+.035*pulse),'#ffe367');
 seam('#fa3221',.027*h,0,0,.205*h*pulse,0);
 seam('#fff8a9',.012*h,0,0,.17*h*pulse,0);
 g.restore()
}

// Keep the end and aperture of the cone on the real combat arc. Only its
// near vertex follows the moving chest, including in profile.
const emitters=new WeakMap();
function radiation(g,e,h,source){
   ctx=g;
   const t=e.age,core=emitters.get(source)??e;
   const a=e.a,l=e.reach,span=e.spread,q=1;
   const dx=core.x-e.x,dy=core.y-e.y;
   const cx=dx*Math.cos(a)+dy*Math.sin(a),cy=dy*Math.cos(a)-dx*Math.sin(a);
   g.save();g.translate(e.x,e.y);g.rotate(a);
   g.beginPath();g.moveTo(cx,cy);g.arc(0,0,l,-span,span);g.closePath();
   g.fillStyle=gradient(g,0,0,l,0,'#fffec5de','#ffad3399','#ff5a2352','#f734182e');g.fill();
   g.clip();
   for(let i=0;i<4;i++){
     const f=(t*1.95+i/4)%1;
     g.beginPath();g.arc(0,0,l*f,-span,span);
     g.lineWidth=h*(.012+.028*f);
     g.strokeStyle='rgba(255,146,31,'+(.8*(1-f))+')';g.stroke();
     g.beginPath();g.arc(0,0,l*f,-span,span);
     g.lineWidth=h*.006;g.strokeStyle='#ffed8594';g.stroke()
   }
   for(let i=-5;i<=5;i++){
     const angle=span*i/5;
     const ox=cx*Math.cos(angle)+cy*Math.sin(angle),oy=cy*Math.cos(angle)-cx*Math.sin(angle);
     g.save();g.rotate(angle);
     const r=(t*1.66+Math.abs(i*1.71)+3)%1;
     seam(Math.abs(i)===5?'#ffa131':'#ffba395a',h*(Math.abs(i)===5?.025:.006),ox,oy,l,0);
     seam('#fff5a2',h*.006,r*l,0,(r+.113)*l,0);g.restore()
   }
   g.beginPath();g.arc(0,0,l-.008*h,-span,span);g.lineWidth=.019*h;g.strokeStyle='#ffbe42';g.stroke();
   g.restore();glow(g,core.x,core.y,h*.19,'#ff952e98',q);
   rig.flare(g,core.x,core.y,h*(.071+.012*Math.sin(t*45))*q,'#fff8ba');
   ellipse(core.x,core.y,h*.029,h*.029,'white')

}

function draw(g,x,y,size,dir,form,walk,weight,w,aimX,aimY,ultimate,resizeSpear){
 ctx=g;
 // The hand animation and the engine's projected throw use the same pose.
 if(!ultimate){
   const arm=rig.spear(x,y,size,dir,form,walk,weight,w,aimX,aimY);
   resizeSpear(arm,w,form,dir);
   rig.draw(g,x,y,size,dir,form,walk,weight,arm);
   return
 }
 const p={x,y,h:size,dir,walk,weight};
 const d=w?.dash,gun=w?.mode===0&&w.laser>0;
 const attack=d?'dash':gun?'guns':w?.cone?'radiate':null;
 const age=d
   ? (d.windup>0 ? .16-d.windup : .16+.27*clamp(1-d.left/305,0,1))
   : (gun ? .072-w.laser : 0);
 const push=d?ease((age-.055)/.134):0;
 const fx={age,attack,push,barrel:Number(w?.side>0),direction:d?.a??0,h:size,time,aimX,aimY,activeFor:.072,world:g.getTransform()};
 const arm=rig.charged(p,fx);
 if(push)dashStream(g,p,fx);
 rig.draw(g,x,y,size,dir,3,walk,weight,arm);
 if(w?.cone?.kind==='radiation')emitters.set(w.cone,fx.core);
 if(gun&&!d)muzzle(g,fx,w)
}

function projectile(g,p,k){
 ctx=g;
 rig.slipstream(g,p,p.length*k);
 g.save();g.translate(p.x,p.y);g.scale(k,k);
 drawSpear(0,0,p.a,p.length,p.lv);g.restore()
}
return {draw,projectile,radiation,desk(g,...args){ctx=g;rig.desk(g,...args)}}
}
