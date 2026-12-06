const WORKOUT_PLAN = [
  {
    id: "seg",
    short: "Seg",
    day: "Segunda-feira",
    title: "Pernas A",
    subtitle: "Ênfase em quadríceps",
    type: "strength",
    notes: [
      "Objetivo: recuperar força dos membros inferiores, sem necessidade de grandes cargas ou manobras de esforço.",
      "Os exercícios abaixo são opções para a profissional selecionar conforme a avaliação presencial e os equipamentos da academia."
    ],
    exercises: [
      { id: "seg-1", name: "Cadeira extensora", sets: 3, reps: "12-15" },
      { id: "seg-2", name: "Leg press", sets: 3, reps: "12-15" },
      { id: "seg-3", name: "Agachamento com peso corporal ou halter leve", sets: 3, reps: "10-12" },
      { id: "seg-4", name: "Mesa flexora", sets: 3, reps: "12-15" },
      { id: "seg-5", name: "Panturrilha em pé", sets: 3, reps: "12-15" }
    ]
  },
  {
    id: "ter",
    short: "Ter",
    day: "Terça-feira",
    title: "Superiores A",
    subtitle: "Ênfase em costas e controle escapular",
    type: "strength",
    alert: {
      title: "Atenção especial à execução",
      text: "Nas remadas, não puxe os ombros excessivamente para trás nem eleve os ombros em direção às orelhas. O primeiro estímulo de peito será apenas uma exposição de baixa intensidade, não um treino pesado."
    },
    exercises: [
      { id: "ter-1", name: "Remada sentada", sets: 3, reps: "12-15" },
      { id: "ter-2", name: "Puxada frontal", sets: 3, reps: "12-15" },
      { id: "ter-3", name: "Rotação externa com elástico", sets: 3, reps: "12-15" },
      { id: "ter-4", name: "Rosca direta", sets: 3, reps: "12-15" },
      { id: "ter-5", name: "Chest press leve, se autorizado", sets: 2, reps: "12-15", setsLabel: "1-2 séries" }
    ]
  },
  {
    id: "qua",
    short: "Qua",
    day: "Quarta-feira",
    title: "Pernas B",
    subtitle: "Ênfase em posteriores e glúteos",
    type: "strength",
    notes: [
      "A escolha entre elevação pélvica, leg press e outros exercícios dependerá da sua tolerância e da orientação presencial."
    ],
    exercises: [
      { id: "qua-1", name: "Mesa flexora", sets: 3, reps: "12-15" },
      { id: "qua-2", name: "Cadeira abdutora", sets: 3, reps: "12-15" },
      { id: "qua-3", name: "Elevação pélvica", sets: 3, reps: "12-15" },
      { id: "qua-4", name: "Leg press com posicionamento confortável", sets: 3, reps: "12-15" },
      { id: "qua-5", name: "Panturrilha sentada", sets: 3, reps: "12-15" }
    ]
  },
  {
    id: "qui",
    short: "Qui",
    day: "Quinta-feira · 19h",
    title: "Pilates",
    subtitle: "Reabilitação complementar",
    type: "pilates",
    alert: {
      title: "Comunicar à instrutora",
      text: "É importante informar à instrutora sobre a cirurgia, a intercorrência infecciosa e a tensão entre as escápulas."
    },
    pilatesTopics: [
      "Mobilidade torácica",
      "Controle da cintura escapular",
      "Resistência dos estabilizadores das escápulas",
      "Mobilidade cervical",
      "Controle respiratório e coordenação toracoabdominal",
      "Consciência postural"
    ]
  },
  {
    id: "sex",
    short: "Sex",
    day: "Sexta-feira",
    title: "Peitoral Específico",
    subtitle: "Treino prioritário · Porção clavicular",
    type: "strength",
    alert: {
      title: "Validação obrigatória antes de iniciar",
      text: "Estes são exercícios candidatos, não uma autorização para começar os três. O cirurgião ou fisioterapeuta precisa validar movimentos de pressão, amplitude e resistência. Se ainda não houver autorização específica, não faça o treino resistido de peito."
    },
    notes: [
      "Nossa prioridade estética será a porção clavicular do peitoral, sem esquecer o desenvolvimento geral.",
      "A profissional da academia deve selecionar inicialmente as opções mais estáveis e confortáveis."
    ],
    exercises: [
      { id: "sex-1", name: "Supino inclinado", sets: 3, reps: "12-15" },
      { id: "sex-2", name: "Supino horizontal", sets: 3, reps: "12-15" },
      { id: "sex-3", name: "Crucifixo ou crossover", sets: 1, reps: "12-15" }
    ]
  },
  {
    id: "sab",
    short: "Sáb",
    day: "Sábado",
    title: "Superiores B",
    subtitle: "Equilíbrio muscular",
    type: "strength",
    notes: [
      "Não colocaria outro treino direto de peito nesse dia. Assim, preservamos a recuperação após a sessão específica de sexta-feira."
    ],
    exercises: [
      { id: "sab-1", name: "Remada com apoio no peito, se disponível", sets: 3, reps: "12-15" },
      { id: "sab-2", name: "Puxada frontal ou outra remada", sets: 3, reps: "12-15" },
      { id: "sab-3", name: "Elevação lateral leve", sets: 3, reps: "12-15" },
      { id: "sab-4", name: "Rosca alternada", sets: 3, reps: "12-15" },
      { id: "sab-5", name: "Tríceps na polia", sets: 3, reps: "12-15" }
    ]
  }
];

