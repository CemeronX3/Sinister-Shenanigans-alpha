// R86 • Sea creatures, corrupted units and the foundry guard.
// All poses use the current simulation snapshot, including the attack's locked heading.
const depths86=(()=>{
  const paths=new Map(), ink='#080d20', pale='#e5fff7', mint='#68f9ea', acid='#d1ff66';
  const {sin,cos,atan2,PI,hypot,min,max}=Math, tau=PI*2, unit=x=>max(0,min(1,x));
  let g,e,t,flash,look;
  function at(x,y,rot=0,sx=1,sy=1){g.save();g.translate(x,y);if(rot)g.rotate(rot);if(sx!==1||sy!==1)g.scale(sx,sy)}
  function end(){g.restore()}
  function path(d,fill,s=ink,w=1.85){
    let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}
  }
  function paint(d,c){path(d,c,null)}
  function line(d,c,w=1.25){path(d,null,c,w)}
  function segment(x,y,x1,y1,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.stroke()}
  function dot(x,y,r,c,ry=r,s=null,w=1){
    g.beginPath();g.ellipse(x,y,r,ry,0,0,tau);if(c){g.fillStyle=c;g.fill()}
    if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}
  }
  function glow(x,y,r,c){
    const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');dot(x,y,r,f)
  }
  function ramp(y,h,a,b,c){
    const r=g.createLinearGradient(0,y,0,y+h);r.addColorStop(0,a);r.addColorStop(.51,b);r.addColorStop(1,c);return r
  }
  function shadow86(y,r){dot(0,y,r,'#06102182',r*.24)}
  function ring(r,c,w,dash,alpha){
    g.save();g.globalAlpha*=unit(alpha);if(dash)g.setLineDash([6,5]);
    dot(0,0,r,null,r,c,w);end()
  }
  function spark(x,y,k,c){
    at(x,y,0,k,k);glow(0,0,16,c+'aa');
    paint('M0 -11L2 -2 10 0 2 2 0 11 -2 2 -10 0 -2 -2Z',c);dot(0,0,2.3,'#fff');end()
  }
  function bubbles(x,y,n,span,speed){
    for(let i=0;i<n;i++){
      const u=(t*speed+i*.37)%1,r=1+(i%3)*.7,cx=x+sin(t*2+i*3.77)*span;
      g.save();g.globalAlpha*=(1-u)*.7;
      dot(cx,y-u*30,r,'#20d8ef30',r,'#79def4',.7);dot(cx-.5,y-u*30-.7,.6,pale);end()
    }
  }
  function serpent(){
    shadow86(11,20);
    if(e.hidden){
      const up=e.state==='emerge',k=up?unit(1-e.st/.65):0;
      dot(0,1,20,ink,7,'#53969c',1);
      for(let j=0;j<3;j++){
        const f=(t*1.9+j/3)%1;
        g.save();g.globalAlpha*=(1-f)*.87;dot(0,0,16+f*16,null,5+f*8,up?'#ffca7f':mint,1.5);end()
      }
      for(const s of [-1,1])dot(s*6,0,2+k*1.5,up?'#ff933f':mint,1.5+k);
      bubbles(0,-2,4,13,1);
      if(up){ring(e.r+20,'#ffcf74',2.1,true,.7+k*.3);ring(e.r+20-k*15,'#ffae69',1,false,.6)}
      return
    }
    const pieces=e.segs,armor=flash?pale:'#514380',spine=flash?pale:'#dc699a';
    for(let i=pieces.length-1;i>=0;i--){
      const p=pieces[i],q=i?pieces[i-1]:e,dx=q.x-p.x,dy=q.y-p.y;
      if(dx*dx+dy*dy<.2)continue;
      const s=1-i*.62/pieces.length;
      at(p.x-e.x,p.y-e.y,atan2(dy,dx),s,s);
      if(i===pieces.length-1){
        path('M6 -6L-29 -27 -19 -7 -42 0 -19 7 -29 27 6 6Z',spine,ink,3);
        paint('M-7 -4L-26 -3 -36 0 -26 3 -7 4Z',pale)
      }
      if(!(i%2)){
        path('M6 -4L-14 -20 -6 -18 9 -11 12 -3M6 4L-14 20 -6 18 9 11 12 3',spine);
        line('M-8 -16L3 -10 M-8 16L3 10','#ffccb7')
      }
      path('M-7 0L-10 -8 2 -12 10 -10 13 0 10 10 2 12 -10 8Z',armor);
      paint('M-9 -8L2 -11 8 -8 -2 -5 -6 -3Z','#a995e9');
      paint('M-5 3L2 6 8 6 2 10 -8 7Z','#2b2452');
      path('M-6 0L2 -5 7 0 2 5Z',sin(t*6+i*.58)>.36?pale:'#ffb06c',ink,1.5);end()
    }
    const a=pieces[0],dx=e.x-a.x,dy=e.y-a.y;
    g.rotate(hypot(dx,dy)>.25?atan2(dy,dx):look);
    const open=sin(t*6)*2+4;
    for(const d of [-1,1]){
      at(0,0,0,1,d);
      path('M6 9L-4 21 -21 32 -16 21 -29 23 -20 12 -26 10 -7 5Z',spine);
      paint('M-13 20L-17 27 -2 16 4 9 -19 14 -24 20Z','#ffb293');
      at(5,3,open*.043);
      path('M4 -4L22 0 17 10 -4 12 -9 6Z',armor);
      paint('M9 -3L10 -8 13 -3 16 -2 18 -6 19 -1 22 0',pale);end();end()
    }
    path('M-16 -10L-3 -16 12 -13 19 -7 16 0 19 7 12 13 -3 16 -16 10 -12 0Z',flash?pale:ramp(-16,31,'#9884c9','#4c3671','#201d44'));
    line('M-13 -9L-3 -14 9 -12 M-12 8L-5 11','#e5b7ef');
    for(const d of [-1,1]){
      at(0,0,0,1,d);
      path('M-7 10L-1 5 11 4 6 9 0 11Z','#ffa454',ink,1.5);
      dot(4,7,1.55,pale);end()
    }
    paint('M-15 0L-5 -4 9 0 -5 4Z','#b693d9');dot(-4,0,2,pale)
  }
  function shark(){
    shadow86(e.r+6,33);
    const a=e.atk&&e.cdx!=null?atan2(e.cdy,e.cdx):look,d=cos(a)<0?-1:1;
    if(e.atk==='warn'){
      const u=unit(e.at/e.warn);at(0,0,a);g.globalAlpha*=.52+.46*u;
      g.setLineDash([9,6]);segment(0,0,600,0,'#ff5749',3);
      g.setLineDash([]);for(let x=87;x<260;x+=55){
        at(x+u*19,0);line('M-7 -7L0 0 -7 7','#ffc095',1.8);end()
      }end()
    }
    at(0,sin(t*1.6)*2,d>0?a:a-PI,d,1);
    const attack=e.atk==='charge',speed=attack?unit((e.at-e.warn)/.12):0;
    if(attack){drawSharkWake(g,t,speed);g.rotate(sin(t*33)*.039*speed);g.scale(1+speed*.055,1-speed*.08)}
    const hide=flash?pale:ramp(-18,38,'#6496bd','#28385e','#131832'),edge=e.atk?'#ffe77e':acid;
    at(-34,0,sin(t*(attack?21:6))*.23);
    path('M8 -5L-32 -23 -44 -22 -33 -8 -22 0 -38 19 -28 19 9 7Z',hide,ink,2.4);
    paint('M-40 -20L-33 -19 -23 -9 -33 -13Z M-32 16L-25 9 -22 14Z',edge);
    line('M-29 -13L-11 -2 -3 -1 M-22 11L-12 5','#82c5e2',1.3);end();
    path('M-26 -9Q-30 -24 -45 -33L-21 -30Q-6 -27 1 -14 M-15 8L-20 20 -34 33 -21 31 8 14Z',hide);
    paint('M-38 -30L-20 -28 -10 -23 -25 -25Z M-28 30L-16 21 -17 27Z',edge);
    path('M-45 1Q-12 -27 32 -20L48 -29 54 -40 59 -38 64 -25 60 -17 44 -13 34 -3 40 4 59 9 66 5 63 14 43 14 27 18Q-13 24 -45 6Z',hide,ink,2.6);
    paint('M-40 1Q-9 -14 19 -13L33 -15 25 -6 2 1 -28 6Z','#132342');
    paint('M-37 6Q-7 17 26 8L35 0 41 6 55 10 45 12 28 16Q-6 21 -37 6Z','#b8d5db');
    line('M-38 -2Q-11 -21 30 -18 M37 -20L49 -27 55 -37','#caf5ff',1.5);
    paint('M52 -25L56 -36 62 -26Z M-36 1L-19 -5 -25 0Z',edge);
    for(let i=0;i<5;i++){
      at(i*6.4-16,-7-i*1.5);path('M-2 0L2 9 4 11 2 2Z',edge,ink,1.1);end()
    }
    path('M25 -14L42 -18 36 -10 28 -9Z',edge);dot(34,-13,1.5,ink,2.5);dot(35,-14,.85,pale);
    glow(33,-13,12,edge+'55');
    for(let i=0;i<7;i++){
      at(38+i*3.75,-6-i*1.42);
      path('M-1.8 0H2L0 5Z',i===6?edge:pale,ink,.75);end();
      at(39+i*3.67,3+i*.94);
      path('M-1.8 0H2L0 -5Z',i===6?edge:pale,ink,.75);end()
    }
    end()
  }
  function crystal(h,heat){
    at(0,0,0,1,h/38);
    path('M-5 4L-6 -26 0 -38 6 -30 5 3Z',flash?pale:heat?'#ffcf60':'#d9f56f',ink,2);
    paint('M-5 -26L-1 -30 0 1 -4 -4Z',heat?'#f6883c':'#84bd43');
    paint('M-1 -30L0 -35 5 -30 3 -21Z M0 -24L4 -19 3 -7Z','#fcffc8');
    paint('M-4 -5L4 -14 4 -4 1 3Z',heat?'#c24f2b':'#4e9561');end()
  }
  function crab(){
    shadow86(e.r+10,32);
    const p=e.atk==='pinch'?(e.at<e.warn?.81*e.at/e.warn:.81+.48*unit((e.at-e.warn)/.35)):0;
    const wind=p<.65?p/.65:unit(1-(p-.65)/.16),snap=p<.65?0:p<.81?(p-.65)/.16:unit(1-(p-.81)/.48);
    const shell=flash?pale:ramp(-11,32,'#667eb0','#314266','#17254b'),heat=e.cd2<.32||wind>.6;
    for(const s of [-1,1]){
      at(0,0,0,s,1);
      for(let i=0;i<3;i++){
        const step=sin(t*8+i*2+s)*2;
        at(14,4+i*5,-.38+i*.37+.02*step);
        path('M0 -3L28 -6 39 -3 50 8 48 13 34 5 25 4 0 5Z',shell);
        line('M6 -2L29 -4 37 -2 44 4','#96b2d5');dot(31,-1,3,ink);dot(31,-1,1.3,mint);end();
        at(5+i*7,-2,sin(i*2+t)*.02+.33+i*.34);crystal([47,35,31][i],heat);end()
      }
      at(15,14,snap*.59-wind*.53);
      path('M-4 6L-1 -6 24 -1 33 9 24 20 14 18Z',shell);
      line('M5 -3L20 0 26 6','#92b3d1');dot(21,8,6,ink);dot(21,8,3,acid);
      at(21,10,-.3-wind*.45+snap*.15);
      path('M-3 5L3 -8 16 -7 27 1 29 13 19 6 13 8 10 4Z',flash?pale:'#9ed859');
      paint('M4 -6L15 -5 23 0 15 -1 2 0Z','#fcffb5');end();
      at(21,10,wind*.47-snap*.26);
      path('M-9 2L2 -3 8 3 7 9 17 16 8 20 -6 13Z',flash?pale:'#75b34f');
      paint('M-6 2L1 -1 5 3 3 7 9 16 -2 11Z',acid);end();end();end()
    }
    at(0,-5);crystal(48,heat);end();
    if(heat)glow(0,-23,38,'#ffe8445c');
    path('M-31 8L-27 -4 -16 -11 -8 -7 0 -12 8 -7 16 -11 27 -4 31 8 22 22 -22 22Z',shell,ink,2.5);
    line('M-27 2L-17 -8 -7 -4 0 -9 7 -4 17 -8 27 2','#b7cdee',1.6);
    for(const s of [-1,1]){
      at(0,0,0,s,1);path('M6 10L23 2 21 13 11 15Z',heat?'#ffae59':acid);
      dot(15,10,1.7,pale);paint('M1 0L9 4 0 10Z','#748bad');
      path('M0 16L9 15 5 23Z','#f4ffba',ink,1.5);end()
    }
  }
  function tentacle(){
    const p=e.atk==='slam'?unit(e.at/e.warn):0,hit=p>=1;
    shadow86(e.r+10,25);
    if(p&&!hit){ring(60,'#ff694e',3,true,.42+p*.56);ring(60*p,'#ffad64',1.2,false,p*.8)}
    if(hit){ring(65,'#ffd582',3,false,1-(e.at-e.warn)*3)}
    const lean=hit?0:-18*p+sin(t*1.4)*6,top=hit?-70:-80+p*14;
    const skin=flash?pale:'#48396a';
    dot(0,10,24,'#0c182a',9,'#6699b9',1.2);
    for(let i=0;i<9;i++){
      const u=i/8,x=lean*u+sin(u*5+t*2)*sin(u*PI)*5,y=12+(top-12)*u,s=1.3-u*.62;
      at(x,y,lean/95+cos(u*5+t*2)*.13,s,s);
      path('M-13 7L-11 -6 -3 -12 10 -8 13 8 3 12Z',skin);
      paint('M-12 3L-10 -6 -3 -10 1 -8 -6 -4 -9 7Z','#9885bd');
      paint('M5 -7L9 -5 11 7 5 8Z','#211c45');
      dot(4,2,4,'#e88669',3,ink,1.3);dot(4,2,1.65,p>.3?'#fff993':'#f8be7b');
      if(!(i%2)){path('M-11 4L-20 -10 -8 -5Z','#bb6f9a',ink,1.4);dot(-5,-3,1.4,mint)}
      end()
    }
    at(lean,top,lean/95);path('M-10 5L-7 -10 5 -24 4 -11 11 4 1 11Z',skin);
    paint('M-7 0L-6 -8 2 -18 -1 -6Z','#da99c3');
    if(p>0)glow(0,0,23,'#ff904580');dot(2,1,3,'#ffdb71');end();bubbles(0,0,4,18,.74)
  }
  function brass(){
    const open=e.open||0,leap=e.state==='leap'?sin(unit(e.st/.36)*PI):0;
    shadow86(18,18);at(0,-4-9*leap,leap*.14*(e.face||1),e.face||1,1);
    const brass=flash?pale:ramp(-19,36,'#ffe8ab','#c78845','#6f4b39');
    for(const side of [-1,1]){
      at(0,0,0,side,1);
      for(let i=0;i<3;i++){
        const u=unit(open*2+.15),a=sin(t*9+side+i*1.9)*(e.state==='aim'?3:1.5);
        at(8,7+i*2,(i-1)*.45+.2*leap,u,u);
        const x=13+(i%2)*3;
        segment(0,0,x,-4+a,ink,6);segment(x,-4+a,x+5,8+a,ink,6);
        segment(1,-1,x,-4+a,mint,1.6);segment(x,-4+a,x+5,8+a,'#ad8265',2.8);
        dot(x,-4+a,2.6,brass,2.6,ink,1.1);end()
      }
      path('M11 -8H20V6H11Z',brass);line('M18 -4V2',ink);end()
    }
    path('M-17 9V-9L-9 -18H9L17 -9V9L12 14H-12Z',flash?pale:ramp(-16,32,'#59dfb4','#1a8779','#184c51'));
    path('M-19 10H19L22 16H-22Z M-6 -18V-22H6V-18Z',brass);
    dot(0,-2,14,brass,14,ink,1.4);dot(0,-2,11,ink);
    for(const s of [-1,1]){
      dot(s*10,-10,1,pale);dot(s*10,6,1,pale);
      dot(s*4,-5,1.85,acid,e.state==='aim'?1:2.5);
      at(0,-2,0,1,s);
      for(let i=-2;i<=2;i++){
        at(i*3.6,6+open*2-Math.abs(i),i*.23);
        path('M-1.7 1L-.8 -4 1.7 1Z','#fff8bd',ink,.6);end()
      }end()
    }
    if(e.state==='aim')glow(1,-6,16,'#fafd625e');
    end()
  }
  const violet='#b895ff',pink='#ff5aae',blue='#55bdfd',red='#ff485d';
  function noise(bars,rotation=0,scale=1){
    if(!bars)return;
    const c=cos(rotation),s=sin(rotation);
    for(const b of bars){
      if(!b.on)continue;
      const x=b.x*c-b.y*s,y=b.x*s+b.y*c;
      g.fillStyle=b.col;g.fillRect(x-b.len*.48,y,b.len*scale,1.75);
      g.fillStyle='#f3fbff8e';g.fillRect(x-b.len*.48,y,1.5,1.2)
    }
  }
  function lens(a,bright,c){
    path('M-13 0L-6 -8 6 -8 13 0 6 8 -6 8Z',ink,bright?c:pale,1.6);
    at(cos(a)*3.5,sin(a)*2.4);
    dot(0,0,bright?5.5:4.5,c);
    dot(0,0,2,ink,3.2);dot(-1,-1,1.2,pale);
    if(bright)glow(0,0,17,c+'83');
    end()
  }
  function glitchEye(){
    const raised=e.atk==='burst',pulse=raised?3+sin(t*19)*1.5:0;
    shadow86(27,20);at(0,sin(t*3)*3);
    path('M-19 -15L-13 -22H14L19 -16V14L12 21H-14L-19 15Z',flash?pale:ramp(-22,44,'#9098da','#453980','#1b1845'),ink,2.5);
    path('M-14 -12L-10 -16H11L15 -12V11L10 16H-11L-14 13Z','#15122d',ink);
    line('M-17 -12V-15L-12 -20H9 M15 15L11 19H3',pale,1.5);
    for(const s of [-1,1]){
      at(0,-pulse*s,0,s,s);
      path('M-20 -4L-21 -18 -14 -24H-4V-19H-12L-16 -15V-6Z',s===1?mint:pink,ink,1.5);
      line('M-8 -12H6',s===1?blue:violet);end()
    }
    lens(look,raised,raised?red:pink);noise(e.gbars);end()
  }
  function receiver(){
    shadow86(e.r+2,16);
    const swing=e.atk==='reach',u=swing?unit(e.at/e.warn):0;
    if(swing){
      const a=e.swingAng||0,alpha=e.hit?unit(1-(e.at-e.warn)/.3)*.75:u*.35;
      g.save();g.globalAlpha*=alpha;g.fillStyle='#ff2a22';g.beginPath();g.moveTo(0,0);g.arc(0,0,118,a-.55,a+.55);g.closePath();g.fill();
      g.strokeStyle='#ffd5cf';g.lineWidth=2;g.stroke();end()
    }
    const shell=flash?pale:ramp(-34,32,'#62629b','#363762','#191739');
    const step=swing?0:sin(t*8),d=e.face||1;
    at(0,0,0,d,1);
    for(const s of [-1,1]){
      at(s*5,max(0,step*s)*-4,s*step*.13);
      path('M-4 -12H4L3 10 6 15 5 17H-4L-5 14Z','#20213e');
      line('M-2 0V10 M-2 14H4',s===1?blue:violet);end()
    }
    at(0,-Math.abs(step)*2,-u*.09);
    path('M-13 -29L-7 -35 7 -35 13 -29 10 -14 12 -5 -11 -5 -10 -14Z',shell);
    paint('M-6 -33H7L0 -8Z',pale);
    line('M-9 -32L-6 -25 -9 -23 -4 -13 M9 -32L6 -25 9 -23 4 -13','#868cd4',1.12);
    line('M-7 -8H-3 M4 -9H8',blue,1.1);
    path('M-2 -29H2L3 -15 0 -11 -3 -15Z','#536fff',ink,.9);
    for(const s of [-1,1]){
      at(11*s,-29,s*step*.19-(s===1?u*1.14:-.26*u),s,1);
      path('M-3 0L2 -2 6 1 7 13 5 23 0 24 -2 16Z',shell);
      path('M0 21H7V28L4 30 -1 28Z','#5b5990');line('M1 22H6',s===1?pink:blue,2);
      if(swing&&s===1)spark(4,28,.93,red);end()
    }
    at(0,-44,-step*.07);
    path('M-15 -8L-12 -12H10L15 -7V7L10 12H-11L-15 8Z',flash?pale:'#52578c');
    path('M-12 -7H11V7H-12Z','#100e26',ink,1.4);
    line('M-12 -8L-10 -10H6 M-11 9H-3','#c4cdff');
    line('M-8 -12L-15 -18 M6 -12L12 -21',ink,3.2);line('M-8 -12L-15 -18 M6 -12L12 -21',violet);
    line('M0 -8L-3 -3 1 -1 -4 7','#756789',.85);
    g.scale(d,1);g.textAlign='center';g.font='900 7px monospace';g.fillStyle='#ffdb4a';g.fillText('ERR',-1,2);g.fillStyle=pink;g.fillRect(-7,3,9,1);g.fillRect(7,-3,2,5);end();
    at(0,-20);noise(e.gbars);if(e.stunT>0)ring(30,'#ffdb4a',2.4,false,.5+sin(t*14)*.25);end();end();end()
  }
  function dart(){
    const aim=e.atk==='aim',dash=e.atk==='dash';
    const rot=aim?(e.ang??look):dash?atan2(e.tdy,e.tdx):-PI/2;
    shadow86(e.r,14);at(0,sin(t*5)*2);
    at(0,0,rot);
    if(dash){
      const x=-47-sin(t*52)*6;
      segment(x,0,-16,0,pink,4);segment(x+9,0,-16,0,pale,1.5)
    }
    path('M-27 -4H-5V4H-27L-30 0Z','#66689a');
    path('M-20 -15L21 0 -20 15 -12 0Z',flash?pale:ramp(-14,29,'#bac1fa','#635da9','#3a306c'),ink,2.3);
    path('M-15 -10L15 0 -15 10 -9 0Z','#191537',ink,1.3);
    line('M-15 -12L12 -2 M-26 -2H-17',pale);
    line('M-13 12L13 2 M-26 2H-17',aim||dash?red:blue,2);
    at(-3,0,0,.59,.59);lens(look-rot,!!e.atk,aim||dash?red:pink);end();
    if(aim)spark(18,0,unit(e.at/.42)*.75,red);
    end();noise(e.gbars,rot);end()
  }
  function fused(){
    const shell=flash?pale:ramp(-62,80,'#645db0','#2a2a59','#111735');
    shadow86(33,27);g.scale(-e.face||1,1);
    path('M-13 -66H13L16 -24 22 19 6 10 0 18 -9 9 -20 19 -15 -30Z',shell);
    paint('M-6 -66H6L1 3 -1 3Z',pale);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      path('M8 -66L18 -59 10 -55 14 -49 1 -27Z','#454575',ink,1.4);
      line('M3 -31L11 -49 7 -55 M11 -23L15 7',d===1?violet:blue);end()
    }
    const swing=e.state==='wind'?unit(1-e.st/.4):e.state==='rec'?unit(e.st/.55):0;
    at(-13,-60,swing*.43);
    path('M-4 -5L6 1 -7 37 -16 33Z',shell);
    line('M-6 2L-13 29',blue);
    at(-11,33,ARCH_FOREANG-.18*swing);
    path('M-4 -6L22 -6 27 -9H36V9H27L22 6 -4 6Z',shell);
    line('M10 3H20L25 6H32',violet);
    for(let i=0;i<4;i++){
      const y=i*4-6;segment(35,y,44-i%2*3,y,ink,4.8);segment(35,y,44-i%2*3,y,red,2.4)
    }
    dot(0,0,7,'#696ca4',7,ink,2);dot(0,0,3,pink);end();end();
    path('M-11 -92L-22 -99 -30 -116 -22 -112 -16 -104 -6 -98H7L19 -106 23 -103 19 -100 24 -98 12 -90 11 -67 1 -62 -11 -66Z',flash?pale:'#525887');
    line('M-27 -112L-19 -101 -10 -96 M12 -95L17 -98','#a4b6ec',1.8);
    line('M20 -105L23 -103 19 -100 24 -98',red,2);
    path('M-12 -88L-6 -91 9 -88 9 -75 0 -71 -12 -75Z','#120f28');
    line('M-6 -68V-73 M-1 -67V-72 M4 -68V-73',ink,2);
    spark(cos(ARCH_FOREANG)*6.5,-80+sin(ARCH_FOREANG)*3.5,1.2+.23*sin(t*4),red);
    noise(e.bodyBars);
    const sx=1+sin(t*2.1)*.055;at(0,11,cos(t*3.5)*.042,sx,2-sx);
    path('M-30 4Q-39 -10 -18 -14L-1 -10Q24 -22 30 -5L26 10Q17 17 -7 14L-23 19Z',flash?pale:ramp(-16,32,'#645cfc','#272985','#181446'));
    line('M-29 -3L-25 -8 -15 -10 -5 -7 M8 -10L17 -11 23 -7',blue,1.7);
    for(let i=0;i<4;i++){
      const phase=t*2+i*1.571;
      dot(sin(phase)*24,cos(phase)*9,2.6,'#352b91',2.1,'#7982ee',.9)
    }
    for(const b of e.clotBars||[])if(b.on){
      const a=b.idx/48*tau;g.fillStyle=b.col;g.fillRect(cos(a)*29*b.inset-b.len*.5,sin(a)*14*b.inset,b.len,2.5)
    }
    end()
  }
  function bug(){
    const m=e.morph||0,atk=e.atk;
    shadow86(e.r+10,14+m*16);
    if(atk==='melee'||atk==='wave'){
      const wave=atk==='wave',warn=wave?.65:.5,k=unit(e.at/warn),fade=unit((e.at-warn)/.4),r=wave?190:84;
      ring(r,wave?acid:'#ff4f50',2,true,.18+k*.45-fade*.7);
      ring(e.hit?25+fade*(r-25):12+20*k,e.hit?pale:wave?acid:red,2,false,k*(1-fade)*.9)
    }
    at(0,sin(t*3)*m*2,0,.7+.3*m,.7+.3*m);
    for(const s of [-1,1]){
      at(0,9,0,s*m,m);
      for(let i=0;i<2;i++){
        const sx=i*16+10,y=34+sin(t*6+s+i*3)*2.5;
        path(i?'M9 -9L24 -6 31 16 28 23 20 19Z':'M0 -2L12 -5 15 14 6 19Z','#4a4b8f');
        segment(sx,14,sx+2,y,ink,11);segment(sx,14,sx+2,y,'#56578d',7);
        dot(sx,15,6,ink);dot(sx,15,3,blue);segment(sx+2,y,sx+6,y-1,pink,2)
      }end();
      at(0,-9-m*20,0,s,1);
      path('M5 -4L31 -24 20 7 9 3Z','#676bb1');paint('M12 -4L26 -18 19 -4Z',pink);end()
    }
    at(0,-13*m,0,1,.63+.37*m);
    path('M-19 -16L-12 -23 15 -23 20 -15 19 20 10 27 -13 27 -20 19Z',flash?pale:ramp(-23,50,'#8e84e1','#473686','#1f2044'));
    path('M-16 -15L-10 -19H11L16 -13V10H-16Z',ink);
    line('M-17 -15L-12 -20H2 M17 1V12',violet,2);
    if(m<1){dot(cos(look)*5,-4+sin(look)*3,5,pale)}
    if(m>.02){spark(0,-5,m*1.65,atk==='wave'?acid:pale);dbmTickCollar(g,0,4,15,8)}
    end();
    if(e.gbars){at(0,0,0,.55,.55);noise(e.gbars);end()}
    end()
  }
  function imageOrb(){
    shadow86(e.r,18);at(0,-8+sin(t*3)*2,t*.48);
    for(let i=0;i<4;i++){
      at(0,0,PI*.5*i);
      path('M2 -14L19 -31 27 -31 30 -23 14 -3Z','#5253a3');
      line('M11 -15L22 -26',i%2?pink:mint,3);end()
    }
    dot(0,0,20,flash?pale:'#211c56',20,ink,2);dot(0,0,16,ink,16,violet,1.5);lens(look-t*.48,true,mint);end()
  }
  function dream(){
    shadow86(e.r,13);
    if(e.atk==='reach'&&!e.hit)ring(86,pink,1.5,true,unit(e.at/.5));
    at(0,sin(t*3.4)*3-6);
    glow(0,0,28,'#e489ff80');path('M-17 3Q-20 -15 -3 -18Q17 -20 17 -2L16 16 7 10 1 19 -6 12 -14 17Z',flash?pale:'#3c2960',violet,1.5);
    dot(0,-3,13,'#160f2f',10);
    for(const s of [-1,1])dot(s*5,-3,2.8,pink,4.8);
    if(e.borrow==='dash'){g.rotate(look);paint('M20 -6L28 0 20 6Z',mint)}
    end()
  }

  // The lava actors are articulated. Paint each piece in its own joint frame,
  // so arrows, sword strokes, twisting manes and rising jaws keep their timing.
  const steel='#564655',rim='#c99188',fire='#ff762d',hot='#ffe19b',slag='#1f1526';
  function visor(role){
    const wing=role==='archer',heavy=role==='goliath';
    at(1,heavy?-104:wing?-102:-100);
    if(heavy){
      for(const s of [-1,1]){
        at(0,0,0,s,1);
        path('M9 -6L18 -10 26 -27 27 -9 20 2 11 6Z',steel,slag,2.8);
        paint('M15 -6L20 -7 25 -20 24 -9 19 -2Z',fire);
        end()
      }
    }else if(wing){
      path('M-6 -8L-28 -13 -35 -25 -19 -20 -28 -32 -9 -25 3 -12Z','#8f3c38',slag,2.5);
      line('M-29 -21L-14 -15 M-21 -27L-11 -22',hot,2.2)
    }else{
      path('M4 -11Q-8 -36 -24 -26L-37 -14 -24 -18 -34 -3 -18 -9 -9 -19Z','#b93d33',slag,2.7);
      paint('M-30 -18L-22 -25 -15 -24 -19 -22Z M-27 -10L-18 -18 -21 -11Z',fire)
    }
    path('M-17 -9L-9 -16H10L17 -9V8L8 16H-10L-18 5Z',ramp(-16,32,'#97808a','#43364e','#241d30'),slag,2.7);
    paint('M-16 -8L-9 -14H-6L-11 -8 -9 8 -14 5Z','#b88984');
    line('M-12 -10L-8 -14H9L13 -10','#ffc499',1.9);
    path('M-9 -8H16V2L6 8 -9 3Z',slag,ink,1.6);
    const cut=wing?'M-5 -5H13 M-5 0H13':heavy?'M-6 -5H14 M4 -4V5':'M-6 -5L4 2 13 -5';
    line(cut,'#c54231',6);line(cut,'#fff3af',2.7);
    line('M-4 9V12 M1 9V13 M6 9V12',ink,2);
    dot(-13,0,2,hot);
    glow(5,-2,20,'#ff773f56');end();
    path('M-14 -80L3 -87 15 -83 14 -64 2 -57 -13 -64Z',ramp(-85,28,'#85606c',steel,'#362438'),slag,2.4);
    line('M-11 -78L1 -83 11 -81 M-10 -70L1 -63 10 -69',rim,2.5);
    path('M2 -84L12 -74 2 -62 -9 -74Z',slag,fire,2.4);
    paint('M2 -81L8 -74 2 -68 -4 -74Z',hot);
    line('M-11 -57L-8 -51 M9 -57L6 -51',fire,2)
  }
  const additions={
    limb(w,len){
      if(w<7)return;
      segment(1,1-w*.5,len-1,1-w*.5,'#ae7878',1.9);
      segment(1,w*.5-1,len-1,w*.5-1,'#281927',2);
      dot(0,0,w*.56,steel,w*.56,slag,1.9);dot(0,0,w*.23,fire)
    },
    blade(){
      path('M-9 -25L-10 -59 0 -83 10 -59 9 -25Z',ramp(-82,57,hot,'#ff8931','#ac2d2b'),slag,2);
      paint('M0 -80L7 -58 3 -29 0 -25Z','#ffdf77');
      line('M-6 -59L0 -74 0 -34','#fff7c8',2.4);
      path('M-22 -32L-11 -25 0 -31 11 -25 22 -31 15 -17 -16 -17Z',steel,slag,2.7);
      path('M0 -29L6 -23 0 -17 -6 -23Z',hot,fire,1.7)
    },
    shin(){
      path('M-8 20H8L6 38 0 41 -6 38Z',steel,slag,2);
      line('M-6 24L0 27 6 24',fire,2.4);
      line('M-5 29V36',rim,1.9)
    },
    helm:visor,
    plate(s){
      at(0,0,0,s,1);
      path('M15 -87L31 -96 40 -93 42 -82 35 -75 19 -78Z',ramp(-94,17,rim,steel,'#412731'),slag,2.7);
      line('M19 -86L31 -91H37',hot,2.6);dot(31,-82,2.8,fire,2.8,ink,1.3);end()
    },
    shield(){
      path('M-10 -12L0 -16 10 -12 9 2 0 15 -9 2Z',steel,slag,2.4);
      line('M-8 -9L0 -12 8 -9 7 1 0 11 -7 1Z',fire,2);
      paint('M0 -8L4 -2 0 7 -4 -2Z',hot)
    },
    wing(){
      for(let i=0;i<5;i++){
        const y=-56+i*15,x=37-i*5,s=1-i*.086;
        at(x,y,-.24,s,s);
        path('M0 5L24 -6 64 0 45 7 13 9Z',ramp(-6,13,'#d94c31','#94323a','#381c32'),slag,2.8);
        paint('M6 5L24 -4 57 0 31 1Z',fire);line('M15 2L25 -2 42 0',hot,1.7);end()
      }
    },
    bow(value){
      path('M31 -100L28 -111 47 -98 48 -84 41 -86Z M31 -31L28 -19 47 -32 48 -46 41 -44Z',steel,slag,2.6);
      line('M33 -104L44 -96 M33 -26L44 -34',hot,2);
      if(value>.05){paint('M52 -70L66 -66 52 -62Z',hot);glow(57,-66,18,'#ffb44099')}
    },
    vent(u){
      path('M-49 -16L-30 -24 -18 -16 -3 -21 17 -15 38 -26 54 -6 38 6 -24 8 -49 0Z',ramp(-23,31,'#855054','#523349','#321f31'),slag,3);
      line('M-44 -14L-33 -18 -17 -12 M7 -13L20 -9 34 -18 45 -12',rim,2.6);
      line('M-32 -17L-24 -7 -29 2 M-9 -16L-2 -8 -6 0 M34 -17L30 -6 37 0',slag,4);
      path('M-35 -36L-19 -52 18 -56 39 -37 22 -22 -16 -23Z','#ab5b50',slag,3.3);
      path('M-27 -36L-15 -46 15 -49 31 -36 18 -28 -14 -28Z','#241328',slag,2.3);
      line('M-25 -39L-16 -45 13 -47 M-14 -25L19 -24','#ffbc75',2.5);
      if(u>0){
        g.save();g.globalAlpha*=unit(u);
        paint('M-24 -35L-14 -42 13 -44 27 -36 16 -29 -14 -29Z',fire);
        line('M-10 -38L5 -40 15 -37 M5 -22L-1 -10 10 1 M29 -28L23 -20 28 -13',hot,3);
        glow(0,-34,51,'#ff7a2dc6');end()
      }
    },
    maw(){
      path('M-25 -31L-40 -54 -15 -42 -9 -60 1 -39 20 -37 31 -28 11 -24 3 -28 -11 -18Z',ramp(-56,32,'#fd9d5b','#a2544e','#51333d'),slag,2.7);
      line('M-33 -47L-11 -34 -8 -48 M4 -32L19 -33 26 -28',hot,2.5);
      path('M8 -20L31 -25 21 -13 11 -14Z',fire,slag,3);dot(18,-19,2.9,hot);
      line('M34 -16L56 -15 M1 7L6 11 M14 7L19 6 M39 5L44 6',hot,2.2);
      glow(18,-19,19,'#ff762d80')
    },
    steed(){
      path('M56 -93L52 -114 43 -137 60 -125 61 -141 71 -129 85 -125 100 -116 91 -114 75 -116 66 -105Z',ramp(-138,40,'#ffc361','#ff7138','#ac372d'),slag,2.4);
      line('M62 -104L53 -126 65 -119 64 -132 70 -126 M73 -122L82 -120',hot,2.3);
      path('M84 -122L97 -144 95 -118Z',steel,slag,2.1);
      line('M80 -113L89 -116 M72 -103L81 -98 95 -98',hot,2.8);
      glow(84,-114,14,'#ff883276')
    },
    reins(){
      path('M-56 -68L-75 -76 -86 -64 -105 -57 -83 -81 -92 -94 -75 -90 -57 -91 -38 -75Z',fire,slag,3);
      line('M-48 -78L-72 -85 -82 -77 -76 -77 -88 -67',hot,3);
      for(const x of [-39,-18,4,24]){
        at(x,-61);path('M-9 -10L8 -7 9 7 1 15 -9 9Z',steel,slag,2.3);
        line('M-6 -5L5 -3 M-5 3L0 8 5 4',fire,2);end()
      }
    },
    rider(){
      at(-1,25,0,.9,.9);visor('rider');end();
      line('M-17 -41L-30 -15 -27 -10 M-22 -14L-30 -2 -15 -6',fire,2)
    },
    healer(time){
      path('M-15 -79L-23 -90 -19 -69 -12 -64 M13 -78L22 -90 19 -70 12 -64',steel,slag,2);
      line('M-11 -82L-8 -84H7L10 -81 M-11 -78V-68 M10 -79V-71',hot,1.4);
      path('M-7 -50L0 -54 7 -50 0 -42Z',slag,'#9ce868',1.3);
      dot(0,-49,2,pale);glow(0,-76,16,'#b9fb5361');
      spark(26,-59,.65+.14*sin(time*7),acid)
    }
  };
  const sea={eidalon:serpent,shark,tentacle,crystalcrab:crab,scallop:brass};
  const debug={eyeglitch:glitchEye,c1a8:receiver,credmini:dart,archFused:fused,dbgmimic:bug,imgenemy:imageOrb,dreamer:dream};
  function draw(context,actor,zone){
    // Zone 5 uses the equipment callbacks inside the original animated rig.
    const render=zone===3?sea[actor.type]:zone===4?debug[actor.type]:null;
    if(!render)return false;
    e=actor;g=context;t=e.t||0;flash=e.flash>0;
    look=atan2(P.y-e.y,P.x-e.x);
    const disguise=e.type==='scallop'?'scallop':e.type==='dbgmimic'?'crtbug':e.type==='imgenemy'?'tv':null;
    // The same prop survives into the first frames of the wake animation.
    // Reveal the creature gradually while the shell is breaking open.
    let reveal=1;
    if(disguise&&(e.state==='dormant'||e.state==='wake')){
      reveal=e.state==='dormant'?0:unit((e.morph||e.open||e.grow||0)*2.7);
      if(reveal<1){
        g.save();g.globalAlpha*=1-reveal;
        props86.prop(g,{...e,k:disguise});end();
        if(!reveal)return true
      }
    }
    g.save();g.translate(e.x,e.y);g.lineJoin='round';g.lineCap='round';
    try{
      g.globalAlpha*=reveal;
      if(e.state==='wake'){
        const size=e.type==='imgenemy'?.45+.55*unit(e.grow):.84+.16*reveal;
        g.translate(0,-7*(1-reveal));g.scale(size,size)
      }
      render()
    }finally{g.restore()}
    return true
  }
  draw.forge=(context,key,a,b)=>{
    g=context;g.save();g.lineJoin='round';g.lineCap='round';
    try{additions[key](a,b)}finally{g.restore()}
  };
  return draw
})();
