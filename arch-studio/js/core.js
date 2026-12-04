/* =============================================================
   core.js — 화면 전환, 대지 조회, 홈, AI 질문, 공통 UI
   ============================================================= */
'use strict';

const $ = (id) => document.getElementById(id);

/* ---------- 공통 ---------- */
let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
}

function showTab(name) {
  APP.ui.tab = name;
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  const v = $('view-' + name);
  if (v) v.classList.remove('hidden');
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  try { history.replaceState(null, '', '#' + name); } catch (e) {}
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  if (name === 'mass') { if (window.Mass3D) Mass3D.ensure(); }
  if (name === 'ai') { if (window.Design) Design.onShow(); }
  if (name === 'scale') { if (window.Scale) Scale.render(); }
  saveState();
}

function bindTooltips() {
  document.addEventListener('click', (e) => {
    const h = e.target.closest('.help');
    document.querySelectorAll('.help.open').forEach(x => { if (x !== h) x.classList.remove('open'); });
    if (h) {
      e.stopPropagation();
      if (!h.querySelector('.tip')) {
        const tip = document.createElement('div');
        tip.className = 'tip';
        tip.textContent = h.dataset.tip || '';
        h.appendChild(tip);
      }
      h.classList.toggle('open');
      return;
    }
    if (!e.target.closest('.tip')) document.querySelectorAll('.help.open').forEach(x => x.classList.remove('open'));
  });
}

/* ---------- AI 키 설정 ---------- */
function updateKeyBadge() {
  const has = !!geminiKey();
  const el = $('keyState');
  if (el) el.textContent = has ? '연결됨' : '미연결';
  const mode = $('aiMode');
  if (mode) {
    mode.textContent = has ? 'AI 심화 모드' : '기본 분석';
    mode.className = 'badge ' + (has ? 'ai' : '');
  }
  const eng = $('aiEngine');
  if (eng) eng.textContent = has ? 'AI 연결됨' : '로컬 엔진';
  const note = $('keyNote');
  if (note) note.textContent = has
    ? '키가 저장되어 있습니다. 이 브라우저에만 보관되고, 모든 계산은 기기 안에서 이루어집니다.'
    : '키를 붙여 넣고 저장하면 홈의 질문과 설계 코멘트에 사용됩니다. 대지 주소·면적 같은 입력값만 전송되고, 개인정보는 보내지 않습니다.';
}
function openKeyModal() {
  $('keyInput').value = geminiKey();
  $('keyModel').value = geminiModel();
  $('modalKey').classList.remove('hidden');
  setTimeout(() => $('keyInput').focus(), 60);
}
function closeKeyModal() { $('modalKey').classList.add('hidden'); }

function bindKeyModal() {
  $('btnKey').addEventListener('click', openKeyModal);
  $('btnKeyClose').addEventListener('click', closeKeyModal);
  $('btnKeyCancel').addEventListener('click', closeKeyModal);
  $('modalKey').addEventListener('click', (e) => { if (e.target === $('modalKey')) closeKeyModal(); });
  $('btnKeySave').addEventListener('click', () => {
    const v = $('keyInput').value.trim();
    try {
      if (v) localStorage.setItem(LS_GEMINI, v);
      else localStorage.removeItem(LS_GEMINI);
      localStorage.setItem(LS_MODEL, $('keyModel').value);
    } catch (e) {}
    updateKeyBadge(); closeKeyModal();
    toast(v ? 'AI 키를 저장했습니다.' : 'AI 키를 지웠습니다.');
  });
  $('btnKeyRemove').addEventListener('click', () => {
    try { localStorage.removeItem(LS_GEMINI); } catch (e) {}
    $('keyInput').value = ''; updateKeyBadge(); closeKeyModal(); toast('AI 키를 지웠습니다.');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeKeyModal(); });
}

/* ---------- 대지 값 → 화면 ---------- */
function zoneName() { const z = zone(); return z ? z.name : ''; }
function siteTagText() {
  if (APP.site.source === 'live') return '공공데이터';
  if (APP.site.source === 'manual') return '직접 입력';
  return '예시';
}

