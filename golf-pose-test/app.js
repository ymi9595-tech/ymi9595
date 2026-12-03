/* ============================================================
   골프 자세 교정 · 영미님 전용
   - MediaPipe Pose Landmarker (브라우저 안에서만 실행)
   - 4대 지표: 척추 숙임 / 무릎 굽힘 / 어깨 수평 / 머리 고정
   ============================================================ */

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

/* ---------- 클럽별 목표 ---------- */
const CLUBS = {
  driver: {
    key: 'driver', label: '드라이버',
    spine: [30, 38], knee: [10, 20], shoulder: [0, 4], stance: [1.12, 1.46], head: 3,
    hint: '넓은 스탠스 · 볼은 왼발 앞꿈치'
  },
  iron: {
    key: 'iron', label: '피칭·아이언',
    spine: [35, 45], knee: [15, 28], shoulder: [0, 4], stance: [0.94, 1.22], head: 3,
    hint: '무릎을 살짝 굽히고 가슴을 공 위로'
  },
  putter: {
    key: 'putter', label: '퍼터',
    spine: [40, 52], knee: [5, 14], shoulder: [0, 3], stance: [0.68, 0.96], head: 3,
    hint: '눈은 공 바로 위 · 어깨로만 스트로크'
  }
};

const LM = {
  nose: 0, lEar: 7, rEar: 8,
  lSh: 11, rSh: 12, lEl: 13, rEl: 14, lWr: 15, rWr: 16,
  lHip: 23, rHip: 24, lKnee: 25, rKnee: 26, lAnkle: 27, rAnkle: 28,
  lHeel: 29, rHeel: 30, lToe: 31, rToe: 32
};
const KP = Object.keys(LM);

const COL = {
  ok: '#22E39A', warn: '#FFB03A', bad: '#FF4D6D',
  ink: '#F1F7F3'
};

/* ---------- 상태 ---------- */
const S = {
  mode: 'idle',            // idle | demo | camera
  club: 'driver',
  view: 'side',            // side | front
  mirror: false,
  voice: true,
  facing: 'user',
  engine: 'idle',          // idle | loading | ready | error
  deviceId: '',
  baseline: null,
  cal: null,
  countdown: false
};

let poseLandmarker = null;
let VW = 1, VH = 1;
let latest = null;
let lastVideoTime = -1;
let lastPoseAt = 0;
let M = null, EV = null;
let PX = {};
let PPM = 240;
let raf = 0;
let lastUi = 0;
let placed = [];
const headTrail = [];
let prevHeadLocal = null;
let headAnchor = null;
let ema = null;

const $ = id => document.getElementById(id);
const cv = $('overlay');
const ctx = cv.getContext('2d');
const video = $('video');
const stage = $('stage');

/* ============================================================
   math
   ============================================================ */
const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: ((a.z || 0) + (b.z || 0)) / 2 });
const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: (a.z || 0) - (b.z || 0) });
const mul = (a, s) => ({ x: a.x * s, y: a.y * s, z: (a.z || 0) * s });
const len = a => Math.hypot(a.x, a.y, a.z || 0);
const dot = (a, b) => a.x * b.x + a.y * b.y + (a.z || 0) * (b.z || 0);
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z || 0, b.z || 0, t) });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function angleDeg(a, b) {
  const d = dot(a, b) / (len(a) * len(b) || 1);
  return Math.acos(clamp(d, -1, 1)) * RAD;
}
function interior(h, k, a) { return angleDeg(sub(h, k), sub(a, k)); }
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const med = a => { const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };

/* ============================================================
   지표
   ============================================================ */
function makeMetrics(kp) {
  const sh = mid(kp.lSh, kp.rSh);
  const hip = mid(kp.lHip, kp.rHip);
  const torso = sub(sh, hip);
  const torsoLen = len(torso) || 0.5;

  const spine = angleDeg(torso, { x: 0, y: 1, z: 0 });

  /* 무릎: 발 간격(스탠스 축) 방향 성분을 빼고 시상면에서 잰다 */
  const axLen = Math.hypot(kp.rAnkle.x - kp.lAnkle.x, kp.rAnkle.z - kp.lAnkle.z) || 1;
  const ax = { x: (kp.rAnkle.x - kp.lAnkle.x) / axLen, z: (kp.rAnkle.z - kp.lAnkle.z) / axLen };
  const strip = v => {
    const d = v.x * ax.x + (v.z || 0) * ax.z;
    return { x: v.x - d * ax.x, y: v.y, z: (v.z || 0) - d * ax.z };
  };
  const kneeOf = (h, k, a) => 180 - angleDeg(strip(sub(h, k)), strip(sub(a, k)));
  const knee = (kneeOf(kp.lHip, kp.lKnee, kp.lAnkle) + kneeOf(kp.rHip, kp.rKnee, kp.rAnkle)) / 2;

  const sv = sub(kp.rSh, kp.lSh);
  const shoulderTilt = Math.atan2(sv.y, Math.hypot(sv.x, sv.z) || 1e-6) * RAD;
  const hv = sub(kp.rHip, kp.lHip);
  const hipTilt = Math.atan2(hv.y, Math.hypot(hv.x, hv.z) || 1e-6) * RAD;

  const shoulderW = Math.hypot(sv.x, sv.z) || 0.38;
  const stanceM = Math.hypot(kp.lAnkle.x - kp.rAnkle.x, kp.lAnkle.z - kp.rAnkle.z);
  const stanceRatio = stanceM / shoulderW;

  const bodyH = Math.max(0.6, kp.nose.y - (kp.lAnkle.y + kp.rAnkle.y) / 2);
  const headLocal = mul(sub(kp.nose, sh), 1 / torsoLen);

  const wrist = mid(kp.lWr, kp.rWr);
  const facing = Math.sign(sh.x - hip.x) || 1;
  const below = sh.y - wrist.y;                       // 어깨 아래로 손이 내려간 거리
  let phase = '어드레스';
  if (below < 0.05) phase = (wrist.x - sh.x) * facing > 0 ? '팔로우스루' : '백스윙';
  else if (below < 0.34) phase = '임팩트';

  return {
    spine, knee, shoulderTilt, hipTilt, stanceRatio, stanceM, shoulderW,
    torsoLen, bodyH, headLocal, phase, hipY: hip.y
  };
}

function headDeviation(raw) {
  const d = sub(raw.headLocal, headAnchor || raw.headLocal);
  const m = mul(d, raw.torsoLen);
  const mag = Math.hypot(m.x, m.y, m.z);
  return {
    mag,
    headCm: mag * 100,
    headVertCm: m.y * 100,
    headFwdCm: m.x * 100,
    headPct: (mag / raw.bodyH) * 100
  };
}

function smoothMetrics(raw) {
  const hd = headDeviation(raw);
  const s = Object.assign({}, raw, hd);
  if (!ema) ema = { spine: raw.spine, knee: raw.knee, tilt: raw.shoulderTilt, stance: raw.stanceRatio };
  ema.spine = lerp(ema.spine, raw.spine, 0.30);
  ema.knee = lerp(ema.knee, raw.knee, 0.30);
  ema.tilt = lerp(ema.tilt, raw.shoulderTilt, 0.30);
  ema.stance = lerp(ema.stance, raw.stanceRatio, 0.14);
  s.spine = ema.spine; s.knee = ema.knee;
  s.shoulderTilt = ema.tilt; s.stanceRatio = ema.stance;
  return s;
}

/* ============================================================
   평가
   ============================================================ */
function rangeEval(v, range, tolFrac = 0.35) {
  const [lo, hi] = range;
  const e = 0.6;                       // 반올림 오차 허용
  if (v >= lo - e && v <= hi + e) return 0;
  const over = v < lo ? lo - v : v - hi;
  return over <= Math.max(hi - lo, 1) * tolFrac ? 1 : 2;
}
const stateColor = st => st === 0 ? COL.ok : st === 1 ? COL.warn : COL.bad;
const stateName = st => st === 0 ? 'ok' : st === 1 ? 'warn' : 'bad';

