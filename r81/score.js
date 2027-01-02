// Stream the long tracks through one media element. Only the active one is
// fetched. Using the game's gain graph keeps the music slider working on iOS.
const teslaScore=(()=>{
 const tracks={
  talk:['r80/Tesla_dialogue.m4a',.60],
  fight:['r80/Mecha_Machines.m4a',.275],
  final:['r80/Mecha_Machines_Finale.m4a',.26]
 };
 const player=new Audio();
 let current='',failed=false,blocked=false,primed=false,serial=0;
 let gain=null,level=-1,releaseUntil=0;
 function ramp(target,seconds){
  const now=AC.currentTime;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(gain.value,now);
  gain.linearRampToValueAtTime(target,now+seconds)
 }
 player.addEventListener('playing',()=>{
  if(current==='talk'&&gain&&!releaseUntil&&level>0)ramp(level,.24)
 });
 function fail(){
  if(!current||failed)return;
  failed=true;
  if(current==='talk')startWinter();
 }
 player.addEventListener('error',fail);
 function unlock(){
  if(blocked){blocked=false;sync()}
  if(primed||current)return;
  primed=true;
  // Five milliseconds of silence unlock this same element on the first input.
  player.src='data:audio/wav;base64,UklGRkwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
  player.play().catch(()=>{});
 }
 function play(){
  const id=++serial;
  player.play().catch(err=>{
   if(id!==serial||err.name==='AbortError')return;
   if(err.name==='NotAllowedError')blocked=true;
   else fail();
  })
 }
 function hold(){
  if(!player.paused){serial++;player.pause()}
 }
 function select(next){
  const wasTalk=current==='talk';
  if(gain)gain.cancelScheduledValues(AC.currentTime);
  releaseUntil=0;
  hold();serial++;blocked=failed=false;level=-1;current=next;
  if(wasTalk&&room?.kind==='workshop')startWinter();
  if(!next){
   player.removeAttribute('src');player.load();return
  }
  if(next==='talk')stopWinter();
  if(AC&&!gain&&AC.createMediaElementSource){
   try{
    const bus=AC.createGain();
    AC.createMediaElementSource(player).connect(bus);
    bus.connect(AC.destination);gain=bus.gain
   }catch{/* Fall back to the element's own volume control. */}
  }
  player.loop=true;player.preload='auto';
  player.src=embeddedMusic(tracks[next][0]);
 }
 function sync(){
  const mech=room?.mech;
  if(!current&&!mech&&state!=='journal')return;
  const combat=mech&&!P.dead&&(state==='run'||paused&&(state==='settings'||state==='controls'))
   &&mech.scene?.kind!=='victory'&&mech.remaining>0;
  const next=questDesk.talking?'talk':combat?(mech.index===7?'final':'fight'):'';
  // Let the last syllable fade over the visual transition. The game and
  // cutscene keep running, and reopening the channel cancels the fade.
  if(current==='talk'&&gain){
   if(next!=='talk'&&!player.paused&&!failed&&!document.hidden&&!paused&&!muted&&level>0&&AC.state==='running'){
    if(!releaseUntil){releaseUntil=AC.currentTime+.18;ramp(0,.17)}
    if(AC.currentTime<releaseUntil)return
   }else if(releaseUntil&&next==='talk'){
    releaseUntil=0;ramp(level,.12)
   }
  }
  if(current!==next)select(next);
  if(!current||failed)return;
  const volume=muted?0:tracks[current][1]*audioVolume('musicVolume');
  if(level!==volume){
   if(gain){
    if(level<0)gain.value=current==='talk'?0:volume;
    else ramp(volume,.05);
   }else player.volume=volume;
   level=volume
  }
  // Load during the intro or awakening. Other cutscenes suspend the same
  // recording, so a transfer, parry or skip never restarts its first bar.
  if(document.hidden||paused||!volume||combat&&(mech.cinematic||room.bossCard))hold();
  else if(player.paused&&!blocked)play()
 }
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',hold);
 return {sync,unlock,get failed(){return failed}}
})();