const STORAGE_KEY = "meu_treino_pwa_v1";

const defaultState = {
  activeDay: "seg",
  theme: "dark",
  completedSets: {},
  currentWeights: {},
  lastWeights: {},
  defaultRest: 60,
  // Tempo da sessão: segundos acumulados em trechos já pausados...
  sessionSeconds: 0,
  // ...mais o trecho atual, contado a partir deste horário (ms). null = pausado.
  sessionStartedAt: null,
  // Horário em que a sessão começou (para exibir "Início às 18:02").
  sessionFirstStartAt: null,
  // Descanso: { endsAt (ms), total (s), pausedRemaining (s|null), notified }
  rest: null,
  // Exercício em foco em cada dia: { seg: 0, ter: 2, ... }
  focusIndex: {}
};

let state = loadState();
let ticker = null;
let restHideTimer = null;
let audioCtx = null;
let lastFocusRendered = null;
let slideDirection = "";

/* ---------- Persistência ---------- */

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...defaultState, ...saved } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- Utilitários ---------- */

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("hidden");
  void el.offsetWidth;
  el.classList.remove("hidden");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add("hidden"), 2800);
}

function formatTime(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function formatClock(ms) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function formatKg(value) {
  return String(value).replace(".", ",");
}

function weightInputWidth(value) {
  const len = String(value ?? "").length || 1;
  return `${Math.max(1, len) + 0.6}ch`;
}

function hasValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

function toNumber(value) {
  const n = parseFloat(String(value).replace(",", "."));
  return Number.isNaN(n) ? null : n;
}

function getActiveDay() {
  return WORKOUT_PLAN.find((d) => d.id === state.activeDay) || WORKOUT_PLAN[0];
}

const ICONS = {
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  minus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  plus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
  checkSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
  timer: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
  warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>'
};

/* ---------- Tema ---------- */

function applyTheme() {
  const isDark = state.theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.getElementById("themeIcon").innerHTML = isDark ? ICONS.sun : ICONS.moon;
  document.getElementById("themeToggle").setAttribute("aria-label", isDark ? "Usar tema claro" : "Usar tema escuro");
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
}

/* ---------- Cronômetro da sessão (baseado em horário real) ---------- */

function isSessionRunning() {
  return typeof state.sessionStartedAt === "number";
}

function getSessionElapsed() {
  let total = Number(state.sessionSeconds) || 0;
  if (isSessionRunning()) {
    total += Math.max(0, (Date.now() - state.sessionStartedAt) / 1000);
  }
  return Math.floor(total);
}

function updateSessionUI() {
  const running = isSessionRunning();
  const btn = document.getElementById("sessionStartBtn");
  document.getElementById("sessionClock").textContent = formatTime(getSessionElapsed());
  document.getElementById("sessionStateLabel").textContent = running ? "Pausar" : "Iniciar";
  btn.classList.toggle("running", running);
  btn.setAttribute("aria-label", running ? "Pausar sessão" : "Iniciar sessão");

  const since = document.getElementById("sessionSince");
  if (state.sessionFirstStartAt) {
    since.textContent = `Início ${formatClock(state.sessionFirstStartAt)}`;
  } else {
    since.textContent = "";
  }
}

function startSessionTimer() {
  if (isSessionRunning()) return;
  const now = Date.now();
  state.sessionStartedAt = now;
  if (!state.sessionFirstStartAt) state.sessionFirstStartAt = now;
  saveState();
  updateSessionUI();
}

function pauseSessionTimer() {
  if (!isSessionRunning()) return;
  state.sessionSeconds = getSessionElapsed();
  state.sessionStartedAt = null;
  saveState();
  updateSessionUI();
}

function toggleSessionTimer() {
  if (isSessionRunning()) pauseSessionTimer();
  else startSessionTimer();
}

function resetSessionTimer() {
  state.sessionSeconds = 0;
  state.sessionStartedAt = null;
  state.sessionFirstStartAt = null;
  saveState();
  updateSessionUI();
}

/* ---------- Som ---------- */

function unlockAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {}
}

