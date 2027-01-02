// R86 • The horizon and the play area use one coordinate system, including
// the wings of the viewport. Only the very light atmospheric pass runs live.
const lands86=(()=>{
 const {sin,cos,PI,abs,floor,min,max}=Math,tau=PI*2;
 const shades=[null,
  ['#15101e','#332331','#694039','#b07755','#ffbd73','#ff913c'],
  ['#090e23','#1b2540','#3f5576','#859fcb','#adf7ff','#45dfff'],
  ['#031221','#102f41','#2a5861','#629997','#a4fff1','#30e9d9'],
  ['#0a0922','#231939','#543784','#9672dc','#ffd0ff','#fb55c3'],
  ['#130d1c','#311e2b','#57303a','#ad5c43','#ffd47b','#ff6425']];
 function seedFor(z){return z*989+(run?.level||1)*6551+(run?.roomIdx||0)*157+(run?.hard?1147:11)}
 function kit(g,seed){
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const n=(a,b)=>a+rand()*(b-a),pick=a=>a[floor(rand()*a.length)];
  function paint(f,s,w=1){
   if(f){g.fillStyle=f;g.fill()}
   if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}
  }
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function path(a,f,s,w,closed=true){
   g.beginPath();g.moveTo(a[0],a[1]);
   for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
   if(closed)g.closePath();paint(f,s,w)
  }
  function line(a,c,w=1){path(a,null,c,w,false)}
  function oval(x,y,w,h,c,s,d=1,tilt=0){g.beginPath();g.ellipse(x,y,w,h,tilt,0,tau);paint(c,s,d)}
  function grad(y,h,...colors){
   let v=g.createLinearGradient(0,y,0,y+h);
   colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v
  }
  function glow(x,y,w,h,c){
   const v=g.createRadialGradient(0,0,0,0,0,1);v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');
   g.save();g.translate(x,y);g.scale(w,h);rect(-1,-1,2,2,v);g.restore()
  }
  function plate(x,y,w,h,t,c,s,d=1){
   path([x+t,y,x+w-t,y,x+w,y+t,x+w,y+h-t,x+w-t,y+h,x+t,y+h,x,y+h-t,x,y+t],c,s,d)
  }
  function clip(x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip()}
  function cable(x,y,a,b,sag,c,d=1){
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+a)/2,(y+b)/2+sag,a,b);paint(null,c,d)
  }
  function cog(x,y,r,count,c,hole=0){
   g.save();g.translate(x,y);g.beginPath();
   for(let i=0;i<count*4;i++){
    const a=i/(count*4)*tau,t=r*(i%4===0||i%4===3?.85:1);
    g.lineTo(t*cos(a),t*sin(a))
   }
   g.closePath();if(hole){g.moveTo(hole,0);g.arc(0,0,hole,0,tau,true)}
   paint(c);g.restore()
  }
  return {g,rand,n,pick,rect,path,line,oval,grad,glow,plate,clip,cable,cog}
 }
 // The abandoned overpass. Layers of masonry slowly disappear into copper haze.
 function sunset(k,h,hard){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,cable,pick}=k;
  const sun=hard?292:688;
  R(-900,-520,2760,520+h,grad(h-111,118,...(hard?['#190e35','#62335b','#db4f51','#ff9456']:['#231537','#914259','#fa8154','#ffcc75'])));
  G(sun,h-36,197,126,hard?'#ff324e98':'#ffcf68c0');
  E(sun,h-31,37,37,grad(h-70,74,'#fffac1','#ffb75a','#fc5438'));
  if(hard)E(sun+4,h-35,34,34,'#461c38','#ffb574',1);
  for(let j=0;j<5;j++)R(sun-42,h-30+j*6,84,1+j*.62,hard?'#bc375e88':'#ff804fbd');
  for(let i=0;i<125;i++){
   let x=n(-660,1470),y=n(h-132,h-16),w=n(17,148);
   P([x,y,x+w*.26,y-1,x+w*.36,y-n(2,6),x+w*.8,y-2,x+w,y],pick(['#ffbc8345','#55294244','#37183933']))
  }
  // Jagged, hollowed towers with fins, antennas, missing sections and lit windows.
  for(let j=0;j<3;j++){
   const wall=['#a75459','#533047','#211e34'][j],side=['#8c4656','#39273f','#161528'][j];
   for(let x=-645;x<1550;){
    const w=floor(n(15,37)+j*7),y=h+11+j*26-floor(n(9,52+j*5));
    const t=x+w,b=h+230;
    R(x,y,w,b-y,wall);R(x,y,w*.22,b-y,side);
    P([x,y,x+w*.17,y-n(2,8),x+w*.55,y-3,x+w*.68,y-6,t,y],side);
    if(n(0,1)<.43){
     let ax=x+w*.7;R(ax,y-n(6,16),1,18,wall);R(ax-4,y-6,9,2,side);
     R(t-4,y-4,3,6,wall)
    }
    R(t-1,y,1,112,'#f596635e');
    for(let py=y+6;py<y+114;py+=7+j*2)
     for(let px=x+w*.26;px<t-4;px+=6+j)if(n(0,1)<.41)
      R(px,py,j+2,j+1.5,pick([side,side,'#ec8257a1','#ffb67777']));
    if(j>0&&n(0,1)<.4){
     P([x,y+29,x+w*.5,y+26,x+w*.4,y+35,x+w*.65,y+35,x,y+49],side);
     for(let i=0;i<3;i++)R(x+6+i*4,y+26,1,18,wall)
    }
    x+=w+n(1,6)
   }
  }
  R(-780,h+45,2540,210,grad(h+45,210,'#ff786000','#ad5146','#412537','#241929'));
  R(-780,h+255,2540,1000,grad(h+255,280,'#241929','#110f20','#0b0b18'));
  function truss(x,y,w,h,c){
   R(x,y,w,3,c);R(x,y+h,w,4,c);
   for(let a=x;a<x+w-17;a+=18)L([a,y,a+9,y+h,a+18,y],c,2)
  }
  const ink='#181327';
  function mast(x,y,s){
   g.save();g.translate(x,y);g.scale(s,s);
   for(const m of [-1,1]){
    L([m*21,141,m*6,39,m*4,10,0,0],ink,3);
    L([m*6,38,m*29,23,m*5,24],ink,2.4);
    L([m*7,58,m*36,44,m*6,44],ink,3);
    for(let j=0;j<4;j++)L([m*(6+j*3),35+j*23,-m*(8+j*3),58+j*23],ink,1.8);
    for(let a=0;a<3;a++){R(m*26-2,26+a*3,4,2,ink);R(m*34-2,46+a*3,4,2,ink)}
   }
   R(-2,-1,4,3,'#ffd187');G(0,0,9,9,'#ff513d99');g.restore()
  }
  for(let [a,b,y,dy] of [[-320,103,31,-16],[103,351,15,41],[751,1000,32,-11],[1000,1230,21,11]]){
   for(let j=0;j<3;j++)cable(a,y+12+j*9,b,y+dy+12+j*9,42+j*6,ink,j===1?1.7:1)
  }
  for(let [x,y] of [[-320,31],[103,15],[351,56],[751,32],[1000,21],[1230,32]])mast(x,y,y>28?.65:.9);
  for(const m of [-1,1]){
   g.save();if(m===1){g.translate(960,0);g.scale(-1,1)}
   for(let i=0;i<3;i++){
    let y=128+i*115;truss(-490,y,520,14,'#21162ed9');
    P([-125,y,-118,y+124,-96,y+124,-85,y],'#24182c');
    L([-130,y+5,-30,y+106,-22,y+125],'#27182e',9);
    cable(-315,y,-34,y,58,ink,2)
   }
   for(let x=-490;x<33;x+=54){
    const y=n(322,491);
    R(x,y,53,400,ink);R(x,y,14,400,'#100f1c');R(x+2,y,49,3,'#633342');
    for(let a=0;a<4;a++)R(x+11+a*5,y-n(6,33),2,35,ink);
    for(let j=0;j<11;j++)if(n(0,1)<.6)R(x+23,y+9+13*j,19,4,'#382033')
   }
   g.restore()
  }
  R(-700,370,2360,410,grad(370,330,'#0f0c1c00','#0e0c1ccd','#0b0914'));
 }
 // Suspended machine city, induction rings and hanging docks.
 function foundry(k,h,hard){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,cable,cog,pick}=k;
  const hot=hard?'#ff8da2':'#7ef3ff',moon=hard?677:308;
  R(-750,-600,2460,600+h,grad(h-208,213,'#0c1036','#25316b',hard?'#a04470':'#5b6bbc',hard?'#ff9776':'#ffc09d'));
  R(-750,h,2460,1400,grad(h,450,hard?'#943d6a':'#695395','#243265','#0b132c','#080d22'));
  G(moon,h-34,186,143,hot+'7e');
  E(moon,h-28,55,55,grad(h-81,105,hard?'#ffb193':'#a6f7ff','#ffc68c15'),'#fff3d1',1);
  cog(moon,h-28,42,16,'#494882bb',26);
  for(let r of [13,25,61,68])E(moon,h-28,r,r,null,hot+'98',r===61?1.5:.8);
  for(let j=0;j<130;j++){
   let x=n(-660,1460),y=n(h-171,h+340),w=n(11,97);
   R(x,y,w,1.6,'#f4e1ff4d');R(x+w*.78,y+3,w*.45,.8,'#b5d9ff68')
  }
  for(let j=0;j<2;j++)for(let x=-600;x<1500;x+=n(52,86)){
   let y=h-33+n(-18,40)+44*j,w=n(24,51),c=j?'#141c41':'#393c73';
   P([x,y+12,x+9,y,x+w-6,y,x+w,y+10,x+w,y+188,x,y+188],c);
   R(x+4,y+2,w*.3,177,j?'#263366':'#474a85');R(x+w-4,y+8,1,150,hot+'7c');
   R(x+w*.6,y-14,1,14,c);R(x+w*.6-1,y-14,3,2,hot);
   R(x-5,y+16,w+10,4,c);R(x+2,y+15,w-2,1,hot+'99');
   for(let a=0;a<10;a++)for(let dx=8;dx<w-3;dx+=6)if(n(0,1)<.4)R(x+dx,y+21+a*9,3,3,pick([hot+'82','#ffce917e','#090e2b99']))
  }
  R(-740,h+38,2440,250,grad(h+38,238,'#6477df00','#534f93','#202555','#121b38'));
  // Cross-braced aerial rail, suspended cores, reflected light in the chasm.
  for(const side of [0,1]){
   g.save();if(side){g.translate(W,0);g.scale(-1,1)}
   for(const [x,y,s] of [[-309,176,1.6],[-92,h-51,1.28],[127,h-58,.7],[402,h-32,.52]]){
    g.save();g.translate(x,y);g.scale(s,s);
    for(const d of [-1,1]){
     R(d*15-2,8,4,82,'#182244');R(d*15-1,5,2,61,hot+'a5');
     L([d*24,26,d*32,52,d*17,85,d*5,93],'#121735',4);
     cable(d*23,50,d*150,140,36,'#1e2040',1.7)
    }
    P([0,0,18,20,18,54,0,74,-18,54,-18,20],'#18204a','#101737',2);
    P([0,5,0,66,-14,50,-14,21],'#3e5186');
    P([0,12,11,29,0,49,-11,29],hot,'#1e274a',4);G(0,29,27,29,hot+'88');
    P([-35,54,35,54,25,64,7,71,0,122,-7,71,-26,64],'#121938','#0e1230',2);
    R(-32,54,64,2,hot);R(-16,58,32,3,'#5366a1');R(-1,70,2,43,hot);
    G(0,98,13,55,hot+'66');g.restore()
   }
   for(let j=0;j<2;j++){
    let y=h+150+j*146,x=-365;
    R(x,y,402,6,'#10152f');R(x,y+17,402,4,'#111633');R(x,y,402,1,hot+'b0');
    for(let i=0;i<15;i++)L([x+i*27,y,x+i*27+14,y+18,x+i*27+27,y],'#121a36',3)
   }
   for(const [x,y,r] of [[-123,h+211,74],[1,h+303,59],[-245,h+342,100]]){
    cog(x,y,r,19,'#0a1026',r*.63);E(x,y,r*.7,r*.7,null,hot+'70',1.2);
    for(let j=0;j<6;j++)L([x,y,x+cos(j*PI/3)*r*.66,y+sin(j*PI/3)*r*.66],'#0a1026',8);
    E(x,y,17,17,'#0a1026','#323965',3);E(x,y,5,5,hot+'99')
   }
   g.restore()
  }
 }
 function reef(k,h){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,cable,pick}=k;
  R(-800,-600,2560,2040,grad(-45,608,'#179da4','#084470','#0b2246','#091636','#050d20'));
  for(let j=0;j<3;j++){
   for(let x=-610;x<1560;x+=n(26,59)){
    let y=n(46,186)+j*102,w=n(32,105);
    P([x,y+60,x+4,y,x+w*.39,y-n(13,72),x+w*.7,y-16,x+w,y-5,x+w,y+550,x-31,y+550],['#0b4a6b','#0c2a50','#071b37'][j]);
    L([x+4,y,x+w*.39,y-23,x+w*.7,y-16],'#1f87a038',3)
   }
  }
  for(let i=0;i<21;i++){
   const x=n(-600,1550),w=n(9,92);
   P([x,-2,x+w,-2,x+w*2-180,481,x-220,481],grad(0,440,'#74fff855','#25aade00'))
  }
  G(610,-19,258,151,'#82ffffa6');
  for(let i=0;i<245;i++){
   let x=n(-550,1470),y=n(-7,23);
   P([x,y,x+18,y-3,x+n(25,65),y-2,x+15,y+n(0,3)],'#91fff533')
  }
  // A shoal in the distance, and a manta ray against the light.
  for(const [cx,cy] of [[128,35],[723,22],[-111,175],[1078,240]]){
   for(let i=0;i<21;i++){
    let x=cx+n(-88,88),y=cy+sin(x*.035)*7+n(-12,11),r=n(1,3.6);
    E(x,y,r*1.55,r*.55,'#052039a6');P([x-r,y,x-r*2.55,y-r,x-r*2.2,y+r],'#052039a6')
   }
  }
  g.save();g.translate(545,37);g.rotate(-.13);
  g.fillStyle='#063048';g.fill(new Path2D('M-58 -13Q-41 -12 -21 -6Q-3 -15 16 -5Q37 -9 61 -26Q48 -4 25 1Q8 5 4 15L1 11Q-6 23 -47 21Q-7 18 -6 9Q-32 1 -58 -13Z'));
  g.restore();
  for(const side of [0,1]){
   g.save();if(side){g.translate(960,0);g.scale(-1,1)}
   for(let [x,y,a] of [[-229,81,-.06],[-54,112,.13],[9,29,-.21],[203,53,.26]]){
    g.save();g.translate(x,y);g.rotate(a);
    R(-17,0,34,289,'#0c2441');R(-11,0,6,269,'#16405a');R(9,0,6,272,'#091a34');
    for(let v=0;v<260;v+=47){R(-20,v,40,7,'#091831');R(-20,v,40,2,'#2b7c8a');R(-7,v+2,15,3,'#0b1c32')}
    P([-27,6,-29,-8,-9,-8,3,-16,28,-9,26,6],'#0b2644','#103350',2);
    L([-27,-7,-9,-7,3,-15,26,-9],'#60e2cd66',3);
    g.restore()
   }
   cable(-230,66,-54,104,201,'#0a233a',3);cable(-48,109,5,27,93,'#0a233a',3);
   for(let j=0;j<2;j++){
    const y0=side?410:360;
    for(let x=-478;x<50;x+=n(28,60)){
     const y=y0+55*sin(x*.024)+j*88,w=n(32,76);
     P([x,y,x+w*.4,y-9,x+w,y+6,x+w+5,688,x-8,688],j?'#050f21':'#07172f');
     P([x,y,x+w*.4,y-9,x+w,y+6,x+w*.3,y+13],j?'#0f273d':'#0e3446');
     for(let i=0;i<5;i++){
      let q=x+5+i*6,h0=n(29,148),dx=n(-22,19),col=pick(['#0b4552','#0d3847','#0b5960','#133552']);
      g.beginPath();g.moveTo(q,y);
      g.bezierCurveTo(q+dx+20,y-h0*.4,q-28,y-h0*.61,q+dx,y-h0);
      g.bezierCurveTo(q-16,y-h0*.51,q+dx+28,y-h0*.48,q+6,y);g.fillStyle=col;g.fill()
     }
     let col=pick(['#58ffee','#b897ff','#56d8ff']);
     for(let i=0;i<4;i++){
      let a=x+5+n(-14,13),b=y-n(10,47);
      L([x+6,y,x+4,b+12,a,b+6,a,b],j?'#473569':'#156276',3.1);
      E(a,b,2.6,4.2,col);G(a,b,13,14,col+'6e')
     }
    }
   }
   g.restore()
  }
 }
 function rift(k,h,hard=false){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,cable,pick}=k;
  R(-900,-600,2760,2000,grad(-58,760,'#0b0924','#362060','#1a1544','#080921','#06091a'));
  const X=hard?364:596,Y=h-23;
  for(let i=0;i<40;i++){
   const x=n(-655,1460);
   R(x,-10,n(1,18),680,grad(-10,680,'#493dd10d','#a02fc144','#4c2bba00'))
  }
  for(let i=-56;i<=56;i++){
   L([480+i*14,Y,480+i*83,708],'#657aff37');
   L([480+i*14,Y,480+i*52,-169],'#877fff33')
  }
  for(let j=0;j<22;j++)R(-650,Y+5+j*j*1.25,2260,1,'#bd5eff35');
  G(X,Y,299,154,'#ea45ff9e');
  g.save();g.translate(X,Y);g.rotate(-.16);
  for(let j=0;j<6;j++)E(0,0,61+j*8,58+j*5,null,j%2?'#f77aea75':'#6856f943',1);
  E(0,0,53,53,'#090720','#ff75cc',4);E(0,0,46,46,'#07051b','#832fbc',2);
  G(1,2,40,23,'#61259f99');
  for(let j=0;j<6;j++)E(0,0,86+j*14,6+j*1.7,null,j%2?'#ff65cf92':'#56edff9e',j===3?2:1);
  R(-137,-2,265,3,'#ffc3fd');G(-104,1,88,8,'#ff4eae');
  for(let i=0;i<60;i++)R(n(-208,201),n(-37,42),n(1,51),n(.8,2.1),pick(['#e851b8a1','#53cdff6e','#070516c4']));
  g.restore();
  for(let i=0;i<76;i++){
   let x=n(-500,1475),y=n(-45,580),u=n(5,54),w=u*.77;
   if(abs(x-X)<171&&y<180||x>82&&x<860&&y<50)continue;
   P([x,y,x+w,y-w*.4,x+w+u,y,x+u,y+w*.4],'#433675','#996ae4b3');
   P([x,y,x+u,y+w*.4,x+u,y+4*u,x,y+3.6*u],'#110e2d','#5544ac');
   P([x+u,y+w*.4,x+u+w,y,x+u+w,y+3.6*u,x+u,y+4*u],'#251649','#583275');
   R(x+u+w-2,y+3,1,2*u,i%2?'#ff64c7':'#5ebfff');
   for(let j=0;j<6;j++)R(x+u*.2,y+u*.6+j*u*.3,u*n(.22,.6),1.5,j%3?'#5b49aa':'#d5478e')
  }
  for(const side of [0,1]){
   g.save();if(side){g.translate(960,0);g.scale(-1,1)}
   for(let [x,y,s] of [[-310,26,1.7],[-62,196,1.05],[0,390,.8],[98,-25,.54],[225,24,.42]]){
    g.save();g.translate(x,y);g.scale(s,s);
    cable(-130,-230,4,-18,185,'#0c0a28',5);
    for(let i=0;i<4;i++){
     let d=i===2?-15:0,b=i*52-22;
     plate(d-35,b,70,48,7,'#110f2b','#6551b5',2);R(d-28,b+8,4,29,'#372d6c');
     for(let j=0;j<5;j++)R(d-19,b+8+j*7,n(16,36),2,pick(['#6150be','#4c3788','#403476']));
     R(d+20,b+12,3,16,i%2?'#50dfff':'#ff389a');
     R(d-43,b+24,75,2,'#c8459e80')
    }
    g.restore()
   }
   g.restore()
  }
 }
 function caldera(k,h){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,cable,pick}=k;
  R(-900,-600,2760,2100,grad(h-125,448,'#190e24','#95203b','#ff622b','#fca132','#482033'));
  G(380,h-11,360,110,'#ffb235a0');G(790,h+16,369,180,'#ff3b1e99');
  for(let j=0;j<2;j++){
   for(let x=-650;x<1520;x+=n(21,60)){
    const y=h+n(-54,53)+j*79;
    P([x-105,y+260,x-55,y+85,x-3,y+26,x,y,x+14,y+10,x+86,y+176,x+113,y+260],j?'#351425':'#622034');
    L([x-47,y+78,x-2,y+25,x+1,y,x+14,y+11],'#ff673679',2)
   }
  }
  for(let i=0;i<3;i++){
   const x=227+i*275,y=i===1?h-61:h-34;
   for(let a=-2;a<=2;a++){
    let u=x+a*29,v=y+abs(a)*11;
    P([u-13,166,u-13,v+24,u-16,v+23,u,v-16,u+16,v+23,u+13,v+25,u+13,166],'#261125');
    R(u-7,v+19,3,25,'#e8532b');R(u,v+14,3,30,'#ffaf45');
    L([u,v-15,u+16,v+23],'#ff593f',1.4)
   }
  }
  for(const side of [0,1]){
   g.save();if(side){g.translate(960,0);g.scale(-1,1)}
   for(let j=0;j<3;j++){
    let x=[-322,-137,-16][j],y=92+j*31+(side?53:0);
    P([x-81,y,x+102,y-16,x+100,700,x-82,700],'#2c1423');
    for(let a=0;a<9;a++)R(x-63+a*16,y-n(5,51),12,n(80,135),'#261322');
    R(x-77,y-8,185,10,'#491f29');R(x-63,y-6,152,2,'#fc7b32');
    G(x,y+65,91,249,'#ff371896');
    for(let a=0;a<8;a++){
     const u=x-25+a*6;
     let y1=y+n(-10,9);
     P([u,y1,u+7,y1,u+15,560,u,560],grad(y1,397,pick(['#ffbe46','#ffd46d','#ff7022']),'#ff5216','#b31f20','#5d1722'))
    }
    for(let a=0;a<19;a++)R(x+n(-22,20),y+n(20,180),2,n(3,30),'#ffeb8d90')
   }
   for(let x=-580;x<106;x+=n(29,57)){
    let y=n(366,482);
    P([x,y+28,x+9,y-11,x+42,y-5,x+47,y+31,x+63,688,x,688],'#170d1d','#0e0d1c',3);
    P([x,y+28,x+9,y-11,x+42,y-5,x+35,y+17,x+14,y+32],'#5c2936');
    L([x+8,y-11,x+41,y-5,x+34,y+15],'#ec522c',2);
    L([x+5,y+48,x+28,y+70,x+20,y+79,x+29,y+112],'#6b2934',2)
   }
   for(let j=0;j<42;j++){
    let x=-216+j*10,y=-18+76*sin(j*.078);
    E(x,y,7,j%2?3:6,null,'#170f1d',3,.52*cos(j*.078))
   }
   g.restore()
  }
  R(-850,460,2660,850,grad(460,250,'#18091b00','#130d1d','#0a0916'))
 }
 const backgrounds=[null,sunset,foundry,reef,rift,caldera];
 function sky(g,x,y,w,h,z,kind){
  if(!backgrounds[z]||!['combat','boss','officeApproach'].includes(kind))return false;
  g.save();g.lineJoin='round';
  const k=kit(g,seedFor(z)),top=kind==='boss'&&z===2?TITAN_ROOF_Y:kind==='officeApproach'?230:74;
  k.rect(x,y,w,h,'#090d1e');backgrounds[z](k,top,!!run.hard);
  for(let i=0;i<780;i++){
   const s=k.n(.4,1.8),u=k.n(-656,1580),v=k.n(-210,795);
   k.rect(u,v,s,z===5?s*1.7:s,i%2?shades[z][4]+'65':'#fff7f644')
  }
  if(z===4)k.rect(x,530,w,max(0,y+h-530),k.grad(530,82,'#07081900','#070819f2'));
  if(kind==='officeApproach')k.rect(x,y,w,h,'#04072550');
  g.restore();return true
 }
 // Locally sampled terrain -- no gameplay RNG, pixel reads or per-frame tile generation.
 function rubble(k,w,h,z){
  const {n,rect:R,path:P,line:L,pick}=k,c=shades[z];
  for(let j=0;j<floor(w*h/260);j++){
   const x=n(1,w-2),y=n(1,h-2),a=n(.45,2.2);
   R(x,y,a*(j%3===1?2:1),a*.64,j%3?'#04091825':c[4]+'20')
  }
  for(let i=0;i<w*h/5450;i++){
   let x=n(3,w-6),y=n(3,h-5);
   for(let j=0;j<5;j++){
    let s=n(1,3.7),u=x+n(-11,11),v=y+n(-6,6);
    P([u-s,v,u-s*.6,v-1,u+1,v-2,u+s,v-.7,u+s*.5,v+.7,u-2,v+.8],pick(['#0a08192e','#0d132c45',c[4]+'14']));
    L([u-s,v,u+1,v-1.8,u+s,v-.7],c[4]+'21',.72)
   }
  }
 }
 function crack(k,x,y,angle,l,col,edge){
  const {n,line:L}=k;
  let a=[x,y];
  for(let j=0;j<l;j++){
   const t=angle+n(-1.3,1.3),s=n(4,13);
   x+=cos(t)*s;y+=sin(t)*s;a.push(x,y);
   if(j===3)L([x,y,x-7,y+4,x-17,y+3,x-20,y+9],col,.75)
  }
  L(a.map((d,i)=>d+i%2),edge,1.1);L(a,col,1.3)
 }
 function road(k,w,h,boss){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,pick}=k;
  const hard=run.hard;
  R(0,0,w,h,grad(0,h,...(hard?['#623443','#382837','#342437']:['#76463f','#51363a','#3c2b34'])));
  // Faded double carriageway with uneven edges, expansion joints and tire marks.
  for(let i=0;i<5;i++){
   let y=i*h/5;
   for(let j=0;j<6;j++){
    const x=w*j/5-i%2*w/10;
    R(x+1,y+1,w/5-2,h/5-2,pick(['#ffad6107','#130f1f0e','#190d1a09']));
    L([x,y+h/5,x+w/5,y+h/5,x+w/5,y],'#160f1d47',1.3);
    L([x+1,y+h/5+1,x+w/5+1,y+h/5+1,x+w/5+1,y+2],'#ffb97a17',.9)
   }
  }
  for(const m of [0,1]){
   g.save();if(m){g.translate(w,h);g.scale(-1,-1)}
   R(6,26,w-12,2,'#ffbf736e');R(6,30,w-12,1,'#ffba5b57');
   for(let x=17;x<w-51;x+=88){
    R(x,62,42,3,'#f6c68966');
    for(let i=0;i<11;i++)R(x+n(0,40),n(61,65),n(1,4),1,'#4b3034bd')
   }
   for(let j=0;j<2;j++)for(let i=0;i<96;i++){
    let t=i/110,x=-22+w*1.3*t,y=115+sin(t*6)*26+j*39;
    L([x,y,x+11,y+cos(t*6)*1.5],'#100b191e',5)
   }
   for(let x=104;x<w-88;x+=158)for(let i=0;i<4;i++){
    L([x+i*11,15,x+9+i*11,23],'#ffd89055',5)
   }
   for(let j=0;j<25;j++){
    let x=n(-30,w+30),y=n(5,60),s=n(20,133);
    P([x-s,y+7,x-s*.4,y-8,x,y-12,x+s*.6,y,x+s,y+1,x-s*.2,y+4],pick(['#f8944521','#fdc27713','#562b3124']))
   }
   g.restore()
  }
  G(w*.73,0,443,299,'#ff963132');G(w*.15,h,368,268,'#20173077');
  // Embossed road authority wings, worn through to the stone in places.
  g.save();g.translate(w/2,h/2);g.scale(boss?1.36:1,boss?1.08:.83);
  const ink='#f5bd7741';
  for(const m of [1,-1]){
   g.save();g.scale(m,1);
   for(let j=0;j<3;j++)P([58-j*6,-22+j*16,138-j*19,-22+j*16,121-j*19,-11+j*16,55-j*6,-11+j*16],ink);
   g.restore()
  }
  E(0,0,48,48,null,ink,3);
  for(let j=0;j<8;j++){g.rotate(PI/4);P([-4,54,0,64,4,54],ink)}
  L([-36,0,0,-19,36,0,0,19,-36,0],ink,5);E(0,0,7,12,ink);
  for(let i=0;i<139;i++)R(n(-121,121),n(-44,42),n(1,12),n(1,4),'#432e38a5');
  g.restore();
  for(let j=0;j<41;j++)crack(k,n(0,w),n(0,h),n(0,tau),floor(n(3,10)),'#1e12235e','#ffc59126');
  rubble(k,w,h,1)
 }
 function machine(k,w,h,boss){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,cog,pick}=k;
  R(0,0,w,h,grad(0,h,'#34496d','#213150','#19233e'));
  for(let j=0;j<8;j++)for(let i=-1;i<10;i++){
   let x=i*w/9-(j%2?w/18:0),y=j*h/8,b=w/9,d=h/8;
   plate(x+.6,y+.6,b-1.2,d-1.2,5,pick(['#19203c3f','#9daeee0c','#0c1a3444']),'#0a143098',1.3);
   L([x+1,y+8,x+7,y+2,x+b-8,y+2,x+b-2,y+8],'#a7d4ff40',1);
   L([x+6,y+d-5,x+b-9,y+d-5,x+b-5,y+d-9],'#08122649',1.5);
   for(let a of [x+7,x+b-9])for(let v of [y+7,y+d-10]){R(a,v,2,2,'#0d1529ae');R(a,v,2,.7,'#b6eeff55')}
   if(n(0,1)<.39){
    for(let r=0;r<6;r++)L([x+16+r*5,y+d-16,x+13+r*5,y+d-11],'#0a132c95',2);
    R(x+b-34,y+8,14,1.5,'#71dfff60');R(x+b-17,y+8,4,1.5,'#7bfaff88')
   }
  }
  g.save();g.translate(w/2,h/2);g.scale(1,.72);
  for(let j of [-1,1]){
   g.save();g.scale(j,1);
   for(let d of [-1,1]){
    g.save();g.scale(1,d);
    for(let i=0;i<3;i++){
     const v=9*i;
     L([111,27+v,181-v,27+v,226-v,72+v,w/2-57,72+v],'#08132c80',4);
     L([111,27+v,181-v,27+v,226-v,72+v,w/2-57,72+v],'#60f7ff3b',1);
     E(226-v,72+v,3,3,'#69faff65')
    }
    g.restore()
   }
   g.restore()
  }
  E(0,0,123,123,'#1a2644d9','#0b1831',4);E(0,0,120,120,null,'#86c4e370',2);
  for(let j=0;j<48;j++){
   g.rotate(tau/48);R(-1,-115,2,j%3===0?10:4,j%3===0?'#8decff70':'#92a8d65e')
  }
  cog(0,0,90,14,'#638fc248',56);E(0,0,67,67,null,'#142445ac',4);
  for(let d of [46,32])L([-d,0,0,-d,d,0,0,d,-d,0],'#79b5df78',3);
  P([0,-18,15,0,0,18,-15,0],'#74d6e47e');
  g.restore();
  G(w*.22,0,365,h*.74,'#75bcff32');G(w*.8,0,315,192,'#ba9af825');
  for(let m of [0,1]){
   g.save();if(m){g.translate(w,h);g.scale(-1,-1)}
   R(0,22,w,8,'#080e20bf');R(0,24,w,1.5,'#52688d');
   for(let x=45;x<w-45;x+=114){
    plate(x,19,66,14,5,'#233555','#0e1831',2);
    R(x+11,24,44,3,run.hard?'#ffa89f9e':'#75faff99');G(x+33,25,40,13,'#4decff42')
   }
   g.restore()
  }
  if(boss)R(0,0,w,h,grad(0,h,'#fa73532e','#43395005','#16193244'))
 }
 function shallows(k,w,h,boss){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,pick}=k;
  R(0,0,w,h,grad(0,h,'#205268','#143950','#102744'));
  // Refracted ribbons on ridged sand. A few lines bifurcate and meet again.
  for(let j=0;j<40;j++){
   const y=14*j,start=n(-150,150),phase=n(0,7),pieces=[];
   for(let i=-180;i<w+280;i+=6){
    const x=i+start,v=y+7*sin(x*.022+phase)+2*sin(x*.067+phase);
    pieces.push(x,v)
   }
   L(pieces,'#05132c36',3.3);
   L(pieces.map((p,i)=>p+(i%2)*2.6),'#82e9ec20',1.2)
  }
  G(w*.62,0,399,256,'#32fcee44');
  for(let i=0;i<170;i++){
   let x=n(0,w),y=n(0,h),a=n(13,78);
   g.beginPath();g.moveTo(x-a,y+6);
   g.bezierCurveTo(x-a*.48,y+2,x-a*.18,y+n(-10,8),x,y);
   g.quadraticCurveTo(x+a*.4,y+8,x+a,y+2);g.quadraticCurveTo(x+a*.39,y+12,x,y+1);
   g.fillStyle=pick(['#71ffff0c','#4fd7e615','#99f6e413']);g.fill()
  }
  for(let j=0;j<32;j++){
   let x=n(0,w),y=n(0,h),s=n(.42,1.44);
   if(j%2===0)y=j%4===0?n(0,70):n(h-60,h);
   for(let i=0;i<5;i++){
    let a=x+n(-26,26)*s,b=y+n(-9,9)*s,d=n(3,15)*s;
    E(a,b,d,d*.4,'#05152b70');E(a,b-d*.19,d*.84,d*.43,pick(['#224661','#29536a','#1c3b56']));E(a-d*.16,b-d*.39,d*.55,d*.15,'#559ba55c')
   }
  }
  // Spiral nautilus fossil in the bedrock.
  g.save();g.translate(w*.52,h*.49);g.scale(1,.75);g.rotate(-.46);
  const fossil=[];
  for(let j=0;j<=162;j++){
   const r=8*Math.exp(j*.016),a=j*.089;
   fossil.push(cos(a)*r,sin(a)*r);
   if(j>80&&j%3===0)L([cos(a)*r,sin(a)*r,cos(a+.18)*r*.73,sin(a+.18)*r*.73,cos(a)*r*.33,sin(a)*r*.33],'#93ffec35',2)
  }
  L(fossil,'#081e34a9',7);L(fossil,'#68dfd748',4);
  g.restore();rubble(k,w,h,3);
  for(let i=0;i<7;i++){
   let x=i*w/6+23;
   P([x,0,x+n(21,91),0,x-100,h,x-253,h],grad(0,h,'#9fffff16','#59ffe400'))
  }
 }
 function circuit(k,w,h,boss){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,pick}=k;
  R(0,0,w,h,grad(0,h,'#22214a','#15162f','#231638'));
  for(let j=-2;j<h/29+2;j++)for(let i=-2;i<w/98+2;i++){
   let x=i*98+(j%2)*49,y=j*29;
   P([x-48,y,x,y-28,x+48,y,x,y+28],pick(['#855bed0d','#090f29aa','#313e762a']),'#896dff40',1);
   if(n(0,1)<.26)L([x-29,y+9,x-18,y+16,x+13,y-1,x+20,y+3],'#8487eb53',1.3);
   if(n(0,1)<.18)R(x-2,y-1,5,3,'#fa58ce6e')
  }
  for(let j=0;j<4;j++){
   g.save();g.translate(j%2?w:0,j>1?h:0);g.scale(j%2?-1:1,j>1?-1:1);
   let ink=j%3?'#5bafff':'#ff4ccc';
   const small=h<220||w<320;
   for(let i=0;i<(small?2:6);i++){
    let a=i*8,u=min(w*.37,208)+n(-51,3),v=min(150,h*.36)+n(-16,25);
    let t=[0,20+a,44+a,20+a,75+a,51+a,u,51+a,u+38,v];
    L(t,'#0a0a1da1',4);L(t,ink+'69',1);
    E(u+38,v,3,3,'#120d30',ink+'99',1)
   }
   for(let i=0;i<79;i++){
    let x=n(-18,290),y=n(0,122);
    R(x,y,n(6,45),n(1,4),pick(['#09041d65','#0b0e2575',ink+'32']))
   }
   g.restore()
  }
  if(w>430&&h>260){
   g.save();g.translate(w/2,h/2);g.scale(1,.74);
   E(0,0,115,115,'#11152fba','#6359a880',2);
   for(let j=0;j<40;j++){
    g.rotate(tau/40);
    R(-1,-111,3,8,'#7b86eb82');if(j%5===0)R(-4,-104,9,10,'#fd77dc66')
   }
   for(let a of [87,55,26])L([-a,0,0,-a*.83,a,0,0,a*.83,-a,0],a===55?'#6b7afa87':'#b263df8a',3);
   P([0,-25,7,0,0,25,-7,0],'#f658ad81');
   for(let i=0;i<27;i++)R(n(-110,86),n(-74,74),n(5,66),n(1,4),pick(['#141532df','#ea5a991f','#75ecf43d']));
   g.restore()
  }
  G(w*.75,0,420,h*.77,'#9638f631');G(w*.07,h,309,h*.86,'#2953fe27');
  if(boss)G(w*.6,0,293,327,'#f9397635')
 }
 function basalt(k,w,h,boss){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,pick}=k;
  R(0,0,w,h,'#140e20');
  // A continuous network of cooling, uneven polygonal lava plates.
  const points=[],cols=Math.ceil(w/54)+4,rows=Math.ceil(h/36)+4;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
   points.push([(i-1.5+j%2*.48)*54+n(-13,13),(j-1)*36+n(-8,8)]);
  for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
   const idx=i+j*cols,a=points[idx],b=points[idx+1],c=points[idx+cols+1],d=points[idx+cols];
   const f=pick(['#342532','#352632','#382631','#402b35','#302331','#2e222f']);
   P([...a,...b,...c,...d],f,'#1d1322',1.6);
   L([a[0]+2,a[1]+1.7,b[0]-1,b[1]+1.7],'#a9736b4f',1.1);
   if(n(0,1)<.44)P([a[0]+1,a[1]+2,b[0]-1,b[1]+2,d[0]+7,d[1]-3],'#d5866509');
   if(n(0,1)<.17)crack(k,a[0],a[1],.8,3,'#120c1d8c','#d565461f')
  }
  for(let i=0;i<19;i++){
   g.save();g.translate(n(10,w-10),i%2?h:0);g.scale(1,i%2?-1:1);
   let x=0,y=0,p=[0,0];
   for(let a=0;a<8;a++){x+=n(-17,16);y+=n(3,17);p.push(x,y)}
   L(p,'#160d1cb3',5);L(p,'#cf3916ad',2.6);L(p.slice(0,10),'#ffae3fd6',1.2);
   G(0,6,67,99,'#fa461644');g.restore()
  }
  R(0,0,w,h,grad(0,h,'#ff5c1f23','#4114260c','#100b1e45','#ff581b18'));
  g.save();g.translate(w/2,h/2);g.scale(boss?1.43:1,boss?.96:.74);
  for(let j=0;j<12;j++){
   g.rotate(tau/12);
   L([-18,-104,0,-126,18,-104,0,-69,-18,-104],'#e684474a',2);
   P([-4,-103,0,-117,4,-103,0,-86],'#ec7c3844')
  }
  for(let d of [64,71,132,137])E(0,0,d,d,null,'#cf764c4f',d===71?3:1.4);
  g.fillStyle='#e6764052';g.fill(new Path2D('M-42 30L-57 -34L-25 -5L0 -55L25 -5L57 -34L42 30H16L0 52L-16 30ZM0 -30L-15 4L0 23L15 4Z'),'evenodd');
  g.restore();rubble(k,w,h,5)
 }
 const surfaces=[null,road,machine,shallows,circuit,basalt];
 function rim(k,w,h,z){
  const {g,n,rect:R,grad,oval:E,glow:G,path:P,line:L,plate,pick}=k;
  const [ink,base,mid,hi,pale,lit]=shades[z],gem=run.hard&&z===2?'#ff9583':lit;
  R(-7,h+4,w+14,15,grad(h+4,15,'#030415ce','#04061600'));
  for(let s=0;s<4;s++){
   g.save();g.translate(s===0||s===3?0:w,s>=2?h:0);g.rotate(s*PI/2);
   const d=s%2?h:w;
   R(-6,-7,d+12,12,ink);
   R(0,4,d,12,grad(4,12,ink+'74',ink+'00'));
   const count=Math.max(2,Math.round(d/(z===3?38:86))),len=d/count;
   for(let i=0;i<count;i++){
    let x=i*len;
    if(z===3){
     P([x,-1,x+6,n(-9,-5),x+len*.6,-8,x+len,-2,x+len-3,4,x+6,5],pick([mid,base,'#19384c']),ink,1.25);
     L([x+1,-1,x+7,-5,x+len*.6,-6],hi,1.7);
     if(i%3===0){E(x+len*.45,0,4,1.5,gem);G(x+len*.45,0,17,10,gem+'5a')}
    }else{
     plate(x+1,-6,len-2,10,2,grad(-6,11,hi,mid,base),ink,1);
     R(x+5,-5,len-11,1,pale+'9e');R(x+3,2,len-6,1,ink);
     for(const a of [x+6,x+len-7]){E(a,-.8,1.6,1.6,ink);R(a-.5,-2,1.4,.8,pale+'bb')}
     if((i+s)%2===0||z===5){
      const color=z===4&&i%3===1?'#43cdff':gem;
      plate(x+len*.5-16,-4,32,6,2,ink);
      R(x+len*.5-12,-2,24,2,color);G(x+len*.5,-1,29,9,color+'59')
     }else for(let j=-2;j<=2;j++)L([x+len*.5+j*6-1,1,x+len*.5+j*6+2,-3],ink,2)
    }
    if(s===2){R(x+2,-13,len-4,6,ink);R(x+4,-12,len-8,3,base);R(x+6,-12,len-14,1,mid)}
   }
   g.restore()
  }
  for(let v=0;v<4;v++){
   g.save();g.translate(v%2?w:0,v>=2?h:0);g.scale(v%2?-1:1,v>=2?-1:1);
   P([-9,-8,39,-8,27,4,15,4,4,15,4,28,-9,39],mid,ink,2);
   L([-6,28,-6,-5,28,-5],hi,2);
   P([-4,-3,16,-3,-4,17],ink);P([-1,0,9,0,-1,10],gem);
   G(1,3,22,22,gem+'55');g.restore()
  }
 }
 function deck(g,x,y,w,h,z,boss,seed){
  g.save();g.translate(x,y);g.lineJoin='round';
  const k=kit(g,seed);k.clip(0,0,w,h);
  surfaces[z](k,w,h,boss);
  if(z!==3)for(let i=0;i<2600;i++){
   k.rect(k.n(0,w),k.n(0,h),k.n(.45,1.9),.7,i%2?'#07031520':'#ffffff0d')
  }
  g.restore();rim(k,w,h,z);g.restore()
 }
 function ground(g,r,z){
  const boss=r.kind==='boss',y=z===2&&boss?TITAN_ROOF_Y:A.y;
  sky(g,0,0,W,H,z,r.kind);
  deck(g,A.x,y,A.w,A.y+A.h-y,z,boss,seedFor(z)*3+1);
  if(r.rocks.length&&!(boss&&z===5))props86.rocks(g,r,z)
 }
 function doors(g,z){
  const [ink,base,mid,hi,pale,lit]=shades[z];
  const k=kit(g,0),{rect:R,grad,path:P,line:L,plate,glow:G}=k;
  for(let d of [-1,1]){
   const open=room.exitOpen&&d>0,last=run.roomIdx===roomsIn(run.level)-1;
   const col=open?(last?'#ffac39':'#adff55'):lit;
   g.save();g.translate(d<0?A.x:A.x+A.w,MIDY);g.scale(d*min(1,(A.x-.6)/32),1);g.lineJoin='round';
   plate(-7,-49,38,98,9,ink,ink,2);plate(-5,-47,34,94,8,mid,hi,1);
   plate(-4,-40,30,80,6,ink);
   for(let s of [-1,1]){
    g.save();g.scale(1,s);
    P([-9,34,15,34,25,39,21,46,3,46,-9,42],mid,ink,2);
    R(-5,37,17,2,hi);R(14,38,5,2,col);g.restore()
   }
   if(open){
    const a=.5+.5*sin(time*4.8);
    G(1,0,52,65,col+'73');
    for(let j=0;j<3;j++){
     const x=16-j*14;
     g.globalAlpha=j===0?1:.23+a*(.64-j*.12);
     L([x-7,-12,x+2,0,x-7,12],ink,8);L([x-7,-12,x+2,0,x-7,12],col,4)
    }
    g.globalAlpha=1;R(23,-31,2,62,col);R(-4,-31,1.5,62,col)
   }else{
    for(let j=0;j<5;j++){let y=-30+j*12;plate(0,y,21,10,2,base);R(1,y+1,19,1.5,mid)}
    R(22,-28,1,56,hi);plate(1,-10,17,20,4,mid,ink,1.6);
    L([5,0,16,0],ink,4);L([5,0,16,0],pale,1.5)
   }
   g.restore()
  }
 }
 function air(g,z){
  if(!shades[z]||room.mech||room.cel||room.cam||room.lavaScene||!['combat','boss'].includes(room.kind))return;
  const {rect:R,line:L,oval:E,glow:G}=kit(g,0),h=z===2&&room.kind==='boss'?TITAN_ROOF_Y:A.y;
  const t=time%1800,col=shades[z][4];
  g.save();
  for(let j=1;j<=43;j++){
   const a=sin(j*343)*4156.21,b=a-floor(a),x0=sin(j*5.58)*442+480;
   let x=x0+sin(t*.46+j)*17,y=((b*550-t*(7+j%6)+55000)%550);
   if(y>h+42&&x>A.x+29&&x<A.x+A.w-29)continue;
   g.globalAlpha=.35+.21*sin(j+t*1.1);
   if(z===3){E(x,y,1+j%4,1+j%4,null,col,.8);R(x-1,y-1,1,1,'#e3ffff')}
   else if(z===4)R(x,y,1+(j%6)*2,1.5,j%2?'#f15eff':'#45deff');
   else if(z===1){x=((x+t*23+1000)%1000);R(x,y,2+j%4,.94,col)}
   else if(z===5){R(x,y,1.7,3,col);G(x,y,6,7,'#ff6400ae')}
   else R(x,y,1.6,1.6,col)
  }
  if(z===2||z===4){
   const w=A.w,u=(t*36)%w;g.globalAlpha=.73;
   for(let y of [h+3,A.y+A.h-4])G(A.x+(y===h+3?u:w-u),y,34,4,z===4?'#ff59bd':'#6cdcff')
  }
  g.restore()
 }
 // The office spans three camera stops in one canvas. Keep the old path extents.
 function office(g,w,h){
  const k=kit(g,291),{rect:R,glow:G,line:L}=k;
  const horizon=document.createElement('canvas');
  horizon.width=W*DPR;horizon.height=H*DPR;
  const pen=horizon.getContext('2d');pen.scale(DPR,DPR);
  sky(pen,0,0,W,H,4,'officeApproach');g.canvas.horizon=horizon;
  for(let j=0;j<3;j++){
   const rc=EB_PATH[j];deck(g,rc.x,rc.y,rc.w,rc.h,4,j===0,2315+j*31)
  }
  for(let x=140;x<1870;x+=185){
   for(let i=0;i<3;i++){let a=x+i*14;L([a-9,1766,a+2,1780,a-9,1794],i===1?'#9352b2a8':'#88afff58',3)}
  }
  for(let y=1010;y<1660;y+=155){
   for(let i=0;i<3;i++){let a=y+i*14;L([1986,a+7,2000,a-3,2014,a+7],i===1?'#9352b2a8':'#88afff58',3)}
  }
  for(let y of [900,1700]){
   R(1904,y-14,192,32,'#282349');
   for(let i=0;i<18;i++)R(1913+i*10,y-9,5,18,'#14132f');
   L([1992,y+5,2000,y-3,2008,y+5],'#7de1f7',2)
  }
  G(2000,378,197,88,'#e955c566')
 }
 // Ornament on the carpet follows the perspective of the throne room.
 function runner(g,hall){
  const {glow:G,line:L,path:P,oval:E}=kit(g,0);
  for(let j=0;j<8;j++){
   const y=hall?168+28*j+j*j*4:270+20*j+j*j*3.5;
   const w=hall?45+(y-148)*.04:42+(y-230)*.086;
   for(let s of [-1,1]){
    let x=480+s*w;
    L([x,y-9,x-7*s,y,x+s,y+9],'#f1a55f88',1.6);
    P([x-2,y,x,y-4,x+2,y,x,y+4],'#f8b36f')
   }
   if(j%2===0)L([466,y,480,y-9,494,y,480,y+9,466,y],'#db764d65',2)
  }
  for(let m of [-1,1]){
   const x=480+m*308;
   P([x-29,72,x+29,72,x+28,166,x,193,x-28,166],'#682335','#1a1021',3);
   L([x-25,77,x-24,164,x,186,x+24,164,x+25,77],'#c78048',2);
   P([x-17,118,x-8,125,x,105,x+8,125,x+17,118,x+10,143,x,152,x-10,143],'#ffc07a');
   P([x,124,x-4,135,x,142,x+4,135],'#91303a');G(x,132,33,43,'#ff782047')
  }
 }
 return {ground,sky,doors,air,office,runner}
})();