function renderSiteUI() {
  const s = APP.site;
  const z = zone();
  const t = $('siteAddrTitle'); if (t) t.textContent = s.address || '주소를 입력하세요';
  const tag = $('siteTag'); if (tag) tag.textContent = siteTagText();
  const liAddr = $('liAddr'); if (liAddr) liAddr.textContent = s.address || '–';

  const badges = [];
  if (z) badges.push('<span class="tag accent">' + esc(z.name) + '</span>');
  if (s.jimok) badges.push('<span class="tag">' + esc(s.jimok) + '</span>');
  if (s.roadWidth) badges.push('<span class="tag">도로 ' + fmt(s.roadWidth, 1) + 'm</span>');
  if (s.building && s.building.use) badges.push('<span class="tag warn">기존 ' + esc(s.building.use) + '</span>');
  const lb = $('liBadges'); if (lb) lb.innerHTML = badges.join('') || '<span class="tag">용도지역 미확인</span>';

  const area = siteArea();
  if ($('liArea')) $('liArea').innerHTML = area ? fmt(area, 1) + '<small style="font-size:10px;font-weight:600;color:var(--muted)"> ㎡</small>' : '–';
  if ($('liCov')) $('liCov').textContent = z ? z.cov + '%' : '–';
  if ($('liFar')) $('liFar').textContent = z ? z.far + '%' : '–';
  if ($('liGongsi')) $('liGongsi').textContent = s.gongsi ? fmt(s.gongsi) + '원/㎡' : '–';
  if ($('liJimok')) $('liJimok').textContent = s.jimok || '–';

  drawSiteMap();
  renderRecents();
}

function renderRecents() {
  const box = $('recentList');
  if (!box) return;
  const list = recentList();
  if (!list.length) {
    box.innerHTML = '<div class="empty">아직 본 땅이 없습니다. 위에서 주소를 조회하면 여기에 쌓입니다.</div>';
    return;
  }
  box.innerHTML = list.map((r, i) => {
    const zn = ZMAP[r.zone] ? ZMAP[r.zone].short : (r.zone || '용도지역 미확인');
    const bits = [zn];
    if (r.area) bits.push(fmt(r.area, 0) + '㎡');
    if (r.gongsi) bits.push('공시지가 ' + fmt(r.gongsi) + '원/㎡');
    return '<div class="recent-row" data-i="' + i + '">' +
      '<div class="pin">◉</div>' +
      '<div class="txt"><b>' + esc(r.address) + '</b><span>' + esc(bits.join(' · ')) + '</span></div>' +
      '<button class="x" data-del="' + i + '" title="목록에서 지우기">✕</button>' +
      '</div>';
  }).join('');
}

function bindRecents() {
  document.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del]');
    if (del) {
      e.stopPropagation();
      const i = Number(del.dataset.del);
      const list = recentList(); list.splice(i, 1);
      try { localStorage.setItem(LS_RECENTS, JSON.stringify(list)); } catch (err) {}
      renderRecents();
      return;
    }
    const row = e.target.closest('.recent-row');
    if (row) {
      const r = recentList()[Number(row.dataset.i)];
      if (!r) return;
      applySite({ address: r.address, zone: r.zone || '', area: r.area || 0, gongsi: r.gongsi || 0, jimok: r.jimok || '대지', source: 'manual' });
      $('addrInput').value = r.address;
      toast('최근 본 땅을 불러왔습니다.');
      renderSiteUI(); if (window.Scale) Scale.render();
    }
  });
  const clr = $('clearRecents');
  if (clr) clr.addEventListener('click', () => {
    try { localStorage.removeItem(LS_RECENTS); } catch (e) {}
    renderRecents(); toast('최근 본 땅 목록을 지웠습니다.');
  });
}

/* ---------- 대지 SVG ---------- */
/* 지도 톤 — 머대노 스타일: 따뜻한 크림 바탕, 연한 베이지 필지, 파란 필지 테두리 + 파란 핀 */
const MAP_TONE = { bg:'#F8F6F0', block:'#E9E6DE', blockAlt:'#EEEBE4', blockLine:'#E0DCD1', site:'#D2D5E6', siteLine:'#1D4ED8', label:'#ADA79C' };

function siteRoadName() {
  const raw = String(APP.site.road || APP.site.address || '').trim();
  const tokens = raw.split(/\s+/).filter(Boolean);
  for (let i = tokens.length - 1; i >= 0; i--) {
    const t = tokens[i];
    if (/[0-9]/.test(t)) continue;
    if (/(대로|로|길)$/.test(t) && t.length >= 2) return t;
  }
  return '도로';
}
function rotatePt(x, y, deg, cx, cy) {
  const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  const dx = x - cx, dy = y - cy;
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
}

