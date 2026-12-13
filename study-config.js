/*
 * 學生端公開設定（不放試算表 ID、教師密碼、Google 權杖或學生名冊）。
 *
 * 技術測試設定：允許 S01–S26 與 TEST01；正式研究前必須依研究程序確認名單並關閉 ALLOW_TEST01。
 * bridgeUrl 為 Apps Script 學生端 Web App；bridgeOrigin 為目前 Apps Script bridge iframe 的實際來源。
 * 若日後重新建立 Apps Script 部署，需重新確認此來源主機。
 */
window.FACTOR_STUDY_CONFIG = Object.freeze({
  bridgeUrl: 'https://script.google.com/macros/s/AKfycbxKxu2nFPEAodFMgS2xgaxL9_jCM49OWewvrCs3Ci5tPjL7-LFXe5GMFROxs3EVC0gS/exec',
  bridgeOrigin: 'https://n-pu22q2mwkabzbd2knocza22dtk3lmf3qs2gu52a-0lu-script.googleusercontent.com',
  studySessionCode: 'V1-TECH-TEST',
  dataMode: 'TECH_TEST',
  cycle: 'V1',
  appVersion: 'vra-poe-20261213-r5.1',
  maxQueue: 1000
});
