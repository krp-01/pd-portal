(function(){
  const TESTS_KEY = "evaluator_tests_queue_v1";
  function uid(prefix="id"){
    if (window.crypto && crypto.randomUUID) return `${prefix}_${crypto.randomUUID()}`;
    return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }
  function readStore(key, fallback=[]){
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  }
  function writeStore(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
  function esc(str){ return String(str ?? "").replace(/[&<>'\"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'\"':"&quot;"}[c])); }
  function getParam(name){ return new URLSearchParams(location.search).get(name) || ""; }
  function detectType(){
    const path = location.pathname.toLowerCase();
    const title = document.title.toLowerCase();
    if(path.includes("diicot") || title.includes("diicot")) return "diicot";
    if(path.includes("pd") || title.includes("pd")) return "pd";
    return "penitenciar";
  }
  function typeLabel(type){ return {pd:"Evaluator PD", diicot:"Evaluator DIICOT", penitenciar:"Evaluator Penitenciar"}[type] || type; }
  function hashPayload(){
    const h = location.hash || "";
    let m = h.match(/#r=([^&]+)/) || h.match(/#payload=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : "";
  }
  function dashboardHref(){
    const token = localStorage.getItem("evaluator_active_token") || "";
    return `../dashboard.html${token ? `?token=${encodeURIComponent(token)}` : ""}`;
  }
  function getCurrentItem(){
    const id = getParam("id");
    if(!id) return null;
    return readStore(TESTS_KEY).find(t => t.id === id) || null;
  }
  function collectTotal(){
    const txt = id => document.getElementById(id)?.textContent?.trim();
    if(txt("topTotalScore")) return `${txt("topTotalScore")} / ${txt("topMaxScore") || "100"}`;
    if(txt("totalScore")) return `${txt("totalScore")} / 100`;
    if(txt("finalScore")) return txt("finalScore");
    return "-";
  }
  function collectInputs(){
    const scores = Array.from(document.querySelectorAll('input.score, input.manual-points')).map(input => ({
      id: input.id || input.name || "",
      value: input.value,
      max: input.dataset.max || input.max || "",
      section: input.dataset.section || input.dataset.type || ""
    }));
    const evaluatorNotes = Array.from(document.querySelectorAll('textarea')).filter(t => !["manualPayload","payloadInput"].includes(t.id)).map((t, index) => ({
      id: t.id || t.name || `textarea_${index+1}`,
      value: t.value
    }));
    const decisions = Array.from(document.querySelectorAll('select')).map((s, index) => ({
      id: s.id || s.name || `select_${index+1}`,
      value: s.value
    }));
    return {scores, evaluatorNotes, decisions};
  }
  function saveTesterFields(){
    const data = {
      discord: document.getElementById('testerDiscordUsername')?.value?.trim() || "",
      proof: document.getElementById('testerYoutubeProof')?.value?.trim() || ""
    };
    localStorage.setItem(`tester_details_${detectType()}`, JSON.stringify(data));
  }
  function loadTesterFields(){
    const item = getCurrentItem();
    const saved = item?.evaluation ? {discord:item.evaluation.testerDiscord || "", proof:item.evaluation.testerProofLink || ""} : JSON.parse(localStorage.getItem(`tester_details_${detectType()}`) || "{}");
    const d = document.getElementById('testerDiscordUsername');
    const p = document.getElementById('testerYoutubeProof');
    if(d && saved.discord) d.value = saved.discord;
    if(p && saved.proof) p.value = saved.proof;
  }
  function finishCorrection(){
    const type = detectType();
    const itemId = getParam("id") || uid("test");
    const testerDiscord = document.getElementById('testerDiscordUsername')?.value?.trim() || "";
    const testerProofLink = document.getElementById('testerYoutubeProof')?.value?.trim() || "";
    if(!testerDiscord || !testerProofLink){
      alert('Completează Discord Username și link-ul YouTube cu dovada testului înainte de finalizare.');
      return;
    }
    if(typeof window.saveEvaluation === 'function'){
      try { window.saveEvaluation(); } catch(e) {}
    }
    saveTesterFields();
    const collected = collectInputs();
    const evaluation = {
      type,
      typeLabel: typeLabel(type),
      completedAt: new Date().toISOString(),
      testerDiscord,
      testerProofLink,
      total: collectTotal(),
      pageTitle: document.title,
      scores: collected.scores,
      evaluatorNotes: collected.evaluatorNotes,
      decisions: collected.decisions,
      rawPayload: hashPayload(),
      url: location.href
    };
    const tests = readStore(TESTS_KEY);
    const index = tests.findIndex(t => t.id === itemId);
    if(index >= 0){
      tests[index] = {...tests[index], status:'corrected', completedAt:evaluation.completedAt, evaluation};
    } else {
      tests.unshift({id:itemId, type, candidateName:"Test corectat direct", code:hashPayload(), status:'corrected', createdAt:new Date().toISOString(), completedAt:evaluation.completedAt, evaluation});
    }
    writeStore(TESTS_KEY, tests);
    const status = document.getElementById('finishStatus');
    if(status){
      status.className = 'tester-status success';
      status.innerHTML = `Corectarea a fost finalizată. Testul a fost mutat automat în <b>Teste Corectate</b>. <a href="${dashboardHref()}">Înapoi la dashboard</a>`;
    }
    alert('Corectare finalizată. Testul a fost mutat în Teste Corectate.');
  }
  function injectStyles(){
    const style = document.createElement('style');
    style.textContent = `
      .tester-details-panel,.finish-correction-panel{border:1px solid rgba(255,255,255,.14);background:linear-gradient(145deg,rgba(17,26,51,.92),rgba(22,33,63,.78));border-radius:20px;padding:20px;margin:18px 0;box-shadow:0 12px 32px rgba(0,0,0,.18)}
      .tester-details-panel h2,.finish-correction-panel h2{margin:0 0 10px!important;color:#fff!important;font-size:1.35rem!important}
      .tester-details-panel p,.finish-correction-panel p{color:#bfcbea!important;margin:0 0 12px!important;line-height:1.55!important}
      .tester-grid{display:grid;grid-template-columns:1fr;gap:14px}.tester-grid label{display:block;color:#eef3ff!important;font-weight:800!important}.tester-grid input{width:100%;margin-top:7px;border:1px solid rgba(255,255,255,.15);background:#0b1228;color:#fff;border-radius:13px;padding:12px;font:inherit;box-sizing:border-box}
      .tester-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}.tester-btn{border:0;border-radius:13px;padding:12px 15px;font-weight:900;cursor:pointer;text-decoration:none;background:linear-gradient(135deg,#64d2ff,#9b7cff);color:#06101f!important;display:inline-flex;align-items:center;justify-content:center}.tester-btn.secondary{background:#223154;color:#fff!important;border:1px solid rgba(255,255,255,.13)}
      .tester-status{margin-top:12px;border-radius:14px;padding:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#dfe8ff}.tester-status.success{border-color:rgba(85,217,139,.4);background:rgba(85,217,139,.12);color:#d9ffe9}.tester-status a{color:#fff!important;font-weight:900}.tester-mini{display:inline-flex;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px 9px;color:#c9d8ff;margin-bottom:8px;font-weight:800;font-size:.85rem}
      @media(min-width:760px){.tester-grid{grid-template-columns:1fr 1.4fr}}
    `;
    document.head.appendChild(style);
  }
  function injectPanels(){
    const main = document.querySelector('main') || document.body;
    const type = detectType();
    const topPanel = document.createElement('section');
    topPanel.className = 'tester-details-panel';
    topPanel.innerHTML = `
      <span class="tester-mini">${typeLabel(type)}</span>
      <h2>0. Detaliile tester-ului:</h2>
      <p>Completează aceste date înainte de corectarea/finalizarea testului.</p>
      <div class="tester-grid">
        <label>Discord Username
          <input id="testerDiscordUsername" type="text" placeholder="Ex: tester#0000 sau username" autocomplete="off" />
        </label>
        <label>Link-ul de pe YouTube videoclipuri nelistate cu dovada testului
          <input id="testerYoutubeProof" type="url" placeholder="https://www.youtube.com/watch?v=..." autocomplete="off" />
        </label>
      </div>
      <div class="tester-actions"><a class="tester-btn secondary" href="${dashboardHref()}">Înapoi la dashboard</a></div>
    `;
    main.insertBefore(topPanel, main.firstElementChild || null);

    const finishPanel = document.createElement('section');
    finishPanel.className = 'finish-correction-panel';
    finishPanel.innerHTML = `
      <h2>Finalizare corectare</h2>
      <p>După ce ai acordat punctajele și ai completat observațiile, apasă butonul de mai jos.</p>
      <div class="tester-actions"><button type="button" class="tester-btn" id="finishCorrectionBtn">Corectare finalizată</button><a class="tester-btn secondary" href="${dashboardHref()}">Vezi teste corectate</a></div>
      <div id="finishStatus" class="tester-status">Testul este încă în categoria Teste în așteptare până apeși Corectare finalizată.</div>
    `;
    main.appendChild(finishPanel);
    document.getElementById('finishCorrectionBtn').addEventListener('click', finishCorrection);
    ['testerDiscordUsername','testerYoutubeProof'].forEach(id => document.getElementById(id)?.addEventListener('input', saveTesterFields));
    loadTesterFields();
  }
  document.addEventListener('DOMContentLoaded', () => { injectStyles(); injectPanels(); });
})();
