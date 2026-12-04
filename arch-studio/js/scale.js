/* =============================================================
   scale.js — 건축 규모 판정 화면
   ============================================================= */
'use strict';

const Scale = (function () {
  let bound = false;

  function fillSelects() {
    const zs = $('fZone');
    if (zs && !zs.options.length) {
      let html = '<option value="">용도지역 선택</option>';
      const groups = {};
      ZONES.forEach(z => { (groups[z.g] = groups[z.g] || []).push(z); });
      Object.keys(groups).forEach(g => {
        html += '<optgroup label="' + g + '">' + groups[g].map(z => '<option value="' + z.id + '">' + z.name + '</option>').join('') + '</optgroup>';
      });
      zs.innerHTML = html;
    }
    const us = $('fUse');
    if (us && !us.options.length) {
      us.innerHTML = Object.keys(USES).filter(k => k !== 'empty').map(k => '<option value="' + k + '">' + USES[k].name + '</option>').join('');
    }
  }

  function syncFields() {
    fillSelects();
    const s = APP.site;
    if ($('fAddr')) $('fAddr').value = s.address || '';
    if ($('fJimok')) $('fJimok').value = s.jimok || '대지';
    if ($('fZone')) $('fZone').value = s.zone || '';
    if ($('fArea')) $('fArea').value = s.area || '';
    if ($('fRoadDir')) $('fRoadDir').value = s.roadDir || 'S';
    if ($('fRoadW')) $('fRoadW').value = s.roadWidth || '';
    if ($('fGongsi')) $('fGongsi').value = s.gongsi || '';
    if ($('fOldBuilding')) $('fOldBuilding').textContent = s.building
      ? [s.building.use, s.building.area ? '연면적 ' + fmt(s.building.area, 1) + '㎡' : '', s.building.approve ? '승인 ' + s.building.approve : ''].filter(Boolean).join(' · ')
      : '–';
    if ($('fUse')) $('fUse').value = APP.plan.use || 'neigh2';
    if ($('fFloorH')) $('fFloorH').value = APP.plan.floorH || 3.3;
    if ($('addrInput2')) $('addrInput2').value = s.address || '';
    const sb = $('srcBadge');
    if (sb) sb.textContent = siteTagText();
  }

  /* ---------- 최대 규모 도식 ---------- */
  function drawMassSvg() {
    const svg = $('massSvg');
    if (!svg) return;
    const pn = planNumbers();
    const z = zone();
    const n = Math.max(0, pn.floors);
    const h = Math.min(190, n * 22) + (n ? 6 : 0);
    const cx = 196, cy = 236, W = 118, D = 86;
    const ex = { x: .866, y: .5 }, ey = { x: -.866, y: .5 };
    const P = (u, v, dz) => ({
      x: cx + u * ex.x * W / 2 + v * ey.x * D / 2,
      y: cy + u * ex.y * W / 2 + v * ey.y * D / 2 - (dz || 0)
    });
    const b1 = P(-1, -1), b2 = P(1, -1), b3 = P(1, 1), b4 = P(-1, 1);
    const pts = (arr) => arr.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
    const t1 = { x: b1.x, y: b1.y - h }, t2 = { x: b2.x, y: b2.y - h }, t3 = { x: b3.x, y: b3.y - h };
    const sitePts = [P(-1.35, -1.35), P(1.35, -1.35), P(1.35, 1.35), P(-1.35, 1.35)];

    let floorLines = '';
    for (let i = 1; i < n; i++) {
      const y = h * i / n;
      const a = { x: b4.x, y: b4.y - y }, b = { x: b3.x, y: b3.y - y }, c = { x: b2.x, y: b2.y - y };
      floorLines += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="#9C97D8" stroke-width=".9" opacity=".7"/>';
      floorLines += '<line x1="' + b.x.toFixed(1) + '" y1="' + b.y.toFixed(1) + '" x2="' + c.x.toFixed(1) + '" y2="' + c.y.toFixed(1) + '" stroke="#9C97D8" stroke-width=".9" opacity=".7"/>';
    }

    svg.innerHTML =
      '<defs><linearGradient id="gTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F3FF"/><stop offset="1" stop-color="#E5E2FB"/></linearGradient>' +
      '<linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCD8F4"/><stop offset="1" stop-color="#C9C3EC"/></linearGradient>' +
      '<linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDEBFA"/><stop offset="1" stop-color="#DBD7F1"/></linearGradient></defs>' +
      '<polygon points="' + pts(sitePts) + '" fill="#F3F4F9" stroke="#CBD1E0" stroke-width="1.4" stroke-dasharray="7 5"/>' +
      (n ? (
        '<polygon points="' + pts([b4, b3, t3, { x: b4.x, y: b4.y - h }]) + '" fill="url(#gL)" stroke="#B9B3E4" stroke-width="1.2"/>' +
        '<polygon points="' + pts([b3, b2, t2, { x: b3.x, y: b3.y - h }]) + '" fill="url(#gR)" stroke="#B9B3E4" stroke-width="1.2"/>' +
        '<polygon points="' + pts([t1, t2, t3, { x: b4.x, y: b4.y - h }]) + '" fill="url(#gTop)" stroke="#B9B3E4" stroke-width="1.2"/>' +
        floorLines +
        '<line x1="' + b4.x + '" y1="' + b4.y + '" x2="' + b4.x + '" y2="' + (b4.y - h) + '" stroke="#8F88CF" stroke-width="1"/>' +
        '<line x1="' + b3.x + '" y1="' + b3.y + '" x2="' + b3.x + '" y2="' + (b3.y - h) + '" stroke="#8F88CF" stroke-width="1"/>' +
        '<line x1="' + b2.x + '" y1="' + b2.y + '" x2="' + b2.x + '" y2="' + (b2.y - h) + '" stroke="#8F88CF" stroke-width="1"/>'
      ) : '') +
      (n ? (
        '<g><line x1="' + (b4.x - 34) + '" y1="' + b4.y + '" x2="' + (b4.x - 34) + '" y2="' + (b4.y - h) + '" stroke="#6B7490" stroke-width="1"/>' +
        '<line x1="' + (b4.x - 38) + '" y1="' + b4.y + '" x2="' + (b4.x - 30) + '" y2="' + b4.y + '" stroke="#6B7490" stroke-width="1"/>' +
        '<line x1="' + (b4.x - 38) + '" y1="' + (b4.y - h) + '" x2="' + (b4.x - 30) + '" y2="' + (b4.y - h) + '" stroke="#6B7490" stroke-width="1"/>' +
        '<text x="' + (b4.x - 42) + '" y="' + (b4.y - h / 2) + '" text-anchor="end" font-size="10.5" font-weight="800" fill="#3A4560">' + n + '층</text>' +
        '<text x="' + (b4.x - 42) + '" y="' + (b4.y - h / 2 + 13) + '" text-anchor="end" font-size="9.5" fill="#6B7490">약 ' + pn.height.toFixed(1) + 'm</text></g>'
      ) : '') +
      (z ? '<text x="196" y="292" text-anchor="middle" font-size="10" font-weight="700" fill="#8A94A8">' + esc(z.name) + ' · ' + z.cov + '% / ' + z.far + '%</text>' : '');
    const cap = $('massCaption');
    if (cap) cap.textContent = n ? '지상 ' + n + '층 · 약 ' + pn.height.toFixed(1) + 'm · 연면적 ' + fmt(pn.gfaAbove) + '㎡ (건폐율 ' + pct(pn.cov, 1) + ')' : '주소를 찾으면 이 땅의 최대 규모가 그려집니다';
  }

  /* ---------- 판정 칩 ---------- */
  function renderJudge() {
    const box = $('judgeRows');
    if (!box) return;
    const pn = planNumbers();
    const z = zone();
    const pk = parkingNeed();
    const ls = legalChecks();
    const get = (id) => ls.find(x => x.id === id) || { status: 'wait', value: '–' };

    let useStatus = 'wait', useValue = '–';
    if (z) {
      const u = USES[APP.plan.use] || USES.neigh2;
      const restricted = ['j1', 'j2'].includes(z.id) && ['retail', 'office', 'stay'].includes(APP.plan.use);
      useStatus = restricted ? 'warn' : 'ok';
      useValue = restricted ? '확인 필요' : '가능 추정';
    }
    const rows = [
      { t: '건축 가능 용도', v: useValue, s: useStatus, tip: '용도지역이 허용하는 건축물인지 봅니다. 실제 허용 여부는 국토계획법 시행령 [별표]와 안성시 조례 [별표]에서 확인해야 합니다.' },
      { t: '주차대수', v: pk.need + '대 / ' + parkingPlan() + '대', s: parkingPlan() >= pk.need ? 'ok' : 'warn', tip: '법정 부설주차 대수와 계획 대수를 비교합니다. 부족하면 인근 주차장 설치비용 납부나 기계식 주차를 검토합니다.' },
      { t: '조경면적', v: fmt(pn.area * DEFAULTS.landscapeRatio / 100) + '㎡ 이하', s: 'warn', tip: '대지면적의 15% 범위에서 조례로 정합니다. 실제 필요 면적은 안성시 건축 조례를 확인하세요.' },
      { t: '에너지절약계획서', v: pn.gfaAbove >= 500 ? '대상' : '미대상', s: pn.gfaAbove >= 500 ? 'warn' : 'ok', tip: '연면적 500㎡ 이상이면 건축허가 시 에너지절약계획서를 제출합니다.' },
      { t: '소방시설', v: pn.gfaAbove >= 500 ? '검토' : '기본', s: pn.gfaAbove >= 500 ? 'warn' : 'ok', tip: '용도·층수·면적에 따라 스프링클러·비상구·소화설비가 달라집니다.' },
      { t: '일조 · 높이', v: get('sun').value, s: get('sun').status, tip: '주거지역에서 높이 10m를 넘으면 정북 경계에서 높이의 1/2을 띄어야 합니다.' }
    ];
    box.innerHTML = rows.map(r => {
      const cls = r.s === 'ok' ? 'ok' : r.s === 'no' ? 'no' : r.s === 'wait' ? 'wait' : 'warn';
      const mark = r.s === 'ok' ? '통과' : r.s === 'no' ? '위반' : r.s === 'wait' ? '확인' : '검토';
      return '<div class="judge-row">' + esc(r.t) +
        '<span class="help" data-tip="' + esc(r.tip) + '">?</span>' +
        '<span class="st ' + cls + '">' + esc(r.v) + ' · ' + mark + '</span></div>';
    }).join('');
  }

  /* ---------- 표들 ---------- */
  function renderLimitTbl() {
    const t = $('limitTbl');
    if (!t) return;
    const pn = planNumbers();
    const z = zone();
    if (!z) { t.innerHTML = '<tr><td style="padding:16px;color:var(--muted)">용도지역을 선택하면 법정 상한과 조례 값이 표시됩니다.</td></tr>'; return; }
    const row = (name, law, ord, plan, judge) => '<tr><td><b>' + name + '</b></td><td class="num">' + law + '</td><td class="num">' + ord + '</td><td class="num"><b>' + plan + '</b></td><td>' + judge + '</td></tr>';
    const j = (over) => over ? '<span class="tag danger">초과</span>' : '<span class="tag ok">적합</span>';
    t.innerHTML =
      '<thead><tr><th>항목</th><th class="num">법정 상한</th><th class="num">안성 조례</th><th class="num">내 계획</th><th>판정</th></tr></thead><tbody>' +
      row('건폐율', pct(z.lawCov), pct(z.cov), pct(pn.cov, 1), j(pn.covOver)) +
      row('용적률', pct(z.lawFar), pct(z.far), pct(pn.far, 1), j(pn.farOver)) +
      row('최대 층수', '–', maxFloors() + '층', pn.floors + '층', pn.floors <= maxFloors() ? '<span class="tag ok">적합</span>' : '<span class="tag danger">초과</span>') +
      row('건축면적', pct(z.lawCov), fmt(pn.maxFoot) + '㎡', fmt(pn.plate) + '㎡', pn.plate <= pn.maxFoot + .5 ? '<span class="tag ok">적합</span>' : '<span class="tag danger">초과</span>') +
      row('연면적', pct(z.lawFar), fmt(pn.maxGfa) + '㎡', fmt(pn.gfaAbove) + '㎡', pn.gfaAbove <= pn.maxGfa + .5 ? '<span class="tag ok">적합</span>' : '<span class="tag danger">초과</span>') +
      '</tbody>';

    const ex = $('limitExplain');
    if (ex) ex.innerHTML =
      '<b>법정 상한</b>은 국토계획법 시행령 §84·§85가 정한 범위의 끝값이고, <b>안성 조례</b>는 그 범위 안에서 안성시가 정한 값입니다. ' +
      '실제 인허가는 조례 원문과 지구단위계획·가로구역 고시가 우선합니다. ' +
      '<a href="' + LAW_LINKS.ansungOrdin + '" target="_blank" rel="noopener noreferrer">안성시 도시계획 조례 §55·§60 ↗</a> · ' +
      '<a href="' + LAW_LINKS.planDecree + '" target="_blank" rel="noopener noreferrer">국토계획법 시행령 §84·§85 ↗</a>' +
      (z.id === 'm3' ? '<br><br><span class="tag warn">계획관리</span> 성장관리계획을 수립한 지역은 용적률 125%까지 가능합니다(조례 단서).' : '') +
      (z.id === 'g3' ? '<br><br><span class="tag warn">자연녹지</span> 안성 외곽에 흔한 지역으로, 4층 이하 제한이 함께 적용됩니다.' : '');
  }

  function renderAreaTbl() {
    const t = $('areaTbl');
    if (!t) return;
    const pn = planNumbers();
    const rows = [
      ['대지면적', pn.area, '토지대장·건축물대장'],
      ['건축면적(1층)', pn.plate, '건폐율 산정 기준'],
      ['지상 연면적(용적률)', pn.gfaAbove, '필로티·옥탑 제외'],
      ['  제외: 필로티', pn.gfaExcl, '시행령 §119①8호'],
      ['지하 연면적', pn.gfaBelow, '용적률 제외'],
      ['총 연면적', pn.gfaAbove + pn.gfaBelow, '건축물대장 표시']
    ];
    t.innerHTML = '<thead><tr><th>구분</th><th class="num">면적(㎡)</th><th>비고</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td>' + r[0] + '</td><td class="num"><b>' + fmt(r[1], 1) + '</b></td><td style="color:var(--muted)">' + r[2] + '</td></tr>').join('') +
      '</tbody>';
  }

  function renderProgTbl() {
    const t = $('progTbl');
    if (!t) return;
    const rows = programRows();
    let sumArea = 0, sumLease = 0, sumRent = 0;
    const body = rows.map(r => {
      const u = USES[r.use] || USES.neigh2;
      const lease = r.area * r.eff;
      sumArea += r.area; sumLease += lease; sumRent += lease * r.rent;
      return '<tr>' +
        '<td><b>' + r.label + '</b></td>' +
        '<td><select class="sel" data-k="' + r.key + '" data-f="use">' +
        Object.keys(USES).map(k => '<option value="' + k + '"' + (k === r.use ? ' selected' : '') + '>' + USES[k].short + '</option>').join('') + '</select></td>' +
        '<td class="num"><input class="inp w80" type="number" step="0.1" min="0" data-k="' + r.key + '" data-f="area" value="' + r.area.toFixed(1) + '"></td>' +
        '<td class="num"><input class="inp w60" type="number" step="0.1" min="2" data-k="' + r.key + '" data-f="h" value="' + r.h.toFixed(1) + '"></td>' +
        '<td class="num"><input class="inp w60" type="number" step="1" min="0" max="100" data-k="' + r.key + '" data-f="eff" value="' + Math.round(r.eff * 100) + '">%</td>' +
        '<td class="num">' + fmt(lease, 1) + '</td>' +
        '<td class="num"><input class="inp w80" type="number" step="500" min="0" data-k="' + r.key + '" data-f="rent" value="' + r.rent + '"></td>' +
        '<td class="num">' + fmt(lease * r.rent) + '</td>' +
        '</tr>';
    }).join('');
    t.innerHTML = '<thead><tr><th>층</th><th>용도</th><th class="num">바닥면적(㎡)</th><th class="num">층고(m)</th><th class="num">전용률</th><th class="num">전용면적(㎡)</th><th class="num">임대(원/㎡)</th><th class="num">월 임대(원)</th></tr></thead>' +
      '<tbody>' + body +
      '<tr class="total"><td colspan="2">합계</td><td class="num">' + fmt(sumArea, 1) + '</td><td colspan="2"></td><td class="num">' + fmt(sumLease, 1) + '</td><td></td><td class="num">' + fmt(sumRent) + '</td></tr>' +
      '</tbody>';
    const ps = $('progSum');
    if (ps) ps.textContent = '지상 ' + planNumbers().floors + '층 · 연면적 ' + fmt(planNumbers().gfaAbove) + '㎡ · 월 ' + won(sumRent);
  }

  function renderParkTbl() {
    const t = $('parkTbl');
    if (!t) return;
    const pk = parkingNeed();
    if (!pk.items.length) {
      t.innerHTML = '<tr><td style="padding:14px;color:var(--muted)">주차 대상 용도가 없습니다.</td></tr>';
    } else {
      t.innerHTML = '<thead><tr><th>용도군</th><th class="num">시설면적(㎡)</th><th class="num">기준</th><th>산식</th><th class="num">대수</th></tr></thead><tbody>' +
        pk.items.map(i => '<tr><td><b>' + esc(i.rule.label) + '</b><div style="font-size:10.5px;color:var(--muted)">' + esc(i.rule.src) + '</div></td>' +
          '<td class="num">' + fmt(i.area, 1) + '</td><td class="num">' + (i.rule.per ? i.rule.per + '㎡/대' : '세대당') + '</td><td class="mono">' + esc(i.formula) + '</td>' +
          '<td class="num"><b>' + i.need.toFixed(1) + '</b></td></tr>').join('') +
        '<tr class="total"><td colspan="4">법정 필요(올림)</td><td class="num">' + pk.need + '대</td></tr></tbody>';
    }
    if ($('parkTotal')) $('parkTotal').textContent = pk.need + '대 필요';

    const plan = parkingPlan();
    if ($('pkNeed')) $('pkNeed').innerHTML = pk.need + '<small>대</small>';
    if ($('pkPlan')) $('pkPlan').innerHTML = plan + '<small>대</small>';
    const diff = plan - pk.need;
    if ($('pkDiff')) {
      $('pkDiff').innerHTML = (diff >= 0 ? '+' : '') + diff + '<small>대</small>';
      $('pkDiff').style.color = diff >= 0 ? 'var(--ok)' : 'var(--danger)';
    }
  }

  function renderLegal() {
    const box = $('legalList');
    if (!box) return;
    const ls = legalChecks();
    const tips = {
      cov: '건폐율 = 건축면적 ÷ 대지면적. 1층 면적의 상한을 정합니다.',
      far: '용적률 = 지상 연면적 ÷ 대지면적. 층수로 쌓을 수 있는 총량입니다.',
      sun: '정북 방향 인접 대지에 대한 이격 거리. 높이 10m 이하 1.5m, 초과분은 높이의 1/2입니다.',
      road: '건축법상 도로는 4m 이상입니다. 4m 미만이면 도로 지정 여부를 먼저 확인해야 합니다.',
      line: '도로·인접대지 경계에서 1m를 띄우는 규정입니다. 필로티·지하층 진입에 영향을 줍니다.',
      slope: '도로사선제한은 2015년 폐지. 가로구역별 높이 제한·지구단위계획을 확인하세요.',
      land: '대지면적의 15% 범위에서 조례로 조경면적을 정합니다.',
      park: '부설주차장 법정 대수입니다. 용도별 기준면적으로 계산합니다.',
      energy: '연면적 500㎡ 이상이면 건축허가 시 에너지절약계획서가 필요합니다.',
      lift: '6층 이상이면 승강기 설치 의무입니다.',
      fire: '소방시설은 용도·층수·면적 기준으로 정해집니다.',
      barrier: '500㎡ 이상 근린생활 등은 장애인 편의시설 설치 대상이 될 수 있습니다.'
    };
    box.innerHTML = ls.map(s => {
      const item = LEGAL_ITEMS.find(i => i.id === s.id);
      const cls = s.status === 'ok' ? 'ok' : s.status === 'no' ? 'no' : '';
      const mark = s.status === 'ok' ? '통과' : s.status === 'no' ? '위반' : s.status === 'wait' ? '확인' : '검토';
      return '<div class="judge-row" style="align-items:flex-start;margin-bottom:6px;flex-wrap:wrap">' +
        '<div style="flex:1;min-width:140px"><b>' + item.title + '</b>' +
        '<span class="help" data-tip="' + esc(tips[s.id] || '') + '">?</span>' +
        '<div style="font-size:11px;color:var(--muted);font-weight:600;margin-top:2px">' + s.note + '</div>' +
        '<div style="font-size:10.5px;color:#98A2B8;font-weight:600;margin-top:2px">' + item.basis + '</div></div>' +
        '<span class="tag ' + (cls === 'ok' ? 'ok' : cls === 'no' ? 'danger' : 'warn') + '" style="margin-left:auto">' + esc(s.value) + ' · ' + mark + '</span></div>';
    }).join('');
    const count = ls.filter(s => s.status === 'no').length;
    const warn = ls.filter(s => s.status === 'warn').length;
    const sm = $('legalSum');
    if (sm) { sm.textContent = '위반 ' + count + ' · 검토 ' + warn; sm.className = 'badge ' + (count ? '' : ''); }
  }

  function renderFeas() {
    const fs = feasibility();
    const pn = planNumbers();
    if ($('feasBadge')) $('feasBadge').textContent = '캡 ' + pct(fs.cap, 1) + ' · ROI ' + pct(fs.roi, 1);
    if ($('fCost')) $('fCost').placeholder = fmt(fs.baseCost);
    if ($('fRent')) $('fRent').placeholder = fmt(fs.baseRent);
    if ($('fLand')) $('fLand').placeholder = fmt(Math.round(fs.autoLand));
    const rows = [
      ['토지비', fs.land, '공시지가 ' + fmt(fs.gongsi) + '원/㎡ × ' + fmt(pn.area) + '㎡ × ' + fs.mult],
      ['취득세·등기', fs.acq, '토지비의 ' + (N(APP.feas.acq) || 0) + '%'],
      ['공사비', fs.buildCost, '연면적 ' + fmt(pn.gfaAbove + pn.gfaBelow) + '㎡'],
      ['설계·감리', fs.design, '공사비의 ' + DEFAULTS.designFee + '%'],
      ['인허가·부대', fs.permit, '공사비의 ' + DEFAULTS.permitFee + '%'],
      ['예비비', fs.cont, '공사비+설계+인허가의 ' + DEFAULTS.contingency + '%'],
      ['총투자액', fs.total, ''],
      ['대출', fs.loan, '총투자액의 ' + (N(APP.feas.ltv) || 0) + '%'],
      ['자기자본', fs.equity, '총투자액 − 대출'],
      ['월 임대수입', fs.monthlyRent, '공실률 ' + (N(APP.feas.vac) || 0) + '% 반영 전'],
      ['연 임대수입', fs.grossYear, '공실 반영'],
      ['운영비', -fs.opex, '임대수입의 ' + (N(APP.feas.opex) || 0) + '%'],
      ['NOI(순영업이익)', fs.noi, '연 임대 − 운영비'],
      ['대출이자', -fs.interest, '연 ' + (N(APP.feas.rate) || 0) + '%'],
      ['세전 현금흐름', fs.cashFlow, 'NOI − 이자'],
      ['부가세 환급(참고)', fs.vatRefund, fs.vatRefund > 0 ? '매입세액 10%' : '면세 — 환급 없음']
    ];
    const t = $('feasTbl');
    if (t) {
      t.innerHTML = '<thead><tr><th>항목</th><th class="num">금액(원)</th><th>산정 근거</th></tr></thead><tbody>' +
        rows.map(r => '<tr' + (r[0] === '총투자액' || r[0] === 'NOI(순영업이익)' ? ' class="total"' : '') + '><td>' + r[0] + '</td><td class="num"><b>' + fmt(Math.round(r[1])) + '</b></td><td style="color:var(--muted);font-size:11px">' + esc(r[2]) + '</td></tr>').join('') +
        '</tbody>';
    }
    if ($('kRoi')) { $('kRoi').textContent = pct(fs.roi, 1); $('kRoi').style.color = fs.roi >= 5 ? 'var(--ok)' : fs.roi > 0 ? 'var(--ink)' : 'var(--danger)'; }
    if ($('kCap')) $('kCap').textContent = pct(fs.cap, 1);
    if ($('kPayback')) $('kPayback').textContent = isFinite(fs.payback) ? fs.payback.toFixed(1) + '년' : '–';
    if ($('kSaleMargin')) $('kSaleMargin').textContent = APP.feas.sale > 0 ? won(fs.saleMargin) : '–';
    const note = $('feasNote');
    if (note) note.innerHTML = '<b>부가세</b> ' + esc(fs.vatNote) +
      '<br><b>주의</b> 공사비 단가는 ㎡당 ' + fmt(fs.baseCost) + '원을 적용했습니다. 실제 견적·감정가로 바꾸면 결과가 크게 달라집니다. 수익률은 세금(종합소득세·재산세)과 취득 부대비를 단순화한 값입니다.';
  }

  function renderBars() {
    const pn = planNumbers();
    if ($('covLabel')) $('covLabel').textContent = pct(pn.cov, 1) + ' / ' + pct(pn.covLimit);
    const cb = $('covBar');
    if (cb) {
      cb.style.width = Math.min(100, pn.covLimit ? pn.cov / pn.covLimit * 100 : 0) + '%';
      cb.className = 'bar-fill ' + (pn.covOver ? 'over' : 'ok');
    }
    if ($('farLabel')) $('farLabel').textContent = pct(pn.far, 1) + ' / ' + pct(pn.farLimit);
    const fb = $('farBar');
    if (fb) {
      fb.style.width = Math.min(100, pn.farLimit ? pn.far / pn.farLimit * 100 : 0) + '%';
      fb.className = 'bar-fill ' + (pn.farOver ? 'over' : 'ok');
    }
    if ($('kArea')) $('kArea').innerHTML = fmt(pn.area, 1) + '<small> ㎡</small>';
    if ($('kFoot')) $('kFoot').innerHTML = fmt(pn.maxFoot, 1) + '<small> ㎡</small>';
    if ($('kFootBasis')) $('kFootBasis').textContent = '대지 × ' + pct(pn.covLimit);
    if ($('kGfa')) $('kGfa').innerHTML = fmt(pn.maxGfa, 1) + '<small> ㎡</small>';
    if ($('kGfaBasis')) $('kGfaBasis').textContent = '대지 × ' + pct(pn.farLimit);
    if ($('kPlanGfa')) $('kPlanGfa').innerHTML = fmt(pn.gfaAbove, 1) + '<small> ㎡</small>';
    if ($('kPlanFar')) $('kPlanFar').textContent = pct(pn.far, 1) + ' 사용 · ' + fmt(pn.remainGfa) + '㎡ 여유';

    if ($('plateVal')) $('plateVal').textContent = fmt(pn.plate, 1) + ' ㎡';
    if ($('floorsVal')) $('floorsVal').textContent = pn.floors + ' 층';
    if ($('bsmVal')) $('bsmVal').textContent = pn.basement + ' 층';
    const rp = $('rPlate'); if (rp) { rp.max = Math.max(10, Math.round(pn.maxFoot || 1000)); rp.value = Math.round(pn.plate); }
    const rf = $('rFloors'); if (rf) rf.value = pn.floors;
    const rb = $('rBasement'); if (rb) rb.value = pn.basement;
    const mb = $('massBadge');
    if (mb) {
      mb.textContent = pn.covOver || pn.farOver ? '한도 초과' : '한도 적합';
      mb.className = 'badge ' + (pn.covOver || pn.farOver ? '' : 'live');
    }
  }

  function render() {
    fillSelects();
    renderBars();
    drawMassSvg();
    renderJudge();
    renderLimitTbl();
    renderAreaTbl();
    renderProgTbl();
    renderParkTbl();
    renderLegal();
    renderFeas();
  }

  /* ---------- 바인딩 ---------- */
  function bind() {
    if (bound) return;
    bound = true;
    const on = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };

    on('fAddr', 'change', (e) => { APP.site.address = e.target.value; renderSiteUI(); saveState(); });
    on('fJimok', 'change', (e) => { APP.site.jimok = e.target.value; APP.site.source = 'manual'; renderSiteUI(); saveState(); });
    on('fZone', 'change', (e) => {
      APP.site.zone = e.target.value;
      APP.site.source = 'manual';
      APP.plan.plate = 0;
      renderSiteUI(); render(); saveState();
      if (window.Mass3D) Mass3D.syncFromPlan();
    });
    on('fArea', 'input', (e) => {
      APP.site.area = Math.max(0, N(e.target.value) || 0);
      APP.plan.plate = 0;
      renderSiteUI(); render(); saveState();
    });
    on('fRoadDir', 'change', (e) => { APP.site.roadDir = e.target.value; drawSiteMap(); saveState(); });
    on('fRoadW', 'input', (e) => { APP.site.roadWidth = Math.max(0, N(e.target.value) || 0); renderSiteUI(); render(); saveState(); });
    on('fGongsi', 'input', (e) => { APP.site.gongsi = Math.max(0, N(e.target.value) || 0); APP.feas.land = 0; render(); saveState(); });
    on('fUse', 'change', (e) => {
      APP.plan.use = e.target.value;
      APP.progOverride = {};
      APP.feas.cost = 0; APP.feas.rent = 0;
      const u = USES[APP.plan.use];
      if (u) APP.plan.floorH = u.floorH;
      if ($('fFloorH')) $('fFloorH').value = APP.plan.floorH;
      render(); saveState();
    });
    on('fFloorH', 'input', (e) => {
      APP.plan.floorH = clamp(N(e.target.value) || 3.3, 2.4, 6);
      render(); saveState();
    });
    on('rPlate', 'input', (e) => { APP.plan.plate = Math.max(0, N(e.target.value)); render(); saveState(); });
    on('rFloors', 'input', (e) => { APP.plan.floors = clamp(Math.round(N(e.target.value)), 0, 30); render(); saveState(); if (window.Mass3D) Mass3D.syncFromPlan(); });
    on('rBasement', 'input', (e) => { APP.plan.basement = clamp(Math.round(N(e.target.value)), 0, 6); render(); saveState(); });

    /* 프로그램 표 편집 */
    document.addEventListener('change', (e) => {
      const el = e.target.closest('#progTbl [data-k]');
      if (!el) return;
      const k = el.dataset.k, f = el.dataset.f;
      APP.progOverride[k] = APP.progOverride[k] || {};
      let v = el.value;
      if (f === 'use') APP.progOverride[k].use = v;
      else if (f === 'eff') APP.progOverride[k].eff = clamp(N(v) || 0, 0, 100) / 100;
      else if (f === 'rent') APP.progOverride[k].rent = Math.max(0, N(v) || 0);
      else APP.progOverride[k][f] = Math.max(0, N(v) || 0);
      render(); saveState();
      if (window.Mass3D) Mass3D.syncFromPlan();
    });

    on('btnResetProg', 'click', () => { APP.progOverride = {}; render(); saveState(); toast('기본 배분으로 되돌렸습니다.'); });
    on('btnTune', 'click', () => {
      if (!zone() || !siteArea()) { toast('먼저 용도지역과 대지면적을 넣어 주세요.'); return; }
      APP.plan.plate = 0;
      APP.plan.floors = maxFloors();
      const pk = parkingNeed();
      APP.plan.basement = clamp(Math.ceil(pk.need / Math.max(1, Math.floor(maxFootprint() / DEFAULTS.parkingAreaPerCar))), 1, 4);
      APP.progOverride = {};
      render(); saveState();
      if (window.Mass3D) Mass3D.syncFromPlan();
      toast('용적률 한도에 맞춰 층수를 맞췄습니다.');
    });

    /* 사업성 입력 */
    const fe = (id, key, isInt) => on(id, 'input', (e) => {
      APP.feas[key] = isInt ? Math.max(0, N(e.target.value) || 0) : (N(e.target.value) || 0);
      if (id === 'fLand') APP.feas.land = Math.max(0, N(e.target.value) || 0);
      renderFeas(); saveState();
    });
    on('fLand', 'input', (e) => { APP.feas.land = Math.max(0, N(e.target.value) || 0); renderFeas(); saveState(); });
    on('fMult', 'input', (e) => { APP.feas.mult = N(e.target.value) || 1.8; APP.feas.land = 0; if ($('fLand')) $('fLand').value = ''; renderFeas(); saveState(); });
    on('fCost', 'input', (e) => { APP.feas.cost = Math.max(0, N(e.target.value) || 0); renderFeas(); saveState(); });
    on('fAcq', 'input', (e) => { APP.feas.acq = N(e.target.value) || 0; renderFeas(); saveState(); });
    on('fRent', 'input', (e) => { APP.feas.rent = Math.max(0, N(e.target.value) || 0); renderFeas(); saveState(); });
    on('fVac', 'input', (e) => { APP.feas.vac = N(e.target.value) || 0; renderFeas(); saveState(); });
    on('fOpex', 'input', (e) => { APP.feas.opex = N(e.target.value) || 0; renderFeas(); saveState(); });
    on('fLtv', 'input', (e) => { APP.feas.ltv = N(e.target.value) || 0; renderFeas(); saveState(); });
    on('fRate', 'input', (e) => { APP.feas.rate = N(e.target.value) || 0; renderFeas(); saveState(); });
    on('fSale', 'input', (e) => { APP.feas.sale = Math.max(0, N(e.target.value) || 0); renderFeas(); saveState(); });
    on('fDeposit', 'input', (e) => { APP.feas.deposit = Math.max(0, N(e.target.value) || 0); renderFeas(); saveState(); });
    on('fVat', 'change', (e) => { APP.feas.vat = e.target.value; renderFeas(); saveState(); });
    on('fParkPlan', 'input', (e) => { APP.feas.parkPlan = Math.max(0, N(e.target.value) || 0); renderParkTbl(); renderFeas(); renderJudge(); saveState(); });
    on('fUnits', 'input', (e) => { APP.units = Math.max(0, N(e.target.value) || 0); renderParkTbl(); renderJudge(); saveState(); });
  }

  function syncFeasFields() {
    const f = APP.feas;
    const set = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = v; };
    set('fLand', f.land || '');
    set('fMult', f.mult != null ? f.mult : 1.8);
    set('fCost', f.cost || '');
    set('fAcq', f.acq != null ? f.acq : 4.6);
    set('fRent', f.rent || '');
    set('fVac', f.vac != null ? f.vac : 5);
    set('fOpex', f.opex != null ? f.opex : 15);
    set('fLtv', f.ltv != null ? f.ltv : 60);
    set('fRate', f.rate != null ? f.rate : 4.5);
    set('fSale', f.sale || '');
    set('fDeposit', f.deposit || '');
    set('fVat', f.vat || 'tax');
    set('fParkPlan', f.parkPlan != null ? f.parkPlan : 6);
    set('fUnits', APP.units || 0);
  }

  return { render, bind, syncFields, syncFeasFields, drawMassSvg };
})();
window.Scale = Scale;
