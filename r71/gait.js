// A phase in radians per full left/right cycle. Keep movement input separate
// from the visual stride: some boss attacks check P.moving even against walls.
function advanceStride(dt, moving, travel = 1, baseRate = 11, hero = P) {
  let rate = baseRate;
  if (hero.kind === 'warden' || hero.kind === 'tenn' || hero.kind === 'void' || hero.kind === 'senton'||hero.kind==='cain') {
    const stepping = moving && travel > .001;
    const warden = hero.kind === 'warden';
    const mage = hero.kind === 'void';
    const sent = hero.kind === 'senton';
    const key = hero.kind==='cain'?'hzStride':sent ? 'sentStride' : warden ? 'wardenWeight' : mage ? 'voidStride' : 'tennStride';
    hero[key] = clamp((hero[key] || 0) + dt * (stepping ? 11 : -8), 0, 1);
    if (!stepping) return;
    // Dashes and the powered sprint already advance the phase in their own updates.
    if (!baseRate) return;
    const cadence = hero.kind==='cain'?(hero.ult?7.67:12.9):sent ? (hero.ult ? 7.67 : 10.7) : warden ? wardenStrideRate((state === 'lobby' && lvPreview) || wardenLevel()) : mage ? 9.65 : tennArt.cadence();
    rate = cadence * Math.min(1.4, travel);
  }
  if (moving) hero.walk += dt * rate;
}
