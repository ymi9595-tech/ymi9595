/* =============================================================
   data.js — 대지·용도지역·용도별 기준값
   근거: 안성시 도시계획 조례 §55①(건폐율)·§60①(용적률) [시행 2026.4.10, 조례 제2234호]
         국토의 계획 및 이용에 관한 법률 §77·§78, 시행령 §84①·§85①
         주차장법 §19③, 시행령 §6① [별표1] (개정 2026.8.25)
         안성시 주차장 설치 및 관리조례 [별표4]
   ------------------------------------------------------------- */
'use strict';

const LAW_LINKS = {
  plan: 'https://www.law.go.kr/법령/국토의계획및이용에관한법률',
  planDecree: 'https://www.law.go.kr/법령/국토의계획및이용에관한법률시행령',
  build: 'https://www.law.go.kr/법령/건축법',
  buildDecree: 'https://www.law.go.kr/법령/건축법시행령',
  parking: 'https://www.law.go.kr/법령/주차장법',
  parkingDecree: 'https://www.law.go.kr/법령/주차장법시행령',
  ansungOrdin: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2121099',
  ansungParking: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2115243',
  elis: 'https://www.elis.go.kr/',
  buildingLedger: 'https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A09003&CappBizCD=15000000259',
  vworld: 'https://www.vworld.kr/'
};

/* 용도지역 — cov/far: 안성시 도시계획 조례 값, lawCov/lawFar: 법령(시행령) 상한 */
const ZONES = [
  { id:'j1',  g:'주거지역', name:'제1종전용주거지역', short:'1종전용', cov:50, far:100,  lawCov:50, lawFar:100,  use:'주택(단독·공동)', note:'저층 단독 위주. 근린생활은 제한적.' },
  { id:'j2',  g:'주거지역', name:'제2종전용주거지역', short:'2종전용', cov:50, far:150,  lawCov:50, lawFar:150,  use:'주택(단독·공동)', note:'중층 주거. 상가는 거의 불가.' },
  { id:'j3',  g:'주거지역', name:'제1종일반주거지역', short:'1종일반', cov:60, far:200,  lawCov:60, lawFar:200,  use:'주택·일부 근생', note:'저층 주거 + 동네 상가.' },
  { id:'j4',  g:'주거지역', name:'제2종일반주거지역', short:'2종일반', cov:60, far:250,  lawCov:60, lawFar:250,  use:'주택·근린생활', note:'중층 주거 + 상가주택에 가장 흔한 지역.' },
  { id:'j5',  g:'주거지역', name:'제3종일반주거지역', short:'3종일반', cov:50, far:300,  lawCov:50, lawFar:300,  use:'중·고층 주거', note:'고층 아파트·주상복합.' },
  { id:'jr',  g:'주거지역', name:'준주거지역', short:'준주거', cov:70, far:500,  lawCov:70, lawFar:500,  use:'주거+상업 복합', note:'상업 기능을 섞을 수 있는 주거지.' },
  { id:'c1',  g:'상업지역', name:'중심상업지역', short:'중심상업', cov:90, far:1500, lawCov:90, lawFar:1500, use:'상업 전반', note:'도심 핵심. 고층 오피스·판매시설.' },
  { id:'c2',  g:'상업지역', name:'일반상업지역', short:'일반상업', cov:80, far:1300, lawCov:80, lawFar:1300, use:'상업 전반', note:'간선도로변 상업.' },
  { id:'c3',  g:'상업지역', name:'근린상업지역', short:'근린상업', cov:70, far:900,  lawCov:70, lawFar:900,  use:'생활 상업', note:'동네 상가 중심.' },
  { id:'c4',  g:'상업지역', name:'유통상업지역', short:'유통상업', cov:80, far:1100, lawCov:80, lawFar:1100, use:'유통·판매', note:'물류·판매 단지형.' },
  { id:'i1',  g:'공업지역', name:'전용공업지역', short:'전용공업', cov:70, far:300,  lawCov:70, lawFar:300,  use:'공장 전용', note:'공해성 공장 위주.' },
  { id:'i2',  g:'공업지역', name:'일반공업지역', short:'일반공업', cov:70, far:350,  lawCov:70, lawFar:350,  use:'공장·창고', note:'일반 제조업.' },
  { id:'i3',  g:'공업지역', name:'준공업지역', short:'준공업', cov:70, far:400,  lawCov:70, lawFar:400,  use:'공업+주거 일부', note:'도시형 공업, 일부 주거 허용.' },
  { id:'g1',  g:'녹지지역', name:'보전녹지지역', short:'보전녹지', cov:20, far:80,  lawCov:20, lawFar:80,  use:'극히 제한', note:'건축 거의 불가.' },
  { id:'g2',  g:'녹지지역', name:'생산녹지지역', short:'생산녹지', cov:20, far:100, lawCov:20, lawFar:100, use:'농업·제한적 건축', note:'농업 기능 유지.' },
  { id:'g3',  g:'녹지지역', name:'자연녹지지역', short:'자연녹지', cov:20, far:100, lawCov:20, lawFar:100, use:'단독주택·창고 등', note:'안성 외곽에 많음. 4층 이하.' },
  { id:'m1',  g:'관리지역', name:'보전관리지역', short:'보전관리', cov:20, far:80,  lawCov:20, lawFar:80,  use:'단독주택만', note:'공동주택 불가. 4층 이하.' },
  { id:'m2',  g:'관리지역', name:'생산관리지역', short:'생산관리', cov:20, far:80,  lawCov:20, lawFar:80,  use:'단독·일부 공동주택', note:'아파트 제외. 4층 이하.' },
  { id:'m3',  g:'관리지역', name:'계획관리지역', short:'계획관리', cov:40, far:100, lawCov:40, lawFar:100, use:'제한적 개발', note:'성장관리계획 수립 시 용적률 125%까지.' },
  { id:'a1',  g:'농림·자연', name:'농림지역', short:'농림', cov:20, far:80,  lawCov:20, lawFar:100, use:'농어가주택 등', note:'1,000㎡ 미만 단독주택만 가능.' },
  { id:'a2',  g:'농림·자연', name:'자연환경보전지역', short:'자연환경', cov:20, far:80, lawCov:20, lawFar:100, use:'극히 제한', note:'농어가주택 외 사실상 불가.' }
];
const ZMAP = Object.fromEntries(ZONES.map(z => [z.id, z]));
const RESIDENTIAL_ZONES = ['j1','j2','j3','j4','j5','jr'];