function evaluate(m, cfg) {
  const r = {};
  const sf = rangeEval(m.spine, cfg.spine);
  const [spLo, spHi] = cfg.spine;
  const spNeed = m.spine < spLo ? Math.round(spLo - m.spine) : Math.round(m.spine - spHi);
  r.spine = {
    v: m.spine, state: sf, target: `${spLo}~${spHi}°`,
    fix: sf === 0 ? '목표 안 · 유지!'
      : m.spine < spLo ? `↓ ${spNeed}° 더 숙이기` : `↑ ${spNeed}° 더 세우기`
  };

  const kf = rangeEval(m.knee, cfg.knee);
  const [kLo, kHi] = cfg.knee;
  const kNeed = m.knee < kLo ? Math.round(kLo - m.knee) : Math.round(m.knee - kHi);
  r.knee = {
    v: m.knee, state: kf, target: `${kLo}~${kHi}°`,
    fix: kf === 0 ? '목표 안 · 유지!'
      : m.knee < kLo ? `↑ ${kNeed}° 더 굽히기` : `↓ ${kNeed}° 덜 굽히기`
  };

  const tilt = Math.abs(m.shoulderTilt);
  const shf = rangeEval(tilt, cfg.shoulder, 0.5);
  r.shoulder = {
    v: tilt, state: shf, target: `0~${cfg.shoulder[1]}°`,
    fix: shf === 0 ? '수평 좋아요'
      : `${m.shoulderTilt > 0 ? '오른쪽' : '왼쪽'} 어깨 ↓ ${Math.max(1, Math.round(tilt - cfg.shoulder[1]))}°`
  };

  const pct = m.headPct, hf = pct <= cfg.head ? 0 : pct <= cfg.head + 1.6 ? 1 : 2;
  let hfix;
  if (Math.abs(m.headVertCm) >= Math.abs(m.headFwdCm) * 0.8) {
    hfix = m.headVertCm > 0
      ? `↑ ${Math.abs(m.headVertCm).toFixed(1)}cm 들림`
      : `↓ ${Math.abs(m.headVertCm).toFixed(1)}cm 내려감`;
  } else {
    const dir = S.view === 'front'
      ? (m.headFwdCm > 0 ? '→ 오른쪽' : '← 왼쪽')
      : (m.headFwdCm > 0 ? '→ 앞으로' : '← 뒤로');
    hfix = `${dir} ${Math.abs(m.headFwdCm).toFixed(1)}cm`;
  }
  r.head = { v: pct, state: hf, target: `${cfg.head}% 이내`, fix: hf === 0 ? '머리 고정 좋아요' : hfix };
  return r;
}

const COACH = {
  spineLow: [
    '상체가 조금 들렸어요. 엉덩이를 뒤로 빼고 가슴을 공 쪽으로 숙여 볼까요?',
    '척추가 서 있어요. 힙 힌지로 상체를 살짝 접어 주세요.',
    '조금만 더 숙이면 딱이에요. 배에 힘을 주고 가슴을 내려 주세요.'
  ],
  spineHigh: [
    '너무 깊게 숙였어요. 가슴을 조금만 들어 올려 주세요.',
    '허리가 말리고 있어요. 가슴을 살짝 세우면 스윙이 편해져요.'
  ],
  kneeLow: [
    '무릎을 조금 더 굽혀 주세요. 힙만 살짝 접으면 돼요.',
    '하체가 펴져 있어요. 무릎을 부드럽게 굽혀 중심을 잡아 주세요.'
  ],
  kneeHigh: [
    '무릎이 너무 굽었어요. 살짝 일어서서 하체 힘을 빼 주세요.',
    '앉은 자세처럼 보여요. 무릎을 조금 펴 볼까요?'
  ],
  shoulder: [
    '어깨가 기울었어요. 양 어깨를 같은 높이로 맞춰 주세요.',
    '어깨 라인이 흐트러졌어요. 겨드랑이 힘을 빼면 수평이 잡혀요.'
  ],
  head: [
    '헤드업! 머리가 들렸어요. 공을 끝까지 보고 스윙해요.',
    '머리가 움직였어요. 목을 고정하고 눈으로만 공을 따라가요.'
  ],
  good: [
    '좋아요! 어드레스 안정적이에요.',
    '딱 좋아요. 이 자세 그대로 스윙해 볼까요?',
    '완벽해요, 퀸! 지금 각도 기억해 두세요.'
  ]
};
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ============================================================
   데모 시뮬레이션
   ============================================================ */
const CYCLE = 11.0;

function demoPose(ts) {
  let t = ts / 1000 % CYCLE;
  if (S.freeze != null) t = S.freeze;
  S._t = t;
  let spine = 34, knee = 17, tilt = 1.2, stance = 1.22, headLift = 0, headFwd = 0, phi = 14;

  if (t > 3.0 && t < 4.25) {
    const u = easeInOut(seg(t, 3.0, 4.25));
    phi = lerp(14, -148, u);
    spine = 34 + 2.4 * Math.sin(u * Math.PI);
    knee = 17 - 2 * Math.sin(u * Math.PI);
  } else if (t >= 4.25 && t < 4.62) {
    const u = seg(t, 4.25, 4.62);
    phi = lerp(-148, 6, u * u);
    spine = 34 + 1.6 * Math.sin(u * Math.PI);
  } else if (t >= 4.62 && t < 5.35) {
    const u = easeInOut(seg(t, 4.62, 5.35));
    phi = lerp(6, 128, u);
    spine = 34 - 3 * Math.sin(u * Math.PI);
  } else if (t >= 5.35 && t < 5.95) {
    phi = lerp(128, 14, easeInOut(seg(t, 5.35, 5.95)));
  }

  /* 일부러 틀린 자세 → 교정 (데모 확인용) */
  if (t >= 6.1 && t < 8.05) {
    const u = easeInOut(seg(t, 6.1, 6.7));
    const back = easeInOut(seg(t, 7.35, 8.05));
    spine = lerp(lerp(34, 22, u), 34, back);
    knee = lerp(lerp(17, 7, u), 17, back);
    tilt = lerp(lerp(1.2, 7.5, u), 1.2, back);
    stance = lerp(lerp(1.22, 0.92, u), 1.22, back);
    headLift = lerp(0, 0.055, u) * (1 - back);
    headFwd = lerp(0, 0.03, u) * (1 - back);
  }
  if (t > 3.55 && t < 4.0) headLift += Math.sin(seg(t, 3.55, 4.0) * Math.PI) * 0.028;
  if (t > 8.6 && t < 9.2) headLift += Math.sin(seg(t, 8.6, 9.2) * Math.PI) * 0.02;

  return makeDemoBody({ spine, knee, tilt, stance, headLift, headFwd, phi });
}

function makeDemoBody(p) {
  const thigh = 0.42, shin = 0.42, ankleH = 0.06;
  const torsoLen = 0.50, shHalf = 0.19, hipHalf = 0.10;
  const kneeR = p.knee * DEG;

  const hipU = ankleH + (thigh + shin) * Math.cos(kneeR / 2);
  const spineR = p.spine * DEG;
  const tF = Math.sin(spineR), tU = Math.cos(spineR);

  const hipMid = { f: 0, l: 0, u: hipU };
  const shMid = { f: hipMid.f + tF * torsoLen, l: 0, u: hipMid.u + tU * torsoLen };

  const tiltR = p.tilt * DEG;
  const ls = { f: shMid.f, l: shHalf, u: shMid.u + Math.sin(tiltR) * shHalf };
  const rs = { f: shMid.f, l: -shHalf, u: shMid.u - Math.sin(tiltR) * shHalf };
  const lh = { f: hipMid.f, l: hipHalf, u: hipMid.u };
  const rh = { f: hipMid.f, l: -hipHalf, u: hipMid.u };

  const headC = { f: shMid.f + tF * 0.22 + p.headFwd, l: 0, u: shMid.u + tU * 0.22 + p.headLift };
  const nose = { f: headC.f + tF * 0.095, l: 0, u: headC.u + tU * 0.06 };
  const lEar = { f: headC.f, l: 0.075, u: headC.u };
  const rEar = { f: headC.f, l: -0.075, u: headC.u };

  const stanceW = 0.38 * p.stance;
  const leg = s => {
    const ankle = { f: 0, l: s * stanceW / 2, u: ankleH };
    const kneeP = {
      f: Math.sin(kneeR / 2) * thigh,
      l: s * stanceW / 2 * 0.94,
      u: ankleH + Math.cos(kneeR / 2) * shin
    };
    return { ankle, knee: kneeP, hip: { f: 0, l: s * hipHalf, u: hipMid.u } };
  };
  const L = leg(1), R = leg(-1);

  const phiR = p.phi * DEG;
  const armLen = 0.55;
  const wb = { f: shMid.f + Math.sin(phiR) * armLen * 0.94, l: 0, u: shMid.u - Math.cos(phiR) * armLen * 0.94 };
  const wL = { ...wb, l: 0.055 }, wR = { ...wb, l: -0.055 };
  const eL = { f: lerp(shMid.f, wb.f, 0.5) + 0.05, l: 0.13, u: lerp(shMid.u, wb.u, 0.5) - 0.01 };
  const eR = { ...eL, l: -0.13 };

  const raw = {
    nose, lEar, rEar, lSh: ls, rSh: rs, lEl: eL, rEl: eR, lWr: wL, rWr: wR,
    lHip: lh, rHip: rh, lKnee: L.knee, rKnee: R.knee, lAnkle: L.ankle, rAnkle: R.ankle,
    lHeel: { ...L.ankle, f: L.ankle.f - 0.06 }, rHeel: { ...R.ankle, f: R.ankle.f - 0.06 },
    lToe: { ...L.ankle, f: L.ankle.f + 0.12, u: 0.03 }, rToe: { ...R.ankle, f: R.ankle.f + 0.12, u: 0.03 }
  };

  const kp3 = {};
  for (const k of KP) {
    const q = raw[k];
    kp3[k] = S.view === 'front'
      ? { x: q.l, y: q.u, z: q.f }
      : { x: q.f, y: q.u, z: q.l };
  }

  return {
    kp3, kp2: null, demo: true, t: performance.now(),
    ball: S.view === 'front' ? { x: 0, y: 0.025 } : { x: 0.44, y: 0.025 }
  };
}

