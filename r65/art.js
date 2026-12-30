// Hexogold · v15. Independent of the preview's UI, clocks and input handlers.
const GoldArt = (() => {
  const tau = Math.PI * 2;
  const mix = (a,b,k) => a+(b-a)*k;
  const smooth = x => {x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)};
  const dashDuration = .177, moveSpeed = 1.968, walkCadence = 1.94;
  // Coordinates in hundredths of standing height. The origin is on the floor.
  // A full stride covers 58 local units, with a 54% stance phase.
  const Hex = (() => {
    const tau=Math.PI*2, stride=58, biomech=.54;
    const mix=(a,b,t)=>a+(b-a)*t;
    const sat=x=>Math.max(0,Math.min(x,1));
    function smooth(x){x=sat(x);return x*x*(3-2*x)}
    const shapes=new Map();
    function shape(d){if(!shapes.has(d))shapes.set(d,new Path2D(d));return shapes.get(d)}
    const ink='#101222',coal='#181b30',jet='#101323',cloth='#eaedf7',shade='#b6bfd7',paper='#fffefa',
      lime='#c0f248',mint='#eaff9c',citrus='#e6ff76',jewel='#84d32c',leaf='#3c842c',gold='#ffd465';
    function foot(p){
      p-=Math.floor(p);
      if(p<biomech)return {x:(biomech/2-p)*stride,lift:0,pitch:.27*smooth((p-.45)/.09)};
      const q=(p-biomech)/(1-biomech);
      // Match horizontal velocity to the ground on both sides of the heel strike.
      return {x:stride*(-biomech/2+smooth(q)-q*(1-biomech)),
        lift:Math.sin(q*Math.PI)*(6.8+2.8*Math.cos(q*Math.PI)),
        pitch:.27*Math.cos(q*Math.PI)+.17*Math.sin(q*tau)+.27*smooth((q-.86)/.14)};
    }
    // Fixed upper and lower link lengths, projected onto the viewing plane.
    function joint(ax,ay,bx,by,upper,lower,bend){
      const dx=bx-ax,dy=by-ay,r=Math.hypot(dx,dy)||.001;
      const h=(upper*upper-lower*lower+r*r)/(2*r);
      const n=bend*Math.sqrt(Math.max(0,upper*upper-h*h));
      return [ax+(dx*h+dy*n)/r,ay+(dy*h-dx*n)/r]
    }
    function draw(g,x,y,size,dir,time,run,phase,action=null,inv=0,level=1,golden=false,flame=false,pilot=false,bagSide=0){
      // dir 0 front, 1 right, 2 rear, 3 left. The sword stays in the same hand.
      const side=dir===1||dir===3,rear=dir===2,mirror=dir===3?-1:1;
      const backArm=dir===1, orient=rear?-1:1, scale=size/105;
      const beat=phase*tau, strideCos=Math.cos(beat-.055*Math.PI)*run;
      const shift=Math.sin(beat-.09)*run;
      const breath=Math.sin(time*2.6),idle=(1-run)*breath;
      const wind=action?.wind||0,cut=action?.cut||0,drive=action?.drive||0;
      const lean=cut*.085+drive*.175,coil=wind*3.5+cut*1.45+drive*2.2;
      const bounce=(.2+.98*Math.cos(beat*2-.18))*run+coil;
      const hips=(!side?shift*1.22*orient:0);
      const rootY=-37+bounce,drift=side?3.4*cut+5*drive-2.8*wind:orient*(1.15*cut-1.2*wind);
      const torsoX=hips+(side?2.5*run:0)+drift;
      const torsoY=bounce+.54*idle;
      const tilt=(side?.052*run:orient*.022*shift)+(side?lean-.078*wind:orient*(.034*cut-.034*wind));
      const ct=Math.cos(tilt),st=Math.sin(tilt);
      let edge=null;
      const alpha=g?.globalAlpha??1;
      function layer(x,y,a,cb,sx=1,sy=1){
        g.save();g.translate(x,y);if(a)g.rotate(a);if(sx!==1||sy!==1)g.scale(sx,sy);cb();g.restore()
      }
      function poly(d,c,b=ink,w=.93){
        if(level===3){
          if(c===cloth)c='#303149';
          if(c===shade)c='#504157';
          if(c===gold)c='#ffb735'
        }
        const p=shape(d);
        if(c){g.fillStyle=c;g.fill(p)}
        if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke(p)}
      }
      function line(d,c,w){poly(d,null,c,w)}
      function stroke(coords,c,w){
        g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(coords[0],coords[1]);
        for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);g.stroke()
      }
      function disc(x,y,w,h,c){
        g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=c;g.fill()
      }
      function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
      function highlight(d,p){
        if(p<0||p>1)return;
        g.save();g.clip(shape(d));g.globalAlpha*=.73*Math.sin(Math.PI*p);
        g.translate(0,-8-40*p);
        poly('M-6 -5L6 -1V2L-6 -2Z',paper,null);line('M-6 1L6 5',mint,.92);
        g.restore()
      }
      // Legs share a floor plane. Knees flex and the rear heel rolls away from the ground.
      function leg(sign){
        const f=foot(phase+(sign===1?0:.5)),far=side&&sign===mirror;
        const d=sign*orient;
        const lift=f.lift*run,travel=f.x*run;
        const lead=sign===1;
        const spread=3*wind+5*cut+7.5*drive;
        const soleX=side?travel+sign*(3.56-2.03*run+spread)-3.7*drive:d*(8.18+spread*.23)+hips*.22;
        const pitch=side?f.pitch*run+(lead?-.17:.63)*drive:0;
        const soleY=side?0:travel*.088*orient;
        const roll=Math.abs(Math.sin(pitch))*(pitch>0?7.7:4.7);
        const bottom=soleY-lift-roll-.2-drive*(side?(lead?1.2:6.8):(lead?0:4));
        const ax=hips+(side?sign*1.65+drift*.82:5.68*d),ay=rootY;
        const bx=soleX+4.1*Math.sin(pitch),by=bottom-4.1*Math.cos(pitch);
        const [kx,ky]=side?joint(ax,ay,bx,by,16.84+.68*run,16.24+.68*run,1):
          [mix(ax,bx,.53)+d*(.16+lift*.085),mix(ay,by,.54)-lift*.42];
        let sideShade=far?'#222336':'#32354c';
        const coords=[ax,ay,kx,ky,bx,by];
        stroke(coords,ink,10.05);
        stroke(coords,far?'#191b2b':'#24273c',8.18);
        stroke([ax-2.95,ay,kx-2.95,ky,bx-2.95,by],sideShade,1.64);
        if(side)stroke([kx-1.66,ky+.1,kx+3.32,ky-1.11],ink,.68);
        else if(lift>.1){
          g.save();g.globalAlpha*=lift/8;
          stroke([kx-3*d,ky+1,kx+3.6*d,ky-.4],ink,.72);
          stroke([kx-1.3*d,ky+2,kx+3.5*d,ky+.8],'#414661',.68);g.restore()
        }
        layer(soleX,bottom,pitch,()=>{
          if(level>=2){
            poly('M-5.5 -9H4L5 -5L8.6 -3.7V0H-5.5Z',far?'#29283a':coal,ink,1.05);
            poly('M3.9 -5.2L8 -3.4V-1.6H2Z',far?'#7d9a37':lime,null);
            line('M-5 -7H4M-5 -1.3H8',far?'#b6843f':gold,1.14);
            return
          }
          poly('M-5.18 -6.48H3.6L5.56 -4.6L8 -3.7V0H-5.18Z',far?'#85a539':lime,ink,1.03);
          poly('M-4.65 -5.89H-2.2V-1.56H-4.65Z',far?'#586e34':'#86ae35',null);
          poly('M-4.7 -1.94H7.54V-.55H-4.7Z',far?'#485734':'#69872c',null);
          if(!side&&soleY<0){
            g.save();g.globalAlpha*=-soleY*.14;
            poly('M-4.69 -5.91H3.31L5.12 -4.2L7.48 -3.25V-.5H-4.69Z',jet,null);g.restore()
          }
          line('M2.4 -5.55L5 -3.96L7.2 -3.34',far?'#bad36a':mint,.81)
        },side?1:d*(1+soleY*.035),side?1:1+lift*.023)
      }
      function tank(){
        poly('M-6 -18L-4 -21H4L6 -18V16L3 19H-3L-6 16Z','#302a38',ink,1.4);
        rect(-2.7,-23,5.4,3,'#f8af38');
        poly('M-5 -15L-2 -18H2L5 -15V12L3 15H-3L-5 12Z','#d3421a',ink);
        rect(-4,-14,2,26,'#ff9946');rect(2,-14,2,26,'#94252b');
        for(const y of [-13,8]){rect(-6,y,12,4,ink);rect(-5.5,y+.55,11,1.7,gold)}
        poly('M0 -6L3.7 0L0 4L-3.7 0Z',ink,gold,.7);
        poly('M0 -3L1.5 0L0 2L-1.5 0Z','#ffcb54',null)
      }
      function pack(){
        if(side)layer(-14,-58,.04,tank);
        else if(rear){
          rect(-12,-71,24,29,jet);
          for(const d of [-1,1])layer(d*6.75,-56,0,tank);
          poly('M-5 -58L0 -62L5 -58V-52L0 -49L-5 -52Z',coal,gold);
          disc(0,-55.5,3,3,'#ff7532');disc(0,-55.5,1.7,1.7,'#ffef91')
        }else for(const d of [-1,1])layer(d*11,-56,0,tank,.85,.96)
      }
      function burner(){
        poly('M-4 7V-15H4V7Z',coal,ink,1.3);
        poly('M-6 -14V-31L0 -34L6 -31V-14Z','#4e4952',ink,1.3);
        for(let i=0;i<4;i++){rect(-5,-27+3*i,10,1.9,ink);rect(-3.8,-27+3*i,7.6,1.05,'#ff7f23')}
        poly('M-8 -17L-5 -20H5L8 -17V-5L4 -2H-4L-8 -6Z','#dd5a1a',ink,1.4);
        poly('M-7 -16L-4 -19H4L6 -17L0 -16L-5 -7H-7Z','#ffb32a',null);
        poly('M0 -16L5 -13V-9L0 -6L-5 -9V-13Z',coal,gold);
        poly('M0 -14L2.8 -11L0 -8L-2.8 -11Z','#ffe38a',null);
        poly('M-8 -29L-9 -37H9L8 -29L5 -27H-5Z','#242335',ink,1.35);
        rect(-8,-36,16,3,'#f78524');rect(-7,-36,14,1.2,'#fff09d');
        rect(-6,-31,12,1.2,gold);
        for(const d of [-1,1])rect(d*6-1,-26,2,7,'#d29940')
      }
      function mantle(){
        poly('M-11 -79L0 -75L11 -79L9 -71L0 -68L-9 -71Z','#962528',ink,1.3);
        line('M-9 -76L0 -72L9 -76','#ff8133',1.7);
        if(!side&&!rear){
          for(const k of [-1,1])layer(0,0,0,()=>{
            poly('M6 -71L12 -72L9 -54L11 -48L5 -47Z','#3d3442',ink);
            line('M8 -70L7 -48',gold,1.2);
            line('M8 -53L11 -58','#ff6423',1.6)
          },k)
        }
      }
      function sunBlade(){
        // Straight spine, single slanted point and a low red crossguard.
        poly('M-2.25 -10H2.25V14H-2.25Z','#292339',ink,1.2);
        for(let i=-8;i<=11;i+=3)stroke([-1.64,i+1,1.64,i-.55],'#b78b54',1);
        rect(-2,-7,4,1.42,gold);
        poly('M-3 12H3V15L1.3 16.5H-1.3L-3 15Z','#e5a12c',ink,1.05);
        line('M-2.3 13H2.3','#fff0a2',1);
        const edge='M-3.8 -10V-36L3.8 -48V-10Z';
        poly(edge,'#ffcc4a','#241b23',1.5);
        poly('M-3.05 -11V-35.7L2.95 -45.4L-.85 -34.6V-11Z','#fff5a5',null);
        poly('M1.74 -11V-38L3.05 -45V-11Z','#d78119',null);
        line('M-.8 -13V-34.4','#b66a19',.94);
        highlight(edge,((time+.47)%2.6)/.51);
        poly('M-8.8 -7.1L-6.65 -11.8H8.8L6.65 -7.1Z','#b02b27',ink,1.28);
        poly('M-7.5 -8.12L-6.22 -11H7.72L6.8 -9.52Z','#fa5242',null);
        line('M-6.45 -11H7.55','#ffa570',.7);
        poly('M-2.6 -9.5L-1.28 -11.65H1.28L2.6 -9.5L1.28 -7.35H-1.28Z',gold,ink,.7)
      }
      function brim(){
        layer(0,-8,side?.092:-.065*orient,()=>{
          poly('M-11 1L-9.8 -11L-6.7 -12.6L1 -11.3L7.65 -12.4L10 -10.4L11.3 1Z','#25263b',ink,1.24);
          poly('M-9.3 -10.3L-6.58 -11.87L1 -10.65L7.4 -11.8L5 -9.28L-5 -8.78L-6.4 -2H-10Z','#424559',null);
          poly('M-10.45 -4.86L1 -3.97L10.73 -4.8L11.1 -.95L0 .3L-11 -.96Z','#eba329',ink,.76);
          line('M-10 -4.12L1 -3.32L10.51 -4.09','#fff097',.87);
          poly('M-17 -1.84L-11 -1.15L2 .08L12 -1L17.7 -2.49L15.1 .64L3.5 3.17L-10.3 1.68L-15.75 .58Z','#303045',ink,1.18);
          line('M-15.6 -1L1.8 .84L12 -.19L16.6 -1.5','#656783',.73);
          if(!rear)layer(side?-3:-6.65,-2.7,0,()=>{
            poly('M-3.25 0L-1.63 -2.8H1.63L3.25 0L1.63 2.8H-1.63Z',jet,gold,.83);
            poly('M-1.6 0L-.8 -1.42H.8L1.6 0L.8 1.42H-.8Z',lime,null)
          })
        })
      }
      function tails(){
        // Two skirts pivot at the belt. Their overlap changes with the stride.
        const sway=.079*shift+.017*breath;
        for(const k of [-1,1]){
          if(side)layer(-5,-43,.18+.22*run+.18*cut+sway*k,()=>{
            poly('M-3 -1L4 2L1 18L-13 26L-8 13Z',k<0?'#936129':cloth,ink,1.2);
            if(k>0){
              poly('M-1 6L3 2L.55 17.55L-11.7 24.69L-4.3 16Z',shade,null);
              line('M-10.4 22.6L-1 16.22L.6 6','#efb12a',1.36)
            }
          });
          else layer(k*6,-43,-.07-.04*run+sway*k,()=>{
            poly('M-5 1H5L12 25L2.2 22L-5 14Z','#373044',ink,1.22);
            poly('M-3.8 3L2 4L10.9 23.96L3.4 20.55Z','#dda130',null);
            line('M5.1 3L10.65 23L4 21',paper,1.63)
          },k)
        }
      }
      function coat(){
        if(side){
          poly('M-10 -79L3 -75L8 -71L7 -52L10 -37L-10 -33L-7 -53Z',cloth,ink,1.3);
          poly('M-9 -77L-4 -72L-4 -38L-9 -35L-6 -53Z',shade,null);
          poly('M4 -75L10 -69L6 -64L9 -61L5 -47Z',coal,ink,.83);
          line('M8 -69L4 -64L7 -61L5 -53',gold,.98);
          poly('M-8 -46L7 -47L8 -42L-8 -41Z',jet,ink);
          rect(5,-47,3,5,gold);pendant();return
        }
        poly('M-15 -71L-10 -78L0 -74L10 -78L15 -71L11 -48L14 -34L0 -32L-14 -34L-11 -48Z',cloth,ink,1.1);
        if(rear){
          for(const k of [-1,1])layer(0,0,-.055+swingTail(k),()=>{
            poly('M0 -43H11L18 -17L5 -22L0 -33Z',cloth,ink,1.09);
            poly('M10 -42L17 -18L13 -20L8 -39Z',shade,null);
            line('M4 -26L15 -21','#cb861d',1.34)
          },k);
          poly('M-13 -73L-10 -78L0 -75L10 -78L13 -73L0 -65Z',coal,ink);
          line('M-11 -73L0 -67L11 -73',gold,1.32);
          poly('M-7 -57L-3.5 -63H3.5L7 -57L3.5 -51H-3.5Z',jet,'#c58829',1.1);
          line('M2.05 -60H-2V-57H2V-54H-2M0 -61V-53',gold,1)
        }else{
          poly('M-8 -74H8L7 -43L0 -36L-7 -43Z','#e59b26',ink,.96);
          poly('M-7 -74H7L0 -51Z',jet,ink,.74);
          for(const k of [-1,1])layer(0,0,0,()=>{
            poly('M6 -75L11 -80L14 -72L9 -66L12 -63L3.7 -49L5 -61Z',coal,ink,1.02);
            line('M11 -78L6.52 -65L5 -55',gold,1.05);
            poly('M6 -43L11 -45L17 -28L6 -33Z',cloth,ink,.95);
            line('M7 -35L14 -32','#c28421',1.24)
          },k);
          pendant()
        }
        poly('M-11.8 -47H11.8L12.4 -42H-12.4Z','#272439',ink,1);
        if(!rear)poly('M-4 -44.5L-2 -47.8H2L4 -44.5L2 -41.2H-2Z',jet,gold,1.17);
        function swingTail(k){return k*(.031*shift+.04*cut)}
      }
      function blade(){
        if(golden)return sunBlade();
        // Guard, grip and blade all share a wrist transform.
        poly('M-1.65 -8H1.65V9H-1.65Z','#404531',ink,.92);
        rect(-1.16,3.7,2.32,3.4,'#a99c43');
        poly('M-2.5 7.4L0 6.2L2.5 7.4V9.7L0 11L-2.5 9.7Z',gold,ink,.91);
        const shapeBlade='M-3.65 -6.8L-4.28 -11L-3.22 -37L0 -47L3.26 -37L4.27 -11L3.65 -6.8Z';
        poly(shapeBlade,'#70b528','#142623',1.28);
        poly('M-3.72 -10L-2.8 -36.5L0 -45.5L0 -8Z','#bbef3b',null);
        poly('M0 -45.5L2.75 -36.5L3.62 -10L0 -8Z','#77c524',null);
        poly('M-3.72 -10L-2.8 -36.5L0 -45.5L-1.68 -36.1L-2.29 -12Z','#f2ffb5',null);
        poly('M0 -45.5L2.75 -36.5L3.62 -10L2.28 -12L1.78 -36.1Z','#d6ff60',null);
        poly('M0 -38L.68 -15L0 -12L-.68 -15Z','#548c26',null);
        highlight(shapeBlade,((time+1.5)%4.7)/.62);
        poly('M-7.7 -10.6L-3 -8.64L0 -9L3 -8.64L7.7 -10.6L6.2 -6.45L1.8 -5.1H-1.8L-6.2 -6.45Z','#34373a',ink,.94);
        line('M-6.6 -9.25L-3.9 -7.85H3.9L6.6 -9.25',gold,.83);
        poly('M-3 -7L-1.5 -9.6H1.5L3 -7L1.5 -4.4H-1.5Z',gold,ink,.81);
        poly('M-1.7 -7L-.8 -8.43H.8L1.7 -7L.8 -5.6H-.8Z',leaf,null);
        rect(-.9,-8,1.28,1.29,citrus)
      }
      // The reflection travels along the blade as it charges. No circular slash.
      function gleam(){
        if(!action)return;
        const a=Math.min(1,action.light);
        if(a<=0)return;
        g.save();g.globalAlpha*=a;
        poly('M-4 -11L-3 -37L0 -47L3 -37L4 -11L0 -17Z','#eaff8c81','#f5ffd0',.97);
        const y=-11-35*a;
        layer(0,y,0,()=>{
          poly('M0 -7L1.2 -1.3L8 0L1 1L0 7L-1 1L-8 0L-1 -1Z','#ffffed',null)
        });
        g.restore()
      }
      function arm(armed,far){
        const d=armed?1:-1;
        const armPhase=strideCos*d;
        const sx=side?(far?-1:1):12.45;
        const sy=-69.9+(side?0:.9*armPhase);
        const motion=shift*d;
        let hx=armed?(side?21.4:30.9)-armPhase*(side?4.7:1.14)-(side?5.4:4.5)*wind
                      :side?-1.2-armPhase*14.8-4*wind-14*cut-7*drive:17.4+motion*.84+3.4*cut;
        let hy=armed?-52.4+.55*idle+motion*1.12-1.7*wind
                      :-34.3+(side?Math.abs(armPhase)*-5.36:motion*2.17)+.3*idle-5*wind-5*cut-7*drive;
        const flip=side?1:orient;
        let turn=(side?.375:.355)+.026*idle-.067*armPhase+.024*motion;
        // Pull the hilt back, then align the entire blade to the locked attack
        // vector. Convert from world space into the shoulder's rotating frame.
        if(armed&&flame){
          if(action?.active){
            const dx=action.ux*mirror,dy=action.uy;
            turn=Math.atan2(dx*flip,-dy)-tilt*flip;
            const x=dx*(side?22:rear?2:14)-torsoX+(!side?orient*(rear?23:14):0),y=dy*(rear?29:22)+2-torsoY;
            hx=(x*ct+y*st)*flip;
            hy=-58-x*st+y*ct
          }else{
            turn=side?1.14:.60+.028*motion;
            hx=side?19-armPhase*2:30+.7*armPhase;hy=(side?-52:-56)+motion*1.15
          }
        }else if(armed&&action){
          turn=mix(turn,side?1.21+action.uy*.62:rear?.12:1.97,wind);
          const dx=action.ux*mirror,dy=action.uy;
          const angle=Math.atan2(dx*flip,-dy)-tilt*flip;
          if(action.sweep){
            const mid=(action.base+Math.PI*.5)*mirror*flip-tilt*flip;
            turn+=(Math.atan2(Math.sin(mid-turn),Math.cos(mid-turn))+action.roll*mirror*flip)*cut
          }else turn+=Math.atan2(Math.sin(angle-turn),Math.cos(angle-turn))*cut;
          const reach=action.sweep?32:side?40+4*drive:rear?40:19;
          const offset=action.sweep?(side?5:orient*6):side?(dy<0?dy*dy*7:0):orient*(rear?16:11)*Math.abs(dy);
          const x=dx*reach+offset-torsoX,y=dy*reach+2-torsoY;
          hx=mix(hx,(x*ct+y*st)*flip,cut);
          hy=mix(hy,-58-x*st+y*ct,cut);
        }
        if(wind||cut||flame){
          const dx=hx-sx,dy=hy-sy,len=Math.hypot(dx,dy);
          if(len>36.3){hx=sx+dx*36.3/len;hy=sy+dy*36.3/len}
        }
        let ex,ey;
        if(armed&&flame&&!side){
          // Project the forearm toward the viewer without folding the elbow through the coat.
          ex=17.4+.6*motion;ey=sy+17.6;
          if(action?.active){
            ex=rear?21+Math.max(0,hx-18)*.32:19+(hx-14)*.35;
            ey=rear?sy+4:sy+16
          }
        }else if(armed||side){
          [ex,ey]=joint(sx,sy,hx,hy,18.55,17.95,-1);
          if(armed&&!side&&!rear&&cut>0){
            // During the front thrust the elbow opens away from the jacket.
            const open=joint(sx,sy,hx,hy,18.55,17.95,1);
            ex=mix(ex,open[0],cut);ey=mix(ey,open[1],cut)
          }
        }else{
          ex=17.8+motion*.55;ey=sy+(hy-sy)*.54
        }
        const cuff=Math.atan2(hy-ey,hx-ex)-Math.PI/2;
        const rot=armed?turn:cuff;
        if(armed){
          const x0=x+mirror*scale*(torsoX+ct*hx*flip-st*(hy+58));
          const y0=y+scale*(torsoY-58+st*hx*flip+ct*(hy+58));
          const ux=mirror*Math.sin(tilt+rot*flip),uy=-Math.cos(tilt+rot*flip);
          const len=(flame?37:golden?48:47)*scale;edge={x:x0,y:y0,tx:x0+ux*len,ty:y0+uy*len,ux,uy}
        }
        if(!g||(armed&&bagSide))return;
        if(flame&&armed){
          g.beginPath();g.moveTo(side?-14:12,-44);
          g.bezierCurveTo(side?-18:23,-17,hx+6,-17,hx,hy);
          for(const [w,c] of [[4.8,ink],[2.4,'#935131'],[.85,'#f4ad45']]){
            g.strokeStyle=c;g.lineWidth=w;g.stroke()
          }
        }
        const sleeve=far?'#a2acc5':cloth, shade2=far?'#737f9c':shade;
        const points=[sx,sy,ex,ey,hx,hy];
        stroke(points,ink,9.24);stroke(points,shade2,7.34);
        stroke([sx-.73,sy,ex-.62,ey-.54,hx-.45,hy-.54],sleeve,5.82);
        layer(hx,hy,cuff,()=>{
          if(level>=2){
            poly('M-4.9 -13L4.9 -11L4.6 -3H-4.6Z','#26273e',ink,1);
            line('M-4.5 -11L4.35 -9.3M-4.4 -6H4.4',gold,1.24);return
          }
          poly('M-4.3 -8.2H4.3V-3.2H-4.3Z',sleeve,ink,.84);
          rect(-3.75,-5.1,7.5,1.45,shade2)
        });
        layer(hx,hy,rot,()=>{
          if(armed){if(flame)burner();else{blade();gleam()}}
          poly('M-4.2 -3.4L-3.1 -4.1H3.4L4.2 -3.05V3.34L3.15 4.3H-3.34L-4.2 3.37Z',coal,ink,1);
          poly('M-3.72 -3.48H3.4V-1.4H-3.72Z','#41465e',null);
          if(armed)line('M-2 .7H2.4','#303348',.86)
        })
      }
      function pendant(){
        const swing=-.076*shift+.02*Math.sin(2.6*time-.43)+.11*cut;
        layer(0,-72,swing,()=>{
          if(!side){
            line('M-5 -2L-3.86 6L0 12L3.86 6L5 -2',gold,.84);
            poly('M-4.14 15.42L-2 11.9H2L4.14 15.42L2 19H-2Z',jet,gold,.91);
            line('M1.4 13.84H-1.25V15.38H1.25V17.1H-1.48M0 12.91V18.05',lime,.64)
          }else{
            line('M1 -1L7 4L8 12',gold,.72);
            poly('M7 12H8.5L9.1 15.5L8.65 18.46H7Z',gold,ink,.65)
          }
        })
      }
      function jacket(){
        if(side){
          poly('M-7 -73L6.6 -75L7 -35L-8.55 -34L-6.27 -53Z',cloth,ink,1.1);
          poly('M-6.54 -69L-3.4 -43L-4 -34.8L-7.92 -34.75L-5.7 -52Z',shade,null);
          poly('M4.06 -73.7L6.1 -74L6.4 -35.3L4 -35Z',jet,null);pendant()
        }else{
          poly('M-12 -71L-6 -75.3H6L12 -71L10 -49L11.5 -33.7L4.8 -32.3L0 -35L-4.8 -32.3L-11.5 -33.7L-10 -49Z',cloth,ink,1.12);
          for(const s of [-1,1])layer(0,0,0,()=>{
            poly('M10 -68L8 -46L8.6 -33.73L10.9 -34L9.46 -49Z',shade,null)
          },s,1);
          if(rear){
            line('M-5 -74L0 -72L5 -74',gold,.81);
            line('M-9 -67L0 -64L9 -67M0 -64V-36',shade,.78);
            line('M-10 -39H10',shade,.81)
          }else{
            poly('M-6.5 -74.6H6.5L3.65 -40L0 -37L-3.65 -40Z',jet,null);
            for(const s of [-1,1])layer(0,0,0,()=>{
              poly('M5 -75L9.1 -70L7 -66L9 -64L4.1 -50Z',paper,'#a8b1c9',.68);
              line('M5.7 -41L9.2 -42.1','#8e9bb7',.74)
            },s,1);
            pendant()
          }
        }
      }
      function shoulder(){
        if(side){
          poly('M-6.75 -74L3 -76.1L6.48 -73L6.53 -68.7L-5.5 -66.4Z',cloth,ink,1);
          line('M-5.2 -68.6L5.9 -70.8',shade,1.75)
        }else for(const s of [-1,1])layer(0,0,0,()=>{
          poly('M5.65 -73L15.58 -76.7L18.55 -74.4L18.8 -68.7L8 -66Z',cloth,ink,1.01);
          poly('M6.5 -72.6L15.45 -75.93L17.22 -74.5L7 -70.7Z',paper,null);
          line('M8.2 -67.34L18.18 -69.9',shade,1.61)
        },s)
      }
      function head(){
        const hex=side?'M-10.5 0L-5.38 -11.76H5.38L10.5 0L5.38 11.76H-5.38Z':
                       'M-13.65 0L-6.94 -11.76H6.94L13.65 0L6.94 11.76H-6.94Z';
        poly(hex,'#82d432','#162c22',1.45);
        poly(side?'M-9.65 0L-4.9 -11H-.8L.6 -.1L-1 10.76H-5Z':
          'M-12.79 0L-6.5 -11H6.17L8 -8.1H-5.58Z',side?'#57a42e':'#a6e951',null);
        poly(side?'M-9.6 0L-4.9 11H4.92L6.14 8.42H-3.8Z':
          'M-12.81 .1L-6.54 11H6.55L11.9 1.65L4.6 8.73H-5.61Z','#56ad30',null);
        if(level>=2)brim();
        if(level===3){
          poly('M-10 -11L-6 -14L2 -13L10 -14L10 -10L0 -9Z','#d4481a',ink,.78);
          poly('M-1 -11L-3 -14L0 -20L1 -16L3 -17L4 -12L2 -10Z','#ff771e',ink,.7);
          poly('M0 -11L1 -15L2 -11Z','#fff19a',null)
        }
        if(rear){
          line('M-12 1.3L-6.5 4.7H-5.1M12 1.3L6.5 4.7H5.1',jet,1.26);return
        }
        const blink=smooth((Math.abs(((time+1.3)%4.2)-2.1)-.022)/.082);
        const raised=.35*Math.sin(time*1.83)-wind;
        const eye=side?5.27:-4.39;
        stroke([eye-3.52,-4.5+raised,eye-.52,-6.06+raised,eye+2.31,-5.1+raised],ink,1.02);
        for(const xx of side?[eye]:[eye,-eye]){
          if(blink<.17)rect(xx-1.39,.08,2.78,.84,jet);
          else rect(xx-.8,1.78-4.78*blink,1.6,4.78*blink+.29,jet)
        }
        if(side)line('M-8 .3L3.4 2.75',ink,1.6);
        else line('M-10.87 1.61L-7 2.67H7L10.87 1.61',ink,1.36);
        for(const s of side?[1]:[1,-1])layer(side?6.3:s*4.5,0,0,()=>{
          poly('M-3.74 2.25L4.75 1.99L3.05 7.24L-2.36 7.06Z',level===3?'#9c2819':'#171e4f',jet,1.23);
          poly('M-.85 2.93H1.08L-.36 6.54H-2.11Z',level===3?'#ffab36':'#4551a1',null);
          line('M2.66 2.88L1.45 6.5','#2c3985',.8)
        },s*(side?.86:1),1);
        if(!side)rect(-1.32,2.27,2.64,1.36,jet)
      }
      function epaulettes(){
        shoulder();
        if(level>=2){
          if(side){
            poly('M-7 -73L3 -76L7 -73L7 -69L-6 -66Z',coal,ink);
            line('M-6 -68L6 -71',gold,1.5)
          }else for(const sign of [-1,1])layer(0,0,0,()=>{
            poly('M10 -73L16 -76L19 -74L20 -68L14 -67Z',coal,ink);
            line('M13 -70L19 -71',gold,1.47)
          },sign)
        }
      }
      if(action?.atDesk){
        // Use the normal outfit with the neck and shoulders pitched toward the coin.
        rect(-4.8,-79,9.6,7,jet);
        if(level>=2)coat();else jacket();
        if(level===3)mantle();
        epaulettes();
        layer(.65,-87.5,.068+.022*idle-.09*action.watch,head);
        return
      }
      if(pilot){head();return}
      if(!g){arm(true,backArm);return edge}
      g.save();g.translate(x,y);g.scale(scale*mirror,scale);
      g.lineJoin='round';g.lineCap='butt';
      disc(0,.6,side?16.5:18.9,3.35,'#0305106a');
      if(inv>0&&Math.floor(inv*20)%2===0)g.globalAlpha=alpha*.45;
      if(level>=2&&!rear)layer(torsoX,torsoY-58,tilt,()=>{g.translate(0,58);tails()});
      if(side){leg(mirror);leg(-mirror)}else{leg(strideCos*orient<0?1:-1);leg(strideCos*orient<0?-1:1)}
      layer(torsoX,torsoY-58,tilt,()=>{
        g.translate(0,58);
        const armLayer=armed=>layer(0,0,0,()=>arm(armed,side&&armed===backArm),side?1:(armed?orient:-(bagSide||orient)));
        if(level===3&&!rear)pack();
        if(side)armLayer(backArm);else {armLayer(false);if(rear)armLayer(true)}
        rect(-4.8,-79,9.6,7,jet);
        if(level>=2)coat();else jacket();
        if(level===3){mantle();if(rear)pack()}
        if(side)armLayer(!backArm);else if(!rear)armLayer(true);
        epaulettes();
        layer(side?.65:0,-87.66,-.52*tilt+.017*idle+.014*strideCos,head)
      });
      g.restore();return edge
    }
    return {draw,stride}
  })();

  function attackView(ux,uy){
    // Choose the side view a little sooner on an upward diagonal to keep
    // the wrist and hilt visible above the far shoulder.
    const horizontal=Math.abs(ux)>=Math.abs(uy)*(uy<0?.61:1);
    return horizontal?(ux>0?1:3):(uy>0?0:2)
  }

  function pose(attack,angle) {
    if (!attack) return null;
    const {kind,age:t,sign=1,charged=0} = attack;
    const ux=Math.cos(angle),uy=Math.sin(angle);
    if (kind==='fire') return {ux,uy,wind:0,cut:0,drive:0,light:0,active:true};
    if (kind==='wind') return {ux,uy,wind:smooth(charged*1.6),cut:0,drive:0,light:charged};
    if (kind==='sweep') {
      const roll=sign*1.15*(2*smooth((t-.092)/.179)-1);
      const cut=smooth(t/.096)*(1-smooth((t-.265)/.168));
      return {ux:Math.cos(angle+roll),uy:Math.sin(angle+roll),wind:0,drive:0,cut,
              sweep:true,base:angle,roll,light:0};
    }
    const dash=kind==='dash';
    const strike=dash?smooth(t/.056):smooth((t-.022)/.068);
    const recover=dash?smooth((t-.214)/.174):smooth((t-.122)/.158);
    const cut=strike-recover;
    const wind=smooth(charged*1.6);
    return {wind:(wind+(1-wind)*.42*smooth(t/.035))*(1-strike),
      cut,drive:dash?smooth(t/.083)*(1-smooth((t-.16)/.15)):0,
      light:Math.max(cut*(dash?1:.49),charged*(1-strike)),
      ux,uy}
  }

  function blaze(g,w,h,age,clock,mech) {
    if(!w || (mech && age<.085)) return;
    function stroke(x,y,X,Y,c,width) {
      g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=width;g.stroke();
    }
    const t=clock;
    g.save();g.translate(w.tx,w.ty);g.rotate(Math.atan2(w.uy,w.ux));
    g.scale(h,h);
    const L=(mech?3.26:2.05)*(.26+.74*smooth(age/.09));
    const haze=g.createRadialGradient(L*.63,0,0,L*.63,0,L*.84);
    haze.addColorStop(0,'#ff9b36aa');haze.addColorStop(.52,'#ff581c4d');haze.addColorStop(1,'#ed310000');
    g.fillStyle=haze;g.fillRect(-1,-3,6,6);
    if(mech){
      // Layered fire tongues follow the same aperture as the hit cone.
      for(let j=0;j<4;j++){
        const n=L*[1,.94,.81,.56][j],k=[.353,.318,.255,.21][j];
        const grad=g.createLinearGradient(0,0,n,0);
        grad.addColorStop(0,'#ffffdf');grad.addColorStop(.53,['#ff6019bc','#ff8a22de','#ffbe31','#fff9ba'][j]);
        grad.addColorStop(1,['#fa321422','#ff520f70','#ff9e1477','#fff66055'][j]);
        g.beginPath();g.moveTo(0,0);
        g.quadraticCurveTo(.45*n,-n*k*.42,n*.75,-n*k*.77);
        for(let i=-8;i<=8;i++){
          const u=i/8,l=n*(.86+.085*Math.sin(t*15+i*4+j)+.04*Math.cos(i*3-t*16)-u*u*.11);
          g.quadraticCurveTo(l*.64,l*k*(u-.11)*.64,l,l*k*u)
        }
        g.quadraticCurveTo(.47*n,n*k*.43,0,0);
        g.fillStyle=grad;g.fill()
      }
      for(let i=0;i<34;i++){
        const u=(i*.618+t*(.97+i%5*.14))%1,dy=.35*Math.sin(i*13.1);
        g.globalAlpha=Math.sin(Math.PI*u);
        stroke(L*u,dy*L*u,L*u+.087,dy*(L*u+.087),i%2?'#ffe877':'#fffcd9',.017)
      }
      g.restore();return
    }
    // Serrated, advecting tongues travel out from the same nozzle as the hit test.
    for(let j=0;j<5;j++){
      const length=L*[1,.95,.85,.65,.38][j];
      const width=[.365,.31,.248,.17,.10][j];
      g.beginPath();g.moveTo(-.035,0);
      for(const sign of [-1,1]){
        for(let i=0;i<=22;i++){
          const u=sign===-1?i/22:1-i/22;
          const v=Math.sin(u*21-t*19+j+sign*4)*.14+Math.sin(u*53-t*33+sign)*.105;
          const r=.046+width*length*u*(.87+v);
          const k=u>.8?Math.pow((u-.8)/.2,2):0;
          g.lineTo(u*length*(1-.16*k),sign*r)
        }
        if(sign===-1){
          for(let i=-7;i<=7;i++){
            const f=i/8;
            g.lineTo(length*(.872+.075*Math.sin(12*i+t*18+j)+.077*(i%2===0?1:-1)-f*f*.06),f*width*length)
          }
        }
      }
      g.closePath();g.fillStyle=['#e93815a8','#ff5816ec','#ff9422','#ffdf52','#fffce1'][j];g.fill()
    }
    for(let i=0;i<37;i++){
      const u=(i*.618+t*(.95+i%5*.13))%1;
      const y=(.075+.39*u*L)*Math.sin(1.74*i+t*2);
      g.fillStyle=i%3?'#ffdb51':'#fff8c1';
      g.globalAlpha=Math.sin(Math.PI*u);
      g.fillRect(L*u,y,.032+i%4*.026,.012+i%3*.007)
    }
    g.restore()
  }

  function combo(t,armIndex,rush){
    if(rush)return {stab:0,slice:0,power:0};
    const jab=t%.42, sweep=t%.84;
    return {stab:armIndex===0?smooth(jab/.103)*(1-smooth((jab-.135)/.18)):0,
      slice:smooth((sweep-.12)/.26),power:armIndex===1?smooth(sweep/.12)*(1-smooth((sweep-.38)/.29)):0}
  }
  const rushPose=t=>smooth(t/.032)*(1-smooth((t-dashDuration)/.115));
  const mechPaths=new Map();
  function machine(ctx,x,y,h,dir,moving,clock,phase,armIndex,attack,aimAngle,aimDistance,mechAge,bagSide){
    const s=h/100,side=dir%2,back=dir===2,flip=dir>=2?-1:1;
    const active=!!attack,rush=attack?.kind==='rush',t=active?attack.age:0,beat=phase*tau,step=Math.sin(beat)*moving;
    const lift=1.65*Math.cos(beat*2)*moving+.7*Math.sin(clock*3);
    const c=combo(t,armIndex,rush);
    const du=active?Math.cos(aimAngle):1,dv=active?Math.sin(aimAngle):0;
    const angle=Math.atan2(dv,du*flip);
    const ready=armIndex===2?smooth(t/.11):0,turn=(a,b,k)=>a+k*Math.atan2(Math.sin(b-a),Math.cos(b-a));
    const ax=side?8:0;
    // The muzzle is calculated in the same frame for rendering and collision.
    // Aim in world space first. Mirroring the chassis must never invert the arm's height.
    const down=smooth((dv-.18)/.82),up=smooth(-dv);
    const reachX=du*(67+down*33-up*13);
    const mx=mix(17,reachX*flip,ready);
    const my=mix(-96+lift,-78-16*up+64*down+lift,ready);
    const range=active&&Number.isFinite(aimDistance)?Math.max(104,aimDistance/s):220;
    const ca=turn(-.32,Math.atan2(dv*range-my,du*flip*range-mx),ready);
    const elbowX=mix(-52,mix(reachX*.43-51*up,-74+30*du,down)*flip,ready);
    const elbowY=mix(-87+lift,-101+lift+down*66,ready);
    const edge={x:x+mx*s*flip,y:y+s*(my-53),tx:x+(mx+47*Math.cos(ca))*s*flip,ty:y+(my+47*Math.sin(ca)-53)*s,ux:Math.cos(ca)*flip,uy:Math.sin(ca)};
    // Reuse the rendered wrist transform for hit effects, including mirrored poses.
    function bladeEdge(big,hx,hy,rotation,stretch){
      const ux=Math.cos(rotation)*flip,uy=Math.sin(rotation);
      const x0=x+hx*s*flip,y0=y+(hy-53)*s,len=(big?92:64)*s*stretch;
      edge.x=x0;edge.y=y0;edge.ux=ux;edge.uy=uy;edge.tx=x0+ux*len;edge.ty=y0+uy*len;
    }
    const a=ctx,ink='#100f20',black='#212034',grey='#555065',gold='#ffbd27',amber='#ba5613',light='#fff199',lime='#baff45',white='#fffcd6';
    function at(x,y,rot,fn,k=1,l=1){a.save();a.translate(x,y);a.rotate(rot);a.scale(k,l);fn();a.restore()}
    function p(d,color,stroke=ink,w=2.3){
      let z=mechPaths.get(d);if(!z){z=new Path2D(d);mechPaths.set(d,z)}if(color){a.fillStyle=color;a.fill(z)}
      if(stroke){a.strokeStyle=stroke;a.lineWidth=w;a.stroke(z)}
    }
    function beam(x,y,X,Y,width,color){
      a.beginPath();a.moveTo(x,y);a.lineTo(X,Y);a.strokeStyle=color;a.lineWidth=width;a.stroke()
    }
    function nut(x,y,r,color=gold){
      at(x,y,0,()=>{p('M-10 0L-5 -8.66H5L10 0L5 8.66H-5Z',color);p('M-5 0L-2.5 -4H2.5L5 0L2.5 4H-2.5Z',black,null)},r/10,r/10)
    }
    function piston(x,y,X,Y,r){
      for(const [w,f] of [[r+4,ink],[r,grey],[r*.57,black],[r*.22,light]])beam(x,y,X,Y,w,f);
      nut(x,y,r*.72);nut(X,Y,r*.72)
    }
    function plate(){
      p('M-20 -7L-11 -17H10L21 -7L17 11L0 17L-18 10Z',gold);
      p('M-18 -7L-10 -15H9L16 -9H-8L-17 1Z',light,null);
      p('M-17 4L0 10L19 1L16 10L0 15L-17 9Z',amber,null);
      p('M-10 -3H11L6 3H-5Z',ink,null);beam(-5,-1,6,-1,2,lime)
    }
    function mount(){
      const X=elbowX,Y=elbowY;
      piston(-26,-35,X,Y,16);piston(X,Y,mx,my,14);
      at((-26+X)/2,(-35+Y)/2,-.43,()=>{p('M-10 -12H10V12H-10Z',amber);for(let i=-6;i<=6;i+=6)beam(-8,i,8,i,3,gold)},.84,.87);
      at(X,Y,0,()=>{nut(0,0,13);nut(0,0,7,'#ff6521')});
    }
    function gun(){
      at(mx,my,ca,()=>{
        p('M-11 -9L-5 -14H23L33 -8V8L23 14H-5L-11 9Z',gold);
        p('M-8 -9L-4 -12H23L27 -8H-5Z',light,null);
        p('M-7 5L20 6L29 3L22 12H-5Z',amber,null);
        p('M13 -8H43V8H13Z',grey);
        for(let j=16;j<39;j+=6)beam(j,-7,j,7,3,'#ff7026');
        p('M35 -12H47V12H35Z',black);beam(42,-9,42,9,4,'#ff8e21');beam(43,-8,43,8,1.6,white);
        nut(1,0,10,black);p('M-5 3L-4 -5L-1 -2L2 -8L6 2L3 6H-3Z','#ff7526',null);
        p('M-2 4L1 0L3 5Z',white,null)
      })
    }
    function leg(d){
      const advance=d*step,liftFoot=Math.max(0,d*Math.cos(beat))*moving;
      const footX=side?d*12+advance*20:d*(21-liftFoot*2);
      const footY=53-liftFoot*10+(side?0:advance*4);
      const kneeX=side?footX*.64+7+liftFoot*7:footX;
      const kneeY=footY-32-3*liftFoot;
      const slant=Math.atan2(kneeX-footX,footY-kneeY);
      a.save();
      if(side&&d<0)a.globalAlpha*=.85;
      piston(side?d*9:d*14,lift-3,kneeX,kneeY,17);
      at(footX,footY,slant,()=>{
        p('M-13 -32L-8 -39H9L14 -29L10 -7H-12Z',amber);
        p('M-10 -31H11L7 -11H-10Z',gold,null);
        p('M-10 -26L-4 -23L-6 -12H-10Z',light,null);
        p('M-6 -20L8 -23L7 -16L-6 -15Z',black,ink,1);
        beam(-3,-18,5,-20,1.6,light);
      },side?1:d);
      at(kneeX,kneeY,0,()=>{
        nut(0,0,14);nut(0,0,10,black);
        p('M-6 -3H6L3 2H-3Z',lime,null);
        beam(-6,-9,5,-9,2,light)
      },1,.84);
      at(footX,footY,side?advance*liftFoot*.3:0,()=>{
        p('M-15 -13L7 -17L20 -9V0H-16Z',black);
        p('M-14 -12L7 -15L19 -9V-5H-15Z',gold,ink,1.7);
        p('M-13 -11L7 -14L15 -10H-7Z',light,null);
        beam(-10,-2,13,-2,1.3,grey)
      },side?1:d);
      a.restore()
    }
    function body(){
      // A recessed seat, glass canopy and two physical control sticks.
      p('M-35 -44L-25 -72L0 -84L25 -72L35 -44L27 -9L14 6H-14L-27 -9Z',amber);
      p('M-33 -45L-23 -71L0 -82L23 -71L33 -45L24 -12H-24Z',gold,null);
      p('M-30 -54L-23 -71L0 -82L21 -72L0 -76L-19 -66Z',light,null);
      p('M-28 -42L-20 -67L0 -76L20 -67L28 -42L20 -17H-20Z','#101928');
      if(!back){
        p('M-24 -42L-17 -64L0 -72L17 -64L24 -42L17 -22H-17Z','#294257',null);
        at(ax*.6,0,0,()=>{
          p('M-12 -41L0 -45L12 -41L16 -18H-16Z','#f6f3ff');
          p('M-8 -41H8L0 -17Z',black,null);
          p('M-2 -38H2L1 -28H-1Z',gold,null);
          for(const d of [-1,1])at(0,0,0,()=>{
            beam(10,-37,14,-27,7,ink);beam(10,-37,14,-27,4,white);
            beam(14,-27,18,-32,5,black);beam(18,-26,18,-35,3,ink);
            nut(17,-31,4,lime)
          },d)
        });
        at(ax,-52+Math.sin(clock*3)*.42,0,()=>Hex.draw(a,0,0,105,side?1:0,clock,0,0,null,0,3,false,false,true),1.21,1.21);
        p('M-25 -43L-18 -65L0 -73L9 -68L-22 -33Z','#c0ffff18',null);
        p('M-24 -49L-18 -65L-6 -70M16 -65L21 -54',null,'#bdffff',1.6)
      }else{
        for(const d of [-1,1])at(0,0,0,()=>{
          p('M3 -62L13 -66L22 -55V-24L13 -19L3 -25Z',grey);
          p('M5 -60L13 -63L19 -54V-27L12 -23L5 -27Z',amber,null);
          for(let j=0;j<5;j++)beam(7,-53+j*6,18,-55+j*6,3,ink)
        },d);
        nut(0,-40,13,black);nut(0,-40,9,'#ff7426')
      }
      p('M-31 -26L-11 -19L0 -22L11 -19L31 -26L22 -5L0 6L-22 -5Z',gold);
      p('M-28 -23L0 -14L28 -23L22 -16L0 -8L-22 -16Z',light,null);
      p('M-22 -12L0 -5L22 -12L20 -6L0 4L-20 -6Z',amber,null);
      nut(0,-10,14,ink);nut(0,-10,11,black);
      p('M4 -15H-4V-10H4V-5H-4M0 -18V-2',null,lime,2.2)
    }
    function blade(big){

      p('M-18 -4H10V4H-18Z',black);nut(-18,0,5);
      at(10,0,0,()=>{
        if(big){
          p('M0 -8L12 -14H58L82 0L58 14H12L0 8Z',gold);
          p('M2 -6L14 -12H58L78 0L55 -5H12Z',white,null);
          p('M4 0H77L57 12H13Z',amber,null);
          p('M14 0L22 -3H57L67 0L22 3Z',light,null)
        }else{
          p('M0 -7H36L54 0L36 7H0Z',lime);
          p('M2 -5H35L50 0H2Z',white,null);
          p('M2 0H47L34 5H2Z','#68bd31',null)
        }
        p('M-5 -15L8 -21L2 -7V7L8 21L-5 15L-9 0Z',gold);
        nut(0,0,8,big?light:lime)
      })
    }
    // Side elevation. Local +X is forward, irrespective of the cursor.
    function sideLeg(near){
      // Half a stride in contact with the floor. The other leg is on its return stroke.
      const phaseLeg=(phase+(near?0:.5))%1, travel=phaseLeg*2;
      const rise=travel<=1?0:Math.sin((travel-1)*Math.PI);
      const sweep=travel<=1?1-2*travel:2*smooth(travel-1)-1;
      const stride=50*moveSpeed/walkCadence;
      const heel=mix(near?-17:16,stride*sweep,moving);
      const floor=near?53:51, footY=floor-12*rise*moving;
      const kneeX=heel*.54+9+7*rise*moving,kneeY=footY-29-4*rise*moving;
      const shoeRoll=rise*moving*(1.45-travel)*.65;
      const hip=near?-8:5;
      const top=near?gold:'#b46720',edgeLight=near?light:'#ebac48';
      const joint=(x1,y1,x2,y2,r)=>{
        beam(x1,y1,x2,y2,r+4,ink);beam(x1,y1,x2,y2,r,near?grey:black);
        beam(x1,y1,x2,y2,r*.42,near?'#938da0':grey)
      };
      joint(hip,lift-5,kneeX,kneeY,17);
      joint(kneeX,kneeY,heel,footY-8,13);
      const shankAngle=Math.atan2(kneeX-heel,footY-8-kneeY);
      at(heel,footY-8,shankAngle,()=>{
        p('M-12 -21L-5 -25L11 -20L8 -1H-12Z',top);
        p('M-11 -17L-5 -19L-7 -3H-11Z',near?amber:'#753e25',null);
        p('M2 -18L9 -19L6 -3H2Z',edgeLight,null);
        beam(-7,-10,0,-10,2,black);beam(-7,-6,0,-6,2,black)
      });
      at(kneeX,kneeY,0,()=>{
        p('M-12 -4L-4 -12H9L15 -3L9 9H-5L-12 4Z',top);
        p('M-9 -4L-3 -10H8L10 -7H-2Z',edgeLight,null);
        nut(0,0,8,near?grey:black);
        beam(9,-3,10,2,2.6,near?lime:amber)
      });
      at(heel,footY,shoeRoll,()=>{
        p('M-15 -13L-5 -18L7 -15L12 -10L22 -7V0H-15Z',black);
        p('M-13 -12L-4 -15L11 -9L20 -7L20 -4H-13Z',top,ink,1.35);
        p('M-10 -11L-4 -13L15 -7H6Z',edgeLight,null);
        beam(-12,-2,19,-2,1.5,near?grey:'#353344')
      })
    }
    function cabSide(){
      // Counterweight, engine and recessed bucket seat.
      p('M-43 -53L-33 -61L-15 -58V-10L-30 -6L-43 -17Z',black);
      p('M-44 -52L-36 -60L-28 -57L-32 -18L-42 -23Z',amber);
      for(let i=0;i<3;i++)beam(-41,-46+i*6,-34,-49+i*6,3,ink);
      p('M-35 -38L-22 -73L-3 -81L23 -73L38 -50L41 -24L27 -3L8 4H-18L-34 -9Z',gold);
      p('M-30 -45L-20 -71L-3 -79L21 -71L31 -57L16 -67L-4 -72L-17 -66Z',light,null);
      p('M-25 -44L-16 -66L-2 -74L19 -68L33 -49L35 -28L22 -15H-20Z','#111729');
      p('M-21 -44L-14 -64L-2 -71L17 -65L30 -48L31 -29L21 -20H-16Z','#294458',null);
      p('M-18 -57L-9 -60L-4 -37L13 -28L12 -19H-16Z',grey,ink,2);
      p('M-7 -42L6 -45L14 -31L23 -28L21 -18L-3 -19Z','#fbf5eb',ink,1.8);
      p('M4 -43L9 -40L14 -28L10 -29Z',black,null);
      beam(22,-24,26,-37,3.7,ink);
      beam(1,-36,8,-26,8,ink);beam(1,-36,8,-26,4.5,white);
      beam(8,-26,23,-33,7,ink);beam(8,-26,23,-33,3.5,grey);
      nut(23,-33,4.5,lime);
      at(8,-53+.45*Math.sin(clock*3),0,()=>Hex.draw(a,0,0,105,1,clock,0,0,null,0,3,false,false,true),1.26,1.26);
      p('M-18 -54L-12 -63L-2 -70L14 -65L-5 -38Z','#adf4ff22',null);
      p('M19 -64L30 -48L31 -41M-14 -62L-3 -69',null,'#b4f4ff',1.6);
      // A projecting prow leaves room for the hands on the controls.
      p('M-29 -25L-8 -20L17 -22L37 -36L45 -27L36 -8L14 4H-17L-31 -8Z',amber);
      p('M-24 -21L-9 -17L18 -20L37 -33L43 -26L32 -13L2 -5L-21 -9Z',gold,null);
      p('M14 -18L36 -31L41 -26L35 -26L22 -18Z',light,null);
      p('M24 -14L42 -23L36 -12L23 -8Z',black,ink,1.5);
      beam(29,-13,37,-17,2.3,lime);
      p('M-21 -5L8 -1L23 -6L14 5H-17Z',black);
      beam(-9,0,8,2,2,grey)
    }
    function sideArm(big,near){
      const selected=armIndex===(big?1:0);
      const use=active&&selected;
      const f=use?(rush?rushPose(t):big?c.power:smooth(t/.09)):0;
      const rot=big?angle+(c.slice-.5)*3.55:angle;
      const sx=near?-19:17,sy=(near?-34:-38)+lift;
      // The far grip stays high. The near forearm lies along the lower edge of the cab.
      const tucked=active&&!selected?smooth(t/.12):0;
      const sway=step*(near?1:-1);
      const homeX=(bagSide&&!near?-24:near?37:64)+sway*2;
      const homeY=(bagSide&&!near?-2:near?2:-34)+lift+sway*1.5+(near?14:-5)*tucked;
      const grip=big?99:64+65*c.stab;
      const hx=mix(homeX,Math.cos(rot)*grip,f),hy=mix(homeY,Math.sin(rot)*grip,f);
      const rest=(bagSide&&!near?-3.04:near?-.13:-1.03)+(near?.22:-.13)*tucked+.038*sway;
      const rotation=turn(rest,rot,f);
      const stretch=mix(selected?1:.78-tucked*.26,big?1.30:1.82,big?c.power:c.stab);
      if(selected)bladeEdge(big,hx,hy,rotation,stretch);
      if(!a||(near&&bagSide))return;
      // Keep the pilot readable during overhead cuts and reverse wind-up.
      a.save();
      if(near&&use){
        a.beginPath();a.rect(-325,-325,650,650);
        a.moveTo(-7,-62+lift);a.lineTo(0,-73+lift);a.lineTo(20,-67+lift);
        a.lineTo(31,-49+lift);a.lineTo(27,-40+lift);a.lineTo(0,-38+lift);
        a.closePath();a.clip('evenodd')
      }
      const ex=mix(near?-9:47,sx*.56+hx*.44+Math.sin(rot)*11,f);
      const ey=mix((near?7:-12)+lift,(sy+hy)*.5+16,f);
      const fore=Math.atan2(hy-ey,hx-ex),len=Math.hypot(hx-ex,hy-ey);
      const shell=near?gold:'#db891c',shine=near?light:'#ffcd64';
      function link(x1,y1,x2,y2,r){
        beam(x1,y1,x2,y2,r+4,ink);beam(x1,y1,x2,y2,r,grey);
        beam(x1,y1,x2,y2,r*.59,black);beam(x1,y1,x2,y2,2.2,shine)
      }
      link(sx,sy,ex,ey,16);link(ex,ey,hx,hy,12);
      at(ex,ey,fore,()=>{
        for(let i=30;i<len-9;i+=13){beam(i,-6,i,6,6,ink);beam(i,-5,i,5,3,shell)}
        if(len>19)at(0,0,0,()=>{
          p('M4 -10L22 -11L31 -6V7L19 11L4 8Z',shell);
          p('M8 -8L21 -9L27 -5L7 -4Z',shine,null);
          p('M6 4L28 2L21 8L6 7Z',amber,null);
          beam(15,-1,23,-1,3,ink)
        },Math.min(1,(len-6)/31),1);
        nut(0,0,12,near?grey:amber);nut(0,0,7,selected?lime:shell)
      });
      at(hx,hy,rotation,()=>{
        at(0,0,0,()=>blade(big),stretch,selected?1:.84);
        p('M-12 -8H-1L5 -4V6L0 9H-11L-15 3Z',black);
        beam(-10,-6,-10,6,2,grey);beam(-5,-6,-5,6,2,grey)
      });
      a.restore();
      if(near)at(sx,sy,-.09,()=>{
        p('M-19 -8L-9 -19H9L19 -10L17 9L5 17H-11L-20 4Z',amber);
        p('M-18 -7L-8 -17H8L17 -9L13 6L2 12H-10L-18 2Z',gold,null);
        p('M-16 -7L-8 -16H8L13 -11H-6Z',light,null);
        nut(0,0,13,black);
        at(0,0,0,()=>p('M4 -5H-4V0H4V5H-4M0 -8V8',null,lime,2.1),flip,1)
      })
    }
    // Rotate the weapon carriage separately from the pilot and legs.
    const aiming=active&&armIndex<2;
    const yaw=aiming&&Math.abs(du)>.18?1:0;
    const gunSide=(du*flip<0?-1:1)*(armIndex===0?-1:1);
    function hand(big){
      const d=big?1:-1,selected=armIndex===(big?1:0);
      const mountSide=d*mix(1,gunSide,yaw);
      const sx=(side?34:44)*mountSide,sy=(side?-34:-43)+lift;
      const f=rush&&selected?rushPose(t):big?c.power:armIndex===0?smooth(t/.09):0,rot=big?angle+(c.slice-.5)*3.55:angle;
      const len=big?99:64+65*c.stab;
      const parked=active&&!selected?smooth(t/.14):0;
      const hx=mix(mountSide*(side?58:67),Math.cos(rot)*len,f);
      const hy=mix((side?(big?-6:7):2)+lift+step*d*2.1-parked*6,Math.sin(rot)*len,f);
      const rest=-Math.PI/2+mountSide*(big?.68:.85)+step*d*.04;
      const rotation=turn(rest,rot,f);
      const stretch=mix(selected?1:.76-.24*parked,big?1.30:1.82,big?c.power:c.stab);
      if(selected)bladeEdge(big,hx,hy,rotation,stretch);
      if(!a||d*flip===bagSide)return;
      const crossing=sx*hx<0&&Math.abs(hx)>35;
      const ex=mix(mountSide*(side?42:52),sx*.54+hx*.46+Math.sin(rot)*d*12,f);
      const ey=mix(-4+lift,(sy+hy)*.5+17,f);
      if(crossing&&f>.35){
        // Run the long link behind the capsule, keeping the gauntlet in front.
        a.save();a.beginPath();a.rect(-320,-320,640,640);
        a.moveTo(-29,-43+lift);a.lineTo(-20,-68+lift);a.lineTo(0,-78+lift);a.lineTo(20,-68+lift);
        a.lineTo(29,-43+lift);a.lineTo(24,-13+lift);a.lineTo(0,4+lift);a.lineTo(-24,-13+lift);a.closePath();a.clip('evenodd')
      }
      piston(sx,sy,ex,ey,17);piston(ex,ey,hx,hy,14);
      const ext=Math.hypot(hx-ex,hy-ey);
      if(ext>30)at(ex,ey,Math.atan2(hy-ey,hx-ex),()=>{
        for(let z=10;z<ext-12;z+=14){beam(z,-7,z,7,7,ink);beam(z,-6,z,6,4,amber);beam(z,-6,z,0,3,light)}
      });
      at(ex,ey,Math.atan2(hy-ey,hx-ex),()=>{
        nut(0,0,12,amber);nut(0,0,8,black);beam(-3,0,3,0,2,selected?lime:grey);
        if(ext>25){
          p('M7 -10H21L26 -5V5L21 10H7Z',gold);
          beam(9,-6,20,-6,2,light);beam(12,2,19,2,3,black)
        }
      });
      if(crossing&&f>.35)a.restore();
      at(hx,hy,rotation,()=>{
        p('M-22 -7H-9V7H-22L-25 0Z',grey,ink,1.6);
        beam(-18,-6,-18,6,3,gold);
        at(0,0,0,()=>blade(big),stretch,selected?1:.82);p('M-12 -9H0L5 -4V6L-1 10H-11Z',black);
        for(let j=-7;j<=0;j+=4)beam(j,-6,j,5,2,grey)
      });
      at(sx,sy,d*.11,()=>{
        plate();
        p('M-19 -8L-12 -20H10L19 -11L8 -14H-10Z',white,ink,1.45);
        for(let j=-1;j<=1;j++)beam(j*4-1,7,j*4+1,7,1.5,ink)
      },side?.86:.96,side?.81:.94)
    }
    if(!a){
      if(armIndex<2){
        const big=armIndex===1;
        if(side)sideArm(big,big===(dir===3));else hand(big);
      }
      return edge;
    }
    a.save();a.translate(x,y-53*s);a.scale(s*flip,s);a.lineJoin='round';a.lineCap='round';
    if(mechAge>=0 && mechAge<.56){
      const q=mechAge/.56;
      a.save();a.globalAlpha=1-q;
      for(let j=0;j<10;j++){
        const k=j*tau/10+q*.48;
        at(93*Math.cos(k),-6+74*Math.sin(k)-q*46,k,()=>nut(0,0,9*(1-q)+1,light))
      }
      at(0,46,0,()=>{p('M-90 0L-45 -65H45L90 0L45 65H-45Z','#ffcf3040',light,3)},.6+q,.22+q*.3);
      a.restore()
    }
    a.fillStyle='#07081583';a.beginPath();a.ellipse(0,53,49,6,0,0,tau);a.fill();
    mount();
    if(!ready)gun();
    if(side){
      const nearSword=dir===3;
      sideLeg(false);
      sideArm(!nearSword,false);
      sideLeg(true);
      at(0,lift,0,cabSide);
      sideArm(nearSword,true);
    }else{
      leg(-1);leg(1);
      if(back&&!(active&&armIndex===0))hand(false);
      at(0,lift,0,body);
      if(!back&&!(active&&armIndex===0))hand(false);
      hand(true);
      if(active&&armIndex===0)hand(false);
      if(active&&armIndex<2&&Math.sin(angle)<-.15){
        // The pilot stays behind glass even when a piston reaches across the chassis.
        a.save();a.beginPath();a.moveTo(-26,-43+lift);a.lineTo(-20,-68+lift);a.lineTo(0,-77+lift);a.lineTo(20,-68+lift);a.lineTo(26,-43+lift);a.lineTo(20,-28+lift);a.lineTo(-20,-28+lift);a.closePath();a.clip();at(0,lift,0,body);a.restore()
      }
    }
    if(ready&&down>.5){a.save();a.globalAlpha*=smooth((down-.5)*4)*ready;piston(elbowX,elbowY,mx,my,14);nut(elbowX,elbowY,12);a.restore()}
    if(ready)gun();
    a.restore();return edge
  }

  // All distances are canvas units. Direction: front, right, back, left.
  // Passing null for ctx computes the weapon tip without drawing anything.
  function draw(ctx,x,feetY,height,dir,time,run,phase,level,weaponIndex,mech,attack,aimAngle,aimDistance,mechAge,slam) {
    const angle=attack?.angle ?? aimAngle ?? 0;
    const bagSide=slam && slam.age<.42 ? slam.side : 0;
    if(mech) return machine(ctx,x,feetY,height,dir,attack?.kind==='rush'?0:run,
                            time,phase,weaponIndex,attack,angle,aimDistance,mechAge,bagSide);
    const action=pose(attack,angle);
    return Hex.draw(ctx,x,feetY,height,dir,time,run*(1-(action?.drive||0)),phase,
                    action,0,level,weaponIndex===1,weaponIndex===2,false,bagSide);
  }

  function atDesk(g,time,level,watch){
    Hex.draw(g,0,0,105,0,time,0,0,{atDesk:true,watch},0,level)
  }
  return {draw,blaze,attackView,atDesk,stride:moveSpeed/walkCadence};
})();
