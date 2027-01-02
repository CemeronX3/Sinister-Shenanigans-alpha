// The scrap frontier. All coordinates are in the
// existing units' local spaces. Art follows the AI's timers and joints.
const frontier86=(()=>{
 const paths=new Map(),{PI,sin,cos,atan2,abs,min,max,hypot}=Math;
 const tau=PI*2,cap=x=>max(0,min(1,x)),ink='#100e21',steel='#495176',mid='#7786ac',ice='#bdeaff',silver='#e3f6ff',night='#22233f',
       rust='#a94e3a',ore='#713946',bone='#ffe2b4',copper='#e98643',gold='#ffbf61',red='#ff4c59',acid='#a5f54e',blue='#58edff',ivory='#fff9de';
 const desert=new Set(['skeleton','eye','sprayer','orbEye','eyeBot','eyeTop','worm','mimic']);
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
  const id=e.type;
  if(!desert.has(id))return false;
  const w=e.wrath,phase=w?.phase??e.state,t=e.t||0,hpFlash=e.flash>0;
  const mimic=id==='mimic';
  if(mimic&&phase==='dormant'){
   props86.prop(g,{...e,k:'tv'});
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
   disk(0,r+1,r*1.07,'#09081e88',null,0,r*.29)
  }
  if(mimic){
   const lift=w?(phase==='mimicLeap'?15*sin(cap(w.age/.36)*PI):0):phase==='leap'?9*sin(cap(e.st/.36)*PI):0;
   const open=w?(phase==='wake'?cap(w.age/.43):phase==='mimicRest'?.5:phase==='mimicShotWarn'?.75:1):e.open??.9;
   const c=w?'#fe576d':gold,plate=rust;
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
     pair(()=>{l('M5 -17L9 -26',ink,2.4);disk(9,-26,2,c,ink)});
     p('M-17 -16L-13 -20H12L18 -16V-3L14 0H-14L-17 -4Z',w?'#25876c':ore);
     l('M-16 -11V-15L-12 -18H11',bone,1.5);
     p('M-13 -14L-10 -16H8L11 -13V-5L9 -3H-11L-13 -6Z',ink,1,silver);
     l('M14 -13V-10M14 -7V-6',c,1.7)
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
  }
  g.restore();
  return true
 }
 return draw
})();