function playBeep() {
  try {
    unlockAudio();
    const ctx = audioCtx;
    if (ctx) {
      [0, 0.22].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.value = 0.14;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.14);
      });
    }
  } catch {}
  if (navigator.vibrate) {
    try { navigator.vibrate([120, 80, 120]); } catch {}
  }
}

/* ---------- Timer de descanso (baseado em horário real) ---------- */

function getRestRemaining() {
  const r = state.rest;
  if (!r) return 0;
  if (r.pausedRemaining !== null && r.pausedRemaining !== undefined) return r.pausedRemaining;
  return Math.max(0, Math.ceil((r.endsAt - Date.now()) / 1000));
}

function isRestPaused() {
  return !!state.rest && state.rest.pausedRemaining !== null && state.rest.pausedRemaining !== undefined;
}

function isRestRunning() {
  return !!state.rest && !isRestPaused() && getRestRemaining() > 0;
}

function startRestTimer(seconds = state.defaultRest) {
  const sec = Math.max(5, Number(seconds) || 60);
  clearTimeout(restHideTimer);
  state.rest = { endsAt: Date.now() + sec * 1000, total: sec, pausedRemaining: null, notified: false };
  saveState();
  renderRestBar();
}

function toggleRestTimer() {
  if (!state.rest || getRestRemaining() <= 0) {
    startRestTimer(state.defaultRest);
    return;
  }
  if (isRestPaused()) {
    state.rest.endsAt = Date.now() + state.rest.pausedRemaining * 1000;
    state.rest.pausedRemaining = null;
  } else {
    state.rest.pausedRemaining = getRestRemaining();
  }
  saveState();
  renderRestBar();
}

function adjustRestTimer(delta) {
  if (!state.rest) return;
  const next = Math.max(5, getRestRemaining() + delta);
  if (isRestPaused()) {
    state.rest.pausedRemaining = next;
  } else {
    state.rest.endsAt = Date.now() + next * 1000;
  }
  if (next > state.rest.total) state.rest.total = next;
  state.rest.notified = false;
  clearTimeout(restHideTimer);
  saveState();
  renderRestBar();
}

function stopRestTimer() {
  clearTimeout(restHideTimer);
  state.rest = null;
  saveState();
  renderRestBar();
}

function checkRestFinished() {
  const r = state.rest;
  if (!r || isRestPaused() || r.notified) return;
  if (getRestRemaining() > 0) return;

  r.notified = true;
  saveState();
  const lateSec = Math.floor((Date.now() - r.endsAt) / 1000);
  playBeep();
  showToast(
    lateSec > 20
      ? `Descanso acabou há ${formatTime(lateSec)} · próxima série!`
      : "Descanso concluído! Hora da próxima série."
  );
  clearTimeout(restHideTimer);
  restHideTimer = setTimeout(() => {
    if (state.rest && state.rest.notified && getRestRemaining() <= 0) stopRestTimer();
  }, 4000);
}

