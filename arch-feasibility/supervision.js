/* =====================================================================
   📋 시방·감리·준공 탭
   이륙건축사 《감리·준공 서류, 노트북 3개로 끝까지》 실습 흐름 기반
     1) 특기 시방서 초안 생성기 (공종별 기준표 + [확인 필요])
     2) 시공 중 감리 일지 · 사진 대지 · 시정 지시서
     3) 준공 감리 완료 보고서 & 홍보 쇼츠 콘티
   · 사업성 탭의 주소·대지면적·용도·구조를 DOM에서 읽어 자동으로 채웁니다.
   · 사진은 브라우저 안에서만(로컬) 처리하고 서버로 보내지 않습니다.
   · 원칙: 소스에 없는 항목은 '확인 필요'로 비우고, 사진만으로 '적합' 판정을 내리지 않습니다.
   ===================================================================== */
(function () {
  "use strict";

  const K_DOCS = "archfu_sv_docs_v1";
  const K_PHOTOS = "archfu_sv_photos_v1";
  const MARK = "[[NEED]]";           // 본문 안의 '확인 필요' 자리표시자
  const NEED_TXT = "[확인 필요]";

  const $ = (id) => document.getElementById(id);
  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = (s) => String(s == null ? "" : s).split(MARK).join(NEED_TXT);
  const toast = (m) => {
    const el = $("toast"); if (!el) return;
    el.textContent = m; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 2400);
  };
  const nf = (n) => (isFinite(n) ? Number(n).toLocaleString("ko-KR", { maximumFractionDigits: 1 }) : "");
  const pad2 = (n) => String(n).padStart(2, "0");
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
  const dateText = (s) => { if (!s) return ""; const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? `${m[1]}. ${m[2]}. ${m[3]}.` : s; };
  const dateCompact = (s) => String(s || "").replace(/-/g, "");

  /* ==================================================================
     1. 공종별 시방 기준 데이터
     ================================================================== */
  const SPEC_KINDS = [
    {
      id: "temp", name: "가설공사", icon: "🏗️",
      rows: [
        { i: "가설울타리", s: "높이 1.8m 이상, 외부면 마감재 마감, 도로변은 시선 차단 구조", h: "설치 전·후 사진, 높이 실측", n: 1, m: "지자체 조례·주변 여건 확인" },
        { i: "가설전기", s: "누전차단기·접지 시공, 분전반 잠금, 임시 배선 보호관 사용", h: "설치 사진, 전기 점검일지", n: 0, m: "" },
        { i: "안전통로·가설계단", s: "통로 폭 0.9m 이상, 미끄럼 방지, 안전난간 설치", h: "설치 후 사진", n: 1, m: "현장 조건에 따라 조정" },
        { i: "비계·작업발판", s: "벽연결재 고정, 작업발판 틈 3cm 이하, 안전난간 0.9m 이상", h: "설치 후 점검표·사진", n: 0, m: "" },
        { i: "양중기·장비", s: "검사증 유효, 작업반경 출입 통제, 신호수 배치", h: "장비 검사증 사본", n: 0, m: "" },
        { i: "현장 안전·환경", s: "안전모·안전대 착용, 비산먼지 덮개, 작업시간 준수, 폐기물 분리", h: "일일 안전점검 기록", n: 1, m: "지자체 환경 기준 확인" }
      ]
    },
    {
      id: "earth", name: "토공사", icon: "⛏️",
      rows: [
        { i: "터파기", s: "설계 저면까지 굴착, 작업 여유폭 확보(통상 0.6m 이상)", h: "저면 표고 측량, 사진", n: 1, m: "여유폭은 설계·현장 조건 확인" },
        { i: "지반 확인", s: "설계 지지력과 실제 지반 일치 여부 확인, 이상 시 구조기술사 협의", h: "저면 육안 확인·지질조사 결과", n: 1, m: "지반 이상 시 타설 전 협의" },
        { i: "되메우기", s: "양질토 사용, 30cm 이내 층별 다짐, 다짐도 설계 기준 이상", h: "다짐 시험 성적서", n: 1, m: "다짐도 기준 확인" },
        { i: "배수·지하수", s: "터파기 저면 배수 처리, 필요 시 지하수 저감 대책", h: "배수 상태 사진", n: 0, m: "" },
        { i: "잔토·토사 유출", s: "반출 계획 수립, 토사 유출 방지 시설 설치", h: "반출 기록, 사진", n: 0, m: "" },
        { i: "법면·흙막이", s: "법면 보호, 흙막이 계측·점검, 인접 대지 영향 확인", h: "계측 결과, 점검일지", n: 1, m: "인접 건물·대지 조건 확인" }
      ]
    },
    {
      id: "rc", name: "철근콘크리트공사", icon: "🧱",
      rows: [
        { i: "콘크리트 강도", s: "설계도면 표기 압축강도 이상(예: 21~24MPa)", h: "납품서·공시체 성적서", n: 1, m: "강도·슬럼프는 도면 표기 확인" },
        { i: "철근 배근", s: "철근 규격·간격·개수·이음 위치 도면 일치", h: "배근 완료 후 감리 확인 사진", n: 0, m: "" },
        { i: "피복두께", s: "부재·노출조건별 확보(옥외 40mm, 흙 접함 80mm 기준)", h: "스페이서 설치 사진, 실측", n: 1, m: "부재별 기준 확인" },
        { i: "이음·정착", s: "겹침이음·정착 길이 도면 일치, 기계적 이음 승인 여부", h: "도면 대조, 승인서", n: 0, m: "" },
        { i: "거푸집·동바리", s: "치수·수직도·레벨 확보, 동바리 간격·체결 상태 양호", h: "설치 후 사진, 점검표", n: 0, m: "" },
        { i: "콘크리트 타설", s: "타설 전 청소·물축임, 진동다짐, 이어치기 시간 준수", h: "타설 전·중 사진", n: 1, m: "이어치기 허용시간 확인" },
        { i: "양생·거푸집 존치", s: "보온·습윤양생, 거푸집 존치기간 설계 기준 준수", h: "양생 기록, 존치기간 대장", n: 1, m: "기온·부재별 기준 확인" },
        { i: "시험·검사", s: "슬럼프·공기량·공시체 압축강도 시험, 철근 검사 실시", h: "시험성적서, 검사 기록", n: 1, m: "시험 주기 확인" }
      ]
    },
    {
      id: "water", name: "방수공사", icon: "💧",
      rows: [
        { i: "바탕 처리", s: "요철·먼지·유분 제거, 프라이머 도포, 균열 보수", h: "바탕 처리 사진", n: 0, m: "" },
        { i: "재료", s: "시트·도막 두께 및 물성 시험성적서 확인", h: "성적서, 자재승인서", n: 1, m: "설계 사양 확인" },
        { i: "겹침·이음", s: "겹침 폭 설계 기준 이상(통상 100mm), 이음부 밀봉", h: "시공 중 사진", n: 1, m: "겹침 기준 확인" },
        { i: "취약부 보강", s: "모서리·배관 관통부·배수구 보강", h: "보강 상세 사진", n: 0, m: "" },
        { i: "시험", s: "담수·살수 시험으로 누수 확인", h: "시험 사진, 시험 기록", n: 1, m: "시험 방법·시간 확인" },
        { i: "보호층", s: "방수층 손상 방지 보호층(몰탈·보드) 시공", h: "보호층 사진", n: 0, m: "" }
      ]
    },
    {
      id: "insul", name: "단열·창호공사", icon: "🪟",
      rows: [
        { i: "단열재", s: "종류·두께·열전도율이 에너지절약계획서와 일치", h: "자재승인서, 시공 사진", n: 1, m: "설계 성능 확인" },
        { i: "열교·밀착", s: "단열재 밀착 시공, 외벽·발코니 열교 부위 차단", h: "부위별 시공 사진", n: 0, m: "" },
        { i: "창호 성능", s: "단열·기밀 성능 등급이 설계 기준 이상", h: "성능시험 성적서", n: 1, m: "설계 성능표 확인" },
        { i: "창호 시공", s: "틀 고정·충전재·실링, 배수 구멍 확보", h: "시공 사진", n: 0, m: "" },
        { i: "방화문·방화구획", s: "방화성능 등급, 자동폐쇄장치 작동 확인", h: "성능서, 작동 확인", n: 1, m: "소방 협의 결과 확인" },
        { i: "누수 확인", s: "창호 주변 살수 시험으로 누수 확인", h: "시험 사진", n: 0, m: "" }
      ]
    },
    {
      id: "me", name: "설비·전기공사", icon: "🔌",
      rows: [
        { i: "급수·급탕 배관", s: "관종·구경 도면 일치, 수압시험 실시", h: "시험 기록, 사진", n: 1, m: "시험 압력 확인" },
        { i: "배수·통기", s: "배관 구배·통기관 설치 도면 일치", h: "시공 사진, 구배 측정", n: 1, m: "구배 기준 확인" },
        { i: "전기 인입·배선", s: "인입 용량·차단기·배선 도면 일치, 접지 시공", h: "절연·접지 저항 측정 기록", n: 1, m: "측정 기준 확인" },
        { i: "소방시설", s: "감지기·소화기·유도등 설치, 완공검사 대상 확인", h: "설치 사진, 검사 필증", n: 1, m: "소방서 협의" },
        { i: "정화조·오수", s: "용량·방류 기준 적합, 준공검사 대상 확인", h: "검사 필증", n: 1, m: "지자체 기준 확인" },
        { i: "시운전", s: "설비 시운전 및 작동 상태 확인", h: "시운전 기록", n: 0, m: "" }
      ]
    }
  ];

  /* ==================================================================
     2. 감리 일지 — 공종별 중점 확인 항목
     ================================================================== */
  const WORK_TYPES = [
    { id: "found", name: "기초·터파기", pts: ["터파기 저면 표고·평탄도", "지반 지지력 육안 확인(이상 시 협의)", "배수·고인물 처리 상태", "되메우기 재료·다짐 상태"] },
    { id: "rebar", name: "철근배근", pts: ["철근 규격·간격·개수 도면 일치", "피복두께 확보(스페이서)", "이음·정착 길이", "배근 완료 후 타설 전 확인"] },
    { id: "form", name: "거푸집·동바리", pts: ["치수·수직도·레벨", "동바리 간격·체결 상태", "박리제 도포 상태", "거푸집 존치기간 계획"] },
    { id: "conc", name: "콘크리트 타설", pts: ["반입 콘크리트 성상(슬럼프·공기량)", "타설 순서·진동다짐", "이어치기 처리 상태", "양생·보온 조치"] },
    { id: "water", name: "방수", pts: ["바탕 정리·프라이머 도포", "재료·두께(성적서) 확인", "겹침·취약부 보강", "담수·살수 시험"] },
    { id: "insul", name: "단열·창호", pts: ["단열재 종류·두께·밀착", "열교 부위 처리", "창호 고정·충전·실링", "살수 누수 확인"] },
    { id: "finish", name: "내부 마감", pts: ["바탕 처리·균열 보수", "승인 샘플과 마감재 일치", "줄눈·코너 마감", "마감 후 보양 상태"] },
    { id: "ext", name: "외부 마감", pts: ["외벽 재료·패턴 승인 일치", "이음·실링 상태", "배수·물끊기 시공", "비계 해체 전 외관 확인"] },
    { id: "me", name: "설비", pts: ["관경·관종·구배", "수압·통수 시험", "보온·행거 고정", "기구 설치 위치"] },
    { id: "elec", name: "전기", pts: ["배선·차단기 용량 도면 일치", "접지·절연저항 측정", "분전반 회로 표기", "조명·콘센트 위치"] },
    { id: "site", name: "외부공사·조경", pts: ["배수 구배·집수정", "포장 두께·다짐", "식재 위치·수종", "경계·대지 정리"] }
  ];

  /* ==================================================================
     3. 준공 필수 서류 체크리스트
     ================================================================== */
  const CLOSE_DOCS = [
    "사용승인 신청서 및 구비서류",
    "감리보고서(최종)",
    "감리일지(전 기간)",
    "시정지시 및 조치확인서",
    "시험성적서·자재승인서",
    "준공도면(as-built)",
    "유지관리지침서",
    "에너지절약계획서 이행 확인서",
    "소방시설 완공검사 필증",
    "정화조·오수처리시설 준공검사",
    "상하수도·도로 원상복구 확인",
    "준공사진 및 현장 정리",
    "설계변경 승인서(해당 시)",
    "안전점검·안전관리 기록"
  ];

  /* ==================================================================
     4. 상태
     ================================================================== */
  const S = {
    spec: { kinds: SPEC_KINDS.map((k) => k.id), period: "", owner: "", builder: "", note: "" },
    log: {
      date: todayStr(), weather: "맑음", work: "rebar", workers: "", progress: "", content: "",
      issues: "", order: "", next: "", judge: {}, memo: {}
    },
    done: { date: todayStr(), supervisor: "", builder: "", owner: "", period: "", checks: {}, comment: "" }
  };
  let photos = [];               // [{src, cap}]
  let outs = {};                 // {spec, log, fix, board, done, shorts} → model
  let biz = null;
  let built = false;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(K_DOCS) || "null");
      if (raw && typeof raw === "object") {
        if (raw.spec) Object.assign(S.spec, raw.spec);
        if (raw.log) Object.assign(S.log, raw.log);
        if (raw.done) Object.assign(S.done, raw.done);
        if (!Array.isArray(S.spec.kinds)) S.spec.kinds = SPEC_KINDS.map((k) => k.id);
        if (!S.spec.kinds.length) S.spec.kinds = SPEC_KINDS.map((k) => k.id);
      }
    } catch (e) { }
    try {
      const p = JSON.parse(localStorage.getItem(K_PHOTOS) || "[]");
      photos = Array.isArray(p) ? p.filter((x) => x && x.src).slice(0, 4) : [];
    } catch (e) { photos = []; }
  }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(K_DOCS, JSON.stringify(S)); } catch (e) { }
      try { localStorage.setItem(K_PHOTOS, JSON.stringify(photos)); } catch (e) {
        toast("사진이 많아 브라우저 저장 공간이 부족합니다. 이번 사진은 화면·인쇄에만 쓰입니다.");
      }
    }, 220);
  }

  /* ==================================================================
     5. 사업성 탭 정보 읽기
     ================================================================== */
  const METHOD_NAME = { rc: "철근콘크리트(RC)", steel: "경량철골", wood: "목구조", modular: "모듈러·조립식" };

  function domVal(sel) { const el = qs(sel); return el ? String(el.value == null ? "" : el.value).trim() : ""; }
  function domNum(sel) { const n = parseFloat(domVal(sel).replace(/,/g, "")); return isFinite(n) ? n : null; }
  function activePlan() {
    const t = (($("summaryPlan") || {}).textContent || "").trim();
    return /B/.test(t) ? "B" : "A";
  }
  function miniVal(letter, prefix) {
    const host = $("mini" + letter);
    if (!host) return "";
    const list = host.querySelectorAll(".mini");
    for (let i = 0; i < list.length; i++) {
      const lab = list[i].querySelector(".m-label");
      if (lab && (lab.textContent || "").indexOf(prefix) === 0) {
        const v = list[i].querySelector(".m-value");
        return v ? (v.textContent || "").trim() : "";
      }
    }
    return "";
  }

  function readBiz() {
    const L = activePlan();
    const useSel = qs('[data-plan="' + L + '"][data-k="use"]');
    const use = useSel && useSel.selectedOptions && useSel.selectedOptions[0] ? useSel.selectedOptions[0].textContent.trim() : "";
    const mBtn = qs('.method-chips[data-plan="' + L + '"] button.on');
    const mId = mBtn ? (mBtn.getAttribute("data-method") || "") : "";
    const area = domNum("#areaM2");
    const name = domVal("#projName");
    const addr = domVal("#addr");
    const floors = domNum('[data-plan="' + L + '"][data-k="floors"]');
    const basement = domNum('[data-plan="' + L + '"][data-k="basement"]');
    return {
      plan: L,
      name: name,
      addr: addr,
      area: area,
      areaTxt: area == null ? "" : nf(area) + "㎡",
      pyeong: area == null ? "" : nf(Math.round(area / 3.3058 * 10) / 10) + "평",
      use: use,
      method: mId ? (METHOD_NAME[mId] || (mBtn ? mBtn.textContent.trim() : "")) : "",
      floors: floors,
      basement: basement,
      gfa: miniVal(L, "지상 연면적"),
      cost: miniVal(L, "예상 공사비"),
      addrTxt: addr
    };
  }

  function bizName() { return (biz && biz.name) || ""; }
  function bizAddr() { return (biz && biz.addr) || ""; }
  function needOr(v, suffix) { return v ? (String(v) + (suffix || "")) : MARK; }

  function renderBiz() {
    biz = readBiz();
    const host = $("svBiz");
    if (!host) return;
    const items = [
      ["공사명", biz.name || MARK, !biz.name],
      ["대지 위치", biz.addr || MARK, !biz.addr],
      ["대지면적", biz.areaTxt ? biz.areaTxt + (biz.pyeong ? " (" + biz.pyeong + ")" : "") : MARK, !biz.areaTxt],
      ["주용도", biz.use || MARK, !biz.use],
      ["구조", biz.method || MARK, !biz.method],
      ["규모", (biz.floors || biz.basement) ? ("지상 " + (biz.floors || "-") + "층 / 지하 " + (biz.basement == null ? "-" : biz.basement) + "층") : MARK, !(biz.floors || biz.basement)],
      ["지상 연면적", biz.gfa || MARK, !biz.gfa],
      ["예상 공사비", biz.cost || MARK, !biz.cost],
      ["검토안", biz.plan + "안", false]
    ];
    host.innerHTML =
      '<div class="sv-biz-top"><b>📊 사업성 탭에서 불러온 정보</b>' +
      '<span class="sv-badge ' + (biz.addr && biz.area ? "ok" : "need") + '">' + (biz.addr && biz.area ? "불러옴" : "일부 비어 있음") + "</span>" +
      '<button type="button" class="sv-btn sm soft" data-act="bizReload" style="margin-left:auto">↻ 다시 불러오기</button></div>' +
      '<div class="sv-biz-grid">' +
      items.map(([k, v, na]) => '<div class="sv-biz-item"><div class="k">' + esc(k) + '</div><div class="v' + (na ? " na" : "") + '">' + htmlCell(v) + "</div></div>").join("") +
      "</div>";
  }

  /* ==================================================================
     6. 문서 모델 → HTML / 텍스트
     ================================================================== */
  function htmlCell(v) {
    // MARK 는 배지로, 나머지는 이스케이프
    return esc(v).split(esc(MARK)).join('<span class="need">' + esc(NEED_TXT) + "</span>");
  }

  function docBodyHTML(m) {
    const out = [];
    out.push('<div class="d-title">' + esc(m.title) + "</div>");
    if (m.sub) out.push('<div class="d-sub">' + esc(m.sub) + "</div>");
    out.push('<div class="d-tagline"><span class="d-state">' + esc(m.state || "AI 초안 · 검토·서명 전") + "</span></div>");
    if (m.meta && m.meta.length) {
      out.push('<div class="d-meta">' + m.meta.map(([k, v]) =>
        '<div><div class="k">' + esc(k) + '</div><div class="v">' + htmlCell(v).replace(/\n/g, "<br>") + "</div></div>").join("") + "</div>");
    }
    (m.blocks || []).forEach((b) => {
      if (b.t === "h") out.push('<div class="d-h">' + esc(b.x) + "</div>");
      else if (b.t === "p") out.push('<p class="d-p">' + htmlCell(b.x).replace(/\n/g, "<br>") + "</p>");
      else if (b.t === "ul") out.push('<ul class="d-list">' + b.items.map((i) => "<li>" + htmlCell(i) + "</li>").join("") + "</ul>");
      else if (b.t === "table") {
        const w = (b.widths || []).map((x) => ' style="width:' + x + '"').join("");
        out.push("<table><thead><tr>" + b.head.map((h, i) =>
          "<th" + (w ? "" : "") + ">" + esc(h) + "</th>").join("") + "</tr></thead><tbody>" +
          b.rows.map((r) => "<tr>" + r.map((c, i) => "<td" + (b.align && b.align[i] === "c" ? ' class="c"' : b.align && b.align[i] === "n" ? ' class="n"' : "") + ">" + htmlCell(c).replace(/\n/g, "<br>") + "</td>").join("") + "</tr>").join("") +
          "</tbody></table>");
      } else if (b.t === "photos") {
        out.push('<div class="d-photos">' + b.items.map((it) =>
          "<figure><img src=\"" + it.src + "\" alt=\"\"><figcaption>" + esc(it.cap) + "</figcaption></figure>").join("") + "</div>");
      } else if (b.t === "foot") {
        out.push('<div class="d-foot">' + htmlCell(b.x).replace(/\n/g, "<br>") + "</div>");
      } else if (b.t === "sign") {
        out.push('<div class="d-sign">' + b.items.map((i) => "<div>" + esc(i) + "</div>").join("") + "</div>");
      }
    });
    if (m.note) out.push('<div class="d-note">' + htmlCell(m.note) + "</div>");
    return out.join("");
  }

  function docText(m) {
    const L = [];
    L.push(m.title);
    if (m.sub) L.push(m.sub);
    if (m.meta) m.meta.forEach(([k, v]) => L.push(k + ": " + plain(v)));
    L.push("");
    (m.blocks || []).forEach((b) => {
      if (b.t === "h") { L.push(""); L.push(b.x); }
      else if (b.t === "p") L.push(plain(b.x));
      else if (b.t === "ul") b.items.forEach((i) => L.push(" - " + plain(i)));
      else if (b.t === "table") {
        L.push(b.head.map(plain).join(" | "));
        b.rows.forEach((r) => L.push(r.map(plain).join(" | ")));
      } else if (b.t === "foot") { L.push(""); L.push("[안내] " + plain(b.x)); }
      else if (b.t === "sign") { L.push(""); L.push(b.items.map((i) => i + ": ________").join("   ")); }
      else if (b.t === "photos") { L.push("[첨부 사진 " + b.items.length + "매] " + b.items.map((x) => x.cap).join(", ")); }
    });
    return L.join("\n").replace(/\n{3,}/g, "\n\n");
  }

  /* ==================================================================
     7. 공통 문구
     ================================================================== */
  function principleFoot() {
    return "※ 이 문서는 AI가 만든 초안입니다. 소스(설계도서·현장 기록·제출 서류)에 없는 항목은 '" + NEED_TXT +
      "'로 비워 두었고, 현장 사진만으로 '적합' 판정을 내리지 않았습니다. 최종 판정·서명은 감리자가 확인합니다.";
  }
  function docMetaBase() {
    return [
      ["공사명", bizName() || MARK],
      ["대지 위치", bizAddr() || MARK]
    ];
  }

  /* ==================================================================
     8. ① 특기 시방서
     ================================================================== */
  function buildSpecModel() {
    biz = readBiz();
    const kinds = SPEC_KINDS.filter((k) => S.spec.kinds.indexOf(k.id) >= 0);
    const useKinds = kinds.length ? kinds : [SPEC_KINDS[0]];
    const meta = docMetaBase().concat([
      ["작성일", dateText(todayStr())],
      ["문서 구분", "특기 시방서 초안 (검토 전)"]
    ]);

    const blocks = [];
    blocks.push({ t: "h", x: "1. 공사 개요" });
    blocks.push({
      t: "table", head: ["항목", "내용"], align: ["c", ""], widths: ["26%", "74%"],
      rows: [
        ["공사명", biz.name || MARK],
        ["대지 위치", biz.addr || MARK],
        ["대지면적", biz.areaTxt ? (biz.areaTxt + (biz.pyeong ? " (" + biz.pyeong + ")" : "")) : MARK],
        ["건축 규모", (biz.floors || biz.basement != null) ? ("지상 " + (biz.floors == null ? "-" : biz.floors) + "층 / 지하 " + (biz.basement == null ? "-" : biz.basement) + "층") : MARK],
        ["주용도", biz.use || MARK],
        ["구조", biz.method || MARK],
        ["지상 연면적", biz.gfa || MARK],
        ["공사 기간", S.spec.period || MARK],
        ["발주자", S.spec.owner || MARK],
        ["시공사", S.spec.builder || MARK],
        ["예상 공사비(참고)", biz.cost ? biz.cost + " (사업성 탭 개략값)" : MARK]
      ]
    });
    blocks.push({ t: "h", x: "2. 적용 기준 및 우선순위" });
    blocks.push({ t: "p", x: "이 특기 시방서는 다음 순서로 적용한다. ① 설계도서(도면·구조계산서·에너지절약계획서) ② 이 특기 시방서 ③ 건축공사 표준시방서(KCS) ④ 공사 범위의 관계 법령 및 지자체 조례." });
    blocks.push({ t: "p", x: "본문의 '" + NEED_TXT + "' 표시는 설계도서·현장 조건·지자체 조례를 확인한 뒤 확정해야 하는 항목이다. 수치·재료·공법은 시공 전 감리자 확인을 받은 후 적용한다." });

    blocks.push({ t: "h", x: "3. 공종별 시방 기준" });
    useKinds.forEach((k, ki) => {
      blocks.push({ t: "p", x: "3-" + (ki + 1) + ". " + k.name });
      blocks.push({
        t: "table", head: ["항목", "기준(안)", "확인 방법", "비고"], align: ["c", "", "", ""],
        widths: ["17%", "46%", "21%", "16%"],
        rows: k.rows.map((r) => [r.i, (r.n ? MARK + " " : "") + r.s, r.h, r.m || "-"])
      });
    });

    const needRows = [];
    useKinds.forEach((k) => k.rows.forEach((r) => { if (r.n) needRows.push([k.name, r.i, r.m || "설계도서·현장 확인"]); }));
    blocks.push({ t: "h", x: "4. 확인 필요 항목" });
    if (needRows.length) {
      blocks.push({
        t: "table", head: ["No", "공종", "항목", "확인 사항"], align: ["n", "c", "", ""],
        widths: ["7%", "19%", "27%", "47%"],
        rows: needRows.map((r, i) => [String(i + 1), r[0], r[1], MARK + " " + r[2]])
      });
    } else {
      blocks.push({ t: "p", x: MARK + " 선택한 공종에 확인 필요 항목이 없습니다. 설계도서 대조 결과를 별도로 기록하십시오." });
    }

    blocks.push({ t: "h", x: "5. 공통 유의 사항" });
    blocks.push({
      t: "ul", items: [
        "자재는 승인된 샘플·시험성적서 확인 후 반입하며, 승인 없는 자재는 사용하지 않는다.",
        "시공 전 감리자 확인 없이 다음 공정을 진행하지 않는다.",
        "설계 변경은 서면 승인(변경 대장 기록) 후 시행한다.",
        "콘크리트·철근·방수 등 주요 자재의 시험성적서와 자재승인서를 제출한다.",
        "안전·환경 기준을 준수하고, 작업 전 안전점검과 사진 기록을 남긴다.",
        "본 시방서에 없는 사항은 설계도서와 표준시방서에 따른다."
      ]
    });
    if (S.spec.note) { blocks.push({ t: "h", x: "6. 특기 사항" }); blocks.push({ t: "p", x: S.spec.note }); }
    blocks.push({ t: "foot", x: principleFoot() });
    blocks.push({ t: "sign", items: ["발주자 (확인)", "시공자 (확인)", "감리자 (확인)"] });

    return {
      kind: "spec",
      title: "특 기 시 방 서",
      sub: "건축공사 특기 시방서 (초안) · 공종별 기준표 및 확인 필요 항목",
      state: "AI 초안 · 시공 전 검토·확인 필요",
      meta: meta,
      blocks: blocks
    };
  }

  function promptForSpec() {
    const m = buildSpecModel();
    const kinds = SPEC_KINDS.filter((k) => S.spec.kinds.indexOf(k.id) >= 0).map((k) => k.name).join(", ");
    return [
      "너는 한국 건축 설계사무소의 시방서 작성을 돕는 실무 보조다. 아래 정보로 특기 시방서를 보완해 줘.",
      "",
      "[공사 개요]",
      "· 공사명: " + (biz.name || NEED_TXT),
      "· 대지 위치: " + (biz.addr || NEED_TXT),
      "· 대지면적: " + (biz.areaTxt || NEED_TXT),
      "· 용도/규모/구조: " + (biz.use || NEED_TXT) + " / 지상 " + (biz.floors == null ? "-" : biz.floors) + "층·지하 " + (biz.basement == null ? "-" : biz.basement) + "층 / " + (biz.method || NEED_TXT),
      "· 지상 연면적: " + (biz.gfa || NEED_TXT),
      "· 공사 기간: " + (S.spec.period || NEED_TXT),
      "",
      "[요청]",
      "1. 아래 공종별로 특기 시방서 본문(항목·기준·확인 방법)을 설계도서 기준으로 정리해 줘: " + (kinds || "전체 공종"),
      "2. 근거가 불분명하거나 원문에 없는 값은 비워 두거나 '확인 필요'로 표시하고, 추정값을 사실처럼 쓰지 마.",
      "3. 자재·공법·시험·검사·안전 항목을 포함하고, 표 형식으로 정리해 줘.",
      "4. 실제 적용 전 감리자·시공자 검토가 필요하다는 안내 문구를 마지막에 넣어 줘.",
      "",
      "[현재 초안]",
      docText(m)
    ].join("\n");
  }

  /* ==================================================================
     9. ② 감리 일지 · 시정 지시서 · 사진 대지
     ================================================================== */
  function workType() { return WORK_TYPES.filter((w) => w.id === S.log.work)[0] || WORK_TYPES[0]; }
  function judgeOf(wid, idx) {
    const j = S.log.judge[wid];
    return (j && j[idx]) || "need";
  }
  function memoOf(wid, idx) {
    const j = S.log.memo[wid];
    return (j && j[idx]) || "";
  }
  const JUDGE_TXT = { ok: "적합(감리자 확인)", fix: "보완 지시", need: "확인 필요" };

  function issuesList() {
    return String(S.log.issues || "").split(/\n+/).map((x) => x.replace(/^\s*[-·•\d.)]+\s*/, "").trim()).filter(Boolean);
  }

  function buildLogModel() {
    biz = readBiz();
    const w = workType();
    const meta = docMetaBase().concat([
      ["감리일자", dateText(S.log.date) || MARK],
      ["공종", w.name],
      ["날씨", S.log.weather || MARK],
      ["작성자", S.log.writer || "감 리 자"]
    ]);
    const blocks = [];
    blocks.push({ t: "h", x: "1. 금일 공사 진행 현황" });
    blocks.push({
      t: "table", head: ["구분", "내용"], align: ["c", ""], widths: ["24%", "76%"],
      rows: [
        ["작업 내용", S.log.content || MARK],
        ["투입 인원·장비", S.log.workers || MARK],
        ["예상 공정률", S.log.progress || MARK]
      ]
    });
    blocks.push({ t: "h", x: "2. 중점 확인 결과" });
    blocks.push({
      t: "table", head: ["No", "확인 항목", "판정", "비고"], align: ["n", "", "c", ""],
      widths: ["7%", "46%", "20%", "27%"],
      rows: w.pts.map((p, ix) => [String(ix + 1), p, judgeOf(w.id, ix) === "need" ? MARK : JUDGE_TXT[judgeOf(w.id, ix)], memoOf(w.id, ix) || "-"])
    });
    blocks.push({ t: "p", x: "판정은 현장 확인 결과를 감리자가 기록한 것이며, 사진만으로 '적합'을 단정하지 않는다. 판정란이 '" + NEED_TXT + "'인 항목은 확인 후 기재한다." });

    const iss = issuesList();
    blocks.push({ t: "h", x: "3. 지적·보완 사항" });
    if (iss.length) blocks.push({ t: "ul", items: iss });
    else blocks.push({ t: "p", x: MARK + " 지적·보완 사항 미기재 (해당 여부 확인 후 기재)" });

    blocks.push({ t: "h", x: "4. 지시 사항" });
    blocks.push({ t: "p", x: S.log.order || MARK });
    blocks.push({ t: "h", x: "5. 차기 확인 예정" });
    blocks.push({ t: "p", x: S.log.next || MARK });
    blocks.push({ t: "h", x: "6. 첨부" });
    if (photos.length) {
      blocks.push({ t: "p", x: "현장 사진 " + photos.length + "매 (아래 사진 대지 참조)" });
      blocks.push({ t: "photos", items: photos.map((p, i) => ({ src: p.src, cap: "사진 " + (i + 1) + ". " + (p.cap || "설명 미기재") })) });
    } else {
      blocks.push({ t: "p", x: MARK + " 첨부 사진 없음 (현장 사진 첨부 권장)" });
    }
    blocks.push({ t: "foot", x: principleFoot() });
    blocks.push({ t: "sign", items: ["감리자 (서명·날인)", "시공자 (확인)", "건축주 (확인)"] });

    return {
      kind: "log",
      title: "감 리 일 지",
      sub: "건축공사 시공 중 감리 일지 (초안) · " + w.name,
      state: "AI 초안 · 감리자 확인·서명 전",
      meta: meta,
      blocks: blocks
    };
  }

  function buildFixModel() {
    biz = readBiz();
    const iss = issuesList();
    const meta = [
      ["문서번호", "SV-" + (dateCompact(S.log.date) || dateCompact(todayStr())) + "-01"],
      ["공사명", bizName() || MARK],
      ["대지 위치", bizAddr() || MARK],
      ["수신", "시공사 현장대리인"],
      ["발신", "감 리 자"],
      ["작성일", dateText(S.log.date) || MARK],
      ["관련 감리일지", (dateText(S.log.date) || MARK) + " 감리일지"]
    ];
    const blocks = [];
    blocks.push({ t: "p", x: "귀 현장의 아래 사항에 대하여 시정을 지시하오니, 조치 기한 내 보완 후 조치 결과를 회신하여 주시기 바랍니다." });
    blocks.push({ t: "h", x: "1. 지적 사항 및 조치 요구" });
    if (iss.length) {
      blocks.push({
        t: "table", head: ["No", "지적 사항", "조치 요구", "조치 기한", "조치 확인"], align: ["n", "", "", "c", "c"],
        widths: ["6%", "34%", "30%", "15%", "15%"],
        rows: iss.map((x, i) => [String(i + 1), x, "설계도서·시방 기준에 따라 보완 후 사진 제출", "지시일 +7일", "미확인"])
      });
    } else {
      blocks.push({ t: "p", x: MARK + " 지적 사항이 입력되지 않았습니다. 감리 일지의 '지적·보완 사항'을 먼저 입력해 주세요." });
    }
    blocks.push({ t: "h", x: "2. 조치 결과 확인" });
    blocks.push({
      t: "table", head: ["No", "조치 내용", "확인일", "확인자"], align: ["n", "", "c", "c"],
      widths: ["7%", "55%", "19%", "19%"],
      rows: (iss.length ? iss : [MARK]).map((x, i) => [String(i + 1), MARK + " 조치 후 기재", MARK, "감리자"])
    });
    blocks.push({ t: "h", x: "3. 유의 사항" });
    blocks.push({ t: "ul", items: [
      "조치 완료 전 관련 후속 공정을 진행하지 않는다(필요 시 감리자 확인 후 진행).",
      "조치 결과는 사진·시험성적서 등 증빙과 함께 제출한다.",
      "지시 내용과 다른 시공을 하려면 사전에 서면 협의한다."
    ] });
    blocks.push({ t: "foot", x: principleFoot() });
    blocks.push({ t: "sign", items: ["감리자 (서명·날인)", "시공자 (수령 확인)"] });
    return {
      kind: "fix",
      title: "시 정 지 시 서",
      sub: "건축공사 시정 지시서 (초안)",
      state: "AI 초안 · 감리자 확인·서명 전",
      meta: meta,
      blocks: blocks
    };
  }

  function buildBoardModel() {
    biz = readBiz();
    const w = workType();
    const meta = docMetaBase().concat([
      ["촬영일", dateText(S.log.date) || MARK],
      ["공종", w.name],
      ["사진 수", photos.length + "매"]
    ]);
    const blocks = [];
    blocks.push({ t: "h", x: "1. 현장 사진" });
    blocks.push({ t: "photos", items: photos.map((p, i) => ({ src: p.src, cap: "사진 " + (i + 1) + ". " + (p.cap || "설명 미기재") })) });
    blocks.push({ t: "foot", x: "※ 사진은 촬영 시점의 상태만 보여 줍니다. 사진만으로 '적합'을 판정하지 않으며, 판정·서명은 감리자 확인에 따릅니다." });
    return {
      kind: "board",
      title: "현 장 사 진 대 지",
      sub: "건축공사 감리 현장 사진 대지 (초안)",
      state: "AI 초안 · 감리자 확인 전",
      meta: meta,
      blocks: blocks
    };
  }

  /* ==================================================================
     10. ③ 준공 보고서 · 쇼츠 콘티
     ================================================================== */
  function checkState() {
    const cs = S.done.checks || {};
    const on = CLOSE_DOCS.filter((d, i) => cs[i]).length;
    return { on: on, total: CLOSE_DOCS.length, miss: CLOSE_DOCS.filter((d, i) => !cs[i]) };
  }

  function buildDoneModel() {
    biz = readBiz();
    const st = checkState();
    const meta = [
      ["공사명", bizName() || MARK],
      ["대지 위치", bizAddr() || MARK],
      ["준공일", dateText(S.done.date) || MARK],
      ["감리자", S.done.supervisor || MARK],
      ["시공사", S.done.builder || MARK],
      ["건축주", S.done.owner || MARK],
      ["공사 기간", S.done.period || MARK],
      ["문서 구분", "준공 감리 완료 보고서 초안"]
    ];
    const blocks = [];
    blocks.push({ t: "h", x: "1. 건축물 개요" });
    blocks.push({
      t: "table", head: ["항목", "내용"], align: ["c", ""], widths: ["26%", "74%"],
      rows: [
        ["대지면적", biz.areaTxt ? (biz.areaTxt + (biz.pyeong ? " (" + biz.pyeong + ")" : "")) : MARK],
        ["주용도", biz.use || MARK],
        ["규모", (biz.floors || biz.basement != null) ? ("지상 " + (biz.floors == null ? "-" : biz.floors) + "층 / 지하 " + (biz.basement == null ? "-" : biz.basement) + "층") : MARK],
        ["구조", biz.method || MARK],
        ["지상 연면적", biz.gfa || MARK]
      ]
    });
    blocks.push({ t: "h", x: "2. 감리 개요" });
    blocks.push({ t: "p", x: "감리 대상: 위 건축물의 신축 공사. 감리 범위: 설계도서 검토, 시공 상태 확인, 품질·안전 관리 확인, 준공 서류 확인." });
    blocks.push({ t: "p", x: "감리 기간: " + (S.done.period || MARK) + " / 감리 횟수·일자: " + MARK + " (감리일지 기록으로 확인)" });
    blocks.push({ t: "h", x: "3. 공정·품질·안전 관리" });
    blocks.push({ t: "p", x: "공정은 설계도서와 승인된 공정표에 따라 관리하였으며, 세부 기록은 감리일지·사진 대지에 근거한다. " + MARK + " 지연·변경 사유가 있는 경우 기재." });
    blocks.push({ t: "p", x: "품질은 주요 자재의 자재승인서·시험성적서로 확인하였고, 콘크리트·철근 등 주요 공종은 타설·시공 전 확인 후 진행하였다. " + MARK + " 시험 누락 여부 확인." });
    blocks.push({ t: "p", x: "안전은 작업 전 안전점검과 안전교육 기록으로 확인하였으며, 중대 재해·안전사고 발생 여부는 " + MARK + " 현장 기록으로 확인." });
    blocks.push({ t: "h", x: "4. 지적사항 및 조치" });
    if (issuesList().length) blocks.push({ t: "ul", items: issuesList().map((x) => x + " — 조치 확인 " + MARK) });
    else blocks.push({ t: "p", x: MARK + " 지적사항 기록 없음 (시정지시서·조치확인서로 확인)" });
    blocks.push({ t: "h", x: "5. 준공 서류 확인 결과 (" + st.on + " / " + st.total + " 확인)" });
    blocks.push({
      t: "table", head: ["No", "서류", "확인 결과"], align: ["n", "", "c"], widths: ["8%", "68%", "24%"],
      rows: CLOSE_DOCS.map((d, i) => [String(i + 1), d, (S.done.checks || {})[i] ? "확인" : "확인 불가"])
    });
    if (st.miss.length) {
      blocks.push({ t: "p", x: "확인 불가 " + st.miss.length + "건: " + st.miss.join(", ") + " — 서류 보완·확인 후 최종 서명한다." });
    }
    blocks.push({ t: "h", x: "6. 종합 의견" });
    blocks.push({ t: "p", x: S.done.comment || ("위 공사는 설계도서 및 관계 법령에 따라 감리를 수행한 결과, 확인된 범위 내에서 준공 서류가 정리되었다. 다만 '확인 불가'로 표시된 서류는 보완·확인 후 최종 확인한다. " + MARK + " 종합 의견 추가 기재.") });
    blocks.push({ t: "foot", x: principleFoot() });
    blocks.push({ t: "sign", items: ["감리자 (서명·날인)", "건축주 (확인)", "시공자 (확인)"] });
    return {
      kind: "done",
      title: "준공 감리 완료 보고서",
      sub: "건축공사 감리 완료 보고서 (초안)",
      state: "AI 초안 · 확인 불가 항목 보완 전",
      meta: meta,
      blocks: blocks
    };
  }

  function buildShortsModel() {
    biz = readBiz();
    const name = biz.name || MARK;
    const use = biz.use || MARK;
    const gfa = biz.gfa || MARK;
    const area = biz.areaTxt || MARK;
    const meta = [
      ["건물", name],
      ["개요", use + " · 지상 " + (biz.floors == null ? MARK : biz.floors) + "층 · 연면적 " + gfa],
      ["대지", biz.addr || MARK],
      ["러닝타임", "60초 · 9:16 세로형"]
    ];
    const scenes = [
      ["0:00–0:03", "완공된 건물 외관 로우앵글 (가장 좋은 컷)", "땅 한 평에서 시작해, 이렇게 지었습니다.", "준공사진 1"],
      ["0:03–0:10", "대지 전경 → 주소 자막", btc(area) + " 대지 위에 세운 " + use, "대지 전경·지적도 캡처"],
      ["0:10–0:20", "외관 정면·측면", "지상 " + btc(biz.floors == null ? MARK : biz.floors) + "층, 연면적 " + gfa + ". 설계부터 준공까지 한 흐름으로.", "외관 사진 2~3장"],
      ["0:20–0:30", "시공 중 사진 2컷 (철근·콘크리트)", "설계대로, 한 단계씩 확인하며 지었습니다.", "시공 사진"],
      ["0:30–0:38", "내부 주공간 (창으로 들어오는 빛)", "빛과 동선을 살린 " + use + " 공간", "내부 사진"],
      ["0:38–0:46", "마감·재료 클로즈업", "마감 하나까지 건축주와 함께 고르고 확인했습니다.", "디테일 사진"],
      ["0:46–0:54", "황혼·야경 외관", "완성된 집 한 채가 사무소의 포트폴리오가 됩니다.", "야경 사진"],
      ["0:54–1:00", "사무소 로고·연락처·지도", "안성 인허가 설계, ○○건축사사무소", "로고·지도 화면"]
    ];
    const blocks = [];
    blocks.push({ t: "h", x: "1. 콘티 (60초 · 9:16)" });
    blocks.push({
      t: "table", head: ["씬", "시간", "화면(컷)", "내레이션 / 자막", "촬영 소스"], align: ["n", "c", "", "", ""],
      widths: ["6%", "12%", "26%", "36%", "20%"],
      rows: scenes.map((s, i) => [String(i + 1), s[0], s[1], s[2], s[3]])
    });
    blocks.push({ t: "h", x: "2. 촬영·편집 체크리스트" });
    blocks.push({ t: "ul", items: [
      "세로 9:16, 첫 3초 안에 완성된 건물 컷으로 주의를 잡는다.",
      "자막은 화면 아래 1/3에 크게, 한 줄 12자 안팎으로 끊는다.",
      "외관 → 시공 → 내부 → 마감 → 야경 순서로 '과정'이 보이게 편집한다.",
      "BGM은 잔잔한 피아노·어쿠스틱, 내레이션은 천천히 또렷하게.",
      "마지막 5초에 사무소 이름·연락처·지역(안성)을 고정 노출한다.",
      "썸네일 문구 예: '" + btc(area) + " 대지에 " + use + "'",
      "사진·영상의 초상권·저작권(촬영자·BGM) 확인 후 게시한다."
    ] });
    blocks.push({ t: "foot", x: "※ 이 콘티는 준공 사진과 건물 개요로 만든 초안입니다. 실제 촬영본·건축주 동의·초상권 확인 후 게시하세요. 게시 전 사무소 정보(상호·연락처)를 직접 확인해 주세요." });
    return {
      kind: "shorts",
      title: "1분 유튜브 쇼츠 콘티",
      sub: "사무소 포트폴리오용 · 준공 홍보 영상 (초안)",
      state: "AI 초안 · 촬영 전",
      meta: meta,
      blocks: blocks
    };
  }
  function btc(v) { return String(v == null || v === "" ? MARK : v); }

  /* ==================================================================
     11. 화면 렌더링
     ================================================================== */
  function renderSection() {
    const host = $("sec-supervision");
    if (!host) return;
    host.innerHTML = `
<div class="sv-hero">
  <h2>📋 시방·감리·준공 서류</h2>
  <p>설계가 끝난 뒤가 진짜 일입니다. 현장 정보와 체크만 넣으면 <b>특기 시방서 · 감리 일지 · 사진 대지 · 시정 지시서 · 준공 완료 보고서</b> 초안이 바로 나오고, 복사하거나 A4로 인쇄할 수 있습니다.</p>
  <div class="sv-steps"><span>① 특기 시방서</span><span>② 감리 일지·사진 대지·시정 지시서</span><span>③ 준공 보고서·쇼츠 콘티</span><span>사업성 탭 정보 자동 불러오기</span></div>
  <div class="sv-rule"><span class="ico">⚠️</span><span>원칙 — 소스에 없는 항목은 <b>[확인 필요]</b>로 비우고, <b>현장 사진만으로 '적합' 판정을 내리지 않습니다.</b> 최종 판정과 서명은 감리자가 합니다.</span></div>
</div>

<section class="sv-card" id="svSpecCard">
  <div class="sv-card-head"><span class="num">1</span><h2>특기 시방서 초안</h2><span class="hint">공종 선택 → 기준표 + 확인 필요</span></div>
  <p class="sv-lead">사업성 탭의 <b>주소·대지면적·용도·구조</b>를 자동으로 불러옵니다. 공종을 고르면 <b>공종별 시방 기준표</b>와 <b>[확인 필요]</b> 목록이 들어간 초안을 만듭니다.</p>
  <div class="sv-biz" id="svBiz"></div>
  <div class="sv-field" style="margin-top:12px">
    <label>공종 선택 <span class="tip">여러 개 선택 가능</span></label>
    <div class="sv-kinds" id="svKinds">${SPEC_KINDS.map((k) => `<button type="button" class="sv-kind${S.spec.kinds.indexOf(k.id) >= 0 ? " on" : ""}" data-kind="${k.id}"><span class="ck">${S.spec.kinds.indexOf(k.id) >= 0 ? "✓" : "＋"}</span>${k.icon} ${k.name}</button>`).join("")}</div>
  </div>
  <div class="sv-grid" style="margin-top:11px">
    <div class="sv-field"><label>공사 기간 <span class="tip">예: 2026.12~2027.06</span></label><input type="text" data-sv="spec.period" value="${esc(S.spec.period)}" placeholder="착공~준공 예정"></div>
    <div class="sv-field"><label>발주자</label><input type="text" data-sv="spec.owner" value="${esc(S.spec.owner)}" placeholder="건축주명 또는 법인명"></div>
    <div class="sv-field span2"><label>시공사</label><input type="text" data-sv="spec.builder" value="${esc(S.spec.builder)}" placeholder="시공사·현장대리인"></div>
    <div class="sv-field span3"><label>특기 사항 <span class="tip">선택 · 현장 특이조건·주의사항</span></label><textarea data-sv="spec.note" placeholder="예: 인접 대지와 1m 이격, 야간 작업 금지, 진입로 협소…">${esc(S.spec.note)}</textarea></div>
  </div>
  <div class="sv-actions">
    <button type="button" class="sv-btn primary" data-act="genSpec">📝 특기 시방서 초안 생성</button>
    <button type="button" class="sv-btn" data-act="resetSpec">입력 초기화</button>
  </div>
  <div id="svSpecOut"></div>
</section>

<section class="sv-card" id="svLogCard">
  <div class="sv-card-head"><span class="num">2</span><h2>시공 중 감리 일지 · 사진 대지 · 시정 지시서</h2><span class="hint">사진은 브라우저 안에서만 처리</span></div>
  <p class="sv-lead">공종을 고르면 <b>중점 확인 항목</b>이 자동으로 채워집니다. 현장 사진은 최대 4장까지 <b>사진 대지</b>로 묶여 인쇄됩니다.</p>
  <div class="sv-grid">
    <div class="sv-field"><label>감리일자</label><input type="date" data-sv="log.date" value="${esc(S.log.date)}"></div>
    <div class="sv-field"><label>날씨</label><input type="text" data-sv="log.weather" value="${esc(S.log.weather)}" placeholder="맑음 / 흐림 / 비"></div>
    <div class="sv-field"><label>공종</label><select data-sv="log.work">${WORK_TYPES.map((w) => `<option value="${w.id}"${S.log.work === w.id ? " selected" : ""}>${w.name}</option>`).join("")}</select></div>
    <div class="sv-field"><label>작성자 <span class="tip">선택</span></label><input type="text" data-sv="log.writer" value="${esc(S.log.writer || "")}" placeholder="감리자 성명"></div>
    <div class="sv-field span2"><label>금일 작업 내용</label><textarea data-sv="log.content" placeholder="예: 1층 보·슬래브 철근배근 완료, 배근 상태 확인">${esc(S.log.content)}</textarea></div>
    <div class="sv-field"><label>투입 인원·장비</label><input type="text" data-sv="log.workers" value="${esc(S.log.workers)}" placeholder="예: 철근공 5명, 펌프카 1대"></div>
    <div class="sv-field"><label>예상 공정률</label><input type="text" data-sv="log.progress" value="${esc(S.log.progress)}" placeholder="예: 42%"></div>
  </div>
  <div class="sv-pts" id="svPts"></div>
  <div class="sv-photo-head" style="margin-top:13px">
    <b style="font-size:13px">현장 사진</b><span class="cnt" id="svPhotoCnt"></span>
    <span style="font-size:11.5px;color:#94A3B8;font-weight:700;margin-left:auto">최대 4장 · 서버 전송 없음</span>
  </div>
  <div class="sv-photo-grid" id="svPhotos"></div>
  <input type="file" id="svPhotoInput" accept="image/*" multiple hidden>
  <div class="sv-grid" style="margin-top:12px">
    <div class="sv-field span2"><label>지적 · 보완 사항 <span class="tip">한 줄에 하나씩 (시정 지시서로 이어집니다)</span></label><textarea data-sv="log.issues" placeholder="예: 슬래브 상부철근 간격 20cm 시공, 도면 15cm — 보완 지시">${esc(S.log.issues)}</textarea></div>
    <div class="sv-field span2"><label>지시 사항</label><textarea data-sv="log.order" placeholder="예: 보완 후 타설 전 재확인 요청">${esc(S.log.order)}</textarea></div>
    <div class="sv-field span2"><label>차기 확인 예정</label><textarea data-sv="log.next" placeholder="예: 12/06 1층 콘크리트 타설 전 배근 재확인">${esc(S.log.next)}</textarea></div>
  </div>
  <div class="sv-actions">
    <button type="button" class="sv-btn primary" data-act="genLog">🧾 감리 일지 생성</button>
    <button type="button" class="sv-btn soft" data-act="genFix">📌 시정 지시서 생성</button>
    <button type="button" class="sv-btn warn" data-act="genBoard">🖼 사진 대지 인쇄</button>
    <button type="button" class="sv-btn" data-act="resetLog">입력 초기화</button>
  </div>
  <div id="svLogOut"></div>
</section>

<section class="sv-card" id="svDoneCard">
  <div class="sv-card-head"><span class="num">3</span><h2>준공 감리 완료 보고서 · 홍보 쇼츠 콘티</h2><span class="hint">미체크 서류는 '확인 불가'로</span></div>
  <p class="sv-lead">준공 필수 서류를 체크하면 <b>확인 결과표</b>가 그대로 들어간 완료 보고서 초안이 나옵니다. 같은 정보로 <b>1분 쇼츠 콘티</b>도 만듭니다.</p>
  <div class="sv-grid">
    <div class="sv-field"><label>준공일</label><input type="date" data-sv="done.date" value="${esc(S.done.date)}"></div>
    <div class="sv-field"><label>감리자</label><input type="text" data-sv="done.supervisor" value="${esc(S.done.supervisor)}" placeholder="성명"></div>
    <div class="sv-field"><label>시공사</label><input type="text" data-sv="done.builder" value="${esc(S.done.builder)}" placeholder="시공사명"></div>
    <div class="sv-field"><label>건축주</label><input type="text" data-sv="done.owner" value="${esc(S.done.owner)}" placeholder="건축주명"></div>
    <div class="sv-field span2"><label>공사 기간 <span class="tip">선택</span></label><input type="text" data-sv="done.period" value="${esc(S.done.period)}" placeholder="예: 2026.03~2026.11"></div>
  </div>
  <div class="sv-field" style="margin-top:13px"><label>준공 필수 서류 체크 <span class="tip">체크하지 않은 항목은 '확인 불가'로 표기됩니다</span></label>
    <div class="sv-checks" id="svChecks"></div>
  </div>
  <div class="sv-count" id="svCount"></div>
  <div class="sv-field" style="margin-top:11px"><label>종합 의견 <span class="tip">선택 · 비우면 초안 문구</span></label><textarea data-sv="done.comment" placeholder="예: 확인 불가 2건은 보완 후 최종 확인 예정">${esc(S.done.comment)}</textarea></div>
  <div class="sv-actions">
    <button type="button" class="sv-btn primary" data-act="genDone">🏁 준공 완료 보고서 생성</button>
    <button type="button" class="sv-btn soft" data-act="genShorts">🎬 쇼츠 콘티 생성</button>
    <button type="button" class="sv-btn" data-act="resetDone">입력 초기화</button>
  </div>
  <div id="svDoneOut"></div>
</section>`;
    built = true;
    renderBiz();
    renderChecks();
    renderPoints();
    renderPhotos();
    bind();
  }

  function renderPoints() {
    const host = $("svPts");
    if (!host) return;
    const w = workType();
    host.innerHTML =
      '<div class="hd"><b>🔍 중점 확인 항목 — ' + esc(w.name) + '</b><small>기본값은 \'확인 필요\'입니다</small></div>' +
      w.pts.map((p, i) => {
        const j = judgeOf(w.id, i);
        return '<div class="sv-pt"><span class="t">' + esc(p) + '</span>' +
          '<select data-judge="' + i + '" class="j-' + j + '">' +
          ["need", "ok", "fix"].map((v) => '<option value="' + v + '"' + (j === v ? " selected" : "") + ">" + JUDGE_TXT[v] + "</option>").join("") +
          '</select>' +
          '<input class="memo" type="text" data-jmemo="' + i + '" value="' + esc(memoOf(w.id, i)) + '" placeholder="비고">' +
          "</div>";
      }).join("");
  }

  function renderChecks() {
    const host = $("svChecks");
    if (!host) return;
    const cs = S.done.checks || {};
    host.innerHTML = CLOSE_DOCS.map((d, i) =>
      '<label class="sv-check' + (cs[i] ? " on" : "") + '"><input type="checkbox" data-check="' + i + '"' + (cs[i] ? " checked" : "") + '>' +
      '<span class="n">' + (i + 1) + '</span><span>' + esc(d) + "</span></label>").join("");
    renderCount();
  }
  function renderCount() {
    const el = $("svCount");
    if (!el) return;
    const st = checkState();
    const pct = Math.round(st.on / st.total * 100);
    el.innerHTML = '<span>서류 확인 <b>' + st.on + " / " + st.total + "</b></span>" +
      '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
      (st.miss.length ? '<span class="miss">확인 불가 ' + st.miss.length + "건</span>" : '<span style="color:#047857">전 항목 확인</span>');
  }

  const PH_LABEL = ["대표 컷", "전경", "디테일", "기타"];
  function renderPhotos() {
    const host = $("svPhotos");
    if (!host) return;
    let html = "";
    for (let i = 0; i < 4; i++) {
      const p = photos[i];
      html += '<div class="sv-photo' + (p ? " has" : "") + '">' +
        '<div class="thumb">' +
        (p ? '<img src="' + p.src + '" alt="현장 사진 ' + (i + 1) + '"><span class="no">' + (i + 1) + '</span><button type="button" class="x" data-photo-del="' + i + '" aria-label="사진 삭제">✕</button>'
          : '<button type="button" class="pick" data-photo-add="' + i + '">＋ 사진 추가<br><span style="font-size:11px;color:#94A3B8;font-weight:700">' + PH_LABEL[i] + "</span></button>") +
        "</div>" +
        (p ? '<div class="cap"><input type="text" data-photo-cap="' + i + '" value="' + esc(p.cap || "") + '" placeholder="사진 설명 (예: 1층 슬래브 상부철근)"></div>' : "") +
        "</div>";
    }
    host.innerHTML = html;
    const c = $("svPhotoCnt");
    if (c) c.textContent = photos.length + " / 4";
  }

  /* ==================================================================
     12. 출력 영역
     ================================================================== */
  function outHost(kind) {
    if (kind === "spec") return $("svSpecOut");
    if (kind === "shorts") return $("svDoneOut");
    if (kind === "done") return $("svDoneOut");
    return $("svLogOut");
  }

  function renderOut(m, extraActions) {
    const host = outHost(m.kind);
    if (!host) return;
    const acts = (extraActions || []).map(([act, label]) => '<button type="button" class="sv-btn sm" data-act="' + act + '">' + label + "</button>").join("");
    const share = m.kind === "spec" || m.kind === "log" || m.kind === "fix" || m.kind === "done";
    host.innerHTML =
      '<div class="sv-doc-wrap">' +
      '<div class="sv-doc-bar"><b>📄 ' + esc(m.title) + ' 미리보기</b>' +
      '<div class="sv-actions">' + acts +
      (share ? '<button type="button" class="sv-btn sm soft" data-act="copy:' + m.kind + '">📋 전체 복사</button>' : "") +
      '<button type="button" class="sv-btn sm primary" data-act="print:' + m.kind + '">🖨 A4 인쇄 · PDF</button>' +
      "</div></div>" +
      '<div class="sv-doc">' + docBodyHTML(m) + "</div></div>";
    bindOut(host);
  }

  function bindOut(host) {
    host.querySelectorAll("[data-act]").forEach((b) => {
      if (b._b) return; b._b = true;
      b.addEventListener("click", () => {
        const a = b.getAttribute("data-act");
        if (a.indexOf("copy:") === 0) copyDoc(a.slice(5));
        else if (a.indexOf("print:") === 0) printDoc(a.slice(6));
        else if (a === "copyPrompt") copyPrompt();
      });
    });
  }

  function copyDoc(kind) {
    const m = outs[kind];
    if (!m) { toast("먼저 문서를 생성해 주세요."); return; }
    copyText(docText(m)).then((ok) => toast(ok ? "문서 전체를 복사했습니다. 붙여넣기 하세요." : "복사에 실패했습니다. 문서를 선택해 복사해 주세요."));
  }
  function copyPrompt() {
    copyText(promptForSpec()).then((ok) => toast(ok ? "AI 보완용 프롬프트를 복사했습니다." : "복사에 실패했습니다."));
  }
  function copyText(t) {
    return new Promise((res) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(() => res(true)).catch(() => res(fallbackCopy(t)));
      } else res(fallbackCopy(t));
    });
  }
  function fallbackCopy(t) {
    try {
      const ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove(); return ok;
    } catch (e) { return false; }
  }

  function printDoc(kind) {
    const m = outs[kind];
    if (!m) { toast("먼저 문서를 생성해 주세요."); return; }
    if (kind === "board" && !photos.length) { toast("사진을 1장 이상 첨부해 주세요."); return; }
    const sheet = $("svPrintSheet");
    if (!sheet) return;
    sheet.innerHTML = '<div class="sv-page">' + docBodyHTML(m) + "</div>";
    document.body.classList.add("sv-print");
    setTimeout(() => { try { window.print(); } catch (e) { toast("인쇄 창을 열 수 없습니다."); } }, 90);
  }
  if (typeof window !== "undefined") {
    window.addEventListener("afterprint", () => { document.body.classList.remove("sv-print"); });
  }

  /* ==================================================================
     13. 사진 처리
     ================================================================== */
  let pendingSlots = 0;
  function addPhotoFiles(files) {
    const list = Array.prototype.slice.call(files || []).filter((f) => /^image\//.test(f.type));
    if (!list.length) return;
    const room = 4 - photos.length;
    if (room <= 0) { toast("사진은 최대 4장까지 넣을 수 있습니다."); return; }
    const use = list.slice(0, room);
    let done = 0;
    use.forEach((f) => {
      shrinkImage(f, (src) => {
        done++;
        if (src) photos.push({ src: src, cap: "" });
        if (done === use.length) {
          photos = photos.slice(0, 4);
          renderPhotos(); save();
          toast(photos.length + "장의 사진을 넣었습니다. (서버로 보내지 않습니다)");
        }
      });
    });
  }
  function shrinkImage(file, cb) {
    const fr = new FileReader();
    fr.onerror = () => cb(null);
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => cb(null);
      img.onload = () => {
        try {
          const max = 1100;
          let w = img.naturalWidth, h = img.naturalHeight;
          if (!w || !h) { cb(null); return; }
          const r = Math.min(1, max / Math.max(w, h));
          w = Math.round(w * r); h = Math.round(h * r);
          const cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          const ctx = cv.getContext("2d");
          ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          cb(cv.toDataURL("image/jpeg", 0.72));
        } catch (e) { cb(null); }
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  /* ==================================================================
     14. 이벤트
     ================================================================== */
  function setPath(obj, path, val) {
    const parts = path.split(".");
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) { if (!cur[parts[i]]) cur[parts[i]] = {}; cur = cur[parts[i]]; }
    cur[parts[parts.length - 1]] = val;
  }

  function bind() {
    const sec = $("sec-supervision");
    if (!sec || sec._bound) return;
    sec._bound = true;

    sec.addEventListener("input", (e) => {
      const t = e.target;
      if (t.hasAttribute && t.hasAttribute("data-sv")) { setPath(S, t.getAttribute("data-sv"), t.value); save(); }
      if (t.hasAttribute && t.hasAttribute("data-photo-cap")) {
        const i = +t.getAttribute("data-photo-cap");
        if (photos[i]) {
          photos[i].cap = t.value;
          clearTimeout(t._t);
          t._t = setTimeout(() => { save(); if (outs.board) outs.board = buildBoardModel(); }, 300);
        }
      }
    });

    sec.addEventListener("change", (e) => {
      const t = e.target;
      if (t.hasAttribute("data-judge")) {
        const i = +t.getAttribute("data-judge");
        const w = workType();
        if (!S.log.judge[w.id]) S.log.judge[w.id] = {};
        S.log.judge[w.id][i] = t.value;
        t.className = "j-" + t.value;
        save();
      } else if (t.hasAttribute("data-jmemo")) {
        const i = +t.getAttribute("data-jmemo");
        const w = workType();
        if (!S.log.memo[w.id]) S.log.memo[w.id] = {};
        S.log.memo[w.id][i] = t.value;
        save();
      } else if (t.hasAttribute("data-check")) {
        const i = +t.getAttribute("data-check");
        if (!S.done.checks) S.done.checks = {};
        S.done.checks[i] = t.checked;
        const lab = t.closest(".sv-check");
        if (lab) lab.classList.toggle("on", t.checked);
        renderCount(); save();
      } else if (t.hasAttribute("data-sv")) {
        const p = t.getAttribute("data-sv");
        setPath(S, p, t.value);
        if (p === "log.work") { renderPoints(); }
        save();
      } else if (t.id === "svPhotoInput") {
        addPhotoFiles(t.files);
        t.value = "";
      }
    });

    sec.addEventListener("click", (e) => {
      const kindBtn = e.target.closest("[data-kind]");
      if (kindBtn) {
        const id = kindBtn.getAttribute("data-kind");
        const ix = S.spec.kinds.indexOf(id);
        if (ix >= 0) { if (S.spec.kinds.length === 1) { toast("공종은 하나 이상 선택해야 합니다."); return; } S.spec.kinds.splice(ix, 1); }
        else S.spec.kinds.push(id);
        kindBtn.classList.toggle("on", S.spec.kinds.indexOf(id) >= 0);
        kindBtn.querySelector(".ck").textContent = S.spec.kinds.indexOf(id) >= 0 ? "✓" : "＋";
        save(); return;
      }
      const addBtn = e.target.closest("[data-photo-add]");
      if (addBtn) { pendingSlots = +addBtn.getAttribute("data-photo-add"); const f = $("svPhotoInput"); if (f) f.click(); return; }
      const delBtn = e.target.closest("[data-photo-del]");
      if (delBtn) {
        const i = +delBtn.getAttribute("data-photo-del");
        photos.splice(i, 1); renderPhotos(); save();
        toast("사진을 삭제했습니다."); return;
      }
      const act = e.target.closest("[data-act]");
      if (!act) return;
      const a = act.getAttribute("data-act");
      if (a === "bizReload") { renderBiz(); toast("사업성 탭 정보를 다시 불러왔습니다."); }
      else if (a === "genSpec") {
        outs.spec = buildSpecModel();
        renderOut(outs.spec, [["copyPrompt", "🤖 AI 보완용 프롬프트 복사"]]);
        toast("특기 시방서 초안을 만들었습니다.");
      } else if (a === "resetSpec") {
        S.spec = { kinds: SPEC_KINDS.map((k) => k.id), period: "", owner: "", builder: "", note: "" };
        save(); renderSection(); toast("특기 시방서 입력을 초기화했습니다.");
      } else if (a === "genLog") {
        outs.log = buildLogModel(); renderOut(outs.log); toast("감리 일지를 만들었습니다.");
      } else if (a === "genFix") {
        outs.fix = buildFixModel(); renderOut(outs.fix); toast("시정 지시서를 만들었습니다.");
      } else if (a === "genBoard") {
        if (!photos.length) { toast("사진을 1장 이상 넣어 주세요."); return; }
        outs.board = buildBoardModel(); renderOut(outs.board); toast("사진 대지를 만들었습니다. A4 인쇄로 저장하세요.");
      } else if (a === "resetLog") {
        S.log = { date: todayStr(), weather: "맑음", work: "rebar", workers: "", progress: "", content: "", issues: "", order: "", next: "", writer: "", judge: {}, memo: {} };
        photos = []; save(); renderSection(); toast("감리 입력과 사진을 비웠습니다.");
      } else if (a === "genDone") {
        outs.done = buildDoneModel(); renderOut(outs.done); toast("준공 감리 완료 보고서 초안을 만들었습니다.");
      } else if (a === "genShorts") {
        outs.shorts = buildShortsModel(); renderOut(outs.shorts); toast("1분 쇼츠 콘티를 만들었습니다.");
      } else if (a === "resetDone") {
        S.done = { date: todayStr(), supervisor: "", builder: "", owner: "", period: "", checks: {}, comment: "" };
        save(); renderSection(); toast("준공 입력과 체크를 초기화했습니다.");
      }
    });
  }

  /* ==================================================================
     15. 공개 API
     ================================================================== */
  function onShow() {
    if (!built) { load(); renderSection(); }
    else { renderBiz(); }
    const d = new Date();
    if (!S.log.date) { S.log.date = todayStr(); const el = qs('[data-sv="log.date"]'); if (el) el.value = S.log.date; }
    if (!S.done.date) { S.done.date = todayStr(); const el = qs('[data-sv="done.date"]'); if (el) el.value = S.done.date; }
  }

  window.Supervision = { show: onShow, _debug: { S: S, readBiz: readBiz, spec: buildSpecModel, log: buildLogModel, fix: buildFixModel, done: buildDoneModel, shorts: buildShortsModel, text: docText } };

  function boot() {
    if (!document.getElementById("sec-supervision")) return;
    load();
    // 탭이 열리기 전에는 DOM만 준비 (사업성 입력값은 열 때 읽음)
    renderSection();
    built = true;
    if (document.getElementById("app") && !document.getElementById("app").hidden) onShow();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