function drawSiteMap() {
  const svg = $('sitemap');
  if (!svg) return;
  const rnd = mulberry(hashStr(APP.site.address || 'site'));
  const T = MAP_TONE;
  const ANG = -11, CX = 400, CY = 280;

  /* 필지 격자 — 대부분은 좁은 골목(4~8), 가끔 넓은 도로(22~36)로 나뉜다 */
  function axis(from, to, base) {
    const cells = [], gaps = [];
    let p = from;
    while (p < to) {
      const w = base * (0.7 + rnd() * 0.66);
      cells.push([p, p + w]);
      const wide = rnd() > 0.8;
      const g = wide ? 16 + rnd() * 10 : 3 + rnd() * 4;
      if (wide) gaps.push({ c: p + w + g / 2, w: g });
      p += w + g;
    }
    return { cells, gaps };
  }
  const X = axis(-330, 1270, 66);
  const Y = axis(-250, 830, 70);

  /* 선택 필지: (470, 250) 근처에서 충분히 큰 칸을 골라 한 필지로 쓴다 */
  function pickSite(minW, minH, maxDist) {
    let bi = -1, bj = -1, bd = 1e9;
    X.cells.forEach((c, i) => {
      Y.cells.forEach((d, j) => {
        const cw = c[1] - c[0], ch = d[1] - d[0];
        if (cw < minW || ch < minH) return;
        const dist = Math.hypot((c[0] + c[1]) / 2 - 470, (d[0] + d[1]) / 2 - 250);
        if (dist > maxDist) return;
        if (dist < bd) { bd = dist; bi = i; bj = j; }
      });
    });
    return bi >= 0 ? [bi, bj] : null;
  }
  const chosen = pickSite(72, 72, 140) || pickSite(62, 62, 160) || pickSite(50, 50, 180) || [0, 0];
  const si = chosen[0], sj = chosen[1];
  const site = { x0: X.cells[si][0] + 2, x1: X.cells[si][1] - 2, y0: Y.cells[sj][0] + 2, y1: Y.cells[sj][1] - 2 };

  let blocks = '';
  Y.cells.forEach((row, j) => {
    X.cells.forEach((col, i) => {
      if (i === si && j === sj) return; /* 선택 필지 자리는 비워 둔다 */
      const bx0 = col[0] + 1, bx1 = col[1] - 1, by0 = row[0] + 1, by1 = row[1] - 1;
      const cw = bx1 - bx0, ch = by1 - by0;
      if (cw < 8 || ch < 8) return;
      /* 큰 필지는 드물게 둘로 나눈다 */
      const splitV = cw > 74 && rnd() > 0.62;
      const splitH = ch > 78 && rnd() > 0.7;
      const xs = splitV ? [bx0, bx0 + cw * (0.35 + rnd() * 0.3), bx1] : [bx0, bx1];
      const ys = splitH ? [by0, by0 + ch * (0.35 + rnd() * 0.3), by1] : [by0, by1];
      for (let a = 0; a < xs.length - 1; a++) {
        for (let b = 0; b < ys.length - 1; b++) {
          const w = xs[a + 1] - xs[a] - 3, h = ys[b + 1] - ys[b] - 3;
          if (w < 5 || h < 5) continue;
          const fill = rnd() > 0.86 ? T.blockAlt : T.block;
          blocks += '<rect x="' + (xs[a] + 1.5).toFixed(1) + '" y="' + (ys[b] + 1.5).toFixed(1) +
            '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) +
            '" rx="2.5" fill="' + fill + '" stroke="' + T.blockLine + '" stroke-width=".9"/>';
        }
      }
    });
  });

  /* 선택 필지 + 파란 핀 */
  const sw = site.x1 - site.x0, sh = site.y1 - site.y0;
  const pinPt = rotatePt(site.x0 + sw / 2, site.y0 + sh * 0.46, ANG, CX, CY);
  const roadW = APP.site.roadWidth || 8;
  const roadLabel = siteRoadName() + (roadW ? ' ' + roadW + 'm' : '');
  const widest = Y.gaps.filter(g => g.c > 120 && g.c < 500).sort((a, b) => b.w - a.w)[0];
  const labelY = widest ? widest.c + 3.5 : 354;

  svg.innerHTML =
    '<defs>' +
    '<filter id="pinShadow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0B1120" flood-opacity=".26"/></filter>' +
    '<filter id="parcelGlow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#1D4ED8" flood-opacity=".16"/></filter>' +
    '</defs>' +
    '<rect width="800" height="560" fill="' + T.bg + '"/>' +
    '<g transform="rotate(' + ANG + ' ' + CX + ' ' + CY + ')">' +
      blocks +
      '<rect x="' + site.x0.toFixed(1) + '" y="' + site.y0.toFixed(1) + '" width="' + sw.toFixed(1) + '" height="' + sh.toFixed(1) +
        '" rx="4" fill="' + T.site + '" stroke="' + T.siteLine + '" stroke-width="4.5" stroke-linejoin="round" filter="url(#parcelGlow)"/>' +
      '<text x="670" y="' + labelY.toFixed(1) + '" font-size="10.5" font-weight="700" letter-spacing="3" fill="' + T.label + '" text-anchor="middle">' + esc(roadLabel) + '</text>' +
    '</g>' +
    /* 파란 위치 핀 (지도 회전과 무관하게 세워 둔다) */
    '<g transform="translate(' + pinPt[0].toFixed(1) + ' ' + pinPt[1].toFixed(1) + ') scale(.94)" filter="url(#pinShadow)">' +
      '<path d="M0 0 C-3.4 -7.5 -16 -18.5 -16 -31 A16 16 0 0 1 16 -31 C16 -18.5 3.4 -7.5 0 0 Z" fill="' + T.siteLine + '" stroke="#fff" stroke-width="2.2"/>' +
      '<circle cx="0" cy="-31" r="6.2" fill="#fff"/>' +
    '</g>' +
    /* 방위 */
    '<g transform="translate(736,60)"><circle r="17" fill="#FFFFFF" fill-opacity=".88" stroke="#E9E4D9"/>' +
      '<path d="M0 -10 L5 2 L0 -1.2 L-5 2 Z" fill="#5B6070"/>' +
      '<text y="13.5" text-anchor="middle" font-size="7.5" font-weight="800" fill="#8C8F99">N</text></g>';
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* ---------- 대지 적용 ---------- */
function applySite(patch) {
  Object.assign(APP.site, patch);
  if (APP.site.zone && !ZMAP[APP.site.zone]) APP.site.zone = '';
  APP.plan.plate = 0;
  APP.progOverride = {};
  APP.feas.land = 0;
  APP.feas.cost = 0;
  APP.feas.rent = 0;
  saveState();
  renderSiteUI();
  if (window.Scale) { Scale.syncFields(); Scale.syncFeasFields(); Scale.render(); }
  if (window.Mass3D) Mass3D.syncFromPlan();
  if (window.Design) Design.syncSite();
}

/* ---------- 주소 조회 (Apps Script 중계 · JSONP) ---------- */
const ADDR_API = {
  url: 'https://script.google.com/macros/s/AKfycbziFfed683bdXE_GOa6WO7sCgKYInhWirvneH88U7sY7lv0qtlNCR934RrDi3CZukoY_Q/exec',
  key: 'dbk7q2m4x9'
};
let jsonpSeq = 0;

function addrJsonp(params, timeoutMs) {
  return new Promise((resolve, reject) => {
    const fn = 'archStudioCb' + (++jsonpSeq) + '_' + Date.now();
    const q = new URLSearchParams(params);
    q.set('k', ADDR_API.key);
    q.set('callback', fn);
    const s = document.createElement('script');
    const timer = setTimeout(() => { done(); reject(new Error('응답 시간 초과')); }, timeoutMs || 60000);
    function done() {
      clearTimeout(timer);
      try { delete window[fn]; } catch (e) { window[fn] = undefined; }
      if (s.parentNode) s.parentNode.removeChild(s);
    }
    window[fn] = (data) => { done(); resolve(data); };
    s.onerror = () => { done(); reject(new Error('중계 서버에 연결하지 못했습니다')); };
    s.src = ADDR_API.url + '?' + q.toString();
    document.body.appendChild(s);
  });
}

function zoneIdFromName(name) {
  if (!name) return null;
  const norm = (v) => String(v).replace(/\s+/g, '').replace(/지역$/, '');
  const tgt = norm(name);
  const hit = ZONES.find(z => norm(z.name) === tgt || norm(z.short) === tgt || norm(z.name).replace(/제?(\d)종/, '제$1종') === tgt);
  return hit ? hit.id : null;
}
function jimokToKey(name) {
  const v = String(name || '');
  if (v.includes('대') && !v.includes('답')) return '대지';
  if (v.includes('임야')) return '임야';
  if (v.includes('전') || v.includes('답') || v.includes('과수원') || v.includes('농')) return '농지';
  if (v.includes('도로')) return '도로';
  return '기타';
}

async function lookupAddress(addr, statusEl, btn) {
  addr = (addr || '').trim();
  if (!addr) { toast('주소를 입력해 주세요.'); return; }
  if (statusEl) { statusEl.className = 'hint'; statusEl.textContent = '공공데이터 조회 중… (10~40초 걸릴 수 있습니다)'; }
  if (btn) { btn.disabled = true; btn.textContent = '조회 중…'; }
  let last = null, err = null;
  for (let i = 1; i <= 3; i++) {
    try {
      if (i > 1 && statusEl) { statusEl.className = 'hint'; statusEl.textContent = '응답이 없어 다시 조회 중… (' + i + '/3)'; }
      last = await addrJsonp({ action: 'lookup', address: addr, type: 'commercial', deal: 'sale' });
    } catch (e) { err = e; last = null; }
    if (last && last.ok !== false && last.address && last.address.pnu) break;
    if (i < 3) await new Promise(r => setTimeout(r, 1600));
  }
  if (btn) { btn.disabled = false; btn.textContent = '조회'; }

  if (!last || last.ok === false) {
    const msg = (last && last.message) || (err && err.message) || '중계 서버 응답 없음';
    if (statusEl) { statusEl.className = 'hint warn'; statusEl.textContent = '조회하지 못했습니다 — ' + msg + ' · 아래 표에 직접 입력해도 계산은 됩니다.'; }
    toast('주소 조회 실패 · 직접 입력할 수 있습니다');
    return;
  }
  if (!last.address || !last.address.pnu) {
    const note = (last.notes && last.notes[0]) || '주소를 찾지 못했습니다.';
    if (statusEl) {
      statusEl.className = 'hint warn';
      statusEl.textContent = '공공데이터에서 주소를 찾지 못했습니다 — ' + note + ' · 지번(예: ○○리 123-4)으로 다시 시도하거나 직접 입력하세요.';
    }
    toast('주소를 찾지 못했습니다 · 직접 입력 가능');
    return;
  }

  const a = last.address || {}, b = last.building || {}, l = last.land || {};
  const patch = {
    address: a.road || a.jibun || a.input || addr,
    jibun: a.jibun || '', road: a.road || '', pnu: a.pnu || '',
    zone: zoneIdFromName(l.zone) || APP.site.zone || '',
    area: Number(b.platArea) || Number(l.platArea) || APP.site.area || 0,
    jimok: jimokToKey(l.jimok),
    gongsi: Number(l.officialPrice) || 0,
    building: (b.use || b.totArea) ? { use: b.use || '', area: Number(b.totArea) || 0, approve: b.approveDate || '' } : null,
    source: 'live'
  };
  applySite(patch);
  saveRecent(APP.site);
  renderRecents();
  if (statusEl) {
    statusEl.className = 'hint ok';
    statusEl.textContent = '조회 완료 · ' + (a.jibun || a.road || addr) + (l.zone ? ' · ' + l.zone : '') + (patch.area ? ' · ' + fmt(patch.area, 1) + '㎡' : '');
  }
  $('addrInput').value = patch.address;
  toast('공공데이터 조회 완료');
}

function bindAddress() {
  const form = $('addrForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    lookupAddress($('addrInput').value, $('addrStatus'), $('addrBtn'));
  });
  const b2 = $('addrBtn2');
  if (b2) b2.addEventListener('click', () => {
    const v = $('addrInput2').value.trim();
    if (!v) { $('addrInput2').focus(); return; }
    lookupAddress(v, $('addrStatus2'), b2);
  });
  const i2 = $('addrInput2');
  if (i2) i2.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('addrBtn2').click(); } });
  const refresh = $('siteRefresh');
  if (refresh) refresh.addEventListener('click', () => {
    showTab('home');
    $('addrInput').value = APP.site.address || '';
    $('addrInput').focus();
    lookupAddress(APP.site.address, $('addrStatus'), $('addrBtn'));
  });
}