function renderRestBar() {
  const el = document.getElementById("restBar");
  const r = state.rest;
  const presets = [45, 60, 90, 120]
    .map((sec) => {
      const label = sec === 120 ? "2m" : `${sec}s`;
      const active = Number(state.defaultRest) === sec;
      return `<button type="button" class="preset-btn ${active ? "active" : ""}" data-preset="${sec}" aria-pressed="${active}">${label}</button>`;
    })
    .join("");

  el.classList.remove("paused", "finished", "idle", "hidden");

  // No dia de Pilates o cartão só aparece se houver um descanso em andamento
  if (!r && getActiveDay().type === "pilates") {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }

  if (!r) {
    el.classList.add("idle");
    el.innerHTML = `
      <div class="rest-main">
        <button type="button" class="rest-start" data-start-rest="true">
          ${ICONS.timer}<span>Iniciar descanso · ${formatTime(state.defaultRest)}</span>
        </button>
      </div>
      <div class="rest-presets" aria-label="Tempo padrão de descanso">${presets}</div>
    `;
    return;
  }

  const remaining = getRestRemaining();
  const total = Math.max(1, r.total || remaining || 1);
  const C = 2 * Math.PI * 40;
  const offset = C * (1 - Math.min(1, remaining / total));
  const paused = isRestPaused();
  const finished = remaining <= 0;
  if (paused) el.classList.add("paused");
  if (finished) el.classList.add("finished");

  el.innerHTML = `
    <div class="rest-main">
      <div class="rest-ring">
        <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">
          <circle class="rest-ring-track" cx="46" cy="46" r="40" fill="none" stroke-width="7"/>
          <circle class="rest-ring-fill" cx="46" cy="46" r="40" fill="none" stroke-width="7" stroke-linecap="round"
            stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
        </svg>
        <div id="restDisplay" class="rest-display">${formatTime(remaining)}</div>
      </div>
      <div class="rest-side">
        <span class="rest-title">${finished ? "Descanso concluído" : paused ? "Descanso pausado" : "Descanso entre séries"}</span>
        <div class="rest-controls">
          <button type="button" class="rest-btn" data-adjust="-15" aria-label="Menos 15 segundos">-15s</button>
          <button type="button" class="rest-btn" data-adjust="15" aria-label="Mais 15 segundos">+15s</button>
          <button type="button" id="restToggleBtn" class="rest-btn accent" data-rest-toggle="true">${paused ? "Retomar" : finished ? "Repetir" : "Pausar"}</button>
          <button type="button" id="restCloseBtn" class="rest-btn ghost" data-rest-skip="true">Pular</button>
        </div>
      </div>
    </div>
    <div class="rest-presets" aria-label="Tempo padrão de descanso">${presets}</div>
  `;
}

// Atualiza só o anel e o número (sem recriar os botões a cada segundo)
function updateRestFrame() {
  const r = state.rest;
  const display = document.getElementById("restDisplay");
  if (!r || !display) return;
  const remaining = getRestRemaining();
  const total = Math.max(1, r.total || 1);
  const C = 2 * Math.PI * 40;
  display.textContent = formatTime(remaining);
  const fill = document.querySelector("#restBar .rest-ring-fill");
  if (fill) fill.setAttribute("stroke-dashoffset", (C * (1 - Math.min(1, remaining / total))).toFixed(1));
  const finished = remaining <= 0;
  if (finished && !document.getElementById("restBar").classList.contains("finished")) renderRestBar();
}

/* ---------- Relógio único ---------- */

function tick() {
  updateSessionUI();
  updateRestFrame();
  checkRestFinished();
}

function startTicker() {
  clearInterval(ticker);
  ticker = setInterval(tick, 500);
}

/* ---------- Dias e exercícios ---------- */

function getTodayDayId() {
  const map = { 1: "seg", 2: "ter", 3: "qua", 4: "qui", 5: "sex", 6: "sab" };
  return map[new Date().getDay()] || null;
}

function getTodayDefaultDayId() {
  return getTodayDayId() || "seg";
}

function getExerciseDone(ex) {
  let done = 0;
  for (let s = 1; s <= ex.sets; s++) {
    if (state.completedSets[`${ex.id}-s${s}`]) done += 1;
  }
  return done;
}

function getDayProgress(dayObj) {
  if (dayObj.type === "pilates") {
    const total = dayObj.pilatesTopics.length;
    const done = dayObj.pilatesTopics.filter((_, i) => state.completedSets[`qui-p-${i}`]).length;
    return { done, total };
  }
  let total = 0;
  let done = 0;
  dayObj.exercises.forEach((ex) => {
    total += ex.sets;
    done += getExerciseDone(ex);
  });
  return { done, total };
}

