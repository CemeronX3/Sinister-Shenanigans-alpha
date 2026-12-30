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
   const handY=-9.58-(side?Math.abs(drive)*1.04:drive*.72)-opening*(astral?.kind==='wave'?6.8:4.9)-lift*2.4-focus*1.92-rise*1.26;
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
   g.save();g.translate(dx,dy);
   if(m.side){g.translate(heel>0?1.3:-.96,0);g.rotate(heel);g.translate(heel>0?-1.3:.96,0)}
   const width=m.side?1.98:1.51;
   poly(ink,-1.32,0,-1.22,-1.92,.73,-1.92,1.08,-1.45,width,-.96,width,0);
   poly(near?'#373349':'#24233a',-1.02,-.53,-.96,-1.65,.58,-1.65,.94,-1.2,width-.24,-.86,width-.24,-.53);
   line(near?'#84809a':'#56556b',.18,.72,-1.38,width-.22,-.89);
   rect('#514e6b',-1.07,-.42,width+.9,.17);
   g.restore()
 }
 function cape(g,b,m){
   const {poly,line}=b;
   const w=m.side?2.17:3.53,x=m.chest;
   const wave=Math.sin(time*3.2-.42)*.31+m.sway*.46;
   const tail=wave-(m.side?4.55+2.05*m.weight:3.47)-1.78*m.opening-1.3*m.snap;
   const hem=-5.46+wave*.66+.45*m.weight-1.36*m.opening;
   if(m.back){
     const edge=-7.86+wave*.52;
     const dx=.66*m.sway+.39*wave;
     poly('#380e25',x-w-.14,-17.89,x+w+.14,-17.89,dx+w+.86,edge-.6,dx+.1,edge+.25,dx-w-.69,edge-.25);
     poly('#951933',x-w,-17.62,x+w,-17.62,dx+w+.54,edge-.84,dx,edge-.08,dx-w-.42,edge-.52);
     poly('#bb243b',x-w+.2,-17.3,x-.48,-16.4,dx-1.3,edge-.38,dx-w-.2,edge-.79);
     poly('#65132c',x+1.05,-16.74,x+w,-17.34,dx+w+.45,edge-.92,dx+1.83,edge-.49);
     line('#eb5550',.22,x-w+.08,-17.24,dx-w-.26,edge-.68,dx,edge-.17);
     line('#4c1129',.29,x-w,-17.51,x,-16.12,x+w,-17.51);
     return
   }
   const left=-w+tail;
   poly('#3b0f26',x-w,-17.8,x+w-.4,-17.8,1.62,hem-.8,left+1.8,hem+.76,left-.1,hem-.67,left+1.6,hem-3.3);
   poly('#98162e',x-w+.13,-17.58,x+w-.84,-17.38,1.2,hem-1.05,left+1.87,hem+.41,left+.23,hem-.68);
   poly('#d12a40',x-w+.09,-17.39,left+2.78,hem-1.87,left+.36,hem-.69);
   poly('#631128',x-w+.4,-16.6,-.9,hem-.79,left+2.54,hem+.14);
   line('#e6474e',.21,x-w+.06,-17.1,left+.22,hem-.72,left+1.82,hem+.33)
 }
 function coat(g,b,m){
   const {line,poly,rect,gem,oval}=b;
   const {level,opening:o,side,back,chest:x,hx}=m;
   const w=side?2.19:3.54;
   const cloth=level===1?'#222132':'#292344',rim=level===1?'#555068':'#60547d';
   const l=hx-w,r=hx+w;
   const hem=level>1?-6.56:-8.36;
   poly(ink,x-w-.23,-17.84,x-1.38,-18.14,x+1.38,-18.14,x+w+.21,-17.84,r-.11,-12,r+.27,hem,r-1.63,hem-.4,r-1.81,-8.61,l+1.81,-8.61,l+1.63,hem-.4,l-.27,hem,l+.11,-12);
   poly(cloth,x-w+.03,-17.64,x+w-.06,-17.64,r-.47,-12.27,r-.08,hem-.38,r-1.32,hem-.63,r-1.61,-8.97,l+1.61,-8.97,l+1.3,hem-.63,l+.06,hem-.38,l+.46,-12.27);
   poly('#17162a',x+w-.08,-17.64,r-1.37,-15.27,r-1.88,-9.1,r-1.27,hem-.71,r-.11,hem-.45,r-.47,-12.28);
   line(rim,.18,x-w+.34,-17.22,l+.67,-12.25,l+.29,hem-.7);
   if(!back){
     const mid=x+(side?1.48:0),slot=side ? .69:1.24;
     const bottom=hx+(side?1.21:0);
     poly('#aeaac7',mid-slot,-17.79,mid+slot,-17.79,bottom+slot*.8,-10.07,bottom,-9.73,bottom-slot*.8,-10.07);
     poly(ice,mid-slot,-17.77,mid+slot*.45,-17.77,bottom+.24,-10.39,bottom-slot*.8,-10.07);
     for(const s of [-1,1]){
       if(side&&s===1)continue;
       poly(rim,mid+slot*s,-17.71,mid+(slot+1.01)*s,-17.74,mid+(slot+.55)*s,-16.57,mid+(slot+1.1)*s,-16.47,bottom+s*slot,-12.71);
       line('#101020',.23,mid+slot*s,-17.48,bottom+slot*.93*s,-12.71)
     }
     if(level>1){
       const c='#6dab27';
       line(c,.4,mid-.59,-16.92,mid+.59,-15.67,mid+.59,-16.92,mid-.59,-15.67);
       line(leaf,.24,mid-.49,-16.87,mid+.52,-15.88);
     }
     if(level===3){
       line(ink,1.11,x-w,-17.64,mid,-17.17,x+w,-17.64);
       line(leaf,.53,x-w,-17.64,mid,-17.17,x+w,-17.64);
       gem('#386718',mid,-14.93,.99,1.27);gem(leaf,mid,-14.93,.73,.96);
       gem('#f8ffb0',mid-.1,-15.19,.29,.39)
     }
   }else{
     line(rim,.22,x-w+.29,-17.2,x,-16.23,x+w-.21,-17.2);
     line('#151324',.28,x,-16.16,hx,-9.76);
     if(level===3)cape(g,b,m)
   }
   if(level>1){
     for(const s of [-1,1]){
       rect(leaf,x+(w-.55)*s-.26,-17.42,.52,.54);
       if(!back||level!==3)rect(s===1?'#81c73e':leaf,hx+(w-.82)*s-.23,s===1?-10.21:-12.55,.47,.54)
     }
   }
   if(o){
     for(const s of [-1,1]){
       poly('#24374e',x+s*(w+.18),-15.9,x+s*(w+1.44),-18.73,x+s*(w-.5),-17.67,x+s*(w-.88),-16.69);
       line(leaf,.35,x+s*(w+1.44),-18.73,x+s*(w-.5),-17.67);
       line('#72b1d8',.3,hx+s*(w-.45),-15.1,hx+s*(w-1.1),-12.63)
     }
     line(leaf,.45,l+.3,-9.36,hx,-8.96,r-.3,-9.36);
     if(!back){
       const mx=x+(side?1.53:0);
       for(const s of [-1,1]){
         const dx=mx+s*(.18+1.41*o);
         line('#182944',.73,dx,-16.17,dx+s*.51,-15.77,dx+s*.51,-14.23,dx,-13.83);
         line('#95eaff',.21,dx,-16.17,dx+s*.51,-15.77,dx+s*.51,-14.23)
       }
       oval('#40c9ff49',mx,-15,3.21*o);gem('#52caff',mx,-15,1.72*o,2.28*o);
       gem('#ecffff',mx,-15,1.25*o,1.8*o);gem('#80d9ff',mx,-14.73,.38*o,.67*o)
     }
   }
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
   if(level>1){
     rect(ink,jx-.61,jy-.61,1.22,1.22);
     rect(leaf,jx-.38,jy-.38,.76,.76)
   }
   g.save();g.translate(hx,hy);g.rotate(Math.atan2(hy-jy,hx-jx)-Math.PI/2);
   rect(ink,-1.12,-1.98,2.24,1.36);
   rect('#514d68',-.92,-1.74,1.84,.54);
   if(level>1)rect(leaf,-.89,-1.16,1.78,.25);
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
   if(m.level>1)rect(leaf,-.54,3.72,1.08,.32);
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
   if(level===3&&!m.back){g.save();g.translate(0,m.bob);cape(g,b,m);g.restore()}
   leg(g,b,m,first?a:z,false);leg(g,b,m,first?z:a,true);
   g.translate(0,m.bob);
   const staffArm=()=>{
     sleeve(g,b,m,true,resting);
     if(!resting)stave(g,b,m);
     const [x,y]=resting?[4.39,-9.89]:m.grip;
     glove(g,b,x,y,resting?0:m.angle-.18)
   };
   const farArm=()=>{sleeve(g,b,m,false,resting);glove(g,b,...m.free,-.07+.14*m.sway)};
   if(m.back||m.side)farArm();
   if(m.back)staffArm();
   coat(g,b,m);
   if(!m.back&&!m.side)farArm();
   if(!m.back)staffArm();
   mask(g,b,m,charged);
   g.restore()
 }
 return {draw,pose,origin,update,release}
})();
