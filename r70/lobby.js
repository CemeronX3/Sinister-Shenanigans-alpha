function lobbySeatActive(s){return s.h&&save.char==='hexogold'||s.w&&save.char==='warden'||s.v&&save.char==='void'||s.s&&save.char==='senton'||s.t&&save.char==='tenn'||s.c&&save.char==='cain';}
function drawCounterHero(s,front){
 const g=ctx,{x,y}=s;
 if(lobbySeatActive(s))return;
 if(s.w)deskWarden(g,x,y,wardenLevel(),time,front);
 else if(s.v&&save.void)deskVoid(g,x,y,save.voidLv||1,time,front);
 else if(s.s&&save.senton){
   if(front)senton.restingHand(g,x,y,save.sentonLv||1);
   else senton.desk(g,x,y,save.sentonLv||1,time);
 }
 else if(s.t&&save.tenn)deskTenn(g,x,y,tennLevel(),time,front);
 else if(s.c&&save.cain)deskCain(g,x,y,save.cainLv||1,time,front);
 else if(s.h&&save.hexogold)deskGold(g,x,y,goldLevel(),time,front);
 else if(!front)silhouette(x,y-5,1.65);
}
// The counter occludes the waist and the lower end of the weapons.
// Paint only the elbows and resting hands once the tabletop is in place.
function deskVoid(g,x,y,lv,t,front){
 const a=voidArt.desk,b=a.paint(g),{poly,line,oval}=b;
 const breath=Math.sin(t*2.16),sway=Math.sin(t*1.08+.6);
 g.save();g.translate(x,y);g.lineJoin='bevel';g.lineCap='round';
 if(!front){
   const m=voidArt.pose(lv,'front',1,0,false,0,null,null);
   m.grip=[6.97,-13.6+.12*breath];
   m.angle=.235+.034*sway;
   m.tip=[m.grip[0]+7.74*Math.sin(m.angle),m.grip[1]-7.74*Math.cos(m.angle)];
   m.free=[-4.66,-10.68];m.lift=.94;
   g.translate(-1.5,-.16+.21*breath);g.scale(2.49,2.49);
   a.collar(g,b,m);a.coat(g,b,m);
   a.sleeve(g,b,m,false,false);
   a.sleeve(g,b,m,true,false);
   a.stave(g,b,m);a.glove(g,b,...m.grip,m.angle-.18);
   a.shoulderStars(g,b,m);
   g.translate(0,-18.1);g.rotate(.054+.022*sway);g.translate(0,18.1);
   a.mask(g,b,m,false)
 }else{
   oval('#08061680',-10.9,-20.53,7.6,1.44);
   const ink='#0b091c',edge=lv>1?'#ffda77':'#c3b9ef';
   poly(ink,-17.63,-26.53,-14.7,-29.36,-8.76,-24.54,-11.36,-19.8,-16.64,-20.59,-18.35,-23.14);
   poly('#493461',-16.94,-26.1,-14.63,-28.24,-9.86,-24.29,-11.99,-20.69,-16.08,-21.51,-17.31,-23.35);
   line('#a580c4',.68,-15.38,-27.11,-16.23,-23.73,-17.15,-22.66);
   line(edge,1.05,-12.59,-26.49,-13.05,-23.73,-14.67,-21.19);
   poly(ink,-12.24,-20,-11.93,-24.93,-7.44,-25.49,-4.83,-23.68,-4.06,-20.66,-5.03,-19.55,-10.78,-19.5);
   poly('#353044',-11.16,-20.5,-11,-24.12,-7.56,-24.59,-5.59,-23.14,-5.18,-20.55);
   poly('#746982',-11.03,-24.01,-7.51,-24.64,-5.63,-23.15,-10.94,-22.99);
   for(const dx of [-9.32,-7.23])line(ink,.59,dx-.19,-22.32,dx,-20.19)
 }
 g.restore()
}
function deskWarden(g,x,y,lv,t,front){
 const {line,poly,oval}=voidArt.desk.paint(g),ink='#0c0c18';
 g.save();g.translate(x+1.5,y);g.lineJoin='bevel';g.lineCap='round';
 if(!front){
   g.translate(0,-23);g.rotate(-.047+.011*Math.sin(t*1.43));g.translate(0,23);
   wardenCombat.desk(g,0,lv===5?4:lv>2?5.8:3,lv===5?59:61.5,lv-1,t)
 }else{
   oval('#06081795',8.67,-20.47,9.11,1.53);
   poly(ink,5.64,-25.94,13.68,-27.7,16.34,-25,15.81,-20.16,6.09,-19.68);
   poly('#212331',6.53,-25.18,13.28,-26.74,15.29,-24.78,15.02,-21.07,6.83,-20.55);
   if(lv>1){
     poly(lv===4?'#db5724':'#666879',7.32,-25.24,13.84,-26.3,15.03,-24.61,14.86,-21.55,7.34,-20.89);
     for(let p of [9,12.14]){
       line(ink,1.09,p+1,-25.63,p,-23.58,p+1.34,-21.27);
       line('#c7c8d6',.73,p+.05,-25.47,p-.61,-23.7)
     }
     line('#ffdb4c',.96,7.89,-25.34,8.19,-21.02)
   }else line('#e6ebfc',1.25,8.45,-25.13,8.78,-20.83);
   poly(ink,.21,-20.73,.49,-23.52,2.53,-25.16,7.86,-25.03,8.17,-19.73,1.31,-19.53);
   poly('#babed3',1.16,-20.42,1.37,-23.12,2.8,-24.3,7.11,-24.15,7.34,-20.5);
   poly('#f6f8ff',1.31,-22.69,2.92,-24.2,7.13,-24.11,7.11,-22.72);
   for(const p of [3.18,5.34])line('#3a394d',.62,p,-22.43,p+.06,-20.31)
 }
 g.restore()
}

