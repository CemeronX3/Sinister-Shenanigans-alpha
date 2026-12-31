// Coin bag. The hand, motion streak and bottom of the bag share the same swing.
function drawGoldBag(ctx,x,feetY,height,dir,mech,slam) {
  if(!slam || slam.age<0 || slam.age>=.42)return;
  const g=ctx,t=slam.age,side=slam.side,scale=height/60;
  const ink='#110f23',gold='#ffbf26',cream='#fff5ad',metal='#4a465b';
  const clip=v=>Math.max(0,Math.min(1,v)),mix=(a,b,w)=>a+(b-a)*w;
  const ease=v=>{v=clip(v);return v*v*(3-2*v)};
  const bag=mech?1.36:1,profile=dir%2;
  const sx=mech?(profile?-11.4*(dir===3?-1:1)*side:26.4):(profile?1.5:7.1);
  const sy=mech?(profile?-52:-57.6):-39.6;
  const groundX=side*(slam.x-x)/scale,groundY=(slam.y-feetY)/scale;
  function swing(age) {
    const wind=ease(age/.162),fall=clip((age-.16)/.14);
    const p=fall*fall*(1.7-.7*fall);
    const recoil=ease((age-.307)/.113);
    const squash=age<.30?0:Math.sin(Math.PI*clip((age-.30)/.066));
    const stretch=1-.26*squash+.08*Math.sin(Math.PI*fall);
    const a=mix(-.42-2.06*wind,-.19,p)-.15*recoil;
    const endX=groundX+Math.sin(-.19)*14*bag;
    const endY=groundY-24*bag*stretch;
    const hx=mix(mech?32:15,mech?42:15,wind);
    const hy=mix(mech?-34:-30,mech?-69:-55,wind);
    const arc=Math.sin(Math.PI*p);
    const handX=mix(hx,endX,p)+(mech?15:5)*arc-recoil*3;
    const handY=mix(hy,endY,p)-4*arc-recoil*5;
    const cx=handX-Math.sin(a)*14*bag*stretch;
    const cy=handY+Math.cos(a)*14*bag*stretch;
    return {handX,handY,cx,cy,a,stretch,squash};
  }
  const {handX:hx,handY:hy,cx,cy,a,stretch,squash}=swing(t);
  g.save();g.translate(x,feetY);g.scale(scale*side,scale);
  g.lineJoin='round';g.lineCap='round';
  function poly(points,fill,edge=ink,w=1.25) {
    g.beginPath();g.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
    if(fill){g.closePath();g.fillStyle=fill;g.fill()}
    if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke()}
  }
  function hex(px,py,r,fill,edge=ink) {
    const h=.86*r;
    poly([px-r,py,px-r*.5,py-h,px+r*.5,py-h,px+r,py,px+r*.5,py+h,px-r*.5,py+h],fill,edge);
  }
  const alpha=g.globalAlpha;
  // Swept crescent behind the sack. Taper the old end to a point.
  if(t>.164&&t<.369) {
    g.save();g.globalAlpha*=1-ease((t-.293)/.076);
    const start=Math.max(.158,t-.108),end=Math.min(t,.30),ribbon=[];
    for(let i=0;i<=13;i++)ribbon.push(swing(mix(start,end,i/13)));
    for(const [inner,outer,fill] of [[-9,9,'#ff90154d'],[-4,8,'#ffb42396'],[4,7,'#fff39d'],[-7,-6,'#fff8a6']]){
      g.beginPath();
      for(let j=0;j<=27;j++){
        const i=j<=13?j:27-j,q=ribbon[i],d=(j<=13?inner:outer)*bag*i/13;
        g.lineTo(q.cx-Math.sin(q.a)*d,q.cy+Math.cos(q.a)*d);
      }
      g.closePath();g.fillStyle=fill;g.fill();
    }
    g.restore();
  }
  // Bent elbow and two linked sections of the lifting arm.
  const dx=hx-sx,dy=hy-sy,d=Math.max(1,Math.hypot(dx,dy));
  const bend=Math.sqrt(Math.max(0,(mech?23:10.4)**2-d*d/4));
  const ex=mech&&profile?hx*.64:(sx+hx)/2-dy/d*bend;
  const ey=mech&&profile?Math.max(-44,(sy+hy)/2+14):(sy+hy)/2+dx/d*bend;
  const arm=[sx,sy,ex,ey,hx,hy];
  poly(arm,null,ink,mech?11:5.6);
  poly(arm,null,mech?metal:'#b8bdd5',mech?8:4.05);
  poly(arm,null,mech?gold:'#fcfbff',mech?3:2.6);
  if(mech) {
    hex(sx,sy,11,gold);hex(sx,sy,6,ink);hex(sx,sy,3,'#c7ff52');
    hex(ex,ey,7,'#c26c22');hex(ex,ey,4,gold);
  }
  g.save();g.translate(hx,hy);g.rotate(Math.atan2(ey-hy,ex-hx));
  g.scale(bag,bag);
  poly([.6,-2.9,6.5,-3.3,7,3.3,.6,2.9],ink,ink,.65);
  poly([4,-2.75,4,2.75],null,gold,1.3);
  g.restore();

  g.save();g.translate(hx,hy);g.rotate(a);
  g.scale(bag*(1+.19*squash),bag*stretch);
  g.globalAlpha=alpha*(.55+.45*ease(t/.052))*(1-ease((t-.375)/.045));
  // Gathered neck, heavy dark suede panels and the pilot's gold monogram.
  poly([-2.2,1,-6,-5,-2,-7,.6,-5,5,-6,5.5,-3,2.1,1],'#8d5d32');
  poly([-3,-4,-1.8,-5.8,1,-1],'#ffcf48',null);
  poly([-2,0,-8,6,-12,13,-11,20,-7,24,7,24,12,20,12,13,8,6,2,0],'#292240');
  poly([-2,2,-8,7,-11,14,-9,19,-5,21,6,21,10,16,8,9,3,4],'#524064',null);
  poly([-2,3,-5,8,-2,6,1,8,3,6,7,9,3,4],'#ab7456',null);
  poly([-10.7,13,-10,18,-6,21,6,21,10.6,18,11,14],null,'#995022',1.9);
  poly([-10.7,11,-10,17,-6,20,6,20,10.6,17,11,12],null,gold,1.32);
  poly([-6,6,-9,11,-10,15],null,cream,1.5);
  poly([-3,1,-8,3,-9,7,-6,4,2,2,8,6,7,3,3,1],gold,ink,.65);
  poly([-3,0,3,-.5,3.9,2,-3.5,3],gold,ink,.8);
  g.translate(0,13.7);g.scale(side,1);
  hex(0,0,8.55,'#171527',gold);
  poly([2.9,-3.55,-2.7,-3.55,-2.7,0,2.7,0,2.7,3.55,-2.9,3.55],null,gold,1.96);
  poly([0,-5.1,0,5.1],null,cream,1.32);
  g.restore();
  g.save();g.translate(hx,hy);g.rotate(a*.38);g.scale(bag,bag);
  poly([-3.2,-1.7,-2,-3,2,-3,3,-1.7,3,2,-2.4,2,-3.2,.6],'#25233c',ink,1);
  poly([-2,-1.4,2,-1.4],null,metal,1.2);
  g.restore();
  g.restore();
}

