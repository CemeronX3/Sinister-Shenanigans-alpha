// Void — local units start at the soles. The staff, cast origins and sight
// all use the same pose, including the frames when a foot leaves the floor.
const voidArt=(()=>{
 const TAU=Math.PI*2;
 const mix=(a,b,k)=>a+(b-a)*k;
 const clip=x=>Math.min(1,Math.max(0,x));
 function ease(t){t=clip(t);return t*t*(3-2*t)}
 function pulse(t,peak,end){return ease(t/peak)*(1-ease((t-peak)/(end-peak)))}
 function release(kind,held=0,power=0){P.voidMotion={kind,t:0,held,power}}
 function update(dt){
   const anim=P.voidMotion;
   if(anim&&(anim.t+=dt)>.43)P.voidMotion=null;
 }
 function pose(level,view,face,stride,moving,cast,hero,astral){
   const side=view==='side',back=view==='back',sign=side?(face<0?-1:1):back?-1:1;
   const weight=astral?0:hero?.voidStride??Number(moving);
   const drive=Math.cos(stride-.21)*weight;
   const beat=stride, sway=Math.sin(beat)*weight, rhythm=Math.sin(beat*2-.55)*weight;
   const breath=Math.sin(time*2.9)*(1-weight);
   const opening=astral?.opening||0, rise=astral?.cast||0;
   const anim=hero?.voidMotion||(!hero&&cast>0?{kind:'orb',t:.35-cast,held:0}:null);
   const elapsed=anim?.t||0,orb=anim?.kind==='orb',star=anim?.kind==='star',laser=anim?.kind==='laser';
   const fading=1-ease((elapsed-.12)/.25);
   const hold=hero?.voidCharge?.held||0;
   const wind=ease(hold/VOID_TAP)*(1-ease((hold-VOID_TAP)/.18));
   const focus=Math.max(ease((hold-.10)/.32),laser?ease((anim.held-.1)/.32)*fading:0);
   const power=Math.max(clip((hold-VOID_TAP)/(VOID_MAX_CHARGE-VOID_TAP)),laser?anim.power*fading:0);
   const kick=laser?pulse(elapsed,.048,.34)*(.68+.32*anim.power):0;
   const snap=(orb||star)?(.56+.44*ease(elapsed/.065))*(1-ease((elapsed-.068)/.30)):0;
   const lift=(orb ? .63:star?1:0)*snap;
   const follow=(orb||star)?pulse(elapsed,.15,.4):0;
   const bob=breath*.115+(.22*rhythm-.16*weight)+.34*focus-.59*lift+.35*kick;
   const hx=side?weight*.21:-.19*sway;
   const lean=(side ? .48*weight:-.08*sway)+.27*wind+.54*focus-.93*kick+.45*snap-.26*rise;
   const chest=hx+lean;
   const head=hx+lean*1.1+(side ? .08:0);
   const headY=-24.4-.07*breath-.06*rhythm+.24*focus-.24*kick;
   const eye=[head+(side?(level===3?2.83:sign<0?1.96:1.58):level===3?1.58:1.67),headY+2.57];
   const hang=1-Math.max(snap,focus,opening);
   const shoulder=[chest+(side ? .02:3.19),-16.73];
   const gx=chest+(side?5.25:6.68)-drive*.71*hang+1.74*snap-.7*wind-.53*focus+opening*.41;
   const gy=-11.92+.26*breath+.28*Math.sin(beat-.55)*weight*hang-3.78*lift-1.52*wind-1.06*focus-3.25*opening-.78*rise;
   const angle=.319+(side ? .083:.008)+.084*Math.sin(beat-.72)*weight*hang+.024*breath-.15*wind+
     (star?-.54:.22)*snap+.42*follow-.13*focus+.18*kick-.24*opening+(astral?.kind==='orb' ? .59:.2)*rise;
   const grip=[gx,gy], tip=[gx+7.74*Math.sin(angle),gy-7.74*Math.cos(angle)];
   const handX=chest+(side?-.45+3.11*drive:-4.22-.18*sway)-(side?1.66:2.66)*(opening+lift*.69+focus*.38);
   const handY=-9.58-(side?Math.abs(drive)*1.04:drive*.72)-opening*(4.9+(astral?.kind==='wave'?1.9*rise:0))-lift*2.4-focus*1.92-rise*1.26;
   return {side,back,sign,level,bob,head,headY,eye,grip,tip,angle,shoulder,chest,hx,free:[handX,handY],
     weight,sway,beat,breath,wind,snap,follow,star,laser,kick,focus,power,lift,opening,rise,t:elapsed};
 }
 function origin(part){
   const m=pose(save.voidLv,P.view,P.face,P.walk,P.moving,P.thrust,P);
   const [x,y]=m[part];
   return {x:P.x+WS*x*m.sign,y:P.y+14+WS*(y+m.bob)};
 }
 const ink='#090917',ice='#f2efff',leaf='#a4ef50';
 function paint(g){
   function line(c,w,...pts){
     g.beginPath();g.moveTo(pts[0],pts[1]);
     for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
     g.strokeStyle=c;g.lineWidth=w;g.stroke()
   }
   function poly(c,...pts){
     g.beginPath();g.moveTo(pts[0],pts[1]);
     for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
     g.closePath();g.fillStyle=c;g.fill()
   }
   function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
   function oval(c,x,y,r,q=r){
     g.beginPath();g.ellipse(x,y,r,q,0,0,TAU);g.fillStyle=c;g.fill()
   }
   function gem(c,x,y,w,h){poly(c,x-w,y,x,y-h,x+w,y,x,y+h)}
   return {line,poly,rect,oval,gem};
 }
 // The foot travels backwards at a steady rate while it carries the weight.
 // On the return it rolls off the toe, then drops heel first for the next step.
 function foot(m,s){
   const {beat,weight:w,side,back,opening:o}=m;
   const t=((beat/TAU+(s===1?0:.5))%1+1)%1;
   const plant=t<.54, u=clip((t-.54)/.46);
   const reach=(plant?1-2*t/.54:2*ease(u)-1)*w;
   const lift=Math.sin(u*Math.PI)*w*(1+.23*Math.sin(u*TAU));
   const heel=w*(plant?-.09*(1-ease(t/.075))+.32*ease((t-.43)/.11):.32*(1-ease(u))-.165*ease(u));
   const dx=side?reach*3.35-o*(s===1?1.65:-.24):s*(1.58+.25*lift+.94*o);
   const depth=back?-reach:reach;
   const dy=-(side?1.82:1.52)*lift+(side?0:.44*depth)-o*(1.22+.35*s+.15*Math.sin(time*4+s));
   return {s,dx,dy,depth,heel,lift};
 }
 function leg(g,b,m,f,near){
   const {s,dx,dy,depth,heel,lift}=f;
   const {line,rect,poly}=b;
   const sx=m.hx+(m.side ? .18*s:s*1.47),sy=-9.15+m.bob;
   const kx=mix(sx,dx,.49)+(m.side ? .32+1.63*lift+.53*m.opening:s*(.12+lift*.08));
   const ky=mix(sy,dy-.79,.52)-(m.side ? .12:.55*depth);
   const color=near?'#27263d':'#19192e',shine=near?'#44435e':'#302e47';
   line(ink,2.39,sx,sy,kx,ky,dx,dy-.62);
   line(color,1.87,sx,sy,kx,ky,dx,dy-.82);
   line(shine,.27,sx-.66,sy,kx-.65,ky,dx-.65,dy-1.44);
   line(ink,.24,kx-.83,ky-.11,kx+.75,ky+.14);
   g.save();g.translate(kx,ky);g.rotate(Math.atan2(dy-ky,dx-kx)-Math.PI/2);
   const boot=Math.max(1.84,Math.hypot(dy-ky,dx-kx)-1.34);
   poly(ink,-1.34,.31,1.33,.31,1.05,boot,-1.12,boot);
   poly(near?'#39304e':'#261d3d',-1.08,.52,1.09,.52,.8,boot,-.85,boot);
   line(m.level===1?'#80719e':bronze,.2,-1.14,.71,0,1,1.14,.71);
   g.restore();
   g.save();g.translate(dx,dy);
   if(m.side){g.translate(heel>0?1.3:-.96,0);g.rotate(heel);g.translate(heel>0?-1.3:.96,0)}
   const width=m.side?1.98:1.51;
   poly(ink,-1.32,0,-1.22,-1.92,.73,-1.92,1.08,-1.45,width,-.96,width,0);
   poly(near?'#373349':'#24233a',-1.02,-.53,-.96,-1.65,.58,-1.65,.94,-1.2,width-.24,-.86,width-.24,-.53);
   line(near?'#84809a':'#56556b',.18,.72,-1.38,width-.22,-.89);
   rect('#514e6b',-1.07,-.42,width+.9,.17);
   line(m.level===1?'#afa5d5':gold,.23,-1,-1.35,.37,-1.21,.76,-1.48);
   g.restore()
 }
 // Five-point appliqué. Its folds are drawn at sprite scale as solid facets.
 const gold='#ffd45e',bronze='#b67636';
 function star(g,x,y,r,rot=0){
   g.save();g.translate(x,y);g.rotate(rot);g.scale(r,r);
   g.lineJoin='miter';g.miterLimit=5;
   g.beginPath();
   for(let i=0;i<10;i++){
     const a=Math.PI*i/5-Math.PI*.5,rad=i%2?.441:1;
     g[i?'lineTo':'moveTo'](Math.cos(a)*rad,Math.sin(a)*rad)
   }
   g.closePath();g.strokeStyle='#201429';g.lineWidth=.215;g.stroke();g.fillStyle=gold;g.fill();
   for(let i=0;i<5;i++){
     g.fillStyle=i===0||i===4?'#fff8bc':'#fff198';
     g.beginPath();g.moveTo(0,0);g.lineTo(-.259,-.357);g.lineTo(0,-1);g.fill();
     g.fillStyle=i===1||i===2?'#d28c32':'#efa637';
     g.beginPath();g.moveTo(0,0);g.lineTo(0,-1);g.lineTo(.259,-.357);g.fill();
     g.rotate(TAU/5)
   }
   g.restore()
 }
 // Wide stand collar behind the face, not part of the head.
 function collar(g,b,m){
   const {line,poly}=b,{chest:x,side,level}=m;
   const high=level===1?-18.91:level===2?-19.95:-20.04;
   const edge=(side?3.12:4.23)+(level>1?.61:0);
   for(const s of side?[-1]:[-1,1]){
     g.save();g.translate(x,0);g.scale(s,1);
     poly(ink,.15,-17.53,edge,high,edge-.48,-17.51,2.46,-15.98);
     poly(level===3?'#c41d40':'#53416f',1.21,-17.69,edge-.36,high+.45,edge-.78,-17.6,2.46,-16.32);
     line(level===1?'#bab2da':gold,.21,2.42,-17.96,edge-.36,high+.45,edge-.69,-17.88);
     g.restore()
   }
 }
 function coat(g,b,m){
   const {line,poly,rect,gem,oval}=b;
   const {level,opening:o,side,back,chest:x,hx}=m;
   const w=side?2.23:3.53;
   const hem=level===1?-7.1:level===2?-5.13:-5.48;
   const mid=x+(side?1.48:0),cx=hx+(side?1.16:0);
   const fabric=level===1?'#302d46':'#34254e';
   // Long cutaways open out below a tapered waist.
   for(const s of [-1,1]){
     if(side&&s===1)continue;
     const fan=side?1.29+.52*m.weight:.68;
     g.save();g.translate(hx,0);g.scale(s,1);
     const outer=w+fan,low=hem+.11*m.sway*s;
     poly(ink,.08,-11.81,w-.41,-12.58,outer+.39,low+.5,outer-1.42,low-.49,.61,-8.15);
     poly(fabric,.63,-11.72,w-.65,-12.27,outer+.03,low-.1,outer-1.29,low-.8,.83,-8.5);
     poly('#171429',.64,-11.7,w-1.05,-10.53,outer-1.24,low-.82,.8,-8.5);
     if(level===3){
       // The red lining stays inside the existing split tails.
       poly('#8e1637',1.11,-9.9,w-.83,-10.58,outer-.28,low-.65,outer-1.23,low-.89,.91,-8.55);
       poly('#cd2240',w-.83,-10.58,outer-.28,low-.65,outer-1.12,low-1.06);
     }
     line(level===1?'#9c8ec0':gold,.19,w-.77,-11.7,outer-.31,low-.73,outer-1.34,low-1.39);

     g.restore()
   }
   poly(ink,x-w-.33,-17.43,x-1.51,-18.47,x+1.52,-18.47,x+w+.36,-17.47,hx+w-.4,-11.82,hx+w-.02,-9.38,cx+.94,-8.31,cx,-8.97,hx-w+.38,-8.24,hx-w+.5,-11.62);
   poly(fabric,x-w+.08,-17.26,x+w-.03,-17.29,hx+w-.84,-11.64,hx+w-.38,-9.64,cx+.96,-8.69,cx,-9.31,hx-w+.78,-8.66,hx-w+.8,-11.83);
   poly('#171527',x+w-.12,-17.4,hx+w-.72,-11.49,hx+w-.38,-9.62,cx+.91,-8.65,cx-.71,-9.62,cx+.38,-11.04);
   if(!back){
     const slot=side?.77:1.65;
     // White folded cravat and tapered ivory waistcoat.
     poly('#a69ac8',mid-slot,-17.79,mid+slot,-17.79,cx+.82,-11.8,cx-.12,-10.28,cx-.91,-11.8);
     poly('#fff8e8',mid-slot,-17.81,mid+slot*.69,-17.77,cx-.07,-11.98,cx-.48,-11.52,cx-.89,-11.96);
     for(const s of [-1,1]){
       if(side&&s===1)continue;
       const lapel=level===1?'#594d73':'#65488b';
       poly(lapel,mid+slot*s,-17.56,mid+(slot+1.22)*s,-17.2,mid+(slot+.7)*s,-16.15,mid+(slot+1.27)*s,-15.83,cx+s*.55,-11.94);
       line(level===1?'#c7bfe1':bronze,.2,mid+slot*s,-17.42,cx+s*.55,-11.94);
     }
     // Belt and pointed hem.
     line(ink,.84,hx-w+.52,-11.42,cx,-11.11,hx+w-.59,-11.45);
     line('#645572',.19,hx-w+.54,-11.57,cx,-11.27,hx+w-.57,-11.6);
     gem(ink,cx,-11.21,.85,.66);gem('#c1b2d5',cx,-11.21,.57,.34);
     line('#83779f',.21,hx-w+.68,-9.2,cx,-9.85,cx+.92,-9.16)
   }else{
     line('#675b84',.25,x-w+.44,-16.8,x,-15.09,x+w-.44,-16.8);
     line(ink,.27,x,-15.31,hx,-9.22)
   }
   if(level===1){
     if(back)star(g,x,-15.37,1.54);
     else{
       poly('#a595c1',mid-1.46,-17.85,mid+1.42,-17.85,mid+.66,-16.45,mid-.79,-16.3);
       poly(ice,mid-1.4,-17.78,mid+.91,-17.78,mid+.33,-16.72,mid-.77,-16.4);
       star(g,mid+(side?.14:0),-16.16,side?.91:1.24)
     }
   }

 }
 // Two short shoulders leave the shirt and the elbow joints visible.
 function shoulderStars(g,b,m){
   const {poly,line,gem}=b,{side,back,level,chest:x}=m;
   if(level<2)return;
   const red=level===3;
   const dark=red?'#790e32':'#35244f',fold=red?'#ad1739':'#543879';
   const main=red?'#d4213e':'#72489b',light=red?'#fa4a4c':'#9168bf';
   const trim=red?'#ffdb6c':'#e4b75f';
   g.save();g.translate(x,0);
   if(!side){
     for(const s of [-1,1]){
       g.save();g.scale(s,1);
       // Turned collar running from the neck to the brooch.
       poly(ink,-.12,-18.32,2.57,-18.43,3.4,-17.54,1.9,-15.82,.12,-14.94);
       poly(dark,0,-18.06,2.45,-18.2,3.02,-17.51,1.76,-16.12,0,-15.35);
       poly(main,.04,-17.92,2.59,-18.12,1.83,-17.18,.04,-15.95);
       line(trim,.16,.68,-15.79,1.98,-16.6,2.42,-17.51);
       // Each star is pinned directly to its shoulder panel.
       poly(ink,1.48,-17.73,2.67,-18.45,4.19,-18.09,4.85,-17.03,4.94,-15.41,3.81,-14.74,2.02,-15.36);
       poly(dark,1.82,-17.58,2.72,-18.16,4.01,-17.84,4.56,-16.97,4.63,-15.57,3.8,-15.06,2.27,-15.56);
       poly(main,1.82,-17.58,2.72,-18.16,4.01,-17.84,4.56,-16.97,4.54,-16.03,3.71,-15.62,2.25,-16.1);
       poly(light,1.82,-17.58,2.72,-18.16,4.01,-17.84,4.27,-17.42,2.94,-17.68,2.04,-17.07);
       poly(fold,3.71,-15.62,4.29,-17.4,4.56,-16.97,4.54,-16.03);
       line(trim,.18,2.27,-15.92,3.76,-15.45,4.58,-15.88);
       star(g,3.29,-16.78,1.01,.082);
       g.restore()
     }
   }else{
     poly(ink,-2.87,-17.82,-.99,-18.53,2.25,-18.16,2.93,-16.39,1.66,-15.29,-1.39,-15.65);
     poly(dark,-2.45,-17.66,-.93,-18.23,2.08,-17.96,2.66,-16.47,1.56,-15.56,-1.2,-15.96);
     poly(dark,1.02,-17.3,2.42,-17.39,2.33,-15.34,.65,-15.45);
     poly(main,-.49,-18.14,1.97,-17.95,2.28,-17.34,1.45,-16.83);
     poly(ink,-2.41,-17.73,-.89,-18.35,.67,-18.02,1.48,-16.94,1.4,-15.44,-.21,-14.76,-2.33,-15.54);
     poly(dark,-2.12,-17.54,-.84,-18.03,.54,-17.76,1.18,-16.83,1.12,-15.65,-.22,-15.1,-2.04,-15.76);
     poly(main,-2.12,-17.54,-.84,-18.03,.54,-17.76,1.18,-16.83,1.12,-16.1,-.22,-15.62,-2.04,-16.18);
     poly(light,-2.12,-17.54,-.84,-18.03,.54,-17.76,.91,-17.25,-.77,-17.54,-2.06,-17);
     line(trim,.18,-2.04,-16.02,-.22,-15.46,1.11,-15.95);
     star(g,-.4,-16.6,1.11,.038)
   }
   if(!back){
     // Present the clasp edge-on in profile.
     g.save();g.translate(side?2.13:0,-16.24);g.scale(side?.58:1,1);
     if(red){
       gem(ink,0,0,1.32,1.77);gem(gold,0,0,1.01,1.44);
       gem('#344125',0,0,.8,1.13);gem(leaf,0,0,.59,.88);
       poly('#f3ffba',0,-.88,-.59,0,0,.25);
       poly('#6ab646',0,.25,.59,0,0,.88);
       if(m.opening){
         g.save();g.globalAlpha*=m.opening;
         b.oval('#5ee8ff52',0,0,1.92);
         gem('#0d2449',0,0,1.58,2.06);gem('#79e5ff',0,0,1.29,1.78);
         gem('#2396ed',0,0,1.08,1.48);
         poly('#afefff',-1.08,0,0,-1.48,0,.4);
         gem('#ffffff',0,0,.68+.2*m.rise,1.11+.2*m.rise);
         g.restore()
       }
     }else{
       gem(ink,0,0,.83,1.12);gem(ice,0,0,.54,.78);
       poly('#ac90d7',.54,0,0,.78,-.54,0,0,.2)
     }
     g.restore()
   }else if(red){
     poly(main,-1,-17.91,1,-17.91,.62,-17.34,-.62,-17.34);
     // The orbital insignia is sewn onto the back of the jacket.
     poly(ink,-2.14,-17.65,2.14,-17.65,2,-15.68,0,-14.66,-2,-15.68);
     poly(fold,-1.86,-17.4,1.86,-17.4,1.72,-15.86,0,-15.03,-1.72,-15.86);
     poly(main,-1.86,-17.4,1.86,-17.4,0,-16.09);
     g.save();g.translate(0,-14.28);g.rotate(-.45);
     g.beginPath();g.ellipse(0,0,2.23,.66,0,0,TAU);
     g.strokeStyle=m.opening?'#9cffff':trim;g.lineWidth=m.opening?.25:.15;g.stroke();g.restore();
     star(g,0,-14.28,1.64)
   }else{
     gem(ink,0,-16,.7,.97);gem(ice,0,-16,.4,.71)
   }
   g.restore()
 }
 function sleeve(g,b,m,weapon,resting){
   const {line,poly,rect}=b;
   const {side,level}=m;
   const [sx,sy]=weapon?m.shoulder:[m.chest-(side ? .49:3.17),-16.73];
   const [hx,hy]=weapon?resting?[4.39,-9.89]:m.grip:m.free;
   const dx=hx-sx,dy=hy-sy,len=Math.max(.01,Math.hypot(dx,dy));
   const bend=weapon?1:side ? .86:.48+.37*m.lift;
   const curve=bend*Math.min(2.68,Math.sqrt(Math.max(.01,3.9**2-len*len*.25)));
   const jx=mix(sx,hx,.51)-dy/len*curve,jy=mix(sy,hy,.51)+dx/len*curve;
   const c=level===1?'#292637':'#342e4f';
   line(ink,2.43,sx,sy,jx,jy,hx,hy);
   line(c,1.88,sx,sy,jx,jy,hx,hy);
   line('#57546b',.26,sx-.65,sy,jx-.58,jy,hx-.59,hy);
   poly(ink,sx-1.21,sy+.38,sx-.82,sy-1.12,sx+.8,sy-1.16,sx+1.33,sy+.28,sx+.23,sy+.73);
   poly('#46415a',sx-1,sy+.2,sx-.65,sy-.86,sx+.64,sy-.88,sx+1.03,sy+.08,sx+.21,sy+.47);
   line('#858099',.18,sx-.94,sy+.06,sx-.6,sy-.77,sx+.56,sy-.8);

   g.save();g.translate(hx,hy);g.rotate(Math.atan2(hy-jy,hx-jx)-Math.PI/2);
   poly(ink,-1.07,-2.74,.99,-2.74,1.39,-.74,-1.46,-.74);
   poly(level===1?'#554968':'#493161',-.89,-2.52,.84,-2.52,1.06,-1.02,-1.12,-1.02);
   line(level>1?gold:ice,.28,-1.1,-1.4,0,-1.19,1.06,-1.41);
   if(level>1)line('#a684c5',.2,-.87,-2.31,.91,-2.31);
   g.restore()
 }
 function glove(g,b,x,y,angle){
   g.save();g.translate(x,y);g.rotate(angle);
   b.poly(ink,-1.04,-.8,-.65,-1.05,.88,-.99,1.08,.58,.52,1,-.81,.95);
   b.rect('#353248',-.74,-.71,1.33,1.08);b.rect('#524f68',-.68,-.74,1.35,.24);
   b.rect('#171526',-.57,-.33,1.22,.17);
   g.restore()
 }
 function stave(g,b,m){
   const {line,poly,rect,oval,gem}=b;
   const [x,y]=m.tip;
   const intensity=Math.max(m.wind,.48*m.focus,m.snap,m.opening*.47,m.rise);
   const pearl=m.opening?'#a5ecff':ice;
   g.save();g.translate(x,y);g.rotate(m.angle);
   const h=17.71;
   rect(ink,-.53,1.61,1.06,h-1);
   rect('#74748c',-.36,1.69,.72,h-1.35);rect('#c2bfdb',-.32,1.86,.23,h-1.61);
   poly('#514f68',-.49,h-.45,.49,h-.45,.33,h+.46,0,h+1.11,-.33,h+.46);
   rect(pearl,-.46,h-.43,.92,.39);
   rect(ink,-.72,2.41,1.44,1.62);rect('#9895bc',-.57,2.68,1.14,.84);
   rect(pearl,-.58,2.7,1.16,.32);
   if(m.level>1){
     for(let sign of [-1,1]){
       g.save();g.scale(sign,1);
       poly(ink,.2,4.81,.19,3.16,2.02,2.22,2.98,1.32,2.32,3.33,.7,4.73);
       poly(bronze,.39,4.53,.35,3.4,2.09,2.52,2.53,2.07,2.12,3.26,.64,4.39);
       poly(gold,.38,3.4,2.09,2.52,2.53,2.07,1.84,3.02,.38,3.86);
       g.restore()
     }
     if(m.level===3){
       for(let s of [-1,1]){
         g.save();g.scale(s,1);
         poly(ink,1.43,3.94,2.17,2.45,3.42,1.15,3.09,3.18,1.84,4.02);
         poly(gold,1.83,3.57,2.29,2.62,3.11,1.85,2.88,3,1.95,3.66);
         g.restore()
       }
       gem(ink,0,3.76,1.31,1.81);gem(gold,0,3.76,1.02,1.41);
       gem('#541331',0,3.76,.74,1.02);gem('#ff3d4b',0,3.76,.54,.81);gem('#ffdad5',-.12,3.51,.19,.32)
     }else star(g,0,3.84,1.14);
   }
   for(const v of [6.29,9.15])rect('#c4bfe0',-.52,v,1.04,.32);
   g.rotate(-m.angle);g.rotate(.02*Math.sin(time*2)+.46*m.wind+m.snap*(m.star?-1.24:.74)+m.follow*.3);
   if(intensity>.02){
     g.save();g.globalAlpha*=intensity;
     oval(m.opening?'#59cbff2c':'#b49aff29',0,0,4.13);
     oval(m.opening?'#59cbff4e':'#b49aff3f',0,0,2.34);
     if(m.snap>0){
       const k=clip(m.t/.32),count=m.star?4:2;
       g.rotate(k*1.4);
       for(let i=0;i<count;i++){
         const a=TAU*i/count;
         g.beginPath();g.arc(0,0,3.34+1.81*k,a,a+(1-k)*Math.PI/count*1.35);
         g.strokeStyle='#eadcff';g.lineWidth=.09+.17*(1-k);g.stroke()
       }
       g.rotate(-k*1.4)
     }
     for(let n=0;n<4;n++){
       const a=n*Math.PI/2+time*2.3,r=3.98+.56*m.snap;
       gem('#f5e7ff',r*Math.cos(a),r*Math.sin(a),.18,.46)
     }
     g.restore()
   }
   // A bevel on the underside leaves the original white spiral legible at 55 px.
   g.beginPath();
   for(let i=0;i<=40;i++){
     const angle=.73+i/40*Math.PI*3.32,r=3.03-2.58*i/40;
     g[i?'lineTo':'moveTo'](r*Math.cos(angle),r*Math.sin(angle))
   }
   g.lineCap='butt';g.lineWidth=1.22;g.strokeStyle='#343148';g.stroke();
   g.lineWidth=.9;g.strokeStyle='#9994b5';g.stroke();
   g.lineWidth=.69;g.strokeStyle=intensity>.4?'#ffffff':pearl;
   g.stroke();
   gem(m.opening?'#84faff':'#c8abff',0,0,.42+.58*intensity,.61+.64*intensity);
   gem('#fff',0,0,.22+.28*intensity,.37+.35*intensity);
   g.restore()
 }
 function mask(g,b,m,charged){
   const {rect,line,poly,gem,oval}=b;
   const {side,back,head:x,headY:y,sign}=m;
   const l=x-(side?2.34:3.07),r=x+(side?2.74:3.07),bt=y+6.28;
   const [ax,ay]=m.eye;
   poly(ink,l,y+.18,l+.32,y-.17,r-.27,y-.17,r+.14,y+.18,r+.14,bt-.42,r-.23,bt,l+.27,bt,l-.13,bt-.46);
   rect('#161422',l+.19,y+.34,r-l-.34,5.63);
   poly('#28223a',l+.17,y+.27,r-.21,y+.27,l+.17,bt-1.16);
   poly('#090915',r-.16,y+2.21,r-.15,bt-.29,l+.63,bt-.29);
   if(m.level>=2){
     line('#d59b52',.18,l+.2,bt-1.32,l+.68,bt-.67,l+1.37,bt-.67);
     if(!side)line('#d59b52',.18,r-.17,bt-1.32,r-.68,bt-.67,r-1.32,bt-.67)
   }
   poly('#2b2a3d',l+.08,y+.22,l+.42,y+.01,r-.24,y+.01,r-.07,y+.42,l+.57,y+.64,l+.57,bt-.5,l+.08,bt-.74);
   line('#636275',.19,l+.13,y+1.25,l+.18,y+.37,l+.5,y+.08,r-.22,y+.08);
   line('#343241',.17,l+.4,bt-.4,r-.31,bt-.4,r-.08,bt-.69);
   const glare=Math.max(charged?1:0,m.focus*.51+m.power*.49,m.kick);
   const warm=glare>.79?'#fff5e9':'#ff2442';
   if(m.level===3){
     if(!back){
       const a=y+1.19;
       rect('#0a0816',l-.37,a-.19,r-l+.82,3.12);
       rect('#5b586d',l-.27,a,r-l+.59,2.73);
       rect('#a7a3b7',l-.12,a+.06,r-l+.28,.23);
       if(side){
         rect('#37334c',l+.1,a+.41,3.14,2.04);
         rect('#79788e',l+.43,a+.56,1.32,1.78);
         rect('#aaa8bd',l+.63,a+.74,.39,1.22);
       }
       const left=side?x+1.08:l+.22;
       rect('#321325',left-.13,ay-.8,r-left+.24,1.63);
       rect(warm,left,ay-.57,r-left+.07,1.14);
       rect(glare>.66?'#fff':'#ff927a',left+.14,ay-.47,r-left-.11,.27);
     }else{
       rect('#302d44',l+.33,ay-.42,r-l-.66,.84);
       rect('#111222',x-1.17,ay-.24,2.34,.48)
     }
     for(const edge of side?[l-.22]:[l-.44,r+.47]){
       rect(ink,edge-.55,ay-1.76,1.1,3.54);rect('#aa1832',edge-.34,ay-1.52,.68,3.05);
       rect('#ff4352',edge-.34,ay-1.52,.4,2.61)
     }
   }else if(!back){
     if(!side||sign>0){
       const a=x+(side?1.58:-1.51);
       rect(ice,a-.96,ay-.71,1.92,.49);rect(ice,a-.32,ay-.29,.64,1.39)
     }
     if(!side||sign<0){
       rect(ink,ax-1.16,ay-1.74,2.31,3.47);
       rect('#605e76',ax-1.01,ay-1.54,2.02,3.05);
       rect('#a7a5b8',ax-.95,ay-1.52,1.87,.22);
       rect('#28132a',ax-.63,ay-1.25,1.2,2.51);
       rect(warm,ax-.38,ay-1.1,.76,2.2);
       rect(glare>.69?'#fff':'#ff9082',ax-.31,ay-.99,.33,1.71)
     }
   }else{
     rect('#262537',l+.83,bt-1.47,r-l-1.66,.65);
     for(let v=-1;v<2;v++)rect('#131321',x+v*.84-.23,bt-1.36,.46,.44)
   }
   if(side){
     poly(ink,l-.23,ay-1.07,l+.7,ay-1.33,l+1.46,ay-.56,l+1.46,ay+.7,l+.81,ay+1.35,l-.23,ay+1.12);
     poly('#39304a',l,ay-.94,l+.59,ay-1.05,l+1.2,ay-.49,l+1.2,ay+.52,l+.68,ay+1.07,l,ay+.91);
     line(m.level===3?'#ff455f':'#aca8c2',.27,l+.35,ay-.46,l+.64,ay+.42)
   }
   if(!back)rect('#d9d5e1',x+(side?1.35:-.99),y+4.87,side?1.16:1.98,.24);
   if(glare>.015){
     g.save();g.globalAlpha*=glare;oval('#ff314944',ax,ay,2.69);oval('#ff334b69',ax,ay,1.65);
     gem('#ff4b57',ax,ay,2.1+glare,1.01);gem('#fff0ec',ax,ay,1.19,.37+.75*glare);
     line('#ffb0a3',.16,ax-3*glare,ay,ax+3*glare,ay);
     g.restore()
   }
 }
 function draw(g,x,y,scale,level,view,face,stride,moving,cast,charged,resting=false,hero=null,astral=null){
   const m=pose(level,view,face,stride,moving,cast,hero,astral);
   const b=paint(g), a=foot(m,-1),z=foot(m,1);
   const first=m.side||a.depth<=z.depth;
   g.save();g.translate(x,y);g.scale(m.sign*scale,scale);
   g.lineJoin='bevel';g.lineCap='round';
   if(!astral){
     b.oval('#08091aaa',0,.03,5.62,1.33);
     for(const f of [a,z])b.oval('#060817a0',f.dx,.05,1.78-.4*f.lift,.41-.21*f.lift)
   }
   leg(g,b,m,first?a:z,false);leg(g,b,m,first?z:a,true);
   g.translate(0,m.bob);
   const staffArm=()=>{
     sleeve(g,b,m,true,resting);
     if(!resting)stave(g,b,m);
     const [x,y]=resting?[4.39,-9.89]:m.grip;
     glove(g,b,x,y,resting?0:m.angle-.18)
   };
   const farArm=()=>{sleeve(g,b,m,false,resting);glove(g,b,...m.free,-.07+.14*m.sway)};
   collar(g,b,m);
   if(m.back||m.side)farArm();
   if(m.back)staffArm();
   coat(g,b,m);
   if(!m.back&&!m.side)farArm();
   if(!m.back)staffArm();
   shoulderStars(g,b,m);
   mask(g,b,m,charged);
   g.restore()
 }
 return {draw,pose,origin,update,release,desk:{paint,collar,coat,sleeve,stave,glove,shoulderStars,mask}}
})();