/* ---------- 홈 AI 질문 ---------- */
const qaHistory = [];
function siteContext() {
  const pn = planNumbers();
  const z = zone();
  const fs = feasibility();
  const pk = parkingNeed();
  return {
    pn, z, fs, pk,
    lines: [
      '주소: ' + (APP.site.address || '미입력'),
      '용도지역: ' + (z ? z.name : '미확인') + ' (건폐율 ' + (z ? z.cov : '?') + '%, 용적률 ' + (z ? z.far : '?') + '%)',
      '대지면적: ' + (pn.area ? fmt(pn.area, 1) + '㎡' : '미확인'),
      '지목: ' + (APP.site.jimok || '–') + ', 접도 ' + (APP.site.roadWidth || '?') + 'm',
      '공시지가: ' + (APP.site.gongsi ? fmt(APP.site.gongsi) + '원/㎡' : '미확인'),
      '계획: 지상 ' + pn.floors + '층 / 지하 ' + pn.basement + '층, 층별 ' + fmt(pn.plate) + '㎡, 연면적 ' + fmt(pn.gfaAbove) + '㎡',
      '건폐율 ' + pct(pn.cov, 1) + ' (한도 ' + pct(pn.covLimit) + '), 용적률 ' + pct(pn.far, 1) + ' (한도 ' + pct(pn.farLimit) + ')',
      '법정 주차 ' + pk.need + '대, 계획 ' + parkingPlan() + '대',
      '공사비 ' + won(fs.buildCost) + '원, 총투자 ' + won(fs.total) + '원, 연 NOI ' + won(fs.noi) + '원'
    ]
  };
}

