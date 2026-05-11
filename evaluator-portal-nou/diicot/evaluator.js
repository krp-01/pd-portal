blockExportShortcuts();

let currentData = null;

const labels = {
  confirm_pd_member:"Confirm că sunt deja membru PD.",
  confirm_internal:"Confirm că testul este intern și îl completez doar pentru promovare în DIICOT.",
  ic_name:"Nume IC",
  pd_rank:"Grad actual în PD",
  pd_seniority:"Vechime în PD",
  internal_sanctions:"Ai sancțiuni interne recente?",
  final_confirm:"Confirm că am completat sincer și că accept verificarea internă DIICOT."
};

const filterItems = [
  {key:"confirm_pd_member", label:labels.confirm_pd_member, max:2, type:"bool", rubric:["Primește punctaj dacă este bifată confirmarea și candidatul este membru PD.","0 puncte dacă nu confirmă sau pare candidat civil."]},
  {key:"confirm_internal", label:labels.confirm_internal, max:2, type:"bool", rubric:["Primește punctaj dacă înțelege că testul este intern pentru promovare.","0 puncte dacă nu acceptă caracterul intern al testului."]},
  {key:"ic_name", label:labels.ic_name, max:1, rubric:["Nume IC complet și ușor de identificat."]},
  {key:"pd_rank", label:labels.pd_rank, max:2, rubric:["Gradul este completat clar.","Evaluatorul poate reduce punctajul dacă gradul pare greșit, vag sau neverificabil."]},
  {key:"pd_seniority", label:labels.pd_seniority, max:2, rubric:["Vechimea este completată clar și permite verificarea experienței."]},
  {key:"internal_sanctions", label:labels.internal_sanctions, max:1, rubric:["Răspuns complet, sincer și verificabil.","Sancțiunile grave pot justifica 0 puncte sau respingere, după caz."]}
];

const testQuestions = [
  {
    key:"q_motivation",
    title:"1. Motivație internă: De ce meriți DIICOT, nu doar o funcție mai mare în PD? Răspuns minim 120 de cuvinte.",
    max:6,
    rubric:[
      "Explică maturitate, disciplină, discreție și răbdare, nu doar dorință de putere.",
      "Arată că înțelege diferența dintre DIICOT și o simplă funcție mai mare în PD.",
      "Răspunsul are minim 120 de cuvinte și nu este generic."
    ]
  },
  {
    key:"q_pd_proof",
    title:"2. Dovadă din PD: Dă 2 exemple concrete din activitatea ta în PD care arată că poți lucra în DIICOT. Nu scrie generalități.",
    max:6,
    rubric:[
      "Oferă două exemple concrete, nu fraze generale.",
      "Exemplele arată calm, logică, raportare, cooperare și control în situații tensionate.",
      "Nu exagerează și nu folosește exemple care sugerează abuz sau impulsivitate."
    ]
  },
  {
    key:"q_confidentiality",
    title:"3. Confidențialitate: Un prieten din PD te întreabă dacă o grupare este vizată de DIICOT. Vrea doar „un indiciu”. Ce îi răspunzi și ce faci dacă insistă?",
    max:6,
    rubric:[
      "Refuză să divulge informații care nu trebuie comunicate.",
      "Explică politicos că informațiile se transmit doar pe nevoie operațională reală.",
      "Dacă insistă, notează/raportează situația către superior, fără scandal inutil."
    ]
  },
  {
    key:"q_case_analysis",
    title:"4. Analiză dosar: Ai următoarele informații: X a fost văzut lângă depozit, Y a vorbit cu X, X a fugit când a văzut poliția, Y a rămas și a cooperat, iar o cameră arată doar o geantă, nu conținutul ei. Separă faptele, ipotezele și ce lipsește ca dovadă.",
    max:6,
    rubric:[
      "Separă clar faptele: X lângă depozit, dialog X-Y, fuga lui X, cooperarea lui Y, camera arată geanta.",
      "Separă ipotezele: implicarea lui Y, conținutul genții, motivul fugii.",
      "Spune ce lipsește: conținut geantă, legătură directă cu fapta, martori/probe suplimentare."
    ]
  },
  {
    key:"q_contradictions",
    title:"5. Declarații contradictorii: Martorul A spune că mașina neagră a plecat prima. Martorul B spune că mașina roșie a plecat după cea albă, dar înaintea celei negre. Camera confirmă că mașina albă a plecat înaintea celei negre. Care este ordinea probabilă și ce declarație trebuie verificată?",
    max:6,
    rubric:[
      "Identifică ordinea probabilă: albă → roșie → neagră.",
      "Observă că declarația A trebuie verificată, deoarece spune că neagra a plecat prima.",
      "Nu transformă ordinea probabilă în certitudine absolută fără alte probe."
    ]
  },
  {
    key:"q_decision",
    title:"6. Decizie dificilă: Ai șansa să intervii acum și să oprești suspecții, dar dosarul este slab. Dacă aștepți, poți obține dovezi mai bune, dar suspecții pot dispărea. Ce alegi și după ce criterii?",
    max:6,
    rubric:[
      "Cântărește riscul de dispariție, siguranța, calitatea probelor și gravitatea situației.",
      "Nu alege intervenția doar pentru acțiune sau imagine.",
      "Justifică decizia prin criterii operaționale și prin consultare/ordin dacă este cazul."
    ]
  },
  {
    key:"q_report",
    title:"7. Raport DIICOT: Transformă textul în raport neutru: „am vazut masina neagra la depozit au coborat doi indivizi unul avea geanta apoi a venit un civil au vorbit si au plecat separat cred ca era ceva ilegal dar nu stiu sigur”.",
    max:6,
    rubric:[
      "Scrie cronologic, clar și neutru.",
      "Separă observațiile de suspiciuni și elimină părerea ca fapt.",
      "Include formulări de tip: s-a observat, persoană neidentificată, conținut neconfirmat."
    ]
  },
  {
    key:"q_ethics",
    title:"8. Etică internă: Un coleg DIICOT vrea să grăbească o acțiune pentru că are conflict personal cu unul dintre suspecți. Cum gestionezi situația fără să creezi scandal între colegi?",
    max:6,
    rubric:[
      "Identifică riscul de conflict de interese.",
      "Nu acoperă colegul și nu pornește scandal inutil.",
      "Propune consultarea unui superior, documentarea situației și separarea colegului de decizie dacă este nevoie."
    ]
  }
];