function getFocusIndex(dayObj) {
  if (dayObj.type === "pilates") return 0;
  const n = dayObj.exercises.length;
  let idx = state.focusIndex ? state.focusIndex[dayObj.id] : undefined;
  if (typeof idx !== "number") {
    idx = dayObj.exercises.findIndex((ex) => getExerciseDone(ex) < ex.sets);
    if (idx < 0) idx = 0;
  }
  return Math.min(Math.max(0, idx), n - 1);
}

function setFocusIndex(dayObj, idx) {
  if (dayObj.type === "pilates") return;
  const n = dayObj.exercises.length;
  const next = Math.min(Math.max(0, idx), n - 1);
  const prev = getFocusIndex(dayObj);
  if (next === prev) return;
  slideDirection = next > prev ? "slide-next" : "slide-prev";
  state.focusIndex = { ...(state.focusIndex || {}), [dayObj.id]: next };
  saveState();
  render();
  document.getElementById("focusView").scrollIntoView({ block: "nearest" });
}

function renderTabs() {
  const todayId = getTodayDayId();
  document.getElementById("dayTabs").innerHTML = WORKOUT_PLAN.map((d) => {
    const { done, total } = getDayProgress(d);
    const dotClass = done === 0 ? "" : done >= total ? "full" : "partial";
    const classes = ["day-tab"];
    if (d.id === state.activeDay) classes.push("active");
    if (d.id === todayId) classes.push("is-today");
    return `
      <button type="button" class="${classes.join(" ")}" data-day="${d.id}"
        aria-pressed="${d.id === state.activeDay}"
        aria-label="${d.day} — ${d.title}${d.id === todayId ? " (hoje)" : ""}">
        ${d.short}<span class="tab-dot ${dotClass}" aria-hidden="true"></span>
      </button>`;
  }).join("");
}

function renderHeader(dayObj) {
  const { done, total } = getDayProgress(dayObj);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const shortDay = dayObj.day.split("-")[0].split(" ·")[0];
  document.getElementById("dayLabel").textContent = `${shortDay} · ${dayObj.title}`;
  const unit = dayObj.type === "pilates" ? "pontos" : "séries";
  document.getElementById("dayProgress").textContent = `${done}/${total} ${unit} · ${pct}%`;
}

function renderSteps(dayObj) {
  const el = document.getElementById("exerciseSteps");
  if (dayObj.type === "pilates") {
    el.innerHTML = "";
    return;
  }
  const focus = getFocusIndex(dayObj);
  el.innerHTML = dayObj.exercises
    .map((ex, i) => {
      const done = getExerciseDone(ex);
      const cls = ["step"];
      if (done >= ex.sets) cls.push("full");
      else if (done > 0) cls.push("partial");
      if (i === focus) cls.push("current");
      return `<button type="button" class="${cls.join(" ")}" data-focus="${i}" aria-label="Exercício ${i + 1}: ${ex.name}" aria-current="${i === focus}"></button>`;
    })
    .join("");
}

function renderAlert(dayObj) {
  const alertBox = document.getElementById("alertBox");
  if (dayObj.alert) {
    alertBox.classList.remove("hidden");
    alertBox.innerHTML = `${ICONS.warn}<div><strong>${dayObj.alert.title}</strong><span>${dayObj.alert.text}</span></div>`;
  } else {
    alertBox.classList.add("hidden");
    alertBox.innerHTML = "";
  }
}