/* ============================================================
   카메라 자세 추출
   ============================================================ */
function poseFromResult(res) {
  const pts = res.landmarks && res.landmarks[0];
  const wpts = res.worldLandmarks && res.worldLandmarks[0];
  if (!pts) return null;
  const vis = i => (pts[i].visibility == null ? 1 : pts[i].visibility);
  if ([LM.lSh, LM.rSh, LM.lHip, LM.rHip].every(i => vis(i) < 0.25)) return null;

  const kp2 = {}, kp3 = {};
  const useWorld = !!wpts;
  for (const k of KP) {
    const i = LM[k];
    kp2[k] = { x: pts[i].x, y: pts[i].y };
    if (useWorld) kp3[k] = { x: wpts[i].x, y: -wpts[i].y, z: wpts[i].z };
    else kp3[k] = { x: 0, y: 0, z: 0 };
  }
  if (!useWorld) {
    // 월드 좌표가 없으면 화면 좌표로 근사 (세로 기준)
    for (const k of KP) {
      const i = LM[k];
      kp3[k] = { x: (pts[i].x - 0.5) * 1.4, y: -(pts[i].y - 0.5) * 1.4, z: 0 };
    }
  } else {
    // y축 방향 자동 보정 (코가 발목보다 위에 오도록)
    if (kp3.nose.y < kp3.lAnkle.y) for (const k of KP) kp3[k].y = -kp3[k].y;
  }
  return { kp2, kp3, demo: false, t: performance.now() };
}

/* ============================================================
   화면 좌표
   ============================================================ */
function coverMap() {
  const vw = video.videoWidth || 1280, vh = video.videoHeight || 720;
  const scale = Math.max(VW / vw, VH / vh);
  const ox = (VW - vw * scale) / 2, oy = (VH - vh * scale) / 2;
  return p => ({ x: ox + p.x * vw * scale, y: oy + p.y * vh * scale });
}

function buildScreen(pose) {
  PX = {};
  if (pose.demo) {
    const ppm = Math.min(VH * 0.88 / 1.80, VW * 0.40);
    const gy = VH * 0.915;
    const cx = VW * (S.view === 'front' ? 0.5 : 0.44);
    PPM = ppm;
    for (const k of KP) PX[k] = { x: cx + pose.kp3[k].x * ppm, y: gy - pose.kp3[k].y * ppm };
    PX.__ground = gy;
    PX.__cx = cx;
    PX.__ball = pose.ball
      ? { x: cx + pose.ball.x * ppm, y: gy - pose.ball.y * ppm }
      : null;
  } else {
    const m = coverMap();
    const flip = p => S.mirror ? { x: VW - m(p).x, y: m(p).y } : m(p);
    for (const k of KP) PX[k] = flip(pose.kp2[k]);
    PPM = Math.max(40, dist2(mid(PX.lSh, PX.rSh), mid(PX.lHip, PX.rHip)) / Math.max(M && M.torsoLen ? M.torsoLen : 0.5, 0.1));
  }
  if (pose.demo && S.mirror) {
    for (const k of KP) PX[k].x = VW - PX[k].x;
    PX.__cx = VW - PX.__cx;
    if (PX.__ball) PX.__ball.x = VW - PX.__ball.x;
  }
  PX.sh = mid(PX.lSh, PX.rSh);
  PX.hip = mid(PX.lHip, PX.rHip);
  PX.wrist = mid(PX.lWr, PX.rWr);
  PX.ankle = mid(PX.lAnkle, PX.rAnkle);
}

/* ============================================================
   메인 루프
   ============================================================ */
function frame(ts) {
  raf = requestAnimationFrame(frame);
  if (document.hidden) return;

  let pose = null;
  if (S.mode === 'demo') pose = demoPose(ts);
  else if (S.mode === 'camera') pose = detect(ts);
  else pose = idlePose();

  if (pose) {
    latest = pose;
    const raw = makeMetrics(pose.kp3);
    updateHead(raw);
    M = smoothMetrics(raw);
    buildScreen(pose);
    EV = evaluate(M, CLUBS[S.club]);
    if (S.cal) captureSample();
  }
  draw(ts);
  if (ts - lastUi > 110) { lastUi = ts; updateUI(); }
}

function idlePose() {
  return makeDemoBody({ spine: 34, knee: 17, tilt: 1.2, stance: 1.22, headLift: 0, headFwd: 0, phi: 14 });
}

function detect(ts) {
  if (!poseLandmarker || video.readyState < 2) return null;
  const vt = video.currentTime;
  if (vt === lastVideoTime) return latest && !latest.demo ? latest : null;
  lastVideoTime = vt;
  try {
    const res = poseLandmarker.detectForVideo(video, ts);
    const p = poseFromResult(res);
    if (p) { lastPoseAt = ts; return p; }
  } catch (e) { /* 프레임 스킵 */ }
  return null;
}

function updateHead(raw) {
  if (!headAnchor) headAnchor = { ...raw.headLocal };
  const speed = prevHeadLocal ? len(sub(raw.headLocal, prevHeadLocal)) * 30 : 0;
  prevHeadLocal = raw.headLocal;
  if (!baselineHead() && raw.phase === '어드레스' && speed < 0.30) {
    headAnchor = lerp3(headAnchor, raw.headLocal, 0.05);
  }
  const bh = baselineHead();
  if (bh) headAnchor = bh;
}

function baselineHead() {
  const b = S.baseline;
  if (!b) return null;
  if (b.headByView) return b.headByView[S.view] || null;  // 이 시점에서 잰 기준만 사용
  return b.headLocal || null;                              // 예전 저장값 호환
}

/* ============================================================
   그리기 도구
   ============================================================ */
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
const fontOf = (s, w = 800) => `${w} ${s}px "Pretendard","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif`;

function tag(x, y, text, bg, opts = {}) {
  const fs = opts.fs || clamp(VW / 42, 10.5, 13);
  ctx.font = fontOf(fs, opts.weight || 900);
  const padX = fs * 0.62, padY = fs * 0.44;
  const w = ctx.measureText(text).width + padX * 2;
  const h = fs + padY * 2;
  let bx = x, by = y;
  if (opts.align === 'center') bx = x - w / 2;
  if (opts.align === 'right') bx = x - w;
  if (opts.stack !== false) {
    let g = 0;
    while (placed.some(p => !(bx + w < p.x - 3 || bx > p.x + p.w + 3 || by + h < p.y - 3 || by > p.y + p.h + 3)) && g < 8) {
      by += h + 4; g++;
    }
  }
  bx = clamp(bx, 4, Math.max(4, VW - w - 4));
  by = clamp(by, 4, Math.max(4, VH - h - 4));
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
  ctx.fillStyle = bg;
  rr(bx, by, w, h, h * 0.42); ctx.fill();
  ctx.restore();
  ctx.fillStyle = opts.fg || '#08150F';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, by + h / 2 + 0.5);
  placed.push({ x: bx, y: by, w, h });
  return { x: bx, y: by, w, h };
}

