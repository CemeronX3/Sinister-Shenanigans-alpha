// Senton / separate drawing rig. Units relative to the shoulder frame, angles in radians.
const senton=(()=>{
const I='#0a0a1b',S='#25243a',D='#161528',P='#46465c',W='#fffdf0',
Y='#d3f441',Y1='#fdff99',Y2='#8db422',Y3='#526119',L='#b9aeff',L1='#efedff',L2='#7261ce',C='#67faff',O='#ff6d1f',R='#ff3637';
const {sin,cos,PI,abs,max,min,hypot,atan2}=Math,TAU=PI*2,lerp=(a,b,k)=>a+(b-a)*k;
let g,ink,lev,c3,c2,c1,sid,back,mirror,cl,shade,hi,rim,trim,lit,deep,dt,act,heat,blast,charge,step,amt,unplugged;
function tr(x=0,y=0,r=0,a=1,b=1){g.save();g.translate(x,y);if(r)g.rotate(r);if(a!==1||b!==1)g.scale(a,b)}
function e(){g.restore()}
function poly(fill,q,w=ink,col=I){
 g.beginPath();g.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)g.lineTo(q[i],q[i+1]);g.closePath();
 if(fill){g.fillStyle=fill;g.fill()}if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
}
function f(c,...q){poly(c,q,0)}
function p(c,...q){poly(c,q)}
function l(c,w,...q){g.beginPath();g.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)g.lineTo(q[i],q[i+1]);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function o(c,x,y,r,w=0,b=I,v=r){g.beginPath();g.ellipse(x,y,r,v,0,0,TAU);if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=b;g.lineWidth=w;g.stroke()}}
function box(c,x,y,w,h,d=0,ln=ink,b=I){poly(c,[x+d,y,x+w-d,y,x+w,y+d,x+w,y+h-d,x+w-d,y+h,x+d,y+h,x,y+h-d,x,y+d],ln,b)}
function gem(c,x,y,w,h,ln=ink){poly(c,[x,y-h,x+w,y,x,y+h,x-w,y],ln)}
function grad(x,y,yy,...cols){let a=g.createLinearGradient(x,y,x,yy);cols.forEach((c,i)=>a.addColorStop(i/(cols.length-1),c));return a}
function glow(c,x,y,r,a){if(a<=0)return;let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,c);z.addColorStop(1,c+'00');g.save();g.globalAlpha*=min(1,a);o(z,x,y,r);e()}
function gleam(x,y,z,a=1){if(z<=0||a<=0)return;tr(x,y,0,z,z);g.globalAlpha*=min(1,a);f(W,0,-1.3,.14,-.14,1,0,.14,.14,0,1.3,-.14,.14,-1,0,-.14,-.14);e()}
function rivet(x,y,size,col,light,shadow){tr(x,y,0,size,size);gem(col,0,0,1,1,3/size);f(light,0,-.82,.81,0,.15,-.1,-.81,0);f(shadow,.79,0,0,.82,-.8,0,0,.28);gem(W,0,-.03,.26,.36,0);e()}
function optic(x,y,w,h,scope,col,base){
 tr(x,y);
 box('#121321',-w/2-2,-h/2-2,w+4,h+4,4.8,3);
 box(grad(0,-h/2,h/2,col,base),-w/2,-h/2,w,h,3,2.4,c3?(scope?'#ffeaca':Y1):'#6b6d8d');
 const b=-h*.5+2,d=-w/2+2;
 f('#ffffff95',d,b+2,d+2,b,d+w*.66,b,d,b+h*.56);
 f('#fffefa55',d,b+h*.65,d+w*.77,b,d+w*.92,b,d,b+h*.78);
 l('#ffffffb8',1.4,d+2,b,d+w*.66,b);
 l('#100e425e',2.5,-d,-b-6,-d,-b-1,-d-2,-b,d+2,-b);
 if(scope){
  tr(.7*sin(dt*1.7),.3*cos(dt*1.5));
  let radius=h*(.296+.02*cos(dt*3)-act*.036),a=c3?'#321e61':'#421426';
  o(c3?'#655acc66':'#ff4f43',0,0,radius,2.4,a);
  o(null,0,0,radius-2.3,.9,L1);
  for(let i=0;i<8;i++){let q=i%2;tr(0,0,PI*i/4);l(a,q?1.25:2.1,radius+(q?1.9:1),0,radius+(q?5.3:5.9),0);e()}
  gem('#fff9e9',0,0,3.2,3.8,0);e()
 }else{
  f('#fffef3e0',d+1,b+2,d+4,b+1,d+w*.39,b+1,d+1,b+h*.28);
  gleam(d+w*.63,b+h*.62,4,.4+.4*sin(dt*2))
 }
 e()
}
function sensor(q,z=1){
 tr(0,0,0,z,z);
 box(c3?shade:D,-13,-20,26,40,4,3.5);f(hi,-11,-16,-8,-19,9,-19,11,-15,-9,-15,-11,7);
 box(c3?cl:P,-11,-14,22,28,3,1.5);
 box(grad(0,-10,11,c3?L1:'#adffff',c3?L2:'#239ee6'),-8,-10,16,20,2,2.5);
 f('#fffdfaab',-6,-8,5,-8,-6,1);l(c3?Y:C,2.5,-5,15,5,15);e()
}
function head(){
 const bop=sin(2.45*dt),expand=act*3+charge*3;
 tr(0,-3+0.7*bop+.8*blast,.008*sin(dt*2)-.033*heat+.013*amt*sin(step));
 
 let cap=c3?'#ee1e34':'#3b394c',cap2=c3?'#a60d2b':'#171525';
 if(c3){
   tr(sid?-4:0,-113-expand,.006*bop,sid?.54:1,1);
   for(let q of [-1,1])box(P,q*25-4,7,8,19,1,3);
   box(shade,-41,-11,82,25,5);f(cl,-39,-6,-34,-10,33,-10,38,-6,38,7,-38,7);
   f('#ff9583',-36,-7,-33,-10,32,-10,36,-7);
   if(!back){
     box(grad(0,-6,8,L1,'#9c94fc'),-34,-5.5,68,13.5,1.7,2.5);
     f('#ffffffad',-32,-4,-5,-4,-15,5.5,-32,5.5);
     f('#ffffff92',-1,-4,5,-4,-5,5,-11,5);
     glow('#e4daff',0,0,63,.13+charge*.38+blast*.47);
     if(act>.05)l(W,1.8,-30,2,30,2)
   }else {box(D,-27,-6,54,14,2,1.6);for(let i=-2;i<=2;i++)l(i===0?L:Y,3,i*8-1,5,i*8+2,-3)}
   e()
 }
 if(unplugged&&!sid){
  for(let z of [-1,1]){
   tr(z*44,-75,0,z,1);box(D,-4,-12,10,24,2,2.8);l(C,2,2,-6,2,6);e()
  }
 }
 if(!sid&&!c1&&!unplugged){
  for(let s of [-1,1]){tr(s*(c3?66+expand:54),c3?-76:-79,0,s,1);box('#67657e',-31,-5,28,10,0,3);sensor(s,c3?1:.76);e()}
 }
 tr(sid?-2:0,0,0,sid?.94:1,1);
 // Head shell and lower jaw
 p(cap2,-44,-87,-35,-96,31,-96,44,-85,44,-19,33,-6,-31,-6,-44,-18);
 f(cap,-39,-88,-33,-94,30,-94,40,-85,40,-33,26,-15,-29,-15,-39,-24);
 f('#ffffff26',-39,-87,-33,-94,31,-94,36,-89,-25,-89,-36,-83);
 if(c1||c2){
   p('#454356',-46,-74,-41,-90,-20,-98,14,-99,38,-92,45,-80,45,-68,26,-72,3,-74,-20,-73,-43,-68);
   f('#686880',-37,-89,-19,-96,15,-97,34,-90,9,-93,-17,-92,-34,-86);
   f('#292639',-42,-77,-20,-82,12,-83,36,-80,43,-77,43,-70,17,-75,-17,-75,-42,-70);
   if(!sid&&!c2)for(let s of [-1,1]){tr(s*44,-59,0,s,1);box('#f1edf1',-5,-22,13,44,2,3);f('#a3a6c4',-4,12,6,5,6,20,-4,20);e()}
   if(!back){tr(sid?15:0,-82);f(c2?'#ffaa34':'#d1cee7',-8,-1,8,-1,5,2,-5,2);e()}
 }else{
   box('#bd0a27',-45,-87,90,26,3,3);
   f(cl,-43,-85,43,-85,43,-69,-43,-69);
   f(Y,-45,-80,45,-80,45,-70,-45,-70);
   f(Y1,-45,-80,45,-80,44,-77,-44,-77);
   if(!sid){
    f(Y,-6,-94,6,-94,6,-59,-6,-59);
    f(Y1,-6,-94,-3,-94,-3,-78,-6,-78);
    f(Y2,-6,-64,6,-64,6,-60,-6,-60);
   }
 }
 if(back){
   box(I,-30,-55,60,37,6,3);
   box(c3?shade:S,-26,-52,52,31,5,1);
   for(let i=-1;i<=1;i++)l('#0e101e',3.7,-17,-36+i*7,17,-36+i*7);
   l(c3?Y:C,2.5,-13,-45,4,-45);
   l(c3?Y2:'#999aae',3,-21,-12,21,-12)
 }else if(!sid){
   if(c3){
     for(let s of [-1,1]){tr(s*41,-30,0,s,1);
       p(Y2,-5,-7,13,2,10,19,4,23,3,7,-6,3);f(Y1,-2,-3,11,3,9,13,8,5,-3,1);e()}
     p('#a6d635',-42,-18,-26,-30,23,-30,42,-18,34,-5,-32,-5);
     f(Y1,-35,-19,-25,-27,22,-27,31,-20,23,-23,-23,-23);
     f('#72a82b',-37,-14,30,-14,39,-18,32,-8,-31,-8);
   }else{
     p('#282737',-33,-30,34,-30,30,-12,23,-7,-25,-7,-32,-12);
     
     
   }
   let h=c3?-45:-48;
   optic(-23,h,34,31,false,c3?'#e7e0ff':'#73fcff',c3?'#8171dc':'#2f96e2');
   optic(20,h,39,32,true,c3?'#e2d9ff':'#ff9c5a',c3?'#8376e6':'#f32135')
 }else{
   p(c3?Y2:S,7,-31,45,-29,44,-15,36,-7,10,-7,2,-16);
   
   let scope=mirror<0;
   optic(31,c3?-45:-48,28,31,scope,c3?'#e3ddff':scope?'#ffab62':'#96f9ff',c3?'#8a7be4':scope?'#e61a2e':'#279ded');
   if(c3){p(Y2,13,-36,14,-26,6,-21,4,-11,-3,-16,-3,-27);f(Y1,1,-26,11,-33,10,-29,0,-22)}
   if(c1){box('#dedff0',-32,-83,20,48,3);box('#777892',-28,-61,12,21,2,2);l(W,3,-27,-80,-27,-68)}
   else if(unplugged){box(shade,-31,-80,20,27,4,3);box(D,-26,-76,10,19,2,2);l(C,2,-21,-73,-21,-61)}
   else {tr(-20,-67,0,1.19,1.08);sensor(-1);e()}
   for(let i=0;i<2;i++)l('#0a0a19',2.4,-32,-26+i*5,-17,-26+i*5)
 }
 e();e()
}
function chest(){
 p(shade,-49,18,-38,0,-20,-5,20,-5,38,0,49,18,40,74,46,123,17,134,0,126,-17,134,-46,123,-40,74);
 f(cl,-46,20,-35,2,34,2,45,19,33,80,40,115,16,126,0,116,-16,126,-40,115,-33,80);
 for(let s of [-1,1]){
  tr(0,0,0,s,1);
  f(hi,26,7,39,13,41,25,34,60,35,25,24,15);
  f(shade,37,46,31,83,36,115,26,120,22,86);
  if(!c1)f(trim,8,115,39,104,40,109,13,120);
  e()
 }
 if(c1){
   if(!back){
    p('#eeeefc',-25,1,25,1,6,99,0,109,-6,99);
    f('#a9a6cb',-22,4,0,21,22,4,14,38,1,26,-16,39);
    p(S,-10,12,0,4,10,12,4,21,8,65,0,78,-8,65,-4,21);
    f('#5c5a76',-7,11,0,7,7,11,1,13,-4,46,-3,20);
   }else{l('#6c6980',2,0,27,0,110);l(I,3,-36,33,0,42,36,33)}
   for(let s of [-1,1]){
    tr(0,0,0,s,1);
    if(!back){poly('#343246',[20,-2,36,6,27,25,34,30,5,99,15,31],3);l('#78768b',2,19,7,17,34,9,77)}
    l('#737389',2.8,22,90,37,86);e()
   }
   if(!back){o('#9999ae',0,105,2.8);o('#b8bbd4',0,118,2.8);l('#d1e1fc',3,27,48,38,46)}
 }else if(c2){
  l('#773025',3,0,25,0,117);
  for(let i=0;i<3;i++){let y=30+i*23;
   f('#a72824',-34,y+3,-27,y-2,0,y+13,27,y-2,34,y+3,0,y+25);
   f('#fa3924',-33,y+1,-27,y-3,0,y+12,27,y-3,33,y+1,0,y+20);
   l('#ffb35f',1.8,-28,y-3,0,y+12,28,y-3)
  }
  if(!back){
   p(S,-31,3,31,3,0,59);p(Y,-25,9,25,9,0,54);
   f(L,-16,13,16,13,0,44);f(W,-15,13,0,13,0,39);f(L2,0,40,0,29,14,14)
  }else{box(S,-22,8,44,18,3,3);for(let i=-1;i<2;i++)l('#ffab4b',3,10*i-2,21,10*i+2,13)}
  box('#59222a',-40,92,80,15,2,3);box('#ffb132',-11,91,22,17,2,3);
  if(!back)l(D,4,-5,99,5,99);
 }else if(c3){
   for(let s of [-1,1]){
    tr(0,0,0,s,1);
    f('#8d0e24',1,85,27,117,34,115,9,79,41,79,41,70,12,70,32,16,21,16,0,65);
    f(trim,0,80,26,118,32,116,6,76,41,76,41,70,6,70,31,15,25,15,0,68);
    l(lit,1.7,13,51,27,14);
    l('#fff3a0',1.5,17,71,38,71);
    f(hi,5,108,13,106,8,96);
    e()
   }
   l(trim,5,0,82,0,124);
   if(!back){
    p('#860e22',-26,3,26,3,0,77);
    poly(Y,[-22,1,22,1,8,55,0,65,-8,55],2.4);
    f(lit,-19,4,19,4,0,17);
    poly(L,[-15,8,15,8,0,55],2.3,'#765082');
    f(L1,-13,9,0,10,0,46);
    f(L2,0,49,0,34,12,10);
    box(Y,-21,64,42,21,2,3);gem(Y1,0,74,20,20,3);
    rivet(0,74,14,L,W,L2);
    glow('#cfc0ff',0,74,36,.13+.23*charge);
    gleam(4,69,6,max(0,cos(dt*2)))
   }else{
    p('#971327',-29,4,29,4,22,36,0,55,-22,36);
    p(Y,-28,4,28,4,24,16,0,30,-24,16);
    box(D,-23,36,46,50,5);for(let i=0;i<3;i++){box('#53132d',-18,42+i*13,36,10,1,1.2);l(i<1+act*2?Y:R,4,-14,47+i*13,14,47+i*13)}
   }
 }
 p(back?shade:D,-30,-2,-23,-9,23,-9,31,-2,14,6,-14,6);
 if(!c1)l(trim,3,-26,-3,-12,2,12,2,26,-3);
}
function flank(){
 p(shade,-26,-1,19,-2,34,18,34,61,25,89,32,123,17,130,-36,127,-29,84,-38,29);
 f(cl,-21,1,16,1,31,21,30,63,23,81,26,117,13,122,-22,120,-16,59);
 p(shade,-27,61,-13,83,-18,120,-36-amt*5,129,-30,88);
 if(c1) {f('#f5f4ff',20,4,31,22,31,67,26,80,24,30);l(P,3,-31,35,-22,63,-22,77)}
 else {
  f(trim,-33,118,-12,110,27,108,28,114,-34,125);
  f(trim,18,2,32,17,34,48,20,32);
  if(c2){for(let i=0;i<3;i++)l('#cf2c1e',6,18,29+i*23,33,39+i*23);box(S,-26,90,55,13,2,3)}
  if(c3){f(L1,26,13,33,19,32,36);f(Y,-29,69,30,70,28,77,-28,76);l(Y,5,3,115,28,78);rivet(31,73,10,L,L1,L2)}

 }
 p(shade,-30,-4,-14,-10,21,-7,27,2,-12,8,-28,3);if(!c1)l(trim,3,-24,1,11,1)
}
function leg(s,bob,dash){
 let b=step+(s<0?PI:0),k=(sid?(.50*cos(b)+.5*(1-2*Math.acos(cos(b))/PI)):cos(b))*amt,lift=max(0,-sin(b))*amt,stride=sid?k:back?-k:k;
 let shoe=c2?'#edeefc':'#211f32',pant=c1?'#ebeaf8':'#222239',dark=c1?'#9898b3':'#141422';
 let hx=s*(sid?4:21),hy=-159+bob;
 let ax=sid?s*7+stride*43+dash*s*52:s*27+s*dash*13,
 ay=-15-(sid?lift*23:lift*12+(amt-stride)*6)-dash*(s<0?8:0);
 let kx=(hx+ax)/2+(sid?4+lift*24+amt*4:-1*s),ky=(hy+ay)/2-5-(sid?0:lift*7);
 let w=18;
 function segment(x,y,X,Y,width,end,isFoot){
   let h=hypot(Y-y,X-x);tr(x,y,atan2(-(X-x),Y-y));
   p(pant,-width,-4,width,-4,end,h+3,-end,h+3);
   f(dark,-width+2,-1,-5,-1,-9,h,1-end,h);
   f('#ffffff12',width-8,7,width-3,6,end-3,h-4,end-7,h-9);
   if(isFoot){
    {
     f(dark,2-width,0,width-2,0,end-3,8,1-end,20);
     if(c3||c2){
      box(c3?'#5f162c':'#542438',-end-1,h-18,end*2+2,21,1,3);
      f(c3?cl:O,1-end,h-16,end,h-16,end,h-7,1-end,h-7);
      l(c3?Y:'#ffb247',3,1-end,h-13,end-1,h-13)
     }
    }
   }
   e()
 }
 segment(hx,hy,kx,ky,w,w-1,false);segment(kx,ky,ax,ay,w-1,w-2,true);
 tr(ax,ay,sid?(.25*lift-.06*stride)*amt:s*.025,sid?1:s,1);
 let x=sid?34:20,v=18;
 p(shoe,-v,-8,13,-8,x,1,x,14,-v,14);
 f(c2?'#a1a4c3':'#111021',-v+2,5,x-2,5,x-2,12,-v+2,12);
 f(c2?W:'#636279',-v+2,-6,11,-6,x-4,1,9,-1,-v+2,-1);
 if(lev>1)l(c2?O:Y,2.5,1,7,x-4,7);
 e()
}
function pauldron(x,y,s){
 tr(x,y,-s*.04*amt*cos(step),s*(c3?1.1:1),1);
 if(c3){
   p('#76192b',-14,-14,17,-19,23,10,2,18,-16,11);
   p(grad(0,-18,11,Y1,'#c5f22e',Y2),-18,-10,12,-21,25,-16,28,3,17,11,-11,13,-18,6);
   f('#91b21c',-15,4,22,-6,25,2,15,8,-10,10);l(Y1,2.6,-12,-9,12,-17,20,-14);
   f('#fcffbd',-11,-4,8,-11,3,-5,-10,0);
   for(let i=0;i<3;i++){let x=5+i*6;l(i===1?Y:lit,3,x,11-i,x+2,19-i)}
 }else if(c2){
   p('#ad3620',-14,-10,11,-17,21,-11,23,7,-12,12);
   f('#ffaf26',-12,-8,10,-14,18,-8,20,-1,-12,5);l('#fff685',2.5,-9,-6,9,-12,15,-9);
   l('#dd361b',4,-1,0,19,-4)
 }else{
   p('#252438',-12,-6,1,-12,15,-6,18,6,-10,5);
   f('#555469',-8,-5,0,-9,12,-5,13,-2,-9,-3)
 }
 e()
}
function gauntlet(power){
 let t=charge,metal=c1?'#444157':c3?Y:'#ffca35',sh=c1?'#262032':c3?Y2:'#f3891f';
 let aperture=c1?'#47fc98':c3?'#c3b5ff':'#70eeff';
 let len=(c1?57:67)+t*6;if(!g)return len+4;
 tr();
 let w=c1?15:19;
 box('#211b30',3,-w+3,len-6,2*w-6,5);
 box('#443557',len-14,-w+1,14,2*w-2,3,3.5);
 box(aperture,len-5,-w+5,9,2*w-10,2,3);
 f(W,len-2,7-w,len+2,7-w,len+2,1,len-2,4);
 p(sh,2,4-w,12,-w-2,len-13,-w-2,len-9,-w+3,len-9,w-3,len-14,w+2,10,w+2,2,w-5);
 f(metal,5,5-w,13,1-w,len-13,1-w,len-11,w*.27,6,w*.27);
 f(c1?'#827e9b':'#fff9b4',9,4-w,14,0-w,len-14,0-w,len-14,5-w,17,4-w,9,9-w);
 {
  box(I,16,-7,len-34,14,2,2.2);
  for(let i=0;i<(c1?2:3);i++){let a=19+i*(len-38)/(c1?2:3);f(i>0&&power<.22*i?P:aperture,a,-4,a+6,-4,a+4,4,a-2,4)}
 }
 l(c1?'#7affbb':'#fff6bd',2,14,13-w,len-15,13-w);
 if(power>0)glow(aperture,len+4,0,34+power*21,.64*power);
 e();return len+4
}
function hand(){
 let w=14;
 box(S,0,-w,42,w*2,4);
 box(c1?'#eff1ff':cl,1,-w-1,26,2*w+2,2,3.5);
 f(c1?'#a1a1bf':shade,3,4,25,3,25,w-1,3,w-1);
 if(c3||c2 ){let y=c3?Y:'#e2f73e';box(y,6,-w-1,7,2*w+2,0,2.4);box(y,17,-w-1,7,2*w+2,0,2.4)}
 box('#201f33',27,-w,26,w*2,5,3.5);
 l('#55526a',2.8,34,-w+4,33,5,36,9);l(I,2.7,41,-w+1,41,5)
}
// Сентбастер. Независимое шасси, все узлы отрисовываются в координатах корпуса.
function sentbuster(opt){
 const {x,y,h,t=0,dir=0,move=0,walk=0,raise=0,aim=0,weapon=0,fire=0,charge=0,dash=0,tx,ty}=opt;
 const side=dir===1||dir===2,rear=dir===3,flip=dir===1?-1:1;
 const wine='#512138',red='#972f36',red2='#c14338',br='#742331',coal='#251728',metal='#453044',steel='#835968',night='#110f21',black='#090b18',
 gold='#ffad37',ember='#ff5527',hot='#ff7830',warm='#fff18a',cream='#fffcdc',ice='#72efff',azure='#478fd9',pink='#ff91e8',pearl='#ffe1ff',lilac='#ac87ec',berry='#91409a';
 let wave=weapon===2,load=wave?charge:0,release=wave?fire:0,shot=wave?0:fire,ready=wave?0:max(raise,charge,fire);
 let hum=.5+.5*sin(t*3.15),pump=load*(.91+.09*cos(t*20)),power=min(1,load+release);
 let gait=cos(walk),pulse=sin(walk),plant=Math.pow(abs(gait),7)*move,down=plant*5.6-abs(pulse)*2.8*move;
 const scale=h/504;
 let bodyX=side?(6*move+21*dash-shot*9):(-move*7*gait-shot*3),bodyY=-360+down+1.65*sin(t*2.25)+10*dash+6*load-5*release;
 const tilt=side?(.032*move+.134*dash-.052*shot+.038*load):.017*pulse*move-.02*shot;
 const ca=cos(tilt),sa=sin(tilt),at=(a,b)=>[x+scale*flip*(bodyX+ca*a-sa*b),y+scale*(bodyY+sa*a+ca*b)];
 const axis=(a,b)=>{
  let [xx,yy]=at(a,b);
  if(Number.isFinite(tx)&&Number.isFinite(ty)&&hypot(tx-xx,ty-yy)>scale*8)return atan2(ty-yy,(tx-xx)*flip)-tilt;
  return atan2(sin(aim),cos(aim)*flip)-tilt
 };
 const arc=(a,b,r)=>a+atan2(sin(b-a),cos(b-a))*r;
 const pair=fn=>{for(let s of [-1,1]){tr(0,0,0,s);fn(s);e()}};
 function strut(x,y,X,Y,width,color=gold){
  let d=hypot(X-x,Y-y);tr(x,y,atan2(Y-y,X-x));
  box(coal,-4,-width*.62,d+8,width*1.24,2,3);box(color,0,-width*.48,d,width*.96,1,2);
  f('#fff8ba',0,-width*.37,d,-width*.37,d*.87,-width*.07,0,-width*.07);
  for(let i of [0,d-6])box(metal,i,-width*.62,6,width*1.24,1,1.8);e()
 }
 function lamp(x,y,w,h,col=pink,low=berry,z=0){
  tr(x,y);box(night,-w/2-4,-h/2-4,w+8,h+8,6,3);
  box(grad(0,-h/2,h/2,pearl,col,low),-w/2,-h/2,w,h,min(4,h*.2),2);
  f('#fffaffad',-w*.42,-h*.34,w*.32,-h*.34,0,-h*.13,-w*.42,h*.13);
  l('#ffe6ff',1.8,-w*.36,-h*.36,w*.33,-h*.36);glow(col,0,0,max(w,h)*1.04,.12+.08*hum+z*.3);
  e()
 }
 function nut(x,y,r,hue=lilac){
  o(coal,x,y,r,3);o(hue,x,y,r*.68,1.8);o(pearl,x-1,y-1,r*.4);
  glow(hue,x,y,r*1.85,.2+.22*power)
 }
 function glass(x,y,w,h){
  tr(x,y);box(night,-w/2-4,-h/2-4,w+8,h+8,7,3.6);
  box(gold,-w/2-1.5,-h/2-1.5,w+3,h+3,4.8,2);
  let a=w/2-2,b=h/2-2;
  f(grad(0,-b,2,'#9effff','#35bce5'),-a,-b+3,3-a,-b,a-3,-b,a,3-b,a,3,-a,3);
  f('#ecfcffbc',2-a,2-b,4-a,1-b,0,1-b,-19,1,2-a,1);
  f('#c2faff79',7,1-b,15,1-b,0,1,-8,1);
  f('#ed4829',-a,2,a,2,a,b-4,a-4,b,4-a,b,-a,b-4);
  f('#ff9e46',-a,3,a,3,a,7,-a,7);
  l(night,2.5,-a,1.8,a,1.8);
  l('#edffff',2.6,4-a,3-b,a-4,3-b);
  let q=sin(t*1.7)*w*.35;
  gleam(q,-3,3+ready*2.8+power*4,.8);glow(ice,0,-6,w*.75,.11+.12*ready);
  e()
 }
 function helmet(){
  tr(side?13:0,-2+sin(t*2.25)*.9+.66*down,side?-.04*shot:.008*sin(t));
  // Split ranging modules on hydraulic mounts.
  function ear(x,y){
   tr(x,y);box(metal,-11,-21,22,42,5,3.8);
   lamp(0,-1,10,28,lilac,'#af67c3',power);e()
  }
  function beacon(x,y,w){
   tr(x,y-ready*2.4-power*4.6);
   for(let a of [-1,1])box(metal,a*w*.29-4,3,8,19,1,2.7);
   box(wine,-w*.5-4,-10,w+8,22,4.5,4);
   lamp(0,-2,w-4,11,lilac,berry,ready*.6+power);
   e()
  }
  if(side)beacon(5,-130,43);else pair(()=>beacon(29,-130,45));
  p('#441d30',-56,-96,-44,-114,40,-114,55,-99,54,-45,36,-25,-32,-25,-55,-46);
  f(red,-52,-95,-42,-111,39,-111,51,-97,44,-52,-35,-49);
  f('#e9654f',-50,-96,-41,-110,38,-110,43,-105,-32,-105);
  if(!side)pair(()=>ear(62,-80));
  box(br,-57,-104,114,28,5,4);
  f(red,-53,-99,-49,-102,51,-102,54,-97,54,-88,-53,-88);
  l(ember,7,-55,-97,55,-97);l('#ffbc60',2,-53,-100,53,-100);
  if(!side){box(ember,-5,-112,10,35,0,0);l('#ffbd64',2,-3,-111,-3,-93)}
  if(rear){
   box(night,-38,-75,76,39,7);box(red,-32,-69,64,27,5,2);
   for(let j=0;j<3;j++)l(coal,4,-24,-62+7*j,24,-62+7*j);
   e();return
  }
  tr(side?25:0,0,0,side?.7:1,1);
  // An unbroken orange chin plate below a single two-tone windscreen.
  p('#9e3428',-48,-59,49,-59,45,-32,29,-19,-29,-19,-45,-32);
  f(grad(0,-51,-21,'#ffab35','#ff5824'),-40,-49,39,-49,35,-31,26,-22,-26,-22,-36,-31);
  f('#ffd361',-37,-47,34,-47,29,-42,-29,-42,-33,-34);
  f('#c33a20',24,-44,38,-46,35,-31,25,-22,11,-22);
  glass(side?7:0,-65,side?76:87,30);
  e();
  if(side){
   p(coal,-52,-75,-2,-78,3,-47,-10,-26,-38,-35,-52,-50);
   l(red2,5,-40,-49,-30,-39,-14,-38);ear(-20,-74);
   box('#cc653e',-48,-75,10,23,2,2.3)
  }
  e()
 }
 function reactor(){
  tr(0,82,0,1+load*.08+release*.04,1+load*.08+release*.04);
  // Four separate flux plates form the housing around the discharge ring.
  o(coal,0,0,59,6);o(null,0,0,51,4,ember);
  for(let i=0;i<4;i++){
   tr(0,0,PI*i/2);
   f(gold,22,-47,32,-42,44,-30,48,-22,42,-21,20,-42);
   tr(0,-power*6);
   p(hot,-23,-21,-23,-52,-19,-58,19,-58,23,-52,23,-21,14,-12,-14,-12);
   f(warm,-20,-25,-20,-50,-17,-55,17,-55,20,-49,-15,-49,-15,-25);
   poly('#53172b',[-14,-21,-14,-48,14,-48,14,-21,10,-16,-10,-16],2.4);
   f('#992334',-12,-45,12,-45,12,-25,-12,-31);
   if(power>.04){
    g.globalAlpha*=power;box(pearl,-5,-48,10,30,2,0);glow(pink,0,-37,30,.66)
   }
   e();e()
  }
  o('#2c1627',0,0,31,5);o('#ff9036',0,0,26,2);
  o('#7f2948',0,0,21,3);o(pink,0,0,17);
  o('#ffdeff',0,0,11+3*hum);o(W,0,0,7+6*pump);
  glow('#ff5a36',0,0,84,.17+.23*hum+.23*power);
  glow(pink,0,0,46+37*power,.29+power*.58);
  gleam(0,0,9+16*power,.84);e()
 }
 function backplate(){
  p(coal,-85,-13,85,-13,86,55,66,132,0,162,-66,132,-86,55);
  pair(()=>{
   p(red,10,-8,65,-21,89,-6,89,46,65,105,13,120);
   f('#f76640',18,0,64,-16,81,-7,60,-9,18,6);
   box(coal,24,6,47,87,8,4);
   for(let i=0;i<5;i++){let q=16+i*14;f('#bd3934',30,q+7,65,q,65,q+8,30,q+15);l(load>.2?warm:hot,3,31,q+6,64,q)}
   p(wine,11,103,57,96,67,121,61,144,23,153,8,141);l(gold,4,18,138,57,130);
  });
  box(night,-20,-15,40,167,7,3);for(let i=0;i<4;i++){let y=5+i*36;
   box(metal,-15,y-9,30,28,4,3);f('#c08777',-11,y-6,11,y-6,6,y-2,-11,y-2);
   gem(i<2?pink:hot,0,y+5,7,8,2)
  }
 }
 function hull(){
  p(wine,-76,-20,75,-20,100,12,81,83,65,145,46,168,-46,168,-65,145,-81,83,-100,12);
  pair(()=>{
   p(br,11,95,67,100,75,143,52,162,22,161,9,139);
   f(red2,40,118,69,112,72,130,34,144);
   f(hot,54,139,69,134,63,146,46,152);
   p(metal,46,44,87,23,81,87,59,120,46,112);
   f(ember,67,71,80,63,75,85,64,100);
   p(red,0,-20,57,-31,99,-14,101,32,77,65,23,63);
   f('#c94734',12,-17,57,-28,95,-11,98,9,54,-2,14,9);
   f('#ff8664',26,-19,58,-27,87,-15,58,-20);
   f('#8d2533',50,8,91,18,78,55,42,57);
   f(hot,55,8,88,18,86,26,48,14);
   f(warm,61,10,87,18,86,21,58,12);
   f(wine,69,53,83,36,56,33,48,51);
   box(coal,3,114,30,44,5,3);
   box(gold,9,119,17,34,2,2.5);box(cream,13,121,8,29,1,0);
   glow(gold,17,134,37,.2+.24*power)
  });
  p(coal,-73,-22,-30,-36,32,-36,73,-22,51,-6,-50,-6);
  p(hot,-62,-18,62,-18,0,59);
  f(warm,-57,-15,54,-15,45,-8,-43,-8,-4,44);
  poly('#47223a',[-46,-9,46,-9,0,48],3);
  f(grad(0,-5,37,'#b4faff','#63bcf5'),-39,-5,39,-5,0,40);
  f('#edffff',-36,-4,24,-4,-20,14);
  f('#4295c3',0,21,34,-2,0,38);
  f('#b3faff',0,20,-16,15,0,38);
  glow(ice,0,8,54,.13+load*.58);
  reactor()
 }
 function sideHull(){
  p(wine,-74,0,-56,-23,32,-29,80,-11,96,32,87,83,55,127,53,158,-57,162,-73,98);
  p(red,2,-24,48,-25,80,-13,91,26,72,65,20,70);
  f('#ff7551',6,-21,48,-22,72,-11,44,-16,10,-12);
  p(hot,57,-17,86,-11,94,28,71,14);f(ice,68,-11,83,-6,89,19);
  p(red,-77,0,-41,-15,-28,103,-73,124,-89,109,-89,20);
  box(night,-81,15,27,81,5,3);
  for(let j=0;j<5;j++)l(j<3?hot:red2,5,-78,24+14*j,-58,30+14*j);
  box(metal,-67,114,115,44,7);
  strut(43,110,38,154,18);
  tr(78,6,0,.44,.93);reactor();e()
 }
 function boot(s){
  const ph=walk+(s===1?0:PI),sw=cos(ph),lifting=max(0,-sin(ph)),lift=move*lifting**1.35;
  const pace=move*(.36*sw+.64*(1-2*Math.acos(sw)/PI)),depth=rear?-pace:pace;
  let hx=side?10*s:s*48,hy=-212+down+6*dash;
  let ax=side?11*s+50*pace+s*55*dash:s*(76+12*dash)-4*depth;
  let ay=-23-(side?33*lift:21*lift+9*(move-depth))-(side&&s===-1?11*dash:0);
  let kx=side?(hx+ax)*.5+14+lift*27:s*(66+7*lift+4*dash);
  let ky=(hy+ay)*.5-8-(side?3:9)*lift+3*plant;
  function connect(x,y,X,Y){tr(x,y,atan2(-(X-x),Y-y),1.16,1);return hypot(X-x,Y-y)}
  let z=connect(hx,hy,kx,ky);
  box(night,-31,0,62,z+16,9,5);
  strut(-28,11,-29,z-5,12);strut(28,11,29,z-5,12);
  p(wine,-39,13,-21,-13,27,-12,39,12,30,z-14,0,z+2,-31,z-14);
  f(red2,-34,13,-21,-9,24,-9,34,12,29,34,21,12,-27,21);
  f(red,-30,20,25,11,21,z-24,-23,z-23);
  if(!rear){
    poly(ember,[-28,19,27,19,20,z-21,0,z-13,-21,z-21],3);
    f(wine,-21,25,20,25,15,z-25,0,z-19,-16,z-25);
    poly(ice,[-15,33,15,33,0,58],3);f(cream,-11,35,10,35,-5,41)
  }else for(let i=0;i<3;i++)l(red2,5,-20,27+10*i,20,27+10*i);
  e();
  let a=connect(kx,ky,ax,ay);
  box(metal,-32,-11,64,a+10,8);
  p(br,-36,12,-19,0,22,0,37,12,39,a-2,31,a+14,-33,a+14,-40,a-4);
  f(red,-32,20,31,20,35,a-13,24,a+4,-28,a+4,-36,a-8);
  f('#d24a3d',-36,a-11,-31,24,-21,24,-22,a-17,-28,a-4);
  if(rear){
    box(night,-23,17,46,a-25,3);for(let j of [-1,1])strut(11*j,24,13*j,a-10,11);
  }else{
    poly(night,[-26,21,26,21,27,a-9,17,a-2,-17,a-2,-27,a-9],3);
    l(hot,5,-19,46,-19,26,19,26,19,46);
    l(ember,5,-19,55,-19,a-13,19,a-13,19,55);
    box(wine,-14,32,28,a-50,2,0);nut(0,(a+11)*.5,13)
  }
  e();
  tr(ax,ay,side?lift*(.19-.46*sw):s*.022,side?1.12:1.15*s,1);
  let length=side?71:53;
  p(coal,-43,-10,-32,-23,24,-23,36,-11,length,0,length,20,40,23,-43,23);
  f('#4c3140',-40,-8,-30,-20,22,-20,33,-8,length-4,3,length-4,11,-40,11);
  poly('#392638',[-41,-16,6,-16,22,1,20,12,-41,12],3.7);
  f('#9d5c55',-35,-13,2,-13,10,-6,-34,-7);
  p('#acd52e',5,-10,25,-11,length,-1,length,15,14,15,4,9);
  f('#e1fa59',9,-7,24,-8,length-3,1,11,4);
  f('#679234',12,6,length-3,3,length-3,11,16,11);
  l('#fffce2',2.5,13,-5,25,-5,31,-3);
  e();
  tr(kx,ky,side?-.13*lift:0,1.17,1.1);
  if(!rear){
   p(coal,-38,-15,-24,-30,25,-30,37,-17,32,14,13,25,-13,25,-34,12);
   f(red,-33,-14,-22,-26,23,-26,32,-14,26,10,11,19,-11,19,-29,9);
   f('#ffa655',-31,-14,-21,-25,20,-25,26,-19,-11,-19);
   lamp(0,-4,37,27,lilac,'#bc69c5',power*.5)
  }else{box(wine,-35,-15,70,36,9);l(steel,5,-25,-4,25,-4)}
  e()
 }
 function shoulder(s){
  tr(0,0,-.035-power*.082,s*1.063,1.066);
  p(coal,-44,-32,-16,-50,34,-47,58,-24,59,29,33,57,-14,57,-48,25);
  p(br,-43,-27,-17,-49,33,-46,58,-24,61,21,37,42,-23,37,-48,18);
  f(red2,-40,-26,-15,-46,31,-43,54,-22,56,4,41,-6,-29,-8);
  f('#ff8660',-30,-33,-13,-45,32,-42,46,-28,26,-35,-9,-36);
  f(wine,44,-29,54,-21,57,18,36,38,26,35,39,19);
  l(hot,5,-35,23,-23,32,32,35,48,21);
  l(warm,2.5,-28,26,-20,30,21,32);
  p('#4d192d',-38,-25,-27,-35,21,-35,37,-20,35,13,24,24,-26,22,-38,12);
  f('#bd4e54',-34,-25,-25,-32,20,-32,29,-23,-27,-23,-34,-17);
  if(!rear){lamp(-1,-6,51,37,'#ffa0e5','#da59b3',power);gleam(-15,-17,4+3*hum,.95)}
  else{box(coal,-28,-26,53,39,4,3);for(let j=0;j<3;j++)l(j?'#af4653':hot,6,-22,-18+j*11,19,-18+j*11)}
  for(let j=0;j<3;j++)l('#341225',3.5,45+j*4,-8,45+j*4,7);
  e()
 }
 function cuff(){
  p(coal,-8,-25,5,-38,27,-38,39,-21,39,26,27,39,4,39,-8,26);
  box(hot,5,-39,24,78,6,4);
  f(gold,7,-35,26,-35,26,12,7,22);l(warm,4,9,-29,9,20)
 }
 function hand(){
  // Local x runs down the forearm. The thumb is on the inner edge.
  p(br,9,-34,78,-34,99,-24,103,21,81,35,9,33);
  f(red,15,-29,74,-31,95,-22,94,-8,18,19);
  f(red2,23,-29,75,-30,88,-23,38,-22);
  l(hot,5,50,-20,24,-20,24,18,50,18);
  l(ember,5,64,-21,80,-21,80,18,64,18);
  nut(56,-1,14,pink);
  poly(wine,[25,-32,74,-38,90,-29,84,-22,31,-23],3);f(red2,32,-30,73,-35,82,-30,36,-27);
  box(night,88,-30,19,59,3,4);
  box(metal,100,-29,25,60,6,4);
  for(let j=0;j<4;j++){
   let y=-26+14*j;
   box('#433044',114,y,26-(j===3?6:0),14,3,3);
   f('#ac9ec6',116,y+2,j===3?129:135,y+2,j===3?131:136,y+6,117,y+6);
   l('#705586',2.5,123,y+9,132,y+9)
  }
  box(steel,105,-36,21,24,5,4);f('#c598a8',108,-30,113,-34,121,-34,123,-29,112,-27);
  cuff()
 }
 function gun(){
  let kick=shot*13;if(opt.measure)return 161-kick;
  box(night,4,-32,77,64,7);
  p(br,13,-32,64,-37,86,-23,86,24,65,36,12,34);
  f(red2,17,-29,63,-34,75,-25,51,-24,24,-15);
  l(hot,5,48,-20,25,-20,25,20,48,20);
  nut(50,0,12,pink);
  cuff();
  tr(-kick,0);
  box(metal,60,-28,85,56,8);
  box(night,79,-37,72,74,8);
  box('#e4c038',135,-37,19,74,5,4);
  box(berry,144,-30,16,60,3,4);
  box(pearl,152,-25,9,50,2,2);
  l(W,2.2,159,-19,159,19);
  // Three independently lit power cells on the barrel.
  for(let i=0;i<3;i++){
   let a=79+i*19;
   box(gold,a,-34,23,68,3,3);
   box(grad(0,-26,26,pearl,lilac,'#7057a7'),a+3,-25,15,50,1.6,2);
   f('#fffcffb9',a+4,-22,a+16,-22,a+16,-13,a+4,-4);
   if(shot>.03||weapon===1)glow(pink,a+10,0,32,shot*.57+.08)
  }
  pairBarrel();
  function pairBarrel(){for(let s of [-1,1]){
    tr(0,0,0,1,s);
    poly(wine,[57,-19,68,-40,126,-43,150,-34,149,-29,79,-27,71,-17],4);
    f('#ffe863',73,-38,124,-40,141,-35,76,-32);f(hot,68,-34,73,-32,67,-23,61,-21);e()
  }}
  box('#ffad32',67,-43,14,86,4,3.7);f(warm,70,-37,75,-40,75,18,70,28);
  box('#ffe863',133,-39,12,78,3,3);
  glow('#efc7ff',160,0,44,.12+ready*.08+shot*.6);
  e();return 161-kick
 }
 function arm(s,far){
  let main=s===(rear?-1:1),armed=main?ready:0;
  let xx=side?(far?-9:0):s*128,yy=4+(far?1:0)+sin(t*2.25+s)*1.7+2.2*plant;
  let swing=-gait*s*move*(rear?-1:1),sign=side?1:s;
  let th=side?1.73-.47*swing+(far&&main?-.32:0)+dash*.4:PI/2-sign*(.265+.019*sin(t*2+s)+.09*move+.49*power);
  let fore=side?(main?(far?.61:.92):1.29)-.36*swing+.38*dash:PI/2-sign*((main?.404:.012)+.02*cos(t*2+s)+.085*swing+.73*power);
  if(side&&wave){th+=(far?.69:-.54)*power;fore+=(far?1.10:-1.23)*power}
  let len=102-(side?0:8*swing);
  if(main&&!wave){
   let a=axis(xx,yy),up=max(0,-sin(a)),bend=lerp(.34*Math.tanh(2.3*cos(a)),sign*(side?.95:.78),up**4);
   th=arc(th,a+bend+shot*bend*.8,armed);len-=12*shot
  }
  let ex=xx+cos(th)*len,ey=yy+sin(th)*len;
  fore=arc(fore,axis(ex,ey),armed);
  if(opt.measure){
   let end=gun(),[x,y]=at(ex+cos(fore)*end,ey+sin(fore)*end);
   return {x,y,angle:atan2(sin(fore+tilt),flip*cos(fore+tilt)),cx,cy}
  }
  tr(xx,yy,th-PI/2,1.22,1);
  box(wine,-30,0,60,len,8);box(coal,-23,16,46,len-20,5,4);
  pair(()=>{strut(17,29,17,len-9,14);l('#fffada',4,17,47,17,len-16)});
  box(br,-12,12,24,len-12,3,3);l(red2,5,-6,23,-6,len-18);
  o(coal,0,len,29,5);o(steel,0,len,19,4);e();
  tr(ex,ey,fore,1,main?1.14:1.19);
  if(main){
   let end=gun(),[X,Y]=at(ex+cos(fore)*end,ey+sin(fore)*end);
   tip={x:X,y:Y,angle:atan2(sin(fore+tilt),flip*cos(fore+tilt)),cx,cy}
  }else hand();
  e();
  tr(xx,yy);shoulder(side?-1:s);e()
 }
 let [cx,cy]=at(side?78:0,82),tip;
 if(opt.measure)return arm(rear?-1:1,side&&flip===-1);
 tr(x,y,0,scale*flip,scale);ink=5.6;g.lineJoin='miter';g.miterLimit=2.65;g.lineCap='butt';
 o('#02061777',0,-3,149,0,I,15);o('#06051669',0,-4,118,0,I,10);
 let near=side?flip:1;
 boot(-near);boot(near);
 tr(bodyX,bodyY,tilt);
 let over=side&&flip===-1&&ready>.07&&sin(axis(0,5))<-.67;
 if(side&&!over)arm(-flip,true);
 box(coal,-64,124,128,58,12,6);
 if(!side){
  pair(()=>{poly(wine,[14,161,67,138,83,171,55,185,9,183],4);f(red,25,163,63,147,71,160,38,170);l(hot,3,48,168,72,158)});
  box(br,-26,148,52,36,7,4);box(night,-18,156,36,19,4,3);l(gold,4,-11,165,11,165)
 }
 if(side)sideHull();else if(rear)backplate();else hull();
 helmet();
 if(over)arm(-flip,true);
 if(side)arm(flip,false);else{arm(rear?1:-1,false);arm(rear?-1:1,false)}
 e();e();return tip
}

