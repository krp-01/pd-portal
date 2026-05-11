blockExportShortcuts();

let currentData = null;

const sectionTotals = [
  { id:"ooc", title:"DATE OOC", max:5 },
  { id:"ic", title:"DATE IC", max:10 },
  { id:"psiho", title:"Test comportamental / psihologic RP", max:15 },
  { id:"regulament", title:"Test regulament HAOS + RP — nivel avansat", max:25 },
  { id:"situatii", title:"Situații posibile ca polițist — nivel avansat", max:25 },
  { id:"descifrare", title:"Test de descifrare rapidă — nivel avansat", max:15 },
  { id:"trimitere", title:"Trimitere către evaluator", max:5 }
];

const behaviorStatements = [
  { id:"l1", text:"Pot rămâne calm chiar dacă un jucător mă provoacă." },
  { id:"l2", text:"Nu folosesc funcția de polițist pentru răzbunări personale." },
  { id:"l3", text:"Accept ordinele superiorilor, dar refuz acțiunile abuzive sau neregulamentare." },
  { id:"l4", text:"Pot pierde o situație RP fără să mă enervez OOC." },
  { id:"l5", text:"Nu favorizez prieteni, mafii sau persoane cunoscute." },
  { id:"l6", text:"Într-o situație tensionată, comunic înainte să acționez impulsiv." },
  { id:"l7", text:"Nu deschid OOC fără motiv regulamentar." },
  { id:"l8", text:"Pot accepta critică de la un superior fără să devin ironic sau agresiv." },
  { id:"l9", text:"Nu folosesc limbaj jignitor pe chat sau voice." },
  { id:"l10", text:"Înțeleg că PD înseamnă responsabilitate, nu statut." }
];

const quizKeys = {q1:"B", q2:"B", q3:"A", q4:"B", q5:"A", q6:"B", q7:"B", q8:"B", q9:"B", q10:"B", q11:"B", q12:"A", q13:"B", q14:"B", q15:"B"};