// Lobby only. Arms use desk coordinates, so elbows stay planted during the idle.
function middleSeat(g,x,y) {
  g.save();g.translate(x,y);g.lineJoin='round';g.lineCap='round';
  const ink='#0a0916';
  function poly(color,...a) {
    g.beginPath();g.moveTo(a[0],a[1]);
    for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
    g.closePath();g.fillStyle=color;g.fill()
  }
  function p(color,...a){poly(color,...a);g.lineWidth=.92;g.strokeStyle=ink;g.stroke()}
  function l(color,w,x,y,u,v){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=color;g.stroke()
  }
  function box(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function dot(c,x,y,r,h=r) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);g.fill()
  }
  return {ink,p,f:poly,l,box,dot}
}
function deskTenn(g,x,y,lv,t,front){
  const {ink,p,f,l,box,dot}=middleSeat(g,x,y);
  const armored=lv>=2, breath=Math.sin(t*2.1), sway=Math.sin(t*1.05+.3);
  const dark='#301755', purple='#50238b', steel='#777485', silver='#bab8cb';
  // Elbows, cuffs and gloves share fixed counter coordinates. Only the shoulders
  // follow the chest, so the grip on the counter stays put as the head turns.
  function pair(draw){
    for(const side of [-1,1]){
      g.save();g.scale(side,1);
      const red=lv>=4&&side>0;
      draw(side,red?'#a41425':purple,red?'#ff9258':'#a87cde');
      g.restore()
    }
  }
  if(front){
    for(const s of [-1,1])dot('#090c2d77',s*10.6,-20,9.8,1.32);
    pair((s,base,light)=>{
      p(base,18.8,-25,19,-22.6,17.6,-20.6,10,-20.1,8.4,-24.6,15.6,-26.7);
      f('#10082562',18.4,-23.3,17.2,-21.2,10,-20.6,10,-22);
      l(light,.65,11.3,-24.8,15.8,-25.85);
      p('#362440',8,-24.9,10.7,-25.5,11.8,-20.5,9,-20);
      l(armored?'#ffdc61':'#eeeaf9',1,9.65,-24.65,10.43,-21);
      // The white knuckles curl over the edge. Lift one finger between taps.
      const tap=s>0?.55*Math.pow(Math.max(0,Math.cos(3.35*t)),12):0;
      p('#c2c3db',9.4,-20.2,8.5,-23.8,6.6,-24.5,3.1,-23.8,1.8,-22.2-tap,1.8,-20.3-tap,3.1,-19.8-tap,7.9,-19.65);
      f('#fff',2.4,-22.1-tap,3.4,-23.35,6.65,-24,8.1,-23.45,8.25,-22.6,6.3,-22.9,4,-22.45,2.4,-21.2-tap);
      for(let i=0;i<3;i++){
        const u=3.67+1.68*i;
        l('#534e67',.46,u,-22.1-.16*i,u+.13*i,-20)
      }
    });
    g.restore();return
  }

  const lift=.26*breath;
  g.save();g.translate(0,lift);
  p('#4a4758',-3.8,-42,3.8,-42,3.8,-37,-3.8,-37);
  l(steel,.84,-2.8,-39.9,2.8,-39.9);
  function casing(color,weight,...pts){
    f(color,...pts);g.lineWidth=weight;g.strokeStyle=ink;g.stroke()
  }
  if(lv>=3)pair(s=>{
    // The small receivers sit on brackets behind the shoulder plates.
    l(ink,3.8,10.3,-36,16.7,-41.8);
    l(steel,1.85,10.3,-36,16.7,-41.8);
    g.translate(17.55,-46.5+.22*s*sway);g.rotate(.055);
    for(const d of [-1,1]){
      l(ink,1.35,.8*d,-4.65,2.7*d,-7.7);
      l(silver,.56,.8*d,-4.65,2.7*d,-7.7);
      dot(ink,2.7*d,-7.7,1.04);dot('#ff4252',2.7*d,-7.7,.6)
    }
    // Match the 46x36 receiver casing and 30x22 glass on the playable model.
    g.scale(.275,.275);
    casing('#696570',3.2,-23,-15,-20,-18,20,-18,23,-15,23,18,-23,18);
    box(ink,-18,-14,36,28);
    box('#e2e4f3',-15,-11,30,22);
    f('#fff',-15,-11,8,-11,-6,11,-15,11)
  });
  p(purple,-10.6,-36.7,-6.5,-39,6.5,-39,10.6,-36.7,8.1,-21,-8.1,-21);
  if(armored){
    p(steel,-7.6,-29.5,7.6,-29.5,6.6,-21,-6.6,-21);
    for(let i=0;i<4;i++)l('#474353',.63,-6.3,-27.7+i*1.85,6.3,-27.7+i*1.85);
    p('#332b40',-3.2,-29.3,3.2,-29.3,3.2,-22.8,-3.2,-22.8);
    dot('#bd7110',0,-26.1,2.58);dot('#ffe51d',0,-26.1,2);dot('#fffdb5',-.5,-26.6,.82);
    p(purple,-9.1,-37.1,-6.5,-39,6.5,-39,9.1,-37.1,7.8,-29.4,0,-28.3,-7.8,-29.4);
    f(dark,-8.1,-34.1,0,-29.2,8.1,-34.1,7.4,-29.85,0,-28.8,-7.4,-29.85);
    p(lv>=4?'#ffdb5a':'#fff',-7,-37,7,-37,0,-29);
    f('#f32239',-4.9,-35.95,4.9,-35.95,0,-30.65);
    if(lv===5)pair(()=>{box(ink,4.3,-28,2.4,5);box('#f8cb4d',4.95,-27,1.1,3)})
  }else{
    p('#fff',-5.2,-38.7,5.2,-38.7,0,-22);
    p('#da1836',-2.45,-38,2.45,-38,1,-35,1.8,-29.5,0,-25,-1.8,-29.5,-1,-35);
    pair(()=>p('#6736a0',4.6,-38.5,7.2,-37.9,5.9,-33.5,7,-32.8,.6,-23));
    dot('#ca8124',-5.1,-30.8,1.28);dot('#ffdd64',-5.1,-30.8,.76)
  }
  pair((s,base,light)=>{
    p(armored?steel:base,9.4,-35.2,14.1,-36.5,18.6,-24.2-lift,13.2,-23.1-lift);
    f(armored?silver:light,13.3,-33.9,16.3,-26.7,14.9,-26.5,11.9,-33.65);
    if(armored)for(let j=0;j<3;j++)l('#443e57',.68,11.5+.76*j,-31.1+2.13*j,15.15+.75*j,-32.3+2.13*j);
    p(base,7.65,-36.8,10.95,-38.3,14.55,-37.25,16.9,-32.6,13.2,-33.3,9.7,-32);
    f('#16092e60',8.4,-36.35,12.5,-34.3,15.8,-33.35,13.25,-33.85,10,-32.65);
    l(light,.72,10.85,-37.4,13.95,-36.5)
  });

  // Anchor at the neck. Use the playable CRT's 68x58 case and 54x38 glass
  // in one uniform scale. Only the aerials are shorter to clear the name.
  g.translate(.26*sway,-40.45);g.rotate(.029*sway-.008);
  g.scale(.29,.29);
  if(lv>=3){
    l(ink,7,0,-61,0,-82);l(silver,3.1,0,-61,0,-82);
    casing(steel,2.3,-10,-80,-8,-70,0,-66,8,-70,10,-80,6,-76,0,-73,-6,-76);
    casing('#ff364a',2.4,-4,-85,4,-85,4,-79,-4,-79)
  }
  pair(()=>{
    l(ink,6.3,4,-61,18,-75);l(silver,2.7,4,-61,18,-75);
    casing('#f43047',2.4,13,-76,18,-80,23,-75,18,-71)
  });
  casing('#35313d',2.4,-12,-57,-8,-63,8,-63,12,-57);
  l(silver,1.5,-6,-61,6,-61);
  casing('#64616c',3.2,-34,-51,-27,-58,27,-58,34,-51,31,-6,25,0,-25,0,-31,-6);
  l(silver,1.65,-25,-54,25,-54);
  l('#35313d',1.6,-24,-3,24,-3);
  f(ink,-30,-51,30,-51,27,-5,-27,-5);
  f('#e9eef9',-27,-47,27,-47,24,-9,-24,-9);
  f('#f9fbff',-27,-47,-2,-47,-19,-9,-24,-9);
  f('#fff',-23,-37,-12,-33,0,-32,12,-33,23,-37,18,-17,10,-14,0,-13,-10,-14,-18,-17);
  g.strokeStyle='#6b7190';g.lineWidth=1.4;g.stroke();
  for(const [x0,y0,x1,y1] of [[-16,-34,-13,-15],[-8,-33,-7,-14],[0,-32,0,-13],[8,-33,7,-14],[16,-34,13,-15]]){
    l('#8287a5',1.06,x0,y0,x1,y1)
  }
  pair(()=>{l('#7fa8ed',1.8,0,-32,12,-33);l('#7fa8ed',1.8,12,-33,23,-37)});
  g.restore();g.restore()
}
function deskCain(g,x,y,lv,t,front){
 const {ink,p,f,l,dot}=middleSeat(g,x,y);
 const level=Math.min(3,Math.max(1,lv)),s=level===3?.214:.225;
 if(!front){
   hertz.draw(g,{x:0,y:-25.1,h:s*(level===3?410:397),level,dir:0,t,desk:true})
 }else{
   // Listen through the left earpiece and tap the rhythm with the other glove.
   const full=level>=3,beat=Math.max(0,Math.cos(6.85*t))**6;
   const metal=full?'#2a253b':'#6e6a7e',rim=full?'#ff634e':'#c1b9ce';
   dot('#08051b95',-16.7,-20.9,5,1.25);
   dot('#08051b95',10.9,-20.9,9,1.35);
   p('#dc1930',-19.8,-24,-16,-40.9,-10.8,-39.7,-13.4,-22,-14.8,-20.7,-18.5,-20.7);
   f('#ff5251',-18.7,-25,-15.2,-40,-13.5,-39.3,-17.4,-24.4);
   p(metal,-17.3,-30,-15.1,-39.4,-10.5,-38.6,-12.8,-29.1);
   for(let i=0;i<3;i++)l(i===1?rim:ink,.71,-15.38-.55*i,-36.8+i*2.4,-11.71-.55*i,-35.85+i*2.4);
   p('#211c2c',-15.8,-39,-14.85,-44.8,-11.9,-48.45,-9.35,-48.08,-8.86,-44.62,-11.5,-39.1);
   l('#908698',.86,-14.16,-44.7,-12.1,-47.45);
   l('#4b445a',1.23,-10.6,-46.6,-12.58,-42.7);
   p('#cc1829',18.7,-24.2,18.3,-22,16.6,-20.45,7.83,-20.63,8.6,-26.61,16.2,-26.54);
   l('#ff6264',.9,11,-25.63,16.3,-25.32);
   p(metal,9.01,-26.8,14.6,-26.2,13.63,-20.83,8.4,-20.5);
   for(let i=0;i<2;i++)l(i?ink:rim,.9,10.4+2*i,-25.46,10+2*i,-21.64);
   g.save();g.translate(8.8,-23.68);g.rotate(-.11+.23*beat);
   p('#2c273d',.6,-2.67,.5,2.6,-5.62,2.7,-6.25,.23,-4.73,-2.38,-2.53,-3.07);
   for(let j=0;j<3;j++){
     const r=-5.26+j*1.85,d=j?0:.84*beat;
     l(ink,2.2,r,.1,r-.66,2.88-d);
     l('#524c5d',1.32,r,.1,r-.66,2.88-d)
   }
   l('#908ba4',.71,-4.11,-1.53,-.45,-1.83);
   g.restore()
 }
 g.restore()
}