/* 건축물 용도 — 공사비/임대료/전용률 기본값 (2026 안성·평택권 추정, 수정 가능) */
const USES = {
  neigh1: { name:'제1종 근린생활시설', short:'1종 근생', cost:2800000, rent:26000, eff:.68, floorH:3.8, park:'neigh',  parkPer:200, legal:'제1종 근린생활시설' },
  neigh2: { name:'제2종 근린생활시설', short:'2종 근생', cost:2900000, rent:28000, eff:.66, floorH:3.8, park:'neigh',  parkPer:200, legal:'제2종 근린생활시설' },
  retail: { name:'판매시설(상점)',      short:'판매',    cost:3000000, rent:42000, eff:.68, floorH:4.0, park:'retail', parkPer:150, legal:'판매시설' },
  house:  { name:'단독주택',            short:'단독주택', cost:2600000, rent:11000, eff:.82, floorH:3.0, park:'house',  parkPer:100, legal:'단독주택' },
  villa:  { name:'다세대·연립주택',      short:'다세대',   cost:2400000, rent:13000, eff:.74, floorH:2.9, park:'unit',   parkPer:1,   legal:'공동주택' },
  officetel:{name:'오피스텔',           short:'오피스텔', cost:2700000, rent:19000, eff:.62, floorH:3.0, park:'unit',   parkPer:1,   legal:'오피스텔' },
  office: { name:'업무시설(사무실)',     short:'사무실',   cost:3000000, rent:22000, eff:.63, floorH:3.6, park:'retail', parkPer:150, legal:'업무시설' },
  stay:   { name:'숙박시설',            short:'숙박',    cost:3200000, rent:32000, eff:.58, floorH:3.2, park:'neigh',  parkPer:200, legal:'숙박시설' },
  culture:{ name:'문화·집회시설',        short:'문화',    cost:3100000, rent:20000, eff:.62, floorH:4.0, park:'retail', parkPer:150, legal:'문화 및 집회시설' },
  warehouse:{name:'창고시설',           short:'창고',    cost:1100000, rent:8000,  eff:.93, floorH:6.0, park:'warehouse', parkPer:400, legal:'창고시설' },
  factory:{ name:'공장(일반)',          short:'공장',    cost:1500000, rent:7500,  eff:.90, floorH:6.0, park:'factory', parkPer:350, legal:'공장' },
  parking:{ name:'주차장(부속)',        short:'주차장',  cost:1200000, rent:0,     eff:1.0, floorH:3.2, park:'none',  parkPer:0,   legal:'주차전용건축물' },
  empty:  { name:'비움(필로티·공용)',   short:'필로티',  cost:1400000, rent:0,     eff:1.0, floorH:3.6, park:'none',  parkPer:0,   legal:'-' }
};