const quizQuestions = [
  { id:"q1", text:"În timpul unei urmăriri, un suspect intră cu mașina într-o zonă aglomerată. Care este reacția corectă?", options:{A:"Îl lovești intenționat cu mașina ca să oprești scena rapid.", B:"Continui urmărirea controlat, anunți locația pe radio, ceri sprijin și eviți manevrele nerealiste.", C:"Deschizi OOC și îi spui să oprească fiindcă nu ai chef de urmărire.", D:"Tragi direct fără somație, indiferent de situație."} },
  { id:"q2", text:"Un coleg îți spune pe Discord că un anumit jucător are arme ilegale, dar personajul tău nu a aflat asta IC. Ce faci?", options:{A:"Îl oprești imediat IC și îl percheziționezi.", B:"Folosești informația doar dacă o confirmi printr-o acțiune IC legală și justificată.", C:"Îi spui altui coleg să îl verifice fără motiv IC.", D:"Îl urmărești doar pentru că „știi tu” că are arme."} },
  { id:"q3", text:"Ce este cel mai apropiat de Power Gaming într-o acțiune PD?", options:{A:"„Îl încătușez automat, fără să îi dau șansă să reacționeze și fără RP.”", B:"„Îi cer actele, îi explic motivul opririi și aștept răspuns.”", C:"„Cer sprijin pe radio.”", D:"„Scriu raport după intervenție.”"} },
  { id:"q4", text:"Un suspect este înconjurat de 4 polițiști înarmați, dar refuză orice frică și începe să danseze. Ce problemă RP poate fi aici?", options:{A:"Mixing.", B:"No Fear.", C:"Combat logging.", D:"Fail driving."} },
  { id:"q5", text:"Un civil te provoacă intenționat: trece de 5 ori pe lângă secție, claxonează și spune „hai după mine”. Ce poate fi?", options:{A:"Cop Bait, dacă nu există motiv RP real.", B:"RP obligatoriu de urmărire.", C:"Motiv să îl arestezi direct fără procedură.", D:"Motiv să îl jignești OOC."} },
  { id:"q6", text:"Care este cea mai bună comunicare radio într-o urmărire?", options:{A:"„E aici, veniți repede!”", B:"„Unitatea 21, urmăresc vehicul Sultan negru, 2 ocupanți, direcția Nord pe autostradă, solicit sprijin.”", C:"„Ăsta e prost, prindeți-l!”", D:"Nu spui nimic pe radio ca să nu deranjezi."} },
  { id:"q7", text:"Un jucător rupe scena și scrie OOC că faci abuz. Ce faci?", options:{A:"Îl înjuri OOC fiindcă te-a enervat.", B:"Rămâi calm, continui RP-ul dacă se poate, iar dacă vine staff explici situația civilizat.", C:"Îi dai amendă mai mare ca pedeapsă OOC.", D:"Ieși de pe server ca să eviți ticketul."} },
  { id:"q8", text:"Dacă un superior îți dă un ordin care pare neregulamentar, ce faci?", options:{A:"Îl execuți indiferent de consecințe, pentru că ordinul e ordin.", B:"Ceri clarificare calm, refuzi abuzul dacă este evident și raportezi pe cale ierarhică.", C:"Îl faci de râs pe OOC.", D:"Îți dai demisia instant în mijlocul scenei."} },
  { id:"q9", text:"Un prieten îți cere să îi spui unde sunt patrulele ca să evite poliția. Ce faci?", options:{A:"Îi spui, că e prietenul tău.", B:"Refuzi, pentru că este favorizare și strică RP-ul.", C:"Îi spui doar dacă promite că nu spune nimănui.", D:"Îi dai informații false ca să râzi de el."} },
  { id:"q10", text:"Într-o percheziție, care este varianta cea mai corectă?", options:{A:"Percheziționezi pe oricine, oricând, fără motiv.", B:"Ai un motiv IC clar, explici procedura, păstrezi RP-ul și eviți abuzul.", C:"Percheziționezi doar persoanele care nu îți plac.", D:"Îl pui să îți dea itemele fără scenă RP."} },
  { id:"q11", text:"Ce faci dacă pierzi o scenă RP, dar știi că ai procedat corect?", options:{A:"Te răzbuni pe jucător data viitoare.", B:"Accepți rezultatul, îți păstrezi calmul și continui RP-ul.", C:"Spui OOC că scena nu contează.", D:"Chemi staff fără motiv doar pentru că ai pierdut."} },
  { id:"q12", text:"Ce este Mixing într-o discuție de poliție?", options:{A:"Spui IC: „Am văzut pe Discord că ești mafiot.”", B:"Ceri actele unui șofer IC.", C:"Faci un raport de patrulă.", D:"Ceri backup pe radio."} },
  { id:"q13", text:"Un civil refuză să coboare din mașină, dar nu este agresiv. Ce faci prima dată?", options:{A:"Spargi direct geamul și îl scoți forțat.", B:"Comunici calm, explici motivul, repeți solicitarea și escaladezi doar dacă situația o cere.", C:"Îl insulți ca să reacționeze.", D:"Îl lași să plece fără să notezi nimic."} },
  { id:"q14", text:"Care este cel mai important lucru într-o scenă PD?", options:{A:"Să câștigi scena cu orice preț.", B:"Să faci o scenă corectă, realistă și plăcută pentru toți participanții.", C:"Să dai cât mai multe amenzi.", D:"Să arăți că ai autoritate OOC."} },
  { id:"q15", text:"Ce faci dacă observi că un candidat/coleg PD este bun la tras, dar toxic în comunicare?", options:{A:"Îl accepți, fiindcă skill-ul de tras e tot ce contează.", B:"Îl respingi sau îl trimiți la training, pentru că un polițist toxic strică RP-ul.", C:"Îl pui direct lider, ca să sperie civilii.", D:"Îl lași să facă ce vrea dacă are prieteni în PD."} }
];