function badge(ax, ay, title, sub, st, topSafe = 0) {
  const fs1 = clamp(Math.min(VW / 32, VH / 24), 12, 17), fs2 = fs1 * 0.76;
  ctx.font = fontOf(fs1, 900);
  const w1 = ctx.measureText(title).width;
  ctx.font = fontOf(fs2, 800);
  const w2 = ctx.measureText(sub).width;
  const padX = 10, padY = 8;
  const w = Math.max(w1, w2) + padX * 2;
  const h = fs1 + fs2 + padY * 2 + 4;

  const rightSide = ax < VW * 0.5;
  let bx = rightSide ? ax + 24 : ax - w - 24;
  let by = ay - h / 2;
  bx = clamp(bx, 6, Math.max(6, VW - w - 6));
  let g = 0;
  by = clamp(by, Math.max(6, topSafe), Math.max(6, VH - h - 6));
  while (placed.some(p => !(bx + w < p.x - 2 || bx > p.x + p.w + 2 || by + h < p.y - 2 || by > p.y + p.h + 2)) && g < 10) {
    by += h * 0.55 + 6; g++;
    if (by + h > VH - 6) by = Math.max(topSafe, ay - h / 2 - g * 12);
  }

  const col = st === 2 ? COL.bad : COL.warn;
  ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.globalAlpha = .8;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(rightSide ? bx : bx + w, by + h / 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
  ctx.fillStyle = st === 2 ? 'rgba(255,77,109,.97)' : 'rgba(255,152,44,.97)';
  rr(bx, by, w, h, 11); ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = fontOf(fs1, 900);
  ctx.fillText(title, bx + padX, by + padY);
  ctx.globalAlpha = .92;
  ctx.font = fontOf(fs2, 800);
  ctx.fillText(sub, bx + padX, by + padY + fs1 + 3);
  ctx.globalAlpha = 1;
  placed.push({ x: bx, y: by, w, h });
}

/* ============================================================
   그리기
   ============================================================ */
function draw(ts) {
  ctx.clearRect(0, 0, VW, VH);
  placed = [];
  if (!M || !EV || !PX.sh) return;

  const idle = S.mode === 'idle';
  ctx.globalAlpha = idle ? 0.82 : 1;

  drawGround();
  drawSpineTarget();
  drawHeadGuide();
  drawLevels();
  drawStance();
  drawBody();
  if (!idle) drawReadouts();
  ctx.globalAlpha = 1;

  if (S.mode === 'camera' && ts - lastPoseAt > 1600) {
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.font = fontOf(clamp(VW / 26, 14, 21), 800);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('사람을 찾고 있어요', VW / 2, VH * 0.46);
    ctx.font = fontOf(clamp(VW / 40, 10, 13), 700);
    ctx.fillStyle = 'rgba(200,220,210,.75)';
    ctx.fillText('전신이 화면에 들어오게 2~3m 떨어져 주세요', VW / 2, VH * 0.46 + 26);
  }
}

function drawGround() {
  if (!latest || !latest.demo || !PX.__ground) return;
  const gy = PX.__ground;
  const g = ctx.createLinearGradient(0, gy, 0, gy + 26);
  g.addColorStop(0, 'rgba(34,227,154,.16)');
  g.addColorStop(1, 'rgba(34,227,154,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, gy, VW, 26);
  ctx.strokeStyle = 'rgba(34,227,154,.30)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, gy + .5); ctx.lineTo(VW, gy + .5); ctx.stroke();

  if (PX.__ball) {
    const b = PX.__ball;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(3, PPM * 0.021), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(34,227,154,.5)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(6, PPM * 0.042), 0, Math.PI * 2); ctx.stroke();
  }
}

function spineGeom() {
  const hip = PX.hip, sh = PX.sh;
  let d = sh.x - hip.x;
  if (Math.abs(d) < 12) d = PX.nose.x - hip.x;
  if (Math.abs(d) < 12) d = PX.wrist.x - hip.x;
  const dirSign = Math.sign(d) || 1;
  const screenAngle = Math.atan2(Math.abs(sh.x - hip.x), Math.max(1, hip.y - sh.y)) * RAD;
  return { hip, sh, dirSign, screenAngle };
}

function drawSpineTarget() {
  if (S.view === 'front') return;
  const cfg = CLUBS[S.club];
  const { hip, dirSign } = spineGeom();
  const R = Math.min(VH * 1.05, PPM * 0.98);

  const pt = d => {
    const th = -Math.PI / 2 + dirSign * d * DEG;
    return { x: hip.x + Math.cos(th) * R, y: hip.y + Math.sin(th) * R };
  };

  // 목표 부채꼴
  const steps = 14;
  ctx.beginPath();
  ctx.moveTo(hip.x, hip.y);
  for (let i = 0; i <= steps; i++) {
    const p = pt(lerp(cfg.spine[0], cfg.spine[1], i / steps));
    ctx.lineTo(p.x, p.y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(34,227,154,.09)';
  ctx.fill();

  // 목표 경계선
  ctx.setLineDash([7, 7]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(34,227,154,.5)';
  for (const d of cfg.spine) {
    const p = pt(d);
    ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(p.x, p.y); ctx.stroke();
  }
  ctx.setLineDash([]);

  // 목표 라벨
  if (!EV || EV.spine.state === 0) {
    const midP = pt((cfg.spine[0] + cfg.spine[1]) / 2);
    const far = 0.60;
    tag(hip.x + (midP.x - hip.x) * far, hip.y + (midP.y - hip.y) * far,
      `목표 ${cfg.spine[0]}~${cfg.spine[1]}°`, 'rgba(6,40,26,.82)',
      { fg: '#79F0C0', fs: clamp(VW / 54, 9, 11.5), align: 'center' });
  }

  // 내 기준 척추선
  if (S.baseline && typeof S.baseline.spine === 'number') {
    const p = pt(S.baseline.spine);
    ctx.setLineDash([2, 5]);
    ctx.strokeStyle = 'rgba(233,208,138,.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    ctx.setLineDash([]);
    tag(hip.x + (p.x - hip.x) * 0.26, hip.y + (p.y - hip.y) * 0.26,
      `내 기준 ${S.baseline.spine.toFixed(0)}°`, 'rgba(60,48,14,.7)',
      { fg: '#F2DEA8', fs: clamp(VW / 58, 8.5, 11), align: 'center', stack: false });
  }
}

function drawHeadGuide() {
  if (!headAnchor) return;
  const nose = PX.nose;
  const tolPx = Math.max(12, 0.03 * M.bodyH * PPM);
  const d = sub(headAnchor, M.headLocal);
  const ax = nose.x + d.x * M.torsoLen * PPM;
  const ay = nose.y - d.y * M.torsoLen * PPM;

  const st = EV.head.state;
  const col = stateColor(st);

  ctx.setLineDash([4, 4]);
  ctx.lineWidth = st === 0 ? 1.7 : 2.6;
  ctx.strokeStyle = st === 0 ? 'rgba(34,227,154,.9)' : col;
  if (st !== 0) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
  ctx.beginPath(); ctx.arc(ax, ay, tolPx, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.setLineDash([]);

  // 조준선(상하좌우 틱)
  ctx.strokeStyle = st === 0 ? 'rgba(34,227,154,.75)' : col;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (const [ux, uy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.moveTo(ax + ux * (tolPx + 2), ay + uy * (tolPx + 2));
    ctx.lineTo(ax + ux * (tolPx + 7), ay + uy * (tolPx + 7));
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(ax - 3, ay); ctx.lineTo(ax + 3, ay);
  ctx.moveTo(ax, ay - 3); ctx.lineTo(ax, ay + 3);
  ctx.stroke();

  if (headTrail.length > 1) {
    ctx.beginPath();
    ctx.moveTo(headTrail[0].x, headTrail[0].y);
    for (const p of headTrail) ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = st === 0 ? 'rgba(34,227,154,.5)' : 'rgba(255,77,109,.7)';
    ctx.lineWidth = 2; ctx.stroke();
  }

  if (st !== 0) {
    ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.globalAlpha = .85;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(nose.x, nose.y); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function drawLevels() {
  const st = EV.shoulder.state;
  const col = stateColor(st);

  const shY = (PX.lSh.y + PX.rSh.y) / 2;
  const x0 = Math.min(PX.lSh.x, PX.rSh.x), x1 = Math.max(PX.lSh.x, PX.rSh.x);
  ctx.setLineDash([3, 5]);
  ctx.strokeStyle = 'rgba(255,255,255,.32)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x0 - 22, shY); ctx.lineTo(x1 + 22, shY); ctx.stroke();
  ctx.setLineDash([]);

  ctx.lineCap = 'round';
  ctx.lineWidth = st === 0 ? 8 : 12;
  ctx.strokeStyle = col;
  ctx.shadowColor = col; ctx.shadowBlur = st === 0 ? 10 : 20;
  ctx.beginPath(); ctx.moveTo(PX.lSh.x, PX.lSh.y); ctx.lineTo(PX.rSh.x, PX.rSh.y); ctx.stroke();
  ctx.shadowBlur = 0;

  const bad = Math.abs(M.hipTilt) > 4;
  const hcol = bad ? 'rgba(255,176,58,.95)' : 'rgba(120,200,255,.9)';
  const hY = (PX.lHip.y + PX.rHip.y) / 2;
  const hx0 = Math.min(PX.lHip.x, PX.rHip.x), hx1 = Math.max(PX.lHip.x, PX.rHip.x);
  ctx.setLineDash([3, 5]);
  ctx.strokeStyle = 'rgba(255,255,255,.24)';
  ctx.beginPath(); ctx.moveTo(hx0 - 18, hY); ctx.lineTo(hx1 + 18, hY); ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 8; ctx.strokeStyle = hcol;
  ctx.beginPath(); ctx.moveTo(PX.lHip.x, PX.lHip.y); ctx.lineTo(PX.rHip.x, PX.rHip.y); ctx.stroke();
}

function drawStance() {
  const cfg = CLUBS[S.club];
  const a = PX.lAnkle.x < PX.rAnkle.x ? PX.lAnkle : PX.rAnkle;
  const b = PX.lAnkle.x < PX.rAnkle.x ? PX.rAnkle : PX.lAnkle;
  const span = Math.abs(b.x - a.x);
  const y = Math.max(a.y, b.y) + PPM * 0.05;

  const ratio = M.stanceRatio;
  const st = ratio < cfg.stance[0] ? 1 : ratio > cfg.stance[1] ? 1 : 0;
  const col = stateColor(st);

  if (span > 14) {
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.globalAlpha = .9;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y + 4); ctx.lineTo(a.x, y + 8);
    ctx.moveTo(a.x, y); ctx.lineTo(b.x, y);
    ctx.moveTo(b.x, b.y + 4); ctx.lineTo(b.x, y + 8);
    ctx.stroke();
    ctx.globalAlpha = 1;
    tag((a.x + b.x) / 2, y - 7,
      `스탠스 ${Math.round(M.stanceM * 100)}cm · ${ratio.toFixed(2)}배`, 'rgba(4,18,12,.8)',
      { fg: '#CDE6DB', fs: clamp(VW / 50, 9.5, 12), align: 'center' });
  }

  if (S.baseline && typeof S.baseline.stance === 'number') {
    const half = S.baseline.stance * dist2(PX.lSh, PX.rSh) / 2;
    const cx = PX.ankle.x;
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = 'rgba(233,208,138,.8)'; ctx.lineWidth = 1.6;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * half, y - 30); ctx.lineTo(cx + s * half, y + 10); ctx.stroke();
    }
    ctx.setLineDash([]);
  }
}

function drawBody() {
  const spineSt = EV.spine.state, kneeSt = EV.knee.state;
  const shSt = EV.shoulder.state, headSt = EV.head.state;

  const bone = (a, b, color, width, glow) => {
    ctx.lineCap = 'round';
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.shadowBlur = 0;
  };

  const kc = stateColor(kneeSt);
  for (const [h, k, an] of [[PX.lHip, PX.lKnee, PX.lAnkle], [PX.rHip, PX.rKnee, PX.rAnkle]]) {
    bone(h, k, kc, kneeSt === 0 ? 7 : 10, kneeSt === 0 ? 6 : 16);
    bone(k, an, kc, kneeSt === 0 ? 7 : 10, kneeSt === 0 ? 6 : 16);
    bone(an, { x: an.x + (an.x < PX.hip.x ? -1 : 1) * PPM * 0.055, y: an.y + 2 }, 'rgba(200,230,215,.7)', 5, 0);
  }

  for (const [s, e, w] of [[PX.lSh, PX.lEl, PX.lWr], [PX.rSh, PX.rEl, PX.rWr]]) {
    bone(s, e, 'rgba(206,232,219,.85)', 6, 0);
    bone(e, w, 'rgba(206,232,219,.85)', 6, 0);
  }

  const spCol = stateColor(spineSt);
  bone(PX.hip, PX.sh, spCol, spineSt === 0 ? 9 : 14, spineSt === 0 ? 10 : 26);

  const headR = Math.max(9, PPM * 0.085);
  const hCol = stateColor(headSt);
  bone(PX.sh, { x: PX.nose.x, y: PX.nose.y + headR * 0.8 }, 'rgba(220,240,230,.5)', 6, 0);
  ctx.beginPath();
  ctx.arc(PX.nose.x, PX.nose.y, headR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8,26,18,.55)';
  ctx.fill();
  ctx.lineWidth = headSt === 0 ? 3 : 4.5;
  ctx.strokeStyle = hCol;
  ctx.shadowColor = hCol; ctx.shadowBlur = headSt === 0 ? 8 : 16;
  ctx.stroke();
  ctx.shadowBlur = 0;

  const joint = (p, c, r = 4.5) => {
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fillStyle = '#08150F'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = c; ctx.stroke();
  };
  joint(PX.lKnee, stateColor(kneeSt), 5.5);
  joint(PX.rKnee, stateColor(kneeSt), 5.5);
  joint(PX.hip, '#9FE7C8', 5);
  joint(PX.lSh, stateColor(shSt), 5);
  joint(PX.rSh, stateColor(shSt), 5);
  joint(PX.lEl, 'rgba(190,214,202,.75)', 4);
  joint(PX.rEl, 'rgba(190,214,202,.75)', 4);
  joint(PX.lWr, 'rgba(214,236,226,.9)', 4);
  joint(PX.rWr, 'rgba(214,236,226,.9)', 4);
  joint(PX.lAnkle, '#9FE7C8', 4.5);
  joint(PX.rAnkle, '#9FE7C8', 4.5);

  if (latest && latest.demo) {
    const w = mid(PX.lWr, PX.rWr);
    const e = mid(PX.lEl, PX.rEl);
    let dx = w.x - e.x, dy = w.y - e.y;
    const dl = Math.hypot(dx, dy) || 1;
    dx /= dl; dy /= dl;
    let L = PPM * 1.04;
    if (dy > 0.25 && PX.__ground) L = Math.min(L, Math.max(PPM * 0.35, (PX.__ground - 2 - w.y) / dy));
    const tip = { x: w.x + dx * L, y: w.y + dy * L };
    ctx.save();
    ctx.shadowColor = 'rgba(233,208,138,.55)'; ctx.shadowBlur = 10;
    ctx.strokeStyle = '#EAD9A6';
    ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w.x, w.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    ctx.restore();
    // 그립
    ctx.strokeStyle = 'rgba(60,50,30,.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w.x, w.y); ctx.lineTo(w.x + dx * PPM * 0.10, w.y + dy * PPM * 0.10); ctx.stroke();
    // 헤드
    ctx.save();
    ctx.translate(tip.x, tip.y);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.fillStyle = '#E9D08A';
    rr(-4, -8, 20, 16, 5); ctx.fill();
    ctx.fillStyle = 'rgba(20,30,24,.55)';
    rr(-1, -5, 14, 10, 3); ctx.fill();
    ctx.restore();
  }
}

function drawReadouts() {
  const cfg = CLUBS[S.club];
  const { hip, dirSign, screenAngle } = spineGeom();
  const topSafe = S.topSafe || 0;

  /* ---- 척추 각도 호 + 벗어난 부채꼴 ---- */
  if (S.view === 'side') {
    const st = EV.spine.state, col = stateColor(st);
    const R = Math.max(34, PPM * 0.20);
    const a = screenAngle * DEG;

    ctx.beginPath();
    ctx.arc(hip.x, hip.y, R, -Math.PI / 2, -Math.PI / 2 + dirSign * a, dirSign < 0);
    ctx.strokeStyle = col; ctx.lineWidth = st === 0 ? 3 : 5;
    if (st !== 0) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
    ctx.stroke(); ctx.shadowBlur = 0;

    if (st !== 0) {
      const target = clamp(M.spine, cfg.spine[0], cfg.spine[1]);
      const aT = target * DEG;
      const a1 = -Math.PI / 2 + dirSign * aT;
      const a2 = -Math.PI / 2 + dirSign * a;
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.arc(hip.x, hip.y, R, Math.min(a1, a2), Math.max(a1, a2), false);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,77,109,.40)';
      ctx.fill();

      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(34,227,154,.95)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.lineTo(hip.x + dirSign * Math.sin(aT) * R * 1.2, hip.y - Math.cos(aT) * R * 1.2);
      ctx.stroke();
      ctx.setLineDash([]);

      const dir = Math.sign(aT - a);
      const endA = -Math.PI / 2 + dirSign * aT;
      const tip = { x: hip.x + Math.cos(endA) * (R * 0.62), y: hip.y + Math.sin(endA) * (R * 0.62) };
      const tang = { x: -Math.sin(endA) * dirSign * dir, y: Math.cos(endA) * dirSign * dir };
      ctx.fillStyle = 'rgba(255,77,109,.95)';
      ctx.beginPath();
      ctx.moveTo(tip.x + tang.x * 10, tip.y + tang.y * 10);
      ctx.lineTo(tip.x - tang.y * 6 - tang.x * 2, tip.y + tang.x * 6 - tang.y * 2);
      ctx.lineTo(tip.x + tang.y * 6 - tang.x * 2, tip.y - tang.x * 6 - tang.y * 2);
      ctx.closePath(); ctx.fill();
    }

    const showArcLabel = !(VW < 520 && EV.spine.state > 0);
    const midA = a * 0.5;
    const lx = hip.x + dirSign * Math.sin(midA) * (R + 18);
    const ly = hip.y - Math.cos(midA) * (R + 18);
    if (showArcLabel) tag(lx, ly - 9, `${Math.round(M.spine)}°`,
      st === 0 ? 'rgba(34,227,154,.96)' : st === 1 ? 'rgba(255,176,58,.97)' : 'rgba(255,77,109,.97)',
      { align: 'center', fs: clamp(Math.min(VW / 38, VH / 30), 11, 15) });
  }

  /* ---- 무릎 각도 호 ---- */
  const kSt = EV.knee.state, kcol = stateColor(kSt);
  for (const [h, k, an] of [[PX.lHip, PX.lKnee, PX.lAnkle], [PX.rHip, PX.rKnee, PX.rAnkle]]) {
    const a1 = Math.atan2(h.y - k.y, h.x - k.x);
    const a2 = Math.atan2(an.y - k.y, an.x - k.x);
    let d = a2 - a1;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    const R = Math.max(14, PPM * 0.07);
    ctx.beginPath();
    ctx.arc(k.x, k.y, R, a1, a1 + d, d < 0);
    ctx.strokeStyle = kcol; ctx.lineWidth = kSt === 0 ? 2.4 : 4.2;
    ctx.stroke();
  }

  /* ---- 우선순위: 나쁜 순서대로 배지, 나머지는 작은 값표 ---- */
  const kneeX = (PX.lKnee.x + PX.rKnee.x) / 2;
  const kneeY = (PX.lKnee.y + PX.rKnee.y) / 2;
  const shX = (PX.lSh.x + PX.rSh.x) / 2;

  const items = [
    { k: 'spine', st: EV.spine.state, ax: (PX.hip.x + PX.sh.x) / 2, ay: (PX.hip.y + PX.sh.y) / 2,
      title: `척추 ${Math.round(M.spine)}°`, sub: `목표 ${EV.spine.target} · ${EV.spine.fix}`,
      pill: `${Math.round(M.spine)}°`, pillAt: [hip.x + dirSign * 46, hip.y - 46] },
    { k: 'knee', st: kSt, ax: kneeX, ay: kneeY,
      title: `무릎 ${Math.round(M.knee)}°`, sub: `목표 ${EV.knee.target} · ${EV.knee.fix}`,
      pill: `무릎 ${Math.round(M.knee)}°`, pillAt: [kneeX - PPM * 0.05, kneeY] },
    { k: 'shoulder', st: EV.shoulder.state,
      ax: PX.lSh.y < PX.rSh.y ? PX.lSh.x : PX.rSh.x, ay: Math.min(PX.lSh.y, PX.rSh.y),
      title: `어깨 ${Math.abs(M.shoulderTilt).toFixed(1)}°`, sub: `목표 ${EV.shoulder.target} · ${EV.shoulder.fix}`,
      pill: `어깨 ${Math.abs(M.shoulderTilt).toFixed(1)}°`, pillAt: [shX, Math.min(PX.lSh.y, PX.rSh.y) - 28] },
    { k: 'head', st: EV.head.state, ax: PX.nose.x, ay: PX.nose.y,
      title: `머리 ${M.headCm.toFixed(1)}cm`, sub: `목표 ${EV.head.target} · ${EV.head.fix}`,
      pill: `머리 ${M.headPct.toFixed(1)}%`, pillAt: [PX.nose.x, PX.nose.y - Math.max(16, PPM * 0.10)] }
  ];

  const bad = items.filter(i => i.st > 0).sort((a, b) => b.st - a.st);
  const maxBadges = VW < 520 ? 2 : 3;
  const withBadge = new Set(bad.slice(0, maxBadges).map(i => i.k));

  for (const i of items) {
    if (withBadge.has(i.k)) {
      badge(i.ax, i.ay, i.title, i.sub, i.st, topSafe);
    } else if (!(i.k === 'spine' && S.view === 'side')) {   // 측면은 호에 각도가 이미 찍힘
      const c = i.st === 0 ? 'rgba(34,227,154,.93)' : i.st === 1 ? 'rgba(255,176,58,.95)' : 'rgba(255,77,109,.95)';
      tag(i.pillAt[0], i.pillAt[1], i.pill, c,
        { align: 'center', fs: clamp(Math.min(VW / 44, VH / 34), 9.5, 12.5) });
    }
  }

  headTrail.push({ x: PX.nose.x, y: PX.nose.y, t: performance.now() });
  while (headTrail.length && performance.now() - headTrail[0].t > 1400) headTrail.shift();
}

/* ============================================================
   UI
   ============================================================ */
function setText(id, v) { const el = $(id); if (el && el.textContent !== v) el.textContent = v; }

function updateUI() {
  if (!EV || !M) return;
  if (S.mode === 'idle') return;      // 시작 전에는 카드 값을 비워 둔다
  const cfg = CLUBS[S.club];

  $('v-spine').innerHTML = Math.round(M.spine) + '<span>°</span>';
  setText('t-spine', `목표 ${cfg.spine[0]}~${cfg.spine[1]}°`);
  setText('f-spine', EV.spine.fix);

  $('v-knee').innerHTML = Math.round(M.knee) + '<span>°</span>';
  setText('t-knee', `목표 ${cfg.knee[0]}~${cfg.knee[1]}°`);
  setText('f-knee', EV.knee.fix);

  $('v-shoulder').innerHTML = Math.abs(M.shoulderTilt).toFixed(1) + '<span>°</span>';
  setText('t-shoulder', `목표 0~${cfg.shoulder[1]}°`);
  setText('f-shoulder', EV.shoulder.fix);

  $('v-head').innerHTML = M.headPct.toFixed(1) + '<span>%</span>';
  setText('t-head', `목표 ${cfg.head}% 이내`);
  setText('f-head', EV.head.fix);

  for (const k of ['spine', 'knee', 'shoulder', 'head']) {
    const card = document.querySelector(`.card[data-metric="${k}"]`);
    const ns = stateName(EV[k].state);
    if (card && card.dataset.s !== ns) card.dataset.s = ns;
  }

  const ratio = M.stanceRatio, [slo, shi] = cfg.stance;
  const sSt = ratio < slo ? (ratio < slo * 0.88 ? 2 : 1) : ratio > shi ? (ratio > shi * 1.12 ? 2 : 1) : 0;
  const strip = $('stanceStrip');
  strip.dataset.s = stateName(sSt);
  setText('stanceVal', `${Math.round(M.stanceM * 100)}cm · ${ratio.toFixed(2)}배`);
  const bar = $('stanceBar');
  const loPct = clamp((slo - 0.5) / 1.1, 0, 1) * 100;
  const wPct = clamp((shi - slo) / 1.1, 6, 100) * 100 / 100;
  bar.style.left = loPct + '%';
  bar.style.width = Math.max(6, wPct) + '%';
  setText('stanceTag', `목표 ${slo}~${shi}배`);

  const order = ['spine', 'knee', 'shoulder', 'head'].sort((a, b) => EV[b].state - EV[a].state);
  const worst = order[0], st = EV[worst].state;
  const coach = $('coach');
  let text, sub, icon = '🏌️';

  if (st === 0) {
    text = pick(COACH.good);
    sub = `${cfg.label} 기준 · ${cfg.hint}`;
    coach.dataset.s = 'ok';
  } else {
    const key = {
      spine: M.spine < cfg.spine[0] ? 'spineLow' : 'spineHigh',
      knee: M.knee < cfg.knee[0] ? 'kneeLow' : 'kneeHigh',
      shoulder: 'shoulder', head: 'head'
    }[worst];
    const arr = COACH[key];
    text = arr[Math.floor(performance.now() / 6200) % arr.length];
    sub = `지금 ${worst === 'head' ? M.headPct.toFixed(1) + '%' : Math.round(EV[worst].v) + '°'} · ${EV[worst].fix}`;
    icon = worst === 'head' ? '🙅' : worst === 'spine' ? '🧍' : worst === 'knee' ? '🦵' : '📐';
    coach.dataset.s = st === 2 ? 'bad' : 'warn';
  }
  setText('coachText', text);
  setText('coachSub', sub);
  setText('coachIcon', icon);

  setText('phaseChip', M.phase);
  $('phaseChip').classList.toggle('hot', M.phase === '백스윙');

  maybeSpeak(text, st, worst);
}

let lastSpoken = { t: 0, key: '' };
function maybeSpeak(text, st, worst) {
  if (!S.voice || S.mode === 'idle') return;
  const key = st === 0 ? 'ok' : worst;
  const now = performance.now();
  if (key === lastSpoken.key && now - lastSpoken.t < 12000) return;
  if (now - lastSpoken.t < 7000) return;
  lastSpoken = { t: now, key };
  speak(text);
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR'; u.rate = 1.04; u.pitch = 1.0;
    window.speechSynthesis.speak(u);
  } catch (e) { }
}

/* ============================================================
   엔진
   ============================================================ */
function setEngine(st, text) {
  S.engine = st;
  $('engine').dataset.s = st;
  setText('engineText', text);
}

async function ensureEngine() {
  if (S.engine === 'ready' || S.engine === 'loading') return;
  setEngine('loading', 'AI 엔진 준비 중');
  try {
    const mod = await import('./vendor/vision_bundle.mjs');
    const fileset = await mod.FilesetResolver.forVisionTasks('./vendor/wasm');
    const opts = {
      baseOptions: { modelAssetPath: './vendor/models/pose_landmarker_lite.task', delegate: 'GPU' },
      runningMode: 'VIDEO',
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    };
    try {
      poseLandmarker = await mod.PoseLandmarker.createFromOptions(fileset, opts);
    } catch (e) {
      opts.baseOptions.delegate = 'CPU';
      poseLandmarker = await mod.PoseLandmarker.createFromOptions(fileset, opts);
    }
    setEngine('ready', 'AI 엔진 준비 완료');
  } catch (e) {
    console.error('[golf] engine', e);
    setEngine('err', '엔진 로드 실패');
    toast('AI 엔진을 불러오지 못했어요. 데모 모드는 그대로 쓸 수 있어요.', true);
  }
}

/* ============================================================
   카메라
   ============================================================ */
function stopStream() {
  if (video.srcObject) {
    video.srcObject.getTracks().forEach(t => t.stop());
    video.srcObject = null;
  }
  stage.classList.remove('live');
}

async function refreshCameraSelect(activeId) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  let cams = [];
  try {
    cams = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
  } catch (e) { return; }

  const wrap = $('camWrap'), sel = $('camSelect');
  if (!cams.length) { wrap.hidden = true; return; }

  sel.innerHTML = '';
  const base = document.createElement('option');
  base.value = '';
  base.textContent = '기본 카메라 (전면/후면 자동)';
  sel.appendChild(base);
  cams.forEach((c, i) => {
    const o = document.createElement('option');
    o.value = c.deviceId;
    o.textContent = c.label || `카메라 ${i + 1}`;
    sel.appendChild(o);
  });
  const active = cams.find(c => c.deviceId === activeId);
  sel.value = active ? active.deviceId : '';

  const named = cams.some(c => !!c.label);
  wrap.hidden = !(cams.length > 1 || named);
}

async function startCamera(deviceId) {
  stopStream();
  resetPose();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    toast('이 브라우저는 카메라를 지원하지 않아요. 데모로 확인해 주세요.', true);
    return;
  }
  const videoConstraints = deviceId
    ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
    : { facingMode: S.facing, width: { ideal: 1280 }, height: { ideal: 720 } };

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: videoConstraints });
    video.srcObject = stream;
    S.deviceId = deviceId || '';
    await video.play().catch(() => { });
    stage.classList.add('live');
    S.mode = 'camera';
    $('idleCard').classList.add('hide');
    setModeChip();
    $('startLabel').textContent = '카메라 끄기';
    $('startBtn2').classList.add('stop');
    $('flipBtn').hidden = !!deviceId;
    $('demoBtn').setAttribute('aria-pressed', 'false');

    const track = stream.getVideoTracks()[0];
    const st = track && track.getSettings ? track.getSettings() : {};
    await refreshCameraSelect(st.deviceId || deviceId || '');
    savePrefs();
    ensureEngine();
  } catch (err) {
    const name = err && err.name;
    if (name === 'OverconstrainedError' && (deviceId || S.deviceId)) {
      S.deviceId = '';
      toast('저장해 둔 카메라를 찾지 못해 기본 카메라로 켜요.');
      return startCamera('');
    }
    const msg = name === 'NotAllowedError' ? '카메라 권한이 필요해요. 주소창 왼쪽 카메라 아이콘에서 "허용"을 눌러 주세요.'
      : name === 'NotFoundError' ? '카메라를 찾지 못했어요. USB 웹캠이 꽂혀 있는지 확인해 주세요.'
        : name === 'NotReadableError' ? '다른 앱이 카메라를 쓰고 있어요. 줌·화상회의를 끄고 다시 시도해 주세요.'
          : name === 'OverconstrainedError' ? '선택한 카메라를 열 수 없어요. 다른 카메라를 골라 주세요.'
            : '카메라를 열지 못했어요. 데모 모드로 먼저 확인해 보세요.';
    toast(msg, true);
    stopCamera();
  }
}