// Hexogold balances a coin on his glove, then flicks it up and catches it.
// The resting arm is in tabletop coordinates, independent of the idle motion.
function deskGold(g,x,y,lv,t,front){
 const {p,glow,grad}=deckKit(g),ink='#0b0b1c',edge='#f8c145',night='#1d1c33';
 const coat=lv===3?'#37354e':'#ececf8',shade=lv===3?'#55435b':'#b8bfd7';
 g.save();g.translate(x,y);g.lineJoin='round';g.lineCap='round';
 if(front){
   glow(-10,-20.2,13,2.2,'#030615e6');
   p('M-19 -25L-15 -27L-7 -25L-8 -19.8L-17 -20L-19 -21.5Z',coat,ink,1.1);
   p('M-18.5 -23L-16 -21.9L-8 -21.7V-20.3L-16.7 -20.5L-18.5 -21.8Z',shade);
   p('M-13 -26.8L-8 -26.1L-8.8 -19.8L-14 -20Z',lv===1?'#f4f5ff':night,ink,.9);
   p('M-11.8 -26.2L-12.5 -20.5',null,lv===1?'#b9c0d7':edge,1);
   p('M-9 -25L-3.8 -25L-1.7 -23L-2 -20L-10 -20Z',night,ink,1.05);
   p('M-8.6 -24.4H-4L-2.7 -23H-8.6Z','#4b4d68');
   p('M-7.2 -22.6L-7.4 -20.3M-4.9 -22.7L-5 -20.3',null,ink,.76);
 }else{
   const beat=(t+.03)%2.9,u=Math.min(beat/.96,1),air=4*u*(1-u);
   const flick=1.55*Math.sin(beat*15)*Math.max(0,1-beat/.26)
     -1.2*Math.max(0,1-Math.abs(beat-1.06)/.1)-.86*Math.max(0,1-Math.abs(beat-2.8)/.1);
   const dy=.31*Math.sin(t*2.6),sz=lv>1?.70:.755;
   // Bent sleeves: the raised elbow stays beside the jacket while the wrist turns.
   p('M-15 -36L-9 -34L-13 -22L-19 -22L-19 -26Z',coat,ink,1.16);
   p('M-12 -34L-10 -34L-13.6 -24L-16 -25Z',shade);
   p('M4 -35L10 -36L14 -25L12 -22H7Z',coat,ink,1.12);
   g.save();g.translate(-2.9,sz*72-37.4+dy);g.rotate(.035);g.scale(sz,sz);
   GoldArt.atDesk(g,t,lv,air);g.restore();
   g.save();g.translate(10,-23.6);g.rotate(-.097*flick);
   p('M-2 -.8L5 -9L10 -5L4 2L0 2Z',coat,ink,1.06);
   p('M1 .7L8 -6L9 -5L3.5 1.4Z',shade);
   p('M3.5 -6.8L6.6 -10L12 -6.7L8.2 -3.1Z',lv===1?'#fcfaff':night,ink,.98);
   p('M5.4 -7L9.3 -4.5',null,lv>1?edge:'#a8b7da',1.04);
   p('M5.7 -8.1L4.4 -12.3L6.2 -13.2L8 -11.2L13.8 -12L14.6 -10L11 -6.6L7.9 -6.6Z',night,ink,1.03);
   p('M6.9 -10.5L13.5 -11.5L12 -9.8L8 -9.1Z','#545672');
   if(beat<.96)g.rotate(.097*flick);
   g.translate(9.9+.72*air,-14.6-14.9*air);
   glow(0,0,7,7,'#ffba345c');
   g.rotate(-.15+.32*air);g.scale(.19+.81*Math.abs(Math.cos(u*Math.PI*4)),1);
   p('M-4 0L-2 -3.6H2L4 0L2 3.6H-2Z',grad(-3.6,7.2,'#fffe99','#f8ae20','#c47216'),ink,1.04);
   p('M-3 0L-1.5 -2.7H1.5L3 0L1.5 2.7H-1.5Z',null,'#fff181',.6);
   p('M1 -1H-1V0H1V1H-1M0 -1.7V1.7',null,'#8e4509',.65);
   const shine=Math.max(0,1-Math.abs(u-.49)*8);
   if(shine>0){
     g.translate(2.42,-2);g.scale(shine,shine);
     p('M0 -3.8L.6 -.7L3.2 0L.6 .7L0 3.8L-.6 .7L-3.2 0L-.6 -.7Z','#fffde6')
   }
   g.restore()
 }
 g.restore()
}