function draw(ctx,opt){
 if(opt.level===4){g=ctx;return sentbuster(opt)}
 let {x,y,h,level=3,dir=0,move=0,t=0,walk=0,aim=0,raise=0,dash=0,weapon=0,fire=0,tx,ty}=opt;
 g=ctx;dt=t;lev=level;c1=level===1;c2=level===2;c3=level===3;
 sid=dir===1||dir===2;mirror=dir===1?-1:1;back=dir===3;
 step=walk;amt=move;charge=opt.charge||0;unplugged=c3&&opt.detached;blast=fire;
 act=max(raise,charge,fire);heat=act;
 ink=4.3;
 [cl,shade,hi,trim,lit]=[[],['#222136','#131323','#46465b','#e1dfff',W],['#ff841d','#c2361d','#ffbd40','#ffd544','#ffe4b6'],['#f21d34','#a70e2d','#ff604d',Y,Y1],['#873423','#491e2b','#c96a36','#ff8b36','#fff598']][lev];
 if(opt.atDesk){
  tr(x,y);ink=.97;g.lineJoin='miter';g.miterLimit=3;g.lineCap='butt';
  seated();e();return
 }
 // Sensor height is extra. All three suits use the same shoulder-to-ground distance.
 let scale=h/370,breath=1.8*sin(dt*2.45),bob=(2+3*cos(2*step))*move+dash*15;
 let dx=sid?move*6+dash*20-7*blast:(sin(step)*move*2),
 dy=-266+bob+breath+1.7*blast;
 let lean=sid?(.037*move+.14*dash+.024*charge-.044*blast):-.011*sin(step)*move;
 let px=x+dx*scale*mirror,py=y+dy*scale,cs=cos(lean),sn=sin(lean);
 let global=(a,b)=>[px+mirror*scale*(a*cs-b*sn),py+scale*(b*cs+a*sn)];
 let target=(a,b)=>{
   if(Number.isFinite(tx)&&Number.isFinite(ty)){
    let [xx,yy]=global(a,b);if(hypot(tx-xx,ty-yy)>scale*38)return atan2(ty-yy,(tx-xx)*mirror)-lean
   }
   return atan2(sin(aim),cos(aim)*mirror)-lean
 };
 let lifted=heat;
 let gunS=back?-1:1;
 let [cx,cy]=global(sid?33:0,74),tip;
 function arm(s,far=false){
  let gun=s===gunS,pa=gun?lifted:0,sign=sid?1:s;
  let xx=sid?(far?-8:1):s*52,yy=(13)+cos(dt*2.45+s)*.95;
  let swing=-cos(step)*s*amt*(back?-1:1);
  let th=sid?PI*.55-.56*swing+.53*dash-(far&&gun?.37:0):PI/2-sign*(.19+.026*sin(dt*2.45+s)+.08*amt);
  let fore=sid?(gun?(far?.74:1.02):1.21)-.47*swing+.39*dash:PI/2-sign*((gun?.205:.01)+.03*cos(dt*2.45+s)+.105*swing);
  let a=target(xx,yy),len=(64)-(sid?0:10*swing);
  let arc=(m,n,k)=>m+atan2(sin(n-m),cos(n-m))*k;

  if(gun){
    // Roll the elbow outward when looking up, forward on a profile.
    let up=max(0,-sin(a)),bias=up**5,vert=sid?.99:.65;
    let bend=lerp(min(1,max(-1,cos(a)*1.6))*(.39+blast*.34+charge*.13),sign*vert,bias);
    th=arc(th,a+bend,pa);
    len-=blast*12+charge*2
  }
  let ex=xx+cos(th)*len,ey=yy+sin(th)*len;
  let ta=target(ex,ey);fore=arc(fore,ta,pa);
  if(opt.measure){
    let ext=gauntlet(0),[x,y]=global(ex+cos(fore)*ext,ey+sin(fore)*ext);
    return {x,y,angle:atan2(sin(fore+lean),mirror*cos(fore+lean)),cx,cy}
  }
  let w=14;
  tr(xx,yy,th-PI/2);
  p(shade,-w,-2,w,-2,w+1,len-8,w-4,len+6,4-w,len+6,-w-1,len-9);
  f(cl,-w+2,6,w-2,6,w-2,len-12,3-w,len-7);
  f(hi,3-w,9,8-w,10,6-w,len-14,3-w,len-12);
  if(c3){box(Y,-4,9,9,len-23,0,2.2,'#ab4029');f(Y1,-3,12,0,12,0,len-15,-3,len-15)}
  if(c2)l('#e94320',5,1-w,len-29,1,len-21,w-1,len-29);

  e();
  o(S,ex,ey,w-2,3.2);o(P,ex,ey,6);
  tr(ex,ey,fore);
  if(gun){
    let ext=gauntlet(min(1,charge+blast)),[X,Z]=global(ex+cos(fore)*ext,ey+sin(fore)*ext);
    tip={x:X,y:Z,angle:atan2(sin(fore+lean),mirror*cos(fore+lean)),cx,cy};
  }else hand();
  e();
  pauldron(xx,yy,sid?-1:s)
 }
 if(opt.measure)return arm(gunS,sid&&mirror===-1);
 tr(x,y,0,scale*mirror,scale);g.lineJoin='miter';g.miterLimit=3;g.lineCap='butt';
 o('#05051662',0,-1,76,0,I,10);o('#05071a44',0,-2,60,0,I,6);
 let near=sid?mirror:cos(step)<0?-1:1;
 leg(-near,bob,dash);leg(near,bob,dash);
 tr(dx,dy,lean);

 let high=sid&&mirror<0&&lifted>.03&&sin(target(0,13))<-.63;
 if(sid&&!high)arm(-mirror,true);
 box(D,-19,-24,38,42,2,3);
 if(sid)flank();else chest();
 head();
 if(high)arm(-mirror,true);
 if(sid)arm(mirror);else {arm(-gunS);arm(gunS)}
 e();e();return tip
}
function pod(ctx,x,y,z,theta,power){
 g=ctx;ink=3.3;c3=true;cl='#f21d34';hi='#ff604d';shade='#a70e2d';
 tr(x,y,theta,z,z);g.lineJoin='round';g.miterLimit=3;g.lineCap='butt';
 if(power>0){
   let d=power*8;
   for(let a of [-1,1]){tr(0,0,0,a,1);poly(D,[9,-9,11+d,-15,11+d,12,9,8],2);l(C,2,10+d,-10,10+d,7);e()}
   glow('#59eaff',0,14,35,.6*power);
   f(C,-5,19,0,22+8*power,5,19)
 }
 sensor(1);glow(C,0,0,21,.58*power);gleam(1,0,4*power);e()
}
// Lobby only. The elbows are anchored to the top of the counter. Keep the
// original lenses, torso plates, colour scheme and cannon for each suit.
function seated(){
 const breath=sin(dt*2.45),settle=cos(dt*1.225),light= .5+.5*cos(dt*2.7);
 const neck=-39.1+.26*breath,lean=.035+.013*settle;
 const pulse=c3?'#d5baff':c2?'#7bfcff':'#6cffb8';
 // Camera housing and chest sit a bit off centre to leave the barrel clear.
 function sleeve(x,y,X,B,s){
   let a=atan2(B-y,X-x),len=hypot(X-x,B-y);
   tr(x,y,a-PI/2);
   p(shade,-3.14,-.75,3.14,-.75,3.45,len-1,2.26,len+2,-2.39,len+2,-3.45,len-1);
   f(cl,-2.45,0,2.54,0,1.9,len,-2.52,len);
   f(hi,-2.55,0,-1.55,0,-1.7,len-1,-2.36,len-1);
   if(!c1)l(c3?Y:'#ffae32',1.26,s*.35,2.34,s*.35,len-1.55);
   else l('#66657e',.52,s*1.7,1.5,s*2,len-1.7);
   o(S,0,len,3.18,.91);o(P,0,len,1.95,0);e()
 }
 ink=4.5;tr(-1.9,neck,lean,.197,.193);
 box(D,-20,-25,40,45,2,3);chest();
 e();ink=.97;
 // Left palm on the edge, right arm cocked upwards.
 const left=-12.25,right=8.05;
 sleeve(left,neck+2.2,-16.6,-24.5,-1);
 sleeve(right,neck+2.86,12.9,-25.9,1);
 ink=4.5;tr(-2.1,neck-.19,-.049+.021*settle,.181,.178);head();e();
 tr(left,neck+2.19,-.054,.204,.208);pauldron(0,0,-1);e();
 tr(right,neck+2.85,.105,.202,.21);pauldron(0,0,1);e();
 const raise=-1.155+.028*breath+.024*settle;
 tr(12.9,-25.9,raise,.225,.226);
 box(S,-7,-15,18,30,6,4);box(P,-6,-11,15,22,5,3);
 const tip=gauntlet(.24+.15*light);
 l(pulse,3.3,tip-4,-10,tip-4,10);
 glow(pulse,tip-1,0,29,.17+light*.14);
 e()
}
function desk(ctx,x,y,level,t){
 return draw(ctx,{x,y,t,level,h:60,atDesk:true})
}
// This pass is after the counter, but before anyone standing in front of it.
function restingHand(ctx,x,y,level){
 g=ctx;tr(x,y);
 const cuff=level===1?'#e6e5f4':level===2?'#ffb338':Y;
 const base=level===1?'#414154':level===2?'#b13919':'#98182b';
 o('#02041988',-11.8,-20.59,8.28,0,I,1.58);
 poly(base,[-19.4,-24.2,-17.6,-26.7,-9.4,-25.2,-8.2,-20.3,-17.9,-20.2,-19.4,-21.75],.98);
 for(let x of [-16.7,-14.2]){
   l(I,2.05,x,-25.75,x-.77,-20.54);
   l(cuff,1.12,x,-25.73,x-.77,-20.47)
 }
 poly('#272840',[-12.8,-20.5,-12.1,-25.5,-7.4,-25.15,-5.49,-23.3,-5.77,-20.6,-6.57,-19.8,-11.68,-19.8],.99);
 f('#56546b',-11.48,-24.9,-7.55,-24.69,-6.47,-23.73,-11.45,-23.87);
 for(let z of [-10.2,-8.06])l(I,.62,z,-22.7,z-.08,-19.96);
 e()
}
return {draw,pod,desk,restingHand,barrel(p){return draw(null,{...p,measure:true})}};
})();

