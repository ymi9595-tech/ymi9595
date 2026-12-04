/* =============================================================
   boot.js — 초기화
   ============================================================= */
'use strict';

(function () {
  function boot() {
    loadState();

    /* 예시 대지: 주소만 미리 두고 값은 비워 둔다 */
    if (!APP.site.address) APP.site.address = '경기도 안성시 공도읍 송원길 35';
    APP.plan.floors = Math.max(0, Math.min(30, Math.round(N(APP.plan.floors) || 0)));
    if (!APP.plan.use) APP.plan.use = 'neigh2';
    APP.feas.parkPlan = APP.feas.parkPlan != null ? APP.feas.parkPlan : 6;

    bindCommon();

    Scale.bind();
    Scale.syncFields();
    Scale.syncFeasFields();
    Scale.render();

    Design.bind();
    Design.syncSite();
    Design.renderChips();

    renderSiteUI();
    if ($('addrInput')) $('addrInput').value = APP.site.address || '';

    /* 마지막 탭 복원 (주소 해시) */
    const h = (location.hash || '').replace('#', '');
    if (['home', 'scale', 'mass', 'ai'].includes(h)) showTab(h);
    else showTab('home');

    /* 저장된 설계안이 있으면 AI 탭에서 복원 */
    if (APP.design && window.Design) {
      /* onShow에서 복원 */
    }

    updateKeyBadge();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
