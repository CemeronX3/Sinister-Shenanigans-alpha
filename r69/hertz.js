// The shaft runs along local +Y. The two steel faces lie on opposite ends
// of the cross-head (local ±X). Share their dimensions with the swing rig.
const HAMMER_STROKE=100,FACE_CENTER=25,FACE_RADIUS=86;
const HEAD_CENTER=HAMMER_STROKE+FACE_CENTER,HEAD_END=HEAD_CENTER+35;
function plantedWrist(profile){return profile?70:135}
function strikeOffset(dir,h){
 const edge=dir===1||dir===3?-1:1;
 return edge*(plantedWrist(dir===1||dir===2)+HEAD_CENTER)*h/470
}
function fallPhase(q){return q*q*(1.65-.65*q)}
const hertz=(()=>{
const {sin,cos,abs,max,min,hypot,atan2,PI,sqrt}=Math,TAU=2*PI;
const mix=(a,b,q)=>a+(b-a)*q,clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const I='#0b0916',N='#181524',D='#292738',A='#464356',M='#706c81',S='#a9a9bf',L='#e9e8f4',W='#fffdf3',
 B='#64142b',R='#cf152c',V='#fa2735',H='#ff6463',T='#ffb293',Y='#ffecbf';
let emitters,overdrive,g,t,lv,high,armour,side,back,u,flip,run,step,blast,raise,guard,charge,beat,wp,aim,origin,frontHand,base;
function layer(x=0,y=0,a=0,sx=1,sy=1){g.save();g.translate(x,y);if(a)g.rotate(a);if(sx!==1||sy!==1)g.scale(sx,sy)}
function end(){g.restore()}
function path(c,z,w=3.7,k=I){
 g.beginPath();g.moveTo(z[0],z[1]);for(let j=2;j<z.length;j+=2)g.lineTo(z[j],z[j+1]);g.closePath();
 if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=k;g.lineWidth=w;g.stroke()}
}
function p(c,...a){path(c,a)}
function f(c,...a){path(c,a,0)}
function l(c,w,...a){g.beginPath();g.moveTo(a[0],a[1]);for(let j=2;j<a.length;j+=2)g.lineTo(a[j],a[j+1]);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function box(c,x,y,w,h,d=0,n=3.4,k=I){path(c,[x+d,y,x+w-d,y,x+w,y+d,x+w,y+h-d,x+w-d,y+h,x+d,y+h,x,y+h-d,x,y+d],n,k)}
function disc(c,x,y,r,w=0,k=I,r2=r){if(r<=0||r2<=0)return;g.beginPath();g.ellipse(x,y,r,r2,0,0,TAU);if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=k;g.lineWidth=w;g.stroke()}}
function grad(y,h,...cs){let z=g.createLinearGradient(0,y,0,y+h);cs.forEach((c,i)=>z.addColorStop(i/(cs.length-1),c));return z}
function glow(x,y,r,c,q){
 if(q<.005)return;g.save();g.globalAlpha*=min(q,1);
 let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(.32,c+'88');a.addColorStop(1,c+'00');disc(a,x,y,r);g.restore()
}
function twin(fn){for(let s of [-1,1]){layer(0,0,0,s);fn(s);end()}}
function spark(x,y,r,a=1){if(r<=0)return;layer(x,y,0,r,r);g.globalAlpha*=clamp(a);f(W,0,-1,.12,-.12,1.4,0,.12,.12,0,1,-.12,.12,-1.4,0,-.12,-.12);end()}
function pin(x,y){const m=base.inverse().multiply(g.getTransform());origin={x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f}}
// Record the centre of the moving speaker in the same coordinates as the range.
function pickup(x,y,r,part){
 if(!emitters)return;
 const m=base.inverse().multiply(g.getTransform());
 emitters.push({x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,r:hypot(m.a,m.b)*r,part,prime:u})
}
function segment(x,y,X,Y,fn,s=1){
 const h=hypot(X-x,Y-y);
 layer(x,y,atan2(x-X,Y-y),s);fn(h);end()
}
// The visible cone nearly fills the baffle. Both the dust cap and surround
// move to the same beat as the emitter in the palm.
function driver(x,y,r,lit=1,power=beat,edge=S){
 layer(x,y,0,r/10,r/10);
 const q=clamp(power),ring=lit?V:M;
 box(N,-10,-10,20,20,2.7,2.05);
 f(edge,-9,-5,-5,-9,6,-9,8,-7,-4,-7,-8,-3,-8,5,-9,6);
 f(A,9,1,9,6,6,9,-5,9,-3,7,5,7);
 disc(I,0,0,9.2);
 disc(lit?B:D,0,0,7.3+.41*q,1.45,ring);
 disc(N,0,0,5.9-.42*q);
 f(lit?'#9b2339':A,-5,2,-4,-2,-1,-5,3,-4,0,-2);
 disc(lit?V:S,0,0,3.45+q,1.05,lit?H:M);
 if(lit){
   disc(q>.62?W:T,-.65,-.7,1.28+q*1.15);
   glow(0,0,12.4,V,.13+.44*q);
 }else disc(L,-1,-1,1.15);
 end()
}
function stack(x,y,r,n,mode=0){
 layer(x,y);
 const d=2*r+1.5;
 if(emitters)for(let j=0;j<n;j++)pickup(0,j*d,r,u&&r>=12.5&&r<=15?"ear":"arm");
 box(N,-r-2,-r-2,2*r+4,(n-1)*d+2*r+4,3,3.1);
 for(let j=0;j<n;j++)driver(0,j*d,r,mode===0||mode===1&&j===1||blast>.42,clamp(beat+.14*sin(t*7+j*2)));
 end()
}
function meter(x,y,w,h,n,xoff=0,hot=V){
 for(let i=0;i<n;i++){
   let count=(.48+.19*sin(xoff+t*5)+.17*cos(t*8+.3*xoff)+.18*beat+.49*blast)*n;
   g.fillStyle=i+.4<count?(i>=n-1?hot:i===0?S:W):A;
   g.fillRect(x,y-(i+1)*h/n,w,h/n*.66)
 }
}
function pulseMark(x,y,r,c=W){layer(x,y,0,r/10,r/10);l(c,2.35,-11,0,-7,0,-4,-4,0,6,4,-7,6,0,11,0);end()}
function sub(x,y,r,light=beat){
 layer(x,y,0,r/22,r/22);
 box(N,-22,-22,44,44,13,3.5);
 disc(I,0,0,19,2.5,M);disc(B,0,0,16.1,1.5,R);
 disc(V,0,0,12+1.8*light,1.4,H);disc(H,-2,-2,7+2*light);
 disc(Y,-2,-2,4+3*light);disc(W,-3,-4,2+light*2);
 glow(0,0,34,V,.18+.52*light);spark(-7,-7,light*6,light);
 end()
}
// Герц. The arc of the visor and the vertical steel grille carry through to
// Prime. Transducers sit behind the jaw pivots, leaving the face unobstructed.
// First suit. Recessed audio indicator, short peak and side-mounted ear guards.
function helmet(){
 if(side){
   p(D,-29,-6,-30,-26,-20,-39,11,-39,25,-33,30,-21,29,-14,-4,-7,-14,-13,-23,-5);
   f(A,-28,-24,-19,-37,11,-37,23,-32,26,-25,12,-30,-8,-30,-19,-20);
   f(M,-20,-34,-18,-37,11,-37,21,-33,7,-34);
   f(N,-27,-22,-18,-31,-9,-31,-14,-22,-23,-16,-26,-9);
   f(I,-6,-31,11,-31,16,-27,-7,-27,-14,-17);
   path(N,[-28,-16,-13,-16,-6,-24,25,-24,30,-19,27,-14,1,-12,-5,-6,-18,-11,-28,-7],2.5);
   f(R,-26,-14,-11,-14,-5,-21,19,-21,14,-17,-3,-17,-9,-10,-26,-11);
   f(H,-5,-21,10,-21,5,-19,-6,-19);
   path(A,[19,-33,25,-31,29,-23,29,-18,21,-18],2.5);
   f(M,21,-31,24,-30,27,-23,24,-23);
   path(D,[-4,-9,9,-18,28,-21,38,-16,37,-13,25,-13,1,-6],2.9);
   f(M,3,-11,10,-16,27,-19,33,-16,25,-16);
   f(S,14,-16,27,-19,30,-17);
   disc(M,-12,-10,2.1,1.5);
   return
 }
 // A flat bevel under a steel lip keeps the top angular in silhouette.
 p(D,-31,-10,-31,-25,-25,-34,-17,-39,17,-39,25,-34,31,-25,31,-10,22,-8,0,-12,-22,-8);
 f(A,-28,-25,-24,-32,-16,-37,16,-37,24,-32,28,-25,16,-30,-16,-30);
 f(M,-22,-32,-16,-37,16,-37,22,-32,13,-34,-13,-34);
 f(S,-16,-37,8,-37,4,-35,-19,-35);
 twin(()=>{
   f(N,16,-30,23,-32,29,-24,29,-12,22,-13);
   f(M,23,-32,29,-25,28,-21,25,-25);
   l(I,2.2,13,-34,19,-30,22,-22)
 });
 path(N,[-32,-20,-20,-25,20,-25,32,-20,32,-10,25,-8,0,-13,-25,-8,-32,-10],2.6);
 twin(()=>{
   f(R,0,-23,19,-23,30,-19,30,-15,18,-19,0,-19);
   f(H,12,-23,19,-23,26,-20,18,-21,12,-21);
   disc(M,28,-12,1.65,1.25)
 });
 if(back){
   box(N,-13,-29,26,15,3,2.5);
   l(A,2.5,-9,-25,9,-25);
   l(M,2.5,-8,-20,8,-20);
   path(D,[-24,-11,-12,-15,12,-15,24,-11,21,-7,0,-10,-21,-7],2.25);
   return
 }
 // Short graphite peak clears the red lens.
 path(D,[-31,-13,-21,-19,21,-19,31,-13,27,-10,16,-12,0,-7,-16,-12,-27,-10],2.9);
 twin(()=>{
   f(A,0,-16,21,-17,27,-13,17,-14,0,-10);
   f(M,12,-16,20,-17,24,-15,15,-15);
 });
 path(A,[-11,-29,-7,-32,7,-32,11,-29,9,-19,0,-14,-9,-19],2.5);
 path(I,[-8,-28,-6,-30,6,-30,8,-28,6.5,-20,0,-16.5,-6.5,-20],0);
 for(let j=-1;j<=1;j++){
   const h=(j?4.5:8)+2.5*beat;
   l(j?V:L,2.55,4.4*j,-23.8-h/2,4.4*j,-23.8+h/2)
 }
}
function head(){
 const brim=high?R:armour?M:A, shine=high?H:armour?L:S, hot=beat*.67+blast*.33;
 const k=high?1.035:armour?1:.97;
 layer(0,high?-1:0,0,k,k);
 // Compact horns unfold with the signal. A single driver on I and II,
 // a pair in each swept-back housing on III.
 function ear(){
   if(armour){
     layer(0,-8,.018*beat+raise*.075);
     if(high){
       p(N,-6,-2,-6,-12,5,-21,14,-40,15,-12,8,0,2,5);
       f(M,-4,-11,7,-20,12,-31,10,-18,3,-8,-3,-5);
       f(R,3,-5,13,-23,12,-12,5,-1,-2,3);
       l(H,1.65,12,-19,10,-12,5,-5)
     }else{
       p(A,-5,-2,-4,-11,5,-14,13,-24,12,-12,6,-3);
       f(S,-1,-10,8,-19,5,-9,0,-4)
     }
     end()
   }
   layer(.5,high?-.8:1,high?.095:.045);
   const r=high?9.65:armour?11.5:10.15;
   const h=high?23.5:r+3.25;
   if(high)pickup(0,-10.4,r,'ear');
   pickup(0,high?10.4:1,r,'ear');
   path(N,[-11,-h+4,3,-h-2,12,-h+3,12,h-4,4,h+1,-11,h-4],2.8);
   f(armour?brim:R,-9,-h+5,3,-h,10,-h+4,1,-h+3,-9,-h+9);
   if(back){
     path(D,[-7,-h+5,8,-h+4,9,h-6,-5,h-3],1.6);
     const count=high?5:3;
     for(let j=0;j<count;j++)l(j===0?H:M,2.6,-5,5.9*(j-(count-1)/2)+2,7,5.9*(j-(count-1)/2)-1)
   }else if(high){
     driver(0,-10.4,r,1,hot);
     driver(0,10.4,r,1,hot)
   }else driver(0,1,r,1,hot);
   end()
 }
 if(side){
   // Profile with an angled forehead, clear nose edge and a recessed chin.
   p(N,-24,-16,-11,-30,9,-32,23,-24,26,-13,29,-9,28,3,23,10,18,27,9,32,-7,29,-23,11);
   f(A,-22,-15,-11,-28,10,-30,21,-23,7,-23,-10,-13,-20,2);
   f(M,-13,-24,-9,-28,9,-30,17,-25,2,-26);
   f(D,-19,7,-4,0,12,18,8,29,-6,27);
   if(armour){
     path(brim,[-5,-11,7,-23,21,-26,25,-20,27,-11,8,-6],2.85);
     f(shine,1,-13,9,-21,21,-23,23,-20,11,-18);
   }else helmet();
   p(D,-4,3,22,4,17,26,10,30,-1,19);
   f(A,0,5,7,8,11,28,0,18);
   f(I,7,7,23,6,17,24,12,26);
   l(S,2.35,11,12,20,11,19,14);
   l(M,2.35,12,17.4,18,16.8);
   f(L,21,9,24,8,19,24,16,26);
   p(I,-3,-6,29,-13,29,0,22,6,1,5);
   f(R,1,-5,27,-10,27,-2,22,2,10,2);
   f(H,6,-4,27,-9,25,-4,13,0);
   l(Y,1.9,10,-3,27,-7);
   glow(18,-3,16,V,.25+hot*.4);
   layer(high?-16:-15,2,-.03,-1,1);ear();end();
   end();return
 }
 twin(()=>{layer(high?35.5:armour?36:34.4,0);ear();end()});
 // Tapered face with a low crown. The front has one continuous red lens.
 p(N,-27,-14,-22,-24,-10,-31,10,-31,22,-24,27,-14,26,8,21,21,10,32,-10,32,-21,21,-26,8);
 if(back){
   p(D,-25,-11,-19,-23,-8,-29,8,-29,19,-23,25,-11,22,9,12,22,-12,22,-22,9);
   f(A,-23,-13,-17,-22,-8,-27,8,-27,17,-22,23,-13,0,-17);
   f(M,-16,-22,-7,-27,7,-27,15,-22,1,-24);
   path(brim,[-24,-11,0,-17,24,-11,24,-5,0,-10,-24,-5],2.6);
   if(!armour)helmet();
   box(I,-16,-5,32,23,5,2.4);
   for(let n=0;n<3;n++)l(n===0?M:A,3,-11+n,1+n*5,11-n,1+n*5);
   l(R,3,-10,25,10,25);
   end();return
 }
 twin(()=>{
   if(armour){
     f(A,0,-29,11,-29,21,-22,25,-11,14,-6,0,-3);
     f(M,2,-29,11,-29,21,-22,13,-22);
     path(brim,[0,-15,13,-22,23,-21,27,-10,6,-4,0,0],2.8);
     f(shine,6,-13,15,-20,22,-19,23,-16,15,-16);
     f(high?B:D,7,-8,24,-15,25,-11,7,-5);
   }
   f(A,9,3,25,-1,23,14,10,29,2,30);
   f(armour?S:M,22,6,23,1,25,0,22,14,12,25,15,18)
 });
 if(armour){
   path(D,[-8,-26,0,-33,8,-26,6,-11,0,-6,-6,-11],2.8);
   box(I,-4,-26,8,17,2,1.4);meter(-2.3,-10,4.6,15,3,0)
 }else helmet();
 // Short silver centre rib and two slanted acoustic vents on either side.
 p(N,-19,5,-7,3,0,8,7,3,19,5,15,19,6,30,-6,30,-15,19);
 twin(()=>{
   l(armour?L:S,2.25,8,14,14,11);
   l(M,2.15,8,19,13,16)
 });
 path(S,[-4.6,10,0,8,4.6,10,3.5,24,0,28,-3.5,24],1.9);
 f(W,-2.4,11,0,10,0,25,-2.4,22);
 // Red line, white-hot interior, and a travelling glint synced to the cabinets.
 p(I,-26,-12,-7,-7,0,-3,7,-7,26,-12,24,1,15,6,6,7,0,11,-6,7,-15,6,-24,1);
 f(R,-24,-9,-6,-5,0,-1,6,-5,24,-9,21,0,0,8,-21,0);
 f(H,-21,-6,-5,-3,0,1,5,-3,21,-6,18,-2,0,6,-18,-2);
 l(Y,2.05,-20,-4,-4,-.6,0,2.5,4,-.6,20,-4);
 glow(0,2,21,V,.26+.39*hot);
 const glint=sin(1.78*t)*16;
 spark(glint,2.25-abs(glint)*.34,2.65+3.2*hot,.51+.4*hot);
 end()
}
function backPanel(){
 box(A,-27,-15,54,59,7,3);
 box(D,-23,-12,46,52,5,2);
 driver(0,5,16.8,0);
 for(let i=0;i<3;i++)l(i===2?R:M,3,-15+i,25+i*5,15-i,25+i*5)
}
// A light harness over the first red uniform. The tie and lower white panel
// remain visible between the independently fitted pieces of armour.
function harness(){
 if(side){
   p(B,-18,-55,-7,-67,10,-65,21,-53,18,-7,16,22,23,61,8,65,-23,62,-17,16);
   f(R,2,24,16,23,21,59,6,61,-7,55);
   f(S,16,32,19,33,21,49,18,48);
   path(A,[-23,-53,-16,-65,5,-67,21,-59,25,-30,20,-13,-19,-13],3.3);
   f(M,4,-63,18,-57,22,-34,16,-21,7,-31);
   f(S,11,-62,19,-57,21,-47,17,-50);
   l(N,3.3,22,-52,24,-31,20,-19);
   box(D,-24,-56,12,37,3,2.7);
   l(M,2.8,-21,-49,-21,-31);
   box(R,-21,-14,43,11,2,2.6);
   p(A,-23,-3,21,-3,22,22,17,29,-17,29,-23,23);
   f(D,-20,0,-13,-1,-8,26,-17,25);
   l(M,2,-15,0,18,0);
   for(let j=0;j<3;j++)l(I,2,12,j*7+5,21,j*7+4);
   return
 }
 // Red lower tabard with a light centre stripe, visible under the rib guard.
 p(R,-40,-55,-18,-69,18,-69,40,-55,33,-9,31,28,35,58,20,65,0,61,-20,65,-35,58,-31,28,-33,-9);
 twin(()=>{
   f(B,31,24,33,57,21,62,16,54,22,34);
   f(V,12,30,27,28,20,47,13,50);
   l(H,1.8,19,33,27,31,25,41)
 });
 if(!back){
   path(L,[-14,24,14,24,13,47,10,50,-10,50,-13,47],2.3);
   f(W,-11,30,9,30,6,47,-10,45);
   f(S,-12,28,12,28,10,36,-11,34)
 }else{
   l(B,3,0,26,0,60);
   twin(()=>l(N,2.5,14,53,28,49))
 }
 // The upper shell ends at the red strap, clear of the stomach armour.
 p(D,-43,-55,-23,-67,23,-67,43,-55,34,-13,15,-8,-15,-8,-34,-13);
 twin(()=>{
   p(A,6,-65,22,-68,41,-56,35,-28,31,-15,8,-11,3,-24);
   f(M,9,-61,21,-65,37,-55,31,-38,13,-28,8,-39);
   f(S,16,-62,21,-65,35,-55,26,-56);
   f(D,34,-38,30,-18,11,-14,15,-23);
   l(I,2.4,30,-36,27,-27,19,-23);
   l(M,2.1,29,-31,26,-24,21,-21);
 });
 if(back){
   path(N,[-21,-64,0,-69,21,-64,24,-48,14,-33,0,-28,-14,-33,-24,-48],3);
   f(A,-17,-62,0,-66,17,-62,19,-58,-19,-58);
   pulseMark(0,-47,13,H);
   l(S,2.1,-8,-37,0,-34,8,-37);
   box(D,-9,-29,18,17,3,2.3);
   l(M,2,-6,-24,6,-24);l(M,2,-6,-19,6,-19);
 }else{
   p(N,-17,-67,17,-67,10,-39,0,-28,-10,-39);
   f(L,-13,-64,13,-64,8,-48,0,-36,-8,-48);
   f(W,-13,-64,13,-64,0,-53);
 }
 path(R,[-34,-15,0,-12,34,-15,34,-3,0,1,-34,-3],2.7);
 twin(()=>{
   f(V,12,-11,32,-13,32,-9,12,-8);
   f(S,7,-12,14,-12,14,-4,7,-3);
   l(W,1.9,7,-10,14,-10)
 });
 // The horizontal fins become the deep chest chevrons on the next suit.
 p(N,-34,-4,0,-1,34,-4,34,21,25,30,0,32,-25,30,-34,21);
 for(let j=0;j<4;j++){
   const y=1+j*7.35;
   path(A,[-17,y-2,0,y,17,y-2,16,y+4,0,y+6,-16,y+4],1.7);
   l(M,1.45,-14,y,0,y+1.7,14,y)
 }
 twin(()=>{
   path(A,[14,-2,33,-4,33,21,24,29,12,30,16,12],2.7);
   f(M,18,1,30,-1,29,15,18,22);
   f(D,17,21,31,14,31,20,23,27,15,28);
   l(S,1.8,18,1,29,0)
 });
 if(!back){
   path(I,[-6,-52,6,-52,5,-39,7,-12,0,0,-7,-12,-5,-39],2.2);
   f(N,-3,-47,3,-44,4,-14,0,-7,-3,-13);
   path(N,[-8,-58,0,-62,8,-58,4,-48,-4,-48],2.6);
   f(A,-4,-57,3,-58,0,-51)
 }
}
function chassis(){
 p(N,-44,-57,-21,-70,21,-70,44,-57,34,0,37,54,14,68,-14,68,-37,54,-34,0);
 if(back){backPanel();twin(()=>{p(A,18,-66,45,-54,35,-19,25,-6,14,-9,23,-48);l(V,4,29,-51,33,-41,29,-22)});return}
 // Bright steel cropped jacket on II, dark split breastplate on III.
 for(let j=0;j<4;j++){
  const y=9+j*10;
  p(j===3?N:A,-31,y-5,0,y+2,31,y-5,29,y+2,0,y+12,-29,y+2);
  l(M,2,-27,y-3,-1,y+4,27,y-3)
 }
 twin(()=>{
  p(high?A:M,8,-66,27,-65,44,-53,40,-20,33,3,7,11,0,-19);
  f(high?D:A,39,-44,36,-17,31,0,11,7,22,-19);
  f(high?M:S,10,-62,27,-62,40,-52,27,-49,14,-26);
  p(high?R:N,4,-57,30,-54,24,-40,12,-29,0,-41);
  f(high?V:A,7,-55,27,-53,22,-48,10,-45);
  l(high?T:L,2.6,9,-47,22,-51);
  l(I,3,29,-31,33,-34,31,-23);
  f(R,22,22,33,15,32,32,21,36);
  f(V,24,23,31,18,30,25)
 });
 p(N,-16,-60,16,-60,10,-40,0,-31,-10,-40);
 f(L,-10,-55,10,-55,0,-43);
 if(high)sub(0,-11,24.8,beat);
 else{
   p(D,-22,-15,0,-28,22,-15,19,4,0,13,-19,4);
   pulseMark(0,-8,14,H);l(S,2.2,-14,0,0,6,14,0)
 }
 p(R,-33,41,0,48,33,41,36,56,0,63,-36,56);
 box(N,-11,44,22,17,3,3);box(S,-6,48,12,8,1,0);
}
function profile(){
 p(D,-19,-58,-6,-67,12,-64,20,-54,22,-14,15,22,24,62,-23,65,-17,20);
 f(N,-16,-46,-3,-30,9,58,-20,62,-14,9);
  p(A,-22,-60,4,-64,20,-58,27,-29,20,8,-20,9);
  p(high?R:S,12,-56,23,-51,28,-24,20,-27);
  for(let y of [14,25,36])p(A,-18,y,17,y-3,17,y+4,-17,y+9);
  box(N,-26,-47,15,48,4,3);
  l(M,3,-22,-39,-22,-9);
  box(R,-21,42,42,12,1,3);
  if(high){layer(24,-11,0,.38);sub(0,0,23.6);end()}
}
function tails(){
 if(!high)return;
 const wind=run*(.21+.06*cos(step))+.06*blast;
 if(side){
   layer(-14,45,.18+wind+.032*sin(t*2.7));
   p(B,-8,0,8,0,17,79,-2,61,-13,68);f(R,-6,4,6,4,12,70,1,55,-9,60);l(H,2,-6,9,-8,57);end()
 }else twin(s=>{
   layer(23,39,-.19-.032*sin(t*2+s)+s*run*.09*sin(step));
   p(B,-11,5,9,-1,28,96,5,72,-11,79);
   f(R,2,2,7,2,23,87,1,63,-8,68);
   l(H,2,6,11,18,71);end()
 })
}
function foot(s){
 const q=(step/TAU+(s===1?.5:0)+5)%1;
 const u=clamp((q-.54)/.46),lift=sin(u*PI)**1.45;
 return {z:(q<.54?1-q/.27:-1+ease(u)*2)*run,h:lift*run,a:run*(.37*sin(PI*u*2)+.12*sin(PI*u))};
}
function leg(s,bob){
 const m=foot(s),hip=side?-2:s*17,hy=205+bob;
 const x=side?m.z*46:s*(25+armour*4+(high?6:0))+m.z*1.5,y=382-m.h*(side?28:19)+(side?0:m.z*(back?-1:1)*10);
 const midx=(x+hip)/2+(side?1+run*(8+14*m.h):s*1),midy=(hy+y)*.5-1;
 segment(hip,hy,midx,midy,h=>{
   p(side&&s<0?N:'#252337',-17,1,17,1,14,h+4,-14,h+4);
   f(D,-14,3,-3,5,-7,h-7,-12,h-5);
   if(armour){p(D,-16,25,15,25,13,h-19,1,h-10,-14,h-20);f(A,-13,31,-3,32,-8,h-20,-12,h-22);l(high?V:M,3,-13,36,2,42,14,37)}
 });
 segment(midx,midy,x,y,h=>{
   p(N,-14,-3,14,-3,16,h+4,-15,h+4);
   f(D,-12,5,-5,8,-7,h,-13,h);
   if(armour){
    p(A,-15,7,15,7,13,h-15,1,h-9,-15,h-16);
    for(let j=0;j<3;j++){
     const z=19+j*(h-42)/3;
     p(j===0&&high?R:M,-16,z-2,0,z+4,15,z-2,15,z+6,1,z+12,-16,z+6);
     f(j===0&&high?H:S,-14,z,0,z+6,13,z,12,z+2,0,z+9,-14,z+3)
    }
    if(!back){
     p(high?D:M,-17,-6,0,-13,17,-6,16,10,1,20,-16,10);
     f(high?V:L,-14,-4,0,-10,14,-4,8,1,-3,5);
     l(high?H:A,2.3,-12,7,0,13,12,7)
    }else box(D,-14,-9,28,21,3,3)
   }else{
    // Leave the knee, trouser fabric and boot visible around the smaller guard.
    l(A,2.2,-10,1,-10,7);
    const top=9,dh=(h-29)*.25;
    path(D,[-15,top,-8,top-3,13,top-3,15,top+dh*4,-12,top+dh*4+3],2.7);
    for(let j=0;j<4;j++){
     const y=top+dh*j;
     path(back?D:A,[-14,y,0,y+2,14,y,14,y+dh-3,0,y+dh-1,-14,y+dh-3],2.1);
     l(back?A:M,2.4,-12,y+1.8,0,y+3.7,12,y+1.8);
     if(!back)f(D,4,y+4,13,y+2,13,y+dh-4,7,y+dh-3)
    }
   }
 });
 layer(x,y,side?m.a:0,side?1:s);
 const toe=side?32:back?16:22;
 p(N,-16,-10,14,-10,18,4,toe,10,toe,17,-17,17);
 f(A,-13,-6,12,-6,14,1,-13,4);
 l(armour?S:M,2.2,-12,-5,11,-5);
 f(armour?R:B,-15,11,toe-2,10,toe-2,15,-15,15);
 if(high){p(R,-17,-19,16,-19,15,-7,1,-3,-17,-8);l(H,2,-14,-16,14,-16)}
 end()
}
function shoulder(s){
 if(!armour){
   if(side){
     box(D,-17,-12,34,26,5,3);
     p(A,-18,-11,-8,-15,9,-14,18,-8,16,5,1,10,-16,4);
     f(M,-15,-10,-6,-13,8,-12,15,-7,13,-3,-11,-3);
     l(S,2.2,-13,-9,-6,-11,6,-10);
     l(I,2.4,-10,1,0,4,12,0);
   }else{
     path(D,[-11,-6,18,-7,23,6,5,14,-11,10],3.2);
     p(A,-14,-10,0,-16,19,-9,26,3,12,3,-1,9,-13,4);
     f(M,-11,-9,0,-13,17,-7,21,0,10,-2,-8,-1);
     l(S,2.4,-9,-9,-1,-12,15,-7);
     f(D,-8,1,6,-1,12,1,0,6);
   }
   return
 }
 if(side){
  box(A,-17,-13,36,30,6,3.6);f(S,-14,-8,-10,-11,12,-11,15,-7,-12,-4);
  l(high?V:L,4,-10,3,11,3);return
 }
 p(D,-12,-12,5,-19,25,-11,32,11,18,9,8,19,-10,14);
 p(high?R:M,-17,-10,3,-21,24,-14,31,3,13,2,4,9,-13,3);
 f(high?V:S,-14,-10,3,-18,22,-12,27,-1,13,-3,-9,1);
 l(high?H:W,2.8,-8,-10,4,-16,20,-11);
 l(I,3.5,-4,0,15,-6);
 if(high)l(L,2.2,3,5,10,0,24,-1)
}
function fist(open){
 p(N,-11,-4,10,-5,15,4,13,18,8,22,-9,22,-14,18,-14,3);
 f(A,-11,1,7,-1,11,4,9,7,-11,8);
 if(open>.2){
   layer(2,7,0,.76+.3*open,.76+.3*open);driver(0,0,10,true,beat);end();
   for(let i=0;i<3;i++)box(D,-12+i*8,15,7,6+open*(i===1?11:7),2,1.8)
 }else{
   l(A,2,-7,15,7,15);l(D,3,-9,10,-8,17);
   path(D,[-14,3,-9,2,-7,12,-14,14],2.4)
 }
}
function arm(s,near=false){
 let firing=s===frontHand,up=firing?0:ease(guard);
 const z=foot(s).z,sh=side?0:(high?50:46)*s,sy=-53+2*z;
 let ex=side?-5-z*23:57*s,ey=10+2*sin(t*2.6+s)-run*3;
 let hx=side?5-z*46+run*8:(59+3*sin(t*1.9+s))*s,hy=66-run*5-(side?12*abs(z):12*z);
 // One hand on his hip, free hand keeping time. Walk blends back to a full swing.
 const rest=(1-run)*(1-guard)*(1-raise);
 const sound=high&&s>0&&!side&&!back?rest:0;
 if(!side&&lv===1&&s===(back?1:-1)){
   ex=mix(ex,s*(armour?79:76),rest);ey=mix(ey,3,rest);
   hx=mix(hx,s*(armour?47:43),rest);hy=mix(hy,43,rest);
 }else if(!side){
   hx+=s*rest*(armour?12:10);hy-=rest*5;ex+=s*(armour?11:7)*rest;
 }else{
   hx+=(s>0?9:-21)*rest;ex+=(s>0?-3:-9)*rest;
   hy-=(s<0?9:3)*rest
 }
 if(sound>0){
   ex=mix(ex,72,sound);ey=mix(ey,14,sound);
   hx=mix(hx,107,sound);hy=mix(hy,-32+3*sin(2.75*t),sound)
 }
 // Brace the torso and tip the upper-arm speakers outward. Both hands
 // stay away from the wave, freeing the shoulder array to lead the attack.
 if(raise>0){
   const q=ease(raise)*(1-guard), recoil=blast*(overdrive?1:.65);
   if(side){
     ex=mix(ex,near?-21-11*recoil:24, q);
     ey=mix(ey,near?6:-2,q);
     hx=mix(hx,near?(overdrive?-44:11)-15*recoil:54,q);
     hy=mix(hy,near?(overdrive?51:47):36,q)
   }else{
     ex=mix(ex,s*(overdrive?92:75)+s*recoil*6,q);
     ey=mix(ey,overdrive?-15:0,q);
     hx=mix(hx,s*(overdrive?118:69)+s*recoil*10,q);
     hy=mix(hy,overdrive?27:54,q)
   }
 }
 if(up){
   const ax=side?.46:-s*.21,reach=113-12*blast;
   const vx=ax*reach,vy=34,d=hypot(vx,vy),bend=(side?1:s)*sqrt(max(0,59*59-d*d*.25));
   ex=mix(ex,sh+vx*.48-vy/d*bend,up);ey=mix(ey,sy+vy*.48+vx/d*bend,up);
   hx=mix(hx,sh+vx,up);hy=mix(hy,sy+vy,up)
 }
 segment(sh,sy,ex,ey,h=>{
  p(D,-14,-3,13,-3,14,h,-14,h);
  f(A,-11,2,-5,1,-7,h-3,-11,h-3);
  f(N,10,3,12,h-3,4,h-2);
  if(armour){
   for(let j=0;j<3;j++)l(M,3,-12,21+j*8,11,23+j*8);
   if(!side||near){
     const r=high?10.65:9.8;
     // As the hand rises under the hologram, roll the cabinet toward the viewer.
     layer(side?1:15-20*sound,h*(.53+.012*sound),.49*sound);
     stack(0,-r-.75,r,2);
     end()
   }
  }else{
   // The smaller cabinets are strapped directly to the first suit.
   for(let j=0;j<4;j++){
     const y=h*(.21+j*.143),d=h*.104;
     path(A,[-12,y,11,y+1,12,y+d+1,-12,y+d],1.85);
     l(M,1.8,-11,y+1.6,7,y+2)
   }
   if(!side||near){
     stack(side?1:14,h*.50-9.05,8.3,2,back?2:0)
   }
  }
 },side?1:s);
 disc(A,ex,ey,12,3.8);
 segment(ex,ey,hx,hy,h=>{
  p(R,-13,2,12,0,15,h,-13,h);
  f(V,-11,5,-5,6,-6,h-7,-11,h-7);f(B,10,4,12,h-2,4,h-6);
  if(armour){
   p(high?D:A,-13,5,8,3,18,10,15,h-10,6,h-4,-10,h-10);
   for(let j=0;j<3;j++){
    const y=h*(.24+.19*j);
    l(high&&j===1?V:S,3,-5,y,9,y-3)
   }
   if(high)l(R,3,-10,8,-8,h-13);
  }else{
   // Keep more of the red sleeve exposed than on the full suit.
   const d=max(1,(h-18)*.25);
   path(B,[-2,6,13,5,13,h-10,-2,h-10],2.2);
   for(let j=0;j<4;j++){
    const y=6+d*j;
    path(A,[0,y+1,12,y,12,y+d-1,0,y+d],1.8);
    l(M,1.6,2,y+2.4,10,y+1.6)
   }
  }
  if(high){
    p(R,4,3,19,-5,22,15,19,h-11,8,h-6,13,h*.55);
    f(V,9,5,17,0,19,16,16,h-14,13,h-10,15,h*.48);
    l(T,2,12,5,17,3,17,13)
   }
   box(N,-13,h-7,27,9,1,2.8);
  if(high)l(H,2.5,-9,h-3,11,h-3)
 },side?1:s);
 const a=atan2(ex-hx,hy-ey);
 layer(hx,hy,mix(a,-1.87,sound),side?1:s);
 if(sound>.72){
  p(D,-11,-4,10,-4,8,14,0,24,-9,25,-15,7);
  path(A,[1,5,10,0,20,7,21,12,14,15,5,13],2.5);l(M,2,8,4,16,9);
  for(let j=0;j<3;j++){
   layer(-10+j*6,15,-.24+.13*j);box(j===2?A:D,-3.4,0,7.5,16+j*2,2,2.3);l(M,1.6,-.7,3,-.8,11+j*2);
   end()
  }
 }else fist(up);

 end();
 if(sound>.76){
   layer(hx+24,hy-39,0,.82,1);g.globalAlpha*=ease((sound-.76)/.24);
   glow(0,0,43,V,.48);l(H,1.3,-27,0,27,0);
   for(let k=-5;k<=5;k++){
    let amp=3+(1-abs(k)/6)*(6+13*(.5+.5*sin(t*6.6+k*1.27))+beat*4);
    l(B,5,k*4.7,-amp,k*4.7,amp);l(V,3.4,k*4.7,-amp,k*4.7,amp);
    l(T,2.2,k*4.7,-amp*.7,k*4.7,amp*.7)
   }
   end()
 }
 layer(sh,sy,side?-.04:-s*.05,side?1:s);shoulder(s);end()
}
// Speakers fixed to the upper back. The frame tilts out from its hinge
// independently of the head and arm joints. Viewed from behind, show its grille.
function shoulderArray(){
 const count=high?3:2,r=high?13:11.9,d=2*r+1.5;
 const baseY=high?-23:-24,top=baseY-(count-1)*d;
 const w=r+4,roof=top-r-5;
 for(const s of [-1,1]){
  if(side&&s===1)continue;
  const spread=(side?.39:high?.279:.31)+(.09+(overdrive?.18:0))*raise+.07*blast+.028*beat+.018*run*sin(step*s);
  layer(side?-36:s*(high?61:57),-62,s*spread,s);
  // The lower bracket fits behind the pauldron, even in profile.
  path(D,[-28,15,-18,-12,6,-20,11,0,-8,23,-21,25],3);
  l(M,3,-20,13,-12,-7,5,-12);
  box(N,-9,-25,18,34,3,3);
  path(A,[-w,baseY+r,-w,roof+6,-w+7,roof,w-5,roof,w,roof+6,w,baseY+r-2,w-5,baseY+r+4,-w+5,baseY+r+4],3.4);
  f(high?H:L,-w+1,roof+7,-w+8,roof+2,w-6,roof+2,w-3,roof+5,-w+6,roof+5);
  path(high?R:D,[w-2,roof+10,w+3,roof+13,w+3,baseY+6,w-2,baseY+11],2.1);
  l(high?H:S,1.8,w+.4,roof+15,w+.4,baseY+5);
  for(let j=0;j<count;j++)pickup(0,top+j*d,r,'rack');
  if(!back){
    for(let j=0;j<count;j++){
      const q=clamp(beat+.12*sin(7*t-j*1.3)+.14*raise);
      driver(0,top+j*d,r,high?j!==1||q>.56:j===1||q>.56,q,high?H:S);
    }
  }else{
    for(let j=0;j<count;j++){
      const y=top+j*d;
      box(I,-r,y-r,r*2,r*2,3,1.9);
      disc(D,0,y,r-2,1.8,M);
      for(let i=-1;i<=1;i++)l(i===0?H:A,2.7,-r+4,y+2+5*i,r-4,y-2+5*i)
    }
  }
  end()
 }
}
function human(pose){
 const bob=-4*run*abs(cos(step))+.95*sin(t*2.7)*(1-run)+3.8*raise;
 let far=side?-1:frontHand===-1?1:-1;
 if(!side&&guard>.3)far=frontHand;
 const chestY=151+bob+(overdrive?raise*7-blast*8:0);
 const tilt=side?.19*(pose.dash||0)+.073*run-.061*blast+.017*sin(t*2.2):.012*sin(t*2.4)+.019*sin(step)*run-.028*blast*frontHand;
 const drift=side?run*3-5*blast:1.4*sin(step)*run;
 let first=side?-1:foot(1).z*(back?-1:1)>0?-1:1;
 layer(drift,chestY,tilt);tails();end();
 leg(first,bob);leg(-first,bob);
 layer(drift,chestY,tilt);
 if(armour)shoulderArray();
 if(side||back)arm(far);
 if(back)arm(-far);
 box(N,-12,-85,24,32,3);box(M,-10,-76,20,6,0,2);
 if(!armour)harness();else if(side)profile();else chassis();
 if(high&&!back&&!side){
   twin(()=>{p(A,12,48,33,39,45,61,33,74,12,63);f(D,16,52,31,46,40,59,32,68,16,61);l(R,3,23,55,33,51,36,58)})
 }
 if(!back){if(!side)arm(far);arm(-far,true)}

 layer(side?3:0,-109+.3*sin(t*2),.022*sin(t*1.8)+.032*blast-.5*tilt+.026*(1-run));
 head();end();
 end()
}

// Варлорд Прайм. Floating keel, folding arrays and two different armatures.
function horns(){
 for(let s of [-1,1]){
  if(side&&s===1)continue;
  layer(side?-21:s*33,-29,0,side?-.92:s);
  p(D,-6,6,3,-13,27,-28,44,-61,43,-21,23,4,8,13);
  f(A,0,-1,6,-11,29,-26,41,-51,38,-31,33,-20,16,-7);
  f(N,2,6,30,-16,40,-28,40,-20,21,2,8,10);
  f(L,6,-11,28,-26,40,-49,30,-23,12,-10);
  p(R,15,-1,23,-16,34,-22,25,-6);
  f(H,20,-6,24,-14,30,-17,25,-11);
  l(V,2.5,28,-13,39,-28,42,-44);
  end()
 }
}
function crown(){
 horns();
 if(side){
  p(N,-34,-32,-20,-52,13,-52,30,-42,32,-10,40,-2,34,15,27,18,20,48,-6,46,-29,19);
  f(A,-32,-29,-18,-49,11,-49,26,-40,-4,-42,-27,-17);
  f(M,-15,-48,7,-49,23,-43,-6,-44);
  p(D,2,-28,28,-33,31,-12,10,-7);
  l(L,3,10,-23,24,-27);l(S,3,13,-17,24,-20);
  p(I,-6,-6,37,-13,38,-1,29,13,5,8);
  f(V,-1,-4,36,-9,35,-4,27,5,7,1);l(T,2,14,-3,34,-6);
  p(A,-6,8,27,16,21,43,3,39);
  f(N,5,12,21,18,17,39,9,36);
  for(let j=0;j<3;j++)l(S,2.5,8+j,18+6*j,22-j,21+6*j);
  layer(-24,1,-.08);stack(0,-15.75,15,2);end();
  return
 }
 p(N,-37,-31,-28,-48,-11,-53,11,-53,28,-48,37,-31,37,6,27,34,12,49,-12,49,-27,34,-37,6);
 twin(()=>{
  p(A,0,-53,17,-53,34,-43,40,-13,22,-4,0,-11);
  f(M,4,-51,17,-51,32,-42,30,-36,20,-40,4,-42);
  f(D,23,-37,32,-41,38,-15,28,-12,12,-18);
  f(S,17,-50,31,-42,31,-39,14,-45);
  if(!back){
   box(I,15,-38,12,27,2,2);meter(18,-13,6,22,3,1.3);
   f(M,1,39,30,10,34,12,22,35,11,46)
  }
  layer(45,1,.087);
  p(D,-10,-30,13,-30,19,-22,19,22,11,30,-9,30,-16,21,-16,-20);
  f(R,13,-23,17,-20,17,20,13,24);
  if(!back)stack(0,-13.25,12.5,2);
  else for(let j=0;j<6;j++)l(j===1?V:M,3,-9,j*8-18,10,j*8-22);
  end()
 });
 if(back){
  box(D,-25,-41,50,77,7,4);driver(0,-18,18,0);
  for(let j=0;j<4;j++)l(j===3?V:M,4,-15,6+6*j,15,6+6*j);
  return
 }
 p(D,-13,-50,0,-57,13,-50,9,-16,0,-7,-9,-16);
 box(I,-6,-49,12,33,3,2.5);
 meter(-3,-18,6,30,4,0);
 p(A,-31,0,31,0,23,30,11,46,-11,46,-23,30);
 p(N,-25,7,25,7,20,31,8,45,-8,45,-20,31);
 twin(()=>{
  for(let j=0;j<4;j++)l(j<2?L:M,3.1,11,15+5*j,18-j,12+5*j);
  f(M,9,42,23,26,18,37,11,46)
 });
 p(S,-8,12,0,10,8,12,5,37,0,42,-5,37);
 f(W,-4,15,1,14,0,37,-3,35);l(I,2.6,2,15,2,36);
 p(I,-34,-16,-9,-11,0,-7,9,-11,34,-16,31,2,16,8,7,8,0,13,-7,8,-16,8,-31,2);
 f(B,-31,-11,0,-4,31,-11,26,3,0,8,-26,3);
 f(V,-29,-8,-5,-4,0,-1,5,-4,29,-8,24,-1,0,6,-24,-1);
 l(T,2.7,-25,-5,-3,-1,0,2,3,-1,25,-5);glow(0,0,25,V,.3+.4*beat);
 spark(16*sin(t*1.72),0,5+beat*3,.7)
}
function tower(s){
 const sweep=side?.33+.08*raise:.33+.035*sin(t*2.4)+.13*raise;
 layer(side?-51:78*s,144,side?-sweep:s*sweep,side?-1:s);
 path(D,[-38,6,-12,-43,19,-35,17,27,-11,37,-29,17],4);
 l(M,5,-29,10,-16,-18,9,-16);
 p(A,-25,4,-26,-124,-17,-137,19,-137,27,-126,26,-4,16,8,-18,8);
 f(L,-23,-123,-16,-134,17,-134,21,-130,-13,-129);
 path(R,[23,-119,30,-126,31,-42,25,-27],3);
 l(H,2.8,27,-112,28,-48);
 for(let j=0;j<3;j++){
   const y=-107+j*43;
   if(emitters)pickup(0,y,20.8,'rack');
   if(!back){
     const q=clamp(beat+.18*sin(t*7-1.7*j));
     driver(0,y,20.8,j!==1||q>.52,q,L)
   }else{
     box(N,-21,y-20,42,40,5,2.8);
     disc(D,0,y,16,2.5,M);
     for(let m=-1;m<=1;m++)l(m===0?H:A,4,-13,y+3+m*8,13,y-3+m*8)
   }
 }
 end()
}
function hull(){
 // Gravity fins and the long triangular bass resonator underneath the core.
 const w=side?.66:1;
 layer(0,0,0,w);
 twin(()=>{
  layer(44,279,-.13-.06*sin(3*t)-.14*run);
  p(N,-13,-14,17,-20,22,28,5,15,-5,58,-14,28);
  f(B,-6,-8,12,-14,16,20,3,10,-6,43);
  l(V,3,12,12,8,-7,-2,-4,-4,21);
  end()
 });
 p(N,-47,269,47,269,43,307,0,397,-43,307);
 twin(()=>{
  p(D,2,306,46,289,39,320,1,396);
  f(A,8,328,40,304,34,322,6,365);
  f(I,8,342,30,328,9,373);
  f(R,0,321,37,299,29,319,0,337);
  l(H,2,9,321,35,305);
 });
 p(R,-7,325,0,316,7,325,3,395,0,405,-3,395);
 f(T,-2,335,0,330,2,337,0,391);
 p(R,-57,276,57,276,50,302,0,320,-50,302);
 f(V,-53,280,53,280,49,289,0,303,-49,289);
 box(I,-15,282,30,23,5,3);pulseMark(0,294,9,H);
 p(N,-69,170,-34,138,34,138,69,170,50,252,43,282,-43,282,-50,252);
 for(let j=0;j<3;j++){
  let n=242+j*13,w=48-j*3;
  p(A,-w,n,0,n+9,w,n,w-1,n+13,0,n+23,-w+1,n+13);
  f(M,-w+4,n+3,0,n+13,w-4,n+3,w-5,n+8,0,n+15,-w+4,n+8)
 }
 twin(()=>{
  p(D,4,148,39,136,67,151,73,188,49,243,34,229,20,202);
  f(A,10,151,37,139,63,153,54,168,28,183);
  p(R,7,150,34,135,51,139,32,170,12,185);
  f(V,14,150,36,138,46,140,33,154,21,164);
  l(H,3,20,148,35,140,45,141);
  f(R,58,181,70,175,51,235,41,246,49,211);
  layer(37.8,154.8,-.15);
  if(!side)stack(0,-8,9.8,3);
  end();
  p(A,26,210,55,197,56,235,35,260,20,247);
  for(let j=0;j<3;j++)l(j===0?L:N,4,30,218+j*10,52-j*2,211+j*9)
 });
 box(N,-14,143,28,47,4);pulseMark(0,164,10,V);
 if(back){box(D,-31,182,62,75,9);driver(0,209,23,0);for(let j=0;j<3;j++)l(j===1?V:M,3,-13,237+j*6,13,237+j*6)}
 else if(!side){sub(0,219,38,beat);if(wp===0)pin(0,219)}
 end();
 if(side){
  p(N,8,165,34,177,42,205,39,239,24,252,16,234);
  layer(36,217,0,.45);sub(0,0,37,beat);if(wp===0)pin(0,0);end()
 }else if(back&&wp===0)pin(0,219)
}
function titanShoulder(){
 p(N,-36,-13,8,-35,50,-17,64,14,36,8,5,34,-30,25);
 p(R,-35,-16,4,-40,49,-24,62,4,35,-2,4,21,-32,13);
 f(V,-30,-15,5,-36,47,-21,53,-6,25,-11,0,7,-29,4);
 f(B,4,17,32,-7,48,-5,34,-1,16,12);
 l(H,4,-25,-14,4,-33,39,-21);l(T,2.7,4,-32,22,-26);
 p(N,-20,-7,-3,-17,26,-9,6,5);
 f(L,-12,-7,-2,-12,15,-8,1,-5);
 l(A,4,-23,18,3,25,19,14)
}
function claw(q){
 p(D,-18,-4,17,-5,22,23,12,32,-14,30,-22,22);
 f(A,-15,0,13,-1,15,13,-17,9);
 f(R,-14,13,14,15,12,22,-13,21);
 for(let j=0;j<4;j++){
   layer(-15+10*j,25,(j-1.5)*(-.085-q*.14));
   let h=17-(j===3?5:0);
   box(D,-5,0,10,h,2,2.6);l(V,2.2,0,1,0,h-2);
   layer(0,h,.17+(j-1.3)*.06);
   p(N,-4,-1,5,-1,4,10,-1,18,-5,10);
   f(M,-3,0,2,0,0,11,-3,9);end();end()
 }
 layer(-18,10,.86+.19*raise);box(A,-6,-5,12,25,3,3);box(D,-6,13,12,16,3,3);l(V,3,-3,1,-3,20);end()
}
// Both muzzle rails separate as the piston extends. The outer steel shoes
// become the two striking faces; the muzzle folds into the centre housing.
function resonator(pose){
 const morph=pose.slam?.morph||0,hot=wp===1,ignite=hot?pose.buildup||0:0;
 const extension=HAMMER_STROKE*morph, tip=56+extension, heat=pose.slam?.charge||ignite;
 const spreadHead=ease((morph-.32)/.68),faceSign=back?1:-1;
 box(N,-18,-12,36,49,6,3.7);
 box(A,-13,3,26,44+extension,4,3.5);
 box(N,-9,10,18,34+extension,3,2);
 l(R,5,0,12,0,39+extension);
 if(morph>.06){
   for(let d of [-1,1])l(S,2.8,d*9,28,d*9,26+extension);
   box(D,-18,21,36,12,3,3);l(V,3,-12,26,12,26);
   if(extension>51){
     const y=extension-17;
     box(N,-16,y,32,16,3,2.6);
     l(heat>.5?Y:V,3,-12,y+7,12,y+7);
     l(A,2,-12,y+12,12,y+12);
   }
   box(R,-16,19+extension,32,16,3,2.6)
 }
 layer(0,extension);
 box(A,-24,7,48,40,7);
 box(I,-24,31,48,25,5,3.3);
 box(hot?L:V,-18,44,36,11,2,2);
 box(W,-12,50,24,4,1,0);
 if(spreadHead>0){
   const span=16+46*spreadHead;
   box(N,-span,7,span*2,46,5,3);
   box(D,-span+2,11,2*span-4,34,5,2);
   l(R,5,-span+4,24,span-4,24);
 }
 twin(s=>{
   const spread=(hot?3+2*raise:0)+31*spreadHead;
   layer(spread,spreadHead*6);
   p(N,12,-9,26,-12,36,5,32,44,18,50,13,37);
   f(A,16,-6,24,-9,32,5,28,35,19,42);
   p(R,14,4,26,0,32,6,29,39,19,47,15,35);
   f(V,18,7,25,4,29,8,26,36,22,38);
   for(let j=0;j<3;j++)l(j===1&&hot?W:I,3,17,13+9*j,29,10+9*j);
   l(S,2.3,21,44,28,38);
   if(spreadHead>.01){
     // The end cap lies exactly at 31 + 28 + 27 = 86 when deployed.
     const active=s===faceSign;
     layer(28,0,0,spreadHead,1);
     f(I,-3,-10,4,-16,19,-16,27,-8,27,46,19,54,4,54,-3,48);
     f(A,0,-9,5,-13,17,-13,21,-9,21,47,17,51,5,51,0,47);
     f(M,5,-13,17,-13,21,-9,21,2,10,-5,1,-5);
     box(N,1,-8,15,54,3,1.7);
     for(let j=0;j<3;j++)box(active&&heat>.5?Y:V,4,-5+j*17,9,13,1.5,0);
     f(S,17,-10,19,-12,24,-7,24,45,19,50,17,48);
     f(M,17,10,24,5,24,34,17,40);
     f(I,20,-7,25,-7,25,45,20,45);
     if(active){
       f('#fff4cf',23,-8,27,-8,27,46,23,46);
       if(heat>0){
         g.save();g.globalAlpha=heat;g.globalCompositeOperation='lighter';
         l('#ff6a2b83',15,24,-8,24,46);
         l('#ffb443',6,24,-8,24,46);
         g.restore()
       }
     }else{
       f(L,23,-8,27,-8,27,46,23,46);
       l(A,2,24,6,24,32)
     }
     end()
   }
   end()
 });
 if(spreadHead>.03){
   layer(0,0,0,spreadHead,1);
   path(A,[-25,6,-17,-1,17,-1,25,6,25,43,14,52,-14,52,-25,43],3.4);
   box(N,-20,5,40,38,8,2.6);
   pulseMark(0,24,15,heat>.62?Y:H);
   l(M,2.6,-14,36,0,39,14,36);
   box(I,-49,46,98,10,4,2);
   l(A,3,-40,50,-16,50,-12,53,12,53,16,50,40,50);
   l(M,2,-11,51,11,51);
   end()
 }
 end();
 box(D,-18,-12,36,40,5,3.3);
 driver(0,8,14.6,1,beat);
 const faceX=faceSign*(28+(FACE_RADIUS-28)*spreadHead);
 const faceY=extension+(FACE_CENTER-6)+6*spreadHead;
 if(spreadHead>0){
   glow(faceX,faceY,41,'#ff7d2e',spreadHead*(.13+.57*heat+.57*blast));
 }else glow(0,tip-2,34+14*heat,hot?V:'#ff8135',.08+.65*heat+.55*blast);
 if(wp){
   if(spreadHead>0)pin(faceX,faceY);
   else pin(0,tip);
   const m=base.inverse().multiply(g.getTransform());
   origin.angle=atan2(m.d,m.c);
   origin.baseX=m.e;origin.baseY=m.f;
   origin.morph=morph
 }
}
// Convert an actual screen-space aim point to the arm's local coordinates,
// including torso lean, hover, CSS scale, and the mirrored left profile.
function localPoint(m,x,y){
 const k=m.inverse();
 return {x:k.a*x+k.c*y+k.e,y:k.b*x+k.d*y+k.f}
}
// This is the wrist trajectory in a vertical plane on the weapon side.
// The head and its short motion trail use this same curve in both profiles.
function swingPath(u,room){
 const q=fallPhase(u);
 // Wind the hammer up over the shoulder. It accelerates through a quarter
 // turn to meet the floor with a horizontal handle and a vertical head.
 const a=mix(-1.43,0,q);
 const reach=HEAD_END*cos(a)+FACE_RADIUS*abs(sin(a));
 const x=mix(side?120:216,plantedWrist(side),q)+36*sin(PI*q);
 return {x:min(x,room-reach),y:mix(146,465-FACE_RADIUS,q),a}
}
function sweepTrail(m,pose,edge,room,scale){
 const u=pose.slam.swing;
 if(u<=.145||u>=1)return;
 const alpha=ease((u-.145)/.27)*(1-ease((u-.8)/.2));
 const samples=[];
 for(let j=0;j<=10;j++){
   const q=j/10;
   const a=swingPath(max(0,u-.26*(1-q)),room);
   samples.push({q,...a})
 }
 // Draw the taper behind the real striking face.
 function at(p,along,across){
   const x=p.x+along*cos(p.a)-across*sin(p.a);
   const y=p.y+along*sin(p.a)+across*cos(p.a);
   const v=localPoint(m,pose.x+edge*x*scale,pose.y+(y-465)*scale);
   return [v.x,v.y]
 }
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=alpha;
 const ribbon=(d,h,w,c)=>{
   const points=[];
   for(const a of samples)points.push(...at(a,d,h));
   for(let j=samples.length-1;j>=0;j--){
     const a=samples[j];points.push(...at(a,d-w*a.q,h))
   }
   f(c,...points)
 };
 ribbon(HEAD_CENTER+26,FACE_RADIUS-2,54,'#ff542530');
 ribbon(HEAD_CENTER+25,FACE_RADIUS,6,'#ff995786');
 ribbon(HEAD_CENTER-19,FACE_RADIUS,4,'#ffdfa3b0');
 ribbon(HEAD_CENTER+25,FACE_RADIUS-26,8,'#ff452c50');
 g.restore()
}
function cannonPose(pose,sx,sy,sign){
 const m=base.inverse().multiply(g.getTransform()),slam=pose.slam;
 const idleX=side?72:sign*163,idleY=side?294:285;
 let wx=idleX,wy=idleY+4*sin(t*1.85),angle=sign>0?.25:PI-.25;
 const aimTo=a=>angle+=(pose.beam?1:raise)*atan2(sin(a-angle),cos(a-angle));
 if(wp===1&&raise>0){
   // First extend the arm, then swivel round the wrist. At point-blank
   // range the elbow tucks back to keep the muzzle behind the aim point.
   const target=Number.isFinite(pose.tx)&&Number.isFinite(pose.ty)?
     localPoint(m,pose.tx,pose.ty):localPoint(m,pose.x+cos(pose.aim)*pose.h*20,pose.y+sin(pose.aim)*pose.h*20);
   const dx=target.x-sx,dy=target.y-sy,len=hypot(dx,dy);
   const reach=min(160-13*blast,max(0,len-90));
   let x=sx+(side?0:sign*59)+dx/max(.01,len)*reach*(side?1:.50);
   let y=sy+dy/max(.01,len)*reach*(side?.84:.76)+(side?34:23);
   // Route upward shots around the shoulder pods, not through the visor.
   if(!side)x=sign*max(108,abs(x)+max(0,sy-y)*.25);
   const r=hypot(x-sx,y-sy);
   if(r>171){x=sx+(x-sx)*171/r;y=sy+(y-sy)*171/r}
   wx=mix(wx,x,raise);wy=mix(wy,y,raise);
   // During the lift the wrist still has to stay behind a close target.
   const gap=hypot(target.x-wx,target.y-wy);
   if(gap<64){
     const q=gap>.01?atan2(target.y-wy,target.x-wx):atan2(dy,dx);
     wx=target.x-64*cos(q);wy=target.y-64*sin(q)
   }
   aimTo(atan2(target.y-wy,target.x-wx))
 }else if(slam){
   const {lift,swing,coil,returning,pull}=slam;
   const k=pose.h/470,edge=side?flip:sign;
   const room=pose.bounds?((edge>0?pose.bounds-pose.x:pose.x)-2)/k:Infinity;
   const path=swingPath(swing,room);
   // Keep the entire lower face level through the impact and recoil.
   // Lift the head clear of the floor before folding the two shoes.
   const x=pose.x+edge*path.x*k, y=pose.y+(path.y-465-85*pull)*k;
   const goal=localPoint(m,x,y);
   const vertical=atan2(m.a*flip,-m.c*flip);
   const raised=lift*(1-returning);
   wx=mix(wx,goal.x,raised)-sign*13*coil;
   wy=mix(wy,goal.y,raised)+9*coil;
   angle=mix(angle,vertical+sign*(path.a-PI/2),raised)+sign*.14*coil;
   if(pose.bounds&&lift<1){
     const a=PI/2+sign*(angle-vertical);
     const outer=(60+HAMMER_STROKE*slam.morph)*cos(a)+(36+(FACE_RADIUS-36)*ease((slam.morph-.32)/.68))*abs(sin(a));
     const wristX=edge*(m.a*wx+m.c*wy+m.e-pose.x)/k;
     wx-=sign*max(0,wristX+outer-room)*k/abs(m.a)
   }
   sweepTrail(m,pose,edge,room,k)
 }
 // Constant-length upper arm and forearm, with the elbow on the outer bend.
 const vx=wx-sx,vy=wy-sy,d=max(.001,hypot(vx,vy));
 const flex=89*89-d*d*.25;
 // Smooth the last few degrees of extension at the reach limit.
 const bend=slam&&flex<400?20*Math.exp((flex-400)/800):sqrt(max(0,flex));
 let ex=sx+vx*.5-sign*vy*bend/d,ey=sy+vy*.5+sign*vx*bend/d;
 if(!side&&sign*(ex-sx)<-18){
   // Shorten the projected elbow depth for a foreshortened front pose.
   ex=sx-sign*18;
 }
 return {wx,wy,ex,ey,angle}
}
function titanArm(s,far,pose){
 const gun=s===frontHand;
 const sx=side?(far?-4:-7):s*85,sy=170+(far?2:0),sign=side?1:s;
 let ex=side?-29+11*s*run:105*s,ey=259+sin(t*2+s)*3;
 let wx=side?-22:114*s,wy=339+4*sin(t*2.3+s);
 let angle=0;
 if(gun){
   ({wx,wy,ex,ey,angle}=cannonPose(pose,sx,sy,sign))
 }else{
   const brace=pose.slam?pose.slam.lift*(1-pose.slam.returning):0;
   if(side){ex=-52-17*brace;ey=245;wx=-63-32*brace;wy=319-9*brace}
   else{wx-=s*10*sin(t*2.2);ex+=s*(7*raise+19*brace);wx+=s*(18*raise+31*brace);wy-=30*brace}
   if(guard>0){
     const q=ease(guard);
     ex=mix(ex,side?-15:s*136,q);ey=mix(ey,226,q);
     wx=mix(wx,side?63:s*75,q);wy=mix(wy,203,q)
   }
 }
 segment(sx,sy,ex,ey,h=>{
   box(N,-18,0,36,h,4);box(A,-12,3,24,max(5,h-9),3,2.5);
   for(let d of [-1,1])l(V,5,d*10,10,d*10,h-9);
   if((!side||!far)&&h>48){layer(side?3:21,h*.36);stack(0,0,13,2,1);end()}
 },sign);
 segment(ex,ey,wx,wy,h=>{
   p(N,-18,0,18,0,15,h,-15,h);
   for(let d of [-1,1]){l(R,6,d*10,5,d*9,h-6);l(H,2,d*9,4,d*8,h-7)}
   box(R,-21,1,42,19,5);l(H,3,-15,6,14,6);
   box(A,-18,h-11,36,14,4,3.4);l(I,3,-12,h-5,12,h-5);
 },sign);
 disc(N,ex,ey,21,4);disc(A,ex,ey,14,3);disc(R,ex,ey,7,3);
 if(gun){
   layer(wx,wy,angle-PI/2);resonator(pose);end()
 }else{
   layer(wx,wy,atan2(ex-wx,wy-ey),sign);claw(.5*raise);end()
 }
 if(!side||!far){layer(sx,sy,0,side?.72:s,side?.82:1);titanShoulder();end()}
}
function prime(pose){
 const wave=sin(2.6*t),sq=pose.slam;
 const sway=7*wave-run*(5+4*sin(step*.82))+blast*3;
 const bob=sq?mix(sway*(1-sq.wind),51,sq.dock)-8*sq.wind+9*sq.settle+5*sq.coil:sway;
 glow(0,448,40,V,.22+.11*wave);
 layer(0,396+bob);g.globalAlpha*=.72;
 const jet=(41-6*wave+13*run)*(1-.9*(sq?.dock||0));
 f(grad(0,jet,'#ff3138','#ff324000'),-10,0,10,0,1,jet);f(grad(0,jet*.7,'#fff5c2','#ff787900'),-4,0,4,0,0,jet*.7);
 for(let j=0;j<3;j++){
  let z=(t*1.3+j/3)%1;disc(null,0,6+z*42,8+z*24,1.8,'rgba(255,85,103,'+(.75*(1-z))+')',2+5*z)
 }
 end();
 const lean=side?.106*run-.056*blast+.11*(pose.dash||0):.022*sin(t*1.32)-.019*blast+.046*run*sin(step*.44);
 const tilt=sq?lean*(1-sq.dock)*(1-sq.wind)+frontHand*(.125*sq.dock-.09*sq.wind+.045*sq.settle):lean;
 layer(0,220+bob,tilt);g.translate(0,-220);
 if(!side)tower(-1);tower(1);
 if(side||back)titanArm(-frontHand,true,pose);
 if(back)titanArm(frontHand,false,pose);
 box(N,-18,112,36,52,4);l(M,4,-16,142,16,142);
 hull();
 if(!back){if(!side)titanArm(-frontHand,true,pose);titanArm(frontHand,false,pose)}
 layer(side?8:0,98,-.014*sin(t*2)+.06*blast);crown();end();
 end()
}

// Lobby portrait. The rising torso stops at the elbows; both forearms use
// fixed counter coordinates in deskCain after the tabletop is drawn.
function seated(){
 const breath=sin(2.16*t),nod=beat-.38;
 const bob=.79*breath+1.4*nod;
 layer(0,bob);
 if(armour)shoulderArray();
 box(N,-12,-85,24,32,3);box(M,-10,-76,20,6,0,2);
 if(armour)chassis();else harness();
 for(const s of [-1,1]){
   const sh=high?50:46,ex=s<0?76:69,ey=8-bob;
   layer(0,0,0,s,1);
   segment(sh,-53,ex,ey,h=>{
     box(D,-13,-4,26,h+7,4);
     f(A,-11,2,-6,2,-8,h-8,-11,h-4);
     for(let j=0;j<3;j++)l(M,3,-11,21+j*7,8,23+j*7);
     stack(s>0?13:1,23,high?10.6:armour?9.85:8.6,2)
   });
   disc(A,ex,ey,12,3.8);
   layer(sh,-53,-.05);shoulder(s);end();
   end()
 }
 layer(-1,-109+nod*3,-.052-.033*nod);
 head();end();end()
}

function draw(ctx,p){
 g=ctx;base=g.getTransform();lv=p.level||1;
 t=p.t||0;step=p.walk||0;run=p.move||0;raise=p.raise||0;blast=p.blast||0;guard=p.guard||0;wp=p.weapon||0;
 side=p.dir===1||p.dir===2;back=p.dir===3;flip=p.dir===1?-1:1;
 armour=lv>=2;high=lv>=3;u=lv===4;
 overdrive=!u&&!!p.mega;
 emitters=p.listen&&(!u||wp===0)?[]:null;
 const a=p.aim??(p.dir===1?PI:0);
 aim=flip<0?PI-a:a;frontHand=side?1:back?-1:1;
 beat=clamp(.17+.14*sin(t*3.7)+.44*Math.pow(max(0,cos(t*6.85)),6)+.78*blast+.18*raise);
 const n=u?470:high?410:397,h=p.h||400,k=h/n;
 origin={x:p.x,y:p.y-.61*h};
 layer(p.x,p.y,0,k*flip,k);g.lineJoin='miter';g.miterLimit=2.55;g.lineCap='butt';
 if(p.desk){seated();end();return origin}
 disc('#07061992',0,0,u?89:62,0,I,u?11:9);
 g.translate(0,u?-465:-400);
 if(u)prime(p);else human(p);
 end();
 if(emitters&&emitters.length){
   // There is only one damaging front. Its axis starts at the centre of the array.
   const focus=emitters.filter(e=>e.part!=='ear');
   const mean=k=>focus.reduce((sum,e)=>sum+e[k],0)/focus.length;
   origin={x:mean('x'),y:mean('y'),sources:emitters};
 }
 return origin
}
return {draw}
})();