// Shared non-combat poses. Heights measure the suit itself. Level 3's upper
// sensor goes above it, so the feet and shoulders stay level across ranks.
function sentonPortrait(g,x,y,h,level){
  return senton.draw(g,{x,y,h,level,dir:0,t:time,aim:Math.PI/2});
}
// Sanctuary's mirror and the Debug prologue supply their own gait and facing.
function drawSenton(g,x,y,s,level,face,walk,aim,thrust,moving,inv,view){
  const dir=view==='side'?(face<0?1:2):view==='back'?3:0;
  g.save();
  if(inv>0&&Math.floor(inv*20)%2===0)g.globalAlpha*=.45;
  const tip=senton.draw(g,{x,y,h:s*27.5,level:level||1,dir,t:time,move:moving?1:0,walk,aim,raise:thrust>0?1:0,fire:thrust});
  g.restore();
  return tip;
}

// Colour the copy once per frame in a small reusable transparent canvas.
const sentFx=(()=>{
 const {PI,cos,sin,sqrt,hypot,atan2,abs,min,max}=Math,TAU=PI*2;
 const clamp=(n,a=0,b=1)=>min(max(a,n),b),ease=r=>clamp(r)**2*(3-2*clamp(r));
 const film=document.createElement('canvas'),fg=film.getContext('2d');
 let g,t;
 function stroke(c,w,...v){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);g.stroke()}
function circle(x,y,r,c,line=0,start=0,end=TAU){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,start,end);if(line){g.strokeStyle=c;g.lineWidth=line;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function mist(x,y,r,col,a){
 if(a<=0||r<=0)return;g.save();g.globalAlpha*=clamp(a);let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,col);z.addColorStop(1,col+'00');circle(x,y,r,z);g.restore()
}
function flare(x,y,w,a,c='#fff'){
 g.save();g.translate(x,y);g.globalAlpha*=clamp(a);g.scale(w,w);g.fillStyle=c;g.beginPath();g.moveTo(0,-1);g.lineTo(.11,-.11);g.lineTo(1.47,0);g.lineTo(.11,.11);g.lineTo(0,1);g.lineTo(-.11,.11);g.lineTo(-1.47,0);g.lineTo(-.11,-.11);g.fill();g.restore()
}
function powering(m,p){
 let wave=p.level===4&&p.weapon===2,a=p.charge,b=p.fire;
 let z=p.h/390,col=wave?'#ffa558':p.level===1?'#69ffc1':'#71dcff';
 if(a<.005&&b<.005)return;
 g.save();g.globalCompositeOperation='lighter';g.translate(wave?m.cx:m.x,wave?m.cy:m.y);g.scale(z,z);
 if(!wave){g.rotate(m.angle);g.translate(7+20*a,0)}
 if(a>.005){
   mist(0,0,42+46*a,col,a*.76);if(wave)mist(0,0,56*a,'#ff62bb',.52*a);
   for(let j=0;j<15;j++){
    let f=(j*.348+t*1.6)%1,theta=j*2.39+t;
    let d=16+(1-f)*63;
    stroke(wave?'#ffb478':'#94daff',.8+1.8*a,cos(theta)*d,sin(theta)*d,cos(theta)*(d+6),sin(theta)*(d+6))
   }
   for(let j=0;j<3;j++){
    let b=j*TAU/3+t*4;circle(0,0,9+25*a,col,2.2,b,b+1.84);circle(0,0,13+25*a,'#b4a1ff',1,-b,-b+1.2)
   }
   circle(0,0,a*19,col+'da');circle(0,0,a*13,'white');
   flare(0,0,28*a,.87)
 }
 if(b>0){
   mist(0,0,88*b,col,b*.8);
   flare(0,0,(wave?105:47)*b,b);
   if(!wave)stroke('#f4ffff',8*b,0,0,44*b,0)
 }
 g.restore()
}
function bolt(x,y,a,r,col,large){
 g.save();g.translate(x,y);g.rotate(a);g.scale(r,r);
 g.globalCompositeOperation='lighter';mist(0,0,3.3,col,.64);
 let tail=g.createLinearGradient(-6,0,0,0);tail.addColorStop(0,col+'00');tail.addColorStop(1,col);
 g.fillStyle=tail;g.beginPath();g.moveTo(-6,0);g.lineTo(0,-.82);g.lineTo(0,.82);g.fill();
 circle(0,0,1,col);circle(0,0,.66,'#fff');stroke('#fff',.38,-2.9,0,0,0);
 if(large){circle(0,0,1.34,col,.095,t*6,t*6+4.8);flare(0,0,1.6,.62)}g.restore()
}
function impacts(p){
 if(p.level!==4||p.move<.05)return;
 const phase=((p.walk%PI)+PI)%PI,side=p.dir===2||p.dir===1;
 if(phase>1.05)return;
 let sign=cos(p.walk)>=0?1:-1;
 let x=p.x+p.h*(side?(.10+.022*sign)*(p.dir===1?-1:1):sign*.15),y=p.y-p.h*.009;
 g.save();g.translate(x,y);g.scale(p.h/505,p.h/505);
 g.globalAlpha*=p.move*(1-phase/1.05)*.6;
 g.beginPath();g.ellipse(0,0,48+phase*41,5+phase*5,0,0,TAU);g.lineWidth=2.3;g.strokeStyle='#ffb356';g.stroke();
 for(let i=0;i<8;i++){
   let v=i%2?1:-1,a=v*(48+phase*(17+(i*19%31))),b=-sin(phase*3)*(4+i*2);
   stroke('#ffcf7e',2,a,b,a+v*6,b-1)
 }
 g.restore()
}
function lensSlot(p,s){
 let side=p.dir===1||p.dir===2,dir=p.dir===1?-1:1;
 return {x:p.x+p.h*(side?(-.055*dir+s*.025):s*.18),y:p.y-p.h*(side?.91:.933)}
}
function peg(p,s,age){
 let radius=.297+.017*sin(t*3.6+1.7*s);
 // Let the camera modules float out of the gauntlets' firing line.
 const slant=(p.y-.69*p.h-p.ty)/max(.01*p.h,abs(p.tx-p.x));
 const lift=(.147-.252*ease((slant-.47)/.37))*max(p.raise,p.charge,p.fire);
 return {x:p.x+s*p.h*radius,y:p.y-p.h*(.815+lift+.039*sin(t*3.2+1.1*s))}
}
function drawPods(live,clone,age){
 let k=ease(age/.32),h=live.h;
 for(let s of [-1,1]){
  let from=lensSlot(live,s),to=peg(clone,s,age);
  const pos=r=>({x:from.x+(to.x-from.x)*r+s*sin(PI*r)*h*.099,y:from.y+(to.y-from.y)*r-h*.145*sin(PI*r)});
  let a=pos(k);
  if(k<1){
   let b=a;
   for(let i=1;i<9;i++){
    let c=pos(max(0,k-i*.034));stroke('#7deeff86',(9-i)*h*.00165+.45,b.x,b.y,c.x,c.y);b=c
   }
  }
  if(k>.4){
   let q=clone.h*.075;g.save();g.globalAlpha*=(k-.4)*.54;
   let light=g.createLinearGradient(a.x,a.y,clone.x,clone.y-h*.75);
   light.addColorStop(0,'#6dfaff');light.addColorStop(1,'#785bff11');
   g.fillStyle=light;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(clone.x,clone.y-h*.81-q);g.lineTo(clone.x,clone.y-h*.74+q);g.fill();g.restore()
  }
  senton.pod(g,a.x,a.y,h/370*(1+k*.23),s*(.19+.055*cos(t*3))*k,k)
 }
}
function ghost(p,age,ident=true){
 const h=p.h,S=2,wide=Math.ceil(h*1.86*S),high=Math.ceil(h*1.62*S);
 if(film.width!==wide||film.height!==high){film.width=wide;film.height=high}
 let ox=p.x-wide/(2*S),oy=p.y-h*1.35;
 fg.setTransform(1,0,0,1,0,0);fg.clearRect(0,0,wide,high);
 fg.save();fg.setTransform(S,0,0,S,-ox*S,-oy*S);
 let m=senton.draw(fg,{...p,detached:true});fg.restore();
 // Tint the actual animated silhouette and keep the outlines and visor facets.
 if(mask.width!==wide||mask.height!==high){mask.width=wide;mask.height=high}
 mg.globalCompositeOperation='copy';mg.drawImage(film,0,0);
 fg.save();fg.globalCompositeOperation='color';
 let c=fg.createLinearGradient(0,0,0,high);
 c.addColorStop(0,'#65ffff');c.addColorStop(.42,'#00ddf9');c.addColorStop(.78,'#568aff');c.addColorStop(1,'#b591ff');
 fg.fillStyle=c;fg.fillRect(0,0,wide,high);
 fg.restore();
 fg.save();fg.globalCompositeOperation='destination-in';fg.drawImage(mask,0,0);fg.restore();
 fg.save();fg.globalCompositeOperation='source-atop';
 fg.fillStyle='#34d7ff23';fg.fillRect(0,0,wide,high);
 let d=max(4,Math.round(h*S/74));fg.fillStyle='#e8ffff45';
 for(let i=Math.floor(t*46)%d;i<high;i+=d)fg.fillRect(0,i,wide,1.6);
 let yy=(t*.73%1)*high;fg.fillStyle='#bdffff75';fg.fillRect(0,yy,wide,d*.62);
 fg.fillStyle='#7aeaff18';fg.fillRect(0,yy-6*d,wide,6*d);fg.restore();
 let strength=.55+.45*ease(age/.25);
 g.save();g.globalAlpha*=strength;
 mist(p.x,p.y-h*.49,h*.55,'#427efe',.22);
 let wd=wide/S,ht=high/S;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.23;
 g.drawImage(film,ox-h*.006,oy,wd,ht);g.drawImage(film,ox+h*.006,oy,wd,ht);g.restore();
 g.globalAlpha*=.91;g.drawImage(film,ox,oy,wd,ht);
 g.save();g.translate(p.x,p.y);g.scale(1,.19);
 circle(0,0,h*.27,'#58f4ff',max(2,h*.009));circle(0,0,h*.31,'#759cff',max(1.7,h*.006),t*3,t*3+4.7);g.restore();
 
 if(ident){
  const y=p.y-1.14*h,x=p.x;
  stroke('#68eaff',max(1.5,h*.009),x-h*.13,y,x-h*.13+h*.26*(1-age/SENTON_TWIN_SECONDS),y);
  g.fillStyle='#aefaff';g.beginPath();g.moveTo(x-3,y+4);g.lineTo(x+3,y+4);g.lineTo(x,y+8);g.fill()
 }
 g.restore();powering(m,p);return m
}
const mask=document.createElement('canvas'),mg=mask.getContext('2d');
function dissolve(p,q){
 if(q<0||q>1)return;
 let s=p.h;g.save();g.globalAlpha*=1-q;
 for(let j=0;j<44;j++){
  let stop=(j*.618)%1,angle=2.4*j,w=s*(.009+stop*.017)*(1-q*.64);
  let x=p.x+s*(.16+.25*q)*cos(angle),y=p.y-s*(.12+.83*stop+q*.15);
  g.fillStyle=j%3===1?'#8e92ff':'#90fdff';g.fillRect(x,y,w,w)
 }
 g.restore()
}

 function draw(ctx,p,q,age,fade){
  g=ctx;t=time;g.save();
  if(q){
   ghost(q,age);
   if(P.shield){
    g.save();g.translate(q.x,q.y-30);g.rotate(q.aim);g.globalAlpha*=.73;
    circle(0,0,34,'#72fbfc',1.9,-1.15,1.15);circle(0,0,31,'#8e92ff',1,-1.15,1.15);g.restore()
   }
  }
  if(fade)dissolve(fade.p,1-fade.left/.34);
  impacts(p);
  if(p.dash){
   for(let i=0;i<7;i++){
    let x=p.x+cos(i*3.18)*p.h*.19,y=p.y-p.h*(.08+.124*i),d=(11+7*cos(i*13+t*21))*p.dash;
    stroke('#86faff9c',1.2,x,y,x-P.dashDx*d,y-P.dashDy*d)
   }
  }
  g.save();
  if(P.inv>0&&Math.floor(P.inv*20)%2===0)g.globalAlpha*=.5;
  let nozzle=senton.draw(g,p);powering(nozzle,p);g.restore();
  if(p.level===3){
   if(q)drawPods(p,q,age);
   else if(fade)drawPods(p,fade.p,fade.left)
  }
  g.restore();
 }
 function projectile(ctx,b){
  g=ctx;t=time;bolt(b.x,b.y,atan2(b.vy,b.vx),b.r,b.col,b.big)
 }
 return {draw,projectile}
})();