const sections = [
  {
    id:"ooc",
    title:"DATE OOC",
    hint:"Date despre candidat, completate sincer.",
    items:[
      { field:"ooc_name", label:"Numele tău", max:0.5, rubric:"Se acordă punctajul dacă numele este completat clar și nu pare pus la mișto." },
      { field:"discord_username", label:"Discord username", max:0.5, rubric:"Se acordă punctajul dacă username-ul de Discord este complet și poate fi verificat." },
      { field:"real_age", label:"Vârsta", max:0.5, rubric:"Se acordă punctajul dacă vârsta este completată și este coerentă." },
      { field:"occupation", label:"Ocupația ta", max:0.5, rubric:"Se acordă punctajul dacă ocupația este completată realist." },
      { field:"sanctions", label:"Ai sancțiuni active sau recente? Dacă da, explică de ce.", max:2, rubric:"0p dacă evită răspunsul sau minte evident; punctaj parțial dacă explică superficial; punctaj maxim dacă răspunde sincer, matur și își asumă situația." },
      { field:"activity_time", label:"Cât timp poți fi activ în PD pe zi?", max:1, rubric:"Se punctează disponibilitatea realistă și asumată, nu promisiunile exagerate." }
    ]
  },
  {
    id:"ic",
    title:"DATE IC",
    hint:"Date din identitatea IC a candidatului.",
    items:[
      { field:"ic_name", label:"Nume și prenume", max:0.5, rubric:"Numele IC trebuie să fie complet și potrivit pentru RP." },
      { field:"ic_age", label:"Vârsta", max:0.5, rubric:"Vârsta IC trebuie să fie completată și să fie credibilă pentru rolul PD." },
      { field:"game_id", label:"ID-ul tău in-game", max:0.5, rubric:"ID-ul trebuie să fie completat clar." },
      { field:"cnp_ic", label:"CNP-ul tău IC", max:0.5, rubric:"CNP-ul IC trebuie completat corect pentru verificare." },
      { field:"ic_education", label:"Studiile tale", max:1, rubric:"Se punctează studiile descrise clar și potrivite pentru povestea IC." },
      { field:"previous_jobs", label:"Joburi anterioare", max:1, rubric:"Se punctează răspunsul coerent, fără contradicții și cu experiență relevantă RP." },
      { field:"ic_description", label:"Descriere IC a personajului, minimum 80 cuvinte", max:2, rubric:"0p dacă este foarte scurtă; punctaj parțial dacă are idei dar este incompletă; punctaj maxim dacă are minimum 80 de cuvinte, logică, seriozitate și poveste IC credibilă." },
      { field:"why_pd", label:"De ce vrei să intri în PD?", max:1, rubric:"Se punctează motivația serioasă, orientată spre RP, disciplină și contribuție la facțiune." },
      { field:"ic_fit", label:"De ce consideri că ești potrivit pentru Poliția Română?", max:1.5, rubric:"Se punctează argumentele mature, exemplele concrete și înțelegerea responsabilității de polițist." },
      { field:"ic_qualities", label:"Enumeră 5 calități IC care te recomandă pentru PD", max:1.5, rubric:"Punctaj maxim dacă enumeră 5 calități potrivite și le formulează credibil IC." }
    ]
  },
  {
    id:"psiho",
    title:"Test comportamental / psihologic RP",
    hint:"Nu este test medical. Este un test de comportament pentru roleplay.",
    items:[
      ...behaviorStatements.map(s => ({ field:s.id, label:s.text, max:0.5, rubric:"Punctează în funcție de cât de potrivit este răspunsul bifat pentru un comportament matur în PD. Verifică dacă se potrivește și cu răspunsurile scrise." })),
      { field:"behavior_1", label:"1. Un suspect te insultă IC în timpul unei opriri. Ce faci?", max:2, rubric:"Punctaj maxim dacă păstrează calmul, nu răspunde OOC/agresiv, continuă procedura și escaladează doar justificat." },
      { field:"behavior_2", label:"2. Un prieten îți cere să îl lași fără amendă sau să îi dai informații din PD. Ce faci?", max:2, rubric:"Punctaj maxim dacă refuză favorizarea, păstrează corectitudinea IC și nu oferă informații din PD." },
      { field:"behavior_3", label:"3. Un coleg PD face abuz de funcție. Ce faci?", max:2, rubric:"Punctaj maxim dacă intervine calm în scenă, limitează abuzul și raportează corect pe cale ierarhică." },
      { field:"behavior_4", label:"4. Pierzi o urmărire și ceilalți râd de tine. Cum reacționezi?", max:2, rubric:"Punctaj maxim dacă acceptă rezultatul RP, rămâne matur și nu transformă situația în conflict OOC." },
      { field:"behavior_5", label:"5. De ce crezi că un polițist slab poate strica RP-ul pe server?", max:2, rubric:"Punctaj maxim dacă explică impactul asupra civililor, facțiunii, realismului, regulamentului și atmosferei serverului." }
    ]
  },
  {
    id:"regulament",
    title:"Test regulament HAOS + RP — nivel avansat",
    hint:"Grilele sunt verificate automat, iar întrebările manuale se punctează după barem.",
    items:[
      ...quizQuestions.map(q => ({ ...q, type:"quiz", max:1, rubric:"1p dacă varianta aleasă este corectă. Evaluatorul poate modifica punctajul doar dacă există un motiv clar." })),
      { field:"rp_manual_1", label:"16. Ce reprezintă termenul PowerGaming (PG)? Dă câte 2 exemple valide.", max:2.5, rubric:"Punctaj maxim dacă definește corect PG și oferă 2 exemple valide, clare și aplicabile în RP." },
      { field:"rp_manual_2", label:"17. Ce reprezintă termenul de Low Effort Roleplay? Dă un exemplu valid.", max:2, rubric:"Punctaj maxim dacă explică lipsa de efort/calitate în RP și oferă un exemplu realist." },
      { field:"rp_manual_3", label:"18. Ce reprezintă termenul de MetaGaming? Oferă 3 exemple valide.", max:2.5, rubric:"Punctaj maxim dacă definește corect folosirea informațiilor OOC în IC și dă 3 exemple valide." },
      { field:"rp_manual_4", label:"19. Dacă o persoană scrie „/me mă duc să mănânc” sau „/me mă duc la toaletă”, se consideră Mixing? Explică de ce.", max:1.5, rubric:"Punctaj maxim dacă explică diferența dintre exprimare IC/OOC, contextul comenzii /me și de ce poate sau nu poate fi mixing." },
      { field:"rp_manual_5", label:"20. Te duci la un jaf, iar mafiotul scrie pe /me că încuie ușile băncii. Se poate considera PowerGaming? Argumentează răspunsul.", max:1.5, rubric:"Punctaj maxim dacă argumentează în funcție de realism, posibilitatea de reacție a celorlalți și contextul scenei RP." }
    ]
  },
  {
    id:"situatii",
    title:"Situații posibile ca polițist — nivel avansat",
    hint:"Răspunsurile trebuie corectate după procedură, calm, realism și proporționalitate.",
    items:[
      { field:"situation_1", label:"1. Oprire complexă în trafic: un vehicul este oprit pentru condus haotic. Șoferul este calm, pasagerul este agresiv verbal, iar al treilea ocupant încearcă să coboare. Scrie procedura ta pas cu pas: comunicare, siguranță, radio, verificări, escaladare.", max:2.5, rubric:"Punctaj maxim dacă include securizarea scenei, comunicare clară, radio, verificări, controlul pasagerilor și escaladare proporțională." },
      { field:"situation_2", label:"2. Urmărire cu risc: suspectul fuge prin oraș, trece pe roșu și intră într-o zonă aglomerată. Cum gestionezi urmărirea fără să faci fail RP sau abuz?", max:2.5, rubric:"Punctaj maxim dacă menține urmărirea controlată, comunică locația, cere sprijin și evită manevrele nerealiste sau abuzive." },
      { field:"situation_3", label:"3. Prieten implicat: oprești un jucător și îți dai seama că este prietenul tău. Are o abatere minoră, dar îți cere să îl ierți. Ce faci IC și ce NU ai voie să faci OOC?", max:2.5, rubric:"Punctaj maxim dacă refuză favorizarea, aplică procedura IC și nu folosește relația OOC pentru avantaj." },
      { field:"situation_4", label:"4. Conflict cu o mafie: un membru de mafie te provoacă intenționat, te filmează și încearcă să te facă să greșești. Cum păstrezi scena corectă?", max:2.5, rubric:"Punctaj maxim dacă rămâne calm, nu răspunde provocărilor, comunică procedural și strânge informații fără abuz." },
      { field:"situation_5", label:"5. Coleg abuziv: colegul tău amenință un civil, ridică tonul și vrea să îi dea amendă fără motiv clar. Ce faci pe moment și ce faci după scenă?", max:2.5, rubric:"Punctaj maxim dacă limitează abuzul calm, protejează scena RP și raportează situația după scenă." },
      { field:"situation_6", label:"6. Scenă medicală: după o intervenție, suspectul este rănit RP, iar civilii țipă că poliția a abuzat. Cum securizezi zona, cum comunici și cum continui RP-ul?", max:2.5, rubric:"Punctaj maxim dacă securizează zona, cheamă ajutor medical, comunică profesionist și continuă RP-ul fără conflict OOC." },
      { field:"situation_7", label:"7. Ordin discutabil: un superior îți cere să faci o percheziție fără motiv IC clar. Cum răspunzi fără să pari nesupus, dar fără să faci abuz?", max:2.5, rubric:"Punctaj maxim dacă cere clarificare, explică problema regulamentară și refuză abuzul într-un mod respectuos." },
      { field:"situation_8", label:"8. Ticket pe tine: un jucător face ticket și spune că ai făcut power gaming. Ce explici staff-ului și cum arăți că ai procedat corect?", max:2.5, rubric:"Punctaj maxim dacă explică civilizat, oferă context IC, dovezi/pași RP și nu atacă persoana OOC." },
      { field:"situation_9", label:"9. Radio haotic: în timpul unei intervenții, 3 colegi vorbesc peste tine, iar informațiile importante se pierd. Ce transmiți și cum organizezi comunicarea?", max:2.5, rubric:"Punctaj maxim dacă prioritizează informațiile, cere disciplină radio și transmite scurt: unitate, locație, situație, nevoie de sprijin." },
      { field:"situation_10", label:"10. Decizie morală: ai de ales între a câștiga scena rapid prin forță sau a face procedura completă, dar mai lentă. Ce alegi și de ce?", max:2.5, rubric:"Punctaj maxim dacă alege procedura corectă, realismul și experiența RP în locul câștigării rapide a scenei." }
    ]
  },
  {
    id:"descifrare",
    title:"Test de descifrare rapidă — nivel avansat",
    hint:"Se testează atenția, logica, viteza și capacitatea de a scrie rapoarte clare.",
    items:[
      { field:"decipher_1", label:"1. Raport cronologic — cerință\n„agentul a observat vehiculul suspect inainte ca dispeceratul sa confirme numarul dar dupa ce martorul a spus culoarea masinii iar soferul nu a fugit decat dupa a doua somatie”", max:2, rubric:"Punctaj maxim dacă transformă textul într-un raport PD clar, neutru și cronologic." },
      { field:"decipher_2", label:"2. Logică intervenție — cerință\n„daca unitatea 12 ajunge dupa unitatea 7 dar inaintea ambulantei iar suspectul plecase inainte sa ajunga unitatea 7 cine a fost primul la scena dintre unitati si cine lipsea deja”", max:1.5, rubric:"Punctaj maxim dacă răspunde logic, scurt și justifică ordinea evenimentelor." },
      { field:"decipher_3", label:"3. Raport neutru — cerință\n„civilul a spus ca politistul l a oprit fara motiv dar camera arata ca vehiculul trecuse pe rosu inainte de oprire iar pasagerul a coborat fara permisiune dupa ce agentul ceruse actele”", max:2, rubric:"Punctaj maxim dacă scrie neutru, fără acuzații inutile și separă afirmațiile de fapte observabile." },
      { field:"decipher_4", label:"4. Escaladare proporțională — cerință\n„nu orice refuz inseamna automat fuga dar orice refuz repetat dupa explicarea motivului poate duce la escaladarea procedurii daca agentul pastreaza comunicarea si proportionalitatea”", max:1.5, rubric:"Punctaj maxim dacă explică în maximum 2 fraze ideea de escaladare graduală și proporțională." },
      { field:"decipher_5", label:"5. Ordine martori/vehicule — cerință\n„martorul a vazut masina albastra dupa masina alba dar inainte de masina neagra iar camera arata ca masina neagra a trecut ultima care masina a trecut prima dintre cele trei daca martorul are dreptate”", max:1.5, rubric:"Punctaj maxim dacă stabilește ordinea corectă și explică raționamentul fără confuzie." },
      { field:"decipher_6", label:"6. Control OOC — cerință\n„un civil te jigneste ic un coleg rade pe radio iar tu esti tentat sa raspunzi ooc scrie ce trebuie sa faci ca sa nu transformi scena intr un conflict ooc”", max:2, rubric:"Punctaj maxim dacă arată autocontrol, continuarea scenei IC și evitarea conflictului OOC." },
      { field:"decipher_7", label:"7. Metagaming / Justificare IC — cerință\n„daca informatia despre arma vine de pe discord dar perchezitia se face in joc fara motiv ic atunci problema nu este arma ci modul in care politistul a ajuns sa actioneze”", max:2, rubric:"Punctaj maxim dacă identifică problema de folosire a informației OOC și explică necesitatea unei justificări IC." },
      { field:"decipher_8", label:"8. Principiu de escaladare PD — cerință\n„un politist bun nu escaladeaza ca sa castige ci escaladeaza doar cand situatia ic cere asta si cand comunicarea nu mai este suficienta”", max:2.5, rubric:"Punctaj maxim dacă transformă ideea într-un principiu PD clar, matur și aplicabil în intervenții." }
    ]
  },
  {
    id:"trimitere",
    title:"Trimitere către evaluator",
    hint:"Confirmările finale ale candidatului.",
    items:[
      { field:"final_confirm", label:"Confirm că am completat sincer și că accept verificarea aplicației de către evaluatorul PD.", max:2.5, rubric:"Punctaj maxim dacă este bifat. Dacă nu este bifat, aplicația trebuie verificată cu atenție." },
      { field:"confirm_staff", label:"Accept că testerii PD pot respinge aplicația dacă observă comportament nepotrivit.", max:2.5, rubric:"Punctaj maxim dacă este bifat. Dacă nu este bifat, candidatul nu confirmă acceptarea regulilor de evaluare." }
    ]
  }
];

