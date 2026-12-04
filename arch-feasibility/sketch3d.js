/* =====================================================================
   🎨 스케치·3D·AI 투시도 — 건축 규모·사업성 검토 도구 내 통합 탭
   ─────────────────────────────────────────────────────────────────────
   1단계  손스케치/평면도 업로드 · 말로 평면도 초안
   2단계  2D 평면도 에디터 + AutoCAD 호환 DXF 내보내기
   3단계  Three.js 실시간 3D 마감 뷰어
   4단계  카메라 구도 캡처 + 프롬프트 조합
   5단계  Gemini 이미지 모델로 실사 투시도 생성
   + 물량·마감 견적 & 공정표 / 건축 vs 구조 도면 1차 교차검수 / 무료 CAD 링크
   ─────────────────────────────────────────────────────────────────────
   · API 키는 브라우저 localStorage 에만 저장하며 코드·저장소에 남기지 않습니다.
   · 키가 없으면 1·2·3단계와 물량·견적·체크리스트는 100% 무료로 동작합니다.
   ===================================================================== */
(function () {
  "use strict";
  if (window.Sketch3D) return;

  /* ------------------------------------------------------------------ */
  /* 0. 공통 유틸                                                        */
  /* ------------------------------------------------------------------ */
  const PYEONG = 3.305785;
  const K_KEY = "archfu_gemini_key_v1";
  const K_PLAN = "archfu_sketch_plan_v1";
  const K_CHK = "archfu_crosscheck_v1";
  const K_PRICE = "archfu_est_prices_v1";
  const K_IMG = "archfu_sketch_meta_v1";

  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const r3 = (v) => Math.round(v * 1000) / 1000;
  const nf = (v, d) => (v == null || !isFinite(v)) ? "-" : Number(v).toLocaleString("ko-KR", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  const esc3 = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const won = (v) => nf(Math.round(v || 0), 0);
  const manwon = (v) => nf(Math.round((v || 0) / 10000), 0);

  let uidSeq = 0;
  const uid = (p) => p + "_" + (++uidSeq) + "_" + Math.random().toString(36).slice(2, 6);

  /* ------------------------------------------------------------------ */
  /* 1. 카탈로그                                                         */
  /* ------------------------------------------------------------------ */
  const MATS = [
    { id: "paint", name: "화이트 도장", wall: "#F7F7F3", floor: "#F1EFE9", pWall: 22000, pFloor: 42000 },
    { id: "wood", name: "내추럴 우드", wall: "#C08B5C", floor: "#BE8C5C", pWall: 78000, pFloor: 88000 },
    { id: "concrete", name: "노출 콘크리트", wall: "#A7ABAE", floor: "#9EA2A5", pWall: 62000, pFloor: 66000 },
    { id: "marble", name: "대리석 타일", wall: "#EDEAE4", floor: "#E8E5DE", pWall: 145000, pFloor: 132000 },
    { id: "louver", name: "우드 루버", wall: "#B07C4B", floor: "#A9743F", pWall: 122000, pFloor: 118000 },
    { id: "brick", name: "따뜻한 벽돌", wall: "#B2604A", floor: "#A65A45", pWall: 88000, pFloor: 96000 }
  ];
  const MATMAP = Object.fromEntries(MATS.map((m) => [m.id, m]));

  const FURN = {
    sofa: { name: "소파", w: 2.0, d: 0.9, h: 0.78, color: "#8B95A5", price: 900000 },
    table: { name: "테이블", w: 0.9, d: 0.9, h: 0.72, color: "#C08B5C", price: 260000 },
    bigtable: { name: "대형 테이블", w: 1.8, d: 0.9, h: 0.72, color: "#B5835A", price: 420000 },
    bed: { name: "침대", w: 1.5, d: 2.0, h: 0.55, color: "#C9D2DC", price: 780000 },
    counter: { name: "카운터", w: 2.2, d: 0.65, h: 0.98, color: "#B08968", price: 1400000 },
    kitchen: { name: "주방 카운터", w: 1.8, d: 0.62, h: 0.9, color: "#D6D3D1", price: 1650000 },
    island: { name: "아일랜드", w: 1.6, d: 0.8, h: 0.95, color: "#C7C2BC", price: 1900000 },
    toilet: { name: "변기", w: 0.4, d: 0.65, h: 0.76, color: "#F1F5F9", price: 380000 },
    sink: { name: "세면대", w: 0.55, d: 0.45, h: 0.85, color: "#F8FAFC", price: 290000 },
    desk: { name: "책상", w: 1.4, d: 0.7, h: 0.74, color: "#A16207", price: 320000 },
    chair: { name: "의자", w: 0.48, d: 0.5, h: 0.86, color: "#64748B", price: 120000 },
    shelf: { name: "수납장", w: 1.2, d: 0.4, h: 1.8, color: "#B7791F", price: 420000 },
    fridge: { name: "냉장고", w: 0.7, d: 0.7, h: 1.8, color: "#E2E8F0", price: 1500000 },
    plant: { name: "화분", w: 0.5, d: 0.5, h: 1.1, color: "#4D7C0F", price: 90000 },
    tv: { name: "TV장", w: 1.6, d: 0.4, h: 0.6, color: "#334155", price: 1100000 }
  };

  const SPACE = {
    living: { name: "거실", area: 20, win: true },
    hall: { name: "홀", area: 30, win: true },
    room: { name: "방", area: 11, win: true },
    bedroom: { name: "침실", area: 12, win: true },
    main: { name: "안방", area: 15, win: true },
    kitchen: { name: "주방", area: 9, win: true },
    bath: { name: "화장실", area: 4.2, win: false },
    entry: { name: "현관", area: 4, win: false },
    study: { name: "서재", area: 8, win: true },
    dress: { name: "드레스룸", area: 5, win: false },
    store: { name: "창고", area: 4, win: false },
    balcony: { name: "발코니", area: 5, win: true },
    counter: { name: "카운터", area: 6, win: false },
    office: { name: "사무실", area: 25, win: true },
    meeting: { name: "회의실", area: 12, win: true },
    laundry: { name: "세탁실", area: 4, win: true },
    stair: { name: "계단실", area: 6, win: true },
    terrace: { name: "테라스", area: 10, win: true }
  };

  const ALIAS = [
    ["드레스룸", "dress"], ["화장실", "bath"], ["욕실", "bath"], ["안방", "main"],
    ["거실", "living"], ["침실", "bedroom"], ["주방", "kitchen"], ["부엌", "kitchen"],
    ["현관", "entry"], ["서재", "study"], ["창고", "store"], ["베란다", "balcony"],
    ["발코니", "balcony"], ["카운터", "counter"], ["카페", "hall"], ["홀", "hall"],
    ["매장", "hall"], ["상가", "hall"], ["사무실", "office"], ["회의실", "meeting"],
    ["테라스", "terrace"], ["계단", "stair"], ["세탁실", "laundry"], ["방", "room"]
  ];
  const NUMKO = { "한": 1, "두": 2, "세": 3, "네": 4, "다섯": 5, "여섯": 6, "일곱": 7, "여덟": 8 };

  const ROOMCOL = ["#EFF6FF", "#F0FDF4", "#FFF7ED", "#F5F3FF", "#FEF2F2", "#F0F9FF", "#F7FEE7", "#FDF4FF"];

  /* ------------------------------------------------------------------ */
  /* 2. 상태                                                             */
  /* ------------------------------------------------------------------ */
  const S = {
    plan: null,
    bots: false,
    view: { mode: "select", furn: "table", wallPending: null, drag: null, sel: null },
    zoom: 1,
    mats: { wall: "paint", floor: "wood" },
    buildType: "reno",
    vat: true,
    mgmt: true,
    prices: {},
    checks: {},
    refImg: null,
    shot3d: null,
    aiImg: null,
    aiPrompt: "",
    chkFiles: { arch_plan: null, arch_sec: null, str_plan: null, str_sched: null },
    chkReport: "",
    busy: false
  };

  const V = {
    ready: false, pending: null, scene: null, camera: null, renderer: null, group: null,
    raf: 0, cam: { theta: -0.9, phi: 1.02, radius: 16, fov: 55, target: null },
    wallMeshes: [], floorMeshes: [], pointers: new Map(), drag: null, pinch: null, moved: 0,
    texCache: {}, matCache: {}, host: null
  };

  /* ------------------------------------------------------------------ */
  /* 3. 기하 유틸                                                        */
  /* ------------------------------------------------------------------ */
  function wallLen(w) { return Math.hypot(w.x2 - w.x1, w.y2 - w.y1); }
  function isHoriz(w) { return Math.abs(w.y1 - w.y2) < 1e-6; }
  function isVert(w) { return Math.abs(w.x1 - w.x2) < 1e-6; }
  function roomArea(r) { return Math.max(0, r.w) * Math.max(0, r.h); }
  function planBounds(p) {
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    const push = (x, y) => { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); };
    (p.rooms || []).forEach((r) => { push(r.x, r.y); push(r.x + r.w, r.y + r.h); });
    (p.walls || []).forEach((w) => { push(w.x1, w.y1); push(w.x2, w.y2); });
    if (minX > maxX) { minX = 0; minY = 0; maxX = 10; maxY = 8; }
    return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
  }
  function near(a, b, e) { return Math.abs(a - b) <= (e || 1e-3); }

  function newPlan(name) {
    return { name: name || "새 평면도", wallH: 2.7, rooms: [], walls: [], openings: [], furn: [] };
  }

  /* 방 목록 → 벽체(선분) 자동 산출: 같은 선상의 겹치는 구간은 하나로 합칩니다. */
  function deriveWalls(plan) {
    const groups = new Map();
    (plan.rooms || []).forEach((r) => {
      const x2 = r.x + r.w, y2 = r.y + r.h;
      const segs = [
        { h: true, fix: r.y, a: r.x, b: x2 },
        { h: true, fix: y2, a: r.x, b: x2 },
        { h: false, fix: r.x, a: r.y, b: y2 },
        { h: false, fix: x2, a: r.y, b: y2 }
      ];
      segs.forEach((s) => {
        const key = (s.h ? "H@" : "V@") + r3(s.fix);
        if (!groups.has(key)) groups.set(key, { h: s.h, fix: r3(s.fix), iv: [] });
        groups.get(key).iv.push([Math.min(s.a, s.b), Math.max(s.a, s.b)]);
      });
    });
    const b = planBounds(plan);
    const out = [];
    groups.forEach((g) => {
      const iv = g.iv.slice().sort((p, q) => p[0] - q[0]);
      const merged = [];
      iv.forEach(([a, c]) => {
        const last = merged[merged.length - 1];
        if (last && a <= last[1] + 0.02) last[1] = Math.max(last[1], c);
        else merged.push([a, c]);
      });
      merged.forEach(([a, c]) => {
        if (c - a < 0.1) return;
        const ext = g.h ? (near(g.fix, b.minY, 0.02) || near(g.fix, b.maxY, 0.02))
          : (near(g.fix, b.minX, 0.02) || near(g.fix, b.maxX, 0.02));
        out.push({
          id: uid("w"), t: 0.18, ext: !!ext,
          x1: g.h ? a : g.fix, y1: g.h ? g.fix : a,
          x2: g.h ? c : g.fix, y2: g.h ? g.fix : c
        });
      });
    });
    return out;
  }

  /* 한 벽에 붙은 방 목록(겹치는 구간 포함) */
  function roomsOnWall(plan, w) {
    const out = [];
    if (!isHoriz(w) && !isVert(w)) return out;
    (plan.rooms || []).forEach((r) => {
      let a, b;
      if (isHoriz(w)) {
        if (!near(w.y1, r.y, 0.02) && !near(w.y1, r.y + r.h, 0.02)) return;
        a = Math.max(Math.min(w.x1, w.x2), r.x);
        b = Math.min(Math.max(w.x1, w.x2), r.x + r.w);
      } else {
        if (!near(w.x1, r.x, 0.02) && !near(w.x1, r.x + r.w, 0.02)) return;
        a = Math.max(Math.min(w.y1, w.y2), r.y);
        b = Math.min(Math.max(w.y1, w.y2), r.y + r.h);
      }
      if (b - a > 0.25) out.push({ room: r, a, b });
    });
    return out;
  }

  function wallPoint(w, dist) {
    const L = wallLen(w) || 1;
    const ux = (w.x2 - w.x1) / L, uy = (w.y2 - w.y1) / L;
    return { x: w.x1 + ux * dist, y: w.y1 + uy * dist, ux, uy, L };
  }
  function openingCenter(plan, o) {
    const w = plan.walls.find((x) => x.id === o.wallId);
    if (!w) return null;
    return wallPoint(w, (o.pos || 0) * wallLen(w));
  }

  /* 문·창문 자동 배치 */
  function sideOfRoom(room, wall) {
    const mx = room.x + room.w / 2, my = room.y + room.h / 2;
    const px = (wall.x1 + wall.x2) / 2, py = (wall.y1 + wall.y2) / 2;
    const cr = (wall.x2 - wall.x1) * (my - py) - (wall.y2 - wall.y1) * (mx - px);
    return cr >= 0 ? 1 : -1;
  }

  function autoOpenings(plan) {
    const out = [];
    const add = (wall, centerDist, width, height, sill, kind) => {
      const L = wallLen(wall);
      if (L < width + 0.4) return false;
      const c = clamp(centerDist, width / 2 + 0.15, L - width / 2 - 0.15);
      const clash = out.some((o) => {
        if (o.wallId !== wall.id) return false;
        return Math.abs(o.pos * L - c) < (o.w + width) / 2 + 0.22;
      });
      if (clash) return false;
      out.push({ id: uid("o"), wallId: wall.id, pos: r3(c / L), w: width, h: height, sill: sill, kind: kind });
      return true;
    };
    const baseOf = (w) => (isHoriz(w) ? Math.min(w.x1, w.x2) : Math.min(w.y1, w.y2));

    /* 1) 현관문 — 현관 방의 외벽, 없으면 가장 아래쪽 외벽 */
    const entryRoom = (plan.rooms || []).find((r) => r.type === "entry");
    const extWalls = plan.walls.filter((w) => w.ext);
    const entryCandidates = extWalls.filter((w) => {
      const rs = roomsOnWall(plan, w);
      return entryRoom ? rs.some((x) => x.room.id === entryRoom.id) : rs.length > 0;
    }).sort((a, b) => (a.y1 + a.y2) - (b.y1 + b.y2));
    if (entryCandidates[0]) {
      const w = entryCandidates[0];
      const rs = roomsOnWall(plan, w);
      const seg = rs[0];
      const L = wallLen(w);
      add(w, Math.min(L - 0.9, seg ? (seg.a + seg.b) / 2 - baseOf(w) : L / 2), 0.95, 2.1, 0, "entry");
    }

    /* 2) 실 간 내부문 — 벽 양쪽에 서로 다른 방이 있어야 합니다 */
    plan.walls.forEach((w) => {
      const rs = roomsOnWall(plan, w);
      if (rs.length < 2) return;
      const plus = rs.filter((x) => sideOfRoom(x.room, w) > 0);
      const minus = rs.filter((x) => sideOfRoom(x.room, w) < 0);
      if (!plus.length || !minus.length) return;
      const pick = (arr) => arr.slice().sort((a, b) => (b.b - b.a) - (a.b - a.b))[0];
      let best = null, bestLen = 0;
      plus.forEach((a) => minus.forEach((b) => {
        const lo = Math.max(a.a, b.a), hi = Math.min(a.b, b.b);
        if (hi - lo > bestLen) { bestLen = hi - lo; best = { lo, hi, a, b }; }
      }));
      if (!best || bestLen < 0.8) return;
      add(w, (best.lo + best.hi) / 2 - baseOf(w), 0.85, 2.05, 0, "door");
    });

    /* 3) 창문 — 외벽의 방 구간마다, 문과 겹치지 않는 자리를 찾아 배치 */
    plan.walls.filter((w) => w.ext).forEach((w) => {
      roomsOnWall(plan, w).forEach((seg) => {
        const sp = SPACE[seg.room.type] || SPACE.room;
        if (!sp.win) return;
        const span = seg.b - seg.a;
        if (span < 1.8) return;
        const width = Math.min(1.9, span * 0.55);
        const base = baseOf(w);
        const tries = [0.5, 0.28, 0.72];
        for (let i = 0; i < tries.length; i++) {
          const c = (seg.a + (seg.b - seg.a) * tries[i]) - base;
          if (add(w, c, width, 1.2, 0.9, "window")) break;
        }
      });
    });
    return out;
  }

  /* 가구 자동 배치 */
  function autoFurniture(plan, seeds) {
    const out = [];
    const put = (kind, x, y, rot, room) => {
      const d = FURN[kind];
      if (!d) return;
      if (room) {
        if (x - d.w / 2 < room.x - 0.02 || x + d.w / 2 > room.x + room.w + 0.02) return;
        if (y - d.d / 2 < room.y - 0.02 || y + d.d / 2 > room.y + room.h + 0.02) return;
      }
      out.push({ id: uid("f"), kind: kind, x: r3(x), y: r3(y), w: d.w, d: d.d, rot: rot || 0 });
    };
    (plan.rooms || []).forEach((r) => {
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      const t = r.type;
      if (t === "living" || t === "hall" || t === "office") {
        const n = (seeds && seeds.tables) || (t === "hall" ? Math.max(2, Math.floor(roomArea(r) / 9)) : 1);
        let i = 0;
        const cols = Math.max(1, Math.floor(r.w / 2.2));
        for (let k = 0; k < n; k++) {
          const col = k % cols, row = Math.floor(k / cols);
          const x = r.x + 1.30 + col * 2.1, y = r.y + 1.30 + row * 2.1;
          if (x + 0.5 > r.x + r.w) continue;
          if (y + 0.5 > r.y + r.h) continue;
          put(t === "office" ? "desk" : "table", x, y, 0, r);
          i++;
        }
        if (t !== "office" && r.w > 3.2 && r.h > 3.2) put("sofa", r.x + 1.25, r.y + r.h - 0.65, 0, r);
        if (r.w > 1.4 && r.h > 1.4) put("plant", r.x + r.w - 0.45, r.y + r.h - 0.45, 0, r);
        if (t === "office" && r.h > 2.6) put("shelf", r.x + 0.75, r.y + r.h - 0.32, 0, r);
      } else if (t === "room" || t === "bedroom" || t === "main") {
        put("bed", cx, r.y + r.h - 1.15, 0, r);
        if (r.w > 2.6) put("shelf", r.x + 0.72, r.y + 0.32, 0, r);
      } else if (t === "kitchen") {
        put("kitchen", r.x + Math.min(1.1, r.w / 2), r.y + r.h - 0.36, 0, r);
        put("fridge", r.x + r.w - 0.42, r.y + r.h - 0.4, 0, r);
      } else if (t === "bath") {
        put("toilet", r.x + 0.28, r.y + 0.4, 0, r);
        put("sink", r.x + r.w - 0.35, r.y + 0.32, 0, r);
      } else if (t === "entry") {
        put("shelf", r.x + Math.min(0.65, r.w / 2), r.y + 0.26, 0, r);
      } else if (t === "counter") {
        put("counter", r.x + r.w / 2, r.y + r.h - 0.36, 0, r);
      } else if (t === "study") {
        put("desk", cx, r.y + 0.42, 0, r);
        put("shelf", r.x + r.w - 0.35, cy, Math.PI / 2, r);
      }
    });
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* 4. 말로 평면도 만들기 (무료 파서)                                    */
  /* ------------------------------------------------------------------ */
  /* 방 배치 — squarified treemap: 면적 비율을 지키면서 최대한 정사각형에 가깝게 나눕니다. */
  function squarifyWorst(row, side) {
    const sum = row.reduce((a, x) => a + x.area, 0);
    if (sum <= 0) return Infinity;
    let mx = 0, mn = Infinity;
    row.forEach((r) => { mx = Math.max(mx, r.area); mn = Math.min(mn, r.area); });
    return Math.max((side * side * mx) / (sum * sum), (sum * sum) / (side * side * mn));
  }

  function layoutItems(items, rect) {
    const out = [];
    const list = items.map((it) => ({ key: it.key, name: it.name, type: it.type, area: Math.max(0.4, it.area) }));
    let free = { x: rect.x, y: rect.y, w: rect.w, h: rect.h };
    let i = 0;
    while (i < list.length) {
      const side = Math.max(0.001, Math.min(free.w, free.h));
      let row = [list[i]];
      let j = i + 1;
      while (j < list.length) {
        const cand = row.concat([list[j]]);
        if (squarifyWorst(cand, side) <= squarifyWorst(row, side)) { row = cand; j++; } else break;
      }
      const sum = row.reduce((a, x) => a + x.area, 0);
      if (free.w >= free.h) {
        const w = sum / Math.max(free.h, 0.001);
        let y = free.y;
        row.forEach((it) => {
          const h = it.area / Math.max(w, 0.001);
          out.push({ key: it.key, name: it.name, type: it.type, x: r3(free.x), y: r3(y), w: r3(w), h: r3(h) });
          y += h;
        });
        free.x += w; free.w -= w;
      } else {
        const h = sum / Math.max(free.w, 0.001);
        let x = free.x;
        row.forEach((it) => {
          const wd = it.area / Math.max(h, 0.001);
          out.push({ key: it.key, name: it.name, type: it.type, x: r3(x), y: r3(free.y), w: r3(wd), h: r3(h) });
          x += wd;
        });
        free.y += h; free.h -= h;
      }
      i = j;
    }
    return out;
  }

  function parsePrompt(text) {
    const raw = String(text || "").replace(/\s+/g, " ").trim();
    if (!raw) return null;

    let W = 0, D = 0, area = 0;
    let m = raw.match(/(\d+(?:\.\d+)?)\s*(?:m|미터|미)\s*[x×*X]\s*(\d+(?:\.\d+)?)\s*(?:m|미터|미)?/);
    if (m) { W = +m[1]; D = +m[2]; }
    if (!W || !D) {
      const m2 = raw.match(/가로\s*(\d+(?:\.\d+)?)\s*(?:m|미터)?[^0-9]{0,8}세로\s*(\d+(?:\.\d+)?)/);
      if (m2) { W = +m2[1]; D = +m2[2]; }
    }
    const mp = raw.match(/(\d+(?:\.\d+)?)\s*평/);
    if (mp && (!W || !D)) area = (+mp[1]) * PYEONG;
    if (W && D) area = W * D;

    const tokens = raw.split(/[,，、+·/]|그리고|및/).map((s) => s.trim()).filter(Boolean);
    const items = [];
    let tables = 0, sofas = 0, beds = 0;

    /* 개수는 공간 이름 바로 뒤(또는 바로 앞)에 붙은 숫자만 인정합니다.
       예) "홀 테이블 4개" → 홀 1개(테이블 4개는 가구로 따로 계산) */
    const countOf = (tok, idx, len) => {
      const after = tok.slice(idx + len), before = tok.slice(0, idx);
      let mm = after.match(/^\s*(\d+)\s*(?:개|실|곳|칸|개소)?/);
      if (mm) return clamp(+mm[1], 1, 40);
      const kk = after.match(/^\s*(한|두|세|네|다섯|여섯|일곱|여덟)\s*(?:개|실|곳|칸)?/);
      if (kk) return NUMKO[kk[1]];
      mm = before.match(/(\d+)\s*$/);
      if (mm && !/(평|m|미터)\s*$/.test(before)) return clamp(+mm[1], 1, 40);
      return 1;
    };

    tokens.forEach((tok) => {
      let hit = null;
      for (const [alias, type] of ALIAS) {
        const idx = tok.indexOf(alias);
        if (idx >= 0) { hit = { alias, type, idx }; break; }
      }
      if (hit) {
        const n = countOf(tok, hit.idx, hit.alias.length);
        /* "20평 카페" + "홀 테이블 4개" 처럼 같은 공간을 두 번 부르면 한 번만 */
        const dup = n === 1 && items.some((it) => it.type === hit.type);
        if (!dup) {
          for (let i = 0; i < n; i++) items.push({ key: uid("r"), type: hit.type, name: SPACE[hit.type].name, area: SPACE[hit.type].area });
        }
      }
      const fm = tok.match(/테이블|좌석|소파|침대|의자/);
      if (fm) {
        const n = countOf(tok, fm.index, fm[0].length);
        if (/테이블|좌석/.test(fm[0])) tables += n;
        else if (fm[0] === "소파") sofas += n;
        else if (fm[0] === "침대") beds += n;
      }
    });

    if (!items.length) {
      [["living", 1], ["room", 2], ["kitchen", 1], ["bath", 1], ["entry", 1]].forEach(([t, n]) => {
        for (let i = 0; i < n; i++) items.push({ key: uid("r"), type: t, name: SPACE[t].name, area: SPACE[t].area });
      });
    }

    const sumArea = items.reduce((a, b) => a + b.area, 0);
    if (!area || !isFinite(area) || area < 8) area = sumArea * 1.28;
    if (!W || !D) {
      W = Math.sqrt(area * 1.22);
      D = area / W;
      W = r3(W); D = r3(D);
    }
    area = W * D;

    const scale = area / (sumArea || 1);
    items.forEach((it) => { it.area = Math.max(2, it.area * scale); });

    /* 큰 공간 먼저 배치하면 동선이 자연스럽습니다. */
    const order = { hall: 0, living: 0, office: 0, main: 1, bedroom: 1, room: 1, kitchen: 2, counter: 3, bath: 4, study: 2, entry: 9, store: 9 };
    items.sort((a, b) => (order[a.type] == null ? 5 : order[a.type]) - (order[b.type] == null ? 5 : order[b.type]));

    const rects = layoutItems(items.map((i) => ({ key: i.key, name: i.name, type: i.type, area: i.area })), { x: 0, y: 0, w: W, h: D });
    const seen = {};
    const rooms = rects.map((r, i) => {
      const base = SPACE[r.type] ? SPACE[r.type].name : r.name;
      seen[base] = (seen[base] || 0) + 1;
      const sameType = items.filter((x) => x.type === r.type).length;
      const nm = sameType > 1 ? base + " " + seen[base] : base;
      return { id: uid("rm"), type: r.type, name: nm, x: r3(r.x), y: r3(r.y), w: r3(r.w), h: r3(r.h), color: ROOMCOL[i % ROOMCOL.length] };
    });

    const plan = newPlan(raw.slice(0, 40));
    plan.wallH = 2.7;
    plan.rooms = rooms.filter((r) => r.w > 0.4 && r.h > 0.4);
    plan.walls = deriveWalls(plan);
    plan.openings = autoOpenings(plan);
    plan.furn = autoFurniture(plan, { tables: tables || 0 });
    if (sofas) plan.furn.push({ id: uid("f"), kind: "sofa", x: r3(rooms[0].x + 1.3), y: r3(rooms[0].y + 1.2), w: FURN.sofa.w, d: FURN.sofa.d, rot: 0 });
    return plan;
  }

  /* ------------------------------------------------------------------ */
  /* 5. 내장 샘플 3종                                                    */
  /* ------------------------------------------------------------------ */
  function buildSample(rooms, furnSeeds, name, wallH) {
    const plan = newPlan(name);
    plan.wallH = wallH || 2.7;
    plan.rooms = rooms.map((r, i) => ({
      id: uid("rm"), type: r[0], name: r[1], x: r[2], y: r[3], w: r[4], h: r[5], color: ROOMCOL[i % ROOMCOL.length]
    }));
    plan.walls = deriveWalls(plan);
    plan.openings = autoOpenings(plan);
    plan.furn = autoFurniture(plan, furnSeeds || {});
    return plan;
  }

  function samples() {
    return [
      {
        key: "cafe",
        title: "20평 상가·카페",
        sub: "홀 · 카운터 · 주방 · 화장실 · 창고",
        build: () => buildSample([
          ["hall", "홀", 0, 0, 5.0, 9.4],
          ["counter", "카운터", 5.0, 0, 2.0, 3.0],
          ["kitchen", "주방", 5.0, 3.0, 2.0, 3.0],
          ["bath", "화장실", 5.0, 6.0, 2.0, 1.8],
          ["store", "창고", 5.0, 7.8, 2.0, 1.6]
        ], { tables: 4 }, "20평 상가·카페", 3.0)
      },
      {
        key: "house",
        title: "30평 단독주택",
        sub: "거실 · 주방식당 · 방2 · 안방 · 욕실",
        build: () => buildSample([
          ["living", "거실", 0, 0, 5.6, 5.0],
          ["kitchen", "주방·식당", 5.6, 0, 3.9, 5.0],
          ["room", "방 1", 0, 5.0, 3.4, 3.0],
          ["bath", "욕실", 3.4, 5.0, 2.2, 3.0],
          ["room", "방 2", 5.6, 5.0, 3.9, 3.0],
          ["main", "안방", 0, 8.0, 5.6, 2.4],
          ["entry", "현관", 5.6, 8.0, 2.4, 2.4],
          ["store", "창고", 8.0, 8.0, 1.5, 2.4]
        ], {}, "30평 단독주택", 2.7)
      },
      {
        key: "studio",
        title: "15평 원룸·오피스텔",
        sub: "원룸 · 주방 · 욕실 · 현관",
        build: () => buildSample([
          ["living", "원룸", 0, 0, 4.6, 8.0],
          ["bath", "욕실", 4.6, 0, 1.6, 2.6],
          ["kitchen", "주방", 4.6, 2.6, 1.6, 2.4],
          ["entry", "현관", 4.6, 5.0, 1.6, 3.0]
        ], {}, "15평 원룸·오피스텔", 2.45)
      }
    ];
  }

  /* ------------------------------------------------------------------ */
  /* 6. 2D 평면도 (SVG)                                                  */
  /* ------------------------------------------------------------------ */
  const PAD = 0.75;
  const K = 100; /* 1m = 100 viewBox unit */

  function svgGeom() {
    const b = planBounds(S.plan);
    return {
      b,
      toX: (x) => (x - b.minX + PAD) * K,
      toY: (y) => (b.maxY - y + PAD) * K,
      vbW: (b.w + PAD * 2) * K,
      vbH: (b.h + PAD * 2) * K
    };
  }

  function renderSVG() {
    const host = $("s3dSvgHost");
    if (!host || !S.plan) return;
    const g = svgGeom(), p = S.plan;
    const X = g.toX, Y = g.toY;
    const parts = [];

    /* 외곽 배경 */
    parts.push(`<rect x="0" y="0" width="${g.vbW}" height="${g.vbH}" fill="#fff"/>`);

    /* 그리드 */
    const step = (g.b.w > 26 || g.b.h > 26) ? 2 : 1;
    for (let x = Math.ceil(g.b.minX / step) * step; x <= g.b.maxX + 0.001; x += step) {
      parts.push(`<line x1="${X(x)}" y1="${Y(g.b.maxY + PAD * 0.9)}" x2="${X(x)}" y2="${Y(g.b.minY - PAD * 0.9)}" stroke="#EDF2F7" stroke-width="1"/>`);
    }
    for (let y = Math.ceil(g.b.minY / step) * step; y <= g.b.maxY + 0.001; y += step) {
      parts.push(`<line x1="${X(g.b.minX - PAD * 0.9)}" y1="${Y(y)}" x2="${X(g.b.maxX + PAD * 0.9)}" y2="${Y(y)}" stroke="#EDF2F7" stroke-width="1"/>`);
    }

    /* 방 바닥 */
    p.rooms.forEach((r) => {
      const sel = S.view.sel && S.view.sel.type === "room" && S.view.sel.id === r.id;
      parts.push(`<rect data-obj="room" data-id="${r.id}" x="${X(r.x)}" y="${Y(r.y + r.h)}" width="${r.w * K}" height="${r.h * K}"
        fill="${r.color || "#EFF6FF"}" stroke="${sel ? "#2563EB" : "none"}" stroke-width="${sel ? 3 : 0}"/>`);
    });

    /* 가구 */
    p.furn.forEach((f) => {
      const cx = X(f.x), cy = Y(f.y);
      const sel = S.view.sel && S.view.sel.type === "furn" && S.view.sel.id === f.id;
      const d = FURN[f.kind] || FURN.table;
      parts.push(`<g data-obj="furn" data-id="${f.id}" transform="translate(${cx},${cy}) rotate(${-(f.rot || 0) * 180 / Math.PI})" style="cursor:move">
        <rect x="${-f.w * K / 2}" y="${-f.d * K / 2}" width="${f.w * K}" height="${f.d * K}" rx="4"
          fill="${d.color}" fill-opacity=".55" stroke="${sel ? "#2563EB" : d.color}" stroke-width="${sel ? 3 : 1.6}"/>
        ${f.w > 1.1 ? `<text x="0" y="4" font-size="10" font-weight="800" fill="#334155" text-anchor="middle" opacity=".8">${esc3(d.name)}</text>` : ""}
      </g>`);
    });

    /* 벽체 */
    p.walls.forEach((w) => {
      const sel = S.view.sel && S.view.sel.type === "wall" && S.view.sel.id === w.id;
      const x1 = X(w.x1), y1 = Y(w.y1), x2 = X(w.x2), y2 = Y(w.y2);
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="${w.t * K + 3}" stroke-linecap="square"/>`);
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${sel ? "#2563EB" : "#3F4A58"}" stroke-width="${w.t * K}" stroke-linecap="square"/>`);
    });

    /* 개구부(문·창) */
    p.openings.forEach((o) => {
      const w = p.walls.find((x) => x.id === o.wallId);
      if (!w) return;
      const L = wallLen(w);
      const c = o.pos * L;
      const ux = (w.x2 - w.x1) / L, uy = (w.y2 - w.y1) / L;
      const nx = -uy, ny = ux;
      const P = (d, s) => ({ x: w.x1 + ux * d + nx * s, y: w.y1 + uy * d + ny * s });
      const s = w.t / 2 + 0.02;
      const a = P(c - o.w / 2, 0), b2 = P(c + o.w / 2, 0);
      /* 벽을 비우는 흰 사각형 */
      const poly = [P(c - o.w / 2, s), P(c + o.w / 2, s), P(c + o.w / 2, -s), P(c - o.w / 2, -s)]
        .map((q) => `${X(q.x)},${Y(q.y)}`).join(" ");
      parts.push(`<polygon points="${poly}" fill="#fff" stroke="none"/>`);

      const sel = S.view.sel && S.view.sel.type === "op" && S.view.sel.id === o.id;
      const col = sel ? "#2563EB" : (o.kind === "window" ? "#0EA5E9" : "#B45309");
      const sw = 2.4;

      if (o.kind === "window") {
        [-0.18, 0.18].forEach((off) => {
          const q1 = P(c - o.w / 2, off * w.t), q2 = P(c + o.w / 2, off * w.t);
          parts.push(`<line x1="${X(q1.x)}" y1="${Y(q1.y)}" x2="${X(q2.x)}" y2="${Y(q2.y)}" stroke="${col}" stroke-width="${sw}"/>`);
        });
        [c - o.w / 2, c + o.w / 2].forEach((d) => {
          const q1 = P(d, -s), q2 = P(d, s);
          parts.push(`<line x1="${X(q1.x)}" y1="${Y(q1.y)}" x2="${X(q2.x)}" y2="${Y(q2.y)}" stroke="${col}" stroke-width="${sw}"/>`);
        });
      } else {
        /* 경첩 + 문짝 + 여닫이 호 */
        const H = P(c - o.w / 2, 0);
        const ang = Math.atan2(ny, nx);
        const leaf = { x: H.x + Math.cos(ang) * o.w * 0.85, y: H.y + Math.sin(ang) * o.w * 0.85 };
        parts.push(`<line x1="${X(H.x)}" y1="${Y(H.y)}" x2="${X(leaf.x)}" y2="${Y(leaf.y)}" stroke="${col}" stroke-width="2.6"/>`);
        const pts = [];
        for (let t = 0; t <= 1.001; t += 0.08) {
          const a2 = ang + (o.kind === "entry" ? -Math.PI / 2 : Math.PI / 2) * -1 * t;
          pts.push(`${X(H.x + Math.cos(a2) * o.w * 0.85)},${Y(H.y + Math.sin(a2) * o.w * 0.85)}`);
        }
        parts.push(`<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 3" opacity=".75"/>`);
        [c - o.w / 2, c + o.w / 2].forEach((d) => {
          const q1 = P(d, -s), q2 = P(d, s);
          parts.push(`<line x1="${X(q1.x)}" y1="${Y(q1.y)}" x2="${X(q2.x)}" y2="${Y(q2.y)}" stroke="${col}" stroke-width="2"/>`);
        });
      }
      parts.push(`<circle data-obj="op" data-id="${o.id}" cx="${X(b2.x)}" cy="${Y(b2.y)}" r="10" fill="transparent"/>`);
    });

    /* 실명 + 면적 */
    p.rooms.forEach((r) => {
      const cx = X(r.x + r.w / 2), cy = Y(r.y + r.h / 2);
      const a = roomArea(r);
      const fsN = clamp(g.vbW / 62, 13, 24), fsA = Math.round(fsN * 0.8);
      parts.push(`<text x="${cx}" y="${cy - 2}" font-size="${fsN}" font-weight="800" fill="#1E293B" text-anchor="middle" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${esc3(r.name)}</text>`);
      parts.push(`<text x="${cx}" y="${cy + 14}" font-size="${fsA}" font-weight="700" fill="#64748B" text-anchor="middle" stroke="#fff" stroke-width="2.8" paint-order="stroke" stroke-linejoin="round">${nf(a, 1)}㎡ · ${nf(a / PYEONG, 1)}평</text>`);
    });

    /* 벽 그리기 미리보기 */
    if (S.view.wallPending) {
      const pnd = S.view.wallPending;
      parts.push(`<circle cx="${X(pnd.x)}" cy="${Y(pnd.y)}" r="6" fill="#2563EB"/>`);
    }

    host.innerHTML = `<svg id="s3dSvg" viewBox="0 0 ${g.vbW} ${g.vbH}" preserveAspectRatio="xMidYMid meet" style="width:${Math.round((S.zoom || 1) * 100)}%;height:auto;display:block;touch-action:none">
      ${parts.join("")}
    </svg>`;
    bindSvg();
  }

  function svgPoint(evt) {
    const svg = $("s3dSvg");
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const px = (evt.clientX - r.left) / r.width * vb.width;
    const py = (evt.clientY - r.top) / r.height * vb.height;
    const g = svgGeom();
    return { x: px / K + g.b.minX - PAD, y: g.b.maxY + PAD - py / K };
  }
  const snap = (v) => Math.round(v / 0.1) * 0.1;

  let svgBound = false;
  function bindSvg() {
    const svg = $("s3dSvg");
    if (!svg) return;
    svg.addEventListener("pointerdown", onSvgDown);
    svg.addEventListener("pointermove", onSvgMove);
    svg.addEventListener("pointerup", onSvgUp);
    svg.addEventListener("pointercancel", onSvgUp);
    svgBound = true;
  }

  function pushUndo() {
    S._undo = S._undo || [];
    S._undo.push(JSON.stringify(S.plan));
    if (S._undo.length > 30) S._undo.shift();
  }

  function onSvgDown(evt) {
    if (!S.plan) return;
    const pt = svgPoint(evt);
    if (!pt) return;
    const el = evt.target.closest("[data-obj]");
    const mode = S.view.mode;

    if (mode === "wall") {
      const x = snap(pt.x), y = snap(pt.y);
      if (!S.view.wallPending) {
        S.view.wallPending = { x, y };
        renderSVG();
        setHint("두 번째 점을 클릭하면 벽이 그려집니다. (Esc 취소)");
      } else {
        const a = S.view.wallPending;
        if (Math.hypot(x - a.x, y - a.y) > 0.2) {
          pushUndo();
          S.plan.walls.push({ id: uid("w"), x1: a.x, y1: a.y, x2: x, y2: y, t: 0.15, ext: false });
          changed();
        }
        S.view.wallPending = null;
        renderSVG();
      }
      return;
    }

    if (mode === "door" || mode === "window") {
      const wall = nearestWall(pt.x, pt.y, 0.9);
      if (!wall) { setHint("벽 가까이를 클릭해 주세요."); return; }
      const L = wallLen(wall);
      const d = clamp(((pt.x - wall.x1) * (wall.x2 - wall.x1) + (pt.y - wall.y1) * (wall.y2 - wall.y1)) / (L * L) * L, 0.45, L - 0.45);
      pushUndo();
      S.plan.openings.push({
        id: uid("o"), wallId: wall.id, pos: r3(d / L),
        w: mode === "door" ? 0.9 : 1.6, h: mode === "door" ? 2.05 : 1.2,
        sill: mode === "door" ? 0 : 0.9, kind: mode
      });
      changed();
      renderSVG();
      return;
    }

    if (mode === "furn") {
      const kind = S.view.furn;
      const d = FURN[kind];
      pushUndo();
      const f = { id: uid("f"), kind: kind, x: snap(pt.x), y: snap(pt.y), w: d.w, d: d.d, rot: 0 };
      S.plan.furn.push(f);
      S.view.sel = { type: "furn", id: f.id };
      changed();
      renderSVG();
      return;
    }

    if (mode === "erase") {
      if (el) { deleteObj(el.dataset.obj, el.dataset.id); return; }
      const wall = nearestWall(pt.x, pt.y, 0.5);
      if (wall) deleteObj("wall", wall.id);
      return;
    }

    /* 선택 모드 */
    if (el) {
      const type = el.dataset.obj, id = el.dataset.id;
      S.view.sel = { type, id };
      if (type === "furn") {
        const f = S.plan.furn.find((x) => x.id === id);
        if (f) {
          S.view.drag = { id, dx: f.x - pt.x, dy: f.y - pt.y };
          pushUndo();
        }
      }
      renderSVG();
    } else {
      S.view.sel = null;
      renderSVG();
    }
  }

  function onSvgMove(evt) {
    if (!S.view.drag || !S.plan) return;
    const pt = svgPoint(evt);
    if (!pt) return;
    const f = S.plan.furn.find((x) => x.id === S.view.drag.id);
    if (!f) return;
    f.x = r3(snap(pt.x + S.view.drag.dx));
    f.y = r3(snap(pt.y + S.view.drag.dy));
    renderSVG();
  }
  function onSvgUp() {
    if (S.view.drag) { S.view.drag = null; changed(); }
  }

  function nearestWall(x, y, max) {
    let best = null, bd = max;
    (S.plan.walls || []).forEach((w) => {
      const L = wallLen(w) || 1;
      const t = clamp(((x - w.x1) * (w.x2 - w.x1) + (y - w.y1) * (w.y2 - w.y1)) / (L * L), 0, 1);
      const px = w.x1 + (w.x2 - w.x1) * t, py = w.y1 + (w.y2 - w.y1) * t;
      const d = Math.hypot(x - px, y - py);
      if (d < bd) { bd = d; best = w; }
    });
    return best;
  }

  function deleteObj(type, id) {
    if (!S.plan) return;
    pushUndo();
    if (type === "furn") S.plan.furn = S.plan.furn.filter((f) => f.id !== id);
    else if (type === "room") S.plan.rooms = S.plan.rooms.filter((r) => r.id !== id);
    else if (type === "wall") {
      S.plan.walls = S.plan.walls.filter((w) => w.id !== id);
      S.plan.openings = S.plan.openings.filter((o) => o.wallId !== id);
    } else if (type === "op") S.plan.openings = S.plan.openings.filter((o) => o.id !== id);
    if (S.view.sel && S.view.sel.id === id) S.view.sel = null;
    changed();
    renderSVG();
  }

  function rotateSel() {
    const sel = S.view.sel;
    if (!sel || sel.type !== "furn") { setHint("가구를 먼저 선택해 주세요."); return; }
    const f = S.plan.furn.find((x) => x.id === sel.id);
    if (!f) return;
    pushUndo();
    f.rot = r3(((f.rot || 0) + Math.PI / 12) % (Math.PI * 2));
    changed();
    renderSVG();
  }

  function undo() {
    if (!S._undo || !S._undo.length) { setHint("되돌릴 작업이 없습니다."); return; }
    S.plan = JSON.parse(S._undo.pop());
    renderSVG(); renderRooms(); renderEstimate();
    if (V.ready) buildModel();
    persist();
  }

  function changed() {
    renderRooms();
    renderEstimate();
    if (V.ready) buildModel();
    persist();
  }

  function persist() {
    clearTimeout(S._pt);
    S._pt = setTimeout(() => {
      try { localStorage.setItem(K_PLAN, JSON.stringify(S.plan)); } catch (e) { }
    }, 350);
  }

  function renderRooms() {
    const tb = $("s3dRooms");
    if (!tb || !S.plan) return;
    const rows = S.plan.rooms.map((r) => {
      const a = roomArea(r);
      return `<tr class="s3d-roomrow">
        <td><span class="dot" style="background:${r.color || "#EFF6FF"}"></span><input type="text" data-room="${r.id}" value="${esc3(r.name)}" style="max-width:120px"></td>
        <td class="r">${nf(a, 1)}㎡</td>
        <td class="r">${nf(a / PYEONG, 1)}평</td>
        <td class="r">${nf(r.w, 2)}×${nf(r.h, 2)}</td>
      </tr>`;
    }).join("");
    tb.innerHTML = rows || `<tr><td colspan="4" class="s3d-mini">방이 없습니다. 말로 만들기나 샘플을 불러오세요.</td></tr>`;
    tb.querySelectorAll("input[data-room]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const r = S.plan.rooms.find((x) => x.id === inp.dataset.room);
        if (r) { r.name = inp.value; renderSVG(); if (V.ready) buildModel(); persist(); }
      });
    });
    const m = metrics();
    const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    set("s3dSumArea", `${nf(m.floor, 1)}㎡ · ${nf(m.floor / PYEONG, 1)}평`);
    set("s3dSumWall", `${nf(m.wallLen, 1)}m`);
    set("s3dSumWallArea", `${nf(m.wallArea, 1)}㎡`);
    set("s3dSumOpen", `문 ${m.doors} · 창 ${m.windows}`);
  }

  function metrics() {
    const p = S.plan || newPlan();
    const floor = (p.rooms || []).reduce((a, r) => a + roomArea(r), 0);
    const totalWall = (p.walls || []).reduce((a, w) => a + wallLen(w), 0);
    const openA = (p.openings || []).reduce((a, o) => a + o.w * o.h, 0);
    const doors = (p.openings || []).filter((o) => o.kind !== "window");
    const windows = (p.openings || []).filter((o) => o.kind === "window");
    const winArea = windows.reduce((a, o) => a + o.w * o.h, 0);
    return {
      floor: floor, pyeong: floor / PYEONG, wallLen: totalWall,
      wallRaw: totalWall * (p.wallH || 2.7),
      wallArea: Math.max(0, totalWall * (p.wallH || 2.7) - openA),
      openA: openA, doors: doors.length, windows: windows.length, winArea: winArea
    };
  }

  /* ------------------------------------------------------------------ */
  /* 7. DXF 내보내기 (AutoCAD 호환 ASCII DXF R12)                        */
  /* ------------------------------------------------------------------ */
  function dxfText(s) {
    return String(s == null ? "" : s).replace(/[^\x20-\x7E]/g, (ch) => {
      const cp = ch.codePointAt(0);
      return cp > 0xFFFF ? "?" : "\\U+" + cp.toString(16).toUpperCase().padStart(4, "0");
    });
  }

  function buildDXF(plan) {
    const out = [];
    const p = (code, val) => { out.push(String(code)); out.push(String(val)); };
    const N = (v) => (Math.round(v * 1000) / 1000).toFixed(2);
    const line = (layer, x1, y1, x2, y2) => {
      p(0, "LINE"); p(8, layer); p(10, N(x1 * 1000)); p(20, N(y1 * 1000)); p(30, "0.0");
      p(11, N(x2 * 1000)); p(21, N(y2 * 1000)); p(31, "0.0");
    };
    const text = (layer, x, y, h, s) => {
      p(0, "TEXT"); p(8, layer); p(10, N(x * 1000)); p(20, N(y * 1000)); p(30, "0.0");
      p(40, N(h * 1000)); p(1, dxfText(s));
    };

    /* HEADER */
    p(0, "SECTION"); p(2, "HEADER");
    p(9, "$ACADVER"); p(1, "AC1009");
    p(9, "$INSUNITS"); p(70, 4);
    p(9, "$MEASUREMENT"); p(70, 1);
    p(9, "$DWGCODEPAGE"); p(3, "ANSI_949");
    const b = planBounds(plan);
    p(9, "$EXTMIN"); p(10, N(b.minX * 1000)); p(20, N(b.minY * 1000)); p(30, "0.0");
    p(9, "$EXTMAX"); p(10, N(b.maxX * 1000)); p(20, N(b.maxY * 1000)); p(30, "0.0");
    p(0, "ENDSEC");

    /* TABLES */
    p(0, "SECTION"); p(2, "TABLES");
    p(0, "TABLE"); p(2, "LTYPE"); p(70, 1);
    p(0, "LTYPE"); p(2, "CONTINUOUS"); p(70, 64); p(3, "Solid line"); p(72, 65); p(73, 0); p(40, "0.0");
    p(0, "ENDTAB");
    const layers = [["WALLS", 7], ["OPENINGS", 30], ["FURN", 4], ["LABELS", 2], ["AREA", 8]];
    p(0, "TABLE"); p(2, "LAYER"); p(70, layers.length);
    layers.forEach(([nm, col]) => { p(0, "LAYER"); p(2, nm); p(70, 0); p(62, col); p(6, "CONTINUOUS"); });
    p(0, "ENDTAB");
    p(0, "TABLE"); p(2, "STYLE"); p(70, 1);
    p(0, "STYLE"); p(2, "STANDARD"); p(70, 0); p(40, "0.0"); p(41, "1.0"); p(50, "0.0"); p(71, 0); p(42, "2.5"); p(3, "txt"); p(4, "");
    p(0, "ENDTAB");
    p(0, "ENDSEC");

    /* BLOCKS */
    p(0, "SECTION"); p(2, "BLOCKS"); p(0, "ENDSEC");

    /* ENTITIES */
    p(0, "SECTION"); p(2, "ENTITIES");

    /* 벽체 = 두께 사각형 */
    plan.walls.forEach((w) => {
      const L = wallLen(w) || 1;
      const ux = (w.x2 - w.x1) / L, uy = (w.y2 - w.y1) / L;
      const nx = -uy * (w.t || 0.18) / 2, ny = ux * (w.t || 0.18) / 2;
      const c = [
        { x: w.x1 + nx, y: w.y1 + ny }, { x: w.x2 + nx, y: w.y2 + ny },
        { x: w.x2 - nx, y: w.y2 - ny }, { x: w.x1 - nx, y: w.y1 - ny }
      ];
      for (let i = 0; i < 4; i++) {
        const a = c[i], d = c[(i + 1) % 4];
        line("WALLS", a.x, a.y, d.x, d.y);
      }
    });

    /* 개구부 */
    plan.openings.forEach((o) => {
      const w = plan.walls.find((x) => x.id === o.wallId);
      if (!w) return;
      const L = wallLen(w), c = o.pos * L;
      const ux = (w.x2 - w.x1) / L, uy = (w.y2 - w.y1) / L;
      const nx = -uy, ny = ux;
      const half = (w.t || 0.18) / 2;
      const P = (d, s) => ({ x: w.x1 + ux * d + nx * s, y: w.y1 + uy * d + ny * s });
      [-half, half].forEach((s) => {
        const a = P(c - o.w / 2, s), b2 = P(c + o.w / 2, s);
        line("OPENINGS", a.x, a.y, b2.x, b2.y);
      });
      [c - o.w / 2, c + o.w / 2].forEach((d) => {
        const a = P(d, -half), b2 = P(d, half);
        line("OPENINGS", a.x, a.y, b2.x, b2.y);
      });
      if (o.kind !== "window") {
        const H = P(c - o.w / 2, 0);
        const ang = Math.atan2(ny, nx) - Math.PI / 2;
        const leaf = { x: H.x + Math.cos(ang) * o.w, y: H.y + Math.sin(ang) * o.w };
        line("OPENINGS", H.x, H.y, leaf.x, leaf.y);
        for (let i = 0; i < 8; i++) {
          const a1 = ang + (Math.PI / 2) * (i / 8), a2 = ang + (Math.PI / 2) * ((i + 1) / 8);
          line("OPENINGS",
            H.x + Math.cos(a1) * o.w, H.y + Math.sin(a1) * o.w,
            H.x + Math.cos(a2) * o.w, H.y + Math.sin(a2) * o.w);
        }
      }
    });

    /* 가구 */
    plan.furn.forEach((f) => {
      const d = FURN[f.kind] || FURN.table;
      const w = f.w || d.w, dd = f.d || d.d;
      const cs = Math.cos(f.rot || 0), sn = Math.sin(f.rot || 0);
      const pts = [[-w / 2, -dd / 2], [w / 2, -dd / 2], [w / 2, dd / 2], [-w / 2, dd / 2]].map(([x, y]) => ({
        x: f.x + x * cs - y * sn, y: f.y + x * sn + y * cs
      }));
      for (let i = 0; i < 4; i++) {
        const a = pts[i], b2 = pts[(i + 1) % 4];
        line("FURN", a.x, a.y, b2.x, b2.y);
      }
      text("FURN", f.x, f.y, 0.16, d.name);
    });

    /* 실명 + 면적 */
    plan.rooms.forEach((r) => {
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      text("LABELS", cx, cy + 0.12, 0.24, r.name);
      text("AREA", cx, cy - 0.22, 0.16, `${(roomArea(r)).toFixed(1)}m2 / ${(roomArea(r) / PYEONG).toFixed(1)}py`);
    });

    p(0, "ENDSEC"); p(0, "EOF");
    return out.join("\r\n") + "\r\n";
  }

  function download(filename, blob) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function exportDXF() {
    if (!S.plan || !S.plan.rooms.length) { setHint("먼저 평면도를 만들어 주세요."); return; }
    const dxf = buildDXF(S.plan);
    const nm = "평면도_" + new Date().toISOString().slice(0, 10) + ".dxf";
    download(nm, new Blob([dxf], { type: "application/dxf" }));
    setHint(`DXF 저장 완료 (${nm}) — AutoCAD에서 바로 열어 편집할 수 있습니다. 한글 실명은 \\U+ 유니코드로 기록됩니다.`);
  }

  /* ------------------------------------------------------------------ */
  /* 8. Three.js 3D 뷰어                                                 */
  /* ------------------------------------------------------------------ */
  function ensureThree() {
    if (window.THREE) return Promise.resolve();
    if (V.threePromise) return V.threePromise;
    V.threePromise = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "vendor/three.min.js";
      s.async = true;
      s.onload = () => res();
      s.onerror = () => { V.threePromise = null; rej(new Error("3D 엔진(vendor/three.min.js)을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.")); };
      document.head.appendChild(s);
    });
    return V.threePromise;
  }

  function tex(kind) {
    if (V.texCache[kind]) return V.texCache[kind];
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const rnd = (a, b) => a + Math.random() * (b - a);
    if (kind === "wood") {
      g.fillStyle = "#BE8C5C"; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 70; i++) {
        g.strokeStyle = `rgba(${110 + rnd(-20, 20) | 0},${70 + rnd(-15, 15) | 0},${38 + rnd(-12, 12) | 0},${rnd(0.05, 0.2)})`;
        g.lineWidth = rnd(0.6, 2.4);
        g.beginPath();
        const y = rnd(0, 256);
        g.moveTo(0, y);
        g.bezierCurveTo(70, y + rnd(-9, 9), 160, y + rnd(-9, 9), 256, y + rnd(-6, 6));
        g.stroke();
      }
      for (let i = 0; i < 5; i++) {
        g.strokeStyle = "rgba(90,55,30,.25)"; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(0, i * 51 + 25.5); g.lineTo(256, i * 51 + 25.5); g.stroke();
      }
    } else if (kind === "concrete") {
      g.fillStyle = "#A7ABAE"; g.fillRect(0, 0, 256, 256);
      const img = g.getImageData(0, 0, 256, 256);
      for (let i = 0; i < img.data.length; i += 4) {
        const n = (Math.random() - 0.5) * 26;
        img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
      }
      g.putImageData(img, 0, 0);
      for (let i = 0; i < 26; i++) {
        g.fillStyle = `rgba(140,145,148,${rnd(0.05, 0.16)})`;
        g.beginPath(); g.arc(rnd(0, 256), rnd(0, 256), rnd(6, 34), 0, 7); g.fill();
      }
      for (let i = 0; i < 14; i++) {
        g.strokeStyle = "rgba(90,95,98,.16)"; g.lineWidth = 1;
        g.beginPath(); g.moveTo(rnd(0, 256), rnd(0, 256)); g.lineTo(rnd(0, 256), rnd(0, 256)); g.stroke();
      }
    } else if (kind === "marble") {
      g.fillStyle = "#EFEDE8"; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 12; i++) {
        g.strokeStyle = `rgba(150,152,158,${rnd(0.12, 0.34)})`;
        g.lineWidth = rnd(0.8, 2.6);
        g.beginPath();
        let x = rnd(-20, 200), y = rnd(-20, 256);
        g.moveTo(x, y);
        for (let k = 0; k < 4; k++) { x += rnd(30, 90); y += rnd(-40, 40); g.lineTo(x, y); }
        g.stroke();
      }
      g.strokeStyle = "rgba(190,192,196,.7)"; g.lineWidth = 1;
      for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); }
    } else if (kind === "louver") {
      g.fillStyle = "#B07C4B"; g.fillRect(0, 0, 256, 256);
      for (let x = 0; x < 256; x += 12) {
        const lg = g.createLinearGradient(x, 0, x + 12, 0);
        lg.addColorStop(0, "rgba(90,55,28,.42)");
        lg.addColorStop(0.45, "rgba(255,235,210,.30)");
        lg.addColorStop(1, "rgba(70,42,20,.45)");
        g.fillStyle = lg; g.fillRect(x, 0, 12, 256);
      }
    } else if (kind === "brick") {
      g.fillStyle = "#E7DFD6"; g.fillRect(0, 0, 256, 256);
      const bh = 30, bw = 64;
      for (let row = 0, y = 0; y < 256; y += bh, row++) {
        for (let x = (row % 2 ? -bw / 2 : 0); x < 256; x += bw) {
          const r = 175 + rnd(-16, 16), gg = 96 + rnd(-14, 14), bb = 74 + rnd(-12, 12);
          g.fillStyle = `rgb(${r | 0},${gg | 0},${bb | 0})`;
          g.fillRect(x + 1.6, y + 1.6, bw - 3.2, bh - 3.2);
          g.fillStyle = "rgba(255,255,255,.06)";
          g.fillRect(x + 1.6, y + 1.6, bw - 3.2, 3);
        }
      }
    } else {
      g.fillStyle = "#F7F7F3"; g.fillRect(0, 0, 256, 256);
      const img = g.getImageData(0, 0, 256, 256);
      for (let i = 0; i < img.data.length; i += 4) {
        const n = (Math.random() - 0.5) * 7;
        img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
      }
      g.putImageData(img, 0, 0);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    V.texCache[kind] = t;
    return t;
  }

  function surfaceMat(presetId, rep) {
    const key = presetId + "|" + rep;
    if (V.matCache[key]) return V.matCache[key];
    const base = tex(presetId);
    const map = base.clone();
    map.needsUpdate = true;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(rep, rep);
    const m = new THREE.MeshStandardMaterial({ map: map, roughness: presetId === "marble" ? 0.35 : (presetId === "concrete" ? 0.92 : 0.72), metalness: 0.03 });
    V.matCache[key] = m;
    return m;
  }
  const repOf = (size) => clamp(Math.round((size || 3) / 1.6), 1, 6);

  async function ensureViewer() {
    if (V.ready) return true;
    if (V.pending) return V.pending;
    V.pending = (async () => {
      const host = $("s3dCanvasHost");
      if (!host) return false;
      try { await ensureThree(); } catch (e) { canvasMsg(e.message); V.pending = null; return false; }
      const msg = $("s3dCanvasMsg");
      if (msg) msg.hidden = true;
      try {
        const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.92;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:none";
        host.insertBefore(renderer.domElement, host.firstChild);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xEFF4FA);
        const camera = new THREE.PerspectiveCamera(55, 1, 0.05, 400);

        scene.add(new THREE.HemisphereLight(0xFFFFFF, 0xC9D6E4, 0.55));
        scene.add(new THREE.AmbientLight(0xFFFFFF, 0.16));
        const dl = new THREE.DirectionalLight(0xFFFFFF, 1.8);
        dl.position.set(9, 14, 7);
        dl.castShadow = true;
        dl.shadow.mapSize.set(1024, 1024);
        dl.shadow.camera.left = -25; dl.shadow.camera.right = 25;
        dl.shadow.camera.top = 25; dl.shadow.camera.bottom = -25;
        dl.shadow.camera.near = 1; dl.shadow.camera.far = 90;
        scene.add(dl);
        scene.add(dl.target);
        const fill = new THREE.DirectionalLight(0xFFFFFF, 0.35);
        fill.position.set(-8, 9, -10);
        scene.add(fill);

        V.renderer = renderer; V.scene = scene; V.camera = camera;
        V.cam.target = new THREE.Vector3();
        V.ready = true;
        bindViewer();
        if (window.ResizeObserver) new ResizeObserver(() => scheduleRender()).observe(host);
        buildModel();
        fitView();
        scheduleRender();
        return true;
      } catch (e) {
        canvasMsg("3D 뷰어를 시작할 수 없습니다: " + (e && e.message ? e.message : e));
        V.pending = null;
        return false;
      }
    })();
    return V.pending;
  }

  function canvasMsg(t) {
    const m = $("s3dCanvasMsg");
    if (m) { m.hidden = false; m.textContent = t; }
  }

  function disposeGroup(g) {
    if (!g) return;
    g.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }

  function buildModel() {
    if (!V.ready || !S.plan) return;
    if (V.group) {
      V.scene.remove(V.group);
      disposeGroup(V.group);
    }
    const plan = S.plan;
    const H = plan.wallH || 2.7;
    const g = new THREE.Group();
    V.wallMeshes = []; V.floorMeshes = [];
    const b = planBounds(plan);
    const cx = b.minX + b.w / 2, cz = -(b.minY + b.h / 2);

    /* 대지(바닥) */
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(b.w + 8, b.h + 8),
      new THREE.MeshStandardMaterial({ color: 0xD7E1EC, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, -0.10, cz);
    ground.receiveShadow = true;
    g.add(ground);

    /* 바닥 마감 */
    const fMat = surfaceMat(S.mats.floor, 3);
    plan.rooms.forEach((r) => {
      const geo = new THREE.BoxGeometry(Math.max(0.1, r.w), 0.08, Math.max(0.1, r.h));
      const m = new THREE.Mesh(geo, fMat);
      m.position.set(r.x + r.w / 2, -0.04, -(r.y + r.h / 2));
      m.receiveShadow = true;
      m.castShadow = false;
      m.userData.surf = "floor";
      g.add(m); V.floorMeshes.push(m);
    });

    /* 벽체 */
    plan.walls.forEach((w) => {
      const L = wallLen(w);
      if (L < 0.1) return;
      const t = w.t || 0.18;
      const ang = Math.atan2(w.y2 - w.y1, w.x2 - w.x1);
      const grp = new THREE.Group();
      grp.position.set((w.x1 + w.x2) / 2, 0, -(w.y1 + w.y2) / 2);
      grp.rotation.y = ang;
      const mat = surfaceMat(S.mats.wall, repOf(L));
      const matWH = surfaceMat(S.mats.wall, repOf(H));

      const ops = plan.openings.filter((o) => o.wallId === w.id)
        .map((o) => ({ a: clamp(o.pos * L - o.w / 2, 0, L), b: clamp(o.pos * L + o.w / 2, 0, L), sill: o.sill || 0, h: o.h, kind: o.kind }))
        .sort((p, q) => p.a - q.a);

      const addBox = (a0, a1, y0, y1, mm) => {
        const wid = a1 - a0, hh = y1 - y0;
        if (wid <= 0.005 || hh <= 0.005) return;
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(wid, hh, t), mm || mat);
        mesh.position.set((a0 + a1) / 2 - L / 2, (y0 + y1) / 2, 0);
        mesh.castShadow = true; mesh.receiveShadow = true;
        mesh.userData.surf = "wall";
        grp.add(mesh); V.wallMeshes.push(mesh);
      };

      let cur = 0;
      ops.forEach((o) => {
        if (o.a > cur) addBox(cur, o.a, 0, H);
        if (o.sill > 0.02) addBox(o.a, o.b, 0, o.sill);
        const head = o.sill + o.h;
        if (head < H - 0.02) addBox(o.a, o.b, head, H);
        cur = Math.max(cur, o.b);
      });
      if (cur < L) addBox(cur, L, 0, H);

      /* 창·문 프레임 + 유리 */
      const frameMat = new THREE.MeshStandardMaterial({ color: w.ext ? 0x3B4552 : 0xFFFFFF, roughness: 0.6 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xCFE4F2, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.34 });
      ops.forEach((o) => {
        const fw = 0.06, dep = t + 0.03;
        const head = o.sill + o.h;
        const mk = (wid, hh, xx, yy) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(wid, hh, dep), frameMat);
          m.position.set(xx - L / 2, yy, 0); m.castShadow = true; grp.add(m);
        };
        mk(fw, o.h, o.a + fw / 2, o.sill + o.h / 2);
        mk(fw, o.h, o.b - fw / 2, o.sill + o.h / 2);
        mk(Math.max(0.05, o.b - o.a), fw, (o.a + o.b) / 2, head - fw / 2);
        if (o.sill > 0.05) mk(Math.max(0.05, o.b - o.a), fw, (o.a + o.b) / 2, o.sill + fw / 2);
        if (o.kind === "window") {
          const gl = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(0.05, o.b - o.a - fw * 2), Math.max(0.05, o.h - fw * 2)), glassMat);
          gl.position.set((o.a + o.b) / 2 - L / 2, o.sill + o.h / 2, 0);
          grp.add(gl);
        } else if (o.kind !== "window" && o.h > 1.6) {
          /* 문짝 — 살짝 열린 상태 */
          const doorMat = new THREE.MeshStandardMaterial({ color: 0xE8E4DC, roughness: 0.55 });
          const leafW = Math.max(0.1, o.b - o.a - 0.04);
          const hinge = new THREE.Group();
          hinge.position.set(o.a - L / 2 + 0.02, o.sill, 0);
          hinge.rotation.y = -0.42;
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, o.h - 0.04, 0.04), doorMat);
          leaf.position.set(leafW / 2, (o.h - 0.04) / 2, 0);
          leaf.castShadow = true;
          hinge.add(leaf);
          grp.add(hinge);
        }
      });
      g.add(grp);
    });

    /* 가구 */
    plan.furn.forEach((f) => {
      const d = FURN[f.kind] || FURN.table;
      const grp = new THREE.Group();
      grp.position.set(f.x, 0, -f.y);
      grp.rotation.y = -(f.rot || 0);
      const c = new THREE.Color(d.color);
      const mat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.62 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(f.w, d.h, f.d), mat);
      base.position.y = d.h / 2;
      base.castShadow = true; base.receiveShadow = true;
      grp.add(base);
      if (f.kind === "sofa") {
        const back = new THREE.Mesh(new THREE.BoxGeometry(f.w, 0.42, 0.16), mat);
        back.position.set(0, d.h + 0.18, -f.d / 2 + 0.08);
        back.castShadow = true; grp.add(back);
      } else if (f.kind === "bed") {
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(f.w * 0.72, 0.10, 0.34), new THREE.MeshStandardMaterial({ color: 0xF8FAFC, roughness: 0.9 }));
        pillow.position.set(0, d.h + 0.06, -f.d / 2 + 0.34); grp.add(pillow);
        const hb = new THREE.Mesh(new THREE.BoxGeometry(f.w, 0.5, 0.08), mat);
        hb.position.set(0, d.h * 0.6, -f.d / 2 - 0.02); grp.add(hb);
      } else if (f.kind === "counter" || f.kind === "kitchen" || f.kind === "island") {
        const top = new THREE.Mesh(new THREE.BoxGeometry(f.w + 0.05, 0.05, f.d + 0.05),
          new THREE.MeshStandardMaterial({ color: 0xEDEAE4, roughness: 0.35 }));
        top.position.y = d.h + 0.02; top.castShadow = true; grp.add(top);
      }
      grp.userData.furn = true;
      g.add(grp);
    });

    V.group = g;
    V.scene.add(g);
    const dl = V.scene.children.find((o) => o.isDirectionalLight && o.castShadow);
    if (dl) {
      dl.position.set(cx + 10, 18, cz + 12);
      dl.target.position.set(cx, 0, cz);
      dl.target.updateMatrixWorld();
    }
  }

  function fitView() {
    if (!S.plan) return;
    const b = planBounds(S.plan);
    V.cam.target.set(b.minX + b.w / 2, (S.plan.wallH || 2.7) * 0.42, -(b.minY + b.h / 2));
    V.cam.radius = Math.max(b.w, b.h) * 1.22 + 2.5;
    V.cam.theta = -0.85;
    V.cam.phi = 1.0;
    scheduleRender();
  }

  function scheduleRender() {
    if (!V.ready) return;
    if (V.raf) return;
    V.raf = requestAnimationFrame(() => { V.raf = 0; drawView(); });
  }

  function drawView() {
    if (!V.ready) return;
    const host = $("s3dCanvasHost");
    if (!host) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (w < 20 || h < 20) return;
    V.renderer.setSize(w, h, false);
    V.camera.aspect = w / h;
    V.camera.fov = V.cam.fov;
    V.camera.updateProjectionMatrix();
    const t = V.cam.target;
    const r = V.cam.radius;
    V.camera.position.set(
      t.x + r * Math.sin(V.cam.phi) * Math.sin(V.cam.theta),
      t.y + r * Math.cos(V.cam.phi),
      t.z + r * Math.sin(V.cam.phi) * Math.cos(V.cam.theta)
    );
    V.camera.lookAt(t);
    V.renderer.render(V.scene, V.camera);
  }

  let viewerBound = false;
  function bindViewer() {
    if (viewerBound) return;
    viewerBound = true;
    const cv = V.renderer.domElement;

    cv.addEventListener("pointerdown", (e) => {
      cv.setPointerCapture(e.pointerId);
      V.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      V.moved = 0;
      if (V.pointers.size === 1) V.drag = { x: e.clientX, y: e.clientY, pan: e.shiftKey || e.button === 2 };
      if (V.pointers.size === 2) {
        const [a, b] = [...V.pointers.values()];
        V.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), r: V.cam.radius };
      }
    });
    cv.addEventListener("pointermove", (e) => {
      if (!V.pointers.has(e.pointerId)) return;
      V.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (V.pointers.size >= 2 && V.pinch) {
        const [a, b] = [...V.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        V.cam.radius = clamp(V.pinch.r * (V.pinch.d / d), 1.2, 120);
        scheduleRender();
        return;
      }
      if (!V.drag) return;
      const dx = e.clientX - V.drag.x, dy = e.clientY - V.drag.y;
      V.drag.x = e.clientX; V.drag.y = e.clientY;
      V.moved += Math.abs(dx) + Math.abs(dy);
      if (V.drag.pan) {
        const s = V.cam.radius * 0.0016;
        const right = new THREE.Vector3(Math.cos(V.cam.theta), 0, -Math.sin(V.cam.theta));
        const fwd = new THREE.Vector3(Math.sin(V.cam.theta), 0, Math.cos(V.cam.theta));
        V.cam.target.addScaledVector(right, -dx * s);
        V.cam.target.addScaledVector(fwd, dy * s);
      } else {
        V.cam.theta -= dx * 0.0062;
        V.cam.phi = clamp(V.cam.phi - dy * 0.0048, 0.16, 1.52);
      }
      scheduleRender();
    });
    const up = (e) => {
      V.pointers.delete(e.pointerId);
      if (V.pointers.size < 2) V.pinch = null;
      if (V.pointers.size === 0) {
        if (V.moved < 6 && e.type === "pointerup") pickSurface(e);
        V.drag = null;
      }
    };
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", (e) => {
      e.preventDefault();
      V.cam.radius = clamp(V.cam.radius * Math.exp(e.deltaY * 0.0011), 1.2, 120);
      scheduleRender();
    }, { passive: false });
    cv.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  function pickSurface(e) {
    if (!V.ready) return;
    const host = $("s3dCanvasHost");
    const r = host.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, V.camera);
    const targets = V.wallMeshes.concat(V.floorMeshes);
    const hit = ray.intersectObjects(targets, false)[0];
    if (!hit) return;
    const surf = hit.object.userData.surf;
    if (surf === "wall") { S.mats.wall = currentPick("wall"); }
    if (surf === "floor") { S.mats.floor = currentPick("floor"); }
    buildModel();
    renderMatChips();
    renderEstimate();
    setHint(surf === "wall" ? "벽체 전체에 마감재를 적용했습니다." : "바닥 전체에 마감재를 적용했습니다.");
  }
  function currentPick() { return S._pick || S.mats.wall; }

  function setView(kind, roomId) {
    if (!V.ready || !S.plan) return;
    const b = planBounds(S.plan);
    const H = S.plan.wallH || 2.7;
    if (kind === "iso") {
      V.cam.target.set(b.minX + b.w / 2, H * 0.4, -(b.minY + b.h / 2));
      V.cam.radius = Math.max(b.w, b.h) * 1.25 + 2; V.cam.theta = -0.85; V.cam.phi = 1.02; V.cam.fov = 55;
    } else if (kind === "top") {
      V.cam.target.set(b.minX + b.w / 2, 0, -(b.minY + b.h / 2));
      V.cam.radius = Math.max(b.w, b.h) * 1.7 + 2; V.cam.theta = 0; V.cam.phi = 0.2; V.cam.fov = 45;
    } else if (kind === "front") {
      V.cam.target.set(b.minX + b.w / 2, H * 0.45, -(b.minY + b.h / 2));
      V.cam.radius = Math.max(b.w, b.h) * 1.7 + 2; V.cam.theta = 0; V.cam.phi = 1.42; V.cam.fov = 60;
    } else if (kind === "room" && roomId) {
      const rr = S.plan.rooms.find((x) => x.id === roomId);
      if (!rr) return;
      V.cam.target.set(rr.x + rr.w / 2, 1.25, -(rr.y + rr.h / 2));
      V.cam.radius = Math.max(2.2, Math.min(rr.w, rr.h) * 1.15);
      V.cam.theta = -0.5; V.cam.phi = 1.32; V.cam.fov = 72;
    }
    const fovEl = $("s3dFov");
    if (fovEl) fovEl.value = V.cam.fov;
    const fovOut = $("s3dFovOut");
    if (fovOut) fovOut.textContent = V.cam.fov + "°";
    scheduleRender();
  }

  /* ------------------------------------------------------------------ */
  /* 9. 캡처 · 프롬프트 · Gemini                                          */
  /* ------------------------------------------------------------------ */
  function captureShot() {
    if (!V.ready) { setStatus("s3dStatus3d", "3D 뷰어가 아직 준비되지 않았습니다.", "err"); return null; }
    drawView();
    const url = V.renderer.domElement.toDataURL("image/png");
    S.shot3d = url;
    const img = $("s3dShotImg");
    if (img) { img.src = url; img.hidden = false; }
    const ph = $("s3dShotPh"); if (ph) ph.hidden = true;
    const c1 = $("s3dCmpImg1");
    if (c1) { c1.src = url; c1.hidden = false; }
    const cp1 = $("s3dCmpPh1"); if (cp1) cp1.hidden = true;
    const tag = $("s3dTag3d"); if (tag) tag.textContent = "캡처됨";
    setStatus("s3dStatus3d", "3D 구도 캡처 완료 — 이 이미지가 AI 투시도의 기준이 됩니다.", "ok");
    return url;
  }

  function planSummary() {
    const p = S.plan || newPlan();
    const m = metrics();
    const rooms = p.rooms.map((r) => `${r.name} ${nf(roomArea(r), 1)}㎡`).join(", ");
    return {
      rooms: rooms || "미정",
      total: `${nf(m.floor, 1)}㎡ (${nf(m.floor / PYEONG, 1)}평)`,
      wallH: `${nf(p.wallH || 2.7, 2)}m`,
      walls: `${nf(m.wallLen, 1)}m`,
      open: `문 ${m.doors}개, 창 ${m.windows}개`,
      mat: `벽 ${MATMAP[S.mats.wall].name} / 바닥 ${MATMAP[S.mats.floor].name}`
    };
  }

  function composePrompt() {
    const s = planSummary();
    const extra = ($("s3dExtra") && $("s3dExtra").value || "").trim();
    const hasRef = !!(S.refImg);
    const lines = [
      "제공된 이미지는 실제 시공될 공간의 3D 모델 구도입니다. 이 구도(벽·창·문 위치, 카메라 시점, 원근)를 그대로 유지하면서 사진처럼 사실적인 인테리어 투시도로 다시 렌더링해 주세요.",
      hasRef ? "참고 사진의 분위기·색감·조명을 따르되, 공간 구조는 3D 모델을 기준으로 합니다." : "",
      `공간 구성: ${s.rooms}`,
      `총 바닥면적: ${s.total} · 층고 ${s.wallH} · 벽체 총길이 ${s.walls} · ${s.open}`,
      `마감재: ${s.mat}`,
      extra ? `추가 요청: ${extra}` : "",
      "표현: 자연광이 들어오는 실내, 부드러운 그림자, 35mm 렌즈 느낌, 과장된 HDR·CG 느낌 금지, 사람 없음, 가구 배치 유지, 텍스트·워터마크 없음."
    ].filter(Boolean);
    const txt = lines.join("\n");
    const ta = $("s3dPromptText");
    if (ta) ta.value = txt;
    S.aiPrompt = txt;
    return txt;
  }

  function getKey() {
    try { return localStorage.getItem(K_KEY) || ""; } catch (e) { return ""; }
  }
  function setKey(v) {
    try { if (v) localStorage.setItem(K_KEY, v); else localStorage.removeItem(K_KEY); } catch (e) { }
  }

  function dataUrlParts(url) {
    const m = /^data:([^;]+);base64,(.*)$/.exec(url || "");
    if (!m) return null;
    return { mime: m[1], data: m[2] };
  }

  async function geminiCall(model, key, body) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch (e) { }
    if (!res.ok) {
      const msg = (json && json.error && json.error.message) || text.slice(0, 180);
      const err = new Error(msg);
      err.status = res.status;
      err.apiStatus = json && json.error && json.error.status;
      throw err;
    }
    return json;
  }

  function errText(e) {
    if (!e) return "알 수 없는 오류";
    if (e.status === 400 && /api key/i.test(e.message || "")) return "API 키가 올바르지 않습니다. Google AI Studio에서 발급한 키인지 확인해 주세요.";
    if (e.status === 403) return "이 키로는 해당 모델을 쓸 수 없습니다(403). Google AI Studio에서 모델 사용 설정을 확인해 주세요.";
    if (e.status === 429) return "무료 사용 한도를 넘었습니다(429). 잠시 후 다시 시도해 주세요.";
    if (e.status === 404) return "모델을 찾을 수 없습니다(404).";
    if (e.status >= 500) return "Google 서버 오류(" + e.status + ")입니다. 잠시 후 다시 시도해 주세요.";
    return (e.status ? "[" + e.status + "] " : "") + (e.message || String(e));
  }

  /* 이미지 모델 호출 공통 루틴 — 성공하면 dataURL 반환 */
  async function runImage(key, parts) {
    const models = ["gemini-2.5-flash-image", "gemini-2.5-flash-image-preview", "gemini-2.0-flash-preview-image-generation"];
    let lastErr = null;
    for (let i = 0; i < models.length; i++) {
      try {
        let json;
        try {
          json = await geminiCall(models[i], key, { contents: [{ role: "user", parts: parts }], generationConfig: { responseModalities: ["IMAGE"] } });
        } catch (e) {
          if (e.status === 400 && /responseModalities|generationConfig/i.test(e.message || "")) {
            json = await geminiCall(models[i], key, { contents: [{ role: "user", parts: parts }] });
          } else throw e;
        }
        const cand = (json.candidates && json.candidates[0]) || null;
        const cparts = (cand && cand.content && cand.content.parts) || [];
        const img = cparts.find((p) => p.inlineData || p.inline_data);
        if (img) {
          const d = img.inlineData || img.inline_data;
          const mime = d.mimeType || d.mime_type || "image/png";
          return `data:${mime};base64,${d.data}`;
        }
        const txt = cparts.map((p) => p.text).filter(Boolean).join(" ").trim();
        lastErr = new Error(txt || "이미지가 반환되지 않았습니다. 프롬프트를 조금 바꿔 다시 시도해 보세요.");
        break;
      } catch (e) {
        lastErr = e;
        if (e.status === 404) continue;
        if (e.status === 400 && /model/i.test(e.message || "")) continue;
        throw e;
      }
    }
    throw lastErr || new Error("이미지를 만들지 못했습니다.");
  }

  function showAiResult(url) {
    S.aiImg = url;
    const im = $("s3dAiImg");
    if (im) { im.src = url; im.hidden = false; }
    const ph = $("s3dAiPh"); if (ph) ph.hidden = true;
    const tag = $("s3dTagAi"); if (tag) tag.textContent = "완료";
    const useBtn = $("s3dUseAiBtn"); if (useBtn) useBtn.hidden = false;
  }

  async function generateAI() {
    const key = ($("s3dKey") && $("s3dKey").value || "").trim() || getKey();
    if (!key) { setStatus("s3dStatus5", "Gemini API 키가 필요합니다. (1·2·3단계와 견적은 키 없이 무료로 동작합니다)", "err"); return; }
    if (!S.shot3d) { captureShot(); }
    if (!S.shot3d) return;
    const prompt = ($("s3dPromptText") && $("s3dPromptText").value || "").trim() || composePrompt();
    const parts = [{ text: prompt }];
    const shot = dataUrlParts(S.shot3d);
    if (shot) parts.push({ inline_data: { mime_type: "image/png", data: shot.data } });
    if (S.refImg) {
      const ref = dataUrlParts(S.refImg);
      if (ref) parts.push({ inline_data: { mime_type: ref.mime, data: ref.data } });
    }
    const btn = $("s3dGen");
    if (btn) btn.disabled = true;
    setStatus("s3dStatus5", '<span class="s3d-spin"></span>AI 실사 투시도를 생성하는 중… (10~30초 걸립니다)', "wait");
    try {
      const url = await runImage(key, parts);
      showAiResult(url);
      S.aiBase = url;
      const rt = $("s3dRefineTag"); if (rt) rt.textContent = "기준: 방금 만든 AI 결과";
      setStatus("s3dStatus5", "AI 실사 투시도 생성 완료 — 3D 구도와 비교하고, 아래에서 <b>수정 재요청</b>도 해 보세요.", "ok");
      if ($("s3dRefineBox")) $("s3dRefineBox").hidden = false;
    } catch (e) {
      setStatus("s3dStatus5", errText(e), "err");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* 생성된 AI 투시도를 기준 이미지로 삼아 문장 하나로 다시 렌더 */
  async function refineAI() {
    const key = ($("s3dKey") && $("s3dKey").value || "").trim() || getKey();
    if (!key) { setStatus("s3dStatus5", "Gemini API 키가 필요합니다.", "err"); return; }
    if (!S.aiBase) { setStatus("s3dStatus5", "먼저 AI 투시도를 만들거나, 결과에서 '이 결과로 수정 요청'을 눌러 주세요.", "err"); return; }
    const req = ($("s3dRefineText") && $("s3dRefineText").value || "").trim();
    if (!req) { setStatus("s3dStatus5", "수정 요청을 한 줄로 적어 주세요. 예) 왼쪽은 창고로 막고 벽면에 거울 추가", "err"); return; }
    const s = planSummary();
    const base = dataUrlParts(S.aiBase);
    if (!base) { setStatus("s3dStatus5", "기준 이미지를 읽을 수 없습니다. 다시 생성해 주세요.", "err"); return; }
    const prompt = [
      "아래는 이전에 생성한 실내 투시도입니다. 구도·원근·창과 문의 위치·주요 가구 배치는 그대로 유지하고, 다음 수정 요청만 반영해 다시 렌더링하세요.",
      "수정 요청: " + req,
      `공간: ${s.rooms} / ${s.total} / 층고 ${s.wallH}`,
      `마감: ${s.mat}`,
      "사진처럼 사실적으로, 과장된 HDR·CG 느낌 금지, 사람·텍스트·워터마크 없음."
    ].join("\n");
    const parts = [{ text: prompt }, { inline_data: { mime_type: base.mime, data: base.data } }];
    const btn = $("s3dRefineBtn");
    if (btn) btn.disabled = true;
    setStatus("s3dStatus5", '<span class="s3d-spin"></span>수정 요청을 반영해 다시 렌더링하는 중… (10~30초)', "wait");
    try {
      const url = await runImage(key, parts);
      showAiResult(url);
      S.aiBase = url;
      const rt = $("s3dRefineTag"); if (rt) rt.textContent = "기준: 수정 반영 결과";
      if ($("s3dRefineText")) $("s3dRefineText").value = "";
      setStatus("s3dStatus5", "수정 반영 완료 — 마음에 들 때까지 이어서 요청할 수 있습니다.", "ok");
    } catch (e) {
      setStatus("s3dStatus5", errText(e), "err");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* 손스케치 → AI 평면 추출 */
  async function visionParse() {
    const key = ($("s3dKey") && $("s3dKey").value || "").trim() || getKey();
    if (!key) { setHint("AI 스케치 판독에는 Gemini API 키가 필요합니다. (말로 만들기·샘플은 키 없이 무료)"); return; }
    if (!S.sketchImg) { setHint("먼저 손스케치나 평면도 이미지를 올려 주세요."); return; }
    const wh = Math.max(2, num($("s3dWallHin") && $("s3dWallHin").value) || 2.7);
    const spanW = Math.max(2, num($("s3dSpanW") && $("s3dSpanW").value) || 0);
    const parts = [{ text:
      "이미지는 건축 평면도 손스케치 또는 도면 사진입니다. 벽체(외벽·내벽), 문, 창문, 실(방) 이름을 읽어 JSON만 출력하세요.\n" +
      "형식: {\"width\":숫자,\"depth\":숫자,\"rooms\":[{\"name\":\"거실\",\"x\":0,\"y\":0,\"w\":4.5,\"h\":3.8}],\"doors\":[{\"x\":1.2,\"y\":0,\"rot\":0}],\"windows\":[{\"x\":2.0,\"y\":6.4,\"rot\":0}]}\n" +
      "규칙: 단위는 m, 좌표는 평면 좌하단 기준, 방은 서로 겹치지 않는 축정렬 사각형으로 바꿔 근사할 것. " +
      (spanW ? `전체 가로 폭은 ${spanW}m 로 맞출 것. ` : "") +
      "읽을 수 없는 값은 추정하되 0~30m 범위로. 설명·코드블록 없이 JSON 데이터만."
    }];
    const d = dataUrlParts(S.sketchImg);
    if (d) parts.push({ inline_data: { mime_type: d.mime, data: d.data } });

    const btn = $("s3dVisionBtn");
    if (btn) btn.disabled = true;
    setHint("AI가 스케치를 읽는 중… (10~20초)");
    try {
      const json = await geminiCall("gemini-2.5-flash", key, {
        contents: [{ role: "user", parts: parts }],
        generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
      });
      const cparts = (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts) || [];
      let txt = cparts.map((p) => p.text).filter(Boolean).join(" ");
      txt = txt.replace(/```json|```/g, "").trim();
      const obj = JSON.parse(txt);
      const plan = planFromJSON(obj, wh);
      if (!plan || !plan.rooms.length) throw new Error("방을 읽지 못했습니다. 더 밝고 정면인 사진을 써 보세요.");
      applyPlan(plan);
      setHint(`스케치 판독 완료 — 방 ${plan.rooms.length}개, 문·창 ${plan.openings.length}개. 2단계에서 다듬어 보세요.`);
    } catch (e) {
      setHint("AI 판독 실패: " + errText(e));
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function planFromJSON(obj, wallH) {
    if (!obj || !Array.isArray(obj.rooms)) return null;
    const rooms = obj.rooms.map((r, i) => ({
      id: uid("rm"), type: "room", name: String(r.name || "방 " + (i + 1)).slice(0, 20),
      x: r3(num(r.x)), y: r3(num(r.y)), w: r3(clamp(num(r.w), 0.4, 40)), h: r3(clamp(num(r.h), 0.4, 40)),
      color: ROOMCOL[i % ROOMCOL.length]
    })).filter((r) => r.w > 0.3 && r.h > 0.3);
    if (!rooms.length) return null;
    const plan = newPlan("AI 판독 평면도");
    plan.wallH = wallH || 2.7;
    plan.rooms = rooms;
    plan.walls = deriveWalls(plan);
    plan.openings = autoOpenings(plan);
    /* AI가 준 문·창 위치가 있으면 그 근처 벽에 배치 */
    (obj.windows || []).forEach((w) => {
      const wl = nearestWallIn(plan, num(w.x), num(w.y), 1.2);
      if (!wl) return;
      const L = wallLen(wl);
      plan.openings.push({ id: uid("o"), wallId: wl.id, pos: 0.5, w: 1.5, h: 1.2, sill: 0.9, kind: "window" });
    });
    plan.furn = autoFurniture(plan, {});
    return plan;
  }

  function nearestWallIn(plan, x, y, max) {
    let best = null, bd = max;
    plan.walls.forEach((w) => {
      const L = wallLen(w) || 1;
      const t = clamp(((x - w.x1) * (w.x2 - w.x1) + (y - w.y1) * (w.y2 - w.y1)) / (L * L), 0, 1);
      const d = Math.hypot(x - (w.x1 + (w.x2 - w.x1) * t), y - (w.y1 + (w.y2 - w.y1) * t));
      if (d < bd) { bd = d; best = w; }
    });
    return best;
  }

  function num(v) { const n = parseFloat(String(v == null ? "" : v).replace(/,/g, "")); return isFinite(n) ? n : 0; }

  function applyPlan(plan) {
    S.plan = plan;
    S.view.sel = null;
    S.view.wallPending = null;
    renderSVG(); renderRooms(); renderEstimate();
    if (V.ready) { buildModel(); fitView(); }
    persist();
    composePrompt();
  }

  /* ------------------------------------------------------------------ */
  /* 10. 물량 · 마감 견적 · 공정표                                        */
  /* ------------------------------------------------------------------ */
  function defaultPrice(k) {
    const m = metrics();
    const wm = MATMAP[S.mats.wall] || MATMAP.paint;
    const fm = MATMAP[S.mats.floor] || MATMAP.wood;
    const furnSum = (S.plan.furn || []).reduce((a, f) => a + ((FURN[f.kind] || {}).price || 0), 0);
    const furnCnt = (S.plan.furn || []).length || 1;
    switch (k) {
      case "floor": return fm.pFloor;
      case "wall": return wm.pWall;
      case "ceiling": return 32000;
      case "door": return 480000;
      case "window": return 420000;
      case "furn": return Math.round(furnSum / furnCnt);
      case "elec": return 58000;
      case "plumb": return 42000;
      case "wood": return 26000;
      case "demo": return 32000;
      case "lift": return 12000;
      default: return 0;
    }
  }

  function estRows() {
    const m = metrics();
    const p = S.plan || newPlan();
    const furnCnt = (p.furn || []).length;
    const furnSum = (p.furn || []).reduce((a, f) => a + ((FURN[f.kind] || {}).price || 0), 0);
    const rows = [
      { k: "floor", label: "바닥 마감", spec: (MATMAP[S.mats.floor] || {}).name, qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "wall", label: "벽 마감", spec: (MATMAP[S.mats.wall] || {}).name, qty: m.wallArea, unit: "㎡", fixedTotal: null },
      { k: "ceiling", label: "천장 마감(석고+도장)", spec: "경량철골·석고 2P", qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "door", label: "문(도어)", spec: "실내 도어 세트", qty: m.doors, unit: "개", fixedTotal: null },
      { k: "window", label: "창호", spec: "시스템창(복층유리)", qty: m.winArea, unit: "㎡", fixedTotal: null },
      { k: "furn", label: "가구·붙박이", spec: furnCnt + "점", qty: furnCnt, unit: "점", fixedTotal: furnSum },
      { k: "elec", label: "전기·조명", spec: "배선·콘센트·조명", qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "plumb", label: "설비(급배수·위생)", spec: "급배수·위생기구 배관", qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "wood", label: "목공(몰딩·가벽)", spec: "MDF·몰딩", qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "demo", label: "철거·반출", spec: "기존 마감 철거", qty: m.floor, unit: "㎡", fixedTotal: null },
      { k: "lift", label: "양중·폐기물·보양", spec: "자재 양중·폐기물 처리", qty: m.floor, unit: "㎡", fixedTotal: null }
    ];
    rows.forEach((r) => {
      r.price = (S.prices[r.k] != null) ? S.prices[r.k] : defaultPrice(r.k);
      r.total = r.fixedTotal != null ? r.fixedTotal : Math.round(r.qty * r.price);
    });
    const sub = rows.reduce((a, r) => a + r.total, 0);
    const mgmt = S.mgmt ? Math.round(sub * 0.08) : 0;
    const vat = S.vat ? Math.round((sub + mgmt) * 0.1) : 0;
    return { rows, sub, mgmt, vat, total: sub + mgmt + vat, m, furnSum };
  }

  function renderEstimate() {
    if (!$("s3dEstBody") || !S.plan) return;
    const e = estRows();
    $("s3dEstBody").innerHTML = e.rows.map((r) => `
      <tr>
        <td class="l"><b>${esc3(r.label)}</b><br><span class="s3d-mini">${esc3(r.spec || "")}</span></td>
        <td class="r">${nf(r.qty, 1)} ${r.unit}</td>
        <td class="r"><input type="number" data-price="${r.k}" value="${Math.round(r.price)}" min="0" step="1000" style="width:104px"></td>
        <td class="r"><b>${won(r.total)}</b></td>
      </tr>`).join("");
    $("s3dEstBody").querySelectorAll("input[data-price]").forEach((inp) => {
      inp.addEventListener("change", () => {
        S.prices[inp.dataset.price] = Math.max(0, num(inp.value));
        try { localStorage.setItem(K_PRICE, JSON.stringify(S.prices)); } catch (e) { }
        renderEstimate();
      });
    });
    const m = e.m;
    const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    set("s3dEstSub", won(e.sub) + "원");
    set("s3dEstMgmt", won(e.mgmt) + "원");
    set("s3dEstVat", won(e.vat) + "원");
    set("s3dEstTotal", won(e.total) + "원");
    set("s3dEstArea", `${nf(m.floor, 1)}㎡ · ${nf(m.floor / PYEONG, 1)}평`);
    set("s3dEstWall", `${nf(m.wallLen, 1)}m`);
    set("s3dEstWallArea", `${nf(m.wallArea, 1)}㎡`);
    set("s3dEstPyeongPrice", m.pyeong > 0 ? `${nf(e.total / m.pyeong / 10000, 0)}만원/평` : "-");
    renderSchedule();
  }

  const SCHED = {
    new: [
      { n: "설계·인허가", w: 5 },
      { n: "터파기·기초", w: 3 },
      { n: "골조·슬래브", w: 7 },
      { n: "설비·전기 배관", w: 4 },
      { n: "목공·창호", w: 3 },
      { n: "바닥·도장 마감", w: 3 },
      { n: "준공검사·입주", w: 2 }
    ],
    reno: [
      { n: "설계·인허가(신고)", w: 3 },
      { n: "철거·반출", w: 2 },
      { n: "설비·전기", w: 3 },
      { n: "목공·창호", w: 3 },
      { n: "바닥·도장 마감", w: 2 },
      { n: "준공·입주", w: 2 }
    ]
  };

  function schedRows() {
    const m = metrics();
    const factor = clamp(m.floor / 80, 0.75, 1.5);
    const base = SCHED[S.buildType] || SCHED.reno;
    let at = 0;
    const rows = base.map((p, i) => {
      const w = Math.max(1, Math.round(p.w * factor * 2) / 2);
      const r = { name: p.n, start: at, weeks: w, idx: i % 6 };
      at += w;
      return r;
    });
    return { rows, total: at };
  }

  function renderSchedule() {
    const host = $("s3dGantt");
    if (!host) return;
    const s = schedRows();
    const tick = [];
    for (let w = 0; w <= s.total; w += Math.max(1, Math.round(s.total / 6))) tick.push(w + "주");
    host.innerHTML = `
      <div class="s3d-weekscale"><span></span><div class="sc">${tick.map((t) => `<span>${t}</span>`).join("")}</div><span></span></div>
      ${s.rows.map((r) => `
        <div class="s3d-grow-line">
          <span>${esc3(r.name)}</span>
          <div class="s3d-bar"><i class="w${r.idx + 1}" style="left:${(r.start / s.total) * 100}%;width:${(r.weeks / s.total) * 100}%"></i></div>
          <span class="wk">${r.weeks}주</span>
        </div>`).join("")}
      <p class="s3d-mini" style="margin-top:6px">총 공사기간 약 <b>${nf(s.total, 1)}주</b> (${esc3(S.buildType === "new" ? "신축" : "리모델링")} · 바닥면적 기준 자동 산정) · 검사·승인 기간은 관할 관청 일정에 따라 달라집니다.</p>
    `;
  }

  /* ------------------------------------------------------------------ */
  /* 11. 건축 vs 구조 도면 1차 교차검수                                    */
  /* ------------------------------------------------------------------ */
  const CHECKS = [
    { id: "level", name: "층고·SL 레벨", pt: "건축 단면의 층고(F2F)·마감레벨(F.L, -SL)과 구조 도면의 슬래브 상단·보 밑 레벨이 같은 값인지", ex: "예: 건축 층고 2,700 / 구조 2,760, 마감 30 vs 50mm" },
    { id: "slab", name: "슬래브 두께", pt: "구조평면·일람표의 슬래브 두께가 같은지(지하·옥상·화장실 물구배 하향 두께 포함)", ex: "예: 건축 표기 175 / 구조 일람표 200mm" },
    { id: "stair", name: "계단 단수·길이", pt: "층고로 계산한 단수와 도면 단수가 맞는지, 챌 높이·단 폭·계단참 길이가 건축·구조에서 동일한지", ex: "예: 층고 2,800 / 챌 175 = 16단인데 도면은 15단" },
    { id: "member", name: "기둥·보 부호·웹 두께", pt: "기둥(C)·보(G) 부호가 평면·일람표·상세에서 동일한지, H형강 웹/플랜지 두께 표기(예: H-300×300×10×15)가 일치하는지", ex: "예: 평면 G1 / 일람표 G2, 웹 9 vs 10mm" },
    { id: "list", name: "일람표 누락 부재", pt: "구조평면에 그려진 부재가 부재일람표에 모두 있는지(반대 방향 포함), 캔틸레버·드롭보·슬래브 개구부 보강 누락", ex: "예: 평면 SB3 3개 / 일람표 2개" },
    { id: "joint", name: "접합 상세·거셋 플레이트", pt: "접합 상세도 유무, 거셋 플레이트 크기·볼트 수·간격, 베이스플레이트 앵커 규격이 구조도면과 일치하는지", ex: "예: 상세도에 거셋 200×200, 일람표는 250×250" }
  ];
  const CHK_FILE_LABELS = { arch_plan: "건축 평면도", arch_sec: "건축 단면도", str_plan: "구조 평면도", str_sched: "구조 일람표·상세" };

  function bindChkFiles() {
    document.querySelectorAll("#s3dChkFiles [data-file]").forEach((box) => {
      if (box._bound) return;
      box._bound = true;
      box.addEventListener("click", () => {
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = "image/*";
        inp.style.display = "none";
        document.body.appendChild(inp);
        inp.addEventListener("change", () => {
          const f = inp.files && inp.files[0];
          if (!f) { inp.remove(); return; }
          const rd = new FileReader();
          rd.onload = () => {
            const k = box.dataset.file;
            S.chkFiles[k] = rd.result;
            box.innerHTML = `<span>✓ ${esc3(CHK_FILE_LABELS[k])}</span><img src="${rd.result}" alt="">`;
            inp.remove();
            const cnt = Object.values(S.chkFiles).filter(Boolean).length;
            setStatus("s3dChkStatus", `${cnt}장 올라왔습니다. 2장 이상이면 AI 대조가 가능합니다.`, "ok");
          };
          rd.readAsDataURL(f);
        });
        inp.click();
      });
    });
  }

  const ST = [{ v: "", t: "미확인" }, { v: "ok", t: "이상 없음" }, { v: "chk", t: "확인 필요" }, { v: "bad", t: "불일치" }];

  function renderChecks() {
    const tb = $("s3dChkBody");
    if (!tb) return;
    tb.innerHTML = CHECKS.map((c) => {
      const st = (S.checks[c.id] || {}).st || "";
      const memo = (S.checks[c.id] || {}).memo || "";
      return `<tr>
        <td class="nm">${esc3(c.name)}</td>
        <td class="pt">${esc3(c.pt)}<em>${esc3(c.ex)}</em></td>
        <td>
          <select data-chk="${c.id}">
            ${ST.map((s) => `<option value="${s.v}"${s.v === st ? " selected" : ""}>${s.t}</option>`).join("")}
          </select>
        </td>
        <td><input type="text" data-chkmemo="${c.id}" value="${esc3(memo)}" placeholder="쪽수·값·확인할 사람"></td>
      </tr>`;
    }).join("");
    tb.querySelectorAll("[data-chk]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const id = sel.dataset.chk;
        S.checks[id] = S.checks[id] || {};
        S.checks[id].st = sel.value;
        saveChecks(); renderChkSum();
      });
    });
    tb.querySelectorAll("[data-chkmemo]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.chkmemo;
        S.checks[id] = S.checks[id] || {};
        S.checks[id].memo = inp.value;
        saveChecks();
      });
    });
    renderChkSum();
  }

  function renderChkSum() {
    const host = $("s3dChkSum");
    if (!host) return;
    const cnt = { ok: 0, chk: 0, bad: 0, none: 0 };
    CHECKS.forEach((c) => {
      const st = (S.checks[c.id] || {}).st || "";
      if (!st) cnt.none++; else cnt[st]++;
    });
    host.innerHTML = `
      <span class="s3d-tag ok">이상 없음 ${cnt.ok}</span>
      <span class="s3d-tag warn">확인 필요 ${cnt.chk}</span>
      <span class="s3d-tag bad">불일치 ${cnt.bad}</span>
      <span class="s3d-tag info">미확인 ${cnt.none}</span>`;
  }

  function saveChecks() {
    try { localStorage.setItem(K_CHK, JSON.stringify(S.checks)); } catch (e) { }
  }

  async function crossCheckAI() {
    const key = ($("s3dKey") && $("s3dKey").value || "").trim() || getKey();
    if (!key) { setStatus("s3dChkStatus", "AI 대조에는 Gemini API 키가 필요합니다. (위 체크리스트는 키 없이 무료)", "err"); return; }
    const files = Object.entries(S.chkFiles).filter(([, v]) => v);
    if (files.length < 2) { setStatus("s3dChkStatus", "도면 이미지를 2장 이상 올려 주세요. (예: 건축 평면 + 구조 평면)", "err"); return; }
    const labels = { arch_plan: "건축 평면도", arch_sec: "건축 단면도", str_plan: "구조 평면도", str_sched: "구조 일람표/상세" };
    const parts = [{
      text: "너는 건축 도면과 구조 도면을 대조하는 1차 검토 보조자다. 첨부한 도면 이미지(" +
        files.map(([k]) => labels[k]).join(", ") +
        ")에서 서로 어긋날 가능성이 있는 표기를 아래 6개 항목 중심으로 짚어라.\n" +
        "1) 층고·SL 레벨 2) 슬래브 두께 3) 계단 단수·길이 4) 기둥·보 부호·웹 두께 5) 일람표 누락 부재 6) 접합 상세·거셋 플레이트\n" +
        "각 항목마다 [판독값] → [의심 지점] → [확인 방법] 3줄로 쓰고, 도면에서 읽히지 않는 값은 추정하지 말고 '판독 불가'로 표시하라. 단정하지 말고 '의심'으로 표현하라. " +
        "마지막에 '우선 확인 3가지'를 번호로 정리하라. 한국어로 간결하게."
    }];
    files.forEach(([k, v]) => {
      const d = dataUrlParts(v);
      if (d) {
        parts.push({ text: labels[k] });
        parts.push({ inline_data: { mime_type: d.mime, data: d.data } });
      }
    });
    const btn = $("s3dChkAiBtn");
    if (btn) btn.disabled = true;
    setStatus("s3dChkStatus", '<span class="s3d-spin"></span>AI가 도면 2장 이상을 대조하는 중… (20~40초)', "wait");
    try {
      const json = await geminiCall("gemini-2.5-flash", key, { contents: [{ role: "user", parts: parts }], generationConfig: { temperature: 0.2 } });
      const cparts = (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts) || [];
      const txt = cparts.map((p) => p.text).filter(Boolean).join("\n").trim();
      if (!txt) throw new Error("리포트가 비어 있습니다. 도면 해상도를 높여 다시 시도해 보세요.");
      S.chkReport = txt;
      const rep = $("s3dChkReport");
      if (rep) { rep.textContent = txt; rep.hidden = false; }
      setStatus("s3dChkStatus", "1차 대조 리포트 생성 완료 — 반드시 건축구조기술사 확인을 거치세요.", "ok");
    } catch (e) {
      setStatus("s3dChkStatus", errText(e), "err");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* ------------------------------------------------------------------ */
  /* 12. 인쇄용 견적서                                                    */
  /* ------------------------------------------------------------------ */
  function buildPrintSheet() {
    const e = estRows();
    const s = schedRows();
    const p = S.plan || newPlan();
    const m = e.m;
    const today = new Date();
    const dstr = `${today.getFullYear()}. ${String(today.getMonth() + 1).padStart(2, "0")}. ${String(today.getDate()).padStart(2, "0")}.`;
    const rows = e.rows.map((r) => `<tr>
      <td class="l">${esc3(r.label)}</td><td class="l">${esc3(r.spec || "")}</td>
      <td>${nf(r.qty, 1)} ${r.unit}</td><td>${won(r.price)}</td><td>${won(r.total)}</td>
    </tr>`).join("");
    const chkRows = CHECKS.map((c) => {
      const st = (S.checks[c.id] || {}).st || "";
      const memo = (S.checks[c.id] || {}).memo || "";
      const label = (ST.find((x) => x.v === st) || ST[0]).t;
      return `<tr><td class="l">${esc3(c.name)}</td><td class="c">${label}</td><td class="l">${esc3(memo)}</td></tr>`;
    }).join("");
    const hasChk = CHECKS.some((c) => (S.checks[c.id] || {}).st || (S.checks[c.id] || {}).memo);

    return `
    <div class="ps-page">
      <h1>개략 물량·마감 견적서</h1>
      <div class="ps-sub">${esc3(p.name || "평면도")} · ${dstr} · ${S.buildType === "new" ? "신축" : "리모델링"} · 개략 참고용</div>
      <div class="ps-kv">
        <div><b>${nf(m.floor, 1)}㎡</b><span>바닥면적 (${nf(m.floor / PYEONG, 1)}평)</span></div>
        <div><b>${nf(m.wallLen, 1)}m</b><span>벽체 총길이</span></div>
        <div><b>${nf(m.wallArea, 1)}㎡</b><span>벽 마감 면적</span></div>
        <div><b>문 ${m.doors} · 창 ${m.windows}</b><span>개구부</span></div>
      </div>
      <h2>1. 물량·마감 견적 (개략)</h2>
      <table>
        <thead><tr><th style="width:24%">항목</th><th style="width:28%">사양</th><th>수량</th><th>단가(원)</th><th>금액(원)</th></tr></thead>
        <tbody>${rows}
          <tr><td class="l" colspan="4"><b>소계</b></td><td><b>${won(e.sub)}</b></td></tr>
          <tr><td class="l" colspan="4">일반관리비·이윤 (8%)${S.mgmt ? "" : " — 제외"}</td><td>${won(e.mgmt)}</td></tr>
          <tr><td class="l" colspan="4">부가세 (10%)${S.vat ? "" : " — 제외"}</td><td>${won(e.vat)}</td></tr>
          <tr><td class="l" colspan="4"><b>총 합계</b></td><td><b>${won(e.total)}</b></td></tr>
        </tbody>
      </table>
      <h2>2. 개략 시공 공정표 (총 ${nf(s.total, 1)}주)</h2>
      <div class="ps-sched">
        ${s.rows.map((r) => `<div class="ps-srow">
          <span>${esc3(r.name)}</span>
          <div class="ps-bar"><i style="left:${(r.start / s.total) * 100}%;width:${(r.weeks / s.total) * 100}%"></i></div>
          <span>${r.weeks}주</span>
        </div>`).join("")}
      </div>
      ${hasChk ? `<h2>3. 건축 vs 구조 도면 1차 점검 요약</h2>
      <table><thead><tr><th style="width:30%">항목</th><th style="width:16%">판정</th><th>메모</th></tr></thead><tbody>${chkRows}</tbody></table>` : ""}
      <div class="ps-disc">
        <b>개략 참고용입니다.</b> 본 견적·공정표는 입력한 평면도 면적·벽체 길이·선택 마감재로 자동 계산한 개략치이며, 실제 시공사 견적(자재 등급·현장 여건·층수·양중·철거 범위·부가세 처리)과 차이가 있습니다. 정밀 견적은 현장 실측 후 별도로 받으시기 바랍니다.
        ${hasChk ? "<br><b>도면 점검:</b> 본 점검표는 사람이 확인한 메모의 기록이며, AI 1차 표기 대조는 참고용입니다. 구조계산·내진·하중 검토는 반드시 건축구조기술사 확인을 거쳐야 합니다." : ""}
      </div>
      <div class="ps-foot">건축 규모·사업성 검토 — 스케치·3D·AI 투시도 탭에서 생성</div>
    </div>`;
  }

  function printEstimate() {
    const host = $("s3dPrintSheet");
    if (!host) { window.print(); return; }
    host.innerHTML = buildPrintSheet();
    document.body.classList.add("s3d-printing");
    const done = () => document.body.classList.remove("s3d-printing");
    window.addEventListener("afterprint", done, { once: true });
    setTimeout(() => { window.print(); setTimeout(done, 800); }, 80);
  }

  /* ------------------------------------------------------------------ */
  /* 13. UI                                                              */
  /* ------------------------------------------------------------------ */
  const CAD_LINKS = [
    {
      name: "CadCraft", tag: "무료 · 오픈소스 2D CAD (DWG·DXF)",
      desc: "명령어 방식 2D 제도 + 3D 탭. DWG·DXF를 열고 저장하며, 도면이 내 컴퓨터에만 남습니다. AutoCAD 명령에 익숙하면 그대로 씁니다.",
      links: [
        ["공식 사이트", "https://getcadcraft.com/"],
        ["브라우저에서 열기", "https://getcadcraft.com/use/cadcraft"],
        ["GitHub", "https://github.com/getcadcraft/cadcraft"]
      ]
    },
    {
      name: "SolidCraft", tag: "무료 · 오픈소스 3D 파라메트릭 CAD",
      desc: "스케치에 치수·구속을 걸고 돌출·회전·필렛을 쌓는 파라메트릭 3D. 치수를 바꾸면 모델이 다시 계산됩니다. Windows·macOS·Linux·브라우저 지원.",
      links: [
        ["공식 사이트", "https://solidcraft.io/"],
        ["브라우저에서 열기", "https://app.solidcraft.io/"],
        ["GitHub", "https://github.com/tangency-labs/solidcraft"]
      ]
    }
  ];

  function uiHTML() {
    const matChips = MATS.map((m) => `<button type="button" class="s3d-mat" data-mat="${m.id}"><i style="background:${m.wall}"></i>${esc3(m.name)}</button>`).join("");
    const cadCards = CAD_LINKS.map((c) => `
      <div class="s3d-cadcard">
        <div class="top"><b>${esc3(c.name)}</b><span class="s3d-tag info">${esc3(c.tag)}</span></div>
        <p>${esc3(c.desc)}</p>
        <div class="links">${c.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc3(t)} ↗</a>`).join("")}</div>
      </div>`).join("");

    return `
    <div class="s3d-hero">
      <h2>🎨 스케치·3D·AI 투시도</h2>
      <p>손스케치나 말로 평면도를 만들고, 2D로 다듬어 <b>DXF</b>로 내보내고, 바로 <b>3D 마감 뷰</b>로 확인한 뒤 <b>AI 실사 투시도</b>까지 한 화면에서 처리합니다. API 키 없이도 1·2·3단계와 물량·견적은 100% 무료로 동작합니다.</p>
      <div class="s3d-steps">
        <span>1 업로드·말로 평면</span><span>2 2D 편집·DXF</span><span>3 3D 마감 뷰</span>
        <span>4 구도·프롬프트</span><span>5 AI 투시도</span><span>+ 물량·견적</span><span>+ 도면 교차검수</span>
      </div>
    </div>

    <!-- 1단계 -->
    <section class="card s3d-sec" id="s3dStep1">
      <div class="card-head"><span class="num">1</span><h2>평면도 시작하기</h2>
        <span class="hint">말로 만들기 · 손스케치 판독 · 샘플</span></div>

      <div class="s3d-modebar" id="s3dStartTabs">
        <button type="button" class="on" data-start="text">말로 평면도 그리기</button>
        <button type="button" data-start="img">손스케치·도면 사진 올리기</button>
        <button type="button" data-start="sample">샘플 불러오기</button>
      </div>

      <div data-pane="text">
        <div class="field">
          <label>만들고 싶은 공간을 한 문장으로 <span class="tip">면적·방 개수·공간 이름</span></label>
          <textarea id="s3dPrompt" placeholder="예) 10m x 8m, 방 2개, 거실 1개, 주방, 화장실 1개 / 예) 20평 카페, 카운터, 홀 테이블 4개, 화장실"></textarea>
        </div>
        <div class="s3d-row" style="margin-top:8px">
          <button type="button" class="btn btn-primary" id="s3dParseBtn">평면 초안 만들기</button>
          <button type="button" class="chip-btn" data-ex="10m x 8m, 방 2개, 거실 1개, 주방, 화장실 1개">10m×8m 주택</button>
          <button type="button" class="chip-btn" data-ex="20평 카페, 카운터, 홀 테이블 4개, 화장실">20평 카페</button>
          <button type="button" class="chip-btn" data-ex="8m x 6m, 사무실, 회의실, 화장실 2개, 창고">8m×6m 사무실</button>
        </div>
        <p class="s3d-note">내장 파서가 즉시 계산합니다 — <b>API 키 불필요</b>. 숫자(면적·방 개수)를 바꿔 다시 만들면 배치가 자동으로 다시 잡힙니다.</p>
      </div>

      <div data-pane="img" hidden>
        <div class="s3d-drop" id="s3dDrop" role="button" tabindex="0">
          <b>손스케치·평면도 사진 클릭해서 올리기</b>
          <small>JPG · PNG · 스마트폰 사진 가능 (AI 판독은 Gemini 키 필요)</small>
          <input type="file" id="s3dImgInput" accept="image/*" hidden>
          <img id="s3dSketchThumb" class="s3d-thumb" alt="업로드한 스케치" hidden>
        </div>
        <div class="field-grid" style="margin-top:11px">
          <div class="field"><label>층고 <span class="tip">m</span></label><div class="unit"><input type="number" id="s3dWallHin" value="2.7" min="2" max="6" step="0.05" inputmode="decimal"><span>m</span></div></div>
          <div class="field"><label>전체 가로 폭 <span class="tip">모르면 비워 두세요</span></label><div class="unit"><input type="number" id="s3dSpanW" min="2" max="60" step="0.1" inputmode="decimal" placeholder="예: 10"><span>m</span></div></div>
        </div>
        <div class="s3d-row" style="margin-top:10px">
          <button type="button" class="btn btn-primary" id="s3dVisionBtn">AI로 스케치 읽기</button>
          <span class="s3d-mini">키가 없으면 <b>샘플</b>이나 <b>말로 만들기</b>로 시작하세요.</span>
        </div>
      </div>

      <div data-pane="sample" hidden>
        <div class="s3d-sample" id="s3dSamples"></div>
        <p class="s3d-note">샘플은 실무에서 자주 쓰는 구성으로 만든 예시입니다. 불러온 뒤 2단계에서 벽·문·가구를 자유롭게 고치세요.</p>
      </div>
    </section>

    <!-- 2단계 -->
    <section class="card s3d-sec" id="s3dStep2">
      <div class="card-head"><span class="num">2</span><h2>2D 평면도 에디터 · DXF</h2>
        <span class="hint">그리기 · 문·창 · 가구 · 면적</span></div>
      <div class="s3d-editor-grid">
        <div>
          <div class="s3d-toolbar" id="s3dTools">
            <button type="button" class="tb on" data-tool="select">선택·이동</button>
            <button type="button" class="tb" data-tool="wall">벽</button>
            <button type="button" class="tb" data-tool="door">문</button>
            <button type="button" class="tb" data-tool="window">창문</button>
            <button type="button" class="tb" data-tool="furn">가구</button>
            <button type="button" class="tb" data-tool="erase">삭제</button>
            <span class="sep"></span>
            <select id="s3dFurnSel" title="놓을 가구">${Object.entries(FURN).map(([k, v]) => `<option value="${k}">${esc3(v.name)}</option>`).join("")}</select>
            <button type="button" class="tb sm" id="s3dRotBtn" title="선택한 가구 15° 회전">⟳ 회전</button>
            <button type="button" class="tb sm" id="s3dUndoBtn" title="되돌리기">↶ 되돌리기</button>
            <span class="sep"></span>
            <button type="button" class="tb sm" id="s3dDxfBtn" style="background:#ECFDF5;border-color:#BBF7D0;color:#047857">⬇ DXF 내보내기</button>
            <label class="s3d-slider" style="max-width:150px;margin-left:auto" title="도면 확대">🔍 <input type="range" id="s3dZoom" min="100" max="260" step="10" value="100"></label>
          </div>
          <div class="s3d-planwrap">
            <span class="s3d-planhint" id="s3dPlanHint">드래그로 가구 이동 · 휠 확대는 3D에서</span>
            <div id="s3dSvgHost"></div>
          </div>
        </div>
        <div>
          <h3 style="font-size:14px;margin-bottom:8px">실별 면적</h3>
          <table class="s3d-tbl"><thead><tr><th>실명</th><th style="text-align:right">면적</th><th style="text-align:right">평</th><th style="text-align:right">크기(m)</th></tr></thead><tbody id="s3dRooms"></tbody></table>
          <div class="s3d-hr"></div>
          <dl class="s3d-kv">
            <dt>바닥면적 합계</dt><dd id="s3dSumArea">-</dd>
            <dt>벽체 총길이</dt><dd id="s3dSumWall">-</dd>
            <dt>벽 마감 면적</dt><dd id="s3dSumWallArea">-</dd>
            <dt>개구부</dt><dd id="s3dSumOpen">-</dd>
          </dl>
          <p class="s3d-note">DXF는 <b>WALLS·OPENINGS·FURN·LABELS</b> 레이어로 나뉘어 저장됩니다. AutoCAD에서 켜고 레이어만 꺼 가며 이어서 작업할 수 있습니다.</p>
        </div>
      </div>
    </section>

    <!-- 3단계 -->
    <section class="card s3d-sec" id="s3dStep3">
      <div class="card-head"><span class="num">3</span><h2>3D 마감 뷰 (실시간 연동)</h2>
        <span class="hint">드래그 회전 · 벽/바닥 클릭으로 마감 적용</span></div>
      <div class="s3d-3dgrid">
        <div class="s3d-canvasbox" id="s3dCanvasHost">
          <div class="s3d-loading" id="s3dCanvasMsg">3D 뷰어를 준비하는 중…</div>
          <div class="s3d-dock">
            <button type="button" data-view="iso" class="on">조감</button>
            <button type="button" data-view="front">정면</button>
            <button type="button" data-view="top">평면</button>
            <button type="button" id="s3dRoomViewBtn">실내 뷰 ▾</button>
          </div>
        </div>
        <div>
          <h3 style="font-size:14px;margin-bottom:8px">마감재</h3>
          <div class="s3d-mats" id="s3dMats">${matChips}</div>
          <div class="s3d-row" style="margin-top:9px">
            <button type="button" class="btn btn-ghost btn-sm" id="s3dApplyWall">선택 마감 → 벽 전체</button>
            <button type="button" class="btn btn-ghost btn-sm" id="s3dApplyFloor">선택 마감 → 바닥 전체</button>
          </div>
          <div class="s3d-hr"></div>
          <label class="s3d-slider">화각 FOV <input type="range" id="s3dFov" min="35" max="95" step="1" value="55"><b id="s3dFovOut">55°</b></label>
          <div class="s3d-row" style="margin-top:10px">
            <button type="button" class="btn btn-primary btn-sm" id="s3dCapBtn">📸 3D 구도 캡처</button>
          </div>
          <p class="s3d-status" id="s3dStatus3d"></p>
          <p class="s3d-note">벽을 클릭하면 지금 선택한 마감이 <b>벽 전체</b>에, 바닥을 클릭하면 <b>바닥 전체</b>에 적용됩니다. 회전은 드래그, 확대는 휠·두 손가락입니다.</p>
        </div>
      </div>
    </section>

    <!-- 4단계 -->
    <section class="card s3d-sec" id="s3dStep4">
      <div class="card-head"><span class="num">4</span><h2>구도 · 참고 사진 · 프롬프트</h2>
        <span class="hint">캡처 + 분위기 사진 + 요청 문장</span></div>
      <div class="s3d-cmp">
        <div class="s3d-shot">
          <header>3D 구도 캡처 <span class="s3d-tag info" id="s3dTag3d">대기</span></header>
          <div class="ph" id="s3dShotPh">3단계에서 <b>📸 3D 구도 캡처</b>를 누르면 여기에 들어옵니다.</div>
          <img id="s3dShotImg" alt="3D 구도" hidden>
          <div style="padding:9px 11px"><button type="button" class="btn btn-ghost btn-sm" id="s3dDl3d">PNG 저장</button></div>
        </div>
        <div class="s3d-shot">
          <header>분위기 참고 사진 (선택) <span class="s3d-tag warn">선택</span></header>
          <div style="padding:11px">
            <div class="s3d-drop" id="s3dRefDrop" role="button" tabindex="0">
              <b>참고 사진 올리기</b>
              <small>원하는 카페·주택 분위기 사진</small>
              <input type="file" id="s3dRefInput" accept="image/*" hidden>
              <img id="s3dRefThumb" class="s3d-thumb" alt="참고 사진" hidden>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="s3dRefClear" style="margin-top:8px">지우기</button>
          </div>
        </div>
      </div>
      <div class="field" style="margin-top:12px">
        <label>추가 요청 <span class="tip">시간·조명·소재·분위기</span></label>
        <input type="text" id="s3dExtra" placeholder="예) 오후 2시 햇살, 따뜻한 원목 카페 분위기">
      </div>
      <div class="field" style="margin-top:10px">
        <label>AI 렌더링 프롬프트 <span class="tip">자동 조합 후 직접 수정 가능</span></label>
        <textarea id="s3dPromptText" rows="6"></textarea>
      </div>
      <div class="s3d-row" style="margin-top:8px">
        <button type="button" class="btn btn-ghost" id="s3dComposeBtn">프롬프트 다시 조합</button>
        <span class="s3d-mini">구조(벽·창·문 위치)는 3D 캡처를 기준으로 고정하고, 재질·조명만 사진처럼 바꾸도록 요청합니다.</span>
      </div>
    </section>

    <!-- 5단계 -->
    <section class="card s3d-sec" id="s3dStep5">
      <div class="card-head"><span class="num">5</span><h2>AI 실사 투시도</h2>
        <span class="hint">Gemini 이미지 모델 · 내 키로만</span></div>
      <div class="s3d-keybox">
        <input type="password" id="s3dKey" placeholder="Gemini API 키 (AIza…)" autocomplete="off" spellcheck="false">
        <button type="button" class="btn btn-ghost btn-sm" id="s3dKeyEye" title="보이기/숨기기">👁</button>
        <button type="button" class="btn btn-ghost btn-sm" id="s3dKeySave">이 브라우저에만 저장</button>
        <button type="button" class="btn btn-ghost btn-sm" id="s3dKeyDel">키 삭제</button>
      </div>
      <p class="s3d-note">키는 이 브라우저의 <b>localStorage</b>에만 저장되고 서버·저장소로 전송되지 않습니다. 키가 없으면 아래 무료 기능만 쓰면 됩니다. 발급: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio ↗</a></p>
      <div class="s3d-row" style="margin-top:10px">
        <button type="button" class="btn btn-primary" id="s3dGen">AI 실사 투시도 생성</button>
        <button type="button" class="btn btn-ghost" id="s3dUseAiBtn" hidden>🖊 이 결과로 수정 요청하기</button>
        <button type="button" class="btn btn-ghost" id="s3dDlAi">PNG 저장</button>
      </div>
      <p class="s3d-status" id="s3dStatus5"></p>
      <div class="s3d-cmp" style="margin-top:12px">
        <div class="s3d-shot">
          <header>3D 뷰 <span class="s3d-tag info">구도 기준</span></header>
          <div class="ph" id="s3dCmpPh1">3D 캡처 없음</div>
          <img id="s3dCmpImg1" alt="3D 뷰" hidden>
        </div>
        <div class="s3d-shot">
          <header>AI 실사 투시도 <span class="s3d-tag ok" id="s3dTagAi">대기</span></header>
          <div class="ph" id="s3dAiPh">키를 넣고 <b>AI 실사 투시도 생성</b>을 누르면 여기에 나옵니다.</div>
          <img id="s3dAiImg" alt="AI 투시도" hidden>
        </div>
      </div>

      <div class="s3d-refine" id="s3dRefineBox" hidden>
        <div class="s3d-refine-head">✍️ AI 투시도 수정 재요청 <span class="s3d-mini" id="s3dRefineTag">기준: 마지막 AI 결과</span></div>
        <div class="field">
          <label>수정 요청 <span class="tip">바꿀 것만 한 문장으로</span></label>
          <input type="text" id="s3dRefineText" placeholder="예) 왼쪽은 창고로 막고 벽면에 거울 추가">
        </div>
        <div class="s3d-row" style="margin-top:8px">
          <button type="button" class="btn btn-primary btn-sm" id="s3dRefineBtn">수정 반영해 다시 렌더링</button>
          <button type="button" class="btn btn-ghost btn-sm" id="s3dRefineAgain">3D 구도 기준으로 다시 시작</button>
          <span class="s3d-mini">구도·창·문 위치는 고정하고 요청한 부분만 바뀝니다. 마음에 들 때까지 반복할 수 있습니다.</span>
        </div>
      </div>
      <p class="s3d-warn" style="margin-top:10px">AI 이미지는 <b>분위기 참고용</b>입니다. 실제 치수·구조·인허가 판단의 근거로 쓰지 마세요. 실제 시공은 실측·구조검토 후 결정해야 합니다.</p>
    </section>

    <!-- 물량·견적 -->
    <section class="card s3d-sec" id="s3dEst">
      <div class="card-head"><span class="num">₩</span><h2>평면도 → 개략 물량·마감 견적 &amp; 공정표</h2>
        <span class="hint">위 평면·마감재에서 자동 계산</span></div>
      <div class="s3d-est">
        <div>
          <table class="s3d-tbl">
            <thead><tr><th>항목</th><th style="text-align:right">수량</th><th style="text-align:right">단가(원)</th><th style="text-align:right">금액(원)</th></tr></thead>
            <tbody id="s3dEstBody"></tbody>
          </table>
          <div class="s3d-total" style="margin-top:10px">
            <div><span>소계</span><b id="s3dEstSub">-</b></div>
            <div><span>일반관리비·이윤 8%</span><b id="s3dEstMgmt">-</b></div>
            <div><span>부가세 10%</span><b id="s3dEstVat">-</b></div>
            <div class="hl"><span>총 합계</span><b id="s3dEstTotal">-</b></div>
          </div>
          <div class="s3d-row" style="margin-top:10px">
            <label class="switch"><input type="checkbox" id="s3dVat" checked> 부가세 포함</label>
            <label class="switch"><input type="checkbox" id="s3dMgmt" checked> 관리비·이윤 포함</label>
            <select id="s3dBuildType" style="max-width:170px">
              <option value="reno">리모델링(인테리어)</option>
              <option value="new">신축</option>
            </select>
          </div>
          <p class="s3d-note">단가는 칸에서 직접 고칠 수 있습니다 · <b>개략 참고용</b>이며 정밀 견적은 별도입니다.</p>
        </div>
        <div>
          <h3 style="font-size:14px;margin-bottom:8px">개략 공정표</h3>
          <div class="s3d-gantt" id="s3dGantt"></div>
          <div class="s3d-hr"></div>
          <dl class="s3d-kv">
            <dt>바닥면적</dt><dd id="s3dEstArea">-</dd>
            <dt>벽체 총길이</dt><dd id="s3dEstWall">-</dd>
            <dt>벽 마감 면적</dt><dd id="s3dEstWallArea">-</dd>
            <dt>평당 공사비(개략)</dt><dd id="s3dEstPyeongPrice">-</dd>
          </dl>
          <div class="s3d-row" style="margin-top:12px">
            <button type="button" class="btn btn-primary" id="s3dEstPrint">물량·견적 PDF / 인쇄</button>
          </div>
          <p class="s3d-note">브라우저 인쇄 창에서 <b>대상: PDF로 저장</b>을 고르면 PDF 파일이 됩니다. API 비용 0원.</p>
        </div>
      </div>
    </section>

    <!-- 도면 교차검수 -->
    <section class="card s3d-sec" id="s3dCross">
      <div class="card-head"><span class="num">🔍</span><h2>건축 vs 구조 도면 1차 교차검수</h2>
        <span class="hint">체크리스트는 무료 · AI 대조는 선택</span></div>
      <p class="s3d-sub">납품·착공 전에 자주 어긋나는 6개 항목입니다. 판정과 메모를 남기면 인쇄용 견적서에 함께 실립니다.</p>
      <table class="s3d-check-tbl">
        <thead><tr><th style="width:17%">항목</th><th>점검 포인트</th><th style="width:112px">판정</th><th style="width:22%">메모</th></tr></thead>
        <tbody id="s3dChkBody"></tbody>
      </table>
      <div class="s3d-check-sum" id="s3dChkSum"></div>

      <div class="s3d-hr"></div>
      <h3 style="font-size:14px;margin-bottom:4px">AI 도면 2장 이상 교차 대조 <span class="s3d-tag info">선택</span></h3>
      <p class="s3d-sub">건축 도면과 구조 도면을 함께 올리면 층고·슬래브·계단 단수·부호 표기의 <b>불일치 의심 지점</b>을 1차로 짚어 줍니다.</p>
      <div class="s3d-files" id="s3dChkFiles">
        ${[["arch_plan", "건축 평면도"], ["arch_sec", "건축 단면도"], ["str_plan", "구조 평면도"], ["str_sched", "구조 일람표·상세"]].map(([k, t]) =>
          `<div class="s3d-file" data-file="${k}" role="button" tabindex="0"><span>＋ ${t}</span><input type="file" id="s3dFile_${k}" accept="image/*" hidden></div>`).join("")}
      </div>
      <div class="s3d-row" style="margin-top:10px">
        <button type="button" class="btn btn-primary" id="s3dChkAiBtn">AI로 도면 대조하기</button>
        <button type="button" class="btn btn-ghost" id="s3dChkClear">이미지 비우기</button>
      </div>
      <p class="s3d-status" id="s3dChkStatus"></p>
      <div class="s3d-report" id="s3dChkReport" hidden></div>
      <p class="s3d-warn red" style="margin-top:10px">AI 1차 도면 표기 대조 참고용이며, 구조계산·내진·하중 검토는 반드시 건축구조기술사 확인을 거쳐야 합니다.</p>
    </section>

    <!-- 무료 CAD -->
    <section class="card s3d-sec" id="s3dCad">
      <div class="card-head"><span class="num">🧰</span><h2>무료 2D·3D CAD 바로가기</h2>
        <span class="hint">DXF 이후 정밀 작업은 여기서</span></div>
      <div class="s3d-cad">${cadCards}</div>
      <p class="s3d-note" style="margin-top:10px">이 탭에서 만든 도면을 <b>DXF로 내보낸 뒤 CadCraft에서 열면</b> 레이어·치수 그대로 이어서 다듬고 DWG로 저장해 실무 도면으로 넘길 수 있습니다. 3D 부재·접합 모델링은 SolidCraft에서 STEP·STL로 이어갑니다. 둘 다 무료·오픈소스이며 계정 없이 내 컴퓨터에서 동작합니다.</p>
    </section>
    `;
  }

  let booted = false;
  function init() {
    if (booted) return;
    const host = $("sec-sketch3d");
    if (!host) return;
    booted = true;
    host.innerHTML = uiHTML();

    /* 시작 방식 탭 */
    host.querySelectorAll("[data-start]").forEach((b) => {
      b.addEventListener("click", () => {
        host.querySelectorAll("[data-start]").forEach((x) => x.classList.toggle("on", x === b));
        host.querySelectorAll("[data-pane]").forEach((p) => { p.hidden = p.dataset.pane !== b.dataset.start; });
      });
    });

    /* 샘플 */
    $("s3dSamples").innerHTML = samples().map((s, i) => `<button type="button" data-sample="${i}"><b>${esc3(s.title)}</b><small>${esc3(s.sub)}</small></button>`).join("");
    host.querySelectorAll("[data-sample]").forEach((b) => {
      b.addEventListener("click", () => {
        const s = samples()[+b.dataset.sample];
        applyPlan(s.build());
        setHint(`${s.title} 샘플을 불러왔습니다.`);
        const tgt = $("s3dStep2");
        if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* 말로 만들기 */
    $("s3dParseBtn").addEventListener("click", () => {
      const txt = $("s3dPrompt").value.trim();
      if (!txt) { setHint("만들 공간을 한 문장으로 적어 주세요."); return; }
      const plan = parsePrompt(txt);
      if (!plan) { setHint("문장을 이해하지 못했습니다. 예시를 눌러 보세요."); return; }
      applyPlan(plan);
      setHint(`초안 완성 — 방 ${plan.rooms.length}개, 벽 ${plan.walls.length}개, 문·창 ${plan.openings.length}개.`);
    });
    host.querySelectorAll("[data-ex]").forEach((b) => {
      b.addEventListener("click", () => { $("s3dPrompt").value = b.dataset.ex; });
    });

    /* 파일 업로드 */
    const wireFile = (dropId, inputId, thumbId, onLoad) => {
      const drop = $(dropId), inp = $(inputId), thumb = $(thumbId);
      if (!drop || !inp) return;
      drop.addEventListener("click", () => inp.click());
      drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") inp.click(); });
      inp.addEventListener("change", () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          if (thumb) { thumb.src = rd.result; thumb.hidden = false; }
          onLoad(rd.result);
        };
        rd.readAsDataURL(f);
      });
    };
    wireFile("s3dDrop", "s3dImgInput", "s3dSketchThumb", (url) => { S.sketchImg = url; setHint("이미지가 올라갔습니다. AI 판독을 누르거나, 샘플·말로 만들기로 시작하세요."); });
    wireFile("s3dRefDrop", "s3dRefInput", "s3dRefThumb", (url) => { S.refImg = url; composePrompt(); });

    $("s3dVisionBtn").addEventListener("click", visionParse);

    /* 도구 */
    host.querySelectorAll("[data-tool]").forEach((b) => {
      b.addEventListener("click", () => {
        S.view.mode = b.dataset.tool;
        S.view.wallPending = null;
        host.querySelectorAll("[data-tool]").forEach((x) => x.classList.toggle("on", x === b));
        const hints = {
          select: "가구를 끌어 옮기고, 클릭해 선택합니다.",
          wall: "벽의 시작점 → 끝점을 차례로 클릭하세요.",
          door: "벽 위를 클릭하면 문이 들어갑니다.",
          window: "벽 위를 클릭하면 창이 들어갑니다.",
          furn: "아래에서 가구를 고르고 도면을 클릭하세요.",
          erase: "지울 벽·문·가구·방을 클릭하세요."
        };
        setHint(hints[S.view.mode] || "");
        renderSVG();
      });
    });
    $("s3dFurnSel").addEventListener("change", () => { S.view.furn = $("s3dFurnSel").value; });
    const zoomEl = $("s3dZoom");
    if (zoomEl) {
      zoomEl.value = Math.round((S.zoom || 1) * 100);
      zoomEl.addEventListener("input", () => { S.zoom = (+zoomEl.value) / 100; renderSVG(); });
    }
    $("s3dRotBtn").addEventListener("click", rotateSel);
    $("s3dUndoBtn").addEventListener("click", undo);
    $("s3dDxfBtn").addEventListener("click", exportDXF);

    document.addEventListener("keydown", (e) => {
      if ($("sec-sketch3d").hidden) return;
      if (e.key === "Escape" && S.view.wallPending) { S.view.wallPending = null; renderSVG(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); undo(); }
    });

    /* 3D */
    host.querySelectorAll("[data-view]").forEach((b) => {
      b.addEventListener("click", () => {
        host.querySelectorAll("[data-view]").forEach((x) => x.classList.toggle("on", x === b));
        setView(b.dataset.view);
      });
    });
    const roomBtn = $("s3dRoomViewBtn");
    if (roomBtn) roomBtn.addEventListener("click", () => {
      const p = S.plan;
      if (!p || !p.rooms.length) { setStatus("s3dStatus3d", "방이 없습니다.", "err"); return; }
      const list = p.rooms.map((r, i) => `${i + 1}. ${r.name}`).join("\n");
      const pick = window.prompt("실내 뷰로 볼 공간 번호를 입력하세요:\n" + list, "1");
      const idx = parseInt(pick, 10) - 1;
      if (isNaN(idx) || !p.rooms[idx]) { setStatus("s3dStatus3d", "번호를 다시 확인해 주세요.", "err"); return; }
      setView("room", p.rooms[idx].id);
    });
    $("s3dMats").addEventListener("click", (e) => {
      const b = e.target.closest("[data-mat]");
      if (!b) return;
      S._pick = b.dataset.mat;
      renderMatChips();
    });
    $("s3dApplyWall").addEventListener("click", () => { S.mats.wall = S._pick || S.mats.wall; buildModel(); renderEstimate(); setStatus("s3dStatus3d", "벽 전체 마감을 바꿨습니다.", "ok"); });
    $("s3dApplyFloor").addEventListener("click", () => { S.mats.floor = S._pick || S.mats.floor; buildModel(); renderEstimate(); setStatus("s3dStatus3d", "바닥 전체 마감을 바꿨습니다.", "ok"); });
    $("s3dFov").addEventListener("input", () => {
      V.cam.fov = +$("s3dFov").value;
      $("s3dFovOut").textContent = V.cam.fov + "°";
      scheduleRender();
    });
    $("s3dCapBtn").addEventListener("click", captureShot);

    /* 4단계 */
    $("s3dComposeBtn").addEventListener("click", () => { composePrompt(); setStatus("s3dStatus5", "프롬프트를 다시 조합했습니다.", "ok"); });
    $("s3dDl3d").addEventListener("click", () => dlData(S.shot3d, "3D구도.png"));
    $("s3dDlAi").addEventListener("click", () => dlData(S.aiImg, "AI투시도.png"));
    $("s3dRefClear").addEventListener("click", () => {
      S.refImg = null;
      const t = $("s3dRefThumb"); if (t) { t.hidden = true; t.removeAttribute("src"); }
      $("s3dRefInput").value = "";
      composePrompt();
    });

    /* 5단계 키 */
    const keyEl = $("s3dKey");
    keyEl.value = getKey();
    keyEl.addEventListener("change", () => { /* 저장 버튼으로만 저장 */ });
    $("s3dKeySave").addEventListener("click", () => {
      const v = keyEl.value.trim();
      if (!v) { setStatus("s3dStatus5", "키가 비어 있습니다.", "err"); return; }
      setKey(v);
      setStatus("s3dStatus5", "이 브라우저에만 키를 저장했습니다. 서버로 보내지 않습니다.", "ok");
    });
    $("s3dKeyDel").addEventListener("click", () => {
      setKey(""); keyEl.value = "";
      setStatus("s3dStatus5", "저장된 키를 지웠습니다.", "ok");
    });
    $("s3dKeyEye").addEventListener("click", () => {
      keyEl.type = keyEl.type === "password" ? "text" : "password";
    });
    $("s3dGen").addEventListener("click", generateAI);
    $("s3dUseAiBtn").addEventListener("click", () => {
      if (!S.aiImg) return;
      S.aiBase = S.aiImg;
      const box = $("s3dRefineBox"); if (box) box.hidden = false;
      const rt = $("s3dRefineTag"); if (rt) rt.textContent = "기준: 지금 보이는 AI 결과";
      const inp = $("s3dRefineText"); if (inp) { inp.focus(); }
      setStatus("s3dStatus5", "이 결과를 기준으로 수정 요청을 적어 주세요.", "ok");
    });
    $("s3dRefineBtn").addEventListener("click", refineAI);
    $("s3dRefineAgain").addEventListener("click", () => {
      S.aiBase = S.shot3d || null;
      const rt = $("s3dRefineTag"); if (rt) rt.textContent = "기준: 3D 구도";
      setStatus("s3dStatus5", "기준 이미지를 3D 구도로 되돌렸습니다. 위의 'AI 실사 투시도 생성'을 다시 눌러 주세요.", "ok");
    });

    /* 견적 */
    $("s3dVat").addEventListener("change", () => { S.vat = $("s3dVat").checked; renderEstimate(); });
    $("s3dMgmt").addEventListener("change", () => { S.mgmt = $("s3dMgmt").checked; renderEstimate(); });
    $("s3dBuildType").addEventListener("change", () => { S.buildType = $("s3dBuildType").value; renderEstimate(); });
    $("s3dEstPrint").addEventListener("click", printEstimate);

    /* 교차검수 */
    renderChecks();
    bindChkFiles();
    $("s3dChkAiBtn").addEventListener("click", crossCheckAI);
    $("s3dChkClear").addEventListener("click", () => {
      S.chkFiles = { arch_plan: null, arch_sec: null, str_plan: null, str_sched: null };
      host.querySelectorAll("[data-file]").forEach((box) => {
        const t = CHK_FILE_LABELS[box.dataset.file];
        box.innerHTML = `<span>＋ ${t}</span>`;
      });
      bindChkFiles();
      setStatus("s3dChkStatus", "이미지를 비웠습니다.", "ok");
    });

    /* 값 복원 */
    try { S.prices = JSON.parse(localStorage.getItem(K_PRICE) || "{}") || {}; } catch (e) { S.prices = {}; }
    try { S.checks = JSON.parse(localStorage.getItem(K_CHK) || "{}") || {}; } catch (e) { S.checks = {}; }
    S.view.furn = $("s3dFurnSel") ? $("s3dFurnSel").value : "table";

    /* 평면도 복원 */
    let plan = null;
    try { const raw = localStorage.getItem(K_PLAN); if (raw) plan = JSON.parse(raw); } catch (e) { plan = null; }
    if (!plan || !plan.rooms || !plan.rooms.length) plan = parsePrompt("10m x 8m, 방 2개, 거실 1개, 주방, 화장실 1개");
    applyPlan(plan);
    if (S.plan.name && S.plan.name.indexOf("10m") === 0) S.plan.name = "기본 평면도";
    renderMatChips();
    composePrompt();
    if ($("s3dBuildType")) $("s3dBuildType").value = S.buildType;
    if ($("s3dVat")) $("s3dVat").checked = S.vat;
    if ($("s3dMgmt")) $("s3dMgmt").checked = S.mgmt;
  }

  function renderMatChips() {
    const host = $("s3dMats");
    if (!host) return;
    const cur = S._pick || S.mats.wall;
    host.querySelectorAll("[data-mat]").forEach((b) => b.classList.toggle("on", b.dataset.mat === cur));
  }

  function dlData(url, name) {
    if (!url) { setHint("먼저 이미지를 만들거나 캡처해 주세요."); return; }
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function setHint(t) {
    const el = $("s3dPlanHint");
    if (el) el.textContent = t;
  }
  function setStatus(id, html, cls) {
    const el = $(id);
    if (!el) return;
    el.className = "s3d-status" + (cls ? " " + cls : "");
    el.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* 14. 탭 전환 · 초기화                                                */
  /* ------------------------------------------------------------------ */
  function showView(view) {
    const main = $("mainWrap");
    const nav = $("bizNav");
    const sec = $("sec-sketch3d");
    if (!sec) return;
    const onSketch = view === "sketch";
    if (main) main.classList.toggle("s3d-sketch-mode", onSketch);
    if (nav) nav.hidden = onSketch;
    sec.hidden = !onSketch;
    document.querySelectorAll(".s3d-tab").forEach((b) => b.classList.toggle("on", b.dataset.view === view));
    if (onSketch) {
      init();
      ensureViewer().then((ok) => { if (ok) { scheduleRender(); renderEstimate(); renderSVG(); } });
      const btn = $("btnTopSketch");
      if (btn) btn.style.display = "none";
    } else {
      window.dispatchEvent(new Event("resize"));
      const btn = $("btnTopSketch");
      if (btn) btn.style.display = "";
    }
    try { window.scrollTo({ top: 0 }); } catch (e) { }
  }

  function bindTabs() {
    document.querySelectorAll(".s3d-tab").forEach((b) => {
      if (b._bound) return;
      b._bound = true;
      b.addEventListener("click", () => showView(b.dataset.view === "sketch" ? "sketch" : "biz"));
    });
  }

  window.Sketch3D = {
    init: init,
    show: showView,
    bindTabs: bindTabs,
    _debug: { parsePrompt: parsePrompt, buildDXF: buildDXF, deriveWalls: deriveWalls, metrics: metrics, estRows: estRows, planFromJSON: planFromJSON, S: S, V: V }
  };

  /* ?view=sketch 로 열면 잠금 해제 후 바로 이 탭을 보여 줍니다. */
  function autoOpenFromUrl() {
    let want = false;
    try { want = /(?:^|[?&])view=sketch/.test(location.search) || location.hash === "#sketch3d"; } catch (e) { want = false; }
    if (!want) return;
    let tries = 0;
    const t = setInterval(() => {
      const app = document.getElementById("app");
      tries++;
      if (app && !app.hidden) { clearInterval(t); showView("sketch"); }
      else if (tries > 40) clearInterval(t);
    }, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { bindTabs(); autoOpenFromUrl(); });
  } else {
    bindTabs();
    autoOpenFromUrl();
  }
})();
