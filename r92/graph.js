// Orthogonal floor generator. Draw a random connected set of fights, then
// attach the three destinations to free edges. Backtrack instead of forcing
// an overlap or using a stock map if the last shop entrance will not fit.
const floorGraph92=(()=>{
 const dirs={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
 const opposite={n:'s',s:'n',w:'e',e:'w'};
 function create(level,zone,rng=Math.random){
  const need=level===6?4:3;
  const nodes=[];
  function mix(a){
   for(let i=a.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [a[i],a[j]]=[a[j],a[i]]
   }
   return a
  }
  function put(type,x,y,parent,side){
   const node={id:nodes.length,type,x,y,links:{},depth:parent?parent.depth+1:0,seen:false,clear:false};
   if(parent){
    parent.links[side]=node.id;
    node.links[opposite[side]]=parent.id
   }
   nodes.push(node);return node
  }
  put('start',0,0);
  const leaves=mix(['shop','special',level===6?'boss':'exit']);
  function grow(){
   if(nodes.length===need+4)return true;
   const type=nodes.length<=need?'fight':leaves[nodes.length-need-1];
   const fights=nodes.filter(n=>n.type==='fight');
   if(fights.length===need&&type===leaves[0]){
    if(fights.every(n=>n.y===fights[0].y)||fights.every(n=>n.x===fights[0].x))return false
   }
   const farthest=Math.max(0,...fights.map(n=>n.depth));
   const candidates=[];
   for(const node of (fights.length?fights:nodes)){
    if((type==='boss'||type==='exit')&&node.depth!==farthest)continue;
    for(const side in dirs){
     const [dx,dy]=dirs[side];
     if(side in node.links||type==='shop'&&dy)continue;
     const x=node.x+dx,y=node.y+dy;
     // Neighbouring rooms can share a wall without having a passage.
     if(nodes.some(p=>p.x===x&&p.y===y))continue;
     if(nodes.some(p=>Math.abs(p.x-x)>4||Math.abs(p.y-y)>4))continue;
     candidates.push({node,side,x,y})
    }
   }
   for(const {node,side,x,y} of mix(candidates)){
    put(type,x,y,node,side);
    if(grow())return true;
    nodes.pop();delete node.links[side]
   }
   return false
  }
  if(!grow())throw Error('Не удалось построить уровень');
  const left=Math.min(...nodes.map(n=>n.x)),top=Math.min(...nodes.map(n=>n.y));
  const goal=nodes.find(n=>n.type==='exit'||n.type==='boss');
  const finalFight=nodes[Object.values(goal.links)[0]];
  let slot=0;
  for(const n of nodes){
   n.x-=left;n.y-=top;
   if(n.type==='fight'){
    n.slot=n===finalFight?need-1:slot++;
    n.mini=n.slot===2&&level===(zone===3?3:2)
   }
   if(n.type==='special')n.bonus=rng()<.5?'loot':'elite'
  }
  return {nodes,need,level,done:0,here:0}
 }
 return {dirs,opposite,create}
})();
