// A phase in radians per full left/right cycle. Keep movement input separate
// from the visual stride: some boss attacks check P.moving even against walls.
function advanceStride(dt, moving, travel = 1, baseRate = 11, hero = P) {
  let rate = baseRate;
  if (hero.kind === 'warden' || hero.kind === 'tenn') {
    const stepping = moving && travel > .001;
    const warden = hero.kind === 'warden';
    const key = warden ? 'wardenWeight' : 'tennStride';
    hero[key] = clamp((hero[key] || 0) + dt * (stepping ? 11 : -8), 0, 1);
    if (!stepping) return;
    // Dashes and the powered sprint already advance the phase in their own updates.
    if (!baseRate) return;
    const cadence = warden ? wardenStrideRate((state === 'lobby' && lvPreview) || wardenLevel()) : tennArt.cadence();
    rate = cadence * Math.min(1.4, travel);
  }
  if (moving) hero.walk += dt * rate;
}
