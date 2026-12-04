/* =============================================================
   design.js — AI 기획설계 (로컬 엔진 + 선택적 AI 코멘트)
   ============================================================= */
'use strict';

const Design = (function () {
  let bound = false;
  let last = null;
  const CHIPS = [
    { k: 'cafe', label: '카페' }, { k: 'store', label: '매장·편의점' }, { k: 'salon', label: '미용실' },
    { k: 'clinic', label: '의원·약국' }, { k: 'academy', label: '학원' }, { k: 'office', label: '사무실' },
    { k: 'room', label: '원룸' }, { k: 'parking', label: '주차' }, { k: 'garden', label: '옥상 텃밭' },
    { k: 'elevator', label: '엘리베이터' }, { k: 'storage', label: '창고' }, { k: 'terrace', label: '테라스' }
  ];
  let picked = { cafe: true, store: true, room: true, parking: true, garden: true, elevator: true };

  function renderChips() {
    const box = $('aiProgram');
    if (!box) return;
    box.innerHTML = CHIPS.map(c =>
      '<label class="prog-item' + (picked[c.k] ? ' on' : '') + '" data-k="' + c.k + '">' +
      '<input type="checkbox"' + (picked[c.k] ? ' checked' : '') + '>' + c.label + '</label>'
    ).join('');
    box.querySelectorAll('.prog-item').forEach(el => {
      el.addEventListener('change', () => {
        const k = el.dataset.k;
        const inp = el.querySelector('input');
        picked[k] = inp.checked;
        el.classList.toggle('on', inp.checked);
      });
    });
  }

  function syncSite() {
    const pn = planNumbers();
    const z = zone();
    const box = $('aiSiteSum');
    if (box) {
      box.innerHTML = (APP.site.address ? '<b>' + esc(APP.site.address) + '</b><br>' : '') +
        (pn.area ? '대지 ' + fmt(pn.area, 1) + '㎡ · ' + (z ? z.name : '용도지역 미확인') + ' · 건폐율 ' + pct(pn.covLimit) + ' · 용적률 ' + pct(pn.farLimit) : '대지 정보가 없습니다. 홈에서 주소를 조회하거나 규모 판정에서 입력하세요.');
    }
    if ($('aiFloors') && document.activeElement !== $('aiFloors')) $('aiFloors').value = pn.floors || 4;
    if ($('aiPark')) $('aiPark').value = parkingNeed().need || APP.feas.parkPlan || 6;
  }

  function onShow() {
    syncSite();
    renderChips();
    if (last) renderOut(last);
    else if (APP.design) { last = APP.design; renderOut(last); }
  }

  /* ---------- 평면 배치 ---------- */
  function packRooms(W, D, rooms) {
    const coreW = 4.2, coreD = Math.min(9, D * .35);
    const usableW = Math.max(4, W - coreW - .6);
    const corr = 1.8;
    const bandH = Math.max(2.4, (D - corr) / 2);
    const bands = [[], []];
    let b = 0, x = 0;
    const overflow = [];
    rooms.forEach(r => {
      let w = clamp(r.area / bandH, 2.2, usableW);
      if (x + w > usableW + .01) { b++; x = 0; }
      if (b > 1) { overflow.push(r); return; }
      bands[b].push({ name: r.name, area: r.area, w: w });
      x += w;
    });
    if (overflow.length) {
      bands[1].push({ name: '공용·기타', area: overflow.reduce((s, r) => s + r.area, 0), w: 2.6, muted: true });
    }
    const rects = [];
    bands.forEach((list, bi) => {
      if (!list.length) return;
      const used = list.reduce((s, r) => s + r.w, 0);
      const k = used < usableW ? Math.min(1.5, usableW / used) : 1;
      let px = 0;
      const y = bi === 0 ? 0 : bandH + corr;
      const h = Math.min(bandH, D - y);
      list.forEach(r => {
        const w = Math.min(r.w * k, usableW - px);
        if (w < .4) return;
        rects.push({ name: r.name, area: r.area, x: px, y: y, w: w, h: h, muted: r.muted });
        px += w;
      });
    });
    return { W, D, rects, core: { x: usableW + .6, y: 0, w: coreW, h: D }, corridor: { x: 0, y: bandH, w: usableW, h: corr } };
  }

  function roomsForFloor(type, floor, floors, P, units) {
    const rooms = [];
    const share = (v) => Math.round(P * v);
    if (type === 'mixed') {
      if (floor === 1) {
        if (picked.cafe) rooms.push({ name: '카페', area: share(.26) });
        if (picked.store) rooms.push({ name: '매장', area: share(.3) });
        rooms.push({ name: '공용·계단', area: share(.12) });
        rooms.push({ name: '창고', area: share(.07) });
      } else {
        const perFloor = Math.max(1, Math.round(units / Math.max(1, floors - 1)));
        const usable = P * .86;
        for (let i = 0; i < perFloor; i++) rooms.push({ name: '세대 ' + ((floor - 2) * perFloor + i + 1), area: usable / perFloor });
      }
    } else if (type === 'shops') {
      rooms.push({ name: (floor === 1 ? '1층 상가' : floor + '층 상가'), area: P * .42 });
      rooms.push({ name: '상가 B', area: P * .28 });
      rooms.push({ name: '공용·화장실', area: P * .14 });
    } else if (type === 'house') {
      if (floor === 1) {
        rooms.push({ name: '거실', area: P * .26 }, { name: '주방·식당', area: P * .16 }, { name: '욕실', area: P * .05 }, { name: '다용도·보일러', area: P * .08 }, { name: '현관·계단', area: P * .08 });
        if (picked.parking) rooms.push({ name: '주차(1면)', area: P * .18 });
      } else {
        rooms.push({ name: '안방', area: P * .2 }, { name: '침실 2', area: P * .15 }, { name: '욕실', area: P * .05 }, { name: '가족실', area: P * .12 }, { name: '계단·복도', area: P * .1 });
      }
    } else if (type === 'villa' || type === 'studio') {
      const perFloor = Math.max(1, Math.round(units / floors));
      const usable = P * .87;
      for (let i = 0; i < perFloor; i++) rooms.push({ name: (type === 'studio' ? '호실 ' : '세대 ') + ((floor - 1) * perFloor + i + 1), area: usable / perFloor });
    } else if (type === 'office') {
      rooms.push({ name: '오픈 오피스', area: P * .52 }, { name: '회의실', area: P * .1 }, { name: '대표실', area: P * .1 }, { name: '탕비실', area: P * .05 }, { name: '공용·화장실', area: P * .12 });
    } else if (type === 'stay') {
      const perFloor = Math.max(1, Math.round(units / floors));
      for (let i = 0; i < perFloor; i++) rooms.push({ name: '객실 ' + ((floor - 1) * perFloor + i + 1), area: P * .78 / perFloor });
      rooms.push({ name: '린넨·공용', area: P * .1 });
    } else if (type === 'logistics' || type === 'factory') {
      rooms.push({ name: type === 'factory' ? '생산 공간' : '창고', area: P * .74 }, { name: '사무·탕비', area: P * .08 }, { name: '하역·통로', area: P * .1 });
    } else {
      rooms.push({ name: '주 공간', area: P * .7 }, { name: '공용', area: P * .15 });
    }
    return rooms;
  }

  /* ---------- SVG 평면 ---------- */
  function svgPlan(layout, title, sub) {
    const pad = 6;
    const W = layout.W, D = layout.D;
    const scale = Math.min(560 / W, 360 / D);
    const w = W * scale, h = D * scale;
    const fs = Math.max(7, Math.min(12, 11 - W / 60));
    const rects = layout.rects.map((r, i) => {
      const x = pad + r.x * scale, y = pad + r.y * scale, rw = r.w * scale, rh = r.h * scale;
      const fill = r.muted ? '#F1F3F8' : ['#EEF2FF', '#F4F7FF', '#F7F4FF', '#EFFAF5', '#FFF7EF'][i % 5];
      const label = r.w > 3 && r.h > 3 ? '<text x="' + (x + rw / 2) + '" y="' + (y + rh / 2 - 2) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="#2A3550">' + esc(r.name) + '</text>' +
        '<text x="' + (x + rw / 2) + '" y="' + (y + rh / 2 + fs + 1) + '" text-anchor="middle" font-size="' + (fs - 1.5) + '" fill="#68738C">' + Math.round(r.area) + '㎡</text>' : '';
      return '<rect x="' + x + '" y="' + y + '" width="' + rw + '" height="' + rh + '" fill="' + fill + '" stroke="#B9C1D4" stroke-width=".9"/>' + label;
    }).join('');
    const corr = layout.corridor;
    const cx = pad + corr.x * scale, cy = pad + corr.y * scale, cw = corr.w * scale, ch = corr.h * scale;
    const core = layout.core;
    const finalW = w + pad * 2, finalH = h + pad * 2 + 12;
    return '<svg viewBox="0 0 ' + finalW + ' ' + finalH + '" role="img" aria-label="' + esc(title) + '">' +
      '<defs><pattern id="h' + Math.random().toString(36).slice(2, 6) + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#CBD2E2" stroke-width="1.4"/></pattern></defs>' +
      '<rect x="' + pad + '" y="' + pad + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="#0F172A" stroke-width="3"/>' +
      rects +
      '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#EDF0F7" stroke="#B9C1D4" stroke-width=".8" stroke-dasharray="3 2"/>' +
      '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2) + '" text-anchor="middle" font-size="' + (fs - 1) + '" fill="#7B869E" font-weight="700">복도</text>' +
      '<rect x="' + (pad + core.x * scale) + '" y="' + (pad + core.y * scale) + '" width="' + (core.w * scale) + '" height="' + (core.h * scale) + '" fill="#DDE3F0" stroke="#8E9AB5" stroke-width="1"/>' +
      (function () {
        let g = '';
        const cx0 = pad + core.x * scale, cy0 = pad + core.y * scale, cwid = core.w * scale, chh = core.h * scale;
        for (let k = 1; k < 8; k++) {
          const yy = cy0 + chh * k / 8;
          g += '<line x1="' + (cx0 + 4) + '" y1="' + yy + '" x2="' + (cx0 + cwid - 4) + '" y2="' + yy + '" stroke="#C2CBDE" stroke-width=".7"/>';
        }
        g += '<text x="' + (cx0 + cwid / 2) + '" y="' + (cy0 + chh * .12) + '" text-anchor="middle" font-size="' + (fs - 2) + '" fill="#5A6480" font-weight="700">계단</text>';
        if (picked.elevator) g += '<rect x="' + (cx0 + cwid * .22) + '" y="' + (cy0 + chh * .45) + '" width="' + (cwid * .56) + '" height="' + (cwid * .56) + '" fill="none" stroke="#8E9AB5"/><text x="' + (cx0 + cwid / 2) + '" y="' + (cy0 + chh * .45 + cwid * .4) + '" text-anchor="middle" font-size="' + (fs - 2) + '" fill="#5A6480" font-weight="700">EV</text>';
        return g;
      })() +
      '<g transform="translate(' + (finalW - 26) + ',18)"><path d="M0 -8 L5 6 L0 3 L-5 6 Z" fill="#0F172A"/><text y="16" text-anchor="middle" font-size="7" font-weight="800" fill="#0F172A">N</text></g>' +
      '<text x="' + pad + '" y="' + (finalH - 3) + '" font-size="8" fill="#8A94A8">' + esc(sub || '') + ' · 개략 평면(치수·구조 미반영)</text>' +
      '</svg>';
  }

  function svgSite(build) {
    const W = 560, H = 300;
    const sw = 210, sd = 150;
    const sx = 175, sy = 74;
    const bw = sw * Math.sqrt(build.cov / 100), bd = sd * Math.sqrt(build.cov / 100);
    const bx = sx + (sw - bw) / 2, by = sy + (sd - bd) / 2;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="배치도">' +
      '<rect width="' + W + '" height="' + H + '" fill="#F7F9FD"/>' +
      '<rect x="0" y="250" width="' + W + '" height="50" fill="#EDF1F7"/>' +
      '<line x1="0" y1="275" x2="' + W + '" y2="275" stroke="#CBD3E1" stroke-width="2" stroke-dasharray="10 8"/>' +
      '<text x="16" y="241" font-size="12" font-weight="700" fill="#5C6884">도로 ' + (APP.site.roadWidth || 8) + 'm</text>' +
      '<rect x="' + sx + '" y="' + sy + '" width="' + sw + '" height="' + sd + '" fill="#fff" stroke="#4F46E5" stroke-width="2" stroke-dasharray="7 5"/>' +
      '<rect x="' + (bx + 6) + '" y="' + (by + 6) + '" width="' + (bw - 12) + '" height="' + (bd - 12) + '" fill="#EEF2FF" stroke="#3B34C9" stroke-width="1.4"/>' +
      '<text x="' + (bx + bw / 2) + '" y="' + (by + bd / 2 - 2) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#2A3550">건물</text>' +
      '<text x="' + (bx + bw / 2) + '" y="' + (by + bd / 2 + 14) + '" text-anchor="middle" font-size="11" fill="#68738C">' + fmt(build.gfa) + '㎡</text>' +
      '<rect x="' + (bx + 8) + '" y="' + (by + bd - 24) + '" width="' + Math.min(60, bw - 16) + '" height="14" fill="#DCE5F7" stroke="#AAB7D3"/>' +
      '<text x="' + (bx + 12) + '" y="' + (by + bd - 14) + '" font-size="8" fill="#48536E">주차</text>' +
      '<circle cx="' + (bx + bw - 14) + '" cy="' + (by + 14) + '" r="5" fill="#BFE3CB" stroke="#7CB68C"/>' +
      '<text x="' + (bx + bw - 14) + '" y="' + (by + 30) + '" text-anchor="middle" font-size="8" fill="#4B7A57">조경</text>' +
      '<path d="M' + (bx + bw / 2) + ' ' + (by + bd) + ' L' + (bx + bw / 2) + ' ' + (by + bd + 12) + '" stroke="#0F172A" stroke-width="2"/>' +
      '<polygon points="' + (bx + bw / 2 - 4) + ',' + (by + bd + 12) + ' ' + (bx + bw / 2 + 4) + ',' + (by + bd + 12) + ' ' + (bx + bw / 2) + ',' + (by + bd + 20) + '" fill="#0F172A"/>' +
      '<text x="' + (bx + bw / 2) + '" y="' + (by + bd + 34) + '" text-anchor="middle" font-size="8" fill="#48536E">주출입</text>' +
      '<text x="' + (sx + 4) + '" y="' + (sy - 8) + '" font-size="12" font-weight="800" fill="#4F46E5">대지 ' + fmt(planNumbers().area, 1) + '㎡</text>' +
      '<g transform="translate(' + (W - 34) + ',28)"><circle r="15" fill="#fff" stroke="#E1E5EF"/><path d="M0 -8 L4 3 L0 2 L-4 3 Z" fill="#0F172A"/><text y="13" text-anchor="middle" font-size="7" font-weight="800" fill="#0F172A">N</text></g>' +
      '</svg>';
  }

  function svgParking(count) {
    const n = Math.max(1, count);
    const cols = Math.min(12, Math.max(4, Math.ceil(n / 2)));
    const cw = 44, ch = 82, W = cols * cw + 60, H = 300;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="지하 주차 계획">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#F7F9FD" stroke="#0F172A" stroke-width="2.4"/>';
    s += '<rect x="18" y="112" width="' + (W - 36) + '" height="76" fill="#EDF1F8"/>';
    s += '<text x="' + (W / 2) + '" y="156" text-anchor="middle" font-size="11" fill="#8A94A8" font-weight="700">통로 6.0m</text>';
    for (let i = 0; i < n; i++) {
      const row = i < cols ? 0 : 1;
      const c = i % cols;
      const x = 30 + c * cw, y = row === 0 ? 30 : 188;
      s += '<rect x="' + (x + 1) + '" y="' + y + '" width="' + (cw - 3) + '" height="' + ch + '" fill="#fff" stroke="#B9C1D4" stroke-width="1"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="9" fill="#68738C">' + (i + 1) + '</text>';
      s += '<rect x="' + (x + 7) + '" y="' + (y + 24) + '" width="' + (cw - 15) + '" height="' + (ch - 34) + '" rx="5" fill="#E7ECF7" stroke="#C3CDE0"/>';
    }
    s += '<path d="M' + 12 + ' ' + 250 + ' L' + 12 + ' ' + 60 + '" stroke="#0F172A" stroke-width="0"/>';
    s += '<text x="30" y="' + (H - 12) + '" font-size="9" fill="#68738C">' + n + '대 · 1대당 약 ' + DEFAULTS.parkingAreaPerCar + '㎡(구획+통로) · 램프 폭 6m 이상</text>';
    s += '<g transform="translate(' + (W - 30) + ',26)"><path d="M0 -7 L4 4 L0 2 L-4 4 Z" fill="#0F172A"/><text y="13" text-anchor="middle" font-size="7" font-weight="800" fill="#0F172A">N</text></g>';
    s += '</svg>';
    return s;
  }

  /* ---------- 설계안 생성 ---------- */
  function generate() {
    const type = $('aiType') ? $('aiType').value : 'mixed';
    const pn = planNumbers();
    const area = pn.area || 0;
    if (!area) { toast('먼저 대지 정보를 넣어 주세요.'); showTab('home'); return; }
    const floors = clamp(Math.round(N($('aiFloors').value) || pn.floors || 4), 1, 20);
    const units = clamp(Math.round(N($('aiUnits').value) || 6), 0, 40);
    const park = Math.max(0, Math.round(N($('aiPark').value) || 0));
    const budget = N($('aiBudget').value) || 0;
    const notes = $('aiNotes').value.trim();
    const req = $('aiReq').value.trim();

    /* 층별 배분 */
    const plateArea = Math.min(pn.maxFoot || area * .6, area * (pn.covLimit / 100));
    if (!(plateArea > 0)) { toast('용도지역을 먼저 골라 주세요. (건폐율·용적률 기준이 필요합니다)'); showTab('scale'); return; }
    const floorPlan = [];
    const ratio = 1.25;
    const w = Math.sqrt(plateArea * ratio), d = plateArea / w;
    for (let f = floors; f >= 1; f--) {
      const rooms = roomsForFloor(type, f, floors, plateArea, units);
      const sum0 = rooms.reduce((s, r) => s + r.area, 0);
      if (plateArea - sum0 > 8) rooms.push({ name: '공용·기타', area: plateArea - sum0 });
      const layout = packRooms(w, d, rooms);
      const sum = rooms.reduce((s, r) => s + r.area, 0);
      floorPlan.push({ floor: f, label: f + '층', rooms, layout, area: plateArea, used: sum, use: floorUseName(type, f) });
    }

    const gfa = plateArea * floors;
    const fs = feasibility();
    const costEst = type === 'logistics' || type === 'factory'
      ? (USES.warehouse.cost * gfa)
      : (fs.baseCost * gfa);
    const budgetWon = budget * 100000000;
    const over = budgetWon > 0 && costEst > budgetWon;

    const design = {
      at: new Date().toISOString(),
      type, typeName: typeLabel(type), floors, units, park, budget: budgetWon, notes, req,
      site: { address: APP.site.address, zone: zoneName(), area, covLimit: pn.covLimit, farLimit: pn.farLimit },
      plate: plateArea, w, d, gfa, farPct: area ? gfa / area * 100 : 0,
      floorPlan, costEst, useName: USES[APP.plan.use] ? USES[APP.plan.use].name : '',
      notesList: notesFor(type, floors, pn, plateArea, park, costEst, budgetWon, over),
      circulation: circulationFor(type),
      budgetRows: [
        ['공사비(추정)', costEst, fmt(gfa) + '㎡ × ' + fmt(fs.baseCost) + '원/㎡'],
        ['설계·감리', costEst * DEFAULTS.designFee / 100, DEFAULTS.designFee + '%'],
        ['인허가·부대', costEst * DEFAULTS.permitFee / 100, DEFAULTS.permitFee + '%'],
        ['예비비', costEst * DEFAULTS.contingency / 100, DEFAULTS.contingency + '%'],
        ['합계(공사 관련)', costEst * (1 + (DEFAULTS.designFee + DEFAULTS.permitFee) / 100) * 1.05, '토지비 제외']
      ],
      parkNeed: parkingNeed().need
    };
    last = design;
    APP.design = design;
    saveState();
    renderOut(design);
    toast('설계 초안을 만들었습니다.');
  }

  function typeLabel(t) {
    return ({
      shops: '근린생활 중심 상가', mixed: '상가주택(1층 상가+주거)', house: '단독·다가구 주택',
      villa: '다세대·연립', office: '업무시설', studio: '오피스텔', stay: '숙박·게스트하우스',
      logistics: '창고·물류', factory: '소규모 공장'
    })[t] || t;
  }
  function floorUseName(type, f) {
    if (type === 'mixed') return f === 1 ? '근린생활(상가)' : '주거(세대)';
    if (type === 'house') return f === 1 ? '공용·거실' : '주거';
    if (type === 'office') return '업무';
    if (type === 'villa' || type === 'studio') return '주거';
    if (type === 'stay') return '숙박';
    if (type === 'logistics') return '창고';
    if (type === 'factory') return '공장';
    return '근린생활';
  }

  function notesFor(type, floors, pn, plateArea, park, cost, budget, over) {
    const list = [];
    list.push({ ok: false, text: '지상 ' + floors + '층 · 연면적 ' + fmt(plateArea * floors) + '㎡(개략)로 용적률 ' + pct(plateArea * floors / (pn.area || 1) * 100, 1) + '. 한도 ' + pct(pn.farLimit) + ' 안에서 층수와 층별 면적을 다시 맞추세요.' });
    if (park < parkingNeed().need) list.push({ ok: false, text: '법정 주차 ' + parkingNeed().need + '대보다 ' + (parkingNeed().need - park) + '대 부족합니다. 지하 1개 층을 늘리거나 기계식을 검토하세요.' });
    else list.push({ ok: true, text: '주차 ' + park + '대로 법정 ' + parkingNeed().need + '대를 충족합니다(1대당 약 ' + DEFAULTS.parkingAreaPerCar + '㎡ 필요).' });
    if (floors >= 6) list.push({ ok: false, text: '6층 이상이므로 승강기 설치 의무(건축법 §64). 코어에 EV 1대를 넣고 기계실 면적을 확보하세요.' });
    if (type === 'villa' || type === 'studio' || type === 'mixed') list.push({ ok: false, text: '다세대·오피스텔은 소방시설(간이스프링클러)과 피난계단 기준이 강화되어 있습니다. 세대별 방화구획을 초기에 잡으세요.' });
    if (type === 'house') list.push({ ok: true, text: '단독주택은 세대별 주차 1대와 정화조·정원 확보가 관건입니다. 1층에 주차를 넣으면 거실 채광이 줄어듭니다.' });
    if (type === 'logistics' || type === 'factory') list.push({ ok: false, text: '창고·공장은 바닥 하중과 지게차 동선(회전반경 3.5m 이상)을 먼저 잡고, 사무실은 별동으로 분리하는 편이 좋습니다.' });
    if (over) list.push({ ok: false, text: '예산 ' + won(budget) + '보다 공사비가 ' + won(cost - budget) + ' 초과합니다. 마감·설비 수준을 낮추거나 층수를 줄이는 안을 함께 검토하세요.' });
    else if (budget > 0) list.push({ ok: true, text: '예산 ' + won(budget) + ' 안에서 공사비 ' + won(cost) + '으로 추정됩니다(여유 ' + won(budget - cost) + ').' });
    if (RESIDENTIAL_ZONES.includes(APP.site.zone)) {
      list.push({ ok: false, text: '주거지역입니다. 정북 일조: 높이 10m 초과분은 인접 대지경계선에서 높이의 1/2을 띄워야 합니다(건축법 §61). 지붕·옥탑 높이까지 포함해 검토하세요.' });
    } else {
      list.push({ ok: true, text: '정북 일조 규정은 전용·일반주거지역에만 적용됩니다. 다만 인접 대지가 주거지역이면 그쪽 기준을 확인하세요.' });
    }
    return list;
  }
  function circulationFor(type) {
    const c = [];
    if (type === 'mixed' || type === 'shops') c.push('상가 손님: 도로 → 1층 주출입 → 매장. 주거 출입은 뒤편 별도 계단·현관으로 분리해 사생활을 지킵니다.');
    if (type === 'house') c.push('현관 → 거실 → 주방(일자 동선). 주차에서 바로 다용도실로 들어오는 동선을 만들면 살림이 편합니다.');
    if (type === 'villa' || type === 'studio') c.push('공동현관 → 계단·EV → 각 세대. 우편함·택배함은 공동현관 옆에 두고, 쓰레기 보관은 외부에 둡니다.');
    if (type === 'office') c.push('로비 → EV → 각 층 오픈오피스. 회의실은 입구 쪽에 두어 방문객이 업무 공간을 지나지 않게 합니다.');
    if (type === 'stay') c.push('리셉션 → 객실. 객실은 도로 반대편에 두어 소음을 줄이고, 린넨실은 엘리베이터 가까이에 둡니다.');
    if (type === 'logistics' || type === 'factory') c.push('대형차 진입 → 하역장 → 창고. 사람 동선과 차량 동선을 분리하고, 사무실은 도로 쪽에 둡니다.');
    c.push('지하 주차 → 계단·EV → 지상. 지하와 지상 동선이 겹치지 않게 계단 위치를 통일합니다.');
    return c;
  }

  /* ---------- 출력 ---------- */
  function renderOut(d) {
    const box = $('aiOut');
    if (!box) return;
    const planCards = d.floorPlan.slice(0, 6).map(fp =>
      '<div class="plan-card"><div class="pc-head"><span>' + fp.label + ' · ' + fp.use + '</span><span>' + fmt(fp.area) + '㎡</span></div>' +
      svgPlan(fp.layout, fp.label, fp.label) + '</div>'
    ).join('');

    const table = '<div class="tbl-wrap"><table class="tbl compact"><thead><tr><th>층</th><th>용도</th><th class="num">바닥면적</th><th>실 구성</th></tr></thead><tbody>' +
      d.floorPlan.map(fp => '<tr><td><b>' + fp.label + '</b></td><td>' + fp.use + '</td><td class="num">' + fmt(fp.area, 1) + '</td><td style="font-size:11.5px">' + fp.rooms.map(r => esc(r.name) + ' ' + Math.round(r.area) + '㎡').join(' · ') + '</td></tr>').join('') +
      '</tbody></table></div>';

    const notes = d.notesList.map(n => '<li class="' + (n.ok ? 'ok' : '') + '"><span class="ic">' + (n.ok ? '✓' : '!') + '</span><span>' + esc(n.text) + '</span></li>').join('');
    const circ = d.circulation.map(c => '<li>' + esc(c) + '</li>').join('');
    const budget = '<div class="tbl-wrap"><table class="tbl compact"><thead><tr><th>항목</th><th class="num">금액</th><th>근거</th></tr></thead><tbody>' +
      d.budgetRows.map(r => '<tr><td>' + r[0] + '</td><td class="num"><b>' + fmt(Math.round(r[1])) + '</b></td><td style="color:var(--muted)">' + r[2] + '</td></tr>').join('') +
      '</tbody></table></div>';

    box.innerHTML =
      '<div class="result-block">' +
      '<div class="ai-note"><b>' + esc(d.typeName) + '</b> · 지상 ' + d.floors + '층 · 층별 ' + fmt(d.plate) + '㎡ · 연면적 ' + fmt(d.gfa) + '㎡ (용적률 ' + pct(d.farPct, 1) + ' / 한도 ' + pct(d.site.farLimit) + ')<br>' +
      esc(d.site.address || '') + (d.site.zone ? ' · ' + esc(d.site.zone) : '') + '</div></div>' +
      '<div class="result-block"><h3><span class="n">1</span>층별 프로그램 배분</h3>' + table + '</div>' +
      '<div class="result-block"><h3><span class="n">2</span>개략 평면 · 동선</h3><div class="plan-svgs">' + planCards + '</div>' +
      '<div class="legend"><span><i style="background:#EEF2FF;border:1px solid #B9C1D4"></i>실</span><span><i style="background:#DDE3F0"></i>코어</span><span><i style="background:#EDF0F7"></i>복도</span><span>치수·구조는 도면 단계에서 확정</span></div>' +
      '<ul class="checklist" style="margin-top:10px">' + circ + '</ul></div>' +
      '<div class="result-block"><h3><span class="n">3</span>배치 · 주차</h3><div class="plan-svgs">' +
      '<div class="plan-card"><div class="pc-head"><span>배치도(개략)</span><span>1/300</span></div>' + svgSite({ cov: d.site.area ? d.plate / d.site.area * 100 : 50, gfa: d.gfa }) + '</div>' +
      '<div class="plan-card"><div class="pc-head"><span>지하 주차 ' + d.park + '대</span><span>B1</span></div>' + svgParking(Math.max(1, d.park)) + '</div>' +
      '</div></div>' +
      '<div class="result-block"><h3><span class="n">4</span>법규·설계 유의사항</h3><ul class="checklist">' + notes + '</ul></div>' +
      '<div class="result-block"><h3><span class="n">5</span>예산 배분</h3>' + budget + '</div>' +
      (d.aiComment ? '<div class="result-block"><h3><span class="n">6</span>AI 코멘트</h3><div class="ai-note">' + d.aiComment.replace(/\n/g, '<br>') + '</div></div>' : '') +
      '<div class="result-block"><button class="btn sm" id="btnAIAdvice2">AI 심화 의견 받기</button> <span class="explain" style="margin-left:8px">AI 키를 연결하면 해석과 대안을 덧붙입니다.</span></div>';

    const b2 = $('btnAIAdvice2');
    if (b2) b2.addEventListener('click', aiAdvice);
  }

  async function aiAdvice() {
    if (!last) { toast('먼저 설계안을 만들어 주세요.'); return; }
    if (!geminiKey()) { openKeyModal(); toast('AI 키를 넣으면 심화 의견을 받을 수 있습니다.'); return; }
    const btn = $('btnAIAdvice');
    if (btn) { btn.disabled = true; btn.textContent = 'AI 생각 중…'; }
    try {
      const d = last;
      const sys = '당신은 한국 건축 기획 보조입니다. 주어진 수치만 사용하고 새 숫자를 만들지 마세요. 6~10줄의 실무 조언을 한국어로, 항목별로 간결하게.';
      const prompt = '다음 기획안을 검토해 실무 조언을 주세요. 배치·동선·법규·비용·시공 순서 관점에서 개선점과 대안을 제시하고, 반드시 확인이 필요한 항목을 표시하세요.\n\n' +
        '주소: ' + (d.site.address || '미입력') + '\n용도지역: ' + d.site.zone + '\n대지: ' + d.site.area + '㎡\n건물: ' + d.typeName + ', 지상 ' + d.floors + '층, 층별 ' + Math.round(d.plate) + '㎡, 연면적 ' + Math.round(d.gfa) + '㎡\n' +
        '주차: ' + d.park + '대(법정 ' + d.parkNeed + '대)\n공사비 추정: ' + Math.round(d.costEst) + '원\n예산: ' + Math.round(d.budget) + '원\n' +
        '층별: ' + d.floorPlan.map(f => f.label + ' ' + f.use + ' ' + Math.round(f.area) + '㎡').join(', ') + '\n' +
        '요구사항: ' + (d.req || '없음') + '\n특이사항: ' + (d.notes || '없음');
      const ans = await callGemini(prompt, sys);
      d.aiComment = ans;
      APP.design = d;
      saveState();
      renderOut(d);
      toast('AI 의견을 추가했습니다.');
    } catch (e) {
      toast('AI 의견을 받지 못했습니다: ' + (e.message || e));
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'AI 심화 의견'; }
    }
  }

  /* ---------- 내보내기 ---------- */
  function download(name, text, type) {
    const blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 800);
  }

  function toDXF() {
    if (!last) return;
    const d = last;
    const S = 1000; /* m → mm */
    const E = [];
    const line = (x1, y1, x2, y2, layer) => E.push('0\nLINE\n8\n' + layer + '\n10\n' + (x1 * S).toFixed(0) + '\n20\n' + (y1 * S).toFixed(0) + '\n30\n0\n11\n' + (x2 * S).toFixed(0) + '\n21\n' + (y2 * S).toFixed(0) + '\n31\n0');
    const text = (x, y, h, s, layer) => E.push('0\nTEXT\n8\n' + layer + '\n10\n' + (x * S).toFixed(0) + '\n20\n' + (y * S).toFixed(0) + '\n30\n0\n40\n' + h + '\n1\n' + s.replace(/\n/g, ' '));
    const rect = (x, y, w, h, layer) => { line(x, y, x + w, y, layer); line(x + w, y, x + w, y + h, layer); line(x + w, y + h, x, y + h, layer); line(x, y + h, x, y, layer); };

    let yOff = 0;
    d.floorPlan.forEach((fp, idx) => {
      const L = fp.layout;
      const ox = idx * (d.w + 8);
      /* 외곽 */
      rect(ox, yOff, L.W, L.D, 'WALL');
      L.rects.forEach(r => {
        rect(ox + r.x, yOff + (L.D - r.y - r.h), r.w, r.h, 'ROOM');
        text(ox + r.x + .3, yOff + (L.D - r.y - r.h / 2), 300, r.name + ' ' + Math.round(r.area) + 'M2', 'TEXT');
      });
      rect(ox + L.core.x, yOff + (L.D - L.core.y - L.core.h), L.core.w, L.core.h, 'CORE');
      text(ox + L.core.x + .3, yOff + (L.D - L.core.y - L.core.h / 2), 300, 'CORE', 'TEXT');
      text(ox, yOff + L.D + 1.2, 400, fp.label + ' / ' + fp.use, 'TEXT');
    });
    text(0, yOff - 3, 500, (APP.site.address || 'SITE') + ' / ' + d.typeName + ' / ' + d.floors + 'F', 'TITLE');

    return '0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n' + E.join('\n') + '\n0\nENDSEC\n0\nEOF\n';
  }

  function exportJSON() {
    if (!last) return;
    const d = JSON.parse(JSON.stringify(last));
    d.floorPlan.forEach(f => { delete f.layout; });
    d.exportedAt = new Date().toISOString();
    d.note = '개략 기획안입니다. 구조·치수·법규는 도면 및 인허가 단계에서 확정합니다.';
    download('arch-studio-design-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(d, null, 2), 'application/json');
  }

  function printReport() {
    if (!last) { toast('먼저 설계안을 만들어 주세요.'); return; }
    const d = last;
    const pr = $('printRoot');
    const pn = planNumbers();
    const fs = feasibility();
    const rows = d.floorPlan.map(f => '<tr><td>' + f.label + '</td><td>' + f.use + '</td><td class="num">' + fmt(f.area, 1) + '</td><td>' + f.rooms.map(r => esc(r.name) + ' ' + Math.round(r.area) + '㎡').join(', ') + '</td></tr>').join('');
    const plans = d.floorPlan.slice(0, 6).map(f => '<div class="pr-plan">' + svgPlan(f.layout, f.label, f.label) + '</div>').join('');
    pr.innerHTML =
      '<div class="pr-head"><div><h1>건축 기획 보고서</h1><div style="font-size:9pt;color:#444">' + esc(APP.site.address || '') + '</div></div>' +
      '<div class="pr-meta">' + new Date().toLocaleDateString('ko-KR') + '<br>개략 기획 · 인허가 전 검토용</div></div>' +
      '<h2>1. 개요</h2><table><tr><th>대지면적</th><td class="num">' + fmt(pn.area, 1) + '㎡</td><th>용도지역</th><td>' + esc(zoneName() || '–') + '</td></tr>' +
      '<tr><th>건축물</th><td>' + esc(d.typeName) + '</td><th>규모</th><td>지상 ' + d.floors + '층 / 연면적 ' + fmt(d.gfa) + '㎡</td></tr>' +
      '<tr><th>건폐율</th><td class="num">' + pct(d.plate / (pn.area || 1) * 100, 1) + ' (한도 ' + pct(pn.covLimit) + ')</td><th>용적률</th><td class="num">' + pct(d.farPct, 1) + ' (한도 ' + pct(pn.farLimit) + ')</td></tr>' +
      '<tr><th>주차</th><td class="num">' + d.park + '대 (법정 ' + d.parkNeed + '대)</td><th>공사비(추정)</th><td class="num">' + won(d.costEst) + '</td></tr></table>' +
      '<h2>2. 층별 프로그램</h2><table><tr><th>층</th><th>용도</th><th class="num">바닥면적(㎡)</th><th>실 구성</th></tr>' + rows + '</table>' +
      '<h2>3. 개략 평면</h2><div>' + plans + '</div>' +
      '<h2>4. 배치 · 주차</h2><div class="pr-grid"><div>' + svgSite({ cov: d.plate / (pn.area || 1) * 100, gfa: d.gfa }) + '</div><div>' + svgParking(Math.max(1, d.park)) + '</div></div>' +
      '<h2>5. 유의사항</h2><ul>' + d.notesList.map(n => '<li>' + esc(n.text) + '</li>').join('') + '</ul>' +
      '<h2>6. 예산</h2><table><tr><th>항목</th><th class="num">금액(원)</th><th>근거</th></tr>' +
      d.budgetRows.map(r => '<tr><td>' + r[0] + '</td><td class="num">' + fmt(Math.round(r[1])) + '</td><td>' + esc(r[2]) + '</td></tr>').join('') + '</table>' +
      '<div class="pr-foot">이 보고서는 기획 검토용 개략 자료입니다. 구조 안전, 법규 적합성, 공사비는 설계·인허가 및 전문가 검토로 확정해야 합니다. ' +
      '건폐율·용적률 기준: 안성시 도시계획 조례(건폐율 §55①·용적률 §60①). 주차: 주차장법 시행령 별표1.</div>';
    window.print();
  }

  function bind() {
    if (bound) return;
    bound = true;
    const b = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
    b('btnGenerate', 'click', generate);
    b('btnAIAdvice', 'click', aiAdvice);
    b('btnDxf', 'click', () => { if (!last) { toast('먼저 설계안을 만들어 주세요.'); return; } download('arch-studio-plan-' + Date.now() + '.dxf', toDXF(), 'application/dxf'); toast('DXF 파일을 내려받았습니다.'); });
    b('btnJson', 'click', () => { if (!last) { toast('먼저 설계안을 만들어 주세요.'); return; } exportJSON(); toast('JSON 파일을 내려받았습니다.'); });
    b('btnPrint', 'click', printReport);
    b('btnSyncSite', 'click', () => { syncSite(); toast('대지 값을 다시 읽었습니다.'); });
    const ty = $('aiType');
    if (ty) ty.addEventListener('change', () => { if (last) generate(); });
  }

  return { onShow, generate, bind, syncSite, renderChips, printReport };
})();
window.Design = Design;
