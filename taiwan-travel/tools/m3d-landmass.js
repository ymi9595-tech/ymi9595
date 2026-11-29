  function buildLandmass() {
    if (typeof TAIWAN_GEO === 'undefined') return;
    var geo = {}, i;
    for (i = 0; i < TAIWAN_GEO.length; i++) geo[TAIWAN_GEO[i].id] = TAIWAN_GEO[i];

    /* 본섬 — 산줄기가 길게 이어지므로 동서보다 남북을 촘촘하게 */
    var LEVELS = [0.30, 0.62, 0.98, 1.38, 1.82, 2.30, 2.80, 3.30];
    world.terrains = [];

    if (geo.main) {
      var ring = ringPts(geo.main);
      var lons = [], lats = [];
      for (i = 0; i < geo.main.pts.length; i++) { lons.push(geo.main.pts[i][0]); lats.push(geo.main.pts[i][1]); }
      var bb = [Math.min.apply(null, lons), Math.max.apply(null, lons), Math.min.apply(null, lats), Math.max.apply(null, lats)];
      var dist = distanceFn(ring);
      var t = buildTerrain(ring, dist, bb,
        narrow() ? 118 : 156,
        narrow() ? 196 : 268,
        function (x, z) { return taiwanHeight(x, z); });
      world.terrains.push(t);
      world.main = t;
      buildContours(t, LEVELS);
      var out = offsetRing(ring, 0.06);
      buildSkirt(out, 0.10, -1.35);
      coastLine(out, 0.12, 0xFFFBEE, 0.9);
      buildFoam(ring);
    }

    /* 작은 섬들 — 펑후 · 치진 · 샤오류치우 · 뤼다오 · 란위 */
    var isl = ['penghu', 'penghu2', 'cijin', 'xiaoliuqiu', 'green', 'orchid'];
    for (i = 0; i < isl.length; i++) {
      if (!geo[isl[i]]) continue;
      var p = ringPts(geo[isl[i]]);
      if (p.length < 3) continue;
      buildIslet(p, 0.10);
      var po = offsetRing(p, 0.04);
      buildSkirt(po, 0.10, -1.30);
      coastLine(po, 0.12, 0xFFFBEE, 0.75);
      buildFoam(p);
    }
  }