function stopCamera() {
  stopStream();
  if (S.mode === 'camera') S.mode = 'idle';
  $('startLabel').textContent = '카메라 시작';
  $('startBtn2').classList.remove('stop');
  $('flipBtn').hidden = true;
  setModeChip();
  if (S.mode === 'idle') $('idleCard').classList.remove('hide');
  resetPose();
}

/* ============================================================
   모드
   ============================================================ */
function resetPose() {
  latest = null; M = null; EV = null; ema = null; PX = {};
  prevHeadLocal = null; headTrail.length = 0; lastVideoTime = -1;
  headAnchor = baselineHead();
}

function setModeChip() {
  const chip = $('modeChip');
  if (S.mode === 'demo') {
    chip.hidden = false; chip.textContent = '데모 모드'; chip.className = 'chip good';
  } else if (S.mode === 'camera') {
    chip.hidden = false; chip.textContent = 'LIVE · 실시간'; chip.className = 'chip';
  } else {
    chip.hidden = true;
  }
}

function startDemo(showToast = true) {
  stopStream();
  resetPose();
  S.mode = 'demo';
  $('idleCard').classList.add('hide');
  setModeChip();
  $('startLabel').textContent = '카메라 시작';
  $('startBtn2').classList.remove('stop');
  $('flipBtn').hidden = true;
  $('demoBtn').setAttribute('aria-pressed', 'true');
  if (showToast) toast('데모 모드 · 틀린 자세 → 교정 장면도 보여 드려요');
  setTimeout(() => { if (S.engine === 'idle') ensureEngine(); }, 800);
}