function renderFocusExercise(dayObj) {
  const idx = getFocusIndex(dayObj);
  const ex = dayObj.exercises[idx];
  const n = dayObj.exercises.length;
  const lastW = state.lastWeights[ex.id];
  const currW = state.currentWeights[ex.id] ?? "";
  const hasLast = hasValue(lastW);
  const doneCount = getExerciseDone(ex);
  const allDone = doneCount === ex.sets;
  const badgeText = ex.setsLabel ? `${ex.setsLabel} · ${ex.reps}` : `${ex.sets} × ${ex.reps}`;

  let nextMarked = false;
  let setBtns = "";
  for (let s = 1; s <= ex.sets; s++) {
    const sKey = `${ex.id}-s${s}`;
    const isDone = !!state.completedSets[sKey];
    let cls = "set-btn";
    if (isDone) cls += " done";
    else if (!nextMarked) {
      cls += " next";
      nextMarked = true;
    }
    setBtns += `
      <button type="button" class="${cls}" data-set-key="${sKey}" aria-pressed="${isDone}" aria-label="Série ${s}${isDone ? " concluída" : ""}">
        ${isDone ? ICONS.check : `<span class="set-num">${s}</span>`}
        <span class="set-label">Série ${s}</span>
      </button>`;
  }

  const longName = ex.name.length > 26;

  return `
    <div class="${slideDirection}">
      <div class="ex-meta">Exercício ${idx + 1} de ${n} · ${badgeText}</div>
      <h1 class="ex-name ${longName ? "long" : ""}">${ex.name}${allDone ? `<span class="ex-done-tag">${ICONS.checkSm}Feito</span>` : ""}</h1>
    </div>

    <div class="weight-card">
      <div class="weight-main">
        <button type="button" class="step-btn" data-weight-step="-2.5" data-ex="${ex.id}" aria-label="Diminuir 2,5 kg">${ICONS.minus}</button>
        <label class="weight-field" for="w-${ex.id}">
          <span class="weight-caption">Carga de hoje</span>
          <span class="weight-input-row">
            <input
              id="w-${ex.id}"
              type="number"
              inputmode="decimal"
              step="0.5"
              min="0"
              placeholder="0"
              class="weight-input"
              value="${currW}"
              style="width: ${weightInputWidth(currW)}"
              data-weight-input="${ex.id}"
              aria-label="Carga atual em kg para ${ex.name}"
            />
            <span class="weight-unit">kg</span>
          </span>
        </label>
        <button type="button" class="step-btn accent" data-weight-step="2.5" data-ex="${ex.id}" aria-label="Aumentar 2,5 kg">${ICONS.plus}</button>
      </div>
      <div class="weight-foot">
        <span class="last-weight">Último peso: <strong>${hasLast ? `${formatKg(lastW)} kg` : "—"}</strong></span>
        <div class="chips">
          ${
            hasLast
              ? `<button type="button" class="chip" data-copy-weight="${ex.id}">Repetir</button>
                 <button type="button" class="chip accent" data-add-weight="${ex.id}">+2,5 kg</button>`
              : ""
          }
          <button type="button" class="chip ${hasLast ? "subtle" : ""}" data-edit-last="${ex.id}">Editar hist.</button>
        </div>
      </div>
    </div>

    <div class="sets" style="--sets: ${ex.sets}">${setBtns}</div>
  `;
}

function renderPilates(dayObj) {
  const items = dayObj.pilatesTopics
    .map((topic, idx) => {
      const key = `qui-p-${idx}`;
      const checked = !!state.completedSets[key];
      return `
        <button type="button" class="pilates-item ${checked ? "done" : ""}" data-pilates-key="${key}" aria-pressed="${checked}">
          <span class="pilates-check" aria-hidden="true">${ICONS.checkSm}</span>
          <span class="pilates-text">${topic}</span>
          <span class="pilates-status">${checked ? "Trabalhado" : "Marcar"}</span>
        </button>`;
    })
    .join("");

  return `
    <div>
      <div class="ex-meta">${dayObj.day} · ${dayObj.subtitle}</div>
      <h1 class="ex-name">${dayObj.title}</h1>
    </div>
    <div class="pilates-card">${items}</div>
  `;
}

function renderStepNav(dayObj) {
  const el = document.getElementById("stepNav");
  if (dayObj.type === "pilates") {
    el.innerHTML = "";
    return;
  }
  const idx = getFocusIndex(dayObj);
  const n = dayObj.exercises.length;
  const isLast = idx === n - 1;
  const nextEx = dayObj.exercises[idx + 1];
  el.innerHTML = `
    <button type="button" class="nav-btn" data-focus-prev="true" ${idx === 0 ? "disabled" : ""}>Anterior</button>
    ${
      isLast
        ? `<button type="button" class="nav-btn finish" data-finish="true">Concluir treino</button>`
        : `<button type="button" class="nav-btn primary" data-focus-next="true">Próximo: ${nextEx.name}</button>`
    }
  `;
}

