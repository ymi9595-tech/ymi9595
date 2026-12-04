/* =====================================================================
   🏛️ 세움터 확인 탭 보강 — 인허가 진행 현황판 + 감리·시방서 체크 메모
   · 세움터 표(CSV/TSV) 붙여넣기 또는 직접 행 추가
   · 접수 · 보완 · 협의 · 허가완료 4단계 보드
   · 모든 내용은 localStorage 에만 저장 (서버 전송 없음)
   ===================================================================== */
(function () {
  "use strict";
  const K_BOARD = "archfu_eais_board_v1";
  const K_SUP = "archfu_supervision_v1";

  const ST = [
    { v: "recv", t: "접수", cls: "recv" },
    { v: "fix", t: "보완", cls: "fix" },
    { v: "neg", t: "협의", cls: "neg" },
    { v: "done", t: "허가완료", cls: "done" }
  ];

  const SUP_ITEMS = [
    ["log", "감리 일지", "주 1회 이상 기록·서명"],
    ["spec", "시방서·공사범위", "설계도서와 시방서 공사범위 일치"],
    ["mat", "자재 승인서", "샘플·성적서 제출 후 승인"],
    ["safe", "안전관리계획", "작업허가·안전교육 기록"],
    ["meet", "공정·품질 회의", "회의록 배포·조치 확인"],
    ["test", "시험성적서", "콘크리트·철근·용접 시험"],
    ["chg", "변경 설계·도면", "변경 대장과 배부 이력"],
    ["close", "준공 서류", "감리보고서·유지관리 지침"]
  ];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);
  const uid = () => "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  let rows = [];
  let sup = {};

  function load() {
    try { const r = JSON.parse(localStorage.getItem(K_BOARD) || "[]"); rows = Array.isArray(r) ? r : []; } catch (e) { rows = []; }
    try { sup = JSON.parse(localStorage.getItem(K_SUP) || "{}") || {}; } catch (e) { sup = {}; }
  }
  function saveRows() { try { localStorage.setItem(K_BOARD, JSON.stringify(rows)); } catch (e) { } }
  function saveSup() { try { localStorage.setItem(K_SUP, JSON.stringify(sup)); } catch (e) { } }

  function normStatus(txt) {
    const t = String(txt || "");
    if (/완료|허가|승인|고시/.test(t)) return "done";
    if (/보완|재접수|반려/.test(t)) return "fix";
    if (/협의|검토|심의|부서/.test(t)) return "neg";
    return "recv";
  }

  function splitLine(line, delim) {
    const out = [];
    let cur = "", q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { q = !q; continue; }
      if (ch === delim && !q) { out.push(cur.trim()); cur = ""; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  function parseTable(text) {
    const lines = String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const added = [];
    lines.forEach((line, idx) => {
      const delim = line.indexOf("\t") >= 0 ? "\t" : (line.indexOf(",") >= 0 ? "," : (/\s{2,}/.test(line) ? "\u0000" : "|"));
      let cells;
      if (delim === "\u0000") cells = line.split(/\s{2,}/).map((c) => c.trim());
      else if (delim === "|") cells = [line];
      else cells = splitLine(line, delim);
      if (!cells.length) return;
      const joined = cells.join(" ");
      if (idx === 0 && /접수번호|현장명|민원명|공사명|상태/.test(joined) && !/접수\s*$/.test(joined)) return;
      if (cells.length === 1 && !/접수|보완|협의|허가/.test(joined)) return;
      const no = cells[0] || "";
      const site = cells[1] || cells[0] || "";
      let date = "";
      let status = "recv";
      let memo = "";
      cells.forEach((c, i) => {
        if (/^\d{4}[-.\/]\d{1,2}[-.\/]\d{1,2}$/.test(c) && !date) date = c.replace(/\./g, "-").replace(/\//g, "-");
        if (/접수|보완|협의|허가|완료|반려|심의/.test(c) && i > 0) status = normStatus(c);
      });
      memo = cells.slice(3).filter((c) => !/^$/.test(c) && !/접수|보완|협의|허가완료/.test(c)).join(" ");
      if (!no && !site) return;
      added.push({ id: uid(), no: no, site: site, date: date, status: status, memo: memo });
    });
    return added;
  }

  function render() {
    const board = $("ebBoard");
    const sum = $("ebSum");
    if (!board) return;

    if (sum) {
      sum.innerHTML = ST.map((s) => {
        const n = rows.filter((r) => r.status === s.v).length;
        return `<span class="eb-chip ${s.cls}">${s.t} <b>${n}</b></span>`;
      }).join("") + `<span class="eb-chip all">전체 <b>${rows.length}</b></span>`;
    }

    board.innerHTML = ST.map((s) => {
      const list = rows.filter((r) => r.status === s.v);
      return `<div class="eb-col ${s.cls}">
        <div class="eb-colhead">${s.t}<span>${list.length}</span></div>
        ${list.length ? list.map((r) => `
          <div class="eb-card">
            <b>${esc(r.site || "(현장명 없음)")}</b>
            <small>${esc(r.no || "")}${r.date ? " · " + esc(r.date) : ""}</small>
            ${r.memo ? `<p>${esc(r.memo)}</p>` : ""}
            <div class="eb-cardact">
              <select data-mv="${r.id}">${ST.map((x) => `<option value="${x.v}"${x.v === r.status ? " selected" : ""}>${x.t}</option>`).join("")}</select>
              <button type="button" data-del="${r.id}" title="삭제">✕</button>
            </div>
          </div>`).join("") : `<div class="eb-empty">없음</div>`}
      </div>`;
    }).join("");

    board.querySelectorAll("[data-mv]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const r = rows.find((x) => x.id === sel.dataset.mv);
        if (r) { r.status = sel.value; saveRows(); render(); }
      });
    });
    board.querySelectorAll("[data-del]").forEach((b) => {
      b.addEventListener("click", () => {
        rows = rows.filter((x) => x.id !== b.dataset.del);
        saveRows(); render();
      });
    });
  }

  function renderSup() {
    const host = $("supList");
    if (!host) return;
    host.innerHTML = SUP_ITEMS.map(([k, name, hint]) => {
      const cur = sup[k] || {};
      return `<div class="sup-row">
        <label class="sup-check"><input type="checkbox" data-sup="${k}"${cur.ok ? " checked" : ""}> <b>${name}</b></label>
        <span class="sup-hint">${hint}</span>
        <input type="text" data-supmemo="${k}" value="${esc(cur.memo || "")}" placeholder="확인일·담당·비고">
      </div>`;
    }).join("");
    host.querySelectorAll("[data-sup]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const k = cb.dataset.sup;
        sup[k] = sup[k] || {};
        sup[k].ok = cb.checked;
        saveSup();
      });
    });
    host.querySelectorAll("[data-supmemo]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const k = inp.dataset.supmemo;
        sup[k] = sup[k] || {};
        sup[k].memo = inp.value;
        saveSup();
      });
    });
  }

  function bind() {
    if (!$("ebBoard")) return;
    const stSel = $("ebStatus");
    if (stSel && !stSel.options.length) {
      stSel.innerHTML = ST.map((s) => `<option value="${s.v}">${s.t}</option>`).join("");
    }
    $("ebAdd").addEventListener("click", () => {
      const no = $("ebNo").value.trim();
      const site = $("ebSite").value.trim();
      if (!no && !site) return;
      rows.push({ id: uid(), no: no, site: site, date: $("ebDate").value || "", status: $("ebStatus").value, memo: "" });
      $("ebNo").value = ""; $("ebSite").value = ""; $("ebDate").value = "";
      saveRows(); render();
    });
    $("ebImport").addEventListener("click", () => {
      const txt = $("ebPaste").value;
      const added = parseTable(txt);
      if (!added.length) {
        const out = $("ebPasteOut");
        if (out) out.textContent = "가져올 행을 찾지 못했습니다. 세움터 표를 헤더 포함해 그대로 복사해 보세요.";
        return;
      }
      rows = rows.concat(added);
      $("ebPaste").value = "";
      saveRows(); render();
      const out = $("ebPasteOut");
      if (out) out.textContent = `${added.length}행을 현황판에 넣었습니다. 단계는 표의 상태 문구로 자동 분류했습니다.`;
    });
    $("ebClear").addEventListener("click", () => {
      if (!rows.length) return;
      if (!window.confirm("현황판의 모든 행을 지울까요? (되돌릴 수 없습니다)")) return;
      rows = [];
      saveRows(); render();
    });
  }

  function boot() {
    load();
    bind();
    render();
    renderSup();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
