
// Both lava bosses share the same forged edges and gem cuts across all rigs.
// Static contours are cached. No frame-by-frame Path2D strings or off-screen rasters.
const lavaRegalia71=(()=>{
 const contours=new Map(),grey=new Map();
 const ink='#100e20', iron='#28253c',steel='#57506a',silver='#b1b3ce',
       gold='#ed852b',ochre='#b14422',copper='#712733',sun='#ffe485',cream='#fff6cc',
       jade='#91de37',leaf='#398247',moss='#21434a',mint='#e4ff97',white='#ffffea',
       night='#171642',blue='#2b3286',ice='#858bd6';
 const pair=fn=>{for(const side of [-1,1]){g.save();g.scale(side,1);fn(side);g.restore()}};
 let g,copy;
 function tone(c){
   if(!copy||c===ink||c==='#ff334b'||c==='#ffbac8')return c;
   if(!grey.has(c)){
     const n=parseInt(c.slice(1),16), y=Math.round(((n>>16)*.3+(n>>8&255)*.49+(n&255)*.21)*.9);
     grey.set(c,'rgb('+y+','+(y+1)+','+(y+16)+')')
   }
   return grey.get(c)
 }
 function p(d,color,edge=ink,w=2.2){
   let path=contours.get(d);
   if(!path){path=new Path2D(d);contours.set(d,path)}
   if(color){g.fillStyle=tone(color);g.fill(path)}
   if(edge){g.lineJoin='round';g.strokeStyle=tone(edge);g.lineWidth=w;g.stroke(path)}
 }
 const f=(d,c)=>p(d,c,null), l=(d,c,w=1.3)=>p(d,null,c,w);
 function at(x,y,a,sx,sy,fn){
   g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(sx,sy);fn();g.restore()
 }
 function glow(x,y,r,c,strength){
   if(copy)return;
   const halo=g.createRadialGradient(x,y,0,x,y,r);
   halo.addColorStop(0,c);halo.addColorStop(1,c+'00');
   g.save();g.globalAlpha*=strength;g.fillStyle=halo;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
 }
 function spark(x,y,r){
   at(x,y,0,r,r,()=>f('M0 -1L.13 -.15 1 0 .13 .15 0 1 -.13 .15 -1 0 -.13 -.15Z',white))
 }
 function stone(x,y,w,h,c=jade){
   at(x,y,0,w/10,h/10,()=>{
     p('M0 -11L10 0 0 11 -10 0Z',c,ink,2.4);
     f('M0 -9L-8 0H0L7 0Z',mint);
     f('M0 0L8 0 0 9Z',leaf);
     f('M0 -6L4 0 0 6 -4 0Z',white);
   })
 }
 function backCape(short=false){
   g.save();if(short){g.translate(0,-199);g.scale(1,.72);g.translate(0,199)}
   p('M-35 -200L-59 -187 -67 -104 -84 -34 -69 -36 -73 -20 -41 -32 -14 -11 4 -21 33 -14 63 -30 79 -26 68 -95 58 -185 32 -200Z','#141434',ink,3);
   pair(s=>{
     p('M30 -197L56 -187 62 -118 81 -32 48 -18 17 -35 29 -114Z',s<0?blue:'#242269',ink,2);
     f('M34 -184L53 -181 47 -110 66 -31 47 -22 35 -76Z',s<0?'#414daa':'#363687');
     f('M54 -157L65 -87 77 -36 61 -32 54 -99Z',night);
     f('M32 -140L37 -81 32 -42 43 -28 24 -37Z','#100f32');
     p('M21 -50L46 -33 78 -45 82 -32 47 -18 19 -34Z',leaf,ink,2);
     f('M23 -47L46 -30 77 -43 78 -39 46 -25 23 -42Z',jade);
     l('M48 -39L71 -49M57 -182L62 -110 78 -46',ice);
     l('M46 -35L51 -48 49 -63',gold,1.6);
     l('M31 -47L45 -54 51 -80 60 -57 71 -52',ice,1.15);
     f('M51 -63L56 -53 51 -42 47 -51Z',gold);
     f('M51 -59L53 -53 51 -49 49 -53Z',sun)
   });g.restore()
 }
 function closedCape(){
   p('M-36 -200L-59 -188 -75 -188 -82 -98 -89 -27 -44 -5 0 -21 44 -5 89 -27 82 -98 75 -188 59 -188 36 -200Z',night,ink,3.4);
   pair(s=>{
     f('M3 -173L37 -194 72 -183 57 -103 66 -32 43 -19 5 -36Z',s<0?blue:'#232667');
     f('M12 -165L54 -185 36 -135 24 -79 13 -45Z',s<0?'#3f4da3':'#32357d');
     f('M35 -38L47 -126 53 -34 43 -24Z',night);
     l('M67 -178L60 -113 78 -48 55 -35',ice);
     p('M2 -44L44 -21 87 -43 89 -29 44 -6 2 -27Z',leaf,ink,2);
     l('M7 -37L44 -16 85 -37',jade,3);
     p('M0 -183L33 -205 60 -191 75 -189 66 -170 26 -163 0 -146Z',ochre);
     f('M1 -180L34 -202 70 -187 45 -181 20 -171 1 -154Z',gold);
     l('M4 -180L34 -199 58 -191',sun,2);
     l('M31 -159L26 -99 0 -74',jade,2);
     l('M1 -146L14 -122 1 -96',gold,3);
     l('M3 -156L20 -148 18 -111',ice,1.3);
     l('M19 -73L35 -56 44 -33 55 -63',gold,1.5);
     f('M44 -66L49 -56 44 -41 39 -56Z',sun);
     l('M13 -170L47 -184 58 -180',ochre,1.5);
     l('M7 -168L25 -173',cream,1.6)
   });
   stone(0,-165,10,15);spark(0,-166,9)
 }
 // Draw each articulated segment in local coordinates. The old grip, step
 // and planted foot pivots are used by combat, the two-handed stance and defeat.
 function segment(x,y,xx,yy,w,kind){
   const a=Math.atan2(y-yy,x-xx)+Math.PI/2,h=Math.max(1,Math.hypot(yy-y,xx-x));
   at(x,y,a,w/20,h/50,()=>{
     p('M-8 -2H8L11 8 8 43 6 51H-6L-10 44 -12 10Z',iron,ink,2.6);
     const black=kind===2;
     p('M-11 7L0 1 10 7 9 20 6 36 -1 43 -9 36 -12 17Z',black?'#39384c':ochre,ink,1.6);
     f('M-10 8L0 3 4 6 -1 38 -8 33Z',black?'#666075':gold);
     f('M0 3L9 8 8 14 0 11 -10 13 -10 8Z',black?'#88849a':'#ffb343');
     f('M6 9L9 10 6 33 0 39Z',black?iron:copper);
     l('M-8 28L-9 10 -1 4',black?silver:sun,1.6);
     f('M-7 15L-1 18 6 15 -1 33Z',black?'#421f30':ochre);
     l('M-6 16L-1 19 5 16 -1 32Z',black?'#ff7333':sun,1.25);
     p('M-10 36L-1 40 8 36 9 43 0 47 -10 43Z',black?'#b53425':steel,ink,1.3)
   })
 }
 function pivot(x,y,r,c){
   at(x,y,0,r/10,r/10,()=>{
     p('M-9 -5L-4 -10 5 -10 10 -4 10 5 4 10 -5 10 -10 4Z',iron);
     p('M-6 -3L0 -7 6 -3 6 3 0 7 -6 3Z',c,ink,1.6);
     l('M-5 2L-5 -2 0 -5',white,1.4)
   })
 }
 function drawJointedLeg([hx,hy],[kx,ky],[ax,ay],direction){
   segment(hx,hy,kx,ky,23,0);segment(kx,ky,ax,ay,22,0);
   at(kx,ky,0,direction,1,()=>{
     p('M-13 -7L-2 -13 14 -9 12 4 0 13 -11 5Z',moss);
     f('M-11 -6L-2 -11 11 -8 1 7 -9 1Z',jade);
     f('M-10 -6L-2 -11 10 -8 -1 -3Z',mint);
     l('M-8 1L0 5 6 0',leaf,1.8)
   });
   at(ax,ay,0,direction,1,()=>{
     p('M-11 -10L9 -9 14 -4 25 1 25 9H-12Z',iron);
     f('M-10 -8L8 -7 13 -1 20 1 0 3 -10 0Z',steel);
     l('M-9 -6L6 -6 11 -2',silver,1.8);
     l('M-10 5H22',ink,2);l('M4 6H21',gold,1.4)
   })
 }
 function legs(){for(const s of [-1,1])drawJointedLeg([20*s,-114],[24*s,-64],[24*s,-9],s)}
 function helm(t,look=0,battle=false,flare=0,bow=0){
   g.save();g.translate(0,Math.sin(t*3)*.45);
   // Red plume, separate bronze tines and the original single vertical sight.
   p('M-8 -225L-9 -243 1 -256 15 -259 28 -253 36 -241 35 -224 29 -216 27 -199 18 -208 17 -220 23 -239 12 -242 7 -234 7 -225Z','#bc1d36',ink,2.8);
   f('M-6 -239L2 -254 15 -257 28 -250 33 -240 17 -248 4 -245 -4 -231Z','#ff4b37');
   f('M4 -242L16 -247 29 -240 27 -226 21 -212 26 -203 18 -211 24 -239 12 -242Z','#68122f');
   l('M-3 -244L3 -252 15 -255 22 -252','#ffbc6a',2);
   pair(s=>{
     p('M9 -223L25 -233 35 -246 36 -258 41 -243 37 -228 20 -210 12 -209Z',copper);
     f('M11 -222L27 -232 36 -246 38 -243 33 -230 18 -216Z',gold);
     l('M14 -222L28 -232 35 -243',cream,1.8);
     p('M13 -224L22 -228 26 -217 16 -207Z',ochre,ink,1.7);
     f('M14 -223L21 -226 24 -222 15 -216Z',sun)
   });
   g.translate(0,-194);g.scale(1,1-.20*bow);g.translate(0,194);
   p('M-20 -222L-13 -230 0 -233 13 -230 20 -222 18 -201 9 -192 0 -189 -9 -192 -18 -201Z',iron,ink,2.8);
   pair(s=>{
     p('M4 -226L18 -222 16 -202 6 -194 7 -208 4 -215Z',s<0?gold:ochre,ink,1.5);
     f('M5 -225L17 -221 12 -213 7 -211Z',s<0?sun:gold);
     f('M15 -211L16 -203 8 -196 10 -206Z',copper);
     l('M8 -198L13 -205 15 -210',gold,1.5);
     l('M8 -207L10 -213 16 -217',sun,1.4);
     p('M0 -235L14 -232 21 -225 18 -219 7 -222 0 -217Z',gold,ink,2);
     l('M1 -232L13 -230 18 -225',cream,1.6)
   });
   p('M0 -237L7 -229 0 -219 -7 -229Z',copper,ink,1.7);stone(0,-229,4,5);
   g.save();g.translate(look*.245,0);
   glow(0,-206,17+flare*12,'#ccff48',.33+.14*Math.sin(t*3));
   f('M0 -221L2.5 -211 1 -196 0 -193 -1 -196 -2.5 -211Z',copy?'#ff334b':mint);
   l('M0 -216V-199',copy?'#ffbac8':white,battle?1.5:1);
   g.restore();
   if(flare>0){g.globalAlpha*=flare;glow(0,-208,34,'#ffe94b',.8);spark(0,-208,22)}
   g.restore()
 }
 function spectralSword(){
   l('M-9 -7L-16 4 -12 18 0 32 12 18 16 4 9 -7',gold,1.65);
   l('M0 -8V-20',ink,5);l('M0 -8V-20',sun,2.6);
   pair(()=>{
     p('M1 -7L8 -7 11 7 6 25 2 18 4 6 1 1Z',jade,ink,1.7);
     f('M7 -4L9 8 6 21 5 10Z',white);
     l('M1 -6L9 -8 13 -4',gold,2.4)
   });
   stone(0,-7,4,5);
 }
 function sword(x,y,angle,power=0){
   g.save();g.translate(x,y);g.rotate(angle);
   const charged=power>=.56;
   p('M-6 -26H6V27H-6Z','#94263e');
   l('M-5 -7L5 -3 M-5 2L5 6 M-5 11L5 15 M-5 19L5 23','#fd8963',2);
   pair(s=>{
     if(charged){
       // The reforged sword opens into a pair of jagged molten sabres.
       p('M5 -22L8 -72 18 -93 11 -107 5 -116 8 -156 22 -184 31 -163 34 -140 49 -113 38 -100 51 -89 42 -64 31 -52 27 -27 16 -16Z',moss,ink,3.5);
       f('M22 -181L29 -160 31 -137 46 -112 34 -100 47 -88 38 -66 28 -54 25 -29 16 -21 13 -38 22 -65 28 -87 23 -109 12 -130 16 -154Z','#dcf660');
       f('M22 -181L25 -155 24 -143 37 -114 28 -105 19 -131 17 -154Z',white);
       f('M9 -155L20 -179 15 -149 19 -126 24 -109 7 -118Z',jade);
       f('M10 -71L18 -91 23 -81 16 -56 10 -42Z',mint);
       f('M24 -52L34 -80 38 -70 27 -56 25 -35 19 -26Z',jade);
       p('M23 -96L31 -107 36 -96 28 -79Z',white,leaf,1.8);
       l('M23 -177L30 -149 31 -139 47 -113 36 -100 49 -89 41 -65 31 -54',white,2.6);
       l('M12 -41L19 -67 24 -78 M21 -112L14 -137 19 -155',white,1.8)
     }else{
       p('M5 -21L5 -76 13 -87 13 -99 6 -109 6 -148 13 -166 23 -151 27 -132 35 -114 39 -93 34 -70 24 -38 19 -21Z',leaf,ink,3.3);
       f('M13 -163L21 -149 24 -130 32 -111 37 -93 32 -72 20 -32 13 -25 22 -72 27 -95 15 -126Z','#efff8d');
       f('M9 -146L13 -161 16 -130 27 -95 22 -72 9 -39 8 -75 16 -85 16 -101 8 -110Z',jade);
       f('M13 -161L16 -130 26 -96 18 -109 9 -145Z',mint);
       f('M8 -75L16 -84 21 -87 19 -71 10 -46Z','#caff62');
       f('M13 -162L20 -148 23 -131 32 -110 35 -95 29 -102 21 -127Z',white);
       l('M12 -52L22 -79 25 -94 20 -112',leaf,1.7);
       l('M9 -112V-144M20 -48L32 -87',white,1.6);
       at(23,-94,0,.55,.8,()=>stone(0,0,8,10))
     }
     p('M6 -25L7 -53 13 -45 28 -56 24 -36 14 -25Z',copper,ink,2.1);
     f('M10 -33L10 -46 14 -41 25 -51 19 -38Z',gold);
     l('M13 -39L22 -47',sun,1.8);
     p('M0 -14L12 -36 21 -32 34 -34 48 -46 45 -26 29 -15 14 -16 0 -9Z',copper);
     f('M11 -25L19 -30 34 -31 45 -41 40 -30 28 -21 13 -20Z',gold);
     f('M12 -23L28 -25 44 -39 32 -26 26 -22Z',sun);
     l('M14 -32L21 -29 32 -30',cream,1.8)
   });
   p('M0 -44L16 -28 0 -11 -16 -28Z',gold);
   stone(0,-28,10,12);spark(0,-28,7);
   p('M-9 22L0 18 9 22 6 28 0 32 -6 28Z',gold,ink,2);
   f('M0 20L6 23 0 26 -6 23Z',sun);
   if(!charged){spark(-24,-128,5);spark(34,-105,3)}
   if(charged){
     glow(0,-95,77,'#b0fa3d',.21);
     glow(0,-28,37,'#e3ff6e',.48);spark(0,-28,22)
   }
   g.restore()
 }
 function shield(x,y,angle){
   at(x,y,angle,1,1,()=>{
     p('M-31 -35L0 -44 31 -35 30 -10 23 11 0 35 -23 11 -30 -10Z',copper,ink,3.4);
     pair(s=>{
       f('M0 -42L29 -34 27 -9 20 11 0 32 4 20 14 5 20 -13 18 -29 0 -32Z',s<0?gold:ochre);
       l('M0 -41L27 -33 25 -18',cream,2);
       l('M19 8L0 29',gold,1.8)
     });
     p('M-22 -28L0 -34 22 -28 20 -10 14 7 0 21 -14 7 -20 -10Z',moss,ink,2.2);
     f('M0 -32L20 -27 18 -13 11 5 0 18Z',leaf);
     pair(s=>{
       f('M3 -29L19 -25 10 -13 5 -12Z',s<0?mint:jade);
       f('M5 -7L17 -18 12 -2 4 9Z',s<0?jade:'#65af3d');
       l('M1 -21L12 -12 0 5',sun,1.7);
       p('M0 -37L4 -28 2 -16 7 -8 2 -1 1 23 0 27Z',gold,ink,1)
     });
     stone(0,-9,9,13);spark(0,-9,8)
   })
 }
 function hand(x,y,angle=0){
   at(x,y,angle,1,1,()=>{
     p('M10 -8L3 -12 -6 -10 -10 -6 -10 5 -5 10 4 10 10 6 14 3 13 -6Z',moss,ink,2.3);
     f('M2 -10L-5 -9 -8 -5 -8 5 -4 7 3 7 6 4 5 -6Z',jade);
     f('M3 -9L-5 -8 -8 -4 1 -5Z',mint);
     l('M-8 -3H0M-8 1H0M-7 5H0',leaf,1.4);
     p('M12 -7L6 -9 1 -5 3 -1 9 -2 13 -4Z',mint,ink,1.5)
   })
 }
 function kingArm(side,ex,ey,hx,hy){
   const sx=side*42;
   segment(sx,-174,ex,ey,20,0);
   pivot(ex,ey,11,gold);
   segment(ex,ey,hx,hy,21,0);
   at(sx,-174,0,side,1,()=>{
     // Fan-shaped jade pauldrons, three planes set in a bronze frame.
     p('M-16 -11L-7 -23 12 -18 28 -4 24 6 9 2 1 9 -13 5Z',copper);
     p('M-15 -13L-6 -24 11 -21 23 -12 30 -1 22 -5 9 -4 -3 2 -14 -2Z',leaf);
     f('M-13 -12L-6 -22 9 -18 22 -9 10 -10 -5 -4Z',jade);
     f('M-10 -14L-5 -22 11 -18 0 -14Z',mint);
     l('M-11 -13L-4 -19 10 -16 22 -9',cream,1.6);
     l('M-7 2L0 4 12 -1 22 1',gold,2.3)
   })
 }
 function armor(t,open,swing=0,turn=0,plant=0,guard=turn,shieldSlam=0,finalPose=null){
   const sway=Math.sin(t*3)*1.2;
   p('M-29 -191L0 -197 29 -191 23 -148 17 -115 0 -106 -17 -115 -23 -148Z',iron,ink,3);
   for(let i=0;i<4;i++)at(0,-153+i*9,0,1-i*.045,1,()=>{
     p('M-24 -6L0 2 24 -6 21 3 0 11 -21 3Z',steel,ink,2);
     f('M-21 -2L0 6 21 -2 19 2 0 9 -19 2Z',iron);
     l('M-19 -2L-5 3M19 -2L5 3',gold,2)
   });
   if(!finalPose?.shed&&!copy){
     p('M-23 -119H23L16 -80 0 -66 -16 -80Z',blue,ink,2.8);
     f('M0 -115L21 -114 14 -80 0 -69Z',night);
     l('M-18 -105L-12 -83 0 -73 12 -83 18 -105',jade,2.6);
     stone(0,-89,5,10)
   }
   p('M-25 -123L0 -118 25 -123 25 -111 0 -106 -25 -111Z',ochre);
   l('M-22 -118L0 -113 22 -118',sun,2.4);stone(0,-113,7,7);
   p('M-34 -190L-15 -198 0 -194 15 -198 34 -190 30 -166 12 -157 0 -145 -12 -157 -30 -166Z',copper,ink,3);
   pair(s=>{
     f('M1 -191L15 -196 32 -188 27 -167 11 -160 2 -151Z',s<0?gold:ochre);
     f('M3 -190L16 -195 31 -188 21 -183 11 -179Z',s<0?sun:gold);
     f('M12 -163L19 -173 28 -177 25 -168Z',copper);
     l('M3 -191L16 -194 29 -187',cream,1.8);
     l('M23 -182L13 -179 10 -164',ink,5);
     l('M23 -182L13 -179 10 -164',jade,2)
   });
   if(!copy){
     const pow=finalPose?.power??0;
     p('M0 -190L12 -171 9 -158 0 -147 -9 -158 -12 -171Z',moss,ink,2.4);
     stone(0,-168,10,17);
     glow(0,-168,23+pow*16,'#daff63',.43+Math.sin(t*4)*.11+pow*.2);
     spark(0,-168,9+pow*4)
   }else{
     p('M0 -189L12 -170 0 -151 -12 -170Z',iron);l('M-6 -176L6 -164 M6 -176L-6 -164',silver,2)
   }
   if(finalPose?.restingArms){
     for(const {shoulder,elbow,hand:grasp} of finalPose.restingArms){
       kingArm(Math.sign(shoulder),...elbow,...grasp);hand(...grasp)
     }
     return
   }
   if(finalPose?.channel!==undefined){
     const spread=finalPose.channel;
     for(const side of [-1,1]){
       const x=side*(-9+95*spread),y=-175+21*spread;
       kingArm(side,side*(54+11*spread),-126,x,y);hand(x,y,-side*.55*spread)
     }
     return
   }
   // Keep the original swing curves and IK, including the regrip after the shield throw.
   const unit=x=>Math.max(0,Math.min(1,x));
   const raised=unit(swing/.57),lowered=unit(-swing/2.02),grip=finalPose?.grip??0;
   const reach=finalPose?Math.sin(grip*Math.PI)*24:0;
   const gripX=finalPose?.combo?.x??(-reach+52*grip-73-open*36+raised*28-lowered*6+turn*14);
   const gripY=finalPose?.combo?.y??(-127+15*grip+sway*(1-turn)-raised*66+lowered*25-turn*65+plant*30);
   const angle=finalPose?.combo?.angle??(-.1-.34*grip+open*.1-raised*.59-lowered*2.14-Math.PI*turn);
   const wx=gripX+8,wy=gripY,dx=wx+42,dy=wy+174,d=Math.max(.001,Math.hypot(dx,dy));
   const bend=(1-2*grip)*Math.sqrt(Math.max(0,51*51-.25*d*d))/d;
   kingArm(-1,-42+dx*.5+dy*bend,-174+dy*.5-dx*bend,wx,wy);
   const lx=gripX-Math.sin(angle)*16,ly=gripY+Math.cos(angle)*16;
   if(finalPose?.shed){
     const hx=65+(lx-65)*grip,hy=-96+(ly+96)*grip;
     kingArm(1,62-33*grip,-137+10*grip,hx,hy);
     if(grip<1)hand(hx,hy)
   }
   sword(gripX,gripY,angle,finalPose?.power??0);
   hand(gripX,gripY,angle);
   if(finalPose?.shed){
     if(grip>0){g.save();g.globalAlpha*=grip;at(lx,ly,angle,-.85,.82,()=>hand(0,0));g.restore()}
     return
   }
   if(finalPose?.throwPrep){
     const prep=finalPose.throwPrep;
     kingArm(1,60+20*prep,-143-6*prep,71+51*prep,-114-35*prep);
     shield(71+51*prep,-114-35*prep,.11+prep*.62);return
   }
   const sx=55+open*16-guard*48-shieldSlam*30,sy=-114+sway-guard*32+shieldSlam*67;
   kingArm(1,61-guard*8,-140+shieldSlam*28,sx,sy);
   shield(sx,sy,.04+open*.07-guard*.19+shieldSlam*.48)
 }
 // The Mega Knight bears a broad furnace cuirass and twin basalt star maces.
 function mace(x,y,angle,heat){
   at(x,y,angle,1,1,()=>{
     const lava=heat?'#ffdf65':'#ff7b20';
     for(let i=0;i<10;i++)at(0,0,i*Math.PI/5,1,1,()=>{
       p('M-6 -15L-5 -24 0 -34 5 -24 6 -15Z',leaf,ink,2);
       f('M-4 -20L-4 -24 0 -32 1 -21Z',jade);
       l('M-3 -23L0 -30',mint,1.3)
     });
     p('M-22 -9L-12 -21 8 -23 20 -13 23 8 13 21 -8 23 -21 11Z',iron,ink,3);
     p('M-20 -9L-11 -19 8 -20 18 -12 21 8 12 19 -8 21 -18 10Z','#9c352a',ink,1.5);
     f('M-20 -9L-10 -19 8 -20 11 -14 -8 -10 -18 8Z',lava);
     f('M18 -10L21 8 12 18 8 9Z',gold);
     l('M-18 -9L-11 -17 7 -19',sun,2);
     l('M-10 17L4 15 16 7',copper,2);
     p('M0 -17L17 0 0 17 -17 0Z',iron,ink,1.6);
     l('M-14 -1L0 -15 13 -2 M-12 3L0 14 10 5',steel,1.4);
     for(let i=0;i<4;i++)at(0,0,i*Math.PI/2,1,1,()=>{
       f('M-16 -14L-9 -5 -5 -9Z',lava);
       f('M-14 -13L-10 -8 -8 -10Z',sun)
     });
     p('M0 -10L9 0 0 10 -9 0Z',lava,ink,1.9);
     f('M0 -5L5 0 0 6 -5 0Z',sun);
     glow(0,0,heat?28:16,'#ff6c19',heat?.62:.27);
     spark(0,0,heat?12:5.5)
   })
 }
 function knight(left,right,heat,walk,ram,guard,clash=0){
   const lava=heat?'#ffe364':'#ff7627',core=heat?'#fff9ac':'#ffc244',iron2='#393448',rock='#171526';
   pair(s=>{
     const lift=Math.max(0,s*walk)*8;
     segment(14,-58,23,-7-lift,21,2);
     at(22,-9-lift,0,1,1,()=>{
       p('M-12 -16L2 -20 11 -16 10 -5 17 2 16 9H-12Z',iron2,ink,2.6);
       f('M-10 -15L1 -18 9 -15 0 -10 -10 -8Z',steel);
       f('M0 -6L10 -4 15 2H-9Z',steel);
       l('M-9 -15L0 -12 8 -15',lava,2.4);
       l('M-9 5H14',rock,2);l('M3 5H13',gold,1.7)
     });
     at(17,-36-lift*.54,0,1,1,()=>{
       p('M-9 -7L1 -12 11 -7 10 3 1 11 -9 4Z',rock);
       f('M-7 -6L0 -10 9 -6 1 1Z',steel);
       l('M-6 -2L1 3 8 -2',lava,2)
     })
   });
   p('M-33 -105L-19 -113 0 -109 19 -113 33 -105 29 -78 21 -51 0 -43 -21 -51 -29 -78Z',rock,ink,3);
   pair(s=>{
     p('M0 -73L26 -79 24 -58 28 -45 15 -42 0 -50Z',iron2,ink,2);
     f('M1 -66L22 -65 24 -48 15 -45Z',iron);
     l('M4 -62L20 -57 24 -46',steel,2);
     p('M0 -108L19 -113 33 -104 25 -79 10 -69Z',s<0?steel:iron2,ink,2.5);
     f('M5 -108L19 -111 30 -104 17 -101Z',s<0?silver:'#706a82');
     f('M29 -99L23 -81 18 -76 15 -96Z',iron);
     l('M11 -104L24 -101 21 -94',lava,2)
   });
   p('M-19 -64L0 -57 19 -64 17 -52 0 -44 -17 -52Z',iron);
   l('M-14 -59L0 -53 14 -59',lava,2.4);
   // Furnace doors and the original hot diamond, with four distinct chambers.
   at(0,-84,0,1,1,()=>{
     p('M0 -23L23 0 0 23 -23 0Z',rock,ink,3);
     l('M0 -20L20 0 0 20 -20 0Z',lava,2.5);
     for(let i=0;i<4;i++)at(0,0,i*Math.PI/2,1,1,()=>{
       f('M2 -15L15 -2 9 -2 2 -9Z',heat?'#ff8123':'#8b3035');
       l('M0 -19V-8',core,2.4)
     });
     l('M-17 -2L-2 -17 M2 -17L17 -2 M17 2L2 17 M-2 17L-17 2',core,1);
     f('M0 -10L10 0 0 10 -10 0Z',lava);
     f('M0 -6L6 0 0 6 -6 0Z',core);
     glow(0,0,heat?34:21,'#ff681e',heat?.76:.43);spark(0,0,heat?16:8)
   });
   pair(s=>{
     p('M14 -126L12 -139 25 -142 31 -158 36 -149 34 -135 19 -124Z',iron2,ink,2.8);
     f('M19 -138L27 -140 31 -154 32 -138 19 -129Z',lava);
     l('M19 -136L28 -141 31 -151',core,1.7);
     p('M15 -139L22 -144 27 -131 19 -125Z',iron,ink,2);
     l('M19 -139L23 -131',steel,2)
   });
   p('M-21 -132L-14 -141 0 -145 14 -141 21 -132 18 -113 10 -105 -10 -105 -18 -113Z',iron2,ink,3);
   f('M-19 -132L-13 -139 0 -143 8 -140 1 -132 -5 -123Z',steel);
   f('M5 -132L14 -138 19 -131 16 -114 6 -108Z',rock);
   l('M-17 -132L-13 -137 0 -141',silver,1.7);
   l('M4 -138L10 -135 13 -132 M-16 -120L-11 -114 M16 -120L11 -114',steel,1.5);
   p('M-18 -133L-4 -126 0 -139 4 -126 18 -133 12 -121 0 -114 -12 -121Z',ink,ink,1.8);
   f('M-16 -130L-2 -124 0 -136 2 -124 16 -130 9 -122 0 -117 -9 -122Z',lava);
   l('M-11 -127L0 -121 11 -127 M0 -129V-121',core,1.5);
   p('M-12 -118L0 -113 12 -118 9 -106 0 -102 -9 -106Z',iron,ink,2);
   l('M-7 -114L-6 -109 M7 -114L6 -109 M-2 -112V-107 M2 -112V-107',gold,1.7);
   glow(0,-124,19,'#fe5521',heat?.64:.3);
   for(const [side,swing] of [[-1,left],[1,right]]){
     const forward=side===1?ram:0;
     const elbow=side*(39+swing*9)+forward*27,ey=-70-swing*31-forward*19;
     const hand=guard?side*24:side*((47+swing*8)*(1-clash)+26*clash)-forward*7;
     const hy=guard?-93:-35-swing*52+clash*4-forward*67;
     segment(side*28,-101,elbow,ey,22,2);
     pivot(elbow,ey,12,lava);
     segment(elbow,ey,hand,hy,24,2)
   }
   pair(s=>{
     p('M18 -108L29 -119 41 -121 52 -112 57 -97 38 -91 26 -95Z',iron2,ink,3);
     f('M21 -107L30 -117 40 -119 50 -111 34 -105Z',s<0?'#888199':steel);
     f('M34 -104L50 -110 54 -99 38 -94Z',iron);
     f('M24 -104L33 -102 35 -96 28 -98Z','#6a6179');
     l('M23 -107L31 -115 41 -117',silver,1.8);
     l('M30 -102L39 -98 51 -102',lava,2.2);
     l('M38 -105L49 -109',silver,1.3);
     f('M31 -110L37 -115 42 -111 36 -107Z',iron);
     f('M33 -110L37 -113 40 -111 36 -108Z',core)
   });
   for(const [side,swing] of [[-1,left],[1,right]]){
     const forward=side===1?ram:0;
     const hand=guard?side*24:side*((47+swing*8)*(1-clash)+26*clash)-forward*7;
     const hy=guard?-93:-35-swing*52+clash*4-forward*67;
     mace(hand,hy,side*(.15+swing*.46-clash*.65),heat)
   }
 }
 const art={spectralSword,legs,drawJointedLeg,backCape,closedCape,helm,sword,shield,armor,knight};
 return (ctx,mono=false)=>{g=ctx;copy=mono;return art}
})();