function drawGoldWave(ctx,slam) {
  if(!slam || slam.age<.30 || slam.age>=1)return;
  const g=ctx,t=slam.age-.30,r=slam.r,reach=slam.reach,tau=2*Math.PI;
  const fade=Math.min(1,(1-slam.age)/.15),u=Math.min(1,r/reach);
  g.save();g.translate(slam.x,slam.y);
  g.globalAlpha*=fade;
  const alpha=g.globalAlpha;
  function ring(rad,color,w,a=0,b=tau) {
    if(rad<=0)return;
    g.beginPath();g.arc(0,0,rad,a,b);g.strokeStyle=color;g.lineWidth=w;g.stroke();
  }
  // The outer light line follows the collision radius.
  if(r>1) {
    const haze=g.createRadialGradient(0,0,Math.max(0,r-74),0,0,r);
    haze.addColorStop(0,'#ffb70000');haze.addColorStop(.74,'#ffae1018');haze.addColorStop(1,'#ffcf485e');
    g.fillStyle=haze;g.beginPath();g.arc(0,0,r,0,tau);g.fill();
    ring(r-2,'#ffab173a',10);
    ring(r,'#fff8ad',2.3);
    ring(r-5,'#f69622',1.4);
    const spread=Math.min(1,r/80);
    for(let i=0;i<12;i++){
      const a=tau*i/12+t*.43;
      ring(r-10,'#ffd151',2,a+.041,a+.43);
      ring(r-17,'#fff6a080',1,a+.11,a+.33);
      g.save();g.rotate(a);g.translate(r-6,0);g.scale(spread,spread);
      g.beginPath();g.moveTo(10,0);g.lineTo(0,4);g.lineTo(-9,0);g.lineTo(0,-4);
      g.closePath();g.fillStyle='#fff7b4';g.fill();g.strokeStyle='#ed9327';g.lineWidth=1.4;g.stroke();
      g.restore();
    }
  }
  // Short impact flash, then a shower of spinning coins with gravity.
  if(t<.185) {
    const p=t/.185;
    g.globalAlpha=alpha*(1-p);
    const flash=g.createRadialGradient(0,0,1,0,0,52);
    flash.addColorStop(0,'#fffed6');flash.addColorStop(.27,'#ffec6bc4');flash.addColorStop(1,'#ff991000');
    g.fillStyle=flash;g.fillRect(-52,-52,104,104);
    g.beginPath();
    for(let i=0;i<24;i++){
      const angle=i*tau/24;
      const k=i%2?8+10*p:25+14*Math.cos(i*11)+p*34;
      g.lineTo(k*Math.cos(angle),k*Math.sin(angle)*.68);
    }
    g.closePath();g.fillStyle='#fffab5';g.fill();
  }
  for(let i=0;i<24;i++){
    const angle=i*2.39996,seed=(i*13%23)/23;
    const life=t/(.37+.29*seed);
    if(life>=1)continue;
    const travel=(.21+.74*seed)*r;
    const x=travel*Math.cos(angle),y=travel*Math.sin(angle)-life*(1-life)*(75+125*seed);
    g.save();g.translate(x,y);g.rotate(angle+life*4);
    g.globalAlpha=alpha*Math.min(1,(1-life)*4);
    const coin=3.3+2*seed;
    g.scale(.22+.78*Math.abs(Math.cos(i+life*13)),1);
    g.beginPath();g.arc(0,0,coin,0,tau);g.fillStyle='#ffc42a';g.fill();
    g.lineWidth=1.25;g.strokeStyle='#74351b';g.stroke();
    ring(coin-1.25,'#fffdab',1);
    g.fillStyle='#c47517';g.fillRect(-.7,-1.65,1.4,3.3);
    g.restore();
  }
  g.globalAlpha=alpha*(1-u*.65);
  for(let i=0;i<36;i++) {
    const a=i*2.4+t*.5,d=r*(.74+.22*(i*7%13)/13);
    const x=d*Math.cos(a),y=d*Math.sin(a),size=1.6+Math.sin(t*26+i);
    g.fillStyle=i%2?'#ffb223':'#fff6ad';
    g.fillRect(x-size,y-.7,2*size,1.4);g.fillRect(x-.7,y-size,1.4,2*size);
  }
  g.restore();
}