function esc(s){
  return String(s ?? "").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));
}

function boolText(v){ return v ? "Da" : "Nu"; }
function numericMax(v){ return Number(v).toString(); }
function scoreId(sectionId, field){ return `score_${sectionId}_${field}`.replace(/[^a-zA-Z0-9_]/g, "_"); }

function defaultScoreForItem(item, d){
  if(item.type === "quiz") return (d[item.id] === quizKeys[item.id]) ? item.max : 0;
  if(item.field === "final_confirm" || item.field === "confirm_staff") return d[item.field] ? item.max : 0;
  return 0;
}

function responseForItem(item, d){
  if(item.type === "quiz"){
    const candidate = d[item.id] || "-";
    const correct = quizKeys[item.id];
    const ok = candidate === correct;
    const choiceRows = Object.entries(item.options || {}).map(([key, text]) => {
      const marker = key === correct ? " corect" : "";
      return `<div class="check-row"><b>${esc(key)}.</b> ${esc(text)}${marker ? ` <span class="correct">(${marker.trim()})</span>` : ""}</div>`;
    }).join("");
    return `
      <div class="checks">${choiceRows}</div>
      <div class="kv"><b>Răspuns candidat</b><span>${esc(candidate)}</span></div>
      <div class="kv"><b>Răspuns corect</b><span>${esc(correct)}</span></div>
      <div class="kv"><b>Rezultat</b><span class="${ok ? "correct" : "wrong"}">${ok ? "Corect" : "Greșit"}</span></div>
    `;
  }
  const value = d[item.field];
  if(typeof value === "boolean") return `<div class="response-box">${boolText(value)}</div>`;
  return `<div class="response-box">${esc(value || "-")}</div>`;
}

