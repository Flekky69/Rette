/* app.js — Flashcard Rette in Geometria Analitica */

/* ═══════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════ */
const state = {
  // Studio
  stSection: "all",
  stDeck: [],
  stIdx: 0,
  stFlipped: false,
  stKnow: new Set(),
  stReview: new Set(),
  // Sfoglia
  sfFilter: "all",
  // Quiz
  qzQuestions: [],
  qzIdx: 0,
  qzScore: 0,
  qzAnswered: false,
};

/* ═══════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function $ (id) { return document.getElementById(id); }

function filterCards(sec, type) {
  let c = CARDS;
  if (sec  !== "all") c = c.filter(x => String(x.s) === String(sec));
  if (type !== "all") c = c.filter(x => x.type === type);
  return c;
}

/* ═══════════════════════════════════════════════
   MODE SWITCHING
═══════════════════════════════════════════════ */
function showMode(mode) {
  document.querySelectorAll(".mode-section").forEach(s => s.classList.remove("active"));
  document.getElementById("mode-" + mode).classList.add("active");
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });
  if (mode === "studio" && state.stDeck.length === 0) initStudy();
  if (mode === "sfoglia") renderSfoglia();
}

/* ═══════════════════════════════════════════════
   STUDIO MODE
═══════════════════════════════════════════════ */
function initStudy() {
  const src = state.stSection === "all"
    ? CARDS
    : CARDS.filter(c => String(c.s) === state.stSection);
  state.stDeck = shuffle(src);
  state.stIdx = 0;
  state.stFlipped = false;
  state.stKnow.clear();
  state.stReview.clear();
  $("st-restart-row").style.display = "none";
  $("st-actions").style.display = "none";
  loadStudyCard();
  updateStudyStats();
}

function setSection(sec) {
  state.stSection = String(sec);
  document.querySelectorAll(".sec-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.sec === state.stSection);
  });
  initStudy();
}

function loadStudyCard() {
  const card = $("flip-card");
  const inner = $("flip-inner");

  if (state.stIdx >= state.stDeck.length) {
    inner.style.transform = "";
    card.classList.remove("flipped");
    $("ft-badge").textContent = "";
    $("ft-badge").className = "type-badge";
    $("ft-num").textContent = "Fine";
    $("ft-q").textContent = "Sessione completata! " + state.stDeck.length + " carte.";
    $("fb-badge").textContent = "";
    $("fb-a").textContent = "Premi \"Ricomincia\" per un nuovo giro mescolato.";
    $("st-actions").style.display = "none";
    $("st-restart-row").style.display = "flex";
    updateProgress(1);
    updateStudyStats();
    return;
  }

  const c = state.stDeck[state.stIdx];
  state.stFlipped = false;
  card.classList.remove("flipped");
  $("st-actions").style.display = "none";

  $("ft-badge").textContent = TYPE_LABEL[c.type];
  $("ft-badge").className = "type-badge " + TYPE_CLASS[c.type];
  $("ft-num").textContent = "#" + c.id + " · " + SEC[c.s];
  $("ft-q").textContent = c.q;

  $("fb-badge").textContent = TYPE_LABEL[c.type];
  $("fb-badge").className = "type-badge " + TYPE_CLASS[c.type];
  $("fb-a").textContent = c.a;

  updateProgress(state.stIdx / state.stDeck.length);
  $("st-counter").textContent = (state.stIdx + 1) + " / " + state.stDeck.length;
  $("st-restart-row").style.display = "none";
}

function flipCard() {
  if (state.stIdx >= state.stDeck.length) return;
  state.stFlipped = !state.stFlipped;
  $("flip-card").classList.toggle("flipped", state.stFlipped);
  $("st-actions").style.display = state.stFlipped ? "flex" : "none";
}

