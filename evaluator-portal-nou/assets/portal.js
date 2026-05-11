const ADMIN_EMAIL = "exemplu@gmail.com";
const ADMIN_ACCESS_CODE = "haos-admin-2026";
const ADMIN_SESSION_KEY = "evaluator_admin_session_v1";
const REQUESTS_KEY = "evaluator_access_requests_v1";
const TOKENS_KEY = "evaluator_access_tokens_v1";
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
function fmtDate(value){
  if(!value) return "-";
  try { return new Date(value).toLocaleString("ro-RO"); } catch { return value; }
}
function escapeHtml(str){
  return String(str ?? "").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
}
function extractCode(input){
  let s = String(input || "").trim();
  if(!s) return "";
  try { s = decodeURIComponent(s); } catch {}
  if (s.includes("#r=")) return s.split("#r=")[1].split("&")[0].trim();
  if (s.includes("#payload=")) return s.split("#payload=")[1].split("&")[0].trim();
  if (s.includes("?r=")) return s.split("?r=")[1].split("&")[0].trim();
  if (s.includes("payload=")) return s.split("payload=")[1].split("&")[0].trim();
  return s;
}
function typeLabel(type){
  return {pd:"Evaluator PD",diicot:"Evaluator DIICOT",penitenciar:"Evaluator Penitenciar"}[type] || type;
}
function evaluatorUrl(item){
  const code = item.code || "";
  const id = encodeURIComponent(item.id);
  if(item.type === "pd") return `pd/evaluator.html?id=${id}#r=${code}`;
  if(item.type === "diicot") return `diicot/evaluator.html?id=${id}#r=${code}`;
  return `penitenciar/index.html?id=${id}#payload=${code}`;
}
function getTokenFromUrl(){ return new URLSearchParams(location.search).get("token") || localStorage.getItem("evaluator_active_token") || ""; }
function isApprovedToken(token){
  if(!token) return false;
  return readStore(TOKENS_KEY).some(t => t.token === token && t.status === "approved");
}
function ensureAccess(){
  const token = getTokenFromUrl();
  if(!isApprovedToken(token)){
    document.body.innerHTML = `<div class="wrap"><section class="hero"><p class="eyebrow">Acces necesar</p><h1>Nu ai acces confirmat</h1><p>Trimite cerere de acces sau intră cu linkul primit după confirmare.</p><div class="actions"><a class="btn" href="index.html">Trimite cerere</a></div></section></div>`;
    return null;
  }
  localStorage.setItem("evaluator_active_token", token);
  return token;
}

function isAdminAuthorized(){
  try { return localStorage.getItem(ADMIN_SESSION_KEY) === "approved"; }
  catch { return false; }
}
function setAdminAuthorized(){ localStorage.setItem(ADMIN_SESSION_KEY, "approved"); }
function clearAdminAuthorized(){ localStorage.removeItem(ADMIN_SESSION_KEY); }
function validateAdmin(email, code){
  return String(email || "").trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && String(code || "").trim() === ADMIN_ACCESS_CODE;
}
