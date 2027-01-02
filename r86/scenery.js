// Room furniture. Coordinates are local to each object's original collision anchor.
// Shared silhouettes are also used by mimics until their first attack.
const props86=(()=>{
const K='#111120',D='#211d31',S='#484258',H='#a096a8',
      copper='#b3603d',brass='#e59856',sand='#ffcd8b',
      pale='#b8d2f0',sky='#6fe5ec',blue='#435379',
      teal='#419987',mint='#7ef6c4',violet='#aa82f1',pink='#f36d98',
      heat='#ff8730',coal='#392535';
const paths=new Map(),{sin,cos,PI}=Math;
let g,flash=false,t=0;
function path(d){
 let p=paths.get(d);
 if(!p){p=new Path2D(d);paths.set(d,p)}
 return p
}
function fill(c){return flash?'#fff9ed':c}
function P(d,c,b=K,w=1.6){
 const q=path(d);
 if(c){g.fillStyle=fill(c);g.fill(q)}
 if(b){g.strokeStyle=flash?'#ffe6d1':b;g.lineWidth=w;g.stroke(q)}
}
const L=(d,c,w=1.2)=>P(d,null,c,w);
function R(x,y,w,h,c){g.fillStyle=fill(c);g.fillRect(x,y,w,h)}
function E(x,y,a,b,c,s,w=1.3){
 g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);
 if(c){g.fillStyle=fill(c);g.fill()}
 if(s){g.strokeStyle=flash?'#fff':s;g.lineWidth=w;g.stroke()}
}
function glow(x,y,r,c){
 if(flash)return;
 const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c+'65');q.addColorStop(1,c+'00');
 g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)
}
function G(y,h,...stops){
 const q=g.createLinearGradient(0,y,0,y+h);stops.forEach((c,i)=>q.addColorStop(i/(stops.length-1),c));return q
}
function at(x,y,a,fn,z=1){
 g.save();g.translate(x,y);if(a)g.rotate(a);if(z!==1)g.scale(z,z);fn();g.restore()
}
function mirror(fn){g.save();fn();g.scale(-1,1);fn();g.restore()}
function start(context,x,y){
 g=context;g.save();g.translate(x,y);g.lineCap='round';g.lineJoin='round';flash=false
}
function shade(w,y=3){
 E(1,y,w+3,5,'#08091354');E(1,y,w,3,'#09091888')
}
function rivet(x,y,c=H){E(x,y,1.55,1.55,K);R(x-.8,y-.9,1.6,1.4,c)}
function plinth(w,h,stone,rim){
 g.save();g.scale(w/44,h/14);
 P('M-22 0V-5L-16 -14H16L22 -5V0Z',D);
 P('M-21 -5L-16 -14H16L21 -5Z',stone,K,1.1);
 L('M-20 -5H20M-15 -13H15',rim,1.2);
 L('M-14 -11L-17 -6M14 -11L17 -6',K,2);
 R(-7,-4,14,2,K);R(-5,-4,10,1,rim);g.restore()
}
function shard(c,a,s){
 P('M-7 0L-11 -24L0 -43L10 -26L7 -1Z',c);
 P('M-10 -24L0 -43L-3 -20L-6 -2Z',a,null);
 P('M0 -43L10 -26L-3 -20Z',s,null);
 P('M10 -26L7 -1L1 -5Z',K,null);
 L('M-7 -23L-1 -39M-8 -20L-7 -14',s,1.35)
}
function ember(x,y,off=0){
 const h=(t*13+off)%24;
 g.save();g.globalAlpha*=1-h/24;R(x+sin(h*.22)*2,y-h,1.6,2.7,sand);g.restore()
}
function flame(){
 g.save();g.scale(1,1+.09*sin(9*t));glow(0,-6,21,heat);
 P('M-9 0Q-14 -4 -10 -16L-6 -10Q-1 -14 -1 -23Q6 -19 5 -9L10 -14Q13 -4 8 0Z','#d34725',coal,1.3);
 P('M-7 0Q-7 -6 -5 -9L-4 -4L0 -16Q4 -13 3 -6L7 -9L5 0Z',heat,null);
 P('M-3 0L0 -9L3 0Z','#ffda77',null);g.restore()
}
function crate(){
 P('M-14 2V-18L-10 -24H10L14 -18V2L11 5H-11Z','#693933');
 P('M-14 -18L-10 -24H10L14 -18Z',copper);
 L('M-9 -23H9M-12 -17H12',brass);
 R(-10,-15,20,16,'#492a2d');
 L('M-8 -14L8 0M8 -14L-8 0',K,5);
 L('M-8 -14L8 0M8 -14L-8 0','#ab603c',3);
 L('M-7 -14L-1 -9M5 -12L8 -14',brass);
 mirror(()=>{
  P('M8 -18L7 -14H10V-2H7L8 3H14V-18Z',S,K,1.2);
  R(9,-17,4,1.5,H);rivet(11,0)
 });
 P('M-5 -10H5V-4H-5Z',D,K,1);R(-3,-9,6,2,brass)
}
function barrel(){
 P('M-11 -22H11V2Q0 8 -11 2Z','#77372b');
 R(-9,-20,5,21,copper);R(5,-20,5,21,'#502b2b');
 E(0,-22,11,4,'#ab5836',K,1.7);E(0,-22,8,2.2,'#623539',brass,.9);E(-4,-22,1.9,1,brass);
 for(const y of [-16,-3])at(0,y,0,()=>{
  P('M-12 -2Q0 1 12 -2V2Q0 6 -12 2Z',S,K,1.15);
  L('M-11 -1Q-6 0 1 0',H)
 });
 L('M-7 -11V-6',brass);P('M0 -11L3 -7L0 -4L-3 -7Z',brass,coal,1)
}
function bones(){
 mirror(()=>{
  L('M-12 -6L12 3',K,5);L('M-12 -6L12 3','#b18b69',2.8);
  E(12,2,2.6,3.2,'#dfb784',D,1)
 });
 P('M-9 -8L-8 -15L-4 -19H5L9 -15L8 -7L5 -5V0H-4V-4Z','#b69777');
 P('M-7 -10L-6 -15L-4 -17H4L6 -13L-4 -12L-5 -7Z','#edd29b',null);
 L('M2 -18L0 -15L3 -13','#846044');
 mirror(()=>{E(4,-9,2.7,3,D);R(1,-3,1.2,3,D)});P('M0 -7L2 -4H-2Z',K,null)
}
function pillar(){
 at(0,4,0,()=>plinth(31,10,S,brass));
 P('M-11 -6L-10 -32L-6 -38L0 -34L10 -36V-6Z','#865947');
 P('M-10 -32L-6 -38L0 -34L10 -36L6 -30L-4 -29Z','#cb9363');
 R(-8,-29,4,22,'#b07b54');R(3,-30,5,23,'#593c40');
 L('M-10 -19L-4 -21L-1 -16L5 -20L10 -19M-1 -16L-2 -12',D,1.6);
 L('M-7 -29V-24M-6 -36L-1 -33',sand);
 P('M-11 -12H11V-7H-11Z',S,K,1.2);rivet(-7,-9);rivet(7,-9)
}
function antenna(){
 L('M-6 -9L0 -40L6 -9M-8 -31H8M-5 -24H5M-4 -17L4 -23',K,3.8);
 L('M-6 -9L0 -40L6 -9M-8 -31H8M-5 -24H5M-4 -17L4 -23',brass,1.45);
 mirror(()=>{R(7,-34,2,6,copper);R(7,-34,2,1.5,sand)});
 E(0,-41,2.3,2.8,sin(t*5)>0?'#ff9661':copper,K);
 if(sin(t*5)>0)glow(0,-41,8,'#ff5622');
 at(0,3,0,()=>plinth(23,13,'#825544',brass));R(-3,-5,6,2,K)
}
function tv(){
 L('M-8 -31L0 -20L9 -29',K,3);L('M-8 -31L0 -20L9 -29',H);
 E(-8,-31,1.6,1.6,brass,K,1);E(9,-29,1.6,1.6,brass,K,1);
 R(-10,0,4,5,K);R(6,0,4,5,K);
 P('M-14 -16L-10 -22H9L14 -18V0L10 2H-11L-14 -1Z','#854131');
 P('M-13 -16L-10 -22H9L14 -18H-10Z',copper);
 P('M-13 -17H10V1H-12Z','#a86343',D,1);
 L('M-10 -20H5M-11 -16H8',brass);
 P('M-11 -12L-9 -14H3L5 -12V-4L3 -2H-9L-11 -4Z','#1e3443');
 L('M-9 -10V-12H-4','#71918c');R(-9,-11+(t*6)%8,12,1,'#92e3dc');
 E(7.6,-12,1.5,1.5,sand,K,1);R(6,-8,3,2,D);R(6,-5,3,2,D)
}
function obelisk(){
 P('M-12 2L-8 -45L0 -55L9 -45L12 2Z',D);
 P('M-8 -45L0 -55L-2 -39L0 -8H-10Z',S,K,1);
 L('M-10 -8L-7 -44L-1 -52M8 -42L10 -18',brass,1.5);
 P('M-9 -28L0 -36L9 -28L0 -19Z',K,brass);
 E(0,-28,3,5,sand);glow(0,-28,11,heat);at(0,4,0,()=>plinth(29,11,S,brass))
}
function cell(){
 P('M-10 -23L-6 -29H6L10 -23V-2L6 3H-6L-10 -2Z',blue);
 R(-7,-22,14,19,K);R(-4,-21,8,18,'#a74352');R(-3,-21,3,18,'#ff9b71');
 for(const y of [-23,-5])at(0,y,0,()=>{
  P('M-11 -2H11V2L7 4H-7L-11 2Z','#67779b',K,1.25);R(-9,-1,15,1,pale);R(4,0,4,2,D)
 });
 P('M-8 -14H8L5 -10H-5Z',D,K,1);R(-3,-13,6,1.3,sky)
}
function drone(){
 L('M-17 1H-12L-6 -7H8L12 1H17',K,4);L('M-17 1H-12L-6 -7H8L12 1H17',H,1.6);
 mirror(()=>{P('M5 -9L14 -18L20 -17L17 -7L8 -4Z',blue);L('M12 -13L16 -17H19',pale);R(14,-12,3,2,sky)});
 P('M-13 -8L-7 -16H7L13 -8L7 -3H-7Z','#7889a9');
 P('M-9 -8L-5 -12H6L9 -8L5 -5H-6Z',D,K,1);R(-5,-10,8,2,sin(t*4)>0?sky:'#397a9b');
 L('M-9 -12L-6 -15H4',pale)
}
function pylon(){
 at(0,3,0,()=>plinth(24,11,blue,pale));
 P('M-5 -6L-8 -11V-34L-4 -41H4L8 -34V-11L5 -6Z',blue);
 P('M-3 -10L-5 -13V-31L0 -36L5 -31V-13L3 -10Z','#19233a');
 L('M-6 -20V-32L-3 -38H2',pale);
 R(-1.6,-30,3.2,18,'#306584');R(-1.6,-30+t*11%15,3.2,4,sky);
 L('M-4 -34L0 -37L4 -34',sky,1.5);R(4,-26,2,5,pale)
}
function hologram(){
 P('M-14 3L-13 -4L-9 -8H9L13 -4L14 3Z',blue);
 L('M-11 -4H11',pale);R(-7,-2,14,2,K);R(-4,-2,8,1.5,sky);
 g.save();g.globalAlpha*=.83+.12*sin(t*6);
 P('M-5 -7L-12 -15H12L5 -7Z','#47bec537',null);
 P('M-12 -14V-29L-9 -32H11L13 -30V-17L10 -14Z','#234b6b',sky,1);
 L('M-10 -28H10M-10 -17H7','#4786aa',1);
 P('M-9 -23L-5 -26L-1 -23V-20L-5 -18L-9 -20Z','#60dbc9',null);
 L('M2 -25H9M2 -22H6M2 -19H8',pale);
 R(-10,-30+(t*9)%16,21,1,'#d3fffb88');g.restore()
}
function core(){
 P('M-10 0L-15 -30L0 -56L15 -30L10 0Z',blue);
 P('M0 -48L10 -30L0 -8L-10 -30Z',K,pale);
 at(0,-14+sin(t*3),0,()=>shard('#28739b',sky,'#d8fff3'),.62);
 mirror(()=>{L('M3 -4L11 -23L13 -28','#7587bc',2);L('M6 -42L13 -30',sky)});
 glow(0,-28,17,sky);at(0,4,0,()=>plinth(31,12,blue,pale))
}
function ribs(){
 L('M-16 4Q-7 1 1 4T16 2',K,6);L('M-16 4Q-7 1 1 4T16 2','#aa9573',3.5);
 for(let i=-2;i<=2;i++)at(i*4,3,i*.3,()=>{
  P('M-2 0Q-7 -12 1 -18Q-2 -8 3 0Z','#cab894',K,1.25);
  L('M-3 -6Q-5 -10 0 -16','#e7dab1',1.1);
  E(0,0,1.9,2,'#947052',D,.9)
 },1-Math.abs(i)*.14);
 L('M8 3L12 0L16 1',teal,1.5)
}
function vent(){
 P('M-14 4L-10 -9L-6 -20H6L11 -10L14 4Z','#283244');
 P('M-12 3L-8 -9L-6 -20L-2 -17L-5 0Z','#436164',null);
 E(0,-20,7,3.6,'#943436',D,1.7);E(0,-20,4,2,heat);glow(0,-19,11,heat);
 L('M-7 0L-4 -6L-5 -10L-2 -14M8 1L5 -7L6 -11','#d8674e',1.35);
 ember(1,-22);ember(-3,-22,14)
}
function wreck(){
 at(0,-4,-.27,()=>{
  P('M-18 6L-17 -8L-5 -10L-1 -15H8L10 -9L18 -7V6H4L1 2L-4 7Z','#245263');
  P('M-17 -8L-5 -10L-1 -15H8L10 -9L18 -7L15 -4H-15Z','#4e838b');
  R(0,-13,6,2,K);R(-15,3,9,2,'#13344a');
  for(const x of [-11,-4,5,12])E(x,-1,2.5,2.5,x%2?teal:mint,K,1.35);
  L('M-16 -7L-4 -8M1 -8H10','#96b7ac')
 })
}
function eggsac(){
 P('M-14 -5L-11 -12L0 -15L11 -13L15 -1L11 4L-7 6L-13 2Z','#15424d');
 for(const [x,y,r] of [[-2,-11,5],[7,-8,5],[-8,-6,5],[6,-1,5],[-4,0,4],[0,-5,5]]){
  E(x,y,r,r,teal,'#122130',1.15);E(x,y+1,r*.66,r*.72,'#20595d');
  E(x+sin(t*3+x),y+1,1.8,2,mint);E(x-1.5,y-2,1.2,1,'#cdffe7')
 }
 glow(1,-5,11,teal)
}
function scallop(){
 P('M-14 3V-5L-16 -9V-16L-12 -18Q-10 -26 0 -26Q10 -26 12 -18L16 -16V-9L14 -5V3Z','#24685e');
 P('M-11 -18Q-7 -26 2 -24Q-3 -22 -5 -18Z','#87b381',null);
 R(-3,-28,6,3,brass);R(-4,-26,8,2,D);
 mirror(()=>{P('M12 -16H16V-7H12Z','#a0673e',K,1.2);R(13,-15,2,4,sand)});
 E(0,-11,10.5,10.5,'#b37b48',K,1.7);
 E(0,-11,8.2,8.2,'#103c38',D,1.25);E(-2,-14,4,2,'#448264');
 L('M-6 -16L5 -5M-7 -10L-1 -4M0 -18L7 -11M6 -16L-5 -5M7 -10L1 -4M0 -18L-7 -11','#78a36a',1.2);
 L('M-8 -15Q-5 -21 1 -20',sand,1.35);
 P('M-13 -3L-16 2L-12 5H12L16 2L13 -3Q0 2 -13 -3Z','#467567');
 L('M-13 0Q0 4 13 0',brass,1.5);rivet(-11,1,sand);rivet(11,1,sand)
}
function trenchCoral(){
 const sway=sin(t*2)*.055;
 for(const [x,y,a,s,c] of [[0,1,.34,1,'#785391'],[-3,1,-.52,.87,'#9669ad'],[2,0,.65,.76,'#ad6d9f'],[1,0,-.16,1.1,'#cb81af']]){
  at(x,y,a+sway,()=>{
   L('M0 0L-1 -9L1 -16V-24M1 -14L5 -18V-21M0 -10L-5 -15V-18',D,4.6);
   L('M0 0L-1 -9L1 -16V-24M1 -14L5 -18V-21M0 -10L-5 -15V-18',c,2.6);
   for(const [x,y] of [[1,-24],[5,-21],[-5,-18]])E(x,y,1.6,2,'#f3bad7')
  },s)
 }
 P('M-14 4L-11 -2L-5 -4L1 -1L8 -4L14 2L10 5Z','#254354');
 L('M-10 -2L-6 -3M2 -1L8 -3',teal)
}
function diveBeacon(){
 P('M-12 3L-10 -7L-6 -10V-22L0 -27L6 -22V-10L10 -7L12 3Z','#215064');
 L('M-8 0L-6 -6L-2 -8H3L7 -5L8 0','#5f98a2',1.4);
 R(-4,-21,8,10,'#399b9f');R(-3,-21,4,10,mint);
 for(const y of [-23,-12]){R(-8,y,16,4,D);R(-6,y,12,1.5,teal)}
 E(0,-4,2,2,brass,K);glow(0,-16,9+2*sin(t*5),mint)
}
function rack(){
 P('M-12 3V-31L-7 -38H8L13 -32V1L9 4Z','#302554');
 P('M-12 -31L-7 -38H8L13 -32Z','#66558d');
 L('M-9 -32L-6 -36H5',violet);
 for(let i=0;i<5;i++){
  const y=-29+i*6;R(-9,y,17,5,K);R(-8,y,15,1,'#604e8c');R(-3,y+2,10,1.4,'#494875');
  R(-7,y+1,2.7,2.7,(Math.floor(t*3)+i)%4===0?'#5b3965':i===2?pink:sky)
 }
 R(9,-29,1.5,21,'#7758a2')
}
function wireframe(){
 E(0,2,13,3,D,violet,1);E(0,2,9,1.4,'#6e5199');
 const a=t*1.15,c=cos(a),s=sin(a);
 at(0,-17+sin(t*2)*2,0,()=>{
  const corners=[];
  for(const j of [-1,1])for(const i of [-1,1])corners.push([(j*c-i*s)*9,(i*c+j*s)*3.4]);
  const order=[0,1,3,2];g.beginPath();
  for(const y of [-8,8]){
   corners.forEach(([x,v])=>{g.moveTo(x,v-8);g.lineTo(x,v+8)});
   for(const i of order){const [x,v]=corners[i];if(i)g.lineTo(x,y+v);else g.moveTo(x,y+v)}g.closePath()
  }
  g.strokeStyle=K;g.lineWidth=3.5;g.stroke();g.strokeStyle=fill(sin(t*5)>.83?pink:violet);g.lineWidth=1.4;g.stroke();
  P('M0 -4L4 0L0 4L-4 0Z',sky,K,1.2);glow(0,0,12,violet)
 })
}
function errstack(){
 P('M-13 2V-21L-9 -27H8L13 -22V3Z','#532d51');
 P('M-13 -21L-9 -27H8L13 -22Z','#885383');
 L('M-10 -22L-8 -25H5',pink);
 R(-10,-18,20,16,K);R(-9,-17,18,1,pink);R(-9,-4,18,1,'#943951');
 L('M-3 -13H-7V-7H-3M-7 -10H-4M-1 -7V-13H2V-10H-1L2 -7M5 -7V-13H8V-10H5L8 -7','#ff869b',1.2);
 for(let i=0;i<3;i++)if(sin(t*5+i*1.3)>0)R(i%2?-16:9,-18+((t*9+5*i)%15),8,1.5,i===1?sky:pink)
}
function crtbug(){
 R(-4,-4,8,6,blue);P('M-10 4L-6 0H6L10 4Z','#645182');
 P('M-14 -6V-19L-10 -24H9L14 -20V-6L10 -3H-10Z','#645182');
 P('M-14 -19L-10 -24H9L14 -20Z','#9180ab',K,1.25);
 R(-11,-18,22,13,K);R(-9,-17,18,10,'#292151');
 for(let i=0;i<5;i++)R(-9,-16+2*i,18,1,'#493b71');
 const dx=sin(t*8)>0?1:-2;
 R(-6+dx,-15,10,2,sky);R(-3+dx,-12,8,2,violet);R(1-dx,-10,5,1.5,pink);
 if(sin(t*6)>.5){R(4,-14,12,2,pink);R(-16,-10,8,2,sky)}
 R(9,-5,2,1,mint);L('M-12 -19L-9 -23H5','#bbabe7')
}
function dataRelay(){
 at(0,3,0,()=>plinth(25,9,blue,violet));
 P('M-9 -4V-23L-6 -28H6L9 -23V-4Z','#47365f');
 P('M-11 -23L-7 -29H7L11 -23L7 -21H-7Z','#685295');
 L('M-9 -24L-6 -28H4',violet);
 R(-7,-20,14,13,K);R(-6,-19,12,11,'#2c2855');
 L('M-7 -13H-4L-2 -10L1 -17L4 -12H7',sky,1.45);
 R(-1,-31,2,2,pink);glow(0,-14,10,'#4aabe7')
}
function memoryCell(){
 P('M-14 0V-14L-9 -20H9L14 -14V0L10 4H-10Z','#504572');
 L('M-11 -14L-8 -18H5',violet);
 R(-11,-13,22,12,K);
 for(let i=0;i<5;i++){const x=i*4-9;R(x,-12,2.5,10,blue);R(x,-11,2.5,5+2*sin(i+t*3),i>2?pink:violet)}
 R(-8,0,16,2,D);R(-5,0,10,1,sky)
}
// These contours follow lavaPropOutline, which is also used by the shot solver.
function lavaCrucible(){
 P('M-16 -20H16L12 -8L6 -5L9 3H-9L-6 -5L-12 -8Z',coal);
 P('M-15 -19H14L11 -9L2 -6H-5L-11 -9Z',G(-19,13,copper,'#712f33','#462630'));
 E(0,-20,16,4.5,'#a85535',K,1.4);E(0,-20,13,3,heat,'#56232b',1.3);
 E(-1,-20,9,1.5,'#ffca54');L('M-12 -13Q-1 -8 12 -13M-6 0H6',brass,1.3);
 glow(0,-20,16,heat);ember(-4,-22);ember(3,-22,11)
}
function lavaObsidian(){
 P('M-15 0L-12 -9L-5 -22L2 -12L7 -17L15 -4L13 3L-11 4Z','#3a2a43');
 P('M-14 0L-5 -22L-7 -7L1 1Z','#724960',null);
 P('M-7 -7L-5 -22L2 -12L0 -4Z','#4c3957',null);
 P('M0 -4L7 -17L14 -4L7 -7L3 2Z','#926069',K,1);
 P('M-7 -7L0 -4L6 -7L2 2L-3 2Z',D,null);
 L('M-11 -10L-5 -21M3 -11L7 -16M-11 2L-6 -3','#e68b70');
 L('M8 -7L6 -2L12 1',heat,1.4)
}
function lavaIngots(){
 const bar=()=>{
  P('M-9 3L-7 -3L-4 -6H7L9 0L6 3Z','#693138',K,1.2);
  P('M-7 -3L-4 -6H7L5 -3Z',brass,null);P('M-7 -3H5L6 2H-8Z',copper,K,.9);
  L('M-6 -2H3',heat)
 };
 at(-6,2,0,bar);at(8,1,-.12,bar,.9);at(-1,-6,.05,bar);
 R(-4,-9,5,1,sand)
}
function lavaChain(){
 P('M-17 -4L-13 -10L2 -13L14 -9L17 0L12 5H-9Z','#201925',K,1.2);
 for(let i=0;i<6;i++)at(cos(i*PI/3)*10,-3+sin(i*PI/3)*5,i*PI/3,()=>{
  const d='M-3 -4H3Q7 -4 7 0Q7 4 3 4H-3Q-7 4 -7 0Q-7 -4 -3 -4Z';
  L(d,K,5);L(d,'#99665c',2.4);L('M-5 -3L0 -4M4 -4L6 -2',brass,1.15)
 })
}
function lavaBellows(){
 P('M-17 -5L-10 -15L7 -16L11 -11L18 -10V-6L11 -5L8 3L-12 4Z','#713935');
 P('M-16 -7L-10 -15L7 -16L11 -11L6 -9L-13 -5Z','#a94f32',K,1.1);
 P('M-12 1L-14 -6L8 -11L10 -6L6 1L-11 3Z',coal,K,1.1);
 L('M-11 -5L6 -9M-10 -2L7 -6M-8 1L5 -3',copper);
 L('M-13 -8L-9 -13L4 -14M11 -10H17M12 -7H16',brass);
 R(16,-10,2,5,brass);rivet(-6,-10,sand)
}
function lavaCoal(){
 P('M-14 2L-12 -5L-7 -11L1 -8L7 -14L15 -4L14 3L-9 5Z','#973a29');
 for(const [x,y,a] of [[-7,-5,.5],[7,-8,.3],[0,-4,-.4],[10,-2,.2],[-8,0,-.3],[2,0,.5]])at(x,y,a,()=>{
  P('M-5 1L-3 -4L2 -5L5 -1L3 3H-3Z',D,K,.9);
  P('M-4 0L-3 -4L2 -5L4 -2L0 -1Z',S,null)
 });
 L('M-10 -1L-5 -3L0 0L3 -4L6 -3L8 -5',heat,1.65);R(9,0,3,1.4,brass);
 glow(0,-3,8,heat);ember(2,-7)
}
const items={
 crate,barrel,bones,pillar,antenna,tv,obelisk,
 cell,drone,pylon,hologram,panel:hologram,core,
 ribs,vent,wreck,eggsac,scallop,trenchCoral,diveBeacon,
 rack,wireframe,errstack,crtbug,dataRelay,memoryCell,
 lavaCrucible,lavaObsidian,lavaIngots,lavaChain,lavaBellows,lavaCoal
};
const fractures={
 ribs:'M-7 1L-3 3L1 1L3 4L10 3',antenna:'M-4 -8L0 -5L-2 -3L3 1',
 drone:'M-5 -14L-1 -11L-3 -9L3 -5',wireframe:'M-7 0L-2 2L0 0L5 2',
 hologram:'M-4 -7L-2 -4L1 -3L0 1',wreck:'M-11 -6L-7 -5L-6 -2L0 -3L-2 0',
 lavaChain:'M-8 -8L-6 -6L-4 -7L-2 -4',lavaCrucible:'M-8 -16L-1 -12L-2 -8L3 -5',
 trenchCoral:'M-10 -1L-4 2L-1 -1L3 1L7 0'
};
function prop(context,p){
 const art=items[p.k];if(!art)return false;
 t=time+(p.seed||0)*4;
 start(context,p.x+(p.shk>0?sin(t*110)*2:0),p.y);
 shade(PDEF[p.k]?.r||13);flash=p.flash>0;
 art();
 if(!flash&&p.hp<p.maxHp*.5){
  const small=p.k.startsWith('lava')||p.k==='bones'||p.k==='eggsac';
  L(fractures[p.k]||(small?'M-6 -7L-2 -4L-4 -1L1 2':'M-5 -18L1 -12L-3 -8L1 -4'),K,1.5)
 }
 g.restore();g=null;return true
}
// Two immovable landmarks per zone.
function monument(){
 P('M-16 -10L-18 -42L-6 -53L16 -49L18 -12Z',G(-50,42,'#a97151','#543933'));
 P('M-17 -41L-6 -53L16 -49L11 -42Z','#d49459');
 P('M11 -42L16 -49L18 -12L12 -11Z','#4b3031');
 L('M-15 -39L-14 -13M-12 -45L-5 -51L8 -49','#ecb271',1.7);
 P('M-12 -36H8V-16H-11Z','#583939','#c18557',1.5);
 P('M-10 -26L-2 -34L6 -26L-2 -18Z',coal,brass,1.5);
 L('M-2 -31V-21M-6 -26H2',sand,1.7);
 L('M5 -43L1 -37L5 -34L3 -31M-14 -24L-8 -20L-11 -15',D,1.3);
 plinth(50,12,'#684346',brass)
}
function signal(){
 at(-2,-8,.15,()=>{
  L('M0 0V-56',K,7);L('M0 0V-56','#754342',4);L('M-1 -3V-55',brass,1.3);
  R(-4,-48,8,4,D);R(-4,-31,8,4,D);
  P('M-4 -43H19L25 -37L19 -31H-4Z','#aa5432');
  L('M-3 -41H17L21 -37L17 -33H-3',brass);L('M5 -37H16M13 -40L16 -37L13 -34',sand,1.6);
  P('M-19 -27H6V-16H-19L-24 -21Z','#5c5659');L('M-16 -25H4M-17 -20H-4',H);
  rivet(0,-37);rivet(0,-21);E(0,-55,3.1,3.1,brass,K)
 });
 plinth(42,14,'#684346',brass)
}
function gate(){
 mirror(()=>{
  P('M0 -59L24 -37L17 -15H7L13 -34L0 -46Z',blue);
  P('M0 -59L24 -37L15 -35L0 -49Z','#7788b2',K,1.2);
  L('M2 -55L20 -38',pale,1.55);L('M16 -32L12 -19',sky,1.5)
 });
 P('M0 -36L7 -28L0 -21L-7 -28Z','#2b597d',sky,1.5);
 E(0,-28,2,2,mint);glow(0,-28,15,sky);
 plinth(54,16,blue,pale);R(-4,-12,8,1.5,sky)
}
function battery(){
 plinth(38,15,blue,pale);
 P('M-15 -11L-13 -28H13L15 -11L7 -6H-7Z','#324166');
 R(-9,-24,18,4,K);R(-7,-23,14,1.7,sky);
 at(0,-30+sin(t*2)*2,0,()=>{
  P('M-15 -7L-8 -24H8L15 -7L0 1Z','#486392');
  P('M-15 -7L-8 -24L0 -8L0 1Z','#354165');
  P('M-8 -24H8L0 -8Z','#91badb',K,1.4);
  L('M-11 -7L0 -2L11 -7',sky,1.5);L('M-6 -23H6',pale)
 });glow(0,-30,14,sky)
}
function reef(){
 at(-9,-7,-.47,()=>shard('#25545f',teal,mint),.78);
 at(10,-7,.44,()=>shard('#275366','#3c8698',sky),.9);
 at(0,-8,0,()=>shard('#235b71',teal,mint),1.2);
 P('M-26 0L-28 -12L-14 -16L-1 -10L12 -18L24 -14L27 -7L23 0Z','#254354');
 L('M-25 -9L-14 -13L-1 -7L12 -14L21 -12',teal,1.5);
 L('M-18 -10L-12 -11M4 -8L11 -12',mint);
 glow(0,-36,22,teal)
}
function ammonite(){
 P('M-13 -9Q-31 -19 -21 -39Q-10 -55 11 -45Q31 -35 20 -16L7 -11L4 -18Q15 -26 7 -33Q-4 -41 -10 -30Q-12 -22 -5 -21Q1 -21 0 -27L-5 -26Q-3 -35 4 -30Q10 -24 1 -18Q-8 -14 -13 -9Z','#437175');
 L('M-15 -15Q-29 -28 -15 -42Q3 -54 18 -35M5 -16L16 -20',teal,2);
 L('M-16 -40L-10 -35M-7 -46L-4 -38M3 -46L1 -37M14 -41L8 -35M20 -33L12 -30M21 -25L13 -25',D,1.55);
 E(-4,-26,2.5,2.5,mint);glow(-4,-26,12,mint);plinth(49,13,'#26485b',teal)
}
function mainframe(){
 P('M-17 -11V-51L-12 -56H9L16 -49V-11Z','#3b335a');
 P('M-16 -51L-12 -56H9L16 -49Z','#716198');R(-13,-47,19,32,K);
 for(let i=0;i<5;i++){
  const y=-45+6*i;R(-12,y,17,4,'#342d53');R(-11,y,3,2,i===1?pink:violet);
  if(sin(t*3+i*4)>0)R(-6,y,7,1.6,sky)
 }
 R(7,-43,6,22,D);R(8,-41,2,13,pink);L('M-14 -51L-11 -54H5',violet);
 plinth(44,14,'#494369',violet)
}
function glitch(){
 g.save();g.translate(0,sin(t*2)*1.6);
 P('M-7 -16L-24 -37L-8 -57L12 -46L4 -35L18 -25L7 -16Z','#57437c');
 P('M-24 -37L-8 -57L12 -46L-5 -40Z','#9974cd');
 P('M-23 -36L-5 -40L-7 -17Z','#372558');
 L('M-20 -38L-7 -42L7 -46M-5 -22L0 -34L14 -25',violet,1.8);
 R(-13,-39,16,3,K);R(-17,-39,16,1.4,pink);R(3,-31,15,1.75,sky);
 if(sin(t*4)>0){R(-26,-32,6,3,sky);R(10,-45,8,2,pink)}
 g.restore();plinth(51,14,'#494369',violet)
}
function spire(){
 at(-4,-18,-.38,()=>shard('#702e33','#bd4522',heat),.92);
 at(6,-20,.21,()=>shard('#893933','#ae3931',brass),1.03);
 P('M-26 0L-18 -21L3 -25L18 -21L26 0Z',coal);
 P('M-18 -21L3 -25L18 -21L8 -14H-10Z','#6c3a40');
 L('M-21 -5L-16 -17L-8 -13M2 -21L-2 -14L0 -8L-7 -3M21 -5L12 -10',heat,1.6);
 glow(0,-29,25,heat);ember(0,-33);ember(9,-40,8)
}
function brazier(){
 plinth(50,18,'#6a3540',copper);
 P('M-17 -18L-28 -35L-22 -41H22L28 -35L17 -18Z','#542c37');
 P('M-27 -35L-22 -41H22L27 -35Z',brass);
 L('M-22 -31H22M-17 -20H17',copper,2);
 for(let x=-15;x<18;x+=10){R(x-2,-29,4,6,K);R(x-1,-29,2,4,heat)}
 at(-10,-37,.1,flame,.72);at(9,-37,-.13,flame,.82);at(0,-37,0,flame,1.1);
 ember(6,-40);ember(-7,-43,7)
}
const landmarks=[null,[monument,signal],[gate,battery],[reef,ammonite],[mainframe,glitch],[spire,brazier]];
function decor(context,o,z){
 const draw=landmarks[z]?.[o.side];
 if(!draw||o.temple)return false;
 start(context,o.x,o.y);t=time+o.x*.13;shade(27);draw();g.restore();g=null;return true
}
// Cover uses an 80 by 48 design grid, then fits the room's existing collision rectangle.
function barricade(variant,hard){
 const rust=hard?'#a14946':'#b16040',rim=hard?'#e78473':'#e9a362';
 P('M0 12L7 0H73L80 12V44L75 48H5L0 44Z',G(10,38,'#473543','#292331','#171625'),K,2);
 P('M0 12L7 0H73L80 12V15H0Z',G(0,15,'#ad6748','#7c4139','#4a2d34'));
 L('M3 11L8 2H70M3 13H77',rim,1.4);
 P('M16 10L20 4H60L64 10Z','#58373b',D,1.3);
 for(let i=0;i<6;i++)R(22+6*i,5,3,3,'#332633');
 R(3,17,74,3,K);R(4,41,72,3,K);
 for(let i=0;i<5;i++){
  const x=13+i*12;R(x,21,6,19,'#251c2a');R(x,21,1.7,18,'#765054');
  R(x+2,22,3,2,'#472f37')
 }
 mirrorAt40(()=>{
  P('M2 13H10L12 20V36L9 46H1L0 40L3 36V21L0 18Z','#583941',K,1.5);
  L('M3 15H8L10 20M5 23V33',rust,1.35);rivet(6,18,rim);rivet(6,40)
 });
 if(variant){
  at(40,30,-.08,()=>{
   P('M-13 -6H14V6H-13Z',rust,K,1.3);
   for(let x=-10;x<9;x+=7)R(x,-4,3,8,'#342333');
   L('M-11 -5H6',rim)
  })
 }else{
  P('M22 16H58L54 22H26Z',D,K,1);
  for(let x=26;x<55;x+=7)at(x,17,.5,()=>R(0,0,4,4,rim))
 }
 L('M17 44H33M56 44H67','#794946',1.2)
}
function mirrorAt40(fn){g.save();fn();g.translate(80,0);g.scale(-1,1);fn();g.restore()}
function transformer(variant,hard){
 const lit=hard?'#fe8e9e':sky;
 P('M0 10L10 0H70L80 10V40L72 48H8L0 40Z',G(0,48,'#617094','#2f3459','#171c30'),K,2);
 P('M0 11L10 0H70L80 11L72 18H8Z','#4d5880');
 P('M8 10L14 3H66L72 10L68 13H12Z','#242c4c');
 L('M3 11L11 2H67M12 15H68',pale,1.45);
 for(let j=0;j<6;j++)R(18+j*8,5,5,5,'#414d77');
 P('M12 21H68L64 41H16Z','#10172b');
 for(let i=0;i<7;i++){
  R(18+6*i,23,3,15,blue);R(18+6*i,23,3,3,'#92a4c8')
 }
 mirrorAt40(()=>{
  P('M2 13L11 18L17 44L8 46L2 40Z','#414f73');
  L('M5 18L8 20L11 35',lit,2);rivet(8,40);
  L('M18 43H28',lit)
 });
 P('M40 18L52 30L40 43L28 30Z',blue,K,2);
 P('M40 22L48 30L40 38L32 30Z',D,lit,1.4);
 if(variant)L('M41 25L37 31H43L39 35',lit,1.75);else E(40,30,3,3,lit);
 glow(40,30,12,lit)
}
function ridge(variant,hot){
 const base=hot?'#332437':'#173347',a=hot?'#50344a':'#235269',b=hot?'#704459':'#32687a',
       edge=hot?'#b86c62':'#549a9c',vein=hot?heat:mint;
 P('M0 17L9 5L31 1L49 3L64 1L78 11L80 35L69 43L48 48L24 46L7 42L0 34Z',base,K,2);
 P('M0 17L9 5L31 1L49 3L64 1L78 11L65 20L52 19L41 26L22 24L11 28Z',b);
 P('M0 17L11 28L7 42L1 34ZM22 24L41 26L34 31L28 41L20 36ZM65 20L78 11L75 31L70 39Z',a,K,1.15);
 P('M9 5L31 1L25 7L10 12L2 17ZM42 6L63 2L76 12L59 9Z',edge,null);
 L('M7 16L15 14L21 9L34 7M57 17L65 12L71 13',a,2.5);
 L('M13 25L21 22L36 24M53 17L61 18M10 7L19 5',edge,1.3);
 L('M12 34L18 42L32 43L42 39L58 42L68 38L77 29',K,1.65);
 if(hot){
  const seam=variant?'M18 8L27 12L24 17L38 21L48 19L52 28L46 36L61 40':'M44 4L36 10L45 15L36 24L40 31L35 38L38 45';
  L(seam,'#7f302a',5);L(seam,'#da4b23',3);L(seam,heat,1.3);
  L('M46 14L54 12L59 15M9 32L14 35L12 37L20 41M67 21L70 31',heat,1.3);
  glow(40,27,18,'#ff4c14')
 }else{
  L('M8 18L11 20L25 16L35 19M51 23L56 25L66 23',teal,2);
  for(const [x,y,r] of [[12,16,2.4],[15,20,1.3],[23,13,1.4],[57,22,2.2],[62,21,1.4],[52,32,1.6]]){
   E(x,y,r,r*.77,vein,'#0c3042',1);glow(x,y,6,teal)
  }
  at(variant?49:29,13,0,()=>{
   for(const [a,s] of [[-.6,.3],[.45,.29],[-.1,.42]])at(0,0,a,()=>shard('#264861',teal,mint),s)
  })
 }
}
function block(variant){
 P('M0 9L7 0H73L80 9V40L73 47H7L0 40Z',G(0,46,'#5c4783','#362957','#211c36'),K,2);
 P('M0 10L7 0H73L80 10L73 16H7Z','#604886');
 P('M10 10L15 4H65L70 10L66 12H14Z',D,K,1.3);
 L('M4 9L8 2H50M10 14H36M55 14H71',violet,1.2);
 R(5,19,70,22,K);
 for(let i=0;i<4;i++){
  const x=8+i*16.6;
  R(x,20,14,20,'#3f3367');R(x+2,22,10,2,'#76629b');
  for(let j=0;j<3;j++)R(x+2,27+j*4,7+(i+j)%3,D);
  R(x+10,27,2,3,i===1&&variant?pink:sky)
 }
 mirrorAt40(()=>{
  R(2,12,4,26,'#514275');R(3,15,2,9,violet);rivet(4,34,violet);
  L('M8 42L11 44H20',violet)
 });
 L('M22 8H28L31 5M41 11L45 7H59',violet);
 R(61,6,4,2,pink);R(31,42,15,1.4,pink);
 if(variant){R(66,21,15,2,pink);R(69,25,9,2,sky);R(-2,34,11,2,violet)}
}
function rocks(context,r,z){
 if(!(z>=1&&z<=5))return;
 for(const k of r.rocks||[]){
  if(k.decor)continue;
  const variant=(Math.round(k.x*.41+k.y*.71)+Number(run?.level||0))%2;
  start(context,k.x,k.y);g.scale(k.w/80,k.h/48);
  P('M-2 19L3 9H78L86 20V48L76 54H8L-2 46Z','#09081952',null);
  E(41,43,43,8,'#07081a55');
  if(z===1)barricade(variant,run?.hard);
  else if(z===2)transformer(variant,run?.hard);
  else if(z===4)block(variant);
  else ridge(variant,z===5);
  g.restore()
 }
 g=null
}
return {prop,decor,rocks}
})();