function markCard(verdict) {
  const c = state.stDeck[state.stIdx];
  if (verdict === "know") {
    state.stKnow.add(c.id);
    state.stReview.delete(c.id);
  } else {
    state.stReview.add(c.id);
    state.stKnow.delete(c.id);
  }
  state.stIdx++;
  loadStudyCard();
  updateStudyStats();
}

function restartStudy() {
  initStudy();
}

function updateProgress(ratio) {
  $("st-fill").style.width = Math.round(ratio * 100) + "%";
}

function updateStudyStats() {
  $("st-know").textContent = "✓ " + state.stKnow.size + " note";
  $("st-rev").textContent = "↺ " + state.stReview.size + " da ripassare";
  const rem = Math.max(0, state.stDeck.length - state.stIdx);
  $("st-rem").textContent = "· " + rem + " rimanenti";
  $("st-counter").textContent = (state.stIdx + 1 > state.stDeck.length ? state.stDeck.length : state.stIdx + 1) + " / " + state.stDeck.length;
}

/* ═══════════════════════════════════════════════
   SFOGLIA MODE
═══════════════════════════════════════════════ */
function sfFilter(f) {
  state.sfFilter = f;
  document.querySelectorAll(".sf-filter").forEach(b => {
    b.classList.toggle("active", b.dataset.f === f);
  });
  renderSfoglia();
}

function renderSfoglia() {
  const f = state.sfFilter;
  const list = f === "all" ? CARDS : CARDS.filter(c => c.type === f);
  $("sf-count").textContent = list.length + " carte";
  const grid = $("sf-grid");
  grid.innerHTML = list.map(c => `
    <div class="sf-card" id="sfc-${c.id}" onclick="toggleSfCard(${c.id})">
      <div class="sf-card-header">
        <span class="sf-num">#${c.id}</span>
        <span class="type-badge ${TYPE_CLASS[c.type]}" style="font-size:0.65rem;padding:2px 7px">${TYPE_LABEL[c.type]}</span>
        <span class="sf-sec">${SEC[c.s]}</span>
      </div>
      <div class="sf-q">${escHtml(c.q)}</div>
      <div class="sf-a">${escHtml(c.a)}</div>
    </div>`).join("");
}

function toggleSfCard(id) {
  const el = document.getElementById("sfc-" + id);
  if (el) el.classList.toggle("revealed");
}

