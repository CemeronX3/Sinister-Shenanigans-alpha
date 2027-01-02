// Authored at nominal radius 5, origin at the centre of the original hit circle.
// The translucent wake is behind the projectile, never ahead of the impact point.
const ordnance87=(()=>{
 const frames=new Map(),ink='#100d21',white='#fffde6';
 function sprite(kind){
  const tile=document.createElement('canvas');
  tile.width=144;tile.height=80;
  const g=tile.getContext('2d');g.setTransform(4,0,0,4,96,40);
  g.lineJoin='round';g.lineCap='round';
  function path(d,fill,edge=null,width=1.7){
   const p=new Path2D(d);
   if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke(p)}
   if(fill){g.fillStyle=fill;g.fill(p)}
  }
  const l=(d,c,w)=>path(d,null,c,w);
  function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  function grad(a,b,c){
   const q=g.createLinearGradient(0,-5,0,5);
   q.addColorStop(0,a);q.addColorStop(.46,b);q.addColorStop(1,c);return q
  }
  function wake(c,len=20){
   const q=g.createLinearGradient(-len,0,1,0);
   q.addColorStop(0,c+'00');q.addColorStop(1,c+'b6');
   path('M-22 0L-1 -4.6V4.6Z',q);
   l('M-21 0H-4',q,1.75);
   const light=g.createRadialGradient(0,0,2,0,0,9.6);
   light.addColorStop(0,c+'82');light.addColorStop(1,c+'00');
   g.fillStyle=light;g.fillRect(-10,-10,20,20)
  }
  if(kind==='acid'){
   // Surface tension pulls the back of the spit into a narrowing neck.
   wake('#9cff30',14);
   path('M-11 -2Q-7 -.9 -4 -3.5C-1 -6.5 4.8 -5.4 5.3 -.7Q5.7 4.3 .8 5.1Q-2.3 5.4 -5.6 2.2L-9 2.8 -7.4 .7Z',
        grad('#f6ff82','#98ff1d','#36a934'),ink,2.45);
   path('M-6 .2L-2.9 -1 1 -2.8 3.7 -.1 1.7 2.5 -2 2Z','#c9ff3c');
   l('M-.4 3.4Q3.4 3.6 4 .3','#369331',1.05);
   l('M-2.4 -2.2Q-.8 -3.7 .8 -3.3',white,1.3);
   dot(2.1,-1.4,.9,white);dot(-.5,.65,1,'#60c626');
   dot(-11.4,2.1,1.06,'#c2fb44');dot(-13.5,-1.5,.63,'#95f935')
  }else if(kind==='magma'){
   wake('#ff7425');
   path('M-13 -3L-6 -2.6 -8 -5 -1 -5 3.7 -3.6 5.5 0 3 4 -1 5 -6 3.8 -10 4.3 -7 1.5 -14 .2 -8 -.6Z',
        grad('#ffc049','#ff8126','#da251d'),ink,2.25);
   path('M-9 0L-3 -1.6 -4 -3 1 -2 3.5 0 1 3 -3 2Z','#ffdf50');
   path('M-3 0L.8 -1.5 2.5 0 .5 1.5Z',white);
   l('M-18 -1L-15 -1.4M-13 3H-11','#ffac3d',1.2)
  }else if(kind==='slug'||kind==='brass'){
   const brass=kind==='brass',c=brass?'#ffb036':'#ff5143';
   wake(c);
   path('M-7 -3L-5 -4.6H1L5.9 -1.8V1.8L1 4.6H-5L-7 3Z',
        grad('#f4e4bb','#af927c','#493552'),ink,2.55);
   path('M-1 -4H1L5.5 -1.6V1.6L1 4H-1Z',brass?'#ffaf31':'#ff4732',ink,1.4);
   l('M-4.5 -3.5V3.5',ink,1.5);l('M-4.3 -2V1.8',c,1.3);
   l('M.6 -1.9L3.6 -.5',white,1.4);l('M-15 0H-8',c,1.75)
  }else if(kind==='crystal'||kind==='wave'||kind==='ink'){
   const gem=kind==='crystal',dark=kind==='ink';
   const [hot,mid,cold]=gem?['#fffabb','#ffdb36','#c66c14']:dark?['#cec3ff','#7a60d0','#291752']:['#9afefa','#35e1f1','#196ca9'];
   wake(mid);
   path('M-8 -.2L-3 -4.1 1 -5 6 0 1 5 -3 4Z',cold,ink,2.3);
   path('M-7 0L-2.5 -3.7 1 -4.6 5.9 0 1 1Z',mid);
   path('M-6 0L1 -2.3 5.9 0 1 2.1Z',hot);
   path('M1 -4.5V-2.3L5.8 0Z',white);
   l('M-10 -1L-14 -2M-8 2L-11 3',mid,1.15)
  }else if(kind==='glitch'||kind==='error'||kind==='dream'){
   const blue=kind==='glitch',red=kind==='error';
   const c=red?'#ff3348':blue?'#498bff':'#ce95ff',rim=red?'#ffab78':blue?'#71faff':'#ffd7ff';
   wake(c);
   path('M-6 -2H-4V-5H2V-3H4V-1H5V3H2V5H-3V3H-6Z',red?'#b5163c':blue?'#1b3298':'#5733ab',ink,2.4);
   path('M-4 -3H2V-1H4V2H2V4H-3V1H-5V-1H-4Z',c);
   l('M-4 -4H1M3 -2H5M2 3H4M-9 -2H-7',rim,1.15);
   l('M-5 4H-1M-12 1H-7',red?'#f9925f':'#ff4cb3',1.35);
   path('M-2 -2H1V-1H2V1H0V2H-2Z',white);
   l('M-17 -1H-14M-11 3H-10',c,1.16)
  }else if(kind==='star'||kind==='eclipse'){
   const black=kind==='eclipse';
   wake(black?'#c386ff':'#ffe5ae',13);
   path('M-7 0L-3 -2 -1 -6 2 -2 6 0 2 2 -1 6 -3 2Z',black?'#231735':'#ffffed',black?'#dfa2ff':ink,2);
   path('M-3.8 0L-1 -1 0 -3.8 1.4 -1 4.5 0 1.4 1 0 3.8 -1 1Z',black?'#9b6dcc':'#ffc460');
   dot(.1,0,1.3,white)
  }else{
   // Optic pulse. The isolated slit and copper facets echo the eye's mask.
   const hot=kind==='gold'?'#ffca39':'#ff493b',mid=kind==='gold'?'#ff9751':'#d92036';
   wake(hot);
   path('M-9 0L-4 -4 1 -5 5.6 -1V1L1 5 -4 4Z',grad('#ffbd8e',hot,mid),ink,2.4);
   path('M-5 0L-1 -3 3.7 0 -1 3Z','#6e152b');
   path('M-3 0L-.4 -2.7 2.1 0 -.4 2.7Z','#ffdc85');
   l('M-.8 -1.5L.3 .1 -.8 1.5',white,1.3);
   l('M-5 -2L-1 -4M3 -2L4.4 -.5','#ffdba7',.95)
  }
  frames.set(kind,tile);return tile
 }
 function paint(g,x,y,vx,vy,r,kind,alpha=1){
  const tile=frames.get(kind)||sprite(kind),s=(r+1)/6;
  g.save();g.globalAlpha*=alpha;
  g.translate(x,y);g.rotate(Math.atan2(vy,vx));
  g.drawImage(tile,-24*s,-10*s,36*s,20*s);
  g.restore()
 }
 // Source colours are already part of the attack definitions, also in mixed waves.
 const styles={
  [C.green]:'acid',[C.ember]:'magma',[C.red]:'optic',[C.deep]:'wave',[C.lav]:'dream',
  '#ff354e':'optic','#ef344d':'optic','#ffdb42':'gold','#c94b4b':'slug','#ff5252':'slug',
  '#f4d93e':'crystal','#1b2d8f':'glitch','#ff2a22':'error','#fff':'star','#efeae2':'star',
  '#131316':'eclipse','#2a1f52':'ink','#2a6b6b':'wave','#3fd6ff':'wave'
 };
 function enemy(g,b,z){
  const kind=b.wrathFire?'magma':styles[b.c]||(z===4?'glitch':z===3?'wave':z===2?'slug':'optic');
  const alpha=b.wrathTrail||z===5?1:Math.max(0,Math.min(1,b.life/.12));
  paint(g,b.x,b.y,b.vx,b.vy,b.r,kind,alpha)
 }
 return {paint,enemy}
})();
