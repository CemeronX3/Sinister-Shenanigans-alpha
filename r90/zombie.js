// R89 · Эйдалон-зомби. The broken left gauntlet serves as both launcher and claw.
// Contact, the targeting strip and the moving head of the harpoon share a single ray.
const zombie89=(()=>{
 const {PI,sin,cos,hypot,atan2,max,min,abs}=Math,TAU=PI*2;
 const K=.414,footY=24,RANGE=256,BASE=39,VEL=465,SWEEP=62,HALF=1.18;
 const sat=n=>min(1,max(0,n)),ease=n=>(n=sat(n),n*n*(3-2*n)),lerp=(a,b,t)=>a+(b-a)*t;
 const texture=['#76f5dc','#8291ff','#d7ff72'],id='eidalonZombie';
 function reach(e,ang,r=6){
   const x=e.x-e.facing89*11.8,y=e.y-27;
   // The launcher sits above the body. An obstacle between the two blocks the cast.
   if(!tennClearShot(e.x,e.y,x,y))return 0;
   for(const p of room.props)if(!p.dead&&shotDistance(e.x,e.y,x,y,p.x,p.y)<p.r)return 0;
   return tide88.corridor({x,y},cos(ang),sin(ang),RANGE,r)
 }
 function trace(e){
   const x=e.x-e.facing89*11.8,y=e.y-27,dx=cos(e.ang),dy=sin(e.ang);
   return {x,y,dx,dy,maxLen:min(e.limit89,reach(e,e.ang))}
 }
 function inside(e,a,r){
   const dist=hypot(P.x-e.x,P.y-e.y);
   if(dist>r+P.r||!tennClearShot(e.x,e.y,P.x,P.y))return false;
   if(dist<1e-4)return true;
   return ((P.x-e.x)*cos(a)+(P.y-e.y)*sin(a))/dist>=cos(HALF)
 }
 function stop(e,delay){
   e.atk=null;e.at=0;e.cd=delay;e.pull89=0;e.hit=false;e.head89=BASE
 }
 function walk(e,dt,sp,d,prey){
   const a=atan2(prey.y-e.y,prey.x-e.x);
   if(e.facing89==null||abs(e.x-prey.x)>12)e.facing89=cos(a)<0?1:-1;
   e.ang=a;e.cd-=dt;
   const x=e.x-e.facing89*11.8,y=e.y-27;
   const aim=atan2(prey.y-5-y,prey.x-x),len=hypot(prey.x-x,prey.y-5-y);
   const close=d<SWEEP+4;
   if(e.cd<=0&&(close||len<=RANGE-7)){
     if(close&&tennClearShot(e.x,e.y,prey.x,prey.y)){
       e.atk='rake';e.warn=.61
     }else if(!close&&reach(e,aim)>=len-3){
       e.atk='harpoon';e.ang=aim;e.warn=.92;e.limit89=min(len+39,RANGE);e.head89=BASE;
       e.pull89=0;e.fold89=0;sfx('beamWarn')
     }
     if(e.atk){e.hit=false;e.at=0;return}
   }
   // A long plant followed by a shuffling half-step. Track distance so that
   // a wall or an immobilisation can't keep the boots gliding in place.
   const stride=e.stride89??(e.seed*TAU);
   const oldX=e.x,oldY=e.y;
   if(d>e.r+P.r+9){
     let path=prey;
     if(typeof sanctuary!=='undefined'&&typeof sanctuary.skullMap==='function'){
       const map=sanctuary.skullMap(e.r);
       if(!sanctuary.skullLane(e,prey,map,e.r-.25)){
         e.replan89=(e.replan89||0)-dt;
         if(e.replan89<=0||!e.route89?.length){
           const nav=e.nav89??={side:e.seed<.5?-1:1};e.route89=sanctuary.planSkull(e,nav,map,nav,false,prey);e.replan89=.4
         }
         while(e.route89?.length&&hypot(e.route89[0].x-e.x,e.route89[0].y-e.y)<4)e.route89.shift();
         path=e.route89?.[0]||prey
       }else e.route89=null
     }
     const step=min(hypot(path.x-e.x,path.y-e.y),sp*(.9+.29*sin(stride-.27)+.13*cos(2*stride))*dt);
     const h=atan2(path.y-e.y,path.x-e.x);e.x+=cos(h)*step;e.y+=sin(h)*step;
     collideRocks(e)
   }
   const delta=hypot(e.x-oldX,e.y-oldY);
   e.stride89=(stride+delta*TAU/40)%TAU;
   e.limp89=lerp(e.limp89||0,delta>.001?1:0,min(1,dt*10))
 }
 function update(e,dt,sp,d,prey){
   if(!e.atk){walk(e,dt,sp,d,prey);collideRocks(e);return}
   e.limp89=max(0,(e.limp89||0)-dt*5);
   e.at+=dt;
   const t=e.at-e.warn;
   collideRocks(e);
   if(e.atk==='rake'){
     if(!e.hit&&t>=0){
       e.hit=true;
       const dx=cos(e.ang),dy=sin(e.ang);
       sfx('swing');burst(e.x+dx*43,e.y+dy*43,8,texture,108,2.8,.27);
       if(inside(e,e.ang,SWEEP))meleeHit(e,e.dmg*1.15)
     }
     if(t>=.51)stop(e,1.42);
     return
   }
   if(t<0)return;
   if(t<dt)sfx('arrow');
   const ray=trace(e);
   if(e.pull89){
     e.head89=max(BASE,e.head89-dt*570);e.pull89+=dt;
     if(e.head89<=BASE&&e.pull89>.14)e.fold89=(e.fold89||0)+dt;
     if(e.fold89>.32){stop(e,1.85);e.fold89=0}
     return
   }
   const from=e.head89,to=min(ray.maxLen,BASE+t*VEL);
   e.head89=to;
   // A single outward hit. Sample the actual shield arc at small intervals,
   // even on long frames, before testing the player behind it.
   const start=from===BASE?min(14,to):min(from,to);
   let impact=to>=ray.maxLen-.001;
   for(let u=start;u<=to+3;u+=3){
     const l=min(u,to),x=ray.x+ray.dx*l,y=ray.y+ray.dy*l;
     if(P.shield&&shieldBlocks(x,y,6)){
       P.shEn=max(0,P.shEn-9*(run?.mods?.guard?.5:1));sfx('block');
       if(P.shEn<=0)shieldBreak();impact=true;e.head89=l;break
     }
     if(hypot(x-P.x,y-(P.y-5))<P.r+6){
       e.hit=true;impact=true;e.head89=l;meleeHit(e,e.dmg);break
     }
     if(l>=to)break
   }
   if(impact){
     e.pull89=.001;e.fold89=0;
     burst(ray.x+ray.dx*e.head89,ray.y+ray.dy*e.head89,9,texture,134,3,.29)
   }
 }
 // Art is drawn in a 220-unit rig with independent hips, knees, elbows, neck,
 // cheek fin and iris. Only authored paths are cached (never animation poses).
 const ink='#060c20',navy='#13213a',pale='#e9fff7',ice='#80d9ff',blue='#3444ff',lime='#b9fa51';
 const paths=new Map();
 let g;
 function at(x,y,a=0,s=1,h=1){g.save();g.translate(x,y);if(a)g.rotate(a);if(s!==1||h!==1)g.scale(s,h)}
 function end(){g.restore()}
 function path(d,fill,edge=ink,w=3){
   let p=paths.get(d);
   if(!p){p=new Path2D(d);paths.set(d,p)}
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)}
 }
 function line(d,c,w=1.5){path(d,null,c,w)}
 function paint(d,c){path(d,c,null)}
 function ell(x,y,w,h,c,edge,sw=1.5){
   g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);
   if(c){g.fillStyle=c;g.fill()}
   if(edge){g.strokeStyle=edge;g.lineWidth=sw;g.stroke()}
 }
 function bar(x,y,u,v,c,w){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);
   g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 function grad(x,y,w,h,...colors){
   const l=g.createLinearGradient(x,y,x+w,y+h);
   colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c));return l
 }
 function halo(x,y,r,c){
   const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');
   ell(x,y,r,r,l)
 }
 function bolt(x,y,c){
   ell(x,y,2.3,2.3,ink);ell(x,y,1.28,1.28,c||'#899cb0');ell(x-.4,y-.4,.53,.53,pale)
 }
 function leg(s,q){
   const lead=s<0,phase=q.step+(lead?0:PI),lift=max(0,sin(phase))*q.walk;
   const stride=cos(phase)*q.walk;
   const bootX=s*13+stride*(lead?7:4)+q.brace*s*4;
   const bootY=89-(lead?10:3.6)*lift;
   const x=q.hx+s*9,y=q.hy+3;
   const kneeX=lerp(x,bootX,.54)-lift*(lead?8:5)-q.brace*4+(lead?-2:1);
   const kneeY=lerp(y,bootY,.52)-lift*3;
   const thigh=hypot(kneeX-x,kneeY-y);
   at(x,y,atan2(x-kneeX,kneeY-y),1,thigh/31);
   path('M-8 -1L6 -3 8 26 5 32 -7 32 -8 17Z',q.body);
   paint('M-6 4H5L4 29H-5Z','#0a1434');
   for(let j=0;j<5;j++){
     const xx=5+j*4.7;
     bar(-4.4,xx,4.1,xx+1.6,j===4?ice:q.stripe,2.4)
   }
   line('M-6 4V17M6 8V12','#798db3',1.2);
   end();
   const shin=hypot(bootX-kneeX,bootY-kneeY);
   at(kneeX,kneeY,atan2(kneeX-bootX,bootY-kneeY),1,shin/31);
   path('M-7 0H7L6 25 9 29 6 34H-8L-6 16Z',q.body);
   paint('M-5 2H3L-1 23 -4 26Z','#344264');
   line('M-5 4V20M4 14L3 19','#7489ae',1.3);
   path('M-8 22L6 21 7 28 -8 30Z','#111933',ink,1.7);
   line('M-5 25L2 24',q.stripe,1.8);end();
   at(kneeX,kneeY,s*.07);
   path('M-9 -5L8 -5 9 2 4 6 -7 5Z',q.band,ink,2.35);
   line('M-7 -3H6',ice,1.4);bolt(5*s,0);end();
   at(bootX,bootY,lead?lift*.19:-lift*.23,s,1);
   path('M-7 -4L6 -5 10 -1 18 2 19 8 16 11H-7Z',q.body);
   paint('M-6 4L6 3 10 0 17 3 17 6 -6 7Z','#1c2842');
   line('M6 -2L9 .5 16 3','#8298ae',1.6);
   line('M-5 7H17',ink,2.5);line('M9 7H15',q.stripe,1.65);
   end()
 }
 function pauldron(s,q){
   at(s*25,-57,s*(.13+.07*q.hang),s,1);
   if(s<0){
     // The harpoon-side shell has lost its tip. The lower bracket still moves with the joint.
     path('M-9 -4L4 -9 11 -7 8 -4 14 -3 10 1 16 5 5 4 -4 13 -9 9Z',q.body);
     paint('M-7 -3L4 -7 8 -7 5 -4 9 -3 -5 1Z','#617492');
     paint('M4 -7L2 -3 5 -1 1 6 10 3 8 0 12 -3 6 -4 9 -6Z','#0a1125');
     line('M-6 -3L4 -7 7 -6 4 -4 8 -2 5 0','#b6c8d3',1.45);
     path('M-6 2L1 0 5 4 0 7 -5 13Z','#141c38',ink,1.9);
     line('M8 1L12 3','#7282a4',1.25);
     bolt(-2,2);end();return
   }
   path('M-10 -4L5 -9 17 -6 24 0 17 1 19 6 6 4 -4 13 -9 9Z',q.body);
   paint('M-7 -3L6 -7 15 -5 18 -2 8 -3 -6 2Z','#4f6184');
   path('M-7 2L5 -1 12 1 7 6 1 7 -5 13Z','#141c38',ink,1.9);
   line('M-6 -3L5 -7 13 -5','#99bdd8',1.55);
   line('M8 -3L16 -1','#405cff',2);
   bolt(-2,2);end()
 }
 function cuirass(q){
   // Three layered shoulder plates surround the long, divided cobalt crest.
   path('M-18 -56L-8 -62H8L18 -57 21 -41 16 -19 16 13 11 18H-12L-16 12 -16 -12 -21 -44Z',q.body);
   for(const s of [-1,1]){
     at(0,0,0,s,1);
     paint('M1 -55L16 -51 17 -39 12 -14 4 -5Z','#253551');
     path('M8 -55L16 -59 25 -53 21 -43 15 -40 10 -47Z',q.body,ink,2.4);
     line('M13 -54L16 -56 21 -53','#7e8da8',1.7);
     for(let k=0;k<3;k++){at(0,k*6);line('M11 -14L15 -18',ink,3.1);line('M12 -13L14 -15','#7188a2',1);end()}
     paint('M13 -8L13 8 7 11 8 2Z','#0d1630');end()
   }
   path('M-17 -44L0 -55 17 -45 12 -13 0 8 -12 -14Z','#0a1232',ink,2.8);
   path('M-15 -44L0 -53 15 -44 11 -14 0 6 -11 -14Z',q.cobalt,ink,1.45);
   for(const s of [-1,1]){
     at(0,0,0,s,1);
     paint('M3 -45L10 -41 7 -16 3 -8Z','#11182c');
     paint('M4 -43L8 -40 5 -20Z','#2a3858');
     line('M2 -51L13 -44 11 -31',ice,1.35);
     line('M10 -14L5 -5','#687eff',1.7);end()
   }
   line('M0 -49V-12',q.hot>0.2?ice:'#536bfd',1.6);
   if(q.hot>0){g.save();g.globalAlpha*=q.hot;halo(0,-27,25,'#546cff92');end()}
   path('M-10 7H10L8 15 -8 15Z',navy,ink,2);
   line('M-6 11H6',q.stripe,3);
   path('M-17 15H17L18 24 11 27H-13L-18 24Z',q.band,ink,2.7);
   line('M-15 17H14',ice,1.3);
   path('M-5 15H5L6 22 0 26 -6 22Z','#0d1b39',ink,1.6);
   paint('M0 17L3 20 0 23 -3 20Z',ice);bolt(-13,21);bolt(13,21)
 }
 function crown(q){
   const {t,hot}=q,lit=hot>.65?'#d8ff7c':'#69e2ff';
   at(2,-66,.14+sin(t*1.9)*.035+.055*q.hang+.074*q.walk*sin(q.step-1.17)-.17*hot+q.snap*.13);
   // A cracked neck seal and two broken intake tubes.
   path('M-14 -13H13L12 6 -11 6Z',q.band,ink,2.7);
   line('M-11 -1L9 0M-10 3L4 4','#618af8',1.55);
   at(1,-19,0,1.075,1.055);
   for(let i=0;i<2;i++){
     at(-11-i*3,-11+i*6,i?-.82:-.39);
     path('M-3 3V-17L-1 -20 0 -17 3 -19V2Z',q.body,ink,2.45);
     line('M-1.4 -15V-6','#889bb4',1.35);line('M-2 -12H2',ink,1.7);end()
   }
   // Violet gill fan. The bone rays and membrane turn together.
   at(-14,2,-.13+.13*sin(t*3.4)+q.snap*.15,1+.05*sin(t*3.4),1);
   path('M-1 -9Q-7 -10 -16 -15L-14 -7 -18 -3 -15 2 -19 10 -10 9 -3 13 1 6Z',
      grad(0,-14,0,28,'#e29fff','#9852cd','#5737ae'),ink,2.6);
   paint('M-15 -12L-4 -5 -13 -6Z M-15 2L-3 3 -15 8Z','#e3adff');
   line('M0 -6L-15 -15M0 0L-17 -3M0 4L-18 10',ink,3.5);
   line('M-2 -7L-14 -14M-3 -1L-16 -4M-4 4L-17 9','#5353d1',1.55);end();
   path('M-11 -15L-9 -23H7L12 -17 10 -13Z','#15524b',ink,2.6);
   line('M-6 -21H5','#60b99a',1.6);
   for(let j=-1;j<2;j++)bar(j*4,-18,j*4+1,-16,ink,1.6);
   path('M13 -12L22 -10 23 4 19 11 13 10Z','#10554d',ink,2.7);
   line('M18 -8L20 -7 20 2','#3ba98c',1.7);
   for(let j=0;j<3;j++)bar(17,j*3,19,j*3-1,ink,1.8);
   path('M-19 -13L-14 -19 6 -19 9 -14 12 -17 18 -12 18 13 14 18 -14 18 -19 13 -19 6 -17 4 -19 1Z',
     q.flash?pale:grad(-14,-20,16,38,'#65ffb5','#1aca75','#069153','#0b6850'),ink,3.1);
   line('M-15 0V-11L-11 -15H4 M13 -14L15 -11','#9dffcb',1.65);
   // A narrow split from the missing corner to the dent in the grille.
   paint('M5 -19L9 -14 12 -17 11 -12 15 -10 11 -6 12 -10 7 -11Z',ink);
   line('M5 -17L7 -12 5 -10 M11 -11L14 -10 13 -8','#b4dcc7',1.15);
   line('M-11 14H11L15 10','#199875',1.7);
   line('M-17 3L-14 5 -15 9M12 13L10 10 14 6','#033735',1.7);
   at(0,0,0,.93,.91);
   path('M-12 -8L-6 -13 7 -13 13 -8 13 8 7 12 -7 12 -12 7Z','#0d393e',ink,2.4);
   paint('M-11 -7L-4 -11 6 -11 12 -7 12 5 4 10 -9 6Z','#08152d');
   paint('M-9 -7L-4 -10 6 -10 -8 1Z','#173f60');
   for(let i=-1;i<=1;i++){bar(i*6+2,-11,i*6-1,10,'#040a18',2.5);bar(i*6+1,-10,i*6-1.75,9,'#325561',.78)}
   for(let i=-1;i<=1;i++){bar(-11,i*5.55,12,i*5.55,'#040817',2.45);bar(-10,i*5.55-1,11,i*5.55-1,'#2b5161',.81)}
   paint('M3 -8L9 -8 12 -5 11 2 4 1Z','#060f25');
   line('M8 -10L8 -7 11 -4M6 4L6 0 4 -1','#3d636e',1.5);
   line('M10 -4L11 -4 M4 -1L5 -1','#d0f0ee',1.08);
   // Just one cobalt optic, mounted off centre, with broken bars around it.
   at(-4.8+.62*sin(t*1.41),1+.35*sin(t*2.17),.05);
   halo(0,0,12+hot*5,hot>.65?'#c6ff60d0':'#123bfff1');
   path('M-5 -3L-3 -6 3 -6 5 -4 5 4 3 6 -4 5Z',ink,ink,1.6);
   const blink=max(.15,1-max(0,cos(t*2.31+1.62)-.985)*58*(1-hot));
   at(0,0,0,1,blink);
   path('M-3.6 -3L-2 -4.2H3.4V3.9H-3.6Z',grad(0,-5,0,9,lit,hot>.65?'#76b937':'#1949ff','#1528b0'),null);
   line('M-2 1V-2H1',pale,1.55);end();end();
   end();bolt(-14,-13);bolt(13,13);end();end()
 }
 function upper(x,y,X,Y,q){
   at(x,y,atan2(x-X,Y-y),1,hypot(X-x,Y-y)/36);
   path('M-7 -2L-4 -6 5 -5 8 0 6 35 0 40 -7 36Z',q.body);
   paint('M-5 2H4L4 31 -4 33Z',ink);
   path('M-3 3H3V29L-2 32Z',q.cobalt,null);
   line('M-5 5V23','#6982a6',1.25);
   line('M0 7V19','#698dff',1.1);
   path('M-9 32L8 31 9 37 -7 40Z',q.band,ink,2.45);
   line('M-6 34L5 33',ice,1.45);
   end()
 }
 function hand(q){
   const reach=q.hot*.51;
   at(27,-56,-.19-.1*q.hang+.24*reach);
   upper(0,0,0,36,q);
   at(0,36,.16+q.hang*.16+sin(q.t*1.75)*.09-reach);
   // Missing outer forearm panel. A recessed piston and the two ends of the loom
   // remain attached to the forearm even when the arm swings across the chest.
   path('M-6 1L7 1 7 11 3 14 4 20 8 18 8 30 4 36 -6 34 -8 13Z',q.body,ink,2.6);
   paint('M-3 3H3L3 10 0 14 -3 11Z M-2 23L1 21 4 23V27L-2 30Z',q.cobalt);
   paint('M-6 14L-4 9 0 13 4 9 7 12 4 18 7 19 5 23 1 21 -3 24Z',ink);
   line('M-2.8 12L-3.5 21','#475d7d',2.2);
   line('M1 12Q-2 16 1 21','#6cbddc',1.35);
   line('M5 11Q10 10 10 15Q10 19 4 20',ink,3.8);
   line('M5 11Q10 10 10 15Q10 19 4 20','#d98a50',1.55);
   line('M-5 10L0 13 3 10 M0 22L5 20 7 21','#c3d6e5',1.22);
   line('M-1 5V9 M5 25V27','#8ba4db',1.35);
   path('M-7 29L6 28 8 35H-7Z','#192033',ink,2.35);bolt(3,32);
   at(0,34,.11+.14*sin(q.t*2.2-.7)+.12*q.snap);
   path('M-6 -1L6 -1 7 9 4 13 -6 12 -8 4Z','#151b2c',ink,2.25);
   path('M6 2L11 4 14 9 12 11 7 8Z','#c4d8d9',ink,2);
   for(let i=0;i<4;i++){
     const a=(1.6-i)*.068+.095*sin(q.t*3.6+.9*i)-q.hot*.15;
     at(i*3.9-5.8,10,a,1,[.8,1,1.12,.86][i]);
     path('M-1.8 0H1.8L2 7 1 10 -1 11 -2.1 6Z','#d2dfda',ink,1.5);
     line('M-1.3 5H1.2','#677998',1.15);end()
   }
   end();end();end()
 }
 function talons(q){
   // The three prongs close towards the central spear point as the cable pays out.
   for(let j=-1;j<=1;j++){
     at(j*7.5,2,j*(.09+.021*sin(q.t*3.8)+q.hot*.036),j===0?1.06:.92,j===0?1:.865);
     path('M-3 -3H3L3 20 2 35 0 46 -3 36 -4 7Z',q.cobalt,ink,2.2);
     paint('M0 0L2 3 1 31 0 40 -1 24Z','#14259c');
     line('M-1.5 1L-2 13 -1 33',ice,1.42);
     line('M-2 8L2 6 M-2 12L2 10','#0d2169',1.65);
     if(q.hot>.58)line('M-1 15V34',lime,1.4);
     end()
   }
   path('M-13 -4L-9 -7H9L13 -4V1L9 4H-10L-13 1Z',q.body,ink,2.6);
   path('M-12 -4L0 -5 12 -4 11 0 -11 0Z',lime,ink,1.2);
   line('M-8 -3H7',pale,1.1);
   path('M-4 -5L0 -9 4 -5 4 -1 0 3 -4 -1Z','#253881',ink,1.65);
   ell(0,-3,1.9,1.9,lime)
 }
 function gauntlet(q){
   const e=q.e,cast=e.atk==='harpoon',melee=e.atk==='rake',dt=e.at-e.warn;
   const pull=cast&&e.pull89>0;
   const draw=cast?ease(e.at/.68)*(1-ease((e.fold89||0)/.32)):0;
   const whip=melee?ease(e.at/.36)*(1-ease((dt-.21)/.30)):0;
   const aim=draw+whip;
   const X=lerp(-35+q.hang*4,-11.8/K,aim),Y=lerp(-21+1.45*q.hang,100-(27+footY)/K,aim);
   const dx=q.hx+sin(q.lean)*79-27*cos(q.lean),dy=q.hy-79*cos(q.lean)-27*sin(q.lean);
   // Outboard return spring and a chipped counterweight.
   bar(dx+1,dy+2,dx+4,dy-21,ink,5);
   bar(dx+1,dy+2,dx+4,dy-21,lime,2.25);
   at(dx+4,dy-21,.6);path('M-3 -3H3V3H-3Z','#2c42cb',ink,2.6);
   line('M-3 3V-3H3',lime,1.3);end();
   upper(dx,dy,X,Y,q);
   at(X,Y);
   let target=atan2(-cos(e.ang)*q.face,sin(e.ang)),len=69;
   if(cast){
     len=lerp(69,max(20,e.head89/K),draw);
   }
   if(melee){
     const a=e.ang+q.face*(1-2*ease((dt+.133)/.27))*1.12;
     const ux=q.face*58*cos(a)/K-X,uy=100+(58*sin(a)-footY)/K-Y;
     target=atan2(-ux,uy);len=lerp(69,hypot(ux,uy),whip)
   }
   const angle=lerp(.185+.116*q.hang+.034*sin(2*q.t),target,aim);
   const head=max(8,len-48);
   at(0,0,angle);
   if(head>22){
     bar(0,3,0,head,ink,6.1);bar(0,3,0,head,pull?'#599080':lime,2.65);
     for(let j=16;j<head-5;j+=17){
       bar(-1.65,j,1.65,j,navy,3);bar(-1.3,j,1.3,j,ice,1.4)
     }
   }else{bar(0,0,0,head,ink,6);bar(0,1,0,head,lime,2.8)}
   ell(0,1,7.3,7.3,q.band,ink,2.6);ell(0,1,4,4,ink);
   ell(0,1,2.3,2.3,lime);
   if(q.hot>.35)halo(0,0,16,'#a6ff5f70');
   at(0,head,0,1,min(1,max(.3,(len-head)/48)));talons(q);end();
   end();end()
 }
 function draw(context,e){
   g=context;g.save();
   try{
     g.translate(e.x,e.y+footY);
     g.lineJoin=g.lineCap='round';
     ell(0,0,19,5,'#02092099');
     const ally=e.goldAlly,face=ally?(cos(e.ang)>0?-1:1):(e.facing89??1);
     g.scale(face*K,K);g.translate(0,-100);
     const t=e.t,step=ally?t*7:(e.stride89||0),walk=ally?+!!e.moving:e.limp89||0;
     const pulse=e.atk?sat(e.at/e.warn):0;
     const recoil=e.atk?e.at-e.warn:-1;
     const snap=recoil>0?sin(PI*sat(recoil/.26)):0;
     const wind=e.atk?ease(pulse)*(1-ease(recoil/.27)):0;
     const brace=e.atk?ease(e.at/.42)*(1-ease((recoil-.17)/.34)):0;
     const hang=lerp(sin(2.2*t)*.55,sin(step-.5),walk);
     const q={e,t,step,walk,hang,snap,face,brace,hot:wind,flash:e.flash>0,
       body:e.flash>0?'#d6f5ff':grad(-10,-10,22,4,'#202941','#455374','#1b2337'),
       cobalt:e.flash>0?pale:grad(-8,-48,13,58,'#68baff','#344bff','#2636e7','#465dff'),
       band:e.flash>0?pale:'#3544ee',stripe:e.flash>0?pale:blue,
       hx:-1.4+1.7*walk*sin(step)-1.3*snap,hy:20+sin(t*2.34)*1.2+walk*(1+2.4*cos(step)-2.2*sin(step*2))+brace*3.3,
       lean:.028+sin(t*2.34)*.023+walk*.067*sin(step-.28)+.075*wind-.159*snap};
     leg(1,q);leg(-1,q);
     at(q.hx,q.hy,q.lean);g.translate(0,-20);
     hand(q);cuirass(q);
     crown(q);pauldron(1,q);end();
     gauntlet(q);
     at(q.hx,q.hy,q.lean);g.translate(0,-20);
     pauldron(-1,q);end()
   }finally{end()}
 }
 function signals(context,list){
   g=context;
   for(const e of list){
     if(e.type!==id||!e.alive||!e.atk||e.hidden||e.goldAlly)continue;
     g.save();g.lineJoin='round';g.lineCap='round';
     try{
       g.beginPath();g.rect(A.x,A.y,A.w,A.h);g.clip();
       const v=e.at-e.warn,u=sat(e.at/e.warn);
       if(e.atk==='harpoon'&&v<0){
         const r=trace(e),length=r.maxLen;
         g.translate(r.x,r.y);g.rotate(e.ang);g.globalAlpha*=.42+.58*u;
         bar(0,0,length,0,'#c053723f',13);
         g.setLineDash([6,5]);g.lineDashOffset=-u*24;
         bar(0,0,length,0,'#ff965e',2.3);g.setLineDash([]);
         bar(0,0,length*u,0,'#ffefaa',1.45);
         for(let i=35+u*28;i<length-8;i+=40){
           at(i,0);line('M-5 -4L0 0 -5 4','#ffd978',2);end()
         }
         at(length,0);ell(0,0,7,7,null,'#ff9e81',1.7);line('M0 -11V-4 M0 4V11','#ffeeb6',1.5);end()
       }else if(e.atk==='rake'&&v<.22){
         g.translate(e.x,e.y);g.rotate(e.ang);
         if(v<0){
           g.globalAlpha*=.52+u*.48;
           g.beginPath();g.moveTo(0,0);g.arc(0,0,SWEEP,-HALF,HALF);g.closePath();
           g.fillStyle='#fc6e5a38';g.fill();g.setLineDash([5,4]);g.strokeStyle='#ff815e';g.lineWidth=1.8;g.stroke();g.setLineDash([]);
           g.beginPath();g.arc(0,0,SWEEP*u,-HALF,HALF);g.strokeStyle='#ffda82';g.lineWidth=1.7;g.stroke()
         }else{
           g.globalAlpha*=1-v/.22;
           for(let i=0;i<3;i++){
             g.beginPath();g.arc(0,0,SWEEP-i*6,-HALF+.08*i,HALF-.11*i);
             g.strokeStyle=['#d6ff96','#79e7ff','#6f84ff'][i];g.lineWidth=2.7;g.stroke()
           }
         }
       }
     }finally{end()}
   }
 }
 return {update,draw,signals}
})();
