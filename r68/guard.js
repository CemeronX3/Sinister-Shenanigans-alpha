// Hexogold's shield follows the same sector as shieldBlocks. Only the decoration
// extends past the rim. Charge, deflection, and guard upgrades use the common rules.
const goldGuard=(()=>{
 const extent=1.15, radius=34, ink='#140f22', shadow='#693418', lime='#c1ff51';
 const ring=new Path2D('M-10 0L-5 -8.66H5L10 0L5 8.66H-5Z');
 const stamp=new Path2D('M2.6 -3H-2.6V0H2.6V3H-2.6M0 -4.5V4.5');
 const fracture=new Path2D('M-2 -8L1 -3 -2 0 2 3 0 8');
 const plate=new Path2D('M-4 -4L1 -5.3 3 -3.2V3.2L1 5.3 -4 4 -5 0Z');
 const bevel=new Path2D('M-4 -4L1 -5.3 3 -3.2 0 -2.4 -4 3.2 -5 0Z');
 const star=new Path2D('M0 -1L.19 -.19 1 0 .19 .19 0 1 -.19 .19 -1 0 -.19 -.19Z');
 function paint(g,path,fill,edge,width){
   if(fill){g.fillStyle=fill;g.fill(path)}
   if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke(path)}
 }
 function glint(g,x,y,size){
   if(size<.15)return;
   g.save();g.translate(x,y);g.scale(size*.74,size);
   paint(g,star,'#fffce5');g.restore();
 }
 // The hexagonal seal stays upright regardless of which way the hero is facing.
 function seal(g,x,y,scale,charge,flash,broken=false){
   g.save();g.translate(x,y);g.scale(scale,scale);
   const rim=broken?'#ff7873':flash>.55?'#fffce9':'#ffda61';
   paint(g,ring,broken?'#341526':shadow,ink,2.2);
   g.save();g.beginPath();g.rect(-11,8.7-charge*17.4,22,18);g.clip();
   paint(g,ring,flash>.3?'#fff9a6':'#f5a327');g.restore();
   paint(g,ring,null,rim,.95);
   g.scale(.76,.76);paint(g,ring,ink,broken?'#934355':'#ffec97',.85);
   if(broken)paint(g,fracture,null,'#ff8e6a',1.5);
   else paint(g,stamp,null,charge<.2?'#ff9656':flash>.3?'#fff':lime,1.75);
   g.restore();
 }
 function impact(da=0){
   if(P.kind!=='hexogold')return;
   P.goldImpact={angle:clamp(da,-extent,extent),age:0};
 }
 function tick(dt){
   if(P.goldImpact&&(P.goldImpact.age+=dt)>.26)P.goldImpact=null;
   P.goldOpen=P.shield?Math.min(1,(P.goldOpen||0)+dt*9):0;
 }
 function draw(g,cx,cy){
   const charge=clamp(P.shEn*.01,0,1),hit=P.goldImpact;
   const flash=hit?(1-hit.age/.26)**2:0,open=1-(1-(P.goldOpen??1))**3;
   const glow=charge<.2?'#ff7842':lime;
   g.save();g.translate(cx,cy);g.rotate(P.aim);
   g.lineJoin='round';g.lineCap='round';
   // Transparent, faceted inner field and a narrow energy rail.
   const field=g.createRadialGradient(0,0,9,0,0,radius);
   field.addColorStop(0,'#ffc02b00');field.addColorStop(.72,'#ffb11e2b');
   field.addColorStop(1,flash>.25?'#fff4c6e0':'#ffe4767d');
   g.fillStyle=field;g.beginPath();g.moveTo(0,0);g.arc(0,0,radius,-extent,extent);g.closePath();g.fill();
   g.lineWidth=1;g.strokeStyle='#ffdc6d77';g.stroke();
   g.beginPath();g.arc(0,0,24,-extent,extent);g.strokeStyle=ink;g.lineWidth=2.8;g.stroke();
   g.beginPath();g.arc(0,0,24,-extent*charge,extent*charge);g.strokeStyle=glow;g.lineWidth=1.3;g.stroke();
   g.beginPath();g.arc(0,0,radius,-extent,extent);g.strokeStyle='#fff5b3';g.lineWidth=1.25;g.stroke();
   // The rim marks the real block radius. Extend only the outer gold casing
   // on high angles, to keep the face and the mech cockpit visible.
   const lift=Math.max(0,-Math.sin(P.aim)),overhead=lift*lift*(P.ult?24:12);
   const offset=overhead+(P.ult?4:0);
   if(offset>0){
     g.fillStyle='#ffc83425';g.strokeStyle='#ffe57998';g.lineWidth=.9;
     g.beginPath();g.arc(0,0,radius,-extent,extent);g.arc(offset,0,31,extent,-extent,true);g.closePath();g.fill();
     for(const i of [-1,1]){
       const y=i*21;g.beginPath();g.moveTo(22,y);g.lineTo(23+offset,y);g.stroke()
     }
     g.translate(offset,0);
   }
   // Each connected pair lights from the central seal outwards.
   for(const side of [-1,1]){
     for(let i=0;i<3;i++){
       const angle=side*(.358+i*.314);
       const intensity=clamp(3*charge-i,0,1),lit=hit?flash*Math.max(0,1-Math.abs(hit.angle-angle)*1.6):0;
       g.save();g.rotate(angle*(.46+.54*open));g.translate(31-4*(1-open)+lit*2,0);
       paint(g,plate,lit>.12?'#fff7b8':intensity?'#f39821':'#50404a',ink,1.7);
       paint(g,bevel,lit>.12?'#fff':intensity?'#ffe375':'#8f725c');
       g.strokeStyle=intensity?'#fff7b7':'#b48b68';g.lineWidth=1.15;
       g.beginPath();g.moveTo(2.1,-3);g.lineTo(2.1,3);g.stroke();
       g.fillStyle=ink;g.fillRect(-2.2,-2.5,2.65,5);
       g.fillStyle=glow;g.fillRect(-1.8,2.1-4.2*intensity,1.75,4.2*intensity);
       g.restore();
     }
   }
   g.save();g.translate(33+flash*1.6,0);g.rotate(-P.aim);
   seal(g,0,0,.85+.2*open+flash*.12,charge,flash);
   glint(g,5.3,-7.2,4.5*Math.max(0,Math.sin(time*3.7))**8);
   g.restore();
   if(hit){
     g.rotate(hit.angle);glint(g,35,0,flash*12);
     for(let i=-1;i<=1;i++){
       g.save();g.translate(35,0);g.rotate(i*.8);
       g.fillStyle='#fff9b6';g.fillRect(hit.age*76+1,-.8,8*flash,1.6);g.restore();
     }
   }
   g.restore();
 }
 function status(g,broken){
   g.save();g.lineJoin='round';g.lineCap='round';
   seal(g,289,26,1.65,clamp(P.shEn*.01,0,1),P.goldImpact?1-P.goldImpact.age/.26:0,broken);
   g.restore();
 }
 return {tick,impact,draw,status};
})();