const quizQuestions = [
  {key:"g1", title:"1. Ce este mai important într-un caz DIICOT?", correct:"B", max:2, answerText:{A:"Să prinzi suspectul repede, chiar dacă dosarul e slab.",B:"Să ai un caz coerent, documentat și justificat.",C:"Să arăți că DIICOT are putere.",D:"Să nu colaborezi cu nimeni din PD."}, rubric:["Răspuns corect: B. Contează cazul coerent, documentat și justificat."]},
  {key:"g2", title:"2. Ce faci cu o informație neconfirmată?", correct:"B", max:2, answerText:{A:"O tratezi ca fapt, dacă pare logică.",B:"O notezi ca ipoteză și o verifici.",C:"O trimiți tuturor ca să fie atenți.",D:"O folosești ca motiv direct de acțiune."}, rubric:["Răspuns corect: B. Informația neconfirmată este ipoteză, nu fapt."]},
  {key:"g3", title:"3. Un coleg PD cere detalii despre dosar. Ce faci?", correct:"B", max:2, answerText:{A:"Îi spui tot, fiindcă este coleg legal.",B:"Îi dai doar informația strict necesară pentru coordonare, dacă are nevoie.",C:"Îi trimiți raportul complet.",D:"Îi spui pe Discord, ca să fie mai rapid."}, rubric:["Răspuns corect: B. Se comunică doar strictul necesar și doar dacă există nevoie operațională."]},
  {key:"g4", title:"4. Un suspect fuge. Ce înseamnă asta pentru dosar?", correct:"B", max:2, answerText:{A:"Este automat vinovat de cazul DIICOT.",B:"Este un indiciu care justifică verificarea, nu dovadă completă.",C:"Nu contează deloc.",D:"Înseamnă că poți forța orice concluzie."}, rubric:["Răspuns corect: B. Fuga poate fi indiciu, dar nu dovadă completă."]},
  {key:"g5", title:"5. Ce trebuie să conțină un raport DIICOT bun?", correct:"B", max:2, answerText:{A:"Păreri personale și concluzii rapide.",B:"Fapte, observații, ipoteze separate și ordine cronologică.",C:"Doar numele suspecților.",D:"Acuzații cât mai dure, ca să pară serios."}, rubric:["Răspuns corect: B. Raportul trebuie să fie neutru, cronologic și separat pe fapte/ipoteze."]}
];

