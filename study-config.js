/*
 * 學生端公開設定（不放試算表 ID、教師密碼、Google 權杖或學生名冊）。
 *
 * 技術測試設定：僅允許 TEST01，正式研究前必須改為正式匿名代碼並關閉 ALLOW_TEST01。
 * bridgeUrl 為 Apps Script 學生端 Web App；bridgeOrigin 留空，由受信任 iframe 回報重新導向後的實際來源。
 * Apps Script 伺服器仍以 ALLOWED_ORIGINS 驗證 GitHub Pages parent origin。
 */
window.FACTOR_STUDY_CONFIG = Object.freeze({
  bridgeUrl: 'https://script.google.com/macros/s/AKfycbxKxu2nFPEAodFMgS2xgaxL9_jCM49OWewvrCs3Ci5tPjL7-LFXe5GMFROxs3EVC0gS/exec',
  bridgeOrigin: '',
  studySessionCode: 'V1-TECH-TEST',
  cycle: 'V1',
  appVersion: 'storybook-garden-official-v1',
  maxQueue: 1000
});