function answerLocal(q) {
  const { pn, z, fs, pk } = siteContext();
  const area = pn.area;
  const text = String(q || '');
  const has = (arr) => arr.some(k => text.includes(k));
  const out = [];
  if (!area) return '<b>먼저 대지를 정해 주세요.</b><br>홈에서 주소를 조회하면 대지면적·용도지역이 채워지고, 그 값으로 바로 답할 수 있습니다. 조회가 안 되면 [건축 규모 판정]에서 직접 입력해도 됩니다.';

  if (has(['주차'])) {
    out.push('<b>법정 주차는 ' + pk.need + '대</b>입니다. ' + pk.items.map(i => i.rule.label + ' — ' + i.formula + ' = ' + i.need.toFixed(1) + '대').join(' · ') + '를 합쳐 올림한 값입니다.');
    out.push('계획 ' + parkingPlan() + '대와 비교하면 ' + (parkingPlan() >= pk.need ? '<b>' + (parkingPlan() - pk.need) + '대 여유</b>' : '<b>' + (pk.need - parkingPlan()) + '대 부족</b>') + '입니다. 지하 1대당 약 ' + DEFAULTS.parkingAreaPerCar + '㎡가 필요합니다.');
  }
  if (has(['건폐율'])) {
    out.push('<b>건폐율 ' + pct(pn.cov, 1) + '</b> (한도 ' + pct(pn.covLimit) + '). 대지 ' + fmt(pn.area) + '㎡ 중 건물이 앉는 면적은 ' + fmt(pn.plate) + '㎡이고, 한도까지 ' + fmt(Math.max(0, pn.maxFoot - pn.plate)) + '㎡가 남았습니다.');
    out.push('건폐율을 키우면 1층·주차 진입이 편해지지만, 조경·통행 공간이 줄어듭니다.');
  }
  if (has(['용적률', '층수', '몇 층', '층까지'])) {
    out.push('<b>용적률 ' + pct(pn.far, 1) + '</b> (한도 ' + pct(pn.farLimit) + ')로, 지금 계획의 지상 연면적은 ' + fmt(pn.gfaAbove) + '㎡입니다.');
    out.push('한도까지 ' + fmt(pn.remainGfa) + '㎡ 남았고, 층별 ' + fmt(pn.plate) + '㎡ 기준으로 <b>' + pn.remainFloors + '개 층</b>을 더 올릴 수 있습니다(최대 ' + maxFloors() + '층).');
  }
  if (has(['일조', '이격', '정북'])) {
    if (RESIDENTIAL_ZONES.includes(z.id)) {
      const req = pn.height > 10 ? pn.height / 2 : 1.5;
      out.push('주거지역이라 <b>정북 일조</b>가 적용됩니다. 현재 높이 ' + pn.height.toFixed(1) + 'm 기준으로 정북 경계에서 <b>' + req.toFixed(1) + 'm</b> 이상 띄워야 합니다(건축법 §61).');
      out.push('높이 10m 이하 구간은 1.5m면 충분하지만, 10m를 넘으면 높이의 1/2이 필요해 위층이 물러나야 합니다.');
    } else {
      out.push('이 용도지역(' + z.name + ')에는 정북 일조 규정이 적용되지 않습니다. 다만 인접 대지가 주거지역이면 그쪽 기준을 확인하세요.');
    }
  }
  if (has(['사업성', '수익', '수익률', 'roi', '임대', '분양', '돈', '남는'])) {
    out.push('총투자 <b>' + won(fs.total) + '원</b>(토지 ' + won(fs.land) + ' + 공사 ' + won(fs.buildCost) + ' + 부대비)으로 잡았습니다.');
    out.push('월 임대 ' + won(fs.monthlyRent) + '원, 연 NOI ' + won(fs.noi) + '원 → <b>캡레이트 ' + pct(fs.cap, 1) + '</b>, 자기자본 수익률 <b>' + pct(fs.roi, 1) + '</b>, 회수 ' + (isFinite(fs.payback) ? fs.payback.toFixed(1) + '년' : '–') + '입니다.');
    out.push('임대료·공사비를 실제 시세로 바꾸면 판단이 달라집니다. [건축 규모 판정] 맨 아래 간이 사업성에서 조정하세요.');
  }
  if (has(['공사비', '건축비', '비용'])) {
    out.push('연면적 ' + fmt(pn.gfaAbove) + '㎡ × ㎡당 ' + fmt(fs.baseCost) + '원 = <b>공사비 ' + won(fs.buildCost) + '원</b>으로 계산했습니다(지하층은 85% 수준).');
    out.push('설계·감리 7%, 인허가 1.5%, 예비비 5%를 더하면 공사 관련 지출은 ' + won(fs.buildCost + fs.design + fs.permit + fs.cont) + '원입니다.');
  }
  if (has(['공시지가', '땅값', '토지비'])) {
    out.push('공시지가 ' + (APP.site.gongsi ? fmt(APP.site.gongsi) + '원/㎡' : '미확인') + (APP.site.gongsi ? ' × ' + fmt(pn.area) + '㎡ × 시세배율 ' + fs.mult + ' = <b>' + won(fs.land) + '원</b>' : '') + '으로 토지비를 잡았습니다.');
    out.push('공시지가는 시세의 60~70% 수준이 흔합니다. 실제 매매가를 알면 직접 넣는 편이 정확합니다.');
  }
  if (has(['용도', '뭐 지', '무엇을', '상가', '주택'])) {
    const allowed = ['j1', 'j2'].includes(z.id) ? '단독·공동주택 중심(상가는 제한)' : ['j3', 'j4', 'j5', 'jr'].includes(z.id) ? '주택 + 근린생활(상가주택 가능)' : ['c1', 'c2', 'c3', 'c4'].includes(z.id) ? '상업 전반(판매·업무·숙박)' : ['m1', 'a1', 'a2'].includes(z.id) ? '단독주택 등 매우 제한적' : '공업·창고 계열';
    out.push('<b>' + z.name + '</b>에서 가능한 용도는 ' + allowed + '입니다. ' + z.note);
    out.push('정확한 허용 용도는 국토계획법 시행령 [별표]와 안성시 도시계획 조례 [별표]를 함께 봐야 합니다.');
  }
  if (has(['법', '허가', '규제', '체크'])) {
    const ls = legalChecks();
    const bad = ls.filter(x => x.status === 'no'), warn = ls.filter(x => x.status === 'warn');
    out.push('법규 체크 12개 중 <b>위반 ' + bad.length + '건, 확인 필요 ' + warn.length + '건</b>입니다.' + (bad.length ? ' ' + bad.map(x => LEGAL_ITEMS.find(i => i.id === x.id).title).join('·') + '을 먼저 해결하세요.' : ''));
    out.push('주요 확인 항목: ' + warn.slice(0, 3).map(x => LEGAL_ITEMS.find(i => i.id === x.id).title).join(', '));
  }
  if (has(['평', '몇 평'])) {
    const pyeong = (v) => (v / 3.3058).toFixed(1);
    out.push('대지 ' + fmt(pn.area) + '㎡는 <b>' + pyeong(pn.area) + '평</b>, 층별 ' + fmt(pn.plate) + '㎡는 ' + pyeong(pn.plate) + '평입니다.');
    out.push('지상 연면적 ' + fmt(pn.gfaAbove) + '㎡는 ' + pyeong(pn.gfaAbove) + '평입니다.');
  }

  if (!out.length) {
    out.push('<b>' + esc(APP.site.address || '이 대지') + '</b>를 이렇게 보고 있습니다.');
    out.push('대지 ' + fmt(pn.area) + '㎡ · ' + z.name + ' · 건폐율 ' + pct(pn.cov) + '/' + pct(pn.covLimit) + ' · 용적률 ' + pct(pn.far) + '/' + pct(pn.farLimit) + ' · 지상 ' + pn.floors + '층(연면적 ' + fmt(pn.gfaAbove) + '㎡).');
    out.push('구체적으로 물어보시면 계산해서 답합니다. 예: “주차 몇 대 필요해?”, “5층까지 올리면 수익률은?”, “일조 이격은 얼마나?”');
  }
  return out.join('<br><br>');
}