function renderNotes(dayObj) {
  const notesBox = document.getElementById("notesBox");
  if (dayObj.notes && dayObj.notes.length) {
    const wasOpen = notesBox.open;
    notesBox.classList.remove("hidden");
    notesBox.innerHTML = `
      <summary>Orientações da ficha</summary>
      <ul>${dayObj.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
    `;
    notesBox.open = wasOpen && lastFocusRendered === dayObj.id;
  } else {
    notesBox.classList.add("hidden");
    notesBox.innerHTML = "";
  }
}

function renderDay() {
  const dayObj = getActiveDay();
  renderHeader(dayObj);
  renderSteps(dayObj);
  renderAlert(dayObj);
  document.getElementById("focusView").innerHTML =
    dayObj.type === "pilates" ? renderPilates(dayObj) : renderFocusExercise(dayObj);
  renderStepNav(dayObj);
  renderNotes(dayObj);
  lastFocusRendered = dayObj.id;
  slideDirection = "";
}

function render() {
  renderTabs();
  renderDay();
  renderRestBar();
}

/* ---------- Ações do dia ---------- */

function finishDay() {
  const dayObj = WORKOUT_PLAN.find((d) => d.id === state.activeDay);
  if (!dayObj) return;

  if (dayObj.type === "pilates") {
    dayObj.pilatesTopics.forEach((_, idx) => {
      delete state.completedSets[`qui-p-${idx}`];
    });
  } else {
    dayObj.exercises.forEach((ex) => {
      const val = state.currentWeights[ex.id];
      if (val !== undefined && String(val).trim() !== "") {
        state.lastWeights[ex.id] = Number(String(val).replace(",", "."));
      }
      for (let s = 1; s <= ex.sets; s++) {
        delete state.completedSets[`${ex.id}-s${s}`];
      }
    });
    if (state.focusIndex) delete state.focusIndex[dayObj.id];
  }

  resetSessionTimer();
  stopRestTimer();
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Treino salvo! Cargas atualizadas para a próxima sessão.");
}

function resetDay() {
  const dayObj = WORKOUT_PLAN.find((d) => d.id === state.activeDay);
  if (!dayObj) return;
  if (dayObj.type === "pilates") {
    dayObj.pilatesTopics.forEach((_, idx) => delete state.completedSets[`qui-p-${idx}`]);
  } else {
    dayObj.exercises.forEach((ex) => {
      for (let s = 1; s <= ex.sets; s++) {
        delete state.completedSets[`${ex.id}-s${s}`];
      }
    });
    if (state.focusIndex) delete state.focusIndex[dayObj.id];
  }
  saveState();
  render();
  showToast("Séries do dia limpas.");
}

/* ---------- Eventos ---------- */

document.addEventListener("touchstart", unlockAudio, { passive: true });
document.addEventListener("click", unlockAudio);