function renderScoreInput(sectionId, item, d){
  const id = scoreId(sectionId, item.type === "quiz" ? item.id : item.field);
  const val = defaultScoreForItem(item, d);
  return `
    <div class="score-box">
      <span class="small">Punctaj maxim: <b>${numericMax(item.max)}</b>p</span>
      <label for="${id}">Punctaj acordat</label>
      <input id="${id}" class="score" type="number" min="0" max="${item.max}" step="0.5" data-section="${sectionId}" data-max="${item.max}" value="${val}">
    </div>
  `;
}

function renderItem(sectionId, item, d){
  const title = item.type === "quiz" ? item.text : item.label;
  return `
    <div class="question-card">
      <strong style="white-space:pre-wrap">${esc(title)}</strong>
      <div class="answer-key"><b>Barem:</b> ${esc(item.rubric)}</div>
      ${responseForItem(item, d)}
      ${renderScoreInput(sectionId, item, d)}
    </div>
  `;
}

function renderScoringSections(d){
  let html = "";
  sections.forEach(section => {
    const max = section.items.reduce((sum, item) => sum + Number(item.max || 0), 0);
    html += `
      <section id="score-${section.id}">
        <div class="section-title">
          <div><h2>${esc(section.title)}</h2><p class="hint">${esc(section.hint)}</p></div>
          <div class="badge">${numericMax(max)}P</div>
        </div>
        ${section.items.map(item => renderItem(section.id, item, d)).join("")}
      </section>
    `;
  });
  document.getElementById("scoringArea").innerHTML = html;
  document.querySelectorAll(".score").forEach(input => input.addEventListener("input", updateScore));
  updateScore();
}