function pushQA(q, a, isAI) {
  qaHistory.push({ q, a, isAI });
  renderQALog();
}
function renderQALog() {
  const box = $('askLog');
  if (!box) return;
  const intro = '<div class="qa a"><div class="a-av">✳</div><div class="bub"><b>대지 정보로 바로 답합니다.</b>' +
    '<ul><li>용도지역·건폐율·용적률은 <b>안성시 도시계획 조례</b> 기준</li><li>규모·주차·사업성은 입력값으로 계산</li><li>AI 키가 없어도 기본 분석은 그대로</li></ul>' +
    '<span class="src">계산은 이 브라우저에서만, 저장은 기기에만 됩니다.</span></div></div>';
  const items = qaHistory.map(h =>
    '<div class="qa q"><div class="q-av">나</div><div class="bub">' + esc(h.q) + '</div></div>' +
    '<div class="qa a"><div class="a-av">' + (h.isAI ? 'AI' : '✳') + '</div><div class="bub">' + h.a +
    (h.isAI ? '<span class="src">AI가 계산값을 바탕으로 정리한 답변입니다. 수치는 입력값으로 계산한 값입니다.</span>' : '<span class="src">로컬 계산 · 안성시 조례 기준</span>') +
    '</div></div>'
  ).join('');
  box.innerHTML = intro + items;
  box.scrollTop = box.scrollHeight;
}

