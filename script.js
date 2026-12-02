const magdyPenaltyImageUrl = "";
const questions = [
  {type:"CHOISIS",question:"Quelle est la première étape pour trouver la médiane d'une série de données ?",options:["Ranger les données dans l'ordre croissant","Calculer la moyenne","Trouver le maximum"],answer:"Ranger les données dans l'ordre croissant",supportHint:"Range d'abord les nombres du plus petit au plus grand.",mmarkAdvice:"Astuce M.MARK : Toujours ordonner avant de chercher le centre.",explanation:"On range les données dans l'ordre croissant ou décroissant avant de chercher la médiane."},
  {type:"COMPLETE",question:"Complète : La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.",answer:"médiane",supportHint:"Elle est au milieu après classement.",mmarkAdvice:"Astuce M.MARK : Écris médiane.",explanation:"La médiane partage la série ordonnée en deux moitiés égales."},
  {type:"CHOISIS",question:"Série : 11 ; 7 ; 6 ; 4 ; 9. Quel est l'ordre croissant ?",options:["4 ; 6 ; 7 ; 9 ; 11","11 ; 9 ; 7 ; 6 ; 4","4 ; 7 ; 6 ; 9 ; 11"],answer:"4 ; 6 ; 7 ; 9 ; 11",supportHint:"Du plus petit (4) au plus grand (11).",mmarkAdvice:"Astuce M.MARK : Vérifie l'ordre de chaque nombre.",explanation:"Ordre croissant : 4 ; 6 ; 7 ; 9 ; 11."},
  {type:"COMPLETE",question:"Série : 11 ; 7 ; 6 ; 4 ; 9. Quelle est la médiane ?",answer:"7",supportHint:"Ordre : 4 ; 6 ; 7 ; 9 ; 11 (5 valeurs).",mmarkAdvice:"Astuce M.MARK : C'est le 3ème nombre.",explanation:"La médiane est 7."},
  {type:"CHOISIS",question:"Série : 11 ; 7 ; 6 ; 4 ; 9. Quel est le rang de la médiane ?",options:["3ème","2ème","4ème"],answer:"3ème",supportHint:"Compte la position de 7 après classement.",mmarkAdvice:"Astuce M.MARK : 4 (1er), 6 (2ème), 7 (3ème).",explanation:"Le rang de la médiane est 3ème."},
  {type:"COMPLETE",question:"Données : 12 ; 20 ; 10 ; 6 ; 8 ; 14. Range dans l'ordre croissant (avec ;).",answer:"6 ; 8 ; 10 ; 12 ; 14 ; 20",supportHint:"De 6 jusqu'à 20.",mmarkAdvice:"Astuce M.MARK : Classe les 6 nombres.",explanation:"Ordre croissant : 6 ; 8 ; 10 ; 12 ; 14 ; 20."},
  {type:"CHOISIS",question:"Données : 12 ; 20 ; 10 ; 6 ; 8 ; 14. Le nombre de valeurs est-il pair ou impair ?",options:["Pair","Impair"],answer:"Pair",supportHint:"Il y a 6 valeurs.",mmarkAdvice:"Astuce M.MARK : 6 est divisible par 2.",explanation:"Il y a 6 valeurs, donc c'est pair."},
  {type:"COMPLETE",question:"Données : 12 ; 20 ; 10 ; 6 ; 8 ; 14. Calcule la médiane.",answer:"11",supportHint:"(10 + 12) / 2.",mmarkAdvice:"Astuce M.MARK : 22 / 2 = 11.",explanation:"La médiane est (10 + 12) / 2 = 11."},
  {type:"CHOISIS",question:"Combien de points clés résume un diagramme en boîte ?",options:["5 points clés","3 points clés","4 points clés"],answer:"5 points clés",supportHint:"Min, Q1, médiane, Q3, Max.",mmarkAdvice:"Astuce M.MARK : 5 repères principaux.",explanation:"Un diagramme en boîte repose sur 5 points clés."},
  {type:"COMPLETE",question:"Série : 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21. Quel est le minimum ?",answer:"5",supportHint:"La plus petite valeur.",mmarkAdvice:"Astuce M.MARK : Cherche le plus petit nombre.",explanation:"Le minimum est 5."},
  {type:"CHOISIS",question:"Série : 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21. Quel est le maximum ?",options:["21","18","15"],answer:"21",supportHint:"La plus grande valeur.",mmarkAdvice:"Astuce M.MARK : Cherche la plus grande valeur.",explanation:"Le maximum est 21."},
  {type:"COMPLETE",question:"Série ordonnée : 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21. Quelle est la médiane ?",answer:"12",supportHint:"La 4ème valeur sur 7.",mmarkAdvice:"Astuce M.MARK : 3 avant et 3 après.",explanation:"La médiane est 12."},
  {type:"CHOISIS",question:"Quelle est la définition du premier quartile (Q1) ?",options:["La médiane de la moitié inférieure des données","La médiane de la moitié supérieure des données","La plus grande valeur"],answer:"La médiane de la moitié inférieure des données",supportHint:"Partie basse des données.",mmarkAdvice:"Astuce M.MARK : Q1 = moitié inférieure.",explanation:"Q1 est la médiane de la moitié inférieure."},
  {type:"COMPLETE",question:"Série : 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21. Quel est Q1 ?",answer:"7",supportHint:"Moitié inférieure : 5 ; 7 ; 8.",mmarkAdvice:"Astuce M.MARK : Milieu de 5 ; 7 ; 8.",explanation:"Q1 est 7."},
  {type:"CHOISIS",question:"Quelle est la définition du troisième quartile (Q3) ?",options:["La médiane supérieure des données","La plus petite valeur","La moyenne totale"],answer:"La médiane supérieure des données",supportHint:"Partie haute des données.",mmarkAdvice:"Astuce M.MARK : Q3 = moitié supérieure.",explanation:"Q3 est la médiane de la moitié supérieure."},
  {type:"COMPLETE",question:"Série : 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21. Quel est Q3 ?",answer:"18",supportHint:"Moitié supérieure : 15 ; 18 ; 21.",mmarkAdvice:"Astuce M.MARK : Milieu de 15 ; 18 ; 21.",explanation:"Q3 est 18."},
  {type:"CHOISIS",question:"Segment à gauche reliant le minimum à Q1 ?",options:["Moustache inférieure","Moustache supérieure","Médiane"],answer:"Moustache inférieure",supportHint:"Côté gauche des petites valeurs.",mmarkAdvice:"Astuce M.MARK : À gauche = inférieure.",explanation:"C'est la moustache inférieure."},
  {type:"COMPLETE",question:"Complète : Le segment à droite reliant Q3 au maximum s'appelle la ________.",answer:"moustache supérieure",supportHint:"À droite vers le maximum.",mmarkAdvice:"Astuce M.MARK : Écris moustache supérieure.",explanation:"C'est la moustache supérieure."},
  {type:"CHOISIS",question:"Combien de lignes verticales forment le rectangle (la boîte) ?",options:["3 lignes verticales","2 lignes verticales","4 lignes verticales"],answer:"3 lignes verticales",supportHint:"Q1, médiane et Q3.",mmarkAdvice:"Astuce M.MARK : 3 lignes reliées.",explanation:"On trace 3 lignes verticales pour former la boîte."},
  {type:"COMPLETE",question:"On trace une ligne du minimum au ________.",answer:"premier quartile",supportHint:"Vers Q1 à gauche.",mmarkAdvice:"Astuce M.MARK : Du minimum au premier quartile.",explanation:"Ligne du minimum au premier quartile."},
  {type:"CHOISIS",question:"De quel point à quel point va la ligne de droite ?",options:["Du maximum au troisième quartile","Du minimum à la médiane","De Q1 à Q3"],answer:"Du maximum au troisième quartile",supportHint:"Côté droit vers Q3.",mmarkAdvice:"Astuce M.MARK : Maximum vers Q3.",explanation:"Ligne du maximum au troisième quartile."},
  {type:"COMPLETE",question:"Série : 8 ; 6 ; 2 ; 3 ; 7 ; 5 ; 3 ; 9. Quel est le minimum ?",answer:"2",supportHint:"Ordre : 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9.",mmarkAdvice:"Astuce M.MARK : Plus petit nombre = 2.",explanation:"Le minimum est 2."},
  {type:"CHOISIS",question:"Série : 8 ; 6 ; 2 ; 3 ; 7 ; 5 ; 3 ; 9. Quel est le maximum ?",options:["9","8","7"],answer:"9",supportHint:"Plus grande valeur.",mmarkAdvice:"Astuce M.MARK : Plus grand nombre = 9.",explanation:"Le maximum est 9."},
  {type:"COMPLETE",question:"Série ordonnée : 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9. Calcule la médiane.",answer:"6.5",supportHint:"(6 + 7) / 2.",mmarkAdvice:"Astuce M.MARK : 13 / 2 = 6.5.",explanation:"La médiane est 6.5."},
  {type:"CHOISIS",question:"Série ordonnée : 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9. Quel est le calcul de Q1 ?",options:["(3 + 5) / 2 = 4","(6 + 7) / 2 = 6.5","(8 + 8) / 2 = 8"],answer:"(3 + 5) / 2 = 4",supportHint:"Moitié inférieure : 2 ; 3 ; 5 ; 6.",mmarkAdvice:"Astuce M.MARK : Moyenne de 3 et 5.",explanation:"Q1 = (3 + 5) / 2 = 4."},
  {type:"COMPLETE",question:"Série ordonnée : 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9. Quel est Q3 ?",answer:"8",supportHint:"Moitié supérieure : 7 ; 8 ; 8 ; 9.",mmarkAdvice:"Astuce M.MARK : (8 + 8) / 2 = 8.",explanation:"Q3 est 8."},
  {type:"CHOISIS",question:"Exercice (3) (10 à 32) : quel est le minimum ?",visual:"Échelle : 10 -- 12 -- 14 -- 16 -- 18 -- 20 -- 22 -- 24 -- 26 -- 28 -- 30 -- 32",options:["10","12","14"],answer:"10",supportHint:"Début à gauche sur l'axe.",mmarkAdvice:"Astuce M.MARK : Point de départ = 10.",explanation:"Le minimum est 10."},
  {type:"COMPLETE",question:"Exercice (3) (10 à 32) : quel est le maximum ?",visual:"Échelle : 10 -- 12 -- 14 -- 16 -- 18 -- 20 -- 22 -- 24 -- 26 -- 28 -- 30 -- 32",answer:"26",supportHint:"Fin de la moustache supérieure à droite.",mmarkAdvice:"Astuce M.MARK : Regarde la graduation 26.",explanation:"Le maximum est 26."},
  {type:"CHOISIS",question:"Exercice (3) : quelle est la valeur du premier quartile ?",visual:"Boîte entre 14 et 22, trait médian à 18",options:["14","18","22"],answer:"14",supportHint:"Bord gauche de la boîte.",mmarkAdvice:"Astuce M.MARK : Début de la boîte = 14.",explanation:"Le premier quartile est 14."},
  {type:"COMPLETE",question:"Exercice (3) : quelle est la valeur de la médiane ?",visual:"Boîte entre 14 et 22, trait médian à 18",answer:"18",supportHint:"Trait vertical au milieu de la boîte.",mmarkAdvice:"Astuce M.MARK : Trait central = 18.",explanation:"La médiane est 18."}
];
let idx = 0, score = 0, tLeft = 120, tInt = null, isDraw = false, penColor = "#1e293b", eraser = false;
const byId = id => document.getElementById(id);
const quizScreen = byId("quiz-screen"), endScreen = byId("end-screen"), restartBtn = byId("restart-btn"), nextBtn = byId("next-btn");
const qCounter = byId("question-counter"), tDisp = byId("timer-display"), sDisp = byId("score-display"), qBadge = byId("q-type"), qText = byId("question-text"), vAid = byId("visual-aid");
const optsBox = byId("options-container"), inpBox = byId("input-container"), cInp = byId("complete-input"), subBtn = byId("submit-complete-btn");
const supBtn = byId("support-btn"), markBtn = byId("mmark-btn"), hBox = byId("help-box");
const fbOverlay = byId("feedback-overlay"), fbContent = document.querySelector(".feedback-content"), tBadge = byId("team-badge"), fbTitle = byId("feedback-title"), fbExp = byId("feedback-explanation"), fScore = byId("final-score-text");
const openPad = byId("open-scratchpad-btn"), padModal = byId("scratchpad-modal"), closePad = byId("close-pad-btn"), clearPad = byId("clear-pad-btn"), eraseBtn = byId("eraser-btn"), cBtns = document.querySelectorAll(".pen-color"), canvas = byId("scratchpad-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
function clearPenalty() { const el = byId("magdy-penalty-box"); if (el) el.remove(); }
function showPenalty() {
  clearPenalty();
  if (!fbContent || !fbTitle) return;
  const box = document.createElement("div");
  box.id = "magdy-penalty-box";
  box.className = "penalty-box";
  box.style.cssText = "width:220px;height:auto;flex-direction:column;";
  if (magdyPenaltyImageUrl.trim()) {
    const img = document.createElement("img");
    img.src = magdyPenaltyImageUrl.trim();
    img.style.cssText = "width:100%;height:100px;object-fit:cover;";
    box.appendChild(img);
  } else {
    const b = document.createElement("div");
    b.textContent = "PENALTY 1990";
    b.style.cssText = "width:100%;padding:16px 8px;background:#15803d;color:#fff;font-weight:900;";
    box.appendChild(b);
  }
  const cap = document.createElement("div");
  cap.textContent = "متنسكش جول مجدي عبد الغني في كأس العالم";
  cap.style.cssText = "background:#0f172a;color:#fde047;font-size:0.78rem;font-weight:bold;padding:6px 8px;";
  box.appendChild(cap);
  fbContent.insertBefore(box, fbTitle);
}
function showClub(isUtd) {
  if (!tBadge) return;
  tBadge.innerHTML = "";
  const img = document.createElement("img");
  img.src = isUtd ? "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg" : "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg";
  img.onerror = () => { img.remove(); const d = document.createElement("div"); d.textContent = isUtd ? "MAN UNITED" : "MAN CITY"; d.style.fontWeight = "900"; tBadge.appendChild(d); };
  tBadge.appendChild(img);
}
function drawClock() { if (tDisp) tDisp.textContent = String(Math.floor(tLeft / 60)).padStart(2, "0") + ":" + String(tLeft % 60).padStart(2, "0"); }
function startClock() {
  clearInterval(tInt); tLeft = 120; if (tDisp) tDisp.classList.remove("warning"); drawClock();
  tInt = setInterval(() => { tLeft--; drawClock(); if (tLeft <= 20 && tDisp) tDisp.classList.add("warning"); if (tLeft <= 0) { clearInterval(tInt); onTimeout(); } }, 1000);
}
function onTimeout() {
  if (padModal) padModal.classList.add("hidden"); clearPenalty();
  const q = questions[idx]; if (fbOverlay) fbOverlay.classList.remove("hidden");
  if (tBadge) { tBadge.className = "team-badge man-city"; showClub(false); }
  if (fbTitle) { fbTitle.textContent = "INCORRECT RÉPONSE"; fbTitle.className = "title-incorrect"; }
  if (fbExp) fbExp.innerHTML = "Temps écoulé ! Réponse correcte : <strong>" + q.answer + "</strong><br>" + q.explanation;
}
function loadQ() {
  const q = questions[idx];
  if (qCounter) qCounter.textContent = "Question " + (idx + 1) + " / " + questions.length;
  if (sDisp) sDisp.textContent = "Score : " + score;
  if (qBadge) qBadge.textContent = q.type;
  if (qText) qText.textContent = q.question;
  if (hBox) hBox.classList.add("hidden"); if (fbOverlay) fbOverlay.classList.add("hidden");
  clearPenalty(); clearPadFn();
  if (vAid) { if (q.visual) { vAid.textContent = q.visual; vAid.classList.remove("hidden"); } else vAid.classList.add("hidden"); }
  if (q.type === "CHOISIS") {
    if (optsBox) { optsBox.classList.remove("hidden"); optsBox.innerHTML = ""; q.options.forEach(o => { const btn = document.createElement("button"); btn.className = "option-btn"; btn.textContent = o; btn.onclick = () => checkAns(o); optsBox.appendChild(btn); }); }
    if (inpBox) inpBox.classList.add("hidden");
  } else {
    if (optsBox) optsBox.classList.add("hidden"); if (inpBox) inpBox.classList.remove("hidden");
    if (cInp) { cInp.value = ""; cInp.focus(); }
  }
  startClock();
}
if (subBtn) subBtn.onclick = () => { const v = cInp ? cInp.value.trim() : ""; if (v) checkAns(v); };
if (cInp) cInp.onkeypress = e => { if (e.key === "Enter" && subBtn) subBtn.click(); };
if (supBtn) supBtn.onclick = () => { if (hBox) { hBox.innerHTML = "<strong>SUPPORT :</strong> " + questions[idx].supportHint; hBox.classList.remove("hidden"); } };
if (markBtn) markBtn.onclick = () => { if (hBox) { hBox.innerHTML = "<strong>الاستشارة M.MARK :</strong> " + questions[idx].mmarkAdvice; hBox.classList.remove("hidden"); } };
const stripArt = s => s.trim().toLowerCase().replace(/^(le|la|les)\s+/i, "").replace(/^l'\s*/i, "").trim();
function checkAns(ans) {
  clearInterval(tInt); if (padModal) padModal.classList.add("hidden");
  const q = questions[idx], ok = stripArt(ans) === stripArt(q.answer);
  if (fbOverlay) fbOverlay.classList.remove("hidden");
  if (ok) {
    score++; if (sDisp) sDisp.textContent = "Score : " + score;
    if (tBadge) { tBadge.className = "team-badge man-utd"; showClub(true); }
    showPenalty();
    if (fbTitle) { fbTitle.textContent = "CORRECT RÉPONSE"; fbTitle.className = "title-correct"; }
    if (fbExp) fbExp.textContent = q.explanation;
  } else {
    clearPenalty();
    if (tBadge) { tBadge.className = "team-badge man-city"; showClub(false); }
    if (fbTitle) { fbTitle.textContent = "INCORRECT RÉPONSE"; fbTitle.className = "title-incorrect"; }
    if (fbExp) fbExp.innerHTML = "Réponse correcte : <strong>" + q.answer + "</strong><br>" + q.explanation;
  }
}
if (nextBtn) nextBtn.onclick = () => { idx++; if (idx < questions.length) loadQ(); else { if (quizScreen) quizScreen.classList.add("hidden"); if (endScreen) endScreen.classList.remove("hidden"); if (fScore) fScore.textContent = "Bravo ! Ton score final est de " + score + " / " + questions.length; } };
if (restartBtn) restartBtn.onclick = () => { idx = 0; score = 0; if (endScreen) endScreen.classList.add("hidden"); if (quizScreen) quizScreen.classList.remove("hidden"); loadQ(); };
function resizePad() { if (!canvas || !ctx) return; const w = canvas.offsetWidth || 300, h = canvas.offsetHeight || 300; const d = canvas.width && canvas.height ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null; canvas.width = w; canvas.height = h; if (d) ctx.putImageData(d, 0, 0); }
function clearPadFn() { if (canvas && ctx && canvas.width && canvas.height) ctx.clearRect(0, 0, canvas.width, canvas.height); }
if (openPad) openPad.onclick = () => { if (padModal) padModal.classList.remove("hidden"); resizePad(); };
if (closePad) closePad.onclick = () => { if (padModal) padModal.classList.add("hidden"); };
if (clearPad) clearPad.onclick = clearPadFn;
cBtns.forEach(b => { b.onclick = () => { eraser = false; if (eraseBtn) eraseBtn.style.outline = "none"; cBtns.forEach(x => x.classList.remove("active")); b.classList.add("active"); penColor = b.getAttribute("data-color") || "#1e293b"; }; });
if (eraseBtn) eraseBtn.onclick = () => { eraser = true; cBtns.forEach(x => x.classList.remove("active")); eraseBtn.style.outline = "2px solid #fde047"; };
function pos(e) { const r = canvas.getBoundingClientRect(), t = e.touches && e.touches[0]; return { x: (t ? t.clientX : e.clientX) - r.left, y: (t ? t.clientY : e.clientY) - r.top }; }
function downFn(e) { if (!ctx) return; isDraw = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
function moveFn(e) { if (!isDraw || !ctx) return; e.preventDefault(); const p = pos(e); ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over"; ctx.strokeStyle = penColor; ctx.lineWidth = eraser ? 22 : 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineTo(p.x, p.y); ctx.stroke(); }
function upFn() { if (!ctx) return; isDraw = false; ctx.closePath(); }
if (canvas) { canvas.onmousedown = downFn; canvas.onmousemove = moveFn; canvas.onmouseup = upFn; canvas.onmouseleave = upFn; canvas.addEventListener("touchstart", downFn, { passive: false }); canvas.addEventListener("touchmove", moveFn, { passive: false }); canvas.addEventListener("touchend", upFn); }
window.onresize = () => { if (padModal && !padModal.classList.contains("hidden")) resizePad(); };
loadQ();
   
