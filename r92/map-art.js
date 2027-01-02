// The same silhouettes identify door destinations, map nodes and the pause legend.
const routeArt92=(()=>{
 const ink='#070e20',cyan='#75f4ff',white='#efffff',green='#acfa73';
 const colors={start:'#8dc4ff',fight:'#ff8579',mini:'#ff9973',shop:'#ffd168',
  special:'#d19aff',loot:'#e4aeff',elite:'#ef8dff',exit:green,boss:'#ff536a',clear:'#68edc4'};
 const paths=new Map();
 function paint(g,shape,c,e,w=1){
  if(c){g.fillStyle=c;g.fill(shape)}
  if(e){g.strokeStyle=e;g.lineWidth=w;g.stroke(shape)}
 }
 function path(g,d,c,e,w){
  if(!paths.has(d))paths.set(d,new Path2D(d));
  paint(g,paths.get(d),c,e,w)
 }
 function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function plate(g,x,y,w,h,k,c,e,stroke){
  const p=new Path2D(),r=x+w,b=y+h;
  p.moveTo(x+k,y);p.lineTo(r-k,y);p.lineTo(r,y+k);p.lineTo(r,b-k);
  p.lineTo(r-k,b);p.lineTo(x+k,b);p.lineTo(x,b-k);p.lineTo(x,y+k);p.closePath();
  paint(g,p,c,e,stroke)
 }
 function kind(n){
  if(n.type==='fight')return n.clear?'clear':n.mini?'mini':'fight';
  if(n.type==='special'&&n.seen)return n.bonus==='elite'?'elite':'loot';
  return n.type
 }
 // Glyphs use a twenty-unit grid, kept upright even on vertical corridors.
 function icon(g,k,x,y,size,c,bg=ink){
  const s=size/20;
  g.save();g.translate(x,y);g.scale(s*(size<10?1.22:1),s);
  const fill=(d,col=c)=>path(g,d,col);
  switch(k){
   case 'start':
    fill('M-2 -10H2V-3H8L0 5 -8 -3H-2ZM-10 3H-7V6H7V3H10V10H-10Z');break;
   case 'clear':
    fill('M-10 0L-7 -3 -2 2 7 -8 10 -5 -2 9Z');break;
   case 'shop':
    fill('M-7 -9H7L10 -3V0H-10V-3ZM-8 2H-4V6H3V2H8V9H-8Z');
    fill('M-4 -7H-2L-3 -2H-6ZM2 -7H4L6 -2H3Z',bg);break;
   case 'special':
    fill('M-8 -3V-6L-4 -10H4L8 -6V-1L3 3V4H-2V1L3 -3V-5H-3V-3ZM-2 6H3V10H-2Z');break;
   case 'loot':
    fill('M-10 -1V-5L-7 -8H7L10 -5V-1H2V-3H-2V-1ZM-10 1H-2V4H2V1H10V8H-10Z');break;
   case 'exit':
    fill('M-10 -8H-5L2 0 -5 8H-10L-3 0ZM-1 -8H4L11 0 4 8H-1L6 0Z');break;
   case 'lock':
    fill('M-8 0H-6V-6L-3 -10H3L6 -6V0H8V9H-8Z');
    fill('M-3 0V-5L-1 -7H1L3 -5V0ZM-1 2H1V6H-1Z',bg);break;
   case 'here':
    fill('M0 -9L10 8 0 5 -10 8Z');break;
   default:{
    const horn=k==='boss'||k==='mini'||k==='elite';
    if(horn)fill('M-12 -11L-6 -6H6L12 -11 10 -2 6 0H-6L-10 -2Z');
    fill('M-9 -4L-5 -8H5L9 -4V3L5 5V9H-5V5L-9 3Z');
    fill(horn?'M-6 -3L-1 -1V2H-5L-6 1ZM6 -3L1 -1V2H5L6 1Z':'M-6 -3H-1V2H-5L-6 1ZM6 -3H1V2H5L6 1Z',bg);
    if(k==='boss')fill('M-5 -8L0 -13 5 -8Z');
    if(size>=13)fill('M-3 6H-1V9H-3ZM1 6H3V9H1Z',bg)
   }
  }
  g.restore()
 }
 function map(g,plan,x,y,w,h,large=false){
  if(!plan?.nodes?.length)return;
  g.save();g.translate(x,y);g.lineJoin='round';
  const ns=plan.nodes,xx=ns.map(n=>n.x),yy=ns.map(n=>n.y);
  const x0=Math.min(...xx),x1=Math.max(...xx),y0=Math.min(...yy),y1=Math.max(...yy);
  const nx=x1-x0+1,ny=y1-y0+1,m=large?15:4;
  const dx=Math.min(large?85:29,(w-2*m)/nx),dy=Math.min(large?62:20,(h-2*m)/ny);
  const rw=Math.min(large?48:19,dx*.68),rh=Math.min(large?34:14,dy*.71);
  const radius=large?5:1.75;
  plate(g,.7,.7,w-1.4,h-1.4,large?9:5,large?'#0c1427':'#060d20e9','#485d7c',large?1.5:1);
  if(large){
   for(let j=17;j<h-10;j+=15)for(let i=14;i<w-10;i+=15)box(g,i,j,1.3,1.3,'#334665')
  }
  box(g,large?14:7,0,large?40:14,1.5,cyan);
  box(g,w-(large?54:21),h-1.5,large?40:14,1.5,cyan);
  const pts=ns.map(n=>({n,x:Math.round(w*.5+(n.x-(x0+x1)*.5)*dx),y:Math.round(h*.5+(n.y-(y0+y1)*.5)*dy)}));
  for(const a of pts){
   for(const id of Object.values(a.n.links)){
    if(id==null||id<=a.n.id)continue;
    const b=pts.find(t=>t.n.id===id);
    if(!b)continue;
    const near=plan.here===a.n.id||plan.here===id;
    const line=near?'#98ebff':a.n.seen&&b.n.seen?'#85afce':'#627591';
    const sw=large?4:1.8;
    box(g,Math.min(a.x,b.x)-sw/2,Math.min(a.y,b.y)-sw/2,Math.abs(a.x-b.x)+sw,Math.abs(a.y-b.y)+sw,line)
   }
  }
  for(const {n,x:X,y:Y} of pts){
   const active=n.id===plan.here,k=kind(n),c=colors[k],bg=active?cyan:'#101a30';
   const locked=(k==='exit'||k==='boss')&&plan.done<plan.need;
   const stroke=active?white:locked?'#63728e':c;
   const left=X-rw/2,top=Y-rh/2;
   if(active){
    const p=large?4:rh<11?1.3:1.9;
    plate(g,left-p,top-p,rw+p*2,rh+p*2,radius+p,ink,cyan,large?1.8:1)
   }
   plate(g,left,top,rw,rh,radius,bg,stroke,large?1.8:1);
   const size=Math.min(rw*.77,rh*(rh<11?.90:.79));
   const used=n.type==='shop'&&n.shopSale92?.bought>=0||n.type==='special'&&(n.claimed||n.bonus==='elite'&&n.clear);
   icon(g,locked&&k==='exit'&&!large?'lock':k,X,Y,size,active?ink:locked&&k==='exit'?'#9caec9':c,bg);
   if(large&&active)icon(g,'here',X,Y-rh/2-9,11,cyan);
   if(used){
    const tx=X+rw/2-1,ty=Y+rh/2-1,d=large?8:3.5;
    plate(g,tx-d,ty-d,d*2,d*2,d*.4,colors.clear,ink,1);
    icon(g,'clear',tx,ty,d*1.5,ink)
   }
   if(large&&locked){
    plate(g,X+rw/2-9,Y+rh/2-11,19,19,4,'#1c263d','#7784a6',1);
    icon(g,'lock',X+rw/2,Y+rh/2-2,12,'#d7e2ff')
   }
  }
  g.restore()
 }
 function pause(g,plan){
  if(!plan?.nodes?.length)return;
  const {txt}=bridge();
  g.save();
  txt('КАРТА УРОВНЯ',429,164,19);
  txt('ЗАЧИЩЕНО    '+plan.done+' / '+plan.need,875,164,14,plan.done>=plan.need?green:cyan,'right');
  map(g,plan,429,192,446,214,true);
  const bonus=plan.nodes.find(n=>n.type==='special');
  const k=bonus?kind(bonus):'special',end=plan.nodes.some(n=>n.type==='boss');
  const opts=[
   ['here','Вы здесь'],['fight','Бой'],['clear','Зачищено'],['shop','Магазин'],
   ['start','Высадка'],[k,k==='loot'?'Добыча':k==='elite'?'Элита ×2':'Особая'],
   end?['boss','Босс']:['exit','Шлюз'],['lock','Закрыто']
  ];
  for(const [i,[id,label]] of opts.entries()){
   const x=440+(i%4)*114,y=438+Math.floor(i/4)*40;
   const active=id==='here',tone=colors[id]||(active?cyan:'#bccae4');
   plate(g,x-11,y-10,23,20,3,active?cyan:'#182239',tone,1);
   icon(g,id,x+.5,y,13,active?ink:tone);
   txt(label,x+19,y,13,'#c7d7f0','left',85)
  }
  g.restore()
 }
 const angles={e:0,w:Math.PI,n:-Math.PI/2,s:Math.PI/2};
 function door(g,x,y,side,node,open,near,plan){
  const a=angles[side],k=kind(node),color=colors[k];
  const locked=(k==='exit'||k==='boss')&&plan.done<plan.need;
  const tone=open?color:locked?'#ffc069':'#8193b2';
  const pulse=.5+.5*Math.sin(time*4.8);
  g.save();g.translate(x,y);g.rotate(a);g.lineJoin='round';
  const p=(d,c,e,w)=>path(g,d,c,e,w),r=(x,y,w,h,c)=>box(g,x,y,w,h,c);
  // Armoured lintel, deeply inset threshold, twin status strips.
  plate(g,-8,-49,34,98,8,'#202e47',ink,2.4);
  plate(g,-5,-45,29,90,6,'#081225','#516383',1.25);
  if(open){
   const light=g.createLinearGradient(-42,0,21,0);
   light.addColorStop(0,color+'00');light.addColorStop(.64,color+(near?'62':'34'));light.addColorStop(1,color+'12');
   r(-42,-34,63,68,light);
   for(let i=0;i<2;i++){
    const u=-24+12*i+pulse*3;
    g.save();g.translate(u,0);g.globalAlpha*=near?1:.49+i*.28+pulse*.15;
    p('M-5 -9L4 0 -5 9',null,ink,6);
    p('M-5 -9L4 0 -5 9',null,near?white:color,3.3);g.restore()
   }
  }else{
   for(let i=0;i<6;i++){
    r(-3,-34+i*11.5,25,10,'#303c55');
    r(-3,-34+i*11.5,25,1.5,'#57617c')
   }
   r(-3,-1,25,2,'#0e172c')
  }
  for(const s of [-1,1]){
   g.save();g.scale(1,s);
   p('M-10 35H16L25 40 20 48H-3L-10 43Z','#344361',ink,2);
   p('M-7 37H13L18 40H-4Z','#8193af');
   r(-1,43,15,2.6,tone);r(17,41,3,3,open?white:'#ff6d6f');
   r(-4,15,1.8,17,tone);r(21,15,1.5,17,tone);
   if(open){
    r(-24,32,19,1.75,color);r(-30,32,3,1.75,color)
   }
   g.restore()
  }
  g.translate(9,0);g.rotate(-a);
  plate(g,-14,-14,28,28,6,ink,'#030612',2);
  plate(g,-12.5,-12.5,25,25,5,open?color+'22':'#19233a',near?white:tone,near?2:1.4);
  icon(g,locked?'lock':k,0,0,16.5,near&&open?white:locked?tone:color);
  g.restore()
 }
 function elite(g){
  g.save();g.lineJoin='round';
  for(const e of enemies){
   if(!e.elite92||!e.alive||e.hidden||e.state==='dormant')continue;
   g.save();g.translate(e.x,e.y+e.r*.76);
   const w=Math.min(43,Math.max(e.r+8,18));
   g.scale(w/25,w/25);
   g.globalAlpha=.83+.12*Math.sin(time*5);
   path(g,'M-23 -7L-29 0 -23 7M23 -7L29 0 23 7',null,ink,5);
   path(g,'M-23 -7L-29 0 -23 7M23 -7L29 0 23 7',null,colors.elite,2.7);
   path(g,'M-20 8Q0 16 20 8',null,'#f493ff9a',1.8);
   g.restore()
  }
  g.restore()
 }
 return {door,map,pause,elite}
})();