async function askQuestion(q) {
  q = String(q || '').trim();
  if (!q) return;
  const local = answerLocal(q);
  pushQA(q, local, false);
  if (!geminiKey()) return;
  const ctx = siteContext();
  try {
    const sys = '당신은 한국 건축 실무 보조입니다. 반드시 주어진 수치만 사용하고 새로운 숫자를 만들지 마세요. 답변은 한국어로, 3~6개의 짧은 문단 또는 불릿으로. 법령은 조문 번호와 함께 언급하되 단정하지 말고 확인이 필요하다고 밝히세요.';
    const prompt = '다음 대지·계획 자료를 근거로 질문에 답하세요.\n\n[자료]\n' + ctx.lines.join('\n') + '\n\n[질문]\n' + q + '\n\n[계산 요약]\n' + local.replace(/<[^>]+>/g, ' ');
    const ans = await callGemini(prompt, sys);
    pushQA(q, ans.replace(/\n/g, '<br>'), true);
  } catch (e) {
    pushQA(q, 'AI 심화 답변은 지금 불러오지 못했습니다(' + esc(e.message || e) + '). 위 기본 분석을 참고하세요.', false);
  }
}

function bindAsk() {
  const form = $('askForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('askInput').value;
    $('askInput').value = '';
    askQuestion(v);
  });
  const chips = $('askChips');
  if (chips) {
    const qs = ['주차 몇 대 필요해?', '5층까지 올리면 수익률은?', '일조 이격은 얼마나?', '이 땅에 뭘 지을 수 있어?'];
    chips.innerHTML = qs.map(q => '<button class="ask-chip" type="button">' + q + '</button>').join('');
    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.ask-chip'); if (!b) return;
      askQuestion(b.textContent);
    });
  }
  renderQALog();
}

/* ---------- 초기 바인딩 ---------- */
function bindCommon() {
  document.querySelectorAll('[data-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showTab(el.dataset.tab);
    });
  });
  bindTooltips();
  bindKeyModal();
  bindAddress();
  bindRecents();
  bindAsk();
  const liS = $('liScale'); if (liS) liS.addEventListener('click', () => showTab('scale'));
  const liM = $('liMass'); if (liM) liM.addEventListener('click', () => showTab('mass'));
  updateKeyBadge();
}
