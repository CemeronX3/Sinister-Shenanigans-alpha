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
function deskTenn(g,x,y,lv,t,front) {
  const {ink,p,f,l,dot}=middleSeat(g,x,y);
  const armor=lv>1,high=lv>=3,bob=.27*Math.sin(t*2.14+1);
  const sleeve=side=>lv>=4&&side>0?'#a41425':armor?'#52168b':'#502591';
  if(!front) {
    // Crop above the original elbow. The displays, antenna rig, grin and
    // chest are the actual level art, including the fourth suit's art ID.
    g.save();
    g.beginPath();g.rect(-28,-62,56,41);g.clip();
    g.translate(0,bob);
    g.rotate(-.023+.015*Math.sin(t*1.07));
    g.scale(lv===5?.252:.268,high?.202:.222);
    tennArt.draw(g,0,high?-1:0,1,'front',lv===4?6:lv,0,false,'normal',false);
    g.restore();
    for(const s of [-1,1]){
      const top=(high?-35.1:-38.1)+bob-.2*s;
      g.save();g.scale(s,1);
      if(!armor)p('#3c1e75',5.85,top-1.1,10.5,top-.7,10.5,top+5.62,6.8,top+5.2);
      p(armor?'#787587':sleeve(s),7.7,top+.4,10,top-1.2,13,top-.3,18.7,-24.4,16,-20.7,12.2,-22.2,8.2,top+5.7);
      f(armor?'#a9a5b4':'#774ab8',10.8,top+.2,12.5,top+.3,16.1,-26.3,14.6,-26.2);
      if(armor) {
        for(let j=0;j<3;j++)l('#494553',.65,9.6+j*.8,top+6+j*2,14.3+j*.8,top+4.5+j*2);
        p(sleeve(s),7.1,top-1.4,11,top-2.5,14,top-1.4,17.1,top+2.7,13,top+2,9,top+3.6);
        l(lv>=4?'#ffca32':'#a16ad7',.69,9,top-.9,11.8,top-1.36)
      }
      g.restore()
    }
  }else{
    dot('#06062088',0,-20.7,19.6,1.42);
    // Leaning over the counter with both gloves locked together.
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      const drop=high?2:0;
      p(sleeve(s),18.5,-24.4,18.3,-21.7,16.7,-20.2,13.5,-20.4,3.1,-25.1+drop,4.4,-30.5+drop,15.7,-26.6+drop*.2);
      f('#0a062648',4,-25.5+drop,4.6,-27.5+drop,14.6,-22.5,17.7,-22.7,16.5,-20.8,13.8,-21);
      l(lv>=4?'#fcbd41':'#c8aae3',.69,7.16,-28.55+drop*.9,14.93,-25.92+drop*.2);
      if(armor){
        p('#493855',6.1,-30+drop,9.1,-29+drop*.8,6.6,-23.1+drop*.76,3.7,-24.5+drop);
        l('#ffdb62',1,7.5,-28.7+drop*.91,5.8,-24.5+drop*.9)
      }
      g.restore()
    }
    if(high)g.translate(0,2);
    p('#c7c6d9',-5.9,-30.7,-2.5,-32.9,3.5,-32,5.8,-29.4,4.2,-25.1,.2,-24.2,-4.8,-26);
    p('#f5eff7',-5.8,-30.7,-2.3,-31.1,3.8,-27.4,2.4,-25,-1.1,-24.8,-5.8,-26.7);
    f('#fff',-2.4,-32.4,2.8,-31.7,4.6,-29.8,2.7,-29.1);
    l('#85819b',.55,-3.6,-27.9,-.3,-25.62);
    l('#85819b',.55,-2.6,-29.7,1.3,-27.2)
  }
  g.restore()
}
function deskCain(g,x,y,lv,t,front) {
  const {ink,p,f,l,box,dot}=middleSeat(g,x,y);
  const armor=lv>=2,full=lv>=3,beat=1-Math.pow(.5+.5*Math.cos(t*10),3);
  const lift=.34*beat,red='#df302d',bright='rgb(255,'+Math.round(140-85*beat)+','+Math.round(119-74*beat)+')';
  function driver(a,b,w,c) {
    box('#d6c9c2',a,b,w,w);box('#201927',a+.31,b+.31,w-.62,w-.62);
    box(c,a+.74,b+.74,w-1.48,w-1.48)
  }
  function stack(a,b,n) {
    p('#24212d',a,b,a+4.6,b,a+4.6,b+4.3*n+.3,a,b+4.3*n+.3);
    for(let j=0;j<n;j++)driver(a+.63,b+.6+4.3*j,3.34,j===1?bright:'#f8292e')
  }
  if(!front){
    // One palm against his monitor, the free hand counting time.
    p('#a82126',-13,-21,-18,-22,-18.7,-25,-13,-38+lift,-8,-38,9,-38,13,-37,19,-24,16,-21,11,-23,8,-32,7,-20,-9,-20,-8,-32);
    f(red,9,-36,12,-36,17.9,-24.5,14,-25.2);
    l('#ff7361',.7,12.1,-35.2,16.8,-25.1);
    g.save();g.translate(0,lift);
    p(red,-10,-38,-6.7,-40,5.8,-40,9.8,-37.6,7,-21,-8,-21);
    if(armor){
      p('#696677',-12.7,-39.1,11.7,-39.1,12.6,-35.4,7.5,-34.6,6.2,-26,-6.8,-26,-7.6,-34.4,-13,-35);
      f('#948e9d',-11.7,-38.62,11.4,-38.62,11.6,-37.23,-12,-37.23);
      f('#555261',-6.9,-34.9,-4,-31,3,-31,6.9,-34.9,5.9,-26.5,-6.4,-26.5);
      l('#373441',.8,-.3,-36.3,-.3,-26.1);
      for(let i=0;i<3;i++)l('#3e3849',.8,-6.8,-25+i*1.54,6.29,-25+i*1.54);
      stack(-12.55,-36.4,2);stack(7.65,-36.4,2);
      if(full) {
        dot('#433846',-.3,-31,4.1);dot(bright,-.3,-31,2.86);
        l('#ffadaa',.8,-1.92,-32.1,-.6,-33)
      }
    }else{
      p('#ece9e5',-6.3,-38.7,5.54,-38.7,-.45,-22);
      f(ink,-2.3,-38,1.7,-38,.77,-36,1.6,-29,-.42,-22,-2.3,-29,-1.26,-36);
      l('#ff8b79',.73,-7.7,-36,-3.9,-27);l('#ff8b79',.73,6.7,-36,3.1,-27)
    }
    g.translate(-1.1,-39.5);g.rotate(-.09-.045*(1-beat));
    if(full){
      box('#5c5968',-10,-13,20,2.7);
      stack(-12.5,-20.8,3);stack(7.9,-20.8,3)
    }
    p('#18171e',-6.6,-17.95,-5.6,-19.25,5.56,-19.25,6.61,-18,6.61,-.6,5.8,.4,-5.8,.4,-6.6,-.6);
    f('#373442',-6,-17.85,-5.3,-18.8,5.6,-18.8,6,-17.7,-4.8,-17.7,-4.8,-1.4,-6,-.36);
    for(let i=0;i<3;i++)box(i===0?'#d6d2d5':'#898492',-4.02,-16.2+2*i,1.27,1.19);
    driver(.44,-17.05,4.54,bright);driver(.44,-11.85,4.54,'#ff342e');driver(-4.38,-6.5,3.98,'#625f74');
    g.restore();
    p(red,-18,-22,-20,-24,-18.7,-37,-12.4,-36,-12.5,-24,-14,-22);
    f('#f95c47',-17.9,-36,-16.8,-36,-17.8,-24.2,-19.22,-24.6);
    const reach=full?.82:4.3;
    p('#2c2a36',-18.8,-36,-18.6,-41.3,-15.8+reach*.6,-45,-12+reach,-45.4,-10.7+reach,-43.5,-12.2+reach,-41.1,-12.35,-38.7,-12.2,-35.7);
    l('#69647a',.74,-17.1,-41.2,-14.6+reach*.57,-43.8);
    l(ink,.61,-14.4+reach,-41.3,-12+reach,-43.4);
    if(full){
      p('#666271',-19,-36.7,-12.1,-36.1,-12.37,-30.1,-19.4,-30.6);
      for(let i=0;i<2;i++)l('#393642',.89,-18.6,-35+2*i,-12.7,-34.5+2*i)
    }
  }else{
    dot('#04031a77',-15.8,-20.95,5.11,1.26);
    dot('#04031a77',11.6,-20.75,8.85,1.44);
    p(red,-19.9,-24.5,-12.56,-25.1,-12.5,-21.6,-13.8,-20.6,-18.5,-20.6,-19.8,-22);
    p(red,18.1,-25.27,19,-23.4,17.35,-20.73,10.2,-20.9,9.8,-26.6,15.5,-26.7);
    if(armor) {
      p('#736e7e',10,-26.95,15.1,-26.72,14.48,-20.68,9.62,-20.76);
      for(let i=0;i<2;i++)l('#37343f',.83,11.5+1.67*i,-26.39,11+1.67*i,-21.2)
    }
    g.save();g.translate(10.65,-23.4);g.rotate(.14*beat);
    p('#2a2833',.74,-2.68,.8,2.64,-6,2.7,-6.42,.44,-5,-2.19,-2.4,-3.12);
    for(let j=0;j<3;j++){
      const u=-5.78+j*2.04,dy=j===0?beat*1.1:0;
      l(ink,2.3,u,.24,u-.5,2.77-dy);
      l('#464253',1.35,u,.24,u-.5,2.77-dy)
    }
    l('#8b8496',.65,-4.5,-1.53,-.87,-1.83);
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