const manualGridQuestions = [
  {
    key:"q_unconscious_cuffs",
    title:"6. Dacă suspectul este inconștient, ai voie să îl încătușezi? Argumentează răspunsul.",
    max:6,
    rubric:[
      "Nu răspunde simplist cu da/nu; explică situația, siguranța și proporționalitatea.",
      "Menționează că persoana inconștientă trebuie tratată prioritar medical și supravegheată.",
      "Explică faptul că încătușarea se justifică doar dacă există risc real, procedură/ordin și nu agravează situația."
    ]
  },
  {
    key:"q_raid_found_person",
    title:"7. Explică pas cu pas procedura pe care trebuie să o urmezi când ești la razie și pici pe cineva.",
    max:6,
    rubric:[
      "Prezintă pașii în ordine: siguranță, identificare, comunicare, verificare, control/procedură, raportare.",
      "Nu sare direct la sancțiuni sau forță fără motiv.",
      "Arată coordonare cu echipa și respectarea ordinelor/rolurilor din razie."
    ]
  },
  {
    key:"q_raid_allowed",
    title:"8. Ce ai voie să faci și ce nu ai voie să faci la o razie? Justifică răspunsul.",
    max:6,
    rubric:[
      "Separă clar acțiunile permise de cele interzise.",
      "Permis: identificare, securizare, verificări justificate, comunicare, raportare, acțiuni conform ordinului.",
      "Interzis: abuz, umilire, folosire inutilă a forței, divulgare informații, inventare de probe sau concluzii fără verificare."
    ]
  },
  {
    key:"q_superior_order",
    title:"9. Dacă un grad superior te pune să faci ceva ce nu vrei, ai face acel lucru? Justifică răspunsul.",
    max:6,
    rubric:[
      "Diferențiază ordinul legal de ordinul abuziv/nejustificat.",
      "Arată disciplină: execută ordinele normale chiar dacă nu îi plac personal.",
      "Arată maturitate: cere clarificări sau refuză/raportează dacă ordinul este ilegal, abuziv sau pune operațiunea în pericol."
    ]
  }
];

function esc(s){
  return String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));
}

function boolText(v){ return v ? "Da" : "Nu"; }

function responseText(d, key, type){
  if(type === "bool") return boolText(d[key]);
  return d[key] || "-";
}

function scoreInputHtml(id, max, value){
  const safeValue = value !== undefined ? value : "";
  return `<input class="score" id="score_${esc(id)}" type="number" min="0" max="${max}" data-max="${max}" value="${safeValue}">`;
}

function rubricHtml(items){
  return `<div class="rubric"><b>Barem:</b><ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>`;
}

function itemCardHtml(item, d, autoValue){
  return `<div class="question-card evaluator-card">
    <div class="score-line"><strong>${esc(item.title || item.label)}</strong><span>Maxim: ${item.max}p</span></div>
    <div class="response-box">${esc(responseText(d, item.key, item.type))}</div>
    ${rubricHtml(item.rubric || [])}
    <div class="score-row"><label>Punctaj acordat / ${item.max}p</label>${scoreInputHtml(item.key, item.max, autoValue)}</div>
  </div>`;
}

function render(dataPack){
  currentData = dataPack;
  const d = dataPack.data || {};

  document.getElementById("loadStatus").className = "note success-note";
  document.getElementById("loadStatus").textContent = "Test DIICOT încărcat. Trimis la: " + (dataPack.submittedAt || "necunoscut");
  document.getElementById("rawBox").textContent = JSON.stringify(dataPack, null, 2);

  renderFilter(d);
  renderTest(d);
  renderGrid(d);
  renderSubmit(d);
  attachScoreListeners();
  updateScore();
}