/* 부설주차장 기준 — 주차장법 시행령 별표1 (2026.8.25 개정) */
const PARK_RULES = {
  amuse:     { label:'위락시설',                          per:100, src:'시행령 별표1 ①' },
  retail:    { label:'판매·업무·문화·의료·운수·종교',      per:150, src:'시행령 별표1 ②' },
  neigh:     { label:'1·2종 근린생활·숙박',               per:200, src:'시행령 별표1 ③ · 안성시 조례 별표4 동일' },
  house:     { label:'단독주택(다가구 제외)',              per:100, src:'시행령 별표1 ④ · 안성시 조례 별표4' },
  unit:      { label:'공동주택·다가구·오피스텔',            per:0,   src:'시행령 별표1 ⑤ · 세대당 기준(주택건설기준 §27)' },
  factory:   { label:'공장·수련·발전시설',                 per:350, src:'시행령 별표1 ⑦' },
  warehouse: { label:'창고시설',                          per:400, src:'시행령 별표1 ⑧' },
  other:     { label:'그 밖의 건축물',                     per:300, src:'시행령 별표1 ⑩' },
  none:      { label:'주차 대상 아님',                     per:0,   src:'-' }
};

/* AI 기획설계 — 프로그램 라이브러리 (실 이름·면적·요구사항) */
const PROGRAM_LIB = {
  shops:   [{k:'cafe', label:'카페·휴게음식점', min:45, pref:70}, {k:'store', label:'편의점·소매', min:30, pref:45}, {k:'salon', label:'미용실', min:35, pref:50}, {k:'clinic', label:'의원·약국', min:50, pref:80}, {k:'academy', label:'학원·교습소', min:60, pref:100}, {k:'office', label:'사무실', min:40, pref:70}],
  house:   [{k:'living', label:'거실', min:22, pref:30}, {k:'bed', label:'침실', min:10, pref:14}, {k:'kitchen', label:'주방', min:8, pref:11}, {k:'bath', label:'욕실', min:4, pref:6}, {k:'utility', label:'세탁·다용도', min:3, pref:5}, {k:'parking', label:'주차', min:26, pref:30}],
  villa:   [{k:'room', label:'원룸', min:20, pref:26}, {k:'onehalf', label:'1.5룸', min:28, pref:34}, {k:'stairs', label:'계단·복도', min:12, pref:16}, {k:'bike', label:'자전거·창고', min:6, pref:10}],
  office:  [{k:'open', label:'오픈 오피스', min:80, pref:140}, {k:'meet', label:'회의실', min:12, pref:20}, {k:'chief', label:'대표실', min:12, pref:18}, {k:'pantry', label:'탕비실', min:6, pref:9}, {k:'server', label:'전산실', min:4, pref:6}],
  stay:    [{k:'guest', label:'객실(2인)', min:18, pref:24}, {k:'lobby', label:'로비·리셉션', min:15, pref:25}, {k:'bath', label:'욕실', min:4, pref:6}, {k:'laundry', label:'세탁·린넨', min:6, pref:9}]
};

/* 법규 체크 항목 */
const LEGAL_ITEMS = [
  { id:'cov',  title:'건폐율 한도',            basis:'국토계획법 §77 · 시행령 §84 · 안성시 도시계획 조례 §55', link:'ansungOrdin' },
  { id:'far',  title:'용적률 한도',            basis:'국토계획법 §78 · 시행령 §85 · 안성시 도시계획 조례 §60', link:'ansungOrdin' },
  { id:'sun',  title:'정북 일조 이격',         basis:'건축법 §61 · 시행령 §86', link:'buildDecree' },
  { id:'road', title:'도로 접면 · 4m 도로',    basis:'건축법 §44 · §45', link:'build' },
  { id:'line', title:'대지 안의 공지',         basis:'건축법 §58', link:'build' },
  { id:'slope',title:'도로사선 · 가로구역 높이', basis:'건축법 §60 (도로사선은 2015년 폐지)', link:'build' },
  { id:'land', title:'조경면적',               basis:'건축법 §42 · 시행령 §27(대지면적의 15% 범위에서 조례)', link:'buildDecree' },
  { id:'park', title:'부설주차장',             basis:'주차장법 §19 · 시행령 §6 · 안성시 주차장 조례 별표4', link:'parkingDecree' },
  { id:'energy', title:'에너지절약계획서',     basis:'에너지이용합리화법 시행규칙 · 건축허가 500㎡ 이상', link:'build' },
  { id:'lift', title:'승강기 설치',            basis:'건축법 §64 (6층 이상)', link:'build' },
  { id:'fire', title:'소방시설 · 피난',        basis:'소방시설법 §2 · 건축법 §49', link:'build' },
  { id:'barrier', title:'장애인 편의시설',      basis:'편의증진법 §7 · 시행령 별표1', link:'build' }
];

/* 기본 가정값 */
const DEFAULTS = {
  floorH: 3.3,
  landMult: 1.8,
  acqRate: 4.6,
  vacancy: 5,
  opex: 15,
  ltv: 60,
  loanRate: 4.5,
  designFee: 7,      // 공사비 대비 %
  permitFee: 1.5,    // 공사비 대비 %
  contingency: 5,    // 공사비+설계+인허가 대비 %
  basementCostRatio: .85,
  parkingAreaPerCar: 33,
  landscapeRatio: 15
};
