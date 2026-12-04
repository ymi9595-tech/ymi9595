/* =============================================================
   calc.js — 상태 모델과 계산 엔진
   ============================================================= */
'use strict';

const LS_KEY = 'archstudio_state_v1';
const LS_RECENTS = 'archstudio_recents_v1';
const LS_GEMINI = 'archstudio_gemini_key';
const LS_MODEL = 'archstudio_gemini_model';

const APP = {
  site: {
    address: '경기도 안성시 공도읍 송원길 35',
    jibun: '', pnu: '', zone: '', area: 0, jimok: '대지',
    roadWidth: 8, roadDir: 'S', gongsi: 0, building: null, source: 'example'
  },
  plan: { use: 'neigh2', floors: 4, basement: 1, plate: 0, floorH: 3.3, pilotti: false, attic: false, roofGarden: false },
  units: 0,
  progOverride: {},
  feas: { land: 0, mult: 1.8, cost: 0, acq: 4.6, rent: 0, vac: 5, opex: 15, ltv: 60, rate: 4.5, vat: 'tax', sale: 0, deposit: 0, parkPlan: 6 },
  design: null,
  ui: { tab: 'home' }
};

/* ---------- 숫자·문자 ---------- */
function N(v, d) {
  if (v === null || v === undefined || v === '') return NaN;
  const n = Number(String(v).replace(/[,\s원㎡]/g, ''));
  return isFinite(n) ? n : NaN;
}
function fmt(v, d) {
  d = d === undefined ? 0 : d;
  if (!isFinite(v)) return '–';
  return Number(v).toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });
}
function pct(v, d) {
  if (!isFinite(v)) return '–';
  return Number(v).toFixed(d === undefined ? 0 : d) + '%';
}
function won(v) {
  if (!isFinite(v)) return '–';
  const a = Math.abs(v);
  if (a >= 100000000) return (v / 100000000).toFixed(a >= 1000000000 ? 0 : 2) + '억';
  if (a >= 10000) return Math.round(v / 10000).toLocaleString('ko-KR') + '만';
  return fmt(v) + '원';
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

/* ---------- 현재 대지·계획 ---------- */
function zone() { return ZMAP[APP.site.zone] || null; }
function siteArea() { const a = N(APP.site.area); return isFinite(a) && a > 0 ? a : 0; }
function maxFootprint() {
  const z = zone(); if (!z || !siteArea()) return 0;
  return siteArea() * z.cov / 100;
}
function maxGfa() {
  const z = zone(); if (!z || !siteArea()) return 0;
  return siteArea() * z.far / 100;
}
function plate() {
  const p = N(APP.plan.plate);
  if (isFinite(p) && p > 0) return Math.min(p, maxFootprint() || p);
  return maxFootprint();
}

/* ---------- 층별 프로그램 ---------- */
function mainUse() { return USES[APP.plan.use] || USES.neigh2; }
function isResidentialUse(id) { return ['house', 'villa', 'officetel'].includes(id); }

function defaultUpperUse() {
  const m = APP.plan.use;
  if (['house', 'villa', 'officetel'].includes(m)) return m;
  if (m === 'office') return 'office';
  if (m === 'stay') return 'stay';
  if (m === 'warehouse') return 'warehouse';
  if (m === 'factory') return 'factory';
  if (m === 'parking') return 'parking';
  return 'villa';
}
function defaultFloorUse(floor) {
  if (floor < 0) return 'parking';
  if (floor === 1) return APP.plan.pilotti ? 'empty' : APP.plan.use;
  return defaultUpperUse();
}
function floorKey(f) { return f < 0 ? 'B' + Math.abs(f) : String(f); }
function floorLabel(f) {
  if (f < 0) return '지하 ' + Math.abs(f) + '층';
  if (f === 0) return '옥탑';
  return f + '층';
}

function programRows() {
  const rows = [];
  const P = plate();
  const fh = N(APP.plan.floorH) || 3.3;
  const main = mainUse();
  const nB = Math.round(N(APP.plan.basement) || 0);
  const nF = Math.round(N(APP.plan.floors) || 0);
  for (let b = nB; b >= 1; b--) {
    const key = 'B' + b;
    const o = APP.progOverride[key] || {};
    rows.push({
      key, floor: -b, label: floorLabel(-b),
      use: o.use || 'parking',
      area: o.area != null ? o.area : P,
      h: o.h != null ? o.h : 3.2,
      eff: o.eff != null ? o.eff : 1,
      rent: o.rent != null ? o.rent : 0,
      basement: true
    });
  }
  for (let f = 1; f <= nF; f++) {
    const key = String(f);
    const o = APP.progOverride[key] || {};
    const useId = o.use || defaultFloorUse(f);
    const u = USES[useId] || main;
    rows.push({
      key, floor: f, label: floorLabel(f),
      use: useId,
      area: o.area != null ? o.area : P,
      h: o.h != null ? o.h : (f === 1 && useId !== 'empty' ? Math.max(fh, 3.8) : fh),
      eff: o.eff != null ? o.eff : u.eff,
      rent: o.rent != null ? o.rent : u.rent,
      basement: false
    });
  }
  if (APP.plan.attic && nF > 0) {
    const o = APP.progOverride.R || {};
    rows.push({
      key: 'R', floor: 0, label: '옥탑·계단탑',
      use: 'empty',
      area: o.area != null ? o.area : Math.min(20, P * .12),
      h: o.h != null ? o.h : 3.0,
      eff: 1, rent: 0, basement: false, attic: true
    });
  }
  return rows;
}

/* 용적률 산입 면적: 지하·필로티(비움)·옥탑 소면적 제외 */
function gfaBreakdown() {
  const rows = programRows();
  let above = 0, below = 0, excl = 0;
  rows.forEach(r => {
    if (r.basement) { below += r.area; return; }
    if (r.attic) { excl += r.area; return; }
    if (r.use === 'empty') { excl += r.area; return; }
    above += r.area;
  });
  return { above, below, excl, rows };
}

function planNumbers() {
  const z = zone();
  const area = siteArea();
  const P = plate();
  const br = gfaBreakdown();
  const nF = Math.round(N(APP.plan.floors) || 0);
  const nB = Math.round(N(APP.plan.basement) || 0);
  const fh = N(APP.plan.floorH) || 3.3;
  const height = nF * fh + (APP.plan.attic ? 2.6 : 0) + 0.6;
  const cov = area > 0 ? P / area * 100 : 0;
  const far = area > 0 ? br.above / area * 100 : 0;
  const covLimit = z ? z.cov : 0;
  const farLimit = z ? z.far : 0;
  const maxG = maxGfa();
  const remainGfa = Math.max(0, maxG - br.above);
  return {
    area, plate: P, floors: nF, basement: nB, floorH: fh, height,
    gfaAbove: br.above, gfaBelow: br.below, gfaExcl: br.excl,
    cov, far, covLimit, farLimit, maxFoot: maxFootprint(), maxGfa: maxG,
    covOver: cov > covLimit + .01, farOver: far > farLimit + .01,
    remainGfa, remainFloors: P > 0 ? Math.floor(remainGfa / P) : 0
  };
}

/* 최대 층수(용적률·조례 층수 제한) */
function maxFloors() {
  const z = zone();
  if (!z) return 0;
  const P = maxFootprint();
  if (!P) return 0;
  let f = Math.floor(maxGfa() / P);
  if (['g1', 'g2', 'g3', 'm1', 'm2'].includes(z.id)) f = Math.min(f, 4);
  return clamp(f, 0, 30);
}

/* ---------- 주차 ---------- */
function parkingNeed() {
  const rows = programRows().filter(r => !r.basement && r.use !== 'empty');
  const groups = {};
  rows.forEach(r => {
    const u = USES[r.use]; if (!u) return;
    const g = u.park;
    if (!g || g === 'none') return;
    groups[g] = groups[g] || { group: g, area: 0, units: 0 };
    groups[g].area += r.area;
  });
  const items = Object.values(groups).map(g => {
    const rule = PARK_RULES[g.group] || PARK_RULES.other;
    let need = 0, formula = '', units = 0;
    if (g.group === 'unit') {
      units = N(APP.units) > 0 ? Math.round(N(APP.units)) : Math.max(1, Math.round(g.area / 60));
      need = units;
      formula = units + '세대 × 1대/세대';
    } else if (g.group === 'house') {
      need = g.area <= 50 ? g.area / 100 : 1 + Math.max(0, (g.area - 150)) / 100;
      formula = g.area <= 50 ? '시설면적/100' : '1 + (시설면적−150)/100';
    } else {
      need = g.area / rule.per;
      formula = fmt(g.area) + '㎡ ÷ ' + rule.per + '㎡';
    }
    return { group: g.group, area: g.area, units, rule, need, formula };
  });
  const raw = items.reduce((s, i) => s + i.need, 0);
  return { items, raw, need: Math.ceil(raw - 1e-9) };
}
function parkingPlan() {
  const v = N(APP.feas.parkPlan);
  return isFinite(v) ? v : 0;
}

/* ---------- 사업성 ---------- */
function feasibility() {
  const pn = planNumbers();
  const rows = programRows();
  const f = APP.feas;
  const mainId = APP.plan.use;
  const baseCost = N(f.cost) > 0 ? N(f.cost) : (USES[mainId] || USES.neigh2).cost;
  const baseRent = N(f.rent) > 0 ? N(f.rent) : (USES[mainId] || USES.neigh2).rent;
  const mult = N(f.mult) > 0 ? N(f.mult) : 1.8;
  const gongsi = N(APP.site.gongsi) || 0;
  const autoLand = gongsi * pn.area * mult;
  const land = N(f.land) > 0 ? N(f.land) : autoLand;

  let buildCost = 0;
  const costRows = [];
  rows.forEach(r => {
    const u = USES[r.use] || USES.neigh2;
    const ratio = (u.cost / (USES[mainId] || USES.neigh2).cost) || 1;
    const unit = baseCost * ratio * (r.basement ? DEFAULTS.basementCostRatio : 1);
    const c = r.area * unit;
    buildCost += c;
    costRows.push({ label: r.label, use: u.name, area: r.area, unit, cost: c });
  });

  const design = buildCost * DEFAULTS.designFee / 100;
  const permit = buildCost * DEFAULTS.permitFee / 100;
  const cont = (buildCost + design + permit) * DEFAULTS.contingency / 100;
  const acq = land * (N(f.acq) || 0) / 100;
  const total = land + acq + buildCost + design + permit + cont;

  const vatRate = f.vat === 'free' ? 0 : .1;
  const vatRefund = (buildCost + design) * vatRate;
  const vatNote = f.vat === 'free'
    ? '주거 임대는 부가세 면세 사업이라 공사비 매입세액을 환급받지 못합니다. 공사비에 부가세가 포함된 것으로 봅니다.'
    : (f.vat === 'sale'
      ? '분양은 과세 매출이라 공사비·설계비 매입세액(10%)을 환급받을 수 있습니다. 다만 분양 시점·과세표준 신고를 함께 봐야 합니다.'
      : '상가·업무 임대는 과세 매출이라 공사비·설계비 매입세액(10%)을 환급받을 수 있습니다. 임대 개시 후 신고로 정산됩니다.');

  /* 임대수익 */
  let monthlyRent = 0;
  const rentRows = [];
  rows.forEach(r => {
    if (r.basement || r.use === 'empty') return;
    const u = USES[r.use] || USES.neigh2;
    let unit = N(r.rent) > 0 ? N(r.rent) : (baseRent * ((u.rent || baseRent) / ((USES[mainId] || USES.neigh2).rent || 1)));
    const leasable = r.area * (r.eff || u.eff);
    const m = leasable * unit;
    monthlyRent += m;
    rentRows.push({ label: r.label, use: u.name, area: r.area, eff: r.eff || u.eff, leasable, unit, month: m });
  });
  const vac = clamp(N(f.vac) || 0, 0, 50) / 100;
  const grossYear = monthlyRent * (1 - vac) * 12;
  const deposit = (N(f.deposit) || 0) * 10000 * 0.004 * 12; // 보증금 운용수익(월세 환산) 연환산
  const grossTotal = grossYear + deposit;
  const opex = grossTotal * (clamp(N(f.opex) || 0, 0, 60) / 100);
  const noi = grossTotal - opex;

  const ltv = clamp(N(f.ltv) || 0, 0, 90) / 100;
  const loan = total * ltv;
  const equity = total - loan;
  const interest = loan * (N(f.rate) || 0) / 100;
  const cashFlow = noi - interest;
  const roi = equity > 0 ? cashFlow / equity * 100 : 0;
  const cap = total > 0 ? noi / total * 100 : 0;
  const payback = noi > 0 ? total / noi : Infinity;

  /* 분양 */
  const salePerM2 = N(f.sale) || 0;
  const saleArea = rows.filter(r => !r.basement && r.use !== 'empty').reduce((s, r) => s + r.area * (r.eff || 1), 0);
  const saleRevenue = salePerM2 * saleArea;
  const saleMargin = saleRevenue > 0 ? saleRevenue - total : 0;

  return {
    pn, rows, costRows, rentRows,
    land, autoLand, acq, buildCost, design, permit, cont, total, loan, equity, interest,
    vatRefund, vatNote,
    monthlyRent, vac, grossYear, deposit, grossTotal, opex, noi,
    cashFlow, roi, cap, payback,
    salePerM2, saleArea, saleRevenue, saleMargin,
    baseCost, baseRent, mult, gongsi
  };
}

/* ---------- 법규 판정 ---------- */
function legalChecks() {
  const pn = planNumbers();
  const fs = feasibility();
  const z = zone();
  const area = pn.area;
  const out = [];

  const add = (id, status, value, note) => out.push({ id, status, value, note });

  if (!z || !area) {
    LEGAL_ITEMS.forEach(it => add(it.id, 'wait', '–', '대지 정보를 입력하면 판정합니다.'));
    return out;
  }

  add('cov', pn.covOver ? 'no' : 'ok', pct(pn.cov, 1) + ' / ' + pct(pn.covLimit), pn.covOver ? '건폐율 한도를 넘었습니다. 층별 바닥면적을 줄이세요.' : '한도 안입니다. 여유 ' + pct(pn.covLimit - pn.cov, 1));
  add('far', pn.farOver ? 'no' : 'ok', pct(pn.far, 1) + ' / ' + pct(pn.farLimit), pn.farOver ? '용적률 한도를 넘었습니다. 층수를 줄이세요.' : '한도 안입니다. 여유 ' + fmt(pn.remainGfa) + '㎡');

  /* 일조 */
  if (RESIDENTIAL_ZONES.includes(z.id) && pn.height > 10) {
    const req = pn.height > 10 ? pn.height / 2 : 1.5;
    add('sun', 'warn', '정북 ' + req.toFixed(1) + 'm', '주거지역에서 높이 10m를 넘는 부분은 정북 대지경계선에서 높이의 1/2 이상 띄어야 합니다(건축법 §61·시행령 §86).');
  } else if (RESIDENTIAL_ZONES.includes(z.id)) {
    add('sun', 'ok', '정북 1.5m', '높이 10m 이하 구간은 1.5m 이상 이격하면 됩니다. 안성시 건축 조례에서 정한 거리를 확인하세요.');
  } else {
    add('sun', 'wait', '해당 없음', '전용·일반주거지역이 아니면 정북 일조 규정이 적용되지 않습니다(인접 대지 용도 확인).');
  }

  /* 도로 */
  const rw = N(APP.site.roadWidth) || 0;
  add('road', rw >= 4 ? 'ok' : (rw > 0 ? 'no' : 'wait'), rw ? rw + 'm' : '–',
    rw >= 4 ? '건축법상 도로(4m 이상)에 접합니다.' : rw > 0 ? '4m 미만 도로는 건축법상 도로가 아니어서 건축허가가 어렵습니다. 도로 지정 여부를 확인하세요.' : '접한 도로 폭을 입력하세요.');

  add('line', 'warn', '경계 1m', '대지와 도로·인접대지 경계에서 1m 이상 띄우도록 조례가 정할 수 있습니다(건축법 §58). 실제 이격은 배치도에서 확인하세요.');

  add('slope', 'wait', '가로구역 고시 확인', '도로사선제한은 2015년 폐지되었습니다. 지금은 가로구역별 최고높이 고시와 지구단위계획이 우선합니다(건축법 §60).');

  const landNeed = area * (DEFAULTS.landscapeRatio / 100);
  add('land', 'warn', fmt(landNeed) + '㎡', '조경면적은 대지면적의 15% 범위에서 조례로 정합니다(건축법 시행령 §27). 필요 면적은 대략 ' + fmt(landNeed) + '㎡ 이하입니다.');

  const pk = parkingNeed();
  const diff = parkingPlan() - pk.need;
  add('park', diff < 0 ? 'no' : 'ok', fmt(pk.need) + '대 필요 / ' + fmt(parkingPlan()) + '대 계획',
    diff < 0 ? Math.abs(diff) + '대 부족합니다. 지하층을 늘리거나 인근 주차장 설치비용 납부를 검토하세요.' : '법정 대수를 충족합니다.');

  add('energy', pn.gfaAbove >= 500 ? 'warn' : 'ok', fmt(pn.gfaAbove) + '㎡',
    pn.gfaAbove >= 500 ? '연면적 500㎡ 이상이면 건축허가 시 에너지절약계획서를 제출해야 합니다.' : '500㎡ 미만이라 에너지절약계획서 제출 대상은 아닙니다(냉난방 설비 기준은 별도).');

  add('lift', pn.floors >= 6 ? 'warn' : 'ok', pn.floors + '층',
    pn.floors >= 6 ? '6층 이상이면 승강기를 설치해야 합니다(건축법 §64). 코어 면적과 공사비에 반영하세요.' : '6층 미만이라 승강기 의무는 없습니다. 4층 이상은 설치를 권합니다.');

  add('fire', pn.gfaAbove >= 500 ? 'warn' : 'wait', fmt(pn.gfaAbove) + '㎡',
    '소방시설 종류는 용도·층수·면적으로 정해집니다. 근린생활 2,000㎡ 이상, 3층 이상 등은 스프링클러·비상구 검토가 필요합니다.');

  add('barrier', pn.gfaAbove >= 500 ? 'warn' : 'ok', fmt(pn.gfaAbove) + '㎡',
    pn.gfaAbove >= 500 ? '500㎡ 이상 근린생활 등은 장애인 편의시설(경사로·화장실) 설치 대상이 될 수 있습니다.' : '소규모 건축물은 편의시설 의무가 일부 완화됩니다.');

  return out;
}

/* ---------- 저장 ---------- */
function saveState() {
  try {
    const s = {
      site: APP.site, plan: APP.plan, progOverride: APP.progOverride, units: APP.units,
      feas: APP.feas, design: APP.design, ui: APP.ui
    };
    localStorage.setItem(LS_KEY, JSON.stringify(s));
  } catch (e) { /* 저장 불가(사생활 모드) */ }
}
function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (s.site) APP.site = Object.assign(APP.site, s.site);
    if (s.plan) APP.plan = Object.assign(APP.plan, s.plan);
    if (s.progOverride) APP.progOverride = s.progOverride;
    if (s.units != null) APP.units = s.units;
    if (s.feas) APP.feas = Object.assign(APP.feas, s.feas);
    if (s.design) APP.design = s.design;
  } catch (e) { /* 손상된 저장값 무시 */ }
}
function recentList() {
  try { return JSON.parse(localStorage.getItem(LS_RECENTS) || '[]'); } catch (e) { return []; }
}
function saveRecent(site) {
  if (!site || !site.address) return;
  let list = recentList().filter(x => x.address !== site.address);
  list.unshift({
    address: site.address, zone: site.zone || '', area: site.area || 0,
    gongsi: site.gongsi || 0, jimok: site.jimok || '', at: Date.now()
  });
  list = list.slice(0, 8);
  try { localStorage.setItem(LS_RECENTS, JSON.stringify(list)); } catch (e) {}
}

/* ---------- AI (Gemini, 사용자 키) ---------- */
function geminiKey() { try { return localStorage.getItem(LS_GEMINI) || ''; } catch (e) { return ''; } }
function geminiModel() { try { return localStorage.getItem(LS_MODEL) || 'gemini-2.0-flash'; } catch (e) { return 'gemini-2.0-flash'; } }

async function callGemini(prompt, system) {
  const key = geminiKey();
  if (!key) throw new Error('no-key');
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.4, maxOutputTokens: 1400 },
    safetySettings: []
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  const models = [geminiModel(), 'gemini-2.0-flash', 'gemini-1.5-flash'].filter((v, i, a) => a.indexOf(v) === i);
  let lastErr = null;
  for (const m of models) {
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + encodeURIComponent(key), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      const j = await r.json();
      if (!r.ok) {
        lastErr = new Error((j.error && j.error.message) || ('HTTP ' + r.status));
        if (r.status === 400 || r.status === 403) break;
        continue;
      }
      const parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
      const txt = parts ? parts.map(p => p.text || '').join('\n').trim() : '';
      if (txt) return txt;
      lastErr = new Error('빈 응답');
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('AI 호출 실패');
}