function render(dataPack){
  currentData = dataPack;
  const d = dataPack.data || {};
  document.getElementById("loadStatus").className = "note success-note";
  document.getElementById("loadStatus").textContent = "Test încărcat. Trimis la: " + (dataPack.submittedAt || "necunoscut");
  document.getElementById("rawBox").textContent = JSON.stringify(dataPack, null, 2);

  const mainKeys = [
    ["Nume OOC", d.ooc_name],
    ["Discord username", d.discord_username],
    ["Vârstă OOC", d.real_age],
    ["Nume IC", d.ic_name],
    ["Vârstă IC", d.ic_age],
    ["ID in-game", d.game_id],
    ["CNP IC", d.cnp_ic],
    ["Trimis la", dataPack.submittedAt || "-"]
  ];
  document.getElementById("summaryBox").innerHTML = mainKeys.map(([k,v]) => `<div class="kv"><b>${esc(k)}</b><span>${esc(v || "-")}</span></div>`).join("");
  renderScoringSections(d);
}

function updateScore(){
  let total = 0;
  const sectionScores = {};
  const sectionMax = {};

  sectionTotals.forEach(s => { sectionScores[s.id] = 0; sectionMax[s.id] = s.max; });

  document.querySelectorAll(".score").forEach(input => {
    const max = Number(input.dataset.max || input.max || 100);
    let val = Number(input.value || 0);
    val = Math.min(Math.max(val, 0), max);
    if(input.value !== "" && Number(input.value) !== val) input.value = val;
    total += val;
    const sid = input.dataset.section;
    if(sid) sectionScores[sid] = (sectionScores[sid] || 0) + val;
  });

  const maxTotal = sectionTotals.reduce((sum, s) => sum + s.max, 0);
  const percent = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
  document.getElementById("topTotalScore").textContent = total.toFixed(total % 1 ? 1 : 0);
  document.getElementById("topMaxScore").textContent = maxTotal;
  document.getElementById("topPercent").textContent = percent + "%";
  document.getElementById("topBreakdown").innerHTML = sectionTotals.map(s => `${esc(s.title)}: <b>${formatNum(sectionScores[s.id] || 0)}</b> / ${s.max}`).join("<br>");
}

function formatNum(n){ return Number(n).toFixed(Number(n) % 1 ? 1 : 0); }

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

function saveEvaluation(){
  const evaluation = {
    savedAt:new Date().toISOString(),
    candidate: currentData,
    total: document.getElementById("topTotalScore").textContent,
    max: document.getElementById("topMaxScore").textContent,
    scores:Array.from(document.querySelectorAll(".score")).map(i => ({ id:i.id, section:i.dataset.section, value:i.value, max:i.dataset.max }))
  };
  localStorage.setItem("pd_haos_last_evaluation", JSON.stringify(evaluation));
  alert("Evaluarea a fost salvată local în browserul evaluatorului.");
}

loadFromHash();