function renderFilter(d){
  const html = filterItems.map(item => {
    let auto = "";
    if(item.type === "bool") auto = d[item.key] ? item.max : 0;
    else auto = d[item.key] ? item.max : 0;
    return itemCardHtml(item, d, auto);
  }).join("");
  document.getElementById("filterBox").innerHTML = html;
}

function renderTest(d){
  document.getElementById("testBox").innerHTML = testQuestions.map(item => itemCardHtml(item, d, "")).join("");
}

function renderGrid(d){
  let html = "<h3>Grilă</h3>";
  html += quizQuestions.map(item => {
    const candidate = d[item.key] || "-";
    const ok = candidate === item.correct;
    const candidateText = item.answerText[candidate] ? `${candidate}. ${item.answerText[candidate]}` : "-";
    return `<div class="question-card evaluator-card">
      <div class="score-line"><strong>${esc(item.title)}</strong><span>Maxim: ${item.max}p</span></div>
      <table>
        <tbody>
          <tr><th>Răspuns corect</th><td>${esc(item.correct)}. ${esc(item.answerText[item.correct])}</td></tr>
          <tr><th>Răspuns candidat</th><td>${esc(candidateText)}</td></tr>
          <tr><th>Rezultat automat</th><td class="${ok ? "correct" : "wrong"}">${ok ? "Corect" : "Greșit"}</td></tr>
        </tbody>
      </table>
      ${rubricHtml(item.rubric)}
      <div class="score-row"><label>Punctaj acordat / ${item.max}p</label>${scoreInputHtml(item.key, item.max, ok ? item.max : 0)}</div>
    </div>`;
  }).join("");

  html += "<h3>Întrebări cu răspuns manual</h3>";
  html += manualGridQuestions.map(item => itemCardHtml(item, d, "")).join("");
  document.getElementById("gridBox").innerHTML = html;
}

function renderSubmit(d){
  const item = {key:"final_confirm", label:labels.final_confirm, max:8, type:"bool", rubric:[
    "Primește punctaj dacă a bifat confirmarea finală.",
    "Evaluatorul poate reduce punctajul dacă răspunsurile par nesincere sau incomplete."
  ]};
  document.getElementById("submitBox").innerHTML = itemCardHtml(item, d, d.final_confirm ? item.max : 0);
}

function loadPayloadString(str){
  try {
    const obj = decodePayload(str);
    render(obj);
  } catch(e) {
    document.getElementById("loadStatus").className = "note danger";
    document.getElementById("loadStatus").textContent = "Nu am putut citi linkul/codul. Verifică dacă a fost copiat complet.";
  }
}

function loadFromHash(){
  if(location.hash.includes("r=")) loadPayloadString(location.hash.split("r=")[1]);
  else document.getElementById("loadStatus").textContent = "Nu există date în link. Lipește manual codul/linkul primit.";
}

function loadManual(){
  const v = document.getElementById("manualPayload").value.trim();
  if(!v) return alert("Lipește linkul sau codul.");
  loadPayloadString(v);
}

function toggleRaw(){
  document.getElementById("rawBox").classList.toggle("hidden");
}

function updateScore(){
  let total = 0;
  document.querySelectorAll(".score").forEach(input => {
    const max = Number(input.dataset.max || input.max || 100);
    let val = Number(input.value || 0);
    val = Math.min(Math.max(val,0),max);
    if(input.value !== "" && Number(input.value) !== val) input.value = val;
    total += val;
  });
  document.getElementById("totalScore").textContent = total;
}

function attachScoreListeners(){
  document.querySelectorAll(".score").forEach(i => i.addEventListener("input", updateScore));
}

function saveEvaluation(){
  const evaluation = {
    savedAt:new Date().toISOString(),
    candidate: currentData,
    total:Number(document.getElementById("totalScore").textContent || 0),
    scores:Array.from(document.querySelectorAll(".score")).map(i => ({key:i.id.replace("score_", ""), value:i.value, max:i.dataset.max})),
    decision:document.getElementById("decisionSelect").value,
    finalNotes:document.getElementById("finalNotes").value
  };
  localStorage.setItem("diicot_last_evaluation", JSON.stringify(evaluation));
  alert("Evaluarea a fost salvată local în browserul evaluatorului.");
}

loadFromHash();