document.addEventListener("click", (e) => {
  const dayBtn = e.target.closest("[data-day]");
  if (dayBtn) {
    state.activeDay = dayBtn.dataset.day;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const focusBtn = e.target.closest("[data-focus]");
  if (focusBtn) {
    setFocusIndex(getActiveDay(), Number(focusBtn.dataset.focus));
    return;
  }

  if (e.target.closest("[data-focus-prev]")) {
    const d = getActiveDay();
    setFocusIndex(d, getFocusIndex(d) - 1);
    return;
  }

  if (e.target.closest("[data-focus-next]")) {
    const d = getActiveDay();
    setFocusIndex(d, getFocusIndex(d) + 1);
    return;
  }

  if (e.target.closest("[data-finish]")) {
    finishDay();
    return;
  }

  const setBtn = e.target.closest("[data-set-key]");
  if (setBtn) {
    const key = setBtn.dataset.setKey;
    const nextVal = !state.completedSets[key];
    state.completedSets[key] = nextVal;
    saveState();
    render();
    if (nextVal) {
      if (!isSessionRunning()) startSessionTimer();
      startRestTimer(state.defaultRest);
    }
    return;
  }

  const pilatesBtn = e.target.closest("[data-pilates-key]");
  if (pilatesBtn) {
    const key = pilatesBtn.dataset.pilatesKey;
    state.completedSets[key] = !state.completedSets[key];
    saveState();
    render();
    return;
  }

  const stepBtn = e.target.closest("[data-weight-step]");
  if (stepBtn) {
    const id = stepBtn.dataset.ex;
    const delta = Number(stepBtn.dataset.weightStep);
    const base = toNumber(state.currentWeights[id]) ?? toNumber(state.lastWeights[id]) ?? 0;
    state.currentWeights[id] = Math.max(0, +(base + delta).toFixed(1));
    saveState();
    renderDay();
    return;
  }

  const copyBtn = e.target.closest("[data-copy-weight]");
  if (copyBtn) {
    const id = copyBtn.dataset.copyWeight;
    state.currentWeights[id] = state.lastWeights[id];
    saveState();
    renderDay();
    return;
  }

  const addBtn = e.target.closest("[data-add-weight]");
  if (addBtn) {
    const id = addBtn.dataset.addWeight;
    const prev = parseFloat(String(state.lastWeights[id]).replace(",", ".")) || 0;
    state.currentWeights[id] = +(prev + 2.5).toFixed(1);
    saveState();
    renderDay();
    return;
  }

  const editLastBtn = e.target.closest("[data-edit-last]");
  if (editLastBtn) {
    const id = editLastBtn.dataset.editLast;
    const current = state.lastWeights[id] ?? "";
    const val = prompt("Digite o último peso utilizado (em kg):", current);
    if (val !== null) {
      const cleaned = val.trim().replace(",", ".");
      if (cleaned === "") {
        delete state.lastWeights[id];
      } else if (!Number.isNaN(Number(cleaned))) {
        state.lastWeights[id] = Number(cleaned);
      }
      saveState();
      renderDay();
    }
    return;
  }

  if (e.target.closest("[data-start-rest]")) {
    startRestTimer(state.defaultRest);
    return;
  }

  const adjustBtn = e.target.closest("[data-adjust]");
  if (adjustBtn) {
    adjustRestTimer(Number(adjustBtn.dataset.adjust));
    return;
  }

  if (e.target.closest("[data-rest-toggle]")) {
    toggleRestTimer();
    return;
  }

  if (e.target.closest("[data-rest-skip]")) {
    stopRestTimer();
    return;
  }

  const presetBtn = e.target.closest("[data-preset]");
  if (presetBtn) {
    const sec = Number(presetBtn.dataset.preset);
    state.defaultRest = sec;
    saveState();
    startRestTimer(sec);
  }
});

document.addEventListener("input", (e) => {
  const inp = e.target.closest("[data-weight-input]");
  if (!inp) return;
  const id = inp.dataset.weightInput;
  state.currentWeights[id] = inp.value;
  inp.style.width = weightInputWidth(inp.value);
  saveState();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-weight-input]")) {
    e.target.blur();
  }
});

// Deslizar para o lado troca de exercício
(function enableSwipe() {
  const area = document.getElementById("focusView");
  let startX = 0;
  let startY = 0;
  let tracking = false;
  area.addEventListener("touchstart", (e) => {
    if (e.target.closest("input")) return;
    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    tracking = true;
  }, { passive: true });
  area.addEventListener("touchend", (e) => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const d = getActiveDay();
    if (d.type === "pilates") return;
    setFocusIndex(d, getFocusIndex(d) + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();

// Ao voltar para o app (desbloquear a tela, trocar de app), recalcula na hora
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    tick();
    renderRestBar();
  }
});
window.addEventListener("pageshow", tick);
window.addEventListener("focus", tick);

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("sessionStartBtn").addEventListener("click", toggleSessionTimer);
document.getElementById("sessionResetBtn").addEventListener("click", () => {
  if (getSessionElapsed() > 0 && !confirm("Zerar o tempo da sessão?")) return;
  resetSessionTimer();
});
document.getElementById("finishDayBtn").addEventListener("click", finishDay);
document.getElementById("resetDayBtn").addEventListener("click", resetDay);

/* ---------- Inicialização ---------- */

if (!localStorage.getItem(STORAGE_KEY)) {
  state.activeDay = getTodayDefaultDayId();
  saveState();
}

applyTheme();
render();
renderRestBar();
tick();
startTicker();
