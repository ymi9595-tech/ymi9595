  function buildLandmass() {
    if (typeof JAPAN_GEO === 'undefined') return;
    var geo = {}, i;
    for (i = 0; i < JAPAN_GEO.length; i++) geo[JAPAN_GEO[i].id] = JAPAN_GEO[i];

    /* 섬마다 지형 격자 — 큰 섬은 촘촘하게, 작은 섬은 납작한 판으로 */
    var ISL = [
      { id: 'honshu',   nx: 286, nz: 262 },
      { id: 'hokkaido', nx: 156, nz: 134 },
      { id: 'kyushu',   nx: 78,  nz: 106 },
      { id: 'shikoku',  nx: 78,  nz: 62 }
    ];
    var LEVELS = [0.24, 0.48, 0.72, 0.96, 1.24, 1.55, 1.90, 2.25, 2.65, 3.10];
    world.terrains = [];

    for (var s = 0; s < ISL.length; s++) {
      var cfg = ISL[s];
      if (!geo[cfg.id]) continue;
      var ring = ringPts(geo[cfg.id]);
      var lons = [], lats = [];
      for (i = 0; i < geo[cfg.id].pts.length; i++) { lons.push(geo[cfg.id].pts[i][0]); lats.push(geo[cfg.id].pts[i][1]); }
      var bb = [Math.min.apply(null, lons), Math.max.apply(null, lons), Math.min.apply(null, lats), Math.max.apply(null, lats)];
      var dist = distanceFn(ring);
      var t = buildTerrain(ring, dist, bb,
        narrow() ? Math.round(cfg.nx * 0.74) : cfg.nx,
        narrow() ? Math.round(cfg.nz * 0.74) : cfg.nz,
        function (x, z) { return japanHeight(x, z); });
      world.terrains.push(t);
      if (cfg.id === 'honshu') world.main = t;
      buildContours(t, LEVELS);
      var out = offsetRing(ring, 0.05);
      buildSkirt(out, 0.085, -1.55);
      coastLine(out, 0.12, 0xFFFBEE, 0.9);
      buildFoam(ring);
    }

    /* 작은 섬들 — 사도 · 아와지 · 쓰시마 */
    var isl = ['sado', 'awaji', 'tsushima'];
    for (i = 0; i < isl.length; i++) {
      if (!geo[isl[i]]) continue;
      var p = ringPts(geo[isl[i]]);
      buildIslet(p, 0.09);
      var po = offsetRing(p, 0.05);
      buildSkirt(po, 0.09, -1.5);
      coastLine(po, 0.12, 0xFFFBEE, 0.8);
    }
  }
