function createTennmanArt(){
let tone=1;
let g,level,clock,activeBlue,laserPose,coreCharge,annihilation,screenAttack;
const finalForm=()=>level===7,goldScreen=()=>level===5||finalForm();
const TAU=2*Math.PI,blue=()=>activeBlue,titan=()=>level===4||finalForm();

// Ink, violet enamel, signal vermilion, gunmetal and moonlit edges.
const ink='#0c0b21',violet='#6028ad',lit='#a974f5',shade='#261343',dark='#18162f',ivory='#f2f3ff',
      metal='#677092',edge='#d2ddff',gold='#ffcb42',ruby='#ff2d4b',bodyHeight=240,
      purpleT='#9133eb',orangeT='#ff541b';
const advanced=()=>level===5||level===6;
const V=[shade,'#472088',violet,'#9660ef','#dcc1ff'],
      R=['#431127','#8c0a31','#dd2138','#ff6649','#ffbaa1'],
      O=['#551629','#ab2d21',orangeT,'#ff8e36','#ffe5b7'],
      U=['#280c57','#561096',purpleT,'#c471ff','#f2baff'],
      M=['#191932','#343452',metal,'#a0acd3',edge],
      D=['#0c0c1c','#1a192f','#292b49','#4a5077','#929ac5'],
      Wt=['#272840','#64688d','#acb6db','#e3ebff','#fff'],
      Y=['#633024','#b96619',gold,'#ffec78','#fffce0'];
function poly(points,fill,outline=ink,width=2){
 if(hinge)points=points.map(rotateBelowJoint); g.beginPath();points.forEach(([x,y],i)=>{if(i)g.lineTo(x,y);else g.moveTo(x,y);});
 g.closePath();g.fillStyle=toneHex(fill,tone);g.fill();
 if(outline){g.strokeStyle=toneHex(outline,tone);g.lineWidth=width;g.stroke();}
}
function line(points,color,width){
 if(hinge)points=points.map(rotateBelowJoint); g.beginPath();points.forEach(([x,y],i)=>{if(i)g.lineTo(x,y);else g.moveTo(x,y);});
 g.strokeStyle=toneHex(color,tone);g.lineWidth=width;g.stroke();
}
function ellipse(x,y,rx,ry,color){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=toneHex(color,tone);g.fill();
}

const f=(c,...a)=>poly(a,c,null);
const bar=(c,w,...a)=>line(a,c,w);
function pair(paint){
 for(const side of [-1,1]){g.save();g.scale(side,1);paint(side);g.restore()}
}
function flash(x,y,w,h,c){
 f(c,[x-w,y],[x-w*.15,y-h*.16],[x,y-h],[x+w*.15,y-h*.16],[x+w,y],[x+w*.15,y+h*.16],[x,y+h],[x-w*.15,y+h*.16]);
}
function lens(x,y,r,cyan=false){
 const color=cyan?'#56eaff':gold;
 ellipse(x,y,r*1.3,r*1.3,ink);
 ellipse(x,y,r,r,cyan?'#1186ba':'#ca671c');
 ellipse(x,y,r*.8,r*.8,color);
 ellipse(x-r*.14,y-r*.13,r*.52,r*.52,cyan?'#efffff':'#fffaa7');
 flash(x-r*.12,y-r*.13,r*.9,r*1.04,'#fff');
}
function aerial(x,y,small=false){
 const k=small?.69:1;
 g.save();g.translate(x,y);g.scale(k,k);
 poly([[-6,-1],[-2,-5],[4,-5],[6,0],[2,5],[-4,4]],'#af153c',ink,2.2);
 f('#ff4251',[-5,-1],[-2,-4],[3,-4],[4,0],[0,2]);
 bar('#fff8dc',1.55,[-3,-1],[-1,-3],[2,-3]);g.restore()
}
function signalMast(mount,deskMode){
 g.save();g.translate(mount,-58);
 if(level>=3){
   const high=deskMode?-23:-56;
   bar(ink,7.6,[0,-4],[0,high]);bar(M[3],3.6,[0,-4],[0,high]);
   g.save();g.translate(0,high);if(deskMode)g.scale(.84,.76);
   poly([[-13,-1],[-10,-3],[-6,5],[0,8],[6,5],[10,-3],[13,-1],[11,8],[4,14],[-4,14],[-11,8]],M[2],ink,2);
   bar(edge,1.6,[-11,1],[-7,8],[0,11],[6,8]);
   aerial(0,0);g.restore()
 }
 for(const s of [-1,1]){
   const tip=17*s+(motion?motion.amount*1.24*Math.sin(motion.half-1.4+s*.3):0);
   const y=deskMode?-17:-27;
   bar(ink,6,[4*s,-4],[tip,y]);bar(edge,2.6,[4*s,-4],[tip,y]);
   aerial(tip,y)
 }
 poly([[-13,1],[-8,-8],[8,-8],[13,1]],M[1],ink,2);
 bar(M[3],1.7,[-8,-4],[-5,-6],[5,-6]);g.restore()
}
function crt(view,face,deskMode=false){
 const side=view==='side',back=view==='back',accent=advanced()||finalForm()?Y[3]:M[4];
 signalMast(side?-5:0,deskMode);
 if(side){
   poly([[-33,-48],[-23,-58],[34,-58],[34,0],[-24,0],[-33,-8]],M[1],ink,2.7);
   f(M[2],[-31,-47],[-22,-56],[0,-56],[-4,-34],[-28,-12]);
   f(M[3],[-32,-47],[-22,-56],[31,-56],[22,-51],[-21,-50]);
   f(M[0],[-32,-11],[-17,-16],[0,-9],[31,-5],[31,-1],[-23,-1]);
   bar(edge,1.8,[-31,-46],[-22,-55],[3,-55]);
   poly([[-2,-49],[4,-57],[33,-57],[33,-2],[3,-2],[-2,-8]],M[2],ink,2);
   f(M[3],[-1,-49],[5,-56],[31,-56],[25,-51],[4,-44]);
   f(ink,[5,-47],[10,-51],[34,-51],[34,-4],[6,-7]);
   f('#c7d4ff',[9,-45],[13,-46],[32,-46],[32,-8],[10,-10]);
   f('#effaff',[10,-44],[14,-45],[32,-45],[32,-28],[11,-15]);
   for(let i=0;i<3;i++)bar(ink,2.3,[-23,-39+i*5],[-11,-42+i*5]);
   bar(accent,1.5,[-21,-22],[-10,-25]);
   ellipse(-18,-11,3.1,3.1,ink);ellipse(-18,-11,1.7,1.7,ruby);
   if(face==='normal'){
    poly([[12,-32],[20,-25],[32,-25],[32,-15],[14,-15]],'#fff','#535c85',1.4);
    bar('#8294e9',1.65,[13,-31],[20,-25],[31,-25]);
    for(const u of [19,25])bar('#747cb2',1,[u,-25],[u,-16]);
   }
 }else{
   poly([[-34,-51],[-27,-58],[27,-58],[34,-51],[31,-6],[25,0],[-25,0],[-31,-6]],M[1],ink,deskMode?3.3:2.8);
   f(M[2],[-33,-50],[-26,-56],[26,-56],[33,-50],[30,-12],[26,-7],[-26,-7],[-30,-12]);
   f(M[3],[-32,-50],[-26,-56],[25,-56],[30,-52],[6,-52],[-17,-48],[-30,-20]);
   f('#25243d',[29,-49],[33,-50],[30,-7],[25,-2],[16,-5]);
   bar(accent,1.75,[-31,-50],[-25,-55],[9,-55]);
   bar(M[3],1.25,[-21,-3],[9,-3]);bar(ruby,1.65,[17,-3],[21,-3]);
   if(back){
     poly([[-25,-47],[-19,-51],[20,-51],[25,-46],[24,-14],[19,-8],[-19,-8],[-24,-14]],M[1],ink,2);
     f(M[2],[-24,-46],[-18,-49],[17,-49],[11,-44],[-19,-21]);
     for(let i=0;i<4;i++)bar(ink,2.7,[-15,-41+i*5],[16,-41+i*5]);
     bar(M[3],1.4,[-14,-17],[6,-17]);bar(ruby,2,[11,-17],[15,-17]);
   }else{
     f(ink,[-30,-51],[30,-51],[27,-5],[-27,-5]);
     f('#bdcbfa',[-27,-47],[27,-47],[24,-9],[-24,-9]);
     f('#e6f1ff',[-26,-45],[25,-45],[24,-27],[7,-13],[-22,-13]);
     if(face==='normal'){
       const teeth=[[-23,-37],[-12,-33],[0,-32],[12,-33],[23,-37],[18,-17],[10,-14],[0,-13],[-10,-14],[-18,-17]];
       poly(teeth,'#fff','#515883',deskMode?1.65:1.5);
       f('#dce1ff',[-19,-22],[-9,-17],[0,-16],[10,-17],[19,-22],[17,-18],[8,-15],[0,-14],[-10,-15],[-17,-18]);
       for(const [x,y,u,v] of [[-16,-34,-13,-15],[-8,-33,-7,-14],[0,-32,0,-13],[8,-33,7,-14],[16,-34,13,-15]])bar('#828db4',1.05,[x,y],[u,v]);
       line(teeth.slice(0,5),'#7086d5',1.85);
     }
   }
 }
 if(!back){
   if(face!=='normal')drawScreenFace(side,face);
   if(face==='attack'){
     const x=side?22:0,w=side?9:22,y=-43+29*((clock*1.7)%1);
     bar('#ffffff6b',1.5,[x-w,y],[x+w,y]);
     flash(x,-28,w*.73,12,'#fffce7b3')
   }
   if(side)f('#ffffff68',[11,-43],[14,-45],[25,-45],[11,-30]);
   else{
     f('#ffffff93',[-26,-46],[-3,-46],[-25,-22]);
     f('#ffffff5c',[2,-46],[8,-46],[-23,-13],[-24,-20]);
     bar('#fffeffab',1.1,[-22,-45],[20,-45]);flash(-16,-43,6.7,5.2,'#fff')
   }
 }
}
function receiver(view,face,deskMode=false){
 const side=view==='side',back=view==='back',k=side?17:23;
 for(const s of [-1,1]){
   const tx=10*s,ty=deskMode?-28:-34;
   bar(ink,4,[s*3,-17],[tx,ty]);bar(M[3],1.9,[s*3,-17],[tx,ty]);aerial(tx,ty,true)
 }
 poly([[-k,-14],[-k+5,-18],[k-5,-18],[k,-14],[k,13],[k-5,18],[-k+5,18],[-k,13]],M[1],ink,deskMode?3.35:2.45);
 f(M[3],[-k+1,-14],[-k+5,-17],[k-5,-17],[k-1,-14],[-k+6,-8],[-k+1,8]);
 const a=side?6:-15,b=15;
 if(side)for(const y of [-7,-2,3])bar(ink,2,[-12,y],[-2,y]);
 poly([[a-2,-13],[b+2,-13],[b+2,13],[a-2,13]],M[0],ink,1.5);
 if(back){for(let j=-7;j<10;j+=5)bar('#484961',2,[-10,j],[10,j]);}
 else{
   const live=face==='attack';
   f(live?(blue()?'#3099fe':goldScreen()?'#ffd43d':'#ff203b'):'#bcccf9',[a,-11],[b,-11],[b,11],[a,11]);
   f(live?'#ffffff56':'#f4fbff',[a,-11],[b,-11],[b,1],[a,10]);
   f('#ffffffbb',[a,-10],[a+(b-a)*.6,-10],[a,5]);
   if(live)flash((a+b)/2,0,(b-a)*.5,9,'#fffcdc')
 }
 bar(ruby,1.5,[k-13,15],[k-8,15])
}
function desk(c,lv,aux){
 const old=g,prev=level;g=c;level=lv;
 if(aux)receiver('front','normal',true);else crt('front','normal',true);
 g=old;level=prev
}
function drawScreenFace(profile,face){
 const shape=profile?[[9,-45],[13,-46],[32,-46],[32,-8],[10,-10]]:
   [[-27,-47],[27,-47],[24,-9],[-24,-9]];
 g.save();
 poly(shape,face==='attack'?(blue()?'#185ac8':goldScreen()?'#ae7600':'#b91d35'):'#e9eef9',null);
 g.clip();
 if(profile){g.translate(19.5,0);g.scale(.45,1);}
 if(face==='attack'){
   const glow=g.createRadialGradient(0,-29,2,0,-29,37);
   glow.addColorStop(0,(blue()?'#75cfff':goldScreen()?'#fff9bb':'#ff6b68'));glow.addColorStop(.35,(blue()?'#258aff':goldScreen()?'#ffe547':'#ff3048'));glow.addColorStop(1,(blue()?'#092b88':goldScreen()?'#b65504':'#710b22'));
   g.fillStyle=glow;g.fillRect(-40,-55,80,55);
 }else if(face==='glitch'){
   const bars=['#f5f5f5','#ffe923','#38e6ed','#4de54a','#ed37df','#ed2438','#312ee7'];
   const tick=Math.floor(clock*24);
   for(const [y,height,shift] of [[-48,12,0],[-36,5,Math.sin(tick*2)*9],[-31,15,0],[-16,3,Math.cos(tick)*8]]){
     for(let i=-1;i<=7;i++){
       g.fillStyle=bars[(i+7)%7];g.fillRect(-28+i*8+shift,y,8.1,height);
     }
   }
   for(let i=0;i<7;i++){
     g.fillStyle=i%2?'#121019':bars[6-i];g.fillRect(-28+i*8,-13,8.1,2);
     const gray=240-i*34;g.fillStyle='rgb('+gray+','+gray+','+gray+')';
     g.fillRect(-28+i*8,-11,8.1,3);
   }
   for(let i=0;i<3;i++){
     const x=Math.sin(tick*2.17+i*5)*23,y=-42+((tick*7+i*11)%28);
     g.fillStyle=i===0?'#181625a8':'#f5edfc91';g.fillRect(x-7,y,14,1);
   }
 }else if(face==='angry'){
   // Reflect the familiar grin vertically around the middle of the display.
   g.save();g.translate(0,-50);g.scale(1,-1);
   const frown=[[-23,-37],[-12,-33],[0,-32],[12,-33],[23,-37],[18,-17],[10,-14],[0,-13],[-10,-14],[-18,-17]];
   poly(frown,'#fff','#777787',1.2);
   line(frown.slice(0,5),'#90b3f8',1.7);
   for(const [x,u,v] of [[-16,-13,-15],[-8,-7,-14],[0,0,-13],[8,7,-14],[16,13,-15]]){
     line([[x,Math.abs(x)>12?-34:Math.abs(x)>0?-33:-32],[u,v]],'#8b8899',.85);
   }
   g.restore();
 }else{
   poly([[-23,-37],[-12,-33],[0,-32],[12,-33],[23,-37],[18,-17],[11,-12],
        [0,-10],[-11,-12],[-18,-17]],'#262031','#777787',1.1);
   poly([[-21,-35],[-11,-32],[0,-31],[11,-32],[21,-35],[17,-27],[8,-24],
        [0,-23],[-8,-24],[-17,-27]],'#fff5f7',null);
   for(const x of [-13,-6,0,6,13])line([[x,-33],[x,-25]],'#958d9f',.75);
   poly([[-12,-15],[-5,-17],[5,-17],[12,-15],[5,-12],[-5,-12]],'#a85e83',null);
 }
 g.restore();
}

// Three cut faces, a rim highlight and a flared return at the bottom.
// Local coordinates follow the forearm hinge as a unit even on recoil.
function shell(x,y,u,v,w,p,barred=false){
 const l=x-w,r=x+w,a=u-w*.86,b=u+w*.86,h=v-y,m=y+h*.26;
 poly([[l,y+3],[l+3,y],[r-3,y],[r,y+3],[b,v-4],[u,v],[a,v-4]],p[1],ink,2.35);
 f(p[2],[l+1,y+4],[x,y+1],[r-1,y+4],[u+2,v-7],[a+2,v-5]);
 f(p[3],[l+2,y+4],[x,y+2],[r-2,y+4],[x-1,m],[a+2,v-7]);
 f(p[1],[x+1,m],[r-2,y+4],[b-1,v-6],[u,v-2],[a+3,v-6],[u,v-9]);
 bar(p[4],1.35,[l+2,y+4],[x-2,y+2],[r-4,y+3]);
 if(barred)bar(p[4],1.15,[a+3,v-9],[u,v-7],[b-3,v-9]);
}
function glove(titanPalm=false,fire=0){
 const w=titanPalm?12:9.5,base=titanPalm?13:12;
 poly([[-w,-2],[-w+4,-6],[w-3,-6],[w,-2],[w,base-3],[w-4,base],[-w+3,base],[-w,base-3]],Wt[2],ink,2.4);
 f(Wt[3],[-w+1,-1],[-w+4,-5],[w-4,-5],[w-1,0],[w-3,6],[-w+2,8]);
 f('#fff',[-w+1,-1],[-w+4,-5],[w-4,-5],[w-2,-3],[-w+2,3]);
 if(titanPalm)lens(0,fire>.4?0:3,fire>.4?6:5.7);
 else{
   bar(M[1],1.3,[-w+2,6],[w-2,5]);
   for(const x of [-4,0,4])bar(M[1],1.2,[x,6],[x+1,11]);
 }
}
function coat(view,sway){
 const back=view==='back',p=view==='side',w=p?18:28;
 if(back){
   for(const s of [-1,1]){
     poly([[s*24,-108],[0,-95],[s*3+sway,-52],[s*34+sway,-26]],shade,ink,2.4);
     f('#4d2586',[s*23,-87],[s*5,-66],[s*30+sway,-35]);
     bar(lit,1.6,[s*24,-63],[s*28+sway,-37],[s*17+sway,-48])
   }
 }
 poly([[-w,-173],[-12,-181],[11,-181],[w,-173],[w-5,-125],[w+2,-84],[w-11,-78],[0,-85],[-w+11,-78],[-w-2,-84],[-w+5,-125]],V[1],ink,2.7);
 pair(s=>{
   f(s<0?V[2]:V[1],[1,-87],[1,-157],[w-4,-168],[w-8,-122],[w-4,-90],[w-10,-82]);
   f(shade,[w-2,-169],[w-7,-129],[w-2,-87],[w-9,-100],[w-13,-119]);
   bar(lit,1.2,[w-10,-84],[w-3,-87],[w-4,-99]);
 });
 if(back){
   poly([[-25,-172],[0,-179],[25,-172],[15,-149],[0,-140],[-15,-149]],V[2],ink,1.8);
   pair(s=>f(s<0?V[3]:V[1],[0,-174],[22,-171],[0,-148]));
   bar(shade,1.6,[0,-139],[0,-88]);
   bar(lit,1.4,[-17,-116],[0,-112],[17,-116])
 }else if(p){
   f('#fff',[10,-170],[17,-171],[14,-125],[10,-130]);f(ruby,[12,-167],[16,-167],[14,-140]);
   bar(lit,1.5,[8,-162],[7,-116],[15,-102])
 }else{
   poly([[-17,-175],[0,-180],[17,-175],[8,-133],[0,-103],[-8,-133]],Wt[2],ink,2);
   f('#fff',[-14,-173],[13,-173],[0,-108],[-4,-130]);
   g.save();g.translate(0,-172);g.rotate(motion?motion.sway*.052:0);
   poly([[-6,0],[6,0],[3,10],[6,40],[0,52],[-6,40],[-3,10]],'#b1113c',ink,1.65);
   f(ruby,[-5,1],[5,1],[0,9],[-5,39],[0,47],[3,36],[2,11]);
   f('#ff9066',[-5,1],[4,1],[-2,5]);g.restore();
   pair(s=>{
     poly([[12,-178],[25,-174],[21,-157],[16,-155],[21,-151],[0,-106],[10,-157]],s<0?V[2]:V[1],ink,1.8);
     f(s<0?V[3]:V[2],[13,-175],[23,-173],[15,-161],[9,-138]);
     bar('#c3a5ff',1.5,[11,-173],[9,-151],[2,-116]);
     bar(ink,4,[12,-108],[22,-111]);bar(lit,1.5,[12,-106],[21,-109])
   });
   poly([[-23,-153],[-17,-156],[-12,-153],[-13,-146],[-18,-143],[-23,-147]],Y[1],ink,1.5);
   bar(Y[3],1.2,[-22,-148],[-22,-152],[-17,-155],[-13,-152]);
   g.fillStyle='#fff4ae';g.font='bold 5px sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('TN',-17.6,-148);
   for(const y of [-100,-91]){ellipse(0,y,2.4,2.4,ink);ellipse(0,y,1.45,1.45,Y[3])}
 }
}
function gauntlet(s,view,dir,far=false){
 const prev=tone,p=view==='side',first=level===1,x=p?(far?-11:1):s*(first?32:37);
 const end=p?(far?-4:4):s*(first?12:10),el=p?(far?-2:2):s*(first?7:8),L=first?86:91,E=first?49:43;
 const advancedShell=advanced(),C=advancedShell&&lvColor(s,view,dir)?R:V;
 if(far)tone=.62;
 g.save();g.translate(x,first?-174:-171);
 if(motion)hangArm(s,el,E);
 const chain=[[0,0],[el,E],[end,L]];
 bar(ink,first?20:18,...chain);
 line(chain,first?shade:M[1],first?16:14);
 if(first){
   shell(0,-1,el,E+3,10.1,V);
   shell(el,E+2,end,L,10,V);
   const outer=p?-1:s;
   for(const y of [L-13,L-7]){
     const cx=end+outer*4;bar(Y[3],2.4,[cx-1,y],[cx+1,y])
   }
 }else if(advancedShell){
   shell(0,0,el,E-1,11.1,C);
   shell(el,E+5,end,L-5,11.5,C,true);
   if(level===5){
     poly([[el-6,E+10],[el+7,E+10],[end+7,L-11],[end-6,L-11]],M[1],ink,1.5);
     bar(Y[3],1.6,[el-3,E+13],[end-3,L-14]);
     for(let j=0;j<3;j++)bar(M[4],1.2,[end,E+15+5*j],[end+4,E+15+5*j])
   }
 }else{
   // Telescope rings split at the same elbow as the original gait.
   for(const [x0,y0,x1,y1] of [[0,4,el,E-3],[el,E+3,end,L-5]]){
     for(let j=0;j<4;j++){
       const x=x0+(x1-x0)*j/4,y=y0+(y1-y0)*j/4,h=(y1-y0)/4;
       poly([[x-8,y],[x+8,y],[x+8,y+h-2],[x,y+h+1],[x-8,y+h-2]],M[2],ink,1.45);
       f(M[3],[x-7,y+.8],[x+6,y+.8],[x,y+h-1],[x-7,y+h-3]);
       bar(edge,1.25,[x-6,y+1.3],[x+1,y+1.3])
     }
   }
   if(level===3){
     shell(el,E+7,end,L-6,10.4,C,true);
     bar('#edd3ff',1.55,[el-4,E+15],[end-3,L-18]);
   }
 }
 poly([[el-8,E-3],[el,E-7],[el+8,E-3],[el+8,E+3],[el,E+7],[el-8,E+3]],M[1],ink,2);
 f(first?V[2]:M[3],[el-7,E-2],[el,E-5],[el+7,E-2],[el,E+2]);
 poly([[end-10,L-10],[end+10,L-10],[end+9,L-3],[end-9,L-3]],first?shade:C[0],ink,1.8);
 bar(first?lit:Y[3],2,[end-7,L-7],[end+7,L-7]);
 hangCuff(end,L);glove();g.restore();tone=prev
}
function lvColor(s,view,dir){return (view==='side'?(dir==='left'?s===1:s===-1):(view==='back'?-s:s)>0)}
function shoulder(s,view,dir,far=false){
 const p=view==='side',suit=level===1,prev=tone;
 const C=advanced()&&lvColor(s,view,dir)?R:V;
 g.save();if(far)tone=.64;
 g.translate(p?(far?-11:1):s*(suit?32:38),-172);
 if(!p)g.scale(s,1);
 if(suit)g.scale(.75,.62);
 else if(level===5)g.scale(1.09,1.22);
 const tip=p?19:suit?16:25;
 poly([[-14,-5],[-2,-11],[10,-9],[tip+1,9],[8,7],[-3,13],[-17,6]],C[0],ink,2.55);
 poly([[-15,-5],[-3,-11],[10,-9],[tip,5],[9,2],[-2,7],[-16,2]],C[2],ink,2);
 f(C[3],[-13,-5],[-2,-10],[10,-8],[2,-3],[-12,0]);
 f(C[1],[2,-3],[10,-8],[tip-2,4],[9,1],[-1,5]);
 bar(s<0?C[4]:C[3],1.6,[-12,-5],[-3,-9],[6,-8]);
 if(!suit&&level>=3)bar(advanced()?Y[3]:C[4],1.5,[-11,6],[-2,9],[8,4]);
 g.restore();tone=prev
}
function core(x,y,profile,r){
 g.save();g.translate(x,y);if(profile)g.scale(.49,1);
 const w=r+4;
 poly([[-w,-r],[-r,-w],[r,-w],[w,-r],[w,r],[r,w],[-r,w],[-w,r]],M[1],ink,2.4);
 bar(M[3],1.7,[-w+1,2],[-w+1,-r+1],[-r+1,-w+1],[r,-w+1]);
 bar(M[2],1.5,[w-2,-2],[w-2,r],[r,w-2],[-r,w-2]);
 lens(0,0,r);
 const glow=g.createRadialGradient(0,0,r*.2,0,0,r*2);
 glow.addColorStop(0,'#ffffaf68');glow.addColorStop(1,'#ff930000');
 ellipse(0,0,r*2,r*2,glow);g.restore()
}
function insignia(x,y,w,h,border){
 g.save();g.translate(x,y);g.scale(w/23,h/26);
 poly([[-23,0],[23,0],[0,26]],border?Y[3]:Wt[3],ink,2.5);
 f(border?Y[1]:Wt[2],[21,1],[0,24],[0,8]);
 poly([[-17,3],[17,3],[0,21]],R[1],ink,.8);
 f('#ff2038',[-16,3.5],[16,3.5],[0,17]);
 f('#ff8171',[-16,3.5],[16,3.5],[0,7]);
 bar('#ffe3ce',1,[-12,3.5],[5,3.5]);g.restore()
}
function chest(view,dir){
 const p=view==='side',b=view==='back',k=p?.65:1;
 g.save();g.scale(k,1);
 poly([[-26,-145],[26,-145],[21,-85],[0,-78],[-21,-85]],M[1],ink,2.7);
 for(let j=0;j<4;j++){
   const w=24-j,y=-143+j*8;
   poly([[-w,y],[0,y+7],[w,y],[w-1,y+8],[0,y+15],[-w+1,y+8]],M[1],ink,1.7);
   f(M[2],[-w+1,y+1],[0,y+8],[w-1,y+1],[w-3,y+5],[0,y+11],[-w+2,y+7]);
   bar(M[3],1.3,[-w+2,y+2],[-9,y+7])
 }
 pair(s=>{
   const C=advanced()&&lvColor(s,view,dir)?R:V;
   poly([[0,-176],[11,-181],[28,-179],[32,-169],[27,-144],[0,-136]],C[1],ink,2.55);
   f(C[2],[1,-173],[14,-179],[27,-177],[30,-168],[22,-152],[3,-139]);
   f(C[3],[4,-174],[12,-180],[25,-178],[29,-169],[17,-172]);
   f(C[0],[20,-151],[29,-165],[25,-144],[12,-141]);
   bar(C[4],1.4,[13,-178],[24,-176],[28,-171]);
   poly([[0,-109],[20,-112],[23,-103],[20,-83],[0,-78]],C[1],ink,2.35);
   f(C[2],[1,-107],[18,-110],[20,-102],[11,-92],[1,-86]);
   bar(C[3],1.7,[12,-90],[19,-94],[20,-102]);
   if(level===3||advanced())bar(advanced()?Y[3]:C[4],1.6,[16,-147],[23,-150],[26,-156])
 });
 if(!b&&!p){
   insignia(0,-171,22,28,advanced());
   g.fillStyle='#ffdf76';g.font='bold italic 5px sans-serif';g.textAlign='left';g.textBaseline='alphabetic';g.fillText('TM',-23,-144)
 }
 if(b){
   poly([[-18,-173],[18,-173],[13,-148],[0,-141],[-13,-148]],M[1],ink,1.8);
   for(const y of [-166,-159,-152])bar(M[3],2,[-10,y],[0,y+3],[10,y]);
   bar(lit,2,[-13,-95],[0,-91],[13,-95])
 }
 g.restore();
 if(b)return;
 if(p){poly([[13,-172],[19,-170],[16,-149],[12,-158]],advanced()?gold:ivory,ink,1.3);f(ruby,[15,-167],[18,-166],[16,-156])}
 core(p?15:0,-125,p,level===3?9.6:8.3);
 if(advanced()){
   for(const x of (p?[10]:level===5?[-8,8]:[0])){
     g.save();g.translate(x,-96);g.rotate(x*.018);
     poly([[-6,-9],[-3,-12],[5,-12],[7,8],[-5,10]],gold,ink,2);
     bar(Y[4],1.5,[-3,-9],[3,-9]);bar(Y[0],1.9,[2,-6],[-2,0],[2,-1],[-1,5]);g.restore()
   }
 }else gauge2(p?12:0,-96,p)
}
function gauge2(x,y,profile=false){
 g.save();g.translate(x,y);if(profile)g.scale(.34,1);
 poly([[-8,-10],[8,-10],[8,10],[-8,10]],'#f6f1ef','#29232d',1.25);
 g.strokeStyle='#211c28';g.lineWidth=1;
 g.beginPath();g.arc(0,5,6.5,Math.PI,0);g.stroke();
 for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;line([[Math.cos(a)*5,5+Math.sin(a)*5],[Math.cos(a)*6.5,5+Math.sin(a)*6.5]],ink,.75);}
 line([[0,5],[-2,-1]],ink,1.3);ellipse(0,5,1.3,1.3,ink);
 poly([[-7.3,4],[7.3,4],[7.3,9.3],[-7.3,9.3]],'#c71928',null);
 poly([[2,-8],[6,-8],[6,-5],[2,-5]],'#fff',ink,.8);
 g.restore();
}
function titanArmPoints(side,view,phase,walk,near=true){
 const profile=view==='side',x=profile?(near?0:-7):side*46,y=profile?-174:-168;
 const p=phase,dy=Math.cos(walk)*3*(1-p), sign=profile?1:side;
 if(finalForm()&&annihilation&&side===1){const t=annihilation.age;if(t<.65)return [[x,y],[x+sign*17,y-18],[x+sign*24,y-49],[x+sign*24,y-60]];if(t<1.2)return [[x,y],[x+sign*24,y+46],[x+sign*35,y+100],[x+sign*40,y+151]];}
 // Same articulated pieces used at rest and during the raised-palm pose.
 const raised=[[x,y],[x+(profile?16:side*5)*p,y+36-26*p+dy],[x+(profile?43:side*13)*p,y+72-57*p+dy],[x+(profile?48:side*14)*p,y+91-72*p+dy]];if(!motion||phase>=.45)return raised; const arm=heavyArm(side,x,y); if(!phase)return arm; const blend=ease(phase/.45); return arm.map(([ax,ay],i)=>[mix(ax,raised[i][0],blend),mix(ay,raised[i][1],blend)]);
}
function drawCoreCharge(x,y){
 const q=coreCharge,t=clock;
 g.save();g.translate(x,y);
 const radius=25+q*12;
 const glow=g.createRadialGradient(0,0,2,0,0,radius);
 glow.addColorStop(0,`rgba(255,255,190,${.48+q*.5})`);
 glow.addColorStop(.28,`rgba(255,220,35,${.36+q*.35})`);
 glow.addColorStop(1,'rgba(255,173,0,0)');
 ellipse(0,0,radius,radius,glow);
 g.globalCompositeOperation='lighter';
 for(let i=0;i<24;i++){
   const p=(t*1.9+i*.61803398875)%1;
   const a=i*2.399963+t*.8+p*.8;
   const r=6+(1-p)*(30+q*12);
   const xx=Math.cos(a)*r,yy=Math.sin(a)*r;
   const alpha=(.35+.65*q)*Math.sin(Math.PI*p);
   line([[xx+Math.cos(a)*(4+q*5),yy+Math.sin(a)*(4+q*5)],[xx,yy]],`rgba(255,193,35,${alpha})`,1.4);
   ellipse(xx,yy,1.1+q*.65,1.1+q*.65,`rgba(255,248,150,${alpha})`);
 }
 if(q>=.999){g.strokeStyle='rgba(255,235,95,.8)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,11+Math.sin(t*7)*1.5,0,TAU);g.stroke();}
 g.restore();
}

function titanPalette(s,view,dir){
 return finalForm()?(lvColor(s,view,dir)?R:V):(lvColor(s,view,dir)?O:U)
}
function titanArm(s,view,dir,phase,step,far=false){
 const pts=titanArmPoints(s,view,phase,step,!far),C=titanPalette(s,view,dir),prev=tone;
 g.save();if(far)tone=.64;
 line(pts,ink,18);line(pts,M[2],12);
 for(let j=0;j<3;j++){
   const [x,y]=pts[j],[u,v]=pts[j+1];
   linkFrame(x,y,u,v,L=>{
     const w=j===1?14:j===0?12:10;
     if(L>12){
       shell(0,1,0,L-1,w,C,j!==2);
       if(j===1){
         poly([[-w+2,L*.19],[-1,L*.32],[w-2,L*.19],[w-4,L*.51],[0,L*.78],[-w+4,L*.51]],M[1],ink,1.55);
         bar(finalForm()?Y[3]:C[4],1.9,[-w+5,L*.42],[0,L*.59],[w-5,L*.42])
       }
     }else{
       poly([[-w,-2],[0,-5],[w,-2],[w,5],[0,L+4],[-w,5]],C[2],ink,2.25);
       bar(C[4],1.5,[-w+3,0],[0,-3],[w-3,0])
     }
     if(finalForm()&&j===1){
       g.save();g.translate(view==='side'?(far?-6:4):s*15,L*.5);
       poly([[-14,-18],[9,-18],[15,-13],[15,13],[9,18],[-14,18]],M[1],ink,2.2);
       f(M[3],[-12,-16],[8,-16],[13,-12],[-10,-6],[-12,12]);
       const l=view==='side'?2:-9;
       poly([[l,-11],[9,-11],[9,11],[l,11]],view==='back'?M[2]:screenAttack?Y[3]:ivory,ink,2);
       if(view==='back')for(let k=0;k<4;k++)bar(M[1],1.6,[-6,-7+k*4],[6,-7+k*4]);
       else f('#c8beff77',[l,9],[8,-8],[8,10]);
       bar(gold,1.9,[-9,14],[-3,14]);g.restore()
     }
   })
 }
 const [x,y]=pts[3];g.translate(x,y);
 if(motion&&phase<.45)g.rotate((1-ease(phase/.45))*Math.atan2(pts[2][0]-x,y-pts[2][1])*.55);
 if(view==='side'&&phase>.05)g.rotate(-Math.PI*.5*phase);
 glove(view!=='back'||phase>.2,phase);g.restore();tone=prev
}
function titanShoulder(C){
 // The two halves break towards the outer edge like open wings.
 poly([[27,-178],[49,-187],[69,-180],[82,-152],[61,-158],[45,-148],[27,-154]],C[0],ink,3);
 poly([[30,-179],[50,-187],[68,-180],[79,-159],[60,-165],[46,-156],[29,-159]],C[2],ink,2.3);
 f(C[3],[32,-178],[50,-186],[67,-179],[53,-178],[34,-167]);
 f(C[1],[33,-163],[54,-176],[67,-179],[76,-162],[59,-167],[46,-158]);
 bar(C[4],1.9,[36,-179],[50,-184],[62,-180]);
 bar(finalForm()?Y[3]:C[3],1.8,[42,-154],[47,-152],[59,-159],[71,-158]);
 if(finalForm()){
   poly([[43,-171],[53,-178],[63,-177],[69,-166],[59,-169],[48,-162]],M[1],ink,1.9);
   bar(Y[3],1.8,[48,-170],[55,-175],[61,-174])
 }
}
function titanBody(view,dir){
 const p=view==='side',b=view==='back',w=p?.56:1;
 g.save();g.scale(w,1);
 poly([[-46,-175],[46,-175],[39,-148],[24,-106],[-24,-106],[-39,-148]],M[1],ink,3);
 pair(s=>{
   const C=titanPalette(s,view,dir);
   poly([[0,-174],[17,-183],[40,-176],[44,-162],[39,-144],[22,-122],[0,-144]],C[2],ink,2.55);
   f(C[3],[2,-172],[18,-181],[38,-174],[40,-165],[17,-173]);
   f(C[1],[5,-152],[20,-145],[41,-162],[38,-145],[22,-124]);
   bar(C[4],1.65,[8,-176],[17,-180],[34,-175]);
   poly([[7,-148],[22,-140],[35,-148],[24,-109],[10,-103]],C[1],ink,2.7);
   f(C[2],[19,-137],[33,-145],[22,-113],[12,-108],[22,-127]);
   bar(C[4],1.6,[29,-137],[21,-130],[18,-119]);
   poly([[3,-109],[24,-114],[30,-106],[25,-86],[4,-81]],M[1],ink,2.2);
   f(M[2],[9,-105],[23,-111],[27,-105],[20,-93],[4,-92]);
   bar(finalForm()?Y[3]:M[4],1.8,[13,-105],[22,-108],[25,-104]);
   bar(ink,3,[15,-95],[23,-97]);
   if(finalForm()){
     poly([[8,-175],[21,-174],[30,-164],[19,-148],[9,-150],[17,-163]],M[1],ink,1.8);
     bar(Y[3],1.9,[13,-171],[21,-170],[25,-164]);
     for(let i=0;i<3;i++)bar(gold,1.6,[22-i*2,-128+6*i],[26-i*2,-131+6*i])
   }
 });
 if(!b){
   poly([[-15,-177],[15,-177],[0,-152]],M[0],ink,2);
   bar(Y[3],1.8,[-11,-173],[0,-157],[11,-173]);
   poly([[-14,-142],[0,-153],[14,-142],[12,-107],[0,-97],[-12,-107]],M[2],ink,2.3);
   bar(M[4],1.4,[-11,-137],[-10,-113],[0,-105]);
   if(!p){
     if(!finalForm()){
       g.fillStyle=Y[4];g.textAlign='center';g.textBaseline='alphabetic';g.font='bold italic 6px sans-serif';g.fillText('TM',-20,-159);
       bar(gold,1.5,[-25,-157],[-16,-157],[-14,-159]);
       bar(Y[3],1.7,[18,-167],[23,-163],[18,-159])
     }
   }
 }else{
   poly([[-20,-169],[20,-169],[24,-152],[19,-112],[0,-105],[-19,-112],[-24,-152]],M[1],ink,2);
   for(let j=0;j<5;j++){
     const y=-159+j*9;
     bar(ink,6,[-14,y],[0,y+4],[14,y]);
     bar(M[3],1.5,[-13,y+1],[0,y+5],[13,y+1])
   }
   bar(Y[2],2,[-11,-114],[0,-110],[11,-114])
 }
 poly([[-10,-104],[10,-104],[13,-95],[8,-85],[-8,-85],[-13,-95]],M[0],ink,2.35);
 f(gold,[-8,-99],[8,-99],[4,-90],[-4,-90]);f(Y[4],[-8,-99],[8,-99],[0,-96]);
 poly([[-27,-85],[-8,-88],[0,-84],[8,-88],[27,-85],[0,-49]],D[1],ink,2.75);
 f(M[1],[-23,-82],[0,-78],[0,-53]);f(D[0],[0,-78],[21,-82],[0,-53]);
 bar(Y[3],2.1,[-21,-81],[0,-55],[21,-81]);
 if(!b)f(gold,[-6,-77],[6,-77],[0,-68]);g.restore();
 if(!b){
   const x=p?14:0;
   core(x,-134,p,10.2);
   if(finalForm()&&!p)for(let i=0;i<6;i++){
     g.save();g.translate(x,-134);g.rotate(i*TAU/6);
     poly([[-4,-13],[4,-13],[6,-19],[-6,-19]],M[1],ink,1.45);
     bar(Y[3],1.8,[-3,-16],[3,-16]);g.restore()
   }
   if(coreCharge>0)drawCoreCharge(x,-134)
 }
 if(!p)pair(s=>titanShoulder(titanPalette(s,view,dir)))
}
function titanTop(view,face){
 const p=view==='side',back=view==='back';
 const units=p?[[-8,-249,true],[0,-244,false]]:[[-27,-240,false],[27,-240,false]];
 for(const [x,y,far] of units){
   const prev=tone;g.save();g.translate(x,y);if(far)tone=.64;
   const light=back?M[1]:face==='attack'?(blue()?'#4baeff':goldScreen()?'#ffe43b':'#ff343e'):ivory;
   poly([[-12,-6],[-8,-10],[8,-10],[12,-6],[9,7],[-9,7]],M[2],ink,2.4);
   bar(finalForm()?gold:M[4],1.35,[-9,-6],[-6,-8],[7,-8]);
   poly([[p?2:-8,-5],[9,-5],[7,4],[p?2:-7,4]],light,ink,1.65);
   if(!back)f('#c0cafa8c',[p?2:-7,3],[8,-4],[6,3]);
   g.restore();tone=prev
 }
}

function boot(l,m){
 const bulky=m.heavy,wide=bulky||level===1,lo=m.side?-11:wide?-13:-10,hi=m.side?19:wide?13:18;
 const P=bulky||level===5?Y:level===6?M:Wt;
 g.save();g.translate(l.footX,l.footY);g.rotate(l.pitch);if(!m.side)g.scale(l.sign,1);
 const y=bulky?-17:-13;
 poly([[lo,y+3],[lo+4,y],[7,y],[hi-4,-10],[hi,-6],[hi,0],[lo,0]],P[2],ink,2.35);
 f(P[3],[lo+1,y+4],[lo+5,y+1],[7,y+1],[hi-4,-9],[hi-7,-5],[lo+2,-6]);
 f(P[4],[lo+2,y+3],[lo+6,y+1],[7,y+1],[hi-7,-9],[lo+7,-8]);
 f(P[1],[lo+1,-4],[hi-1,-6],[hi-1,-2],[lo+1,-1]);
 bar(P[4],1.25,[lo+4,-3],[hi-5,-4]);
 if(level===5||level===6)bar(Y[3],2,[lo+2,y+3],[6,y+3]);
 if(!m.side){
   const reveal=Math.max(0,l.roll*(m.dir==='back'?1:-1));
   if(reveal>.015){
     const h=Math.min(6,reveal*(m.dir==='back'?15:22));
     poly([[lo,-h],[hi,-h],[hi-1,0],[lo,0]],P[0],ink,.8)
   }
 }
 g.restore()
}
function paintLeg(l,m){
 const {hipX:x,hipY:y,kneeX:kx,kneeY:ky,ankleX:ax,ankleY:ay}=l;
 const prev=tone,profile=m.side,h=m.heavy,plain=level===1;
 if(profile&&l.sign<0)tone=.6;
 if(!profile&&l.depth<0)tone=.88;
 const w=h?11.8:plain?10.7:9.35;
 g.save();g.lineJoin='round';g.lineCap='round';
 const chain=[[x,y],[kx,ky],[ax,ay]];
 line(chain,ink,w*2+2);line(chain,D[1],w*2-2);
 linkFrame(x,y,kx,ky,L=>{
   if(h||advanced()){
     shell(0,2,0,L-3,w,D);
     bar(finalForm()||level===5?gold:M[3],1.7,[-w+3,L-14],[0,L-9],[w-3,L-14])
   }else{
     f(D[2],[-w+1,1],[0,3],[w-4,L-19],[-w+2,L-3]);
     bar('#464365',1.45,[-w+3,6],[-w+3,L-9])
   }
 });
 linkFrame(kx,ky,ax,ay,L=>{
   if(plain){
     f(D[2],[-w+1,1],[w-3,4],[-3,L-1],[-w+1,L]);
     bar('#494262',1.4,[-w+3,2],[-w+3,L-8])
   }else{
     shell(0,4,0,L+1,w,h||level===5?M:D,true);
     f(D[0],[-w+3,9],[w-3,10],[2,L-7],[-w+4,L-10]);
     if(level===5||h)bar(Y[3],1.55,[-4,13],[2,21],[-2,L-9]);
     else bar(V[3],1.45,[-w+3,L-15],[0,L-13],[w-3,L-15])
   }
 });
 if(!plain){
   g.save();g.translate(kx,ky);g.rotate(Math.atan2(x-ax,ay-y)*.6);
   const P=h?(finalForm()?Y:M):level===2?D:M;
   poly([[-w,-4],[-3,-9],[w,-5],[w,3],[1,10],[-w,5]],P[1],ink,2.25);
   f(P[2],[-w+1,-4],[-2,-8],[w-1,-4],[1,5],[-w+2,0]);
   f(P[3],[-w+2,-4],[-2,-8],[w-2,-4],[0,-1]);
   bar(P[4],1.35,[-w+3,-4],[-3,-7],[4,-5]);g.restore()
 }
 boot(l,m);g.restore();tone=prev
}
const skin=[1,2,3,6,5,4,7]; const stride=n=>[.637,.621,.609,.587,.57,.555,.536][n]; const cadence=n=>[1.32,1.27,1.24,1.19,1.155,1.015,.963][n]; const mix=(a,b,v)=>a+(b-a)*v; const sat=x=>Math.max(0,Math.min(1,x)); function ease(t){t=sat(t);return t*t*(3-2*t)} let motion=null,hinge=null; function rig(index,dir,phase,amount,t){ const side=dir==='right'||dir==='left',mirror=dir==='left'||dir==='back'?-1:1; const heavy=index>=5,load=[0,.16,.28,.38,.53,.86,1][index]; const phaseAngle=phase*TAU,half=2*phaseAngle; const contact=Math.cos(half-.62),strideBeat=Math.sin(phaseAngle-.27); const settle=.36*Math.sin(2.85*t)*(1-amount); const sink=(1.54+contact*(3.33+load*.66)+.44*Math.sin(half*2-.65))*amount; const dy=sink*(side?1:.49)+settle; const dx=side?-.26*Math.sin(half)*amount:-mirror*strideBeat*(1.02+.35*load)*amount; const pitch=side?(.057-.022*load+Math.sin(half-.9)*.009)*amount: -mirror*Math.sin(phaseAngle+.48)*.0042*amount; const sway=mirror*Math.sin(phaseAngle-.7)*amount; const base=heavy?-83:level===1?-84:-87; const floor=heavy?4:level===6||level===5?8:8.4; const head=-pitch*.8+amount*(side?.011*Math.sin(half-1.36):.002*Math.cos(phaseAngle))+.0009*settle; return {phase,amount,dir,index,load,heavy,side,mirror,phaseAngle,half,sway,dy,dx,pitch,base,floor,head} } function travel(p,m){ const distance=stride(m.index)*bodyHeight,stance=.552+.022*m.load; p-=Math.floor(p); const heel=-.178+.044*m.load,toe=.433-.127*m.load; if(p<stance){ const pitch=heel*(1-ease(p/.095))+toe*ease((p-stance+.122)/.122); return {x:(stance*.5-p)*distance,y:0,pitch,grounded:true} } const q=(p-stance)/(1-stance); const lift=(18.5-3.9*m.load)*Math.sin(Math.PI*q)**1.38*(1+.38*Math.cos(Math.PI*q)); return {x:distance*(-stance*.5+ease(q)-q*(1-stance)),y:lift, pitch:mix(toe,heel,ease((q-.15)/.65))+.11*Math.sin(TAU*q),grounded:false} }
function getLeg(sign,m){ const {amount,side,mirror,index,heavy,load,dx,dy,floor,base}=m; const f=travel(m.phase+(sign*mirror>0?0:.5),m); const swing=f.x*amount,lift=f.y*amount*(side?1:.44); const depth=(m.dir==='back'?-1:1)*swing; const stanceWidth=heavy?15:level===1?15.6:8; const hipX=dx+(side?sign*(3.4-2.3*amount):sign*stanceWidth); const hipY=base+dy-1.6; const pitch=side?f.pitch*amount:0; const heel=level===5?-9:level===6?-10:-11; const pivot=pitch<0?heel:(heavy||level<4?19:20); const ankle=heavy?6:level===5?13:level===6?11:7; const footX=side?mix(sign*7,f.x,amount)+pivot*(1-Math.cos(pitch)): sign*((heavy||level===1?stanceWidth:13)+depth*.007); const contact=floor+(side?0:depth*.142); const footY=contact-lift-pivot*Math.sin(pitch); const ankleX=footX+ankle*Math.sin(pitch); const ankleY=footY-ankle*Math.cos(pitch); const x=ankleX-hipX,y=ankleY-hipY; const dist=Math.hypot(x,y); const length=(floor-base+1.6-ankle)*.5+(heavy?1.72:1.89)*amount; const z=length*length-dist*dist*.25; const bend=(z>=22?Math.sqrt(z):Math.sqrt(22)*Math.exp((z/22-1)/2))*amount; const kneeX=hipX+x*.50+(side?y*bend/dist:sign*(.17*lift-.018*depth)); const kneeY=hipY+y*.50-(side?x*bend/dist:.16*lift); return {sign,hipX,hipY,kneeX,kneeY,ankleX,ankleY,footX,footY,contact,lift,depth,pitch,roll:f.pitch*amount,pivot,grounded:f.grounded} } function linkFrame(x,y,X,Y,paint){ const length=Math.hypot(X-x,Y-y); g.save();g.translate(x,y);g.rotate(Math.atan2(y-Y,x-X)+Math.PI/2); paint(length);g.restore() } 
function swingArm(sign){ const m=motion; const a=m.phaseAngle-.17+(sign*m.mirror>0?0:Math.PI); const u=m.amount,curve=Math.cos(a); if(m.side){ const range=.333-.086*m.load; const upper=(.076+range*curve)*u-m.pitch; const fore=(-.134-.125*ease(.5-.5*Math.cos(a-.36)))*u; return {upper,fore,compression:1} } const toward=(m.dir==='back'?1:-1)*curve; return {upper:-sign*(.017+.018*toward)*u, fore:sign*(.047+.026*toward)*u, compression:1-(.071+.052*toward+.021*Math.cos(2*a-.42))*u} } function hangArm(sign,x,y){ const {upper,fore,compression}=swingArm(sign); g.rotate(upper);g.scale(1,compression); hinge={x,y,c:Math.cos(fore),s:Math.sin(fore),fore}; } function rotateBelowJoint(point){ const [x,y]=point,h=hinge; if(y<=h.y)return point; return [h.x+(x-h.x)*h.c-(y-h.y)*h.s, h.y+(x-h.x)*h.s+(y-h.y)*h.c] } function hangCuff(x,y){ if(!hinge){g.translate(x,y);return} g.translate(...rotateBelowJoint([x,y]));g.rotate(hinge.fore);hinge=null } function heavyArm(side,x,y){ const {upper,fore,compression}=swingArm(side); const pts=[[x,y]]; let angle=upper; for(let i=0;i<3;i++){ if(i===1)angle+=fore; if(i===2)angle-=fore*.36; const length=[36,36,19][i]*compression; x-=length*Math.sin(angle);y+=length*Math.cos(angle);pts.push([x,y]) } return pts } function accessory(x,y,far=false){ if(!motion)return [x,y]; const {phaseAngle:a,half,amount:u,side}=motion; const s=side?(far?1:-1):Math.sign(x); const lag=y>-120?1.1:.34; if(level===5&&side&&y>-120)x-=11*u; return [x+(side?1.52:.69)*Math.sin(a-lag)*u, y+(.98*Math.sin(half-lag)+.85*s*Math.cos(a-lag))*u]; } function startHead(){ if(!motion)return; g.save();g.translate(0,-184);g.rotate(motion.head);g.translate(0,184) } function endHead(){if(motion)g.restore()} function coatTail(m){ const flutter=(2.6*Math.sin(m.half-1.05)+1.8*Math.sin(m.phaseAngle-.7))*m.amount; const x=-20-12*m.amount+flutter; poly([[-16,-92],[3,-86],[x+12,-39],[x,-29]],shade,ink,1.8); line([[-13,-80],[x+5,-40]],lit,1.75) }

function monitors(view,face,layer){
 if(level<3)return;
 const p=view==='side',rear=layer==='rear',bundle=level===5;
 if(p===false&&layer==='front')return;
 const units=bundle?(p?(rear?[[-27,-233],[-27,-65]]:[[-10,-224],[-10,-62]]):[[-79,-230],[79,-230],[-84,-62],[84,-62]]):
                    p?[rear?[-27,-218]:[-12,-216]]:[[-62,-216],[62,-216]];
 const prev=tone;g.save();if(p&&rear)tone=.64;
 for(const [u,v] of units){
   const [x,y]=accessory(u,v,p&&rear),upper=y<-150;
   const path=bundle?(p?[[-17,upper?-138:-105],[rear?-34:-24,upper?-174:-87],[x,y]]:
        [[Math.sign(x)*18,upper?-138:-105],[x*.74,upper?-170:-94],[x,y]]):
        [[p?x*.22:x*.57,-173],[x*.86,-187],[x,y+15]];
   line(path,ink,12);line(path,M[2],7);
   bar(M[3],1.65,...path.map(([x,y])=>[x-1.6,y-1]));
   const [cx,cy]=path[1];
   ellipse(cx,cy,7,7,ink);ellipse(cx,cy,5,5,M[2]);ellipse(cx,cy,2.4,2.4,bundle?gold:M[4]);
   g.save();g.translate(x,y);
   if(bundle)g.scale(.84,.84);
   receiver(view,face);g.restore()
 }
 g.restore();tone=prev
}
function drawSprite(x,y,size,dir,step=0,blend=0,face='normal'){
 const p=dir==='left'||dir==='right',view=p?'side':dir,large=titan();
 g.save();g.translate(x,y);g.scale(size*(!motion&&dir==='left'?-1:1),size);g.lineCap='round';g.lineJoin='round';
 if(finalForm()&&annihilation&&annihilation.age>=.65&&annihilation.age<1.2){g.translate(0,8);g.scale(1,.92);g.rotate(.13)}
 if(!motion){
   const m=rig(skin.indexOf(level),dir,step/TAU,0,clock);
   ellipse(0,4,p?31:38,8,'#0d0b1490');
   paintLeg(getLeg(-1,m),m);paintLeg(getLeg(1,m),m)
 }
 function arm(s,far=false){
   if(large){
     titanArm(s,view,dir,laserPose,step+(p||s<0?0:Math.PI),far);
     if(p){
       g.save();g.translate(far?-9:0,-174);
       if(far)g.scale(-1,1);
       g.scale(.79,.92);g.translate(-55,170);titanShoulder(titanPalette(s,view,dir));g.restore()
     }
   }else{
     gauntlet(s,view,dir,far);shoulder(s,view,dir,far)
   }
 }
 if(view!=='back')monitors(view,face,'rear');
 arm(-1,p);if(!p)arm(1);
 if(large)titanBody(view,dir);else if(level===1)coat(view,motion?motion.sway*2.35:0);else chest(view,dir);
 if(p)arm(1);
 if(view==='back')monitors(view,face,'rear');
 if(view==='back'&&level===5){
   poly([[-19,-153],[19,-153],[23,-145],[23,-103],[17,-96],[-17,-96],[-23,-103],[-23,-145]],M[1],ink,2.3);
   shell(0,-150,0,-99,17,M);
   for(let i=0;i<4;i++)bar(ink,2.8,[-9,-137+i*5],[9,-137+i*5]);
   lens(0,-110,3.7)
 }
 poly([[-8,-188],[8,-188],[8,-179],[-8,-179]],M[1],ink,2);
 bar(M[3],1.9,[-6,-181],[5,-181]);
 startHead();g.save();g.translate(0,-bodyHeight*.766);crt(view,face);g.restore();
 if(large)titanTop(view,face);endHead();
 if(p)monitors(view,face,'front');
 g.restore()
}
let fieldColor;
function beamColor(r,g,b,a){return fieldColor==='white'?`rgba(230,249,255,${a})`:fieldColor==='gold'?`rgba(255,221,55,${a})`:blue()?`rgba(${Math.round(g*.75)},${Math.round(r*.62)},${r},${a})`:`rgba(${r},${g},${b},${a})`;}
function drawRadiation({x,y,a,range:r,spread:b,signal,color,pulse=false}){
 activeBlue=signal;fieldColor=color;
 const baseR=8;
 g.save();g.translate(x,y);g.rotate(a);
 g.beginPath();
 g.moveTo(0,0);
 for(let i=0;i<=48;i++){
   const angle=-b+2*b*i/48,dx=Math.cos(angle+a)*r,dy=Math.sin(angle+a)*r;
   const distance=pulse?r:r*Math.min(1,tennBarrierFraction(x,y,dx,dy));
   g.lineTo(Math.cos(angle)*distance,Math.sin(angle)*distance);
 }
 g.closePath();
 const base=g.createRadialGradient(0,0,baseR*.35,0,0,r);
 base.addColorStop(0,beamColor(255,78,90,.86));
 base.addColorStop(.16,beamColor(255,54,70,.68));
 base.addColorStop(.5,beamColor(236,24,45,.42));
 base.addColorStop(1,beamColor(146,5,28,pulse?0:.12));
 g.fillStyle=base;g.fill();g.clip();
 // Soft red rays, not a white boundary or separate cones.
 for(let i=0;i<11;i++){
   const angle=-b+(i+.5)*2*b/11+Math.sin(clock*4+i*1.7)*.012;
   const width=.018+.009*Math.sin(clock*5+i*2);
   const ray=g.createRadialGradient(0,0,0,0,0,r);
   ray.addColorStop(0,beamColor(255,62,75,.22));ray.addColorStop(.55,beamColor(255,36,55,.10));ray.addColorStop(1,beamColor(255,20,43,0));
   g.fillStyle=ray;g.beginPath();
   g.moveTo(Math.cos(angle-width)*baseR,Math.sin(angle-width)*baseR);
   g.arc(0,0,r,angle-width,angle+width);
   g.lineTo(Math.cos(angle+width)*baseR,Math.sin(angle+width)*baseR);
   g.arc(0,0,baseR,angle+width,angle-width,true);
   g.closePath();g.fill();
 }
 // Broad, feathered bands travel outwards inside the same field.
 for(let i=0;i<4;i++){
   const q=((clock*1.4+i/4)%1),d=baseR+q*(r-baseR),w=8+q*12;
   const band=g.createRadialGradient(0,0,Math.max(baseR,d-w),0,0,d+w);
   band.addColorStop(0,beamColor(255,38,57,0));band.addColorStop(.5,beamColor(255,48,66,.17*Math.sin(Math.PI*q)));band.addColorStop(1,beamColor(255,38,57,0));
   g.fillStyle=band;g.fillRect(-4,-r,r+8,r*2);
 }
 for(let i=0;i<32;i++){
   const phase=(clock*(.65+(i%5)*.11)+i*.61803398875)%1;
   const angle=Math.sin(i*12.9898)*b*.91;
   const d=baseR+phase*(r-baseR),alpha=.52*Math.sin(phase*Math.PI);
   const px=Math.cos(angle)*d,py=Math.sin(angle)*d;
   g.strokeStyle=beamColor(255,66,80,alpha);g.lineWidth=1+(i%3)*.45;g.lineCap='round';
   const trail=pulse?2+i%5:3+(i%4)*2+phase*6;
   g.beginPath();g.moveTo(px-Math.cos(angle)*trail,py-Math.sin(angle)*trail);g.lineTo(px,py);g.stroke();
 }
 g.restore();
 // Emitter glow so the front view starts cleaner under the screen.
 g.save();
 g.translate(x,y);
 g.rotate(a);
 g.scale(1,.65);
 const glow=g.createRadialGradient(0,0,0,0,0,14);
 glow.addColorStop(0,beamColor(255,92,103,.85));
 glow.addColorStop(.45,beamColor(255,45,63,.42));
 glow.addColorStop(1,beamColor(255,45,63,0));
 g.fillStyle=glow;g.fillRect(-14,-14,28,28);
 g.restore();
}


function draw(ctx,x,y,size,dir,lv,walk,moving,face,signal,pose=0,charge=0,slam=null){
  annihilation=slam;screenAttack=face==='attack';
  g=ctx;level=lv;clock=time;activeBlue=signal;laserPose=pose;coreCharge=charge;
if(slam){drawSprite(x,y,size,dir,walk,slam?0:Number(moving),face);return} const index=skin.indexOf(lv),phase=walk/TAU,scale=size,floor=y; const m=rig(index,dir,phase,Number(moving),time),profile=m.side; const lock=screenAttack||charge>0?1:ease(pose/.45); if(lock){ const bob=charge>0||profile?0:-(Math.sin(walk)**2)*Number(P?.moving??moving)*1.5; m.dy=mix(m.dy,bob,lock);m.dx*=1-lock;m.pitch*=1-lock;m.head*=1-lock; } tone=1;hinge=null;motion=m; g.save();g.translate(x,floor);g.scale(dir==='left'?-scale:scale,scale); g.lineCap='round';g.lineJoin='round'; const a=getLeg(-1,m),b=getLeg(1,m); const first=m.side||a.depth<b.depth; const wide=m.heavy?1.15:1; ellipse(0,m.floor+1,(profile?38:41)*wide,8.8,'#0909196e'); for(const l of [a,b]){ g.save();g.globalAlpha=1-.80*sat(l.lift/14); ellipse(l.footX,l.contact+1,profile?15:13,3.4,'#0708198e');g.restore() } paintLeg(first?a:b,m);paintLeg(first?b:a,m); g.translate(m.dx,m.dy+m.base);g.rotate(m.pitch);g.translate(0,-m.base); if(index===0&&profile)coatTail(m); drawSprite(0,0,1,dir,walk,0,face); g.restore();motion=null;hinge=null
}
function field(ctx,cone){g=ctx;clock=time;drawRadiation(cone)}
return {draw,field,desk,titanArmPoints,cadence:()=>TAU*cadence(tennFinal()?6:P?.ult?5:((state==="lobby"&&lvPreview)||tennLevel())-1)};
}
