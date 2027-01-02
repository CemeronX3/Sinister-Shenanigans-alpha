// R88 • Sea creatures, corrupted units and the foundry guard.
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
  function shark(){
    const warn=e.atk==='warn',dash=e.atk==='charge',pool=e.atk==='vortex',bonk=e.atk==='recover';
    const u=warn||pool?unit(e.at/e.warn):0;
    const thrust=dash?unit((e.at-e.warn)*13):0,brake=bonk?sin(PI*unit(e.at/.39)):0;
    const flick=pool?sin(PI*unit((e.at-.65)/.5)):0;
    const a=e.goldAlly?e.ang:(e.swim88??look),side=cos(a)<0?-1:1;
    const swish=sin(t*5.3+.6),fin=sin(t*5.3-1.4),open=unit(.1+.08*swish+.78*u+.86*thrust-.16*brake);
    const cold=flash?pale:pool?'#54f3ff':warn||dash?'#ffba54':'#4eebef';
    const steel=flash?pale:ramp(-24,42,'#77b8e0','#304381','#151937');
    const blade=flash?pale:ramp(-18,36,'#569ed8','#324680','#161536');
    const deep=flash?'#acc9e0':'#1b224d',edge=flash?'#ffffff':'#bbfaff',red=pool?'#69fff7':'#ff7444';
    shadow86(31,36);
    at(0,2.6*sin(t*2.8)*(1-thrust),a-(side<0?PI:0),side,1);
    if(dash)drawSharkWake(g,t,thrust);
    const snap=sin(t*19)*.06*thrust;
    at(-6*brake,0,.033*fin*(1-thrust)+snap-.09*u+.18*brake+.22*flick);
    // Swim thrust travels from the hips through two independently hinged tail joints.
    at(-19,0,.13*swish+.1*thrust*sin(t*17)+.24*u-.57*flick);
    at(-23,1,.22*fin+.28*thrust*sin(t*17-1.5)+.21*u-.54*flick);
    path('M7 -2Q-1 -5 -10 -16L-25 -29 -33 -30 -24 -19 -19 -8 -12 0 -19 12 -27 20Q-12 19 1 6L8 5Z',blade,ink,2.6);
    paint('M-30 -28L-24 -26 -13 -15 -21 -18Z M-22 18L-13 9 -6 8 -13 15Z',cold);
    line('M-24 -24Q-12 -13 -7 -5M-10 1L-2 2M-16 14L-4 6',edge,1.25);
    paint('M-17 -12L-6 -3 -2 2 -10 0Z',deep);end();
    path('M9 -13L-6 -9 -17 -10 -14 -6 -28 -4 -27 5 -14 7 -18 12 -5 9 9 14Z',steel,ink,2.2);
    paint('M-26 3L-8 3 3 9 -10 7 -21 5Z','#b2ddea');
    line('M-24 -1L-11 -3 -6 -2 2 -5',cold,1.65);end();
    // Dorsal sail and far pectoral fin.
    at(-2,-12,-.07*fin+.23*thrust);
    path('M-21 5Q-12 -9 -25 -30Q-7 -27 12 0L10 5Z',steel,ink,2.6);
    paint('M-22 -28Q-9 -24 5 -7L-9 -16 -18 -18Z',cold);
    line('M-18 -25Q-8 -22 3 -8',edge,1.3);
    paint('M-16 -12L-10 -10 -3 -2 -16 0Z',deep);end();
    at(14,10,.13*fin-.35*thrust);
    path('M-9 0Q-6 14 -17 26Q3 21 7 2Z',deep,ink,2);
    paint('M-12 23L-5 14 -1 14Z',cold);end();
    // Hinged mandible, red throat, and interleaved rows of enamel.
    at(18,4,.04+.55*open);
    path('M-16 1L4 -3 28 -4 34 -7 32 1Q19 13 -8 14L-19 8Z','#a1ccdb',ink,2.6);
    paint('M-11 2Q2 12 29 1L17 9 0 12 -9 10Z','#eaffe8');
    path('M-6 0L31 -5Q15 6 -3 7Z','#c23c60',ink,1.35);
    for(let i=0;i<5;i++){
      at(7+4.9*i,2-i*.94,-.08);
      path('M-2.5 .6L-.2 -6 2.5 -.6Z','#ffffdc',ink,.9);end()
    }
    line('M5 9Q18 8 25 3','#fff',1.5);end();
    at(18,4,.04+.55*open);
    paint('M-5 0L9 1 0 -9 -6 -8Z','#7c244e');end();
    path('M-36 -4Q-7 -26 19 -20Q41 -18 56 -5L52 0 42 1 29 5 20 4 13 15Q-9 21 -36 5L-27 1Z',steel,ink,2.6);
    paint('M-30 4Q-6 11 14 4L21 0 47 -2 36 2 22 5 13 14Q-8 19 -30 4Z','#c2e8e7');
    paint('M-28 3Q-16 1 -5 -7L9 -10 22 -6 16 1 0 6 -11 5Z',deep);
    paint('M-29 -5Q2 -28 34 -14L15 -15 -5 -11 -17 -5Z','#5c98cf');
    line('M-22 -10Q-4 -20 11 -19 M17 -19Q35 -18 49 -8',edge,1.65);
    line('M-32 0L-21 -4 -12 -4 -5 -9',cold,1.85);
    for(let i=0;i<3;i++){
      at(-22+i*4,-7-i*1.35);dot(0,0,1.15,edge);end()
    }
    at(19,4,-.09*open);
    path('M-1 -1Q16 -5 31 -4L29 -1 16 1 0 4Z','#c9415d',ink,1.1);
    for(let i=0;i<6;i++){
      at(4+i*4.76,1.8-i*.58,0,1,i===4?1.37:1);
      path('M-2.7 -1L2.5 -1 .6 5Z','#fffde7',ink,.85);end()
    }end();
    // Softly pulsing gill slits and luminous lateral line.
    for(let i=0;i<4;i++){
      at(-3+i*4.9,-7-i*.58,-.18,1+.16*sin(t*6-i),.72+.09*i);
      path('M0 -2Q-4 1 -2 11L1 6 2 -3Z',cold,ink,1.3);
      line('M-.3 0L-.9 5',pale,.95);end()
    }
    at(-6,6,.13*fin+.49*thrust-.42*flick-.13*u);
    path('M8 -3Q0 14 -18 24L-33 26 -23 15 -14 0',blade,ink,2.35);
    paint('M-27 24L-18 15 -8 13 -16 21Z',cold);
    line('M-26 22Q-12 20 1 5',edge,1.3);
    line('M-17 12L-9 6',deep,2.5);end();
    path('M16 -15L35 -11 41 -6 30 -4 21 -6Z',deep,ink,1.5);
    path('M20 -12L36 -8 29 -5 24 -6Z',flash?pale:'#ffb55e',ink,1.2);
    glow(28,-8,12,red+'73');dot(28,-8,1.6,ink,2.35);dot(29,-9,.94,pale);
    line('M17 -15L33 -11 43 -5',cold,1.45);dot(47,-5,1.45,ink,1);
    if(pool||warn){glow(28,-8,16,cold+'66');spark(28,-8,.25+.32*u,pale)}
    if(pool){
      at(-39,1,-1.4+4.85*u);g.globalAlpha*=sin(u*PI);
      for(const s of [-1,1]){
        at(0,0,0,1,s);paint('M-42 3Q-37 -33 6 -38Q-26 -29 -34 -6L-36 -12Z','#84f7ff');end()
      }end()
    }
    end();end()
  }

  // R88 • A tapered skin on a moving centreline. Dynamic curves never enter the Path2D cache.
  function ribbon88(spine,left,right,fill,edge,width){
    g.beginPath();
    for(const side of [1,-1]){
      const h=side>0?left:right;
      let px,py;
      for(let j=0;j<spine.length;j++){
        const p=spine[side>0?j:spine.length-1-j];
        const x=p.x-p.dy*p.r*h,y=p.y+p.dx*p.r*h;
        if(j)g.quadraticCurveTo(px,py,(px+x)*.5,(py+y)*.5);
        else if(side>0)g.moveTo(x,y);else g.lineTo(x,y);
        px=x;py=y;
      }
      g.lineTo(px,py)
    }
    g.closePath();g.fillStyle=fill;g.fill();
    if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
  }
  function serpent(){
    const violet=flash?pale:'#54408c',rose=flash?pale:'#f06793',hot='#ffc58e';
    if(e.hidden){
      const rise=e.state==='emerge',u=rise?unit(1-e.st/.65):0;
      if(rise){
        ring(e.r+18,'#ff8b65',2,true,.7+u*.3);
        ring((e.r+18)*u,'#ffde93',1.5,false,.84)
      }
      // A pair of eyes beneath a rippling surface, with fins breaking through before the breach.
      at(0,0,0,1+u*.24,1+u*.42);
      dot(0,1,19,'#07132ee0',9,'#53b8d3',1.5);
      for(let i=0;i<3;i++){
        const q=(t*(rise?2:1.2)+i/3)%1;
        g.save();g.globalAlpha*=1-q;g.beginPath();
        g.ellipse(0,1,17+q*13,8+q*7,0,t*4+i*2,t*4+i*2+2.8);
        g.strokeStyle=rise?hot:mint;g.lineWidth=1.6;g.stroke();end()
      }
      for(const d of [-1,1]){
        at(0,0,0,d,1);
        if(u>0){
          at(11,2,u*.15,u,u);
          path('M0 0Q-1 -10 10 -17L8 -9 13 -10 8 -1Z',rose);
          line('M3 -2L8 -12',hot);end()
        }
        const c=rise?hot:mint;
        glow(6,0,9,c+'82');path('M2 0L11 -3Q9 6 2 2Z',c,ink,1.25);
        dot(6,0,1,ink,1.8);end()
      }
      end();bubbles(0,0,5,16,.96+u*.9);return
    }
    // Skip folded segments while surfacing rather than drawing stacked scales in one spot.
    const body=[{x:0,y:0,r:12}],segs=e.segs;
    for(let i=0;i<segs.length;i++){
      const v=segs[i],prev=body[body.length-1],x=v.x-e.x,y=v.y-e.y;
      if(hypot(x-prev.x,y-prev.y)>2.5)body.push({x,y,r:12-7.8*(i+1)/segs.length})
    }
    const n=body.length-1;
    let heading=look;
    if(n>0){
      for(let i=0;i<=n;i++){
        const p=body[i],a=body[max(0,i-1)],b=body[min(n,i+1)];
        const ang=atan2(b.y-a.y,b.x-a.x);
        p.dx=cos(ang);p.dy=sin(ang);p.a=ang+PI;
        const sway=sin(t*6.5-i*.58)*min(4,i*.35);
        p.sx=p.x-p.dy*sway;p.sy=p.y+p.dx*sway
      }
      for(const p of body){p.x=p.sx;p.y=p.sy}
      heading=body[0].a;
      const tail=body[n],size=unit((n-3)/7);
      if(size>0){
        at(tail.x,tail.y,tail.a+sin(t*6.5-n*.58)*.24,size,size);
        path('M7 0Q-4 -5 -10 -17L-28 -23 -19 -12 -26 -10 -13 -2 -34 1 -18 12 -22 21 -5 14Z',rose,ink,2.35);
        paint('M2 0L-24 -19 -12 -6 -18 -9 -6 -1 -26 2 -9 5 -18 17Z','#872d78');
        line('M-22 -18L-10 -12 M-27 2L-6 2 -14 12',hot,1.8);
        path('M3 -3L-11 0 -4 5Z',mint,ink,1.2);end()
      }
      for(let i=n;i>1;i-=3){
        const p=body[i],s=p.r/12;
        at(p.x,p.y,p.a,s,s);
        for(const d of [-1,1]){
          at(0,d*7,.1*d*sin(t*5-i),1,d);
          path('M9 0Q-3 15 -20 15L-14 9 -20 8 -9 1Z',rose,ink,2.1);
          paint('M-17 13L-8 6 4 2 -6 10Z',hot);end()
        }
        end()
      }
      g.save();g.translate(1,7);ribbon88(body,-1,1,'#05122875');end();
      ribbon88(body,-1,1,violet,ink,2.7);
      ribbon88(body,-.9,-.55,flash?pale:'#271d51');
      ribbon88(body,.51,.87,flash?pale:'#a88cdd');
      ribbon88(body,-.24,.29,'#25214f');
      for(let i=n;i>0;i--){
        const p=body[i],s=p.r/12;
        at(p.x,p.y,p.a,s,s);
        line('M2 -10L-3 -4V4L2 10','#1b163e',1.8);
        line('M5 -8L2 -4M2 5L6 8','#ccb5ff',1.5);
        const pulse=.5+.5*sin(t*7-i*.64);
        path('M-5 0L1 -3 5 0 1 3Z',pulse>.77?pale:mint,ink,1.4);
        if(pulse>.72)glow(0,0,9,'#36fff970');end()
      }
    }
    at(0,0,heading);
    const bite=(1+sin(t*6))*.5;
    for(const d of [-1,1]){
      at(0,0,0,1,d);
      // Folding fans, gill plates and a pair of flexible barbels.
      at(-3,8,.13*sin(t*4+d));
      path('M8 1Q-2 17 -23 23L-18 16 -32 17 -23 9 -33 6 -18 1 -9 -3Z',rose,ink,2.35);
      paint('M2 1L-19 20 -14 12 -28 15 -14 6 -27 6 -7 2Z',flash?pale:'#983076');
      line('M-21 20L-5 6 M-28 15L-9 5 M-27 6L-10 4',hot,1.45);
      path('M5 2Q-8 12 -26 11L-13 2Z',mint,ink,1.6);end();
      const wy=18+sin(t*4.2+d)*4;
      g.beginPath();g.moveTo(8,9);g.bezierCurveTo(9,21,-12,14,-22,wy);
      g.strokeStyle=ink;g.lineWidth=3.6;g.stroke();g.strokeStyle=mint;g.lineWidth=1.45;g.stroke();
      dot(-22,wy,2.1,pale,2.1,ink,.9);
      at(5,3,bite*.21);
      path('M-9 1L9 0 19 -1 15 6 8 10 -6 9Z',violet);
      path('M8 4L11 -3 13 1 17 -3 16 5Z',pale,ink,1);end();end()
    }
    path('M-17 0L-15 -13 0 -16 11 -11 18 -4 16 0 18 4 11 11 0 16 -15 13Z',flash?pale:ramp(-15,30,'#a888e4','#56408d','#29215a'),ink,2.5);
    for(const d of [-1,1]){
      at(0,0,0,1,d);
      path('M-13 5L-21 12 -17 13 -22 19 -4 12 5 9Z',violet);
      line('M-18 16L-6 11',mint,1.6);
      path('M-4 10L-7 6 2 4 12 6 7 11 0 12Z',hot,ink,1.9);
      dot(4,8,1.6,ink,3.1);dot(6,6.5,1.25,pale);
      line('M-8 4L1 2 11 5','#ffd8e7',1.6);end()
    }
    path('M-17 0L-8 -5 4 0 -8 5Z',mint,ink,1.7);
    line('M-13 0H-7',pale,2);glow(-9,0,12,'#64fff661');
    line('M12 -2L14 -1 M12 2L14 1',ink,1.5);end()
  }
  function tentacle(){
    const whip=e.atk==='whip',a=whip?e.ang:0,delta=whip?e.at-e.warn:-2;
    const ease=x=>{x=unit(x);return x*x*(3-2*x)};
    const coil=whip?ease(e.at/(e.warn-.18))*(1-ease((delta+.17)/.26)):0;
    const extend=ease((delta+.18)/.18)*(1-ease((delta-.055)/.405));
    const heat=whip?ease(e.at/(e.warn-.17))*(1-ease(delta/.28)):0;
    const skin=flash?pale:'#633781',shade=flash?'#a792d5':'#291c53';
    const edge=flash?pale:'#df78a7',tip=heat>.55?'#ffbd67':mint;
    const reach=whip?(e.reach??138):138,back=-PI*.5;
    const arc=atan2(sin(a-back),cos(a-back));
    const side=arc<0?-1:1;
    const length=139+extend*(reach-139),N=24,spine=[];
    // Articulated curl. Straighten every joint to the very same bearing on the impact frame.
    let x=0,y=0;
    for(let i=0;i<=N;i++){
      const u=i/N;
      const rest=-.16-.54*sin(u*5.35)+4.68*u**4+.18*sin(t*2.55-u*3.6);
      const ready=side*(-.9-.83*sin(u*5.2)+5.7*u**3+.05*sin(t*12-u*4));
      const h=back+(rest*(1-coil)+ready*coil)*(1-extend)+arc*extend;
      const p={x,y,r:17-11.8*u,dx:cos(h),dy:sin(h),a:h};
      spine.push(p);x+=p.dx*length/N;y+=p.dy*length/N
    }
    const head=spine[N];
    shadow86(10,29);
    dot(0,0,24,'#0a122d',10,ink,2.6);
    dot(0,1,21,'#261537',7,'#9955a4',1.8);
    for(const side of [-1,1]){
      at(0,0,0,side,1);
      path('M11 -3L18 -14 19 -6 29 -10 22 3 15 7Z',skin);
      line('M16 1L25 -7',edge,2);end()
    }
    bubbles(0,1,5,22,.68+heat*.42);
    if(extend>.1){
      g.save();g.globalAlpha*=extend*.54;g.translate(0,5);
      ribbon88(spine,-1,1,'#050c26');end()
    }
    for(let i=3;i<N-1;i+=4){
      const p=spine[i],s=p.r/14;
      at(p.x,p.y,p.a,s,s);
      path('M-9 -10Q-6 -21 6 -26L3 -20 12 -22 6 -9Z',edge);
      paint('M-3 -13L4 -22 2 -16 8 -19 2 -12Z',tip);end()
    }
    ribbon88(spine,-1,1,skin,ink,2.7);
    ribbon88(spine,-.9,-.57,flash?pale:'#9d6ac5');
    ribbon88(spine,-.53,-.39,edge);
    ribbon88(spine,-.05,1,shade);
    ribbon88(spine,.21,.91,flash?pale:'#b4497c');
    ribbon88(spine,.79,.95,'#e98795');
    for(let i=1;i<N-1;i+=2){
      const p=spine[i],s=p.r/16;
      at(p.x,p.y,p.a,s,s);
      line('M-3 -14L0 -8 -2 -4',shade,1.45);
      dot(-2,-8,1.9,tip);
      const beat=.5+.5*sin(t*7-i*.54);
      const c=heat>.6?'#ffde81':beat>.72?pale:'#ffa18d';
      at(0,7,.04,sin(i*.16)*.28+1,1);
      dot(0,0,6.2,c,7,ink,1.85);
      dot(.4,.5,3.4,'#692048',4);
      dot(0,0,2,ink,2.7);
      line('M-4 -2Q-3 -5 0 -5',pale,1.5);end();end()
    }
    at(head.x,head.y,head.a);
    path('M-6 -6L2 -10 9 -8 15 0 9 7 1 10 -6 6Z',skin,ink,2.25);
    line('M-4 -5L2 -8 8 -6',edge,1.9);
    dot(3,0,6,tip,6,ink,1.6);dot(4,0,3.15,ink,3.6);
    dot(1,-3,1.5,pale);
    if(heat>.16){g.globalAlpha*=heat;glow(3,0,24,'#ff9b577a')}
    if(delta>=0&&delta<.17){
      const u=delta/.17;
      g.globalAlpha*=1-u;
      for(const d of [-1,1]){
        at(2,0,0,1,d);
        line('M-12 12L-18 22 M9 13L15 21',pale,1.8);
        at(19+8*u,5+10*u,.5,1.15,1.15);
        path('M-6 0L5 -2 10 0 3 2Z',tip,ink,1);end();end()
      }
    }
    end();
    // A frilled collar keeps the first joint seated when the arm lies flat across the floor.
    at(0,0,spine[0].a);
    path('M-6 -13Q-1 -18 8 -17Q0 -1 8 17Q-1 18 -6 13L-7 7 -10 0 -7 -7Z',skin,ink,2);
    line('M3 -14Q-2 0 3 14',edge,2);
    end();
    path('M-20 3Q0 10 20 3L14 10 5 11 0 15 -9 11 -15 10Z',shade,ink,2);
    line('M-13 7L0 10 13 7',mint,1.5)
  }

  // The crab braces on its walking legs. The two lateral gems discharge
  // independently from the tall dorsal one, then slide back into place.
  function crab(){
    const pinch=e.atk==='pinch',volley=e.atk==='volley';
    const phase=e.walk88??t*7,move=unit(e.scuttle88??(e.atk?0:1));
    const age=e.at||0,wind=e.warn||(pinch?.54:.65),dt=age-wind;
    const rise=pinch?unit(age/(wind-.1)):0,clampIn=pinch?unit(1+dt/.1):0;
    const spread=rise*rise*(1-clampIn*clampIn),strike=clampIn*clampIn*(1-unit((dt-.07)/.31));
    const pulse=offset=>volley?max(0,1-Math.abs(dt-offset)/.14):0;
    const brace=volley?unit(age/.33)*unit((.52-dt)/.2):0;
    const jolts=volley?max(0,sin(PI*unit(dt/.2)),sin(PI*unit((dt-.26)/.2))):0;
    const heave=sin(t*3)*.75+sin(phase*2)*move-3*spread+4*strike+2*brace+3*jolts;
    const shell=flash?pale:'#267482',aqua=flash?pale:'#48c6c0',reef=flash?pale:'#203059';
    const glowEye=pinch?'#ff8154':'#ffdc62';
    shadow86(30,39+3*strike);
    // Alternating tripod gait. Feet land at a fixed height as the body bobs.
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      for(let i=0;i<3;i++){
        const p=phase+i*2.094+(d>0?PI:0);
        const lift=max(0,sin(p))*move;
        const kx=44-i*6+3*cos(p)*move+2*brace;
        const ky=3+i*8-5*lift+heave*.4;
        const fx=58-i*11+5*cos(p)*move+3*brace,fy=20+i*7-6*lift;
        segment(16,5+i*4,kx,ky,ink,8);
        segment(16,4+i*4,kx,ky,reef,4.8);
        segment(18,3+i*4,kx,ky-1,'#6c98b4',1.4);
        at(kx,ky,atan2(fy-ky,fx-kx)-PI/2,1,hypot(fx-kx,fy-ky)/17);
        path('M-4 0L0 -4 5 -3 4 8 0 17 -3 12Z',shell);
        paint('M1 -2L4 -2 2 9 0 12Z',aqua);
        line('M4 -2L3 5',pale);end();
        dot(kx,ky,4,reef,4,ink,1.5);dot(kx,ky-.6,1.65,mint)
      }
      end()
    }
    at(sin(phase)*move,heave,.032*cos(phase)*move);
    function prism(x,y,angle,scale,delay){
      const p=volley?unit((dt-delay+.58)/.58)*unit(1-(dt-delay)/.09):0;
      const recoil=volley?sin(PI*unit((dt-delay)/.25)):0;
      at(x,y+6*recoil,angle,scale,scale*(1+.11*p-.25*recoil));
      if(p>.1)glow(0,-20,18+p*12,'#ffc83080');
      path('M-8 -6L-8 -24 0 -36 8 -25 8 -9 2 -1Z',flash?pale:'#f3a93a',ink,2.2);
      paint('M-7 -23L0 -34 2 -21 -2 -15Z',p>.6?pale:'#fff4a2');
      paint('M0 -34L7 -24 2 -18Z','#ffe145');
      paint('M-7 -21L-2 -15 -2 -5 -7 -9Z','#f3782c');
      paint('M2 -19L7 -23 7 -11 -1 -5Z',p>.55?'#fff9ba':'#ffce34');
      paint('M-6 -9L6 -15 7 -10 -1 -4Z','#ad492c');
      line('M-6 -24L0 -33M-2 -15L1 -20 5 -22','#fffce5',1.6);
      if(p>.15){
        g.save();g.globalAlpha*=p;
        paint('M-6 -23L0 -33 5 -22 -1 -8Z',pale);end();
        spark(-2,-25,p*(.63+.12*sin(t*19)),'#fff693')
      }
      end()
    }
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      prism(15,-4,.97,.68,0);
      prism(10,-4,.46,.91,0);
      end()
    }
    prism(0,-6,0,1.04,.26);
    // Flecked, beveled shield above a dark recessed face.
    path('M-19 11L-30 -1 -26 -6 -31 -15 -19 -12 -12 -17 0 -13 12 -17 19 -12 31 -15 26 -6 30 -1 19 11 13 18 0 21 -13 18Z',flash?pale:ramp(-16,31,'#4abdbe','#296584','#26204b'),ink,2.6);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      paint('M1 -11L12 -15 19 -10 28 -13 21 -5 16 -8 6 -4Z',aqua);
      paint('M8 -3L21 -5 26 -3 18 10 9 12Z','#143251');
      line('M5 -13L12 -15 18 -11M21 -10L27 -13 25 -9',pale,1.6);
      line('M19 -6L24 -8M20 -2L24 -3',mint,1.4);
      path('M9 9L20 5 18 13 10 17 5 15Z',shell,ink,1.3);
      line('M17 10L12 13',aqua,2);end()
    }
    path('M-17 -4L-4 0 0 4 4 0 17 -4 15 8 7 12 4 18 -4 18 -7 12 -15 8Z',ink,ink,1);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      path('M3 4L14 0Q14 8 6 8Z',glowEye,null);
      dot(9,4,1.6,pale,2.15);
      path('M1 13L7 10 10 13 4 20 5 15Z','#ffe2a3',ink,1.4);
      end()
    }
    path('M-7 -10L0 -17 7 -10 0 1Z',reef);
    paint('M-4 -10L0 -14 4 -10 0 -4Z',mint);paint('M0 -13L3 -10 0 -8Z',pale);
    // Elbow, wrist and two opposing, separately closing cutting edges.
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      const x=37+6*spread-18*strike-3*brace,y=3-7*spread+15*strike+2*sin(t*4+d)*.55;
      const bend=atan2(y-3,x-18);
      at(18,3,bend,hypot(x-18,y-3)/20,1);
      path('M-2 3L2 -5 15 -7 22 0 15 7 6 9Z',reef);
      line('M3 -3L14 -5 19 -1',aqua,2.2);end();
      at(x,y,.1+.26*spread-.2*strike+.038*sin(t*5+d));
      at(0,2,-.07-.30*spread+.16*strike);
      path('M6 -3L12 6 7 15 -3 19 -19 13 -11 9 -8 12 -3 7 0 -2Z',shell,ink,2.3);
      paint('M5 2L9 6 5 13 -2 16 -13 13 -3 13Z',aqua);
      line('M7 10L5 13 -2 16 -6 15',mint,1.4);end();
      at(0,-1,.55*spread-.04*strike);
      path('M-18 7L-13 -5 -5 -12 4 -12 7 -16 10 -8 15 -4 13 5 6 10 -1 7 -5 3 -7 7 -10 3Z',flash?pale:ramp(-13,22,'#75d8bb','#2a99a1','#304670'),ink,2.4);
      paint('M-15 3L-12 -4 -5 -10 4 -10 -3 -6 -5 -2 -10 -2Z','#ffcf4d');
      line('M-14 0L-10 -5 -5 -9 4 -10 6 -12 M11 -5L13 -3 12 2',pale,1.6);
      path('M-2 -4L4 -8 10 -3 7 4 3 6 -3 2Z',reef,ink,1.4);
      paint('M0 -3L4 -6 8 -3 6 2 3 3Z',glowEye);
      paint('M1 -3L4 -5 4 -1Z',pale);end();
      if(spread>.4)glow(3,-4,13,'#ff894c8a');
      end();end()
    }
    end();
    if(volley){
      if(pulse(0)>.12)for(const d of [-1,1])spark(16*d,-16,.98*pulse(0),'#fff19a');
      if(pulse(.26)>.12)spark(0,-24,1.25*pulse(.26),'#fff19a')
    }
  }
  // A corroded diver's helmet. The animal has snapped the grille in two
  // and now wears each half of the porthole as a jaw.
  function brass(){
    const leap=e.state==='leap'?sin(PI*unit(1-e.st/.38)):0;
    const crouch=e.state==='aim'?unit(1-e.st/.55):0;
    const impact=e.state==='land'?sin(PI*unit((.62-e.st)/.18)):0;
    const open=unit(e.open||0),unfold=e.state==='wake'?unit(1-e.st/.5):1;
    const gape=unit(open*.88+leap*.25),jaw=6.5*gape;
    const bob=.85*sin(t*5)+4*crouch+5*impact-12*leap;
    const patina=flash?pale:'#24685e',brass=flash?pale:'#c18449',edge='#ffdf91';
    const skin=flash?pale:'#a34061',red='#ff7264';
    shadow86(14,19-5*leap);
    at(0,bob,.16*leap+.04*sin(t*5)*unfold,e.face||1,1);
    const flex=unit(unfold*1.75);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      for(let i=0;i<3;i++){
        // Shorter front legs pull up while the rear pair kick off.
        const stride=sin(10*t+2.1*i+d*2);
        const footX=31-4*i+3*stride+(i-1)*6*leap;
        const footY=6+5*i+2*stride-4*crouch-4*impact-8*leap;
        const kx=26-5*i+2*stride,ky=-11+7*i-3*stride-5*leap;
        at(10,-3+i*2,0,flex,flex);
        segment(0,0,kx-10,ky,ink,6.7);
        segment(0,0,kx-10,ky,skin,3.7);
        segment(2,-1,kx-11,ky-1,red,1.5);
        at(kx-10,ky,atan2(footY-ky,footX-kx)-PI/2,1,hypot(footX-kx,footY-ky)/15);
        path('M-2 -2L4 -2 3 8 -1 15 -3 7Z',skin,ink,1.6);
        paint('M0 6L2 6 -1 13 -2 8Z','#ffd6a2');
        line('M-2 0V4',red,1.3);end();
        dot(kx-10,ky,3,brass,3,ink,1.3);dot(kx-10.7,ky-.6,1,edge);end()
      }
      // Two independently waving, light-tipped tendrils.
      at(11,-15-jaw,-.22+.2*sin(4*t+d*2)+.35*leap,unfold,unfold);
      line('M0 5Q8 -2 6 -9Q5 -15 12 -19',ink,3.6);
      line('M0 5Q8 -2 6 -9Q5 -15 12 -19',red,1.6);
      dot(12,-19,2.7,mint,2.7,ink,1.3);dot(11.5,-19.6,1,pale);
      glow(12,-19,7,'#5ffee966');end();end()
    }
    // The flexible throat remains attached as the iron halves separate.
    at(0,-6,0,1,.52+gape*.79);
    path('M-15 -6Q0 -16 15 -6L13 8 6 11H-6L-13 8Z','#4f2340',ink,2.2);
    dot(0,1,11,'#110f24',10);
    paint('M-8 5Q-5 1 1 3Q7 4 8 8L2 10 -4 10Z','#b32d5b');
    line('M-5 5Q-2 3 1 5',red,1.5);end();
    // Bottom lip, broken grate teeth and collar flange.
    at(0,-5+jaw);
    path('M-15 -1L-12 1Q0 7 12 1L15 -1 15 9 7 13 -7 13 -15 9Z',patina);
    path('M-12 -2Q0 6 12 -2L10 6Q0 13 -10 6Z',brass,ink,1.65);
    line('M-9 3Q0 10 9 3',edge,1.5);
    path('M-16 6Q0 13 16 6L18 11 13 14H-13L-18 11Z',patina,ink,2.1);
    line('M-15 9Q0 15 15 9',brass,1.85);
    for(const d of [-1,1]){
      dot(d*13,10,1.4,edge);
      at(0,0,0,d,1);
      path('M0 5L3 -2 5 3 9 -5 11 2 8 5 4 6Z',pale,ink,1.2);
      end()
    }
    end();
    at(0,-6-jaw,-.05*crouch);
    path('M-16 1V-5L-18 -8V-14L-14 -16Q-11 -25 0 -25Q11 -25 14 -16L18 -14V-8L16 -5V1L9 -2H-9Z',flash?pale:ramp(-25,27,'#52b39b','#236c66','#14334a'),ink,2.2);
    paint('M-12 -16Q-8 -24 2 -23L-3 -18 -7 -16Z','#98c88e');
    line('M-11 -17Q-8 -22 1 -23',pale,1.3);
    path('M-5 -26V-29H5V-26L3 -24H-3Z',brass,ink,1.65);
    line('M-3 -28H1',edge,1.2);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      path('M14 -15L18 -14V-6L14 -4Z',brass,ink,1.4);
      line('M15.5 -13V-10',edge,1.5);end()
    }
    path('M-13 0C-17 -22 17 -22 13 0L10 -1Q0 -5 -10 -1Z',brass,ink,1.8);
    path('M-10 -1Q-11 -13 0 -13Q11 -13 10 -1Q0 3 -10 -1Z','#0c172c',ink,1.2);
    line('M-12 -6Q-10 -15 0 -15 M5 -14L9 -11',edge,1.5);
    for(const d of [-1,1]){
      at(0,0,0,d,1);
      // Short bars of the original diamond grille remain on the upper rim.
      line('M1 -12L5 -8 8 -10M6 -3L9 -6','#3a715f',1.3);
      at(0,-5,0,1,1-.4*unit((crouch-.5)*2));
      path('M1 -1L8 -3Q7 4 2 2Z',leap>.2?'#ff7658':acid,ink,1.1);
      dot(4.7,0,1,pale,1.4);end();
      path('M0 0L4 0 6 5 8 -1 12 -2 10 6 8 3 6 8 3 4Z',pale,ink,1.15);
      dot(11,-6,1,edge);end()
    }
    path('M-2 -1H2L0 4Z','#fff7dc',ink,1.1);end();
    if(unfold>.75)bubbles(-11,-23-jaw,3,5,1.15);
    end()
  }

  // Put warning shapes on the seabed. All are drawn beneath props, enemies
  // and the player and are independent of the Void hover-mask pass.
  function signals88(context,list){
    g=context;g.save();
    try{
      g.beginPath();g.rect(A.x,A.y,A.w,A.h);g.clip();
      g.lineCap='round';g.lineJoin='round';
      for(const s of list){
        if(!s.alive||s.hidden)continue;
        const a=s.atk;
        const leap=s.type==='scallop'&&s.state==='aim';
        if(!a&&!leap)continue;
        e=s;t=s.t;
        const u=leap?unit(1-e.st/.55):unit(e.at/e.warn);
        if(e.type==='shark'&&a==='vortex'&&e.poolR>0){eddy88(u);continue}
        if(e.type==='shark'&&a==='warn'){
          const len=tide88.corridor(e,e.cdx,e.cdy,1400,e.r);
          lane88(e.ang,len,e.r+8,u,'#ff7961','#ffe5a0')
        }
        if(e.type==='tentacle'&&a==='whip'&&!e.hit){
          lane88(e.ang,e.reach,17,u,'#fb708b','#ffd08b');
          if(e.ink88&&e.reach>165){
            at(e.x,e.y,e.ang);g.setLineDash([4,6]);g.globalAlpha*=.45+.5*u;
            segment(168,0,250,0,'#e4abff',1.7);end()
          }
        }
        if(leap){
          const l=tide88.corridor(e,cos(e.ang),sin(e.ang),e.spd*.38*(e.slowT>0?.65:1),e.r);
          at(e.x,e.y,e.ang);
          g.globalAlpha*=.36+.56*u;
          g.setLineDash([4,5]);segment(12,0,l,0,'#ffda7c',1.4);g.setLineDash([]);
          at(l,0);dot(0,0,12,null,7,'#ffc471',1.75);line('M-6 -4L0 0 -6 4',pale,1.5);end();end()
        }
        if(e.type==='crystalcrab'&&a==='pinch'&&!e.hit){
          at(e.x,e.y);
          dot(0,0,e.r+28,'#ff6c4026');ring(e.r+28,'#ff915d',2,true,.68+.32*u);
          ring((e.r+28)*u,'#ffdf9e',1.5,false,.78);end()
        }
        if(e.type==='crystalcrab'&&a==='volley'&&!e.centerFired){
          at(e.targetX,e.targetY,t*1.6);
          g.globalAlpha*=.46+u*.48;
          const r=10+(1-u)*11;
          for(let i=0;i<4;i++){g.rotate(PI/2);at(r,0);line('M4 -3L0 0 4 3','#ffdf79',1.85);end()}
          dot(0,0,1.6,'#ffe98f');end()
        }
      }
    }finally{g.restore()}
  }
  function lane88(ang,len,r,u,c,light){
    const l=max(0,len);
    at(e.x,e.y,ang);
    g.globalAlpha*=.6+.4*u;
    g.beginPath();g.moveTo(0,-r);g.lineTo(l,-r);g.arc(l,0,r,-PI/2,PI/2);
    g.lineTo(0,r);g.closePath();
    g.fillStyle=c+'30';g.fill();
    g.clip();
    g.fillStyle=c+'2f';g.fillRect(0,-r,l*u,2*r);
    for(const s of [-1,1]){
      g.setLineDash([8,6]);g.lineDashOffset=-u*24;
      segment(0,s*(r-1),l,s*(r-1),c,1.9);
      g.setLineDash([]);segment(0,s*(r-1),l*u,s*(r-1),light,1.65)
    }
    g.beginPath();g.arc(l,0,r-1,-PI/2,PI/2);
    g.lineWidth=1.7;g.strokeStyle=c;g.stroke();
    for(let x=24+u*39;x<l+r;x+=54){
      at(x,0);line('M-6 -6L1 0 -6 6',c,3.5);line('M-6 -6L1 0 -6 6',light,1.35);end()
    }
    end()
  }
  function eddy88(u){
    const v=unit((e.at-e.warn)/.41),r=e.poolR;
    at(e.poolX,e.poolY);
    g.globalAlpha*=1-v*v;
    const wash=g.createRadialGradient(0,0,1,0,0,r);
    wash.addColorStop(0,'#040c38ee');wash.addColorStop(.44,'#1a4696bc');wash.addColorStop(1,'#13dedc44');
    dot(0,0,r,wash);
    if(v===0){
      ring(r,'#ff795d',2.4,true,.97);ring(r*max(.02,u),'#ffdf9b',1.45,false,.95);
      for(let j=0;j<4;j++){
        at(0,0,j*PI/2);at(r+3,0);path('M8 -4L1 0 8 4Z','#ffd991',ink,1);end();end()
      }
    }
    at(0,0,-u*6.2-v*3.5,.65+.33*u+v*.32,.65+.33*u+v*.32);
    for(let i=0;i<5;i++){
      g.rotate(tau/5);
      paint('M1 2C9 -1 38 -9 44 -32L41 -23 51 -35C46 -8 15 4 1 2Z',i%2?'#298ddb':'#34d3ed');
      line('M22 -4Q40 -10 47 -27 M48 -34L49 -37',pale,1.6);
      dot(39,-22,1.7,mint);dot(33,-15,1.15,pale)
    }end();
    if(v>0){
      ring(r*(.65+v*.5),pale,3.2,false,1-v);
      for(let j=0;j<8;j++){
        at(0,0,j*PI*.25);at(5+v*54,0,-.2+v*.7,1-v,1-v);
        path('M-4 -5Q13 -18 42 -9L34 -7 42 -4Q13 6 -4 4Z','#65e8fe','#2666b5',1.25);
        line('M1 -4Q14 -10 31 -9',pale,2.7);dot(48,-8,2.4,pale);end();end()
      }
    }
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
    look=zone===3&&e.goldAlly?e.ang:atan2(P.y-e.y,P.x-e.x);
    const disguise=e.type==='scallop'?'scallop':e.type==='dbgmimic'?'crtbug':e.type==='imgenemy'?'tv':null;
    // The same prop survives into the first frames of the wake animation.
    // Reveal the creature gradually while the shell is breaking open.
    let reveal=1;
    if(disguise&&(e.state==='dormant'||e.state==='wake')){
      reveal=e.state==='dormant'?0:e.type==='scallop'?unit((.5-e.st)*4.45):unit((e.morph||e.open||e.grow||0)*2.7);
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
  draw.signals=signals88;
  draw.forge=(context,key,a,b)=>{
    g=context;g.save();g.lineJoin='round';g.lineCap='round';
    try{additions[key](a,b)}finally{g.restore()}
  };
  return draw
})();