/* ============================================================
   내 기준 잡기
   ============================================================ */
async function captureBaseline() {
  if (S.mode === 'idle') { toast('먼저 카메라를 켜거나 데모를 실행해 주세요.', true); return; }
  if (!M) { toast('자세를 인식하지 못했어요. 전신이 보이게 해 주세요.', true); return; }

  S.cal = { spine: [], knee: [], stance: [], tilt: [], head: [] };
  const cd = $('countdown');
  cd.classList.add('on');
  for (let i = 3; i >= 1; i--) {
    $('cdNum').textContent = String(i);
    $('cdNum').style.animation = 'none';
    void $('cdNum').offsetWidth;
    $('cdNum').style.animation = '';
    await sleep(900);
  }
  const cal = S.cal;
  S.cal = null;
  cd.classList.remove('on');

  if (!cal || cal.spine.length < 4) {
    toast('자세를 충분히 읽지 못했어요. 다시 시도해 주세요.', true);
    return;
  }
  const headNow = med3(cal.head);
  const base = {
    spine: med(cal.spine), knee: med(cal.knee),
    stance: med(cal.stance), tilt: med(cal.tilt),
    headLocal: headNow,
    headByView: Object.assign({}, (S.baseline && S.baseline.headByView) || {}, { [S.view]: headNow }),
    at: Date.now()
  };
  S.baseline = base;
  headAnchor = base.headLocal;
  try { localStorage.setItem('golf.baseline.v1', JSON.stringify(base)); } catch (e) { }

  toast(`내 기준 저장 · 척추 ${base.spine.toFixed(0)}° · 스탠스 ${base.stance.toFixed(2)}배 · 머리 고정 원 고정`);
  if (S.voice) speak('내 기준을 저장했어요. 이 자세를 기억할게요.');
}

