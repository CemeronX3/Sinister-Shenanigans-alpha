// Floor installations use the same local origin as the interaction and arrival points.
const routeStation92=(()=>{
 const ink='#090f22',steel='#415175',mint='#99ffd6',ice='#9beaff';
 function draw(g,n,plan,near){
  const {p,r,grad,glow,pair}=deckKit(g);
  const spawn=n.type==='start',exit=n.type==='exit',tone=spawn?ice:exit?mint:'#e1a3ff';
  const t=time,pulse=.5+.5*Math.sin(t*4);
  function stencil(s,x,y,size,color){
   g.font=size+'px '+FD;g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y)
  }
  g.save();g.translate(480,MIDY);g.lineJoin='round';
  // Recessed maintenance strips and corner markers around the landing area.
  pair(()=>{
   for(const sy of [-1,1]){
    g.save();g.scale(1,sy);
    p('M172 85V103L150 117H105M179 86V108L165 117',null,'#d7e9ff36',2);
    p('M179 113H204L221 123H395V164M395 178V197H328',null,'#d7e9ff29',1.5);
    r(349,121,18,4,tone+'5b');
    for(let i=0;i<3;i++)r(375+i*6,121,3,4,'#e1e9ff75');
    g.translate(275,158);
    p('M-65 -13H58L65 -6V13H-58L-65 6Z','#1419299a','#abbcda48',1.5);
    for(let i=0;i<19;i++){r(-55+i*6,-8,3,16,'#090e2499');r(-54+i*6,-8,1,16,'#91a7cd3f')}
    r(58,-5,2,10,tone+'9a');r(-61,-5,2,10,tone+'9a');g.restore()
   }
  });
  if(spawn){
   const [dx,dy]=floorGraph92.dirs[Object.keys(n.links)[0]];
   const start=dx?159:100,len=dx?231:96;
   g.save();g.rotate(Math.atan2(dy,dx));g.translate(start,0);
   for(const sy of [-1,1]){
    r(-7,sy*25,len+9,1.3,'#b1e6ff55');
    for(let x=0;x<len;x+=24)r(x,sy*30,12,2,'#b1e6ff5e')
   }
   for(let x=10;x<len-6;x+=24){
    g.save();g.translate(x,0);
    g.globalAlpha*=.35+.6*Math.pow(.5+.5*Math.cos(t*4-x*.036),2);
    p('M-5 -13H2L12 0 2 13H-5L5 0Z',ice,'#111a37',1.3);g.restore()
   }
   g.restore()
  }
  g.save();g.translate(0,12);if(!exit&&!spawn)g.scale(.73,.85);
  glow(0,14,188,104,'#03081ad9');
  p('M-141 -23L-82 -58H82L141 -23V41L80 78H-80L-141 41Z',grad(20,57,'#27354f','#111830','#303956'),ink,4);
  p('M-141 -27L-82 -64H82L141 -27V26L80 64H-80L-141 26Z',grad(-65,125,'#8797b5','#485e7e','#263552','#4c5c7d'),ink,3);
  p('M-136 -25L-80 -60H80L136 -25M-135 24L-79 59H79L135 24',null,'#bdd6f8',1.7);
  p('M-124 -23L-74 -53H74L124 -23V22L74 53H-74L-124 22Z','#11182c',ink,2);
  p('M-114 -20L-70 -47H70L114 -20V19L70 47H-70L-114 19Z',grad(-48,96,'#52668c','#2d4161','#25304b'),'#657598',2);
  pair(()=>{
   p('M21 -45L55 -22V22L21 45M89 -33L67 -19V19L89 33M72 0H112',null,'#0e1e35',2);
   p('M26 -45L58 -23V22L26 45M69 -17V-4H111',null,'#a4b9d438',1.4);
   p('M76 -55L119 -28M76 55L119 28',null,tone,3);
   p('M95 62L134 38',null,tone,2.4);
   p('M120 -23H139L145 -17V18L139 23H120L113 17V-16Z',grad(-24,47,'#7788a0','#384966','#212a44'),ink,2.5);
   r(121,-16,16,32,ink);
   for(let i=-12;i<=12;i+=6)r(123,i,12,2,'#5c7195');
   r(115,-11,2,22,tone);r(140,-7,2,14,tone);
   for(const sy of [-1,1]){
    r(15,sy*56-2,49,4,ink);r(16,sy*56-1,47,2,tone);
    for(let i=0;i<4;i++){r(72+i*12,sy*(59-i*7)-1,3,3,ink);r(73+i*12,sy*(59-i*7)-1,2,1,'#aabbcb')}
   }
   r(44,66,34,8,ink);
   for(let i=0;i<4;i++){g.save();g.translate(47+i*8,67);p('M0 0H4L1 6H-3Z','#f3ac52');g.restore()}
   glow(42,57,51,13,tone+'68')
  });
  p('M-41 62H41L34 77H-34Z','#141b31',ink,2);r(-29,67,58,4,tone);
  glow(0,70,54,10,tone+'5a');
  if(spawn){
   pair(()=>{p('M29 -13L40 0 29 13M37 -13L48 0 37 13',null,'#a6edffad',3)});
   stencil('0'+plan.level,0,33,16,'#bcdeffb8')
  }
  g.restore();
  if(exit)gate();else if(!spawn)chest();
  g.restore();
  function gate(){
   g.save();g.translate(0,-13);
   glow(0,-47,170,152,'#081225c0');
   p('M-107 8V-100L-72 -143H72L107 -100V8Z',grad(-144,142,'#838fae','#354869','#202844'),ink,5);
   p('M-103 -84V-99L-70 -139H70L103 -99V-84',null,'#c4ddf8',2);
   p('M-86 4V-91L-59 -122H59L86 -91V4Z','#0a1525',ink,4);
   r(-59,-105,118,101,grad(-105,101,'#091626','#10313d','#296256'));
   for(let i=0;i<7;i++)r(-59,-4-i*5,118,2,'#83fad651');
   pair(()=>{
    p('M75 -113L96 -89V-46H81V-86L65 -104Z','#273b56',ink,2);
    p('M70 -111L94 -87V-49',null,mint,3);
    p('M83 -62H107L114 -54V9H78V-55Z',grad(-62,73,'#697ea0','#344568','#25324d'),ink,3);
    r(87,-53,18,37,ink);r(92,-49,7,29,mint);glow(96,-34,18,42,'#5cffc463');
    r(84,-9,24,4,'#12182c');r(84,-4,24,2,'#758ca2');
    p('M77 2H112L119 13V18H68V12Z',steel,ink,3);r(76,8,35,3,'#8294bb');
    g.save();g.translate(near?19:0,0);
    p('M14 -100H46L59 -85V-3H14L3 -15V-89Z',grad(-100,96,'#607594','#3a496d','#1b243e'),ink,3);
    p('M18 -91H42L51 -81V-64H19ZM18 -30H50V-10H23L18 -16Z','#263651','#18213a',2);
    p('M11 -86V-18L17 -12',null,mint,2.5);
    p('M37 -58L47 -47 37 -36M25 -58L35 -47 25 -36',null,near?mint:'#718da9',5);
    g.restore()
   });
   p('M-59 -151H59L77 -130 62 -107H-62L-77 -130Z',grad(-151,43,'#8596b2','#485778','#24304c'),ink,4);
   p('M-57 -144H57L68 -130 57 -115H-57L-68 -130Z','#101b33',ink,2);
   stencil('ШЛЮЗ   0'+(plan.level+1),0,-129,17,'#e1ffff');
   for(let i=0;i<plan.need;i++){
    const x=(i-(plan.need-1)*.5)*29;
    r(x-13,-110,26,10,ink);r(x-10,-108,20,5,i<plan.done?mint:'#283752');
    if(i<plan.done)glow(x,-106,20,11,'#6cffc27d')
   }
   glow(0,-4,80,27,near?'#80ffb579':'#80ffb532');
   for(let i=0;i<2;i++){g.save();g.translate(0,32+12*i-pulse*2);p('M-19 0L0 -8 19 0',null,mint,3);g.restore()}
   g.restore()
  }
  function chest(){
   const open=n.claimed?Math.min(1,(t-n.opened)*4):0;
   const gold='#ffce6d';
   g.save();g.translate(0,3);
   glow(0,-8,94,34,'#0a0a23dd');
   if(!n.claimed){
    glow(0,-42,90,84,near?'#ffcd6c8c':'#d684ff83');
    for(let i=0;i<9;i++){
     const y=(t*.53+i*.63)%1;
     g.save();g.translate(Math.sin(39*i+1)*65,-10-y*91);g.globalAlpha*=Math.sin(y*Math.PI);
     p('M0 -6L1 -1 4 0 1 1 0 6 -1 1 -4 0 -1 -1Z',i%2?tone:gold);g.restore()
    }
   }
   g.save();g.translate(0,-open*23);
   p('M-54 -30V-55L-41 -69H41L54 -55V-30Z',grad(-69,38,'#b594f0','#685392','#332252'),ink,4);
   p('M-46 -54L-38 -63H38L46 -54Z','#dec5ff');
   r(-48,-53,96,18,'#382459');
   pair(()=>{p('M30 -68H40L49 -56V-33H35V-55Z',grad(-68,35,'#fff2ac','#e9a23c','#7b3b33'),ink,2);r(37,-54,9,2,'#fff4be')});
   g.restore();
   if(open){
    p('M-53 -35L-45 -56H45L53 -35Z','#17132c','#a080ce',3);
    if(open<1)glow(0,-56,112,105,'#fff1c8b7')
   }
   p('M-54 -36H54V-5L44 6H-44L-54 -5Z',grad(-36,42,'#875eb5','#503570','#231835'),ink,4);
   r(-52,-36,104,6,n.claimed?'#967c9f':gold);r(-51,-35,102,2,n.claimed?'#c5b3cf':'#fff9ce');
   pair(()=>{
    p('M32 -27H52V-6L43 4H31Z',grad(-26,30,'#ffde87','#c07737','#7d4532'),ink,2);
    r(37,-21,8,7,'#723d36');r(39,-20,4,3,'#fff5b4');
    p('M15 -22L24 -14 15 -7',null,'#b98af2',3)
   });
   p('M-15 -41H15V-23L0 -10 -15 -23Z',n.claimed?steel:gold,ink,3);
   p('M0 -39L10 -29 0 -18 -10 -29Z',n.claimed?'#211b3c':'#c182ff',ink,2);
   if(!n.claimed){p('M0 -36L3 -31 0 -23 -6 -29Z','#fff6ff');glow(0,-28,28,30,'#fff9ff55')}
   g.restore()
  }
 }
 return {draw}
})();
