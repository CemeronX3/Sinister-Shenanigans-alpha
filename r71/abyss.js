
// R71. Shared vector models for the Depths and Debug bosses.
const abyssArt=(()=>{
 const K='#050719',W='#fffaff',ice='#cceaff',lime='#adff61';
 const {cos:C,sin:S,PI}=Math;
 function kit(g,hit=false){
   g.lineJoin='round';g.lineCap='round';
   function path(a){
     g.beginPath();g.moveTo(a[0],a[1]);
     for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
   }
   function p(c,a,d=K,w=2){
     path(a);g.closePath();g.fillStyle=hit?W:c;g.fill();
     if(d){g.lineWidth=w;g.strokeStyle=d;g.stroke()}
   }
   const f=(c,...a)=>p(c,a,null);
   function l(c,w,...a){path(a);g.strokeStyle=hit?W:c;g.lineWidth=w;g.stroke()}
   function glow(x,y,r,c){
     let v=g.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00');
     g.fillStyle=v;g.fillRect(x-r,y-r,2*r,2*r)
   }
   function both(fn){for(const s of [-1,1]){g.save();g.scale(s,1);fn(s);g.restore()}}
   function shine(x,y,w,h,c=W){
     f(c,x-w,y,x-w*.18,y-h*.15,x,y-h,x+w*.18,y-h*.15,x+w,y,x+w*.18,y+h*.15,x,y+h,x-w*.18,y+h*.15)
   }
   return {g,p,f,l,glow,both,shine}
 }
 // Each row of suckers, scales and luminous ridges travels on the arm's
 // quadratic centreline. Distances are local, so bent limbs do not shear.
 function arm(q,t,x,y,m,n,X,Y,seed,fight,charge=0){
   const {g,p,f,l,glow,shine}=q;
   const flip=fight?-1:X<0?-1:1;
   function pt(u,v){
     const a=1-u,b=2*u*a,c=u*u,dx=(m-x)*a+(X-m)*u,dy=(n-y)*a+(Y-n)*u,k=flip*v/(Math.sqrt(dx*dx+dy*dy)||1);
     return [a*a*x+b*m+c*X-dy*k,a*a*y+b*n+c*Y+dx*k]
   }
   const r=u=>fight?19-10*u:18.5-12*u;
   const strip=[],ridge=[],rim=[],under=[];
   for(let j=0;j<=12;j++){
      let u=j/12,v=r(u);
      strip.push(...pt(u,-v));ridge.push(...pt(u,-v*.75));rim.push(...pt(u,-v*.88));under.push(...pt(u,v*.56))
   }
   for(let j=12;j>=0;j--){
      let u=j/12,v=r(u);
      strip.push(...pt(u,v));ridge.push(...pt(u,v*.27));under.push(...pt(u,v*.85))
   }
   p('#191c46',strip,K,3.8);
   p('#34447b',ridge,null);p('#594277',under,null);l('#82d2f3',1.15,...rim);
   // Chevron plates, opalescent underbelly, soft sequential bioluminescence.
   const count=fight?5:7;
   for(let j=0;j<count;j++){
      const a=j/count,b=(j+1)/count,h=(a+b)*.5,v=r(h),u=b-.017;
      const pulse=S(t*3.3+seed-j*.94);
      f(j%2?'#233265':'#202654',...pt(a,-v*.15),...pt(h,-v*.63),...pt(u,-v*.67),...pt(b,v*.23),...pt(h,v*.53),...pt(a,v*.29));
      f('#647ab4',...pt(a,-v*.66),...pt(u,-v*.9),...pt(h,-v*.5));
      l('#0d1036',1.35,...pt(u,-v*.83),...pt(b,v*.16),...pt(u,v*.65));
      p(charge>.63?'#fff3aa':pulse>.25?lime:'#55d789',[...pt(a+.012,-.03*v),...pt(h,-v*.37),...pt(u,-v*.24),...pt(b-.012,.02*v),...pt(h,.18*v)],'#081e35',1);
      if(pulse>.25)l('#faffdd',.88,...pt(h,-.24*v),...pt(u,-.15*v));
      f('#cdacf6',...pt(a+.025,v*.58),...pt(u,v*.54),...pt(h,v*.8));
      if(j===2||j===4){
        p('#33426c',[...pt(a,-.8*v),...pt(b+.067,-1.46*v),...pt(b,-v*.71)],K,1.6);
        l('#96dcec',1,...pt(a+.013,-.87*v),...pt(b+.043,-1.36*v))
      }
   }
   g.save();g.translate(X,Y);g.rotate(Math.atan2(Y-n,X-m));g.scale(fight?1.12:.92,(fight?1.12:.92)*flip);
   const hot=charge>.6;
   p('#171d3e',[-11,-4,-6,-10,3,-10,12,-5,24,2,9,2,1,9,-8,6],K,2.8);
   f('#596fa2',-8,-5,-5,-9,2,-9,9,-5,-1,-5,-5,-2);
   f(hot?'#ff8552':'#98ed91',0,-8,9,-5,24,2,9,-1);
   f('#d8fffe',1,-8,8,-6,21,.5,10,-4);
   p(hot?'#ff7049':lime,[-6,0,-1,-4,5,-2,1,4],'#081128',1.3);
   f(W,-3,-1,-1,-3,1,-1);
   if(hot)glow(3,-1,19,'#ff542189');
   g.restore()
 }
 function striker(g,e,m,n,x,y,windup,slammed){
   const q=kit(g,e.flash>0),{p,f}=q;
   // Slot four rises at the same position as the boss. Curl this one down
   // under the chin to keep the laser's origin visible during the third wave.
   const central=e.rig&&e.rig.phase===3&&Math.abs(e.y-e.rig.y-30)<1;
   g.save();g.translate(0,27);g.scale(1,.28);
   g.beginPath();g.arc(0,0,24,0,PI*2);g.fillStyle='#060b2c';g.fill();g.strokeStyle='#6573bf';g.lineWidth=2.6;g.stroke();
   for(let i=0;i<3;i++){
     g.beginPath();g.arc(0,0,24+(e.t*29+i*9)%20,.4+i*2.2,2+i*2.2);g.strokeStyle='#7fdfe5b5';g.lineWidth=1.6;g.stroke()
   }
   g.restore();
   if(central){
     arm(q,e.t,0,10,50+S(e.t)*6,8+windup*18,54+x*.18,72+S(e.t*1.3)*6-windup*18,2,true,windup);
     g.save();g.translate(0,8);g.scale(.92,.83)
   }else arm(q,e.t,0,27,m,n,x,y,2,true,windup);
   p('#1b234f',[-21,-3,0,-22,21,-3,17,18,0,27,-17,18],K,2.4);
   f('#5f72b2',-19,-3,0,-20,-8,-3,-14,11);
   p(slammed?'#ff775a':windup>.15?'#ffb74b':lime,[0,-12,12,0,0,19,-12,0],K,2.2);
   f('#fcffd7',0,-8,5,0,0,11,-5,0);
   if(central)g.restore()
 }
 function kraken(g,e,rise,z){
   const q=kit(g,e.flash>0),{p,f,l,both,glow,shine}=q,t=e.t;
   g.save();if(z===null)g.translate(0,-12);
   // The six original limbs still reach the same points. Bend the midsections
   // in opposing directions so the surrounding negative space stays open.
   for(let [deg,len,seed] of [[202,220,1.4],[-22,220,3.3],[48,215,.7],[132,215,4.2],[158,195,0],[22,195,2.1]]){
     const a=deg*PI/180+(z===null?0:.075*S(z*4+seed)),s=S(a),c=C(a),sway=S(t*1.3+seed)*18;
     const x=c*len*(.66+.34*rise)+s*sway*.7,y=30+s*len*(z!==null&&s>.65?.48:.62)+sway*1.03;
     const fin=s<0?-52:s>.65?37:-28;
     arm(q,t,c*26,22+s*14,c*len*.5+s*sway*.45,24+s*len*.45+fin+sway*1.31,x,y,seed,false)
   }
   // Siphon fins curl downwards and frame the contact point beneath the eye.
   both(d=>{
     const v=S(t*2+d)*4;
     p('#252153',[10,21,40,27,30,48,34+v,72,22,65,13,42],K,3);
     f('#7965b2',21,45,29,50,33+v,70,26,59);
     p('#3d4384',[14,12,33,-18,56,-26,49,-11,60,-12,46,3,49,10,32,20],K,2.9);
     f('#868ee1',26,2,34,-15,53,-23,40,-10);
     f('#b6efdb',30,-3,34,-15,53,-23,39,-15);
     l('#918add',1.8,34,8,51,-5);
     p('#191b46',[22,12,43,1,42,27,29,42,15,38],K,2.6);
     f('#6957a6',31,14,41,5,39,25,28,38);
     f('#8aeeb1',35,15,39,7,37,21,33,27);
     p('#2c3163',[0,65,9,34,30,33,22,54],K,2.5);
     f('#a894e3',3,61,16,49,27,36,19,52)
   });
   // Tall faceted mantle. One central keel, folded side vanes and a live lens.
   p('#171844',[0,-104,20,-56,29,-36,36,1,0,24,-36,1,-29,-36,-20,-56],K,3.8);
   f('#33387a',0,-100,-17,-55,-30,-23,-11,-28,0,-16);
   f('#535fab',0,-98,-16,-52,-18,-32,-7,-51);
   f('#99cfec',0,-100,-8,-65,-18,-46);
   f('#292056',0,-94,15,-43,10,-22,0,-11);
   f('#54579c',7,-70,27,-32,21,-14,19,-37);
   both(d=>{
     l(d<0?'#d4ffae':'#83df84',2.4,0,-102,19,-55,27,-32,30,-16);
     p('#242352',[12,-22,39,-49,33,-22,42,-32,36,-4,20,4],K,2.2);
     f(d<0?'#a7b2e5':'#7261ae',13,-21,37,-46,27,-17);
     f('#7aeabd',32,-23,41,-31,33,-11,28,-7);
     f('#5678b4',4,-18,19,-32,11,-13);
     l('#91f3ba',1.8,5,-15,21,-34)
   });
   p('#0b163e',[0,-84,8,-37,0,-15,-8,-37],K,1.6);
   f('#3caa82',0,-79,5,-37,0,-20,-5,-37);
   f('#dcff99',0,-79,0,-23,-5,-37);
   f('#f4ffd8',-2,-42,0,-55,2,-42,0,-27);
   glow(0,-33,18,'#86ff5f62');
   // Optical chamber, the eye opens in sync with the splash intro.
   p('#333060',[-34,-4,-22,-16,0,-22,22,-16,34,-4,31,28,17,44,0,53,-17,44,-31,28],K,3.4);
   both(d=>{
     f(d<0?'#9292cd':'#5956a4',1,-19,21,-14,32,-3,22,2);
     l(lime,2.3,1,-19,21,-14,32,-3,30,17);
     f('#6a60a8',28,16,26,31,5,48,13,37);
     l('#7be795',1.8,27,27,16,40,0,50)
   });
   p('#100b2b',[-28,11,-20,-5,-5,-12,5,-12,20,-5,28,11,21,32,0,45,-21,32],'#080c23',2);
   g.save();g.translate(0,14);g.scale(1,.08+.92*rise);
   const a=.5+.5*S(t*4);
   p('#501da5',[-25,0,-14,-17,0,-22,14,-17,25,0,14,17,0,25,-14,17],'#7654cf',1.5);
   f('#9854ed',-23,0,-14,-16,0,-19,10,-15,-4,18,-16,11);
   f('#bf8cff',-21,-1,-13,-14,0,-19,-7,-10);
   f('#763ddb',-8,17,22,0,13,15,0,22);
   glow(0,0,33+4*a,'#ee69ffba');
   p('#220947',[0,-21,10,0,0,23,-10,0],'#efbfff',1.3);
   f('#cd7eff',0,-17,6,0,0,17,-6,0);
   shine(0,0,7+a*3,14+a*3);shine(-12,-10,4,4.8);g.restore();g.restore()
 }
 // False Creator. Keep the broken cursor, hexagonal gaze, folded tie and gloves.
 // The glyph is shared with both collar shards, the summoned towers and darts.
 function pointer(q,x,y,a,scale,trim,shadow=false){
   const {g,p,f,l}=q;
   g.save();g.translate(x,y);g.rotate(a);g.scale(scale,scale);
   p(shadow?'#101531':'#303350',[-11,-8,12,0,-11,8,-5,0],K,2.2);
   p('#101127',[-9.8,-7,10,0,-9.8,7,-4,0],trim,.96);
   f(shadow?'#423a76':'#919ecb',-8,-5.5,7,0,-3,-1);
   f(shadow?'#242455':'#566097',-8,5.5,-3,1,7,0);
   f(trim,-4,0,-1,-1.8,3,0,-1,1.8);g.restore()
 }
 function dart(g,x,y,a,scale=1,alpha=1){
   g.save();g.globalAlpha=Math.max(0,Math.min(1,alpha??1));
   pointer(kit(g),x,y,a,scale,W);g.restore()
 }
 function tower(g,t){
   const q=kit(g),{p,f,l,both,glow}=q;
   p('#11132f',[-27,0,27,0,27,260,-27,260],K,4);
   both(s=>{
     f(s<0?'#353c70':'#262a55',13,13,26,0,26,257,17,243);
     l(s<0?'#9fa8ef':'#5861b1',1.65,25,15,25,230);
     for(const y of [25,97,169]){
       p('#161939',[8,y,25,y-16,24,y+45,8,y+64],K,2);
       f('#51517c',10,y+2,23,y-12,14,y+35);
       l('#7e91fc',1.9,12,y+49,22,y+38)
     }
     p('#33395d',[3,250,25,226,34,239,39,260,4,260],K,3);
     f('#697699',8,255,24,233,19,251);
     p('#afb4d3',[5,6,6,-14,47,-14,39,5,25,15],K,3);
     f(W,12,-11,42,-11,22,-4,7,-2)
   });
   f('#4269ff',0,4,5,18,0,246,-5,18);
   for(let i=0;i<5;i++){
     let y=245-(t*55+50*i)%247;
     f('#ddf8ff',0,y-24,2,y,0,y+5,-2,y)
   }
   const y=-52-5*S(t*1.4);
   p('#363960',[0,-20,15,-8,0,12,-15,-8],K,3);
   f('#70ccff',0,-16,9,-7,0,5,-9,-7);
   glow(0,y+8,57,'#5765ffa8');pointer(q,0,y,-PI/2,3.06,W);
   noise(q,t,1,0,34,182,5)
 }
 // Chromatic breakup stays registered to each part, never obscuring the eye.
 function noise(q,t,k,x,y,length,count){
   const {g}=q,frame=Math.floor(t*9);
   const c=['#4e79ff','#ff415f','#cdfc64','#9bfaff','#ffb7e4'];
   for(let j=0;j<count;j++){
     const phase=Math.floor((frame+j*7+k)/2)*41+j*13+19*k;
     if(S(phase)>.41)continue;
     const u=x+5*S(phase*4),v=y+length*(.5+.5*S(.27*phase)),w=5+4*(1+C(phase));
     g.fillStyle=c[Math.abs(phase)%5];g.fillRect(u-w*.5,v,w,1.65);
     g.fillStyle='#f9f6ff';g.fillRect(u+w*.5+2,v-1,2,1.1);
     if(j%2===0){g.fillStyle='#0c102a';g.fillRect(u-w*.7,v+2,w*.86,2)}
   }
 }
 function creator(g,x,y,b,t,rev,px,py){
   const hot=!rev&&b.phase===2,fl=b.flash>0,bob=S(t*1.6)*2,scale=rev?.92:.82;
   const edge=hot?'#ff915f':rev?'#ff4c6b':'#cadcff',glint=hot?'#ffe1b8':'#eff7ff';
   const light=hot?'#ff4c42':rev?'#e83260':'#4e83ff',deep=hot?'#952135':rev?'#78154a':'#253fab';
   const cloth=hot?'#3d1728':rev?'#161932':'#24233a',fold=hot?'#612637':rev?'#343265':'#414266',shade=hot?'#1d0c1b':'#100f23';
   const pale=hot?'#c26a68':rev?'#6866ac':'#787eaa',bright=hot?'#ffbb85':rev?'#a6a0ed':'#c7d4ff';
   const pulse=.5+.5*S(3.7*t);
   g.save();g.translate(x,y+bob);g.scale(scale,scale);
   const q=kit(g,fl),{p,f,l,shine,glow,both}=q;
   // Leg ridges and tailored shoes remain planted while the coat breathes.
   if(!rev)both(s=>{
      const lit=s<0?pale:fold;
      p('#16162b',[1,22,14,24,17,65,21,109,8,112,4,68],K,2.7);
      f('#2d2b48',4,46,13,32,15,62,8,68);
      f(lit,12,41,15,62,10,51);
      f('#09091a',6,64,16,60,12,69);
      f(fold,9,70,16,65,18,103,14,101);
      l(lit,1,16,69,19,102);
      p('#13162d',[7,104,20,102,23,109,34,114,37,120,13,120,6,115],K,2.4);
      f(fold,9,106,19,104,21,109,27,112,14,112);
      f(pale,20,109,32,115,24,115);
      l(pale,1.2,14,118,33,118);
      noise(q,t,s*8,16,56,44,3)
   });
   if(rev){
      // A corrupted half-body terminating in dripping shards and dislocated pixels.
      for(let j=-2;j<=2;j++){
        const u=6*j,h=64+S(j*2.42)*14+S(t*2.36+j*3)*4,d=S(t*2.1+j)*3;
        p('#14122f',[u-5,16,u+4,17,u+4,48,u+d,h,u-3,55],K,1.4);
        f(j%2?'#44417f':'#302967',u-3,25,u+2,35,u+d,h,u-2,49);
        f(j===1?light:pale,u-1,h-13,u+1,h-6,u+d,h);
        const yy=h+2+(t*16+7*j+42)%18;
        f(j===-1?edge:fold,u+d,yy,u+d+2,yy+3,u+d,yy+6,u+d-2,yy+3)
      }
      noise(q,t,12,2,48,25,6)
   }
   // Shoulders and segmented forearms keep the original (44,-8) elbow anchor.
   both(s=>{
     const outside=s<0?bright:pale;
     if(rev){g.translate(21,-52);g.rotate(-.22);g.translate(-21,52)}
     p(cloth,[14,-46,27,-58,35,-52,52,-13,50,-7,39,-3],K,2.55);
     f(fold,27,-50,33,-48,49,-15,42,-17);
     f(shade,18,-45,25,-41,42,-16,37,-13);
     l(s<0?pale:fold,1.15,33,-49,48,-16);
     p(fold,[11,-53,19,-63,33,-60,41,-44,32,-45,26,-37],K,2.65);
     f(cloth,21,-56,34,-54,40,-45,31,-47,26,-39);
     f(outside,20,-61,32,-58,36,-51,30,-55,23,-55);
     l(s<0?ice:bright,.95,20,-61,32,-58);
     f(light,31,-40,38,-42,40,-38,33,-36);
     p('#131329',[35,-13,42,-18,50,-15,54,-8,50,0,41,2,35,-4],K,2);
     f(pale,38,-13,43,-16,50,-13,44,-13,37,-8);
     noise(q,t,22+s,38,-43,24,3);
     g.translate(44,-8);g.rotate(b.armRaise||0);g.translate(-44,8);
     p(cloth,[35,-5,45,-10,54,-5,45,28,41,54,23,51,30,22],K,2.5);
     f(fold,35,-2,45,-8,52,-5,46,10,41,14,34,10);
     f(shade,35,1,41,23,34,47,26,48,33,17);
     f(s<0?'#545782':fold,45,15,50,0,39,47,33,47);
     l(outside,1.25,46,-7,52,-4,47,17);
     l(K,1.55,34,10,42,16,49,12);
     l(pale,.95,35,12,42,18,48,15);
     l(light,1.5,46,20,41,40);
     noise(q,t,17+s,40,20,17,3);
     p('#13132a',[24,40,43,44,41,55,31,57,22,51],K,2);
     f(pale,25,41,42,44,40,47,24,44);
     f(light,27,46,33,47,35,51,28,50);
     // One corrupted glove on the revived version. Each fingertip flexes separately.
     g.translate(32,58);
     const lost=rev&&s<0,mid=lost?'#343764':'#c5c5dc',tip=lost?'#a761ae':W,tint=lost?'#1e1d43':'#777d9f';
     p(mid,[-9,-6,8,-3,8,10,-1,14,-9,9],K,1.8);
     f(tip,-7,-4,5,-2,2,2,-6,4);
     f(tint,-7,8,5,1,8,8,0,11);
     p(lost?light:mid,[6,0,11,3,14,10,12,12,5,6],K,1.2);
     for(let j=0;j<4;j++){
       const u=-6.6+j*4,angle=(j-1.5)*-.078+.076*S(2.6*t+j),len=[10,13,14,10][j];
       g.save();g.translate(u,9+S(j)*.8);g.rotate(angle);
       p(mid,[-1.9,0,1.8,-.3,2,len-3,.6,len,-1.7,len-2],K,1.12);
       f(tip,-1.3,.3,.5,.3,.9,len-4,-1,len-2);l(tint,1,-1.3,len*.44,1.5,len*.41);
       g.restore()
     }
     if(lost)noise(q,t,4,0,0,19,3)
   });
   // Split tailcoat, angular shoulders and a deliberately broken necktie.
   const breath=S(t*1.6);
   g.save();g.scale(1+.014*breath,1+.007*breath);
   p(cloth,[-14,-64,14,-64,28,-54,25,-30,19,-8,24,27,11,43,0,30,-11,43,-24,27,-19,-8,-25,-30,-28,-54],K,2.9);
   both(s=>{
      f(shade,13,-57,25,-51,22,-16,17,-4,22,26,12,39,1,29,5,13);
      f(fold,13,-19,18,4,20,21,12,36,4,28);
      f(cloth,12,-8,16,18,7,30,0,26);
      l(s<0?pale:fold,1.4,19,-11,23,24,13,37);
      l(K,3.3,9,10,19,6);
      l(pale,1.1,9,8.65,19,5);
      if(rev){
        f('#13122b',3,24,16,12,12,22,19,20,8,38);
        l(light,.83,17,9,11,17,13,17,9,23)
      }
   });
   if(!rev){
      p('#ccd2e8',[-13,-61,0,-56,13,-61,0,13],K,1.7);
      f(W,-10,-59,1,-53,0,10);
      p(light,[-6,-55,0,-60,6,-55,3,-48,-3,-48],K,1.7);
      p(deep,[-3,-48,3,-48,6,-32,2,-29,6,-26,0,-14,-6,-27],K,1.65);
      f(light,-2.2,-47,1,-47,1,-30,-4,-27);
      f('#d7eaff',-2,-47,-.5,-47,-1,-35,-3,-31);
      f(light,0,-15,-4,-25,3,-27);
      f(W,-3,-56,1,-58,4,-55,0,-55);
   }else{
      p('#0c0b22',[-10,-58,0,-54,12,-59,4,-25,0,20,-7,-21],K,1.6);
      f(deep,0,-54,8,-43,0,-18,-8,-42);
      f(light,0,-52,6,-43,0,-24,-3,-39);
      shine(0,-42,6,12);
      l('#ff6584',1.2,0,-23,-4,-14,0,-16,-2,-4);
      glow(0,-41,24,'#fd285f75')
   }
   both(s=>{
      p(fold,[8,-53,13,-65,28,-54,18,-43,23,-39,0,14],K,2.1);
      f(cloth,14,-61,24,-54,15,-42,19,-38,3,1,11,-42);
      f(s<0?pale:fold,14,-62,25,-54,18,-53,12,-43);
      l(s<0?bright:pale,1.1,13,-62,26,-54,17,-43);
      l(pale,1,17,-42,21,-38,5,-3);
      l(light,1.1,10,-38,3,-7);
      noise(q,t,s+28,20,-34,55,5)
   });
   p(pale,[0,13,3.4,17,0,21,-3.4,17],K,1.4);
   g.restore();
   p('#292a43',[-7,-90,7,-90,6,-65,0,-58,-6,-65],K,2.1);
   l(pale,1.8,-4,-82,-4,-66,0,-62);
   both(s=>{
     const fractured=rev&&s>0;
     pointer(q,19,-70,-1.05,1.2,fractured?pale:edge,fractured)
   });
   // Floating brackets orbit a hollow cursor. Eye centre matches cmEyePos.
   if(rev&&(b.atk==='eye'||b.atk==='orbs')){
     const sealY=(-(b.atk==='eye'?57:58)-bob)/scale;
     glow(0,sealY,23,'#ff4875ad');
     p(deep,[-7,sealY,0,sealY-8,7,sealY,0,sealY+8],edge,1.25);
     shine(0,sealY,7,9)
   }
   const glowColor=hot?'#ff463b':rev?'#ff4274':'#6793ff';
   const eyeY=-102.2;
   g.save();g.translate(0,eyeY);
   both(s=>{
     let delta=2.3*S(t*1.9+s*.6);
     g.translate(delta*.55,delta);
     l(pale,1.1,18,-18,25,-11,25,-3);
     l(edge,1.35,26,-2,26,5);
     p(light,[26,6,29,10,26,14,23,10],K,1.25);
     f(ice,26,7.5,27.7,10,26,11.7,24.8,10)
   });
   p('#3c4261',[0,-33,22,27,0,15,-22,27],K,3);
   f('#9ca8cb',0,-31,-20,24,-10,6);
   f('#575e8d',0,-31,20,24,6,4);
   f(K,0,-24,17,20,0,11,-17,20);
   l(rev?'#ff4766':glint,2.05,-19,22,0,-29,19,22,0,12,-19,22);
   l(rev?'#c0396b':'#8daaff',.82,-15,16,0,-21,8,-1);
   f(light,0,-24,3,-14,0,-10,-3,-14);
   p('#242040',[-13,-5,0,-14,13,-5,13,7,0,15,-13,7],K,2.3);
   p('#110f25',[-10.7,-5.1,0,-11,10.7,-5.1,10.7,5.4,0,12,-10.7,5.4],rev?'#ff6884':W,1.35);
   f(deep,-9,-4,0,-9,9,-4,9,4,0,10,-9,4);
   f('#120e28',-8,-2,0,-7,8,-3,8,4,0,8,-8,4);
   const v=g.getTransform().inverse().transformPoint({x:px,y:py}),a=Math.atan2(v.y,v.x),ex=3.1*C(a),ey=3.1*S(a);
   glow(ex,ey,18+pulse*4,glowColor+'b2');
   shine(ex,ey,8.9,10.6,hot?'#ff4b3c':glowColor);
   shine(ex,ey,7.2,8.3,hot?'#ffccb0':W);
   f(W,ex-1.6,ey,ex,ey-1.8,ex+1.6,ey,ex,ey+1.8);
   shine(-5,-4,1.5,2.1);
   noise(q,t,4,-13,7,12,2);noise(q,t,6,8,-20,6,1);
   g.restore();g.restore()
 }
 return {kraken,striker,creator,tower,dart}
})();
