// The scrap frontier and the sky foundries. All coordinates are in the
// existing units' local spaces. Art follows the AI's timers and joints.
const frontier86=(()=>{
 const paths=new Map(),{PI,sin,cos,atan2,abs,min,max,hypot}=Math;
 const tau=PI*2,cap=x=>max(0,min(1,x)),ink='#100e21',steel='#495176',mid='#7786ac',ice='#bdeaff',silver='#e3f6ff',night='#22233f',
       rust='#a94e3a',ore='#713946',bone='#ffe2b4',copper='#e98643',gold='#ffbf61',red='#ff4c59',acid='#a5f54e',blue='#58edff',ivory='#fff9de';
 const desert=new Set(['skeleton','eye','sprayer','orbEye','eyeBot','eyeTop','worm','mimic']);
 const foundry=new Set(['gunner','giant','turret','saw','drillworm','archmini','archMimic']);
 function kit(g,flash){
  g.lineJoin='round';g.lineCap='round';
  const shade=c=>flash&&c!==ink&&c!==night&&c.length===7?'#fff8f1':c;
  function path(d){
   let q=paths.get(d);
   if(!q){q=new Path2D(d);paths.set(d,q)}
   return q
  }
  function p(d,c,w=1.6,b=ink){
   const q=path(d);
   if(c){g.fillStyle=shade(c);g.fill(q)}
   if(w){g.lineWidth=w;g.strokeStyle=b;g.stroke(q)}
  }
  function f(d,c){p(d,c,0)}
  function l(d,c,w=1){p(d,null,w,shade(c))}
  function line(x,y,X,Y,c,w){
   g.lineWidth=w;g.strokeStyle=shade(c);
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  function disk(x,y,r,c,b=null,w=1,h=r){
   g.beginPath();g.ellipse(x,y,r,h,0,0,tau);
   if(c){g.fillStyle=shade(c);g.fill()}
   if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
  }
  function glow(x,y,r,c,k=.6){
   g.save();g.globalAlpha*=k;
   const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(.44,c+'71');q.addColorStop(1,c+'00');
   g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
  }
  function at(x,y,a,s,fn){g.save();g.translate(x,y);if(a)g.rotate(a);if(s!==1)g.scale(s,s);fn();g.restore()}
  function pair(fn){for(const side of [-1,1]){g.save();g.scale(side,1);fn(side);g.restore()}}
  function rivet(x,y,r,c=mid){
   disk(x,y,r,c,ink,1.3);disk(x,y,r*.49,ink);line(x-r*.52,y-r*.51,x,y-r*.7,ivory,.75)
  }
  function node(x,y,k,c){
   at(x,y,0,k,()=>{
    p('M-5 -1L0 -6 5 -1 0 6Z',night,1.3);
    f('M-3 -1L0 -5 3 -1 0 4Z',c);f('M-2 -1L0 -4V1Z',ivory);glow(0,0,7,c,.42)
   })
  }
  function beam(x,y,X,Y,w,c){
   line(x,y,X,Y,ink,w+2.4);line(x,y,X,Y,c,w);
   line(x,y-w*.23,X,Y-w*.23,ivory,w*.21)
  }
  function eye(x,y,k,c,a,heat){
   at(x,y,0,k,()=>{
    p('M-11 0L-6 -7H5L11 0 6 7H-6Z',ink,1.3,c);
    glow(0,0,10+heat*7,c,.4+heat*.46);
    at(cos(a)*3,sin(a)*1.6,0,1+heat*.22,()=>{
     f('M-3 0L0 -5 3 0 0 5Z',c);l('M0 -3V2',ivory,1.25);
     disk(-1,-2,1,ivory)
    })
   })
  }
  return {p,f,l,line,disk,glow,at,pair,rivet,node,beam,eye}
 }

 function draw(g,e,z,worldContext){
  const id=e.type,west=desert.has(id);
  if(!west&&!foundry.has(id))return false;
  const w=e.wrath,phase=w?.phase??e.state,t=e.t||0,hpFlash=e.flash>0;
  const mimic=id==='mimic'||id==='archMimic';
  if(mimic&&phase==='dormant'){
   props86.prop(g,{...e,k:west?'tv':'hologram'});
   return true
  }
  const charge=w?cap(w.age/(w.duration||.5)):cap(1-(e.cd??1)/.4);
  const target=sentTarget(e)||P;
  const aim=w?.face??atan2(target.y-e.y-6,target.x-e.x),face=w?(cos(aim)<0?-1:1):(e.face||1);
  const bob=sin(t*4)*1.7;
  g.save();
  const {p,f,l,line,disk,glow,at,pair,rivet,node,beam,eye}=kit(g,hpFlash);
  g.translate(e.x,e.y);
  if(!w&&id!=='worm'&&!(id==='eyeTop'&&e.linked)){
   const r=e.r||16;
   disk(0,id==='drillworm'?6:r+1,r*1.07,'#09081e88',null,0,r*.29)
  }
  if(mimic){
   const lift=w?(phase==='mimicLeap'?15*sin(cap(w.age/.36)*PI):0):phase==='leap'?9*sin(cap(e.st/.36)*PI):0;
   const open=w?(phase==='wake'?cap(w.age/.43):phase==='mimicRest'?.5:phase==='mimicShotWarn'?.75:1):e.open??.9;
   const c=west?(w?'#fe576d':gold):blue,plate=west?rust:steel;
   g.translate(0,-lift);if(w)g.scale(1.24,1.24);
   pair(s=>{
    for(let i=0;i<2;i++){
     const kx=16+i*7+open*2,ky=-4+sin(t*10+s+i)*2+i*4;
     beam(9,1,kx,ky,3,plate);beam(kx,ky,kx+6,12+i*4,2.7,mid);rivet(kx,ky,2.4);
     line(kx+6,12+i*4,kx+4,15+i*4,ink,2)
    }
   });
   p('M-16 -9L-13 -16H13L16 -9 14 5 6 10H-6L-14 5Z',night);
   f('M-13 -10H13V4H-13Z',ink);glow(0,-4,14,c,.38);
   at(0,4*open,0,1,()=>{
    for(let i=-9;i<=9;i+=6)at(i,-4,0,1,()=>p('M-3 2L0 -5 3 2Z',bone,.8));
    p('M-16 -3L-8 -2H9L16 -3 12 5 6 8H-7L-13 4Z',plate);
    l('M-13 -1L-5 1H7L13 -1',ivory,1.1);l('M-6 4H6',c,1.6)
   });
   at(0,-4-open*9,0,1,()=>{
    for(let i=-10;i<=10;i+=5)at(i,0,0,1,()=>p('M-2 -2L0 4 2 -2Z',bone,.8));
    if(west){
     pair(()=>{l('M5 -17L9 -26',ink,2.4);disk(9,-26,2,c,ink)});
     p('M-17 -16L-13 -20H12L18 -16V-3L14 0H-14L-17 -4Z',w?'#25876c':ore);
     l('M-16 -11V-15L-12 -18H11',bone,1.5);
     p('M-13 -14L-10 -16H8L11 -13V-5L9 -3H-11L-13 -6Z',ink,1,silver);
     l('M14 -13V-10M14 -7V-6',c,1.7)
    }else{
     p('M-19 -8L-11 -17H11L19 -8 14 0H-14Z',steel);
     l('M-17 -8L-10 -15H10L15 -10',ice,1.6);
     pair(()=>p('M9 -13L19 -25 17 -11 13 -6Z',mid,1.25))
    }
    eye(-1,-9,.8,c,aim,open)
   });
  }else if(id==='skeleton'){
   const cycle=phase==='move'||phase==='idle'?sin(t*12):0,wind=w?(phase==='warn'||phase==='throwWarn'?charge:0):phase==='wind'?cap(1-e.st/.4):0;
   const attack=w?(phase==='backswing'?1-charge:0):phase==='rec'?cap((e.st-.29)/.26):0;
   g.scale(face,1);g.translate(0,-abs(cycle)*1.6);
   if(w){
    p('M-9 -25L-21 -16 -16 -14 -24 5 -17 2 -16 13 -2 4 2 -18Z','#992739');
    f('M-10 -20L-16 -14 -20 1 -12 -4 -14 7 -6 0Z','#e1433f')
   }
   pair(s=>{
    at(5+s*cycle*3,cycle*s*2,0,1,()=>{
     beam(0,-5,1,12,3,bone);
     p('M-3 3H4L3 11 6 12 7 16H-3Z',ore,1.4);l('M-1 5H2M-1 12H3',gold)
    })
   });
   p('M-9 -21L-4 -25H5L10 -20 7 -4 5 -1H-6L-9 -7Z',night);
   for(let i=0;i<3;i++)at(0,-17+i*4,0,1-i*.08,()=>l('M-7 -2L-4 0 1 1 6 -1',bone,2));
   p('M-9 -5H7V0L1 2 -8 0Z',rust,1.3);node(0,-2,.62,gold);
   beam(-8,-17,-14,-8,3,bone);beam(-14,-8,-12,0,3,bone);rivet(-12,0,3,copper);
   p('M-7 -16L-16 -15 -14 -21 -9 -25 -4 -23Z',rust);l('M-14 -18L-10 -23 -7 -22',gold);
   at(1+attack*3,-29+sin(t*5)*.8,wind*-.2,1,()=>{
    if(w){
     p('M-14 9L-15 -7 -9 -13 2 -17 11 -10 14 -2 9 9Z',ore);
     f('M-14 -6L-8 -12 1 -15 7 -11 -2 -11Z',rust);
     l('M-12 -6L-7 -11 2 -14',copper,1.6);
     p('M-13 -4L-20 -12 -18 -16 -12 -10 -6 -9Z',mid,1.2);
     f('M-18 -14L-13 -9 -9 -9 -13 -7Z',bone)
    }
    p('M-10 -5L-6 -10H5L10 -6V1L7 4 6 9H-4L-6 5 -10 2Z',bone);
    f('M-9 -4L-6 0 -1 3 6 2 4 7H-3L-5 4 -9 1Z','#bd7957');
    f('M-8 -5L-5 -8H4L-3 -6 -7 -2Z',ivory);
    p('M-8 -3L-1 -1 0 2 -5 3 -8 1ZM2 -1L8 -4 8 1 4 3H2Z',ink,.7);
    if(w){
     p('M-10 -5L-5 -9 1 -11 9 -7 10 -5 1 -6 -9 -2Z',rust,1.1);
     l('M-8 -5L0 -9 6 -7',gold,1)
    }
    l('M-3 0H-2M4 0H6',w?red:copper,1.6);l('M-2 6V8M1 6V8M4 6V8',ink,.9);
    if(wind||w)glow(2,0,10,red,.28+wind*.57)
   });
   const hx=w?16:15+attack*12-wind*4,hy=w?-13:-11-wind*11;
   beam(7,-18,hx,hy,4,bone);rivet(8,-18,3.7,copper);
   at(hx,hy,w?-.6-.95*wind+attack*1.18:-wind*.44,1,()=>{
    if(w&&!w.staff){
     p('M-3 -3H4L6 -6H20L27 -2 25 5 19 8H3L1 4H-3Z',mid);
     f('M5 3H21L26 -1 24 4 18 7H4Z',wind?gold:bone);l('M8 -4H17',silver,1.4);l('M3 -6V6',rust,2)
    }else if(!w)for(let i=-1;i<=1;i++)at(0,i*3,.23*i,1,()=>p('M1 -2L8 -2 12 1 6 0 2 1Z',wind?gold:bone,1));
    rivet(0,0,4.1,rust)
   })
  }else if(id==='worm'){
   if(e.hidden){
    const warn=phase==='emerge';
    disk(0,0,17,warn?'#ff493d55':'#23162d88',null,0,7);
    for(let i=0;i<7;i++)at(13*cos(i*2.7),sin(i*2.7)*5-sin(t*13+i)*2,i,.7,()=>p('M-5 0L-1 -3 4 1 2 3Z',rust,1));
    if(warn){g.setLineDash([5,4]);disk(0,0,e.r+18,null,'#ff5842',2);g.setLineDash([]);glow(0,0,24,red,.8)}
   }else{
    const hot=phase==='wormWarn'||phase==='rush',links=w?.links||e.segs||[],c=hot?gold:w?red:copper;
    for(let i=links.length-1;i>=0;i--){
     const a=links[i],b=i?links[i-1]:e,x=a.x-e.x,y=a.y-e.y;
     if(!w)disk(x,y+5,7,'#190c1955',null,0,3);
     at(x,y-4,atan2(b.y-a.y,b.x-a.x),1-i/links.length*.35,()=>{
      if(i===links.length-1)p('M-1 -5L-23 0 -1 5Z',c);
      if(i%(w?2:3)===0)p('M-4 -5L-12 -18 5 -8V8L-12 18 -4 5Z',w?ice:bone,1.3);
      p('M-6 -6L-3 -10H4L8 -5V5L4 10H-3L-6 6Z',w?steel:ore,1.5);
      f('M-5 -5L-2 -9H3L6 -5 2 -6 -2 0Z',w?ice:bone);
      l('M-2 -4V4',ink,3);l('M-2 -3V2',c,1.5)
     })
    }
    const a=links[0],dir=a&&hypot(e.x-a.x,e.y-a.y)>.1?atan2(e.y-a.y,e.x-a.x):aim;
    at(0,-4,dir,w?1.12:1,()=>{
     p('M-12 -7L-5 -13H6L14 -6V6L6 13H-5L-12 7Z',w?steel:rust);
     l('M-10 -7L-4 -11H6L10 -7',ivory,1.6);eye(1,0,.8,c,0,hot?1:0);
     for(const s of [-1,1]){g.save();g.scale(1,s);
      at(7,7,.15*sin(t*12)+(hot?.37:0),1,()=>{
       p('M-2 -3L5 -2 11 -4 16 -9 14 2 4 6 -3 4Z',w?ice:bone);
       f('M-2 0L3 3 12 1 10 3 4 5 -2 3Z',c)
      });g.restore()}
    })
   }
  }else if(id==='eye'||id==='eyeBot'){
   if(w){
    const hot=phase==='warn'||phase==='crossWarn'?charge:0,kick=phase==='opticRecover'?cap(1-w.age*6):0;
    g.rotate(aim);
    for(const s of [-1,1]){
     at(-kick*4,19*s,0,1,()=>{
      p('M-18 -2L-14 -6H4L8 -4H13V4H8L4 6H-14L-18 2Z',steel);
      f('M-16 -1L-13 -5H4V-3H-10Z',ice);l('M-8 -4V3M-5 -4V3',ink,1.4);
      p('M6 -6H12L15 -3V3L12 6H6Z',ore);l('M13 -3V3',hot>.4?ivory:red,2.1);
      glow(13,0,7+hot*10,red,.44+hot*.43);
      if(kick>.4)f('M14 -3L29 0 14 3Z',ivory)
     })
    }
    p('M-24 -7L-16 -16H9L19 -8V8L9 16H-16L-24 7Z',ore);
    f('M-23 -6L-15 -15H8L14 -10H-12L-17 0Z',copper);
    l('M-20 -7L-14 -13H4',bone,1.3);
    for(let i=-1;i<=1;i++)line(-19,-i*4,-13,-i*4,ink,2.4);
    disk(3,0,13,steel,ink,2);
    for(let i=0;i<6;i++)at(3,0,i*PI/3-t*.53,1,()=>f('M-4 -11L5 -11 2 -9 -4 -8Z',i%2?ice:copper));
    disk(3,0,8,ink,red,1.4);glow(3,0,12+hot*10,red,.74);node(4,0,1.16+hot*.23,red)
   }else{
    g.translate(0,bob-4);
    pair(s=>{
     at(11,-4,sin(t*4)*.06,1,()=>{
      p('M0 -5L9 -12 7 -3 11 1 6 10 2 8Z',ore);
      f('M2 -5L8 -10 5 -3 8 0 5 4Z',copper);
      l('M7 4L5 7',gold,1.3)
     })
    });
    p('M-16 -6L-8 -15H7L16 -6 14 7 7 14H-7L-15 7Z',night);
    f('M-15 -5L-7 -14H6L14 -6 10 -4 4 -9H-6L-13 1Z',rust);
    l('M-13 -7L-7 -13H5L11 -8',bone,1.4);
    pair(()=>{l('M12 -3L13 0 11 5',mid,1.45);disk(13,0,.75,gold)});
    p('M-12 6L-5 9H5L12 6 8 12 0 16 -8 12Z',ore);
    l('M-6 11L0 13 6 11',gold,1.3);
    eye(0,-1,.98,charge>.45?red:'#ff8842',aim,charge);
    node(0,-12,.57,gold)
   }
  }else if(id==='sprayer'||id==='eyeTop'){
   if(id==='eyeTop'&&e.linked&&e.pairBot?.alive&&!e.goldAlly&&!e.pairBot.goldAlly)
    beam(0,11,e.pairBot.x-e.x,e.pairBot.y-e.y-14,4,steel);
   const casting=w?phase==='flame':phase==='spray',charging=w?phase==='warn'||phase==='furnaceWarn':phase==='wind';
   const a=w?aim:e.ang??aim,open=casting?1:charging?(w?charge:cap(1-e.st/.4)):0;
   const c=w?casting?ivory:gold:acid;
   g.translate(0,bob-4);if(w)g.scale(1.48,1.48);
   pair(s=>{
    if(w){
     const y=s===1?-24:-28;
     at(9,y,0,1,()=>{
      p('M-4 -1H3V15H-3Z',steel);l('M-1 1V13',ice,1.5);
      p('M-5 -2H5V2H-5Z',rust,1.1);l('M-3 -1H3',gold);
      for(let i=0;i<3;i++){
       const u=(t*1.1+i/3)%1;
       disk(3*sin(u*4+s),-5-u*10,1.5+u*1.5,charging?'#ff963c70':'#94778961')
      }
     })
    }
    p('M11 -8L16 -12 20 -7 19 6 15 9 10 3Z',w?rust:'#713967');
    l('M16 -8L18 -5V2',c,1.6)
   });
   p('M-16 -7L-8 -16H8L16 -7 14 8 9 15H-9L-14 8Z',w?rust:steel);
   f('M-15 -7L-8 -15H8L14 -8 8 -10H-9L-14 -3Z',w?bone:'#b399df');
   f('M-12 0H12V10H-12Z',ink);
   pair(()=>{l('M11 -8L14 -5 13 -1',w?copper:mid,1.4);disk(13,-4,.8,ivory)});
   eye(cos(a)*2,-6+sin(a)*1.3,.76,c,a,open);
   if(w){
    p('M-10 2H10L12 6 9 13H-9L-12 6Z',ink,1.3,copper);
    for(let i=-2;i<=2;i++)line(i*4,5,i*4,10,c,1.9);
    glow(0,7,13+open*10,'#ff741e',.35+open*.53)
   }else{
    const down=3+open*5+sin(t*16)*open;
    p('M-12 1H12L9 11H-9Z',ink,1);
    for(let i=-8;i<=8;i+=4)at(i,1,0,1,()=>f('M-2 0H2L0 4Z',bone));
    at(0,down,0,1,()=>{
     for(let i=-6;i<=6;i+=4)at(i,4,0,1,()=>f('M-2 0H2L0 -4Z',ivory));
     p('M-12 3L-6 5H6L12 3 9 9 5 11H-5L-9 9Z','#79468b');
     l('M-9 6L-4 8H4L9 6',acid,1.3)
    });
    if(open)glow(7*cos(a),6+sin(a)*3,11,c,open*.8)
   }
  }else if(id==='orbEye'){
   const hot=w?phase==='warn'?charge:0:e.fuse==null?0:1-cap(e.fuse/.3);
   g.translate(0,bob);
   if(w){
    const bundle=()=>{
     for(let i=-1;i<=1;i++)at(0,i*4,0,1,()=>{
      p('M-9 -2H8L10 0 8 2H-9Z',rust,1);
      l('M-7 -1H6',red);l('M7 0H9',gold)
     });
     l('M-4 -6V6M3 -6V6',ink,2);
     l('M9 -4L12 -8 15 -7',bone,1.3);
     if(hot)glow(15,-7,7,gold,.85)
    };
    pair(()=>{at(24,-12,-.43,.9,bundle);at(24,11,.45,.88,bundle)});
    p('M-27 -8L-16 -20H16L27 -8V8L16 20H-16L-27 8Z',steel);
    l('M-24 -8L-15 -17H15L22 -10',ice,2);
    pair(()=>{
     p('M14 -11L20 -13 25 -6 24 7 20 11 14 10Z',rust);
     l('M20 -7V6',gold,2.2);rivet(19,0,4,ore)
    });
    if(phase!=='bombRecover')at(0,-23,-hot*.42,1,bundle)
   }else{
    at(0,0,t*3,1,()=>{
     for(let i=0;i<6;i++)at(0,0,i*PI/3,1,()=>{
      p('M-6 -9L-4 -16 4 -16 6 -9Z',ore);
      l('M-3 -14H3',gold,2)
     })
    });
    if(e.fuse!=null){disk(0,0,18+hot*17,'#ff9a5033',gold,1.8);glow(0,0,25,red,.72)}
   }
   disk(0,0,w?16:12,ore,ink,1.8);
   eye(0,0,w?1.19:.9,hot>.45?red:gold,aim,hot)
  }else if(id==='saw'){
   g.translate(0,bob-1);g.rotate(t*7);
   disk(0,0,15,night,ink,1.7);
   for(let i=0;i<9;i++)at(0,0,i*tau/9,1,()=>{
    p('M-5 -10L-7 -15 -1 -17 6 -21 4 -14 2 -10Z',mid,1.3);
    f('M-6 -15L-1 -16 5 -20 2 -16Z',silver);
    l('M-4 -13H-1',i%3?blue:red,1)
   });
   disk(0,0,11,steel,ink,1.6);disk(0,0,8,night,ice,.8);
   for(let i=0;i<3;i++)at(0,0,i*tau/3,1,()=>l('M-3 -8L0 -10 3 -8',red,1.6));
   node(0,0,.96+charge*.14,red);if(charge)glow(0,0,14,red,charge*.6)
  }else if(id==='drillworm'){
   p('M-21 -5L-13 -11H13L21 -5V4L14 10H-14L-21 4Z',night);
   p('M-20 -5L-13 -12H13L20 -5 14 3H-14Z',steel,1.1);
   l('M-17 -6L-12 -10H12L17 -6',ice,1.2);
   l('M-9 6H9',ink,2.5);
   for(let i=-1;i<=1;i++)line(i*5,6,i*5+2,6,red,1.6);
   if(phase==='plate'){
    p('M-13 -5L-7 -9H7L13 -5 8 0H-8Z',ink,1);
    l('M-6 -4L0 -1 6 -4M0 -6V-2',red,1.4);glow(0,-3,8,red,.45+.22*sin(t*6))
   }else{
    for(let i=0;i<3;i++)at(0,-i*8,0,1-i*.16,()=>{
     p('M-20 -3L-15 -13H15L20 -3 11 1H-11Z',mid);l('M-17 -4L-8 -7H10L17 -11',ice,1.8)
    });
    pair(()=>p('M0 -19L13 -25 18 -39 8 -31 0 -29Z',steel));node(0,-25,1.5,red)
   }
  }else{
   // The architects' forked mask and three-pronged visor distinguish
   // the pilot from the two machines he operates.
   const mask=(x,y,k,light=red)=>{
    at(x,y,0,k,()=>{
     pair(()=>{
      p('M5 -5L13 -11 17 -21 20 -20 17 -9 9 -1Z',steel);
      f('M8 -6L14 -11 18 -20 15 -10Z',ice)
     });
     p('M-12 -6L-6 -12H6L12 -7 11 4 5 10H-6L-12 4Z',steel,1.75);
     f('M-11 -6L-6 -11H5L10 -7 -5 -8 -10 1Z',mid);
     l('M-10 -6L-6 -10H4',silver,1.1);
     p('M-8 -5L-4 -7H7L10 -4 7 5 2 8 -6 4Z',ink,1);
     l('M-5 -3L1 4 7 -3M1 -5V3',light,1.9);
     glow(1,0,8,light,.35);disk(-9,2,.9,ice)
    })
   };
   const shoulder=(x,y,s,c=red)=>at(x,y,0,s,()=>{
    p('M-9 2L-7 -5 1 -8 8 -4 9 2 1 6 -7 6Z',steel,1.45);
    f('M-8 1L-6 -4 1 -7 7 -4 2 -3 -6 3Z',mid);
    l('M-6 -3L0 -6 5 -4',ice,1.2);l('M-4 2L2 -1 6 0',c,1.6)
   });
   // Articulated knee and shin follow the same step so the boot stays attached.
   const boot=(hx,hy,fx,fy,s)=>{
    const kx=hx*.4+fx*.6+2*s,ky=hy*.43+fy*.57;
    beam(hx,hy,kx,ky,6*s,steel);
    beam(kx,ky,fx,fy,5*s,mid);
    at(fx,fy,0,s,()=>{
     p('M-4 -4H3L8 0 7 3H-4Z',night,1.4);l('M-2 -2H2L5 0',ice)
    });
    at(kx,ky,0,s,()=>{
     p('M-5 -3L-1 -6 5 -4 4 0 2 4 -4 3Z',steel,1.3);
     l('M-3 -3L-1 -4 3 -3',ice);l('M-2 0H2',red,1.25)
    })
   };
   if(id==='gunner'){
    g.scale(face,1);
    const step=e.moving?sin(t*12):0,rise=-1.1*abs(step),tilt=atan2(sin(aim),abs(cos(aim)));
    for(const s of [1,-1])boot(s*4,-4+rise,s*6+s*step*3,12-max(0,step*s*4),.9);
    g.translate(0,rise);
    p('M-10 -19L-6 -24H7L11 -17 7 -4 0 -1 -7 -4Z',night);
    f('M-9 -18L-5 -22 0 -17 7 -21 10 -17 4 -11 -4 -11Z',mid);
    l('M-6 -19L0 -14 7 -19',ice,1.4);
    node(0,-15,.73,red);l('M-6 -6H6',red,1.3);
    p('M-13 -22H-10L-9 -9H-14L-16 -15Z',steel);
    mask(0,-30,.78);
    shoulder(9,-17,.75);
    const a=max(-1.04,min(tilt,1.04)),x=5,y=-10;
    const gripX=x+cos(a)*16-sin(a)*4,gripY=y+sin(a)*16+cos(a)*4;
    const elbowY=(gripY-16)*.5+5;
    beam(9,-15,12,elbowY,4,steel);beam(12,elbowY,gripX,gripY,3.8,mid);
    at(x,y,a,1,()=>{
     p('M-6 -3H3L6 -6H12L15 -4H26L30 -2V3L26 5H12L10 8H5L2 4H-6Z',night);
     f('M-5 -2H4L6 -5H11L15 -2H23L22 0H-3Z',mid);
     l('M6 -4H11M15 -3H23',ice,1.5);
     l('M10 0H18',red,1.8);l('M20 -2V3M23 -2V3',steel,1.7);
     p('M26 -4H30L32 -2V2L30 4H26Z',steel,1.25);
     l('M30 -2V2',charge>.7?ivory:red,1.5);glow(31,0,10,red,.18+charge*.76)
    });
    rivet(gripX,gripY,2.75);
    beam(-8,-17,-10,-8,5,steel);
    beam(-10,-8,x+cos(a)*3-sin(a)*4,y+sin(a)*3+cos(a)*4,4.5,mid);
    rivet(-10,-8,3.4);shoulder(-9,-17,.92);
    rivet(x+cos(a)*3-sin(a)*4,y+sin(a)*3+cos(a)*4,3.15,steel)
   }else if(id==='giant'){
    const wind=e.atk==='stomp'&&!e.hit?cap(e.at/e.warn):0;
    const impact=e.hit&&e.atk?cap(1-(e.at-e.warn)/.3):0;
    const step=e.atk?0:sin(t*7),dy=-wind*7+impact*6-abs(step);
    g.scale(face,1);
    for(const s of [1,-1])boot(s*8,-4+dy,s*10+s*step*5,20-max(0,s*step*5)-wind*(s+1)*5,1.46);
    g.translate(0,dy);
    pair(s=>{
     const arm=step*s*2-wind*15+impact*6;
     beam(17,-20,25,-6+arm,9,steel);
     at(25,-6+arm,0,1,()=>{
      p('M-7 -5L1 -9 8 -5 10 8 6 15H-6L-10 8Z',night);
      f('M-7 -4L1 -7 7 -4 8 5 4 8H-7Z',steel);
      l('M-6 -3L1 -6 5 -4M-6 8H5',ice,1.35);
      l('M-4 0L0 3 5 0',wind?gold:red,2);
      l('M-4 11V14M0 11V14M4 11V14',mid,1.7)
     })
    });
    p('M-21 -25L-14 -34H14L21 -25 15 -6 7 0H-7L-15 -6Z',night,2.1);
    pair(()=>{
     p('M0 -19L16 -29 20 -20 14 -10 8 -9 4 -4H0Z',steel,1.4);
     f('M2 -19L15 -26 17 -20 12 -18 5 -12Z',mid);
     l('M5 -19L15 -25M10 -13L14 -15',ice,1.7);
     shoulder(18,-25,1.42)
    });
    disk(0,-15,8,night,ink,1.8);node(0,-15,1.3,wind?gold:red);glow(0,-15,16,red,.25+wind*.7);
    mask(0,-37+wind*3,1.04,wind?gold:red)
   }else if(id==='turret'){
    const active=e.turretPhase==='aim',kick=e.turretPhase==='recover'?cap(e.turretTimer/.22):0;
    const a=e.ang??aim;
    p('M-23 1L-15 -8H14L23 1V12L17 16H-16L-23 11Z',night);
    for(let i=-2;i<=2;i++)rivet(i*8,9,4.2,steel);
    p('M-24 4L-19 -5 -9 -10H9L19 -5 24 4 18 8H-18Z',steel);
    l('M-21 2L-16 -4 -9 -7H9L16 -4 21 2',ice,1.4);
    pair(()=>l('M9 3H16L18 1',red,1.8));node(0,2,.92,blue);
    p('M-14 -7L-13 -19 -8 -27H8L13 -19 14 -7 6 -4H-6Z',night);
    g.save();g.scale(face,1);mask(0,-17,.63);g.restore();
    l('M-12 -10V-18L-7 -25H6',blue,1.2);
    at(0,-6,a,1,()=>{
     g.translate(-kick*4,0);
     p('M-4 -6H5L10 -9H17L21 -5H32V5H21L15 8H6L-4 4Z',steel);
     f('M3 -5L10 -8H16L19 -4H30V-2H4Z',mid);
     l('M9 -6H16L20 -4H28',ice,1.45);
     for(let i=0;i<3;i++)line(11+i*3,-2,10+i*3,3,ink,1.6);
     l('M21 1H29',active?gold:red,1.9);
     p('M28 -7H35L38 -4V5L35 7H28Z',night);
     l('M30 -5H34L36 -3M31 -2V4',mid,1.4);l('M36 -2V3',active?ivory:red,2);
     if(active||kick)glow(37,0,11,red,active?.7:kick);
     if(kick>.35)f('M37 -3L44 -4 54 0 44 4 37 3Z',bone)
    });
    rivet(0,-7,6.2,mid)
   }else if(id==='archmini'){
    // Work from the exact pivots and muzzle endpoints used by both attacks.
    const oy=architectMiniY(e)-e.y;
    for(const flame of [true,false]){
     const active=flame?e.flameOn>0:t-(e.miniShotAt??-10)<.14;
     const m=architectMiniAim(e,flame,active);
     const x=m.px*ARCH_MINI_SCALE*face,y=oy+m.py*ARCH_MINI_SCALE;
     const dx=m.x-e.x-x,dy=m.y-e.y-y,r=hypot(dx,dy),c=flame?gold:red;
     at(x,y,atan2(dy,dx),1,()=>{
      const k=r*.48;
      beam(0,0,k,3,7,steel);
      p('M5 -5L11 -6 18 -3 18 7 10 8 5 3Z',mid);
      l('M6 -3L11 -4 16 -1',ice,1.4);rivet(k,3,5.3);
      g.translate(r,0);
      p('M-26 -3L-21 -8H-11L-6 -5H-1V6H-7L-12 9H-20L-25 5Z',night);
      f('M-23 -3L-20 -7H-12L-7 -4H-4V0H-22Z',steel);
      l('M-21 -4L-18 -6H-13L-7 -3',ice,1.45);
      l('M-17 0H-10',c,1.75);l('M-21 3L-18 6H-12',mid,1.1);
      if(flame){l('M-8 -5V6M-5 -5V6',c,1.4)}
      else{p('M-7 -6H-2L0 -4V5L-2 7H-7Z',steel);l('M-2 -4V4',red,2)}
      if(active)glow(0,0,11,c,.9)
     });
     if(active)at(m.x-e.x,m.y-e.y,m.angle,1,()=>{
      if(flame){g.rotate(PI);architectFlame(g,0,0,25,5,t*47)}
      else if(t-e.miniShotAt<.065)f('M-2 -3L6 -4 14 0 6 4 -2 3Z',ivory)
     })
    }
    g.translate(0,oy-24);g.scale(face,1);
    pair(()=>{
     at(9,20,0,1,()=>{
      p('M-4 -4H4L6 3H-6Z',steel);l('M-4 1H4',blue,1.65);
      g.scale(1,.86+.2*sin(t*28));
      f('M-3 4H3L0 15Z',blue);f('M-2 4H2L0 10Z',ivory);glow(0,6,7,blue,.52)
     })
    });
    p('M-18 -8L-10 -20H10L18 -8 16 12 10 20H-10L-16 12Z',steel,1.9);
    p('M-14 -7L-9 -16H9L14 -7 13 5H-13Z',night);
    mask(0,-6,.73);
    l('M-16 -7L-9 -18H8L14 -10',ice,1.4);
    pair(()=>{p('M2 9L17 2 15 13 9 18H1Z',mid);l('M6 12L14 8',blue,1.8)});
    node(0,12,1,red);
    pair(()=>{
     p('M13 -9L18 -10 22 -4 21 2 15 5 13 2Z',steel,1.3);
     l('M15 -7L18 -7 20 -3',ice,1.1);
     rivet(17,0,2.8,mid)
    })
   }
  }
  g.restore();
  return true
 }
 // The eight hard-mode machines have individual articulated rigs. Attach
 // their new armour to the local bone, before the next limb is painted.
 draw.forge=(g,i,t,phase,rig)=>{
  g.save();
  const {p,f,l,line,disk,glow,at,pair,rivet,node,beam,eye}=kit(g,rig?.source?.flash>0);
  const hot=phase==='charge'||phase==='strike'||phase==='throwWind',lamp=hot?gold:red;
  if(i===0){
   pair(()=>{
    p('M13 -104L22 -118 34 -121 27 -104 19 -97Z',steel,2.7);
    f('M16 -104L24 -117 31 -119 24 -109Z',mid);
    l('M23 -115L31 -119 37 -136',ice,2);l('M19 -101L27 -113',lamp,2.7);
    p('M12 -81L23 -94 35 -94 42 -82 26 -74Z',steel,2.6);
    f('M15 -82L24 -92H34L26 -87Z',mid);
    l('M22 -89L27 -92H33',ice,2.5);l('M26 -80L36 -84',red,3)
   });
   p('M-17 -127L-11 -132H14L19 -126 8 -121 -8 -122Z',steel,2.6);
   l('M-12 -127H12',silver,2.1);
   l('M-15 -110L-12 -95 -3 -91 9 -91 16 -97',mid,2.4);
   node(0,-66,1.9,lamp);glow(5,-109,22,lamp,.38)
  }else if(i===1){
   pair(()=>{
    p('M9 -130L29 -139 54 -143 38 -128 31 -114 24 -124Z',steel,3);
    f('M15 -130L31 -137 48 -141 31 -131 25 -127Z',ice);
    l('M38 -126L49 -110 45 -87',mid,3.5);
    p('M23 -25L51 -34 87 -27 61 -22 41 -11Z',steel,3);
    f('M30 -24L51 -32 75 -27 49 -27Z',mid);
    l('M20 -28L52 -38 75 -32',ice,2.6);
    l('M47 -23L55 -27',lamp,3);
    rivet(91,-2,7,mid);glow(72,-9,18,red,.36)
   });
   node(0,-23,3.7,lamp);
   l('M-31 -85V-107L-20 -124H0',ice,2.1);
   glow(0,-96,17,red,.34)
  }else if(i===2){
   for(let j=0;j<9;j++)at(0,0,j*tau/9,1,()=>{
    p('M-18 -53L-14 -59 -1 -63 16 -71 11 -58 -1 -47Z',steel,2);
    f('M-16 -54L-13 -58 1 -62 15 -69 11 -63Z',ice);
    l('M-9 -53L4 -58',lamp,2.8);
    if(!(j%3)){rivet(0,-35,6,mid);l('M-11 -24L1 -29 13 -24',ice,2)}
   });
   node(0,0,3.3,lamp);glow(0,0,27,lamp,.43)
  }else if(i===3){
   pair(()=>{
    p('M9 -103L25 -114 42 -121 37 -103 33 -96 27 -101Z',steel,2.6);
    f('M12 -103L27 -113 39 -118 29 -107Z',mid);
    l('M23 -109L38 -117M33 -98L27 -103H17',ice,2.1);
    p('M8 -57L30 -66 36 -68 31 -49 25 -44 17 -45Z',steel,2.5);
    f('M13 -57L34 -65 26 -57 18 -54Z',mid);
    l('M17 -55L31 -60',lamp,3.1);
    rivet(28,-14,6,mid)
   });
   l('M-22 -77V-88L-13 -96H12',blue,2);
   glow(0,-50,20,lamp,hot?.7:.32)
  }else if(i===4){
   // One jaw. The source rig rotates and mirrors this transform.
   p('M-6 -14L4 -19 16 -17 23 -11 22 3 12 6 9 -7Z',steel,2);
   f('M-2 -14L5 -17 14 -16 19 -12 8 -13 6 -11Z',ice);
   l('M12 -12L18 -8 17 -1',lamp,2.6);
   rivet(3,1,6,mid);glow(11,-7,14,lamp,hot?.8:.36)
  }else if(i===5){
   if(phase==='hidden'||phase==='reveal'){
    at(-11,-21,.34,1,()=>{
     disk(0,0,14,steel,ink,3);
     for(let j=0;j<8;j++)at(0,0,j*PI/4,1,()=>f('M-3 -12L-4 -17H4L3 -12Z',mid));
     disk(0,0,8,ink,mid,2);l('M-10 -6L-6 -10 0 -11',ice,1.9)
    });
    l('M-43 -19L-34 -23 -30 -22M8 -39L24 -36 31 -29M29 3L34 -4 49 -12',mid,2.4);
    if(phase==='reveal')glow(1,-15,17,red,.68)
   }else{
    p('M-57 -37L-41 -58 -10 -62 2 -47 -11 -34 -32 -32Z',steel,3);
    f('M-49 -40L-39 -55 -12 -59 -17 -52Z',mid);
    l('M-43 -50L-38 -55 -13 -59',ice,2.4);
    l('M-35 -37L-19 -40 -12 -47',lamp,3);node(-8,-28,2.3,lamp);
    at(15,-25,0,1.37,()=>eye(0,0,1,red,0,hot?1:.25));
    glow(36,-21,15,lamp,.46)
   }
  }else if(i===6){
   const c=phase==='support'?'#51ffcf':phase==='idle'?red:'#d4a0ff';
   pair(()=>{
    p('M23 -81L32 -87 45 -75 47 -55 36 -58 34 -71Z',steel,3);
    f('M26 -80L32 -84 42 -74 38 -72Z',ice);
    l('M39 -69L41 -62M28 -59V-41',c,3.1);
    p('M25 -25L34 -32 46 -24 37 -11 19 -9Z',steel,2.5);
    l('M24 -18L33 -24 40 -22',ice,2.6)
   });
   l('M-11 -54H11M0 -64V-44',c,5.5);l('M-8 -54H8M0 -62V-46',ivory,1.9);
   glow(0,-54,24,c,.66+.2*sin(t*7))
  }else if(i===7){
   const rage=rig?.rage||0;
   pair(()=>{
    p('M10 -77L24 -87 46 -80 52 -68 40 -64 24 -68Z',steel,2.8);
    f('M15 -77L26 -84 42 -79 23 -78Z',gold);
    l('M23 -72L36 -74 44 -70',lamp,2.9);
    l('M15 -90L23 -103 30 -107M37 -121L42 -132',ice,2.5)
   });
   l('M-29 -137L-15 -143 9 -138 22 -130M-29 -116H28',gold,2.45);
   node(0,-133,1.68,gold);node(0,-65,2.6,lamp);
   l('M-14 -58L0 -47 14 -58',mid,2.8);
   glow(0,-96,23,red,.38+rage*.46)
  }
  g.restore()
 };
 return draw
})();
