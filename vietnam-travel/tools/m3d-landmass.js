  function buildLandmass() {
    if (typeof VIETNAM_GEO === 'undefined') return;
    var geo = {}, i;
    for (i = 0; i < VIETNAM_GEO.length; i++) geo[VIETNAM_GEO[i].id] = VIETNAM_GEO[i];

    /* 본토 — 한 덩어리로 길게 뻗은 S 자 */
    var LEVELS = [0.20, 0.40, 0.62, 0.88, 1.18, 1.52, 1.90, 2.30, 2.72, 3.15];
    world.terrains = [];
    if (geo.main) {
      var ring = ringPts(geo.main);
      var lons = [], lats = [];
      for (i = 0; i < geo.main.pts.length; i++) { lons.push(geo.main.pts[i][0]); lats.push(geo.main.pts[i][1]); }
      var bb = [Math.min.apply(null, lons), Math.max.apply(null, lons), Math.min.apply(null, lats), Math.max.apply(null, lats)];
      var dist = distanceFn(ring);
      var t = buildTerrain(ring, dist, bb, narrow() ? 132 : 186, narrow() ? 262 : 368,
        function (x, z) { return vietnamHeight(x, z); });
      world.terrains.push(t);
      world.main = t;
      buildContours(t, LEVELS);
      var out = offsetRing(ring, 0.05);
      buildSkirt(out, 0.085, -1.55);
      coastLine(out, 0.12, 0xFFFBEE, 0.9);
      buildFoam(ring);
    }

    /* 큰 섬 — 푸꾸옥 · 깟바 · 꼰다오 · 혼째 · 하롱 */
    var isl = ['phuquoc', 'catba', 'condao', 'hontre', 'halong'];
    for (i = 0; i < isl.length; i++) {
      if (!geo[isl[i]]) continue;
      var p = ringPts(geo[isl[i]]);
      var lift = isl[i] === 'phuquoc' ? 0.105 : 0.09;
      buildIslet(p, lift);
      var po = offsetRing(p, 0.045);
      buildSkirt(po, lift, -1.5);
      coastLine(po, 0.12, 0xFFFBEE, 0.8);
    }
  }