function escHtml(s) {
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* ═══════════════════════════════════════════════
   QUIZ MODE
═══════════════════════════════════════════════ */
function startQuiz() {
  const n    = parseInt($("qz-count").value);
  const type = $("qz-type").value;
  const sec  = $("qz-sec").value;
  let pool   = filterCards(sec, type);
  if (pool.length === 0) {
    alert("Nessuna carta disponibile per questa combinazione di filtri.");
    return;
  }
  state.qzQuestions = shuffle(pool).slice(0, Math.min(n, pool.length));
  state.qzIdx = 0;
  state.qzScore = 0;
  state.qzAnswered = false;

  $("qz-setup").style.display  = "none";
  $("qz-main").style.display   = "flex";
  $("qz-result").style.display = "none";
  renderQuestion();
}

function renderQuestion() {
  if (state.qzIdx >= state.qzQuestions.length) {
    showQuizResult();
    return;
  }
  state.qzAnswered = false;
  const c   = state.qzQuestions[state.qzIdx];
  const tot = state.qzQuestions.length;
  const pct = Math.round(state.qzIdx / tot * 100);

  $("qz-fill").style.width = pct + "%";
  $("qz-meta").textContent = (state.qzIdx + 1) + "/" + tot + " · ✓ " + state.qzScore;
  $("qz-next").style.display = "none";

  const optsHtml = c.opts.map((o, i) =>
    `<button class="qz-opt" data-i="${i}" onclick="pickOpt(this,${i},${c.ans})">${escHtml(o)}</button>`
  ).join("");

  $("qz-card").innerHTML = `
    <div class="qz-card-top">
      <span class="qz-card-sec">${SEC[c.s]}</span>
      <span class="type-badge ${TYPE_CLASS[c.type]}" style="font-size:0.68rem;padding:2px 8px">${TYPE_LABEL[c.type]}</span>
      <span class="qz-card-num">#${c.id} · ${state.qzIdx+1}/${tot}</span>
    </div>
    <div class="qz-q">${escHtml(c.q)}</div>
    <div class="qz-opts">${optsHtml}</div>
    <div id="qz-fb"></div>`;
}

function pickOpt(el, chosen, correct) {
  if (state.qzAnswered) return;
  state.qzAnswered = true;

  document.querySelectorAll(".qz-opt").forEach((btn, i) => {
    if (i === correct)                    btn.classList.add("correct");
    else if (i === chosen && chosen !== correct) btn.classList.add("wrong");
    else                                  btn.classList.add("neutral");
    btn.classList.add("locked");
  });

  const ok = chosen === correct;
  if (ok) state.qzScore++;

  const c  = state.qzQuestions[state.qzIdx];
  const fb = $("qz-fb");
  fb.innerHTML = `
    <div class="qz-feedback ${ok ? "qz-fb-ok" : "qz-fb-ko"}">
      <span class="qz-fb-label">${ok ? "✓ Corretto!" : "✗ Risposta errata."}</span>
      ${escHtml(c.a)}
    </div>`;

  $("qz-next").style.display = "block";
  $("qz-meta").textContent = (state.qzIdx + 1) + "/" + state.qzQuestions.length + " · ✓ " + state.qzScore;
}

function nextQuestion() {
  state.qzIdx++;
  renderQuestion();
}

function showQuizResult() {
  $("qz-main").style.display   = "none";
  $("qz-result").style.display = "block";

  const tot  = state.qzQuestions.length;
  const pct  = Math.round(state.qzScore / tot * 100);
  const wrong = tot - state.qzScore;

  let msg, color;
  if (pct >= 90) { msg = "Eccellente! Padronanza ottima.";           color = "var(--green)"; }
  else if (pct >= 75) { msg = "Molto bene! Qualche lacuna minore.";  color = "var(--teal)"; }
  else if (pct >= 60) { msg = "Discreto. Ripassare i §§ errati.";    color = "var(--gold)"; }
  else if (pct >= 50) { msg = "Sufficiente. Serve ripasso mirato.";  color = "var(--gold-dark)"; }
  else               { msg = "Da ripassare. Usa la modalità Studio."; color = "var(--red)"; }

  $("qz-result").innerHTML = `
    <div class="result-card">
      <div class="result-pct" style="color:${color}">${pct}%</div>
      <div class="result-sub">${state.qzScore} / ${tot} risposte corrette</div>
      <div class="result-msg">${msg}</div>
      <div class="result-breakdown">
        <div class="rb-item">
          <div class="rb-num" style="color:var(--green)">${state.qzScore}</div>
          <div class="rb-label">Corrette</div>
        </div>
        <div class="rb-item">
          <div class="rb-num" style="color:var(--red)">${wrong}</div>
          <div class="rb-label">Errate</div>
        </div>
        <div class="rb-item">
          <div class="rb-num" style="color:var(--teal)">${tot}</div>
          <div class="rb-label">Totale</div>
        </div>
      </div>
      <div class="result-actions">
        <button class="result-btn result-btn-primary" onclick="startQuiz()">Nuovo quiz</button>
        <button class="result-btn result-btn-secondary" onclick="resetQuizSetup()">Cambia impostazioni</button>
        <button class="result-btn result-btn-secondary" onclick="showMode('studio')">Vai a Studio →</button>
      </div>
    </div>`;
}

function resetQuizSetup() {
  $("qz-setup").style.display  = "block";
  $("qz-main").style.display   = "none";
  $("qz-result").style.display = "none";
}

/* ═══════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  showMode("studio");
  initStudy();
});