function captureSample() {
  if (!S.cal || !M) return;
  S.cal.spine.push(M.spine);
  S.cal.knee.push(M.knee);
  S.cal.stance.push(M.stanceRatio);
  S.cal.tilt.push(M.shoulderTilt);
  S.cal.head.push({ ...M.headLocal });
}
function med3(arr) {
  if (!arr.length) return { x: 0, y: 0, z: 0 };
  const f = k => med(arr.map(a => a[k]));
  return { x: f('x'), y: f('y'), z: f('z') };
}

/* ============================================================
   작은 UI
   ============================================================ */
let toastT = 0;
function toast(msg, err = false) {
  if (!msg) return;
  const el = $('toast');
  el.textContent = msg;
  el.classList.toggle('err', err);
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), 4000);
}

let wakeLock = null;
async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLock) wakeLock = await navigator.wakeLock.request('screen');
  } catch (e) { }
}

function savePrefs() {
  try { localStorage.setItem('golf.prefs.v1', JSON.stringify({ voice: S.voice, club: S.club, deviceId: S.deviceId })); } catch (e) { }
}
function loadPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem('golf.prefs.v1') || '{}');
    if (typeof p.voice === 'boolean') {
      S.voice = p.voice;
      [$('voiceBtn'), $('voiceBtn2')].forEach(b => b.setAttribute('aria-pressed', String(S.voice)));
    }
    if (p.club && CLUBS[p.club]) {
      S.club = p.club;
      [...$('clubTabs').querySelectorAll('button')].forEach(x => x.setAttribute('aria-pressed', String(x.dataset.club === S.club)));
    }
    if (p.deviceId) S.deviceId = p.deviceId;
    const b = JSON.parse(localStorage.getItem('golf.baseline.v1') || 'null');
    if (b && typeof b.spine === 'number' && (b.headLocal || b.headByView)) { S.baseline = b; headAnchor = baselineHead(); }
  } catch (e) { }
}

/* ============================================================
   캔버스 크기
   ============================================================ */
function resize() {
  const r = cv.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  VW = Math.max(1, r.width);
  VH = Math.max(1, r.height);
  cv.width = Math.round(VW * dpr);
  cv.height = Math.round(VH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const bar = $('stagebar');
  if (bar) {
    const br = bar.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    S.topSafe = Math.max(0, br.bottom - sr.top) + 10;
  } else S.topSafe = 0;
}
window.addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);

/* ============================================================
   이벤트
   ============================================================ */
$('clubTabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-club]');
  if (!b) return;
  S.club = b.dataset.club;
  [...$('clubTabs').querySelectorAll('button')].forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const cfg = CLUBS[S.club];
  savePrefs();
  toast(`${cfg.label} · 척추 ${cfg.spine[0]}~${cfg.spine[1]}° · 무릎 ${cfg.knee[0]}~${cfg.knee[1]}°`);
});

$('viewBtn').addEventListener('click', () => {
  S.view = S.view === 'side' ? 'front' : 'side';
  $('viewLabel').textContent = S.view === 'side' ? '측면' : '정면';
  $('viewBtn').setAttribute('aria-pressed', String(S.view === 'front'));
  toast(S.view === 'side' ? '측면 시점 · 척추 각도를 봐요' : '정면 시점 · 어깨 수평과 스탠스를 봐요');
  resetPose();
});

$('mirrorBtn').addEventListener('click', () => {
  S.mirror = !S.mirror;
  stage.classList.toggle('mirror', S.mirror);
  $('mirrorBtn').setAttribute('aria-pressed', String(S.mirror));
});

function toggleVoice() {
  S.voice = !S.voice;
  [$('voiceBtn'), $('voiceBtn2')].forEach(b => b.setAttribute('aria-pressed', String(S.voice)));
  if (!S.voice && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  toast(S.voice ? '음성 안내 켬' : '음성 안내 끔');
  savePrefs();
}
$('voiceBtn').addEventListener('click', toggleVoice);
$('voiceBtn2').addEventListener('click', toggleVoice);

$('flipBtn').addEventListener('click', async () => {
  S.facing = S.facing === 'user' ? 'environment' : 'user';
  await startCamera('');
});

$('startBtn').addEventListener('click', () => startCamera(S.deviceId || ''));
$('startBtn2').addEventListener('click', () => {
  if (S.mode === 'camera') stopCamera();
  else startCamera(S.deviceId || '');
});
$('demoBtn').addEventListener('click', () => {
  if (S.mode === 'demo') {
    S.mode = 'idle'; resetPose(); showIdleIfIdle(); setModeChip();
    $('demoBtn').setAttribute('aria-pressed', 'false');
  } else startDemo();
});
$('demoBtn2').addEventListener('click', () => startDemo());

$('camSelect').addEventListener('change', async e => {
  const id = e.target.value;
  await startCamera(id);
  requestWakeLock();
});

$('baselineBtn').addEventListener('click', captureBaseline);
$('resetBtn').addEventListener('click', () => {
  S.baseline = null;
  try { localStorage.removeItem('golf.baseline.v1'); } catch (e) { }
  headAnchor = null;
  stopCamera();
  S.mode = 'idle';
  resetCards();
  $('demoBtn').setAttribute('aria-pressed', 'false');
  $('idleCard').classList.remove('hide');
  setModeChip();
  toast('초기화했어요. 내 기준도 지웠어요.');
});

if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
  navigator.mediaDevices.addEventListener('devicechange', () => refreshCameraSelect(S.deviceId));
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && 'speechSynthesis' in window) window.speechSynthesis.cancel();
});

function resetCards() {
  for (const k of ['spine', 'knee', 'shoulder', 'head']) {
    const card = document.querySelector(`.card[data-metric="${k}"]`);
    if (card) card.dataset.s = 'na';
    const unit = k === 'head' ? '%' : '°';
    const v = $('v-' + k); if (v) v.innerHTML = `–<span>${unit}</span>`;
    const f = $('f-' + k); if (f) f.textContent = '측정 전';
  }
  $('coach').dataset.s = 'ok';
  setText('coachText', '준비되면 카메라를 켜 주세요.');
  setText('coachSub', '측면에 폰을 세우면 척추 각도를 가장 정확하게 볼 수 있어요.');
  setText('coachIcon', '🏌️');
}

function showIdleIfIdle() { if (S.mode === 'idle') $('idleCard').classList.remove('hide'); }

/* ============================================================
   시작
   ============================================================ */
loadPrefs();
resize();
requestAnimationFrame(frame);

// 진단용 (콘솔 확인용, 동작에 영향 없음)
window.__golf = {
  S,
  get M() { return M; }, get EV() { return EV; }, get engine() { return S.engine; },
  get PX() { return PX; }, get kp() { return latest && latest.kp3; },
  get view() { return { VW, VH, PPM }; }
};
