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
  // Os ids ("qua" = Pernas B, "qui" = Pilates) são internos e foram mantidos
  // para preservar as cargas e o histórico já salvos. O dia da semana de cada
  // treino é definido pela posição nesta lista (Seg, Ter, Qua, Qui, Sex, Sáb).
  {
    id: "qui",
    short: "Qua",
    day: "Quarta-feira · 19h",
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
    id: "qua",
    short: "Qui",
    day: "Quinta-feira",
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

// Rótulo curto do foco de cada dia (chip no topo)
const DAY_TAGS = {
  seg: "Quadríceps",
  ter: "Costas",
  qua: "Posteriores",
  qui: "Reabilitação",
  sex: "Peitoral",
  sab: "Equilíbrio"
};

// Dicas de execução exibidas abaixo do nome do exercício.
// Apenas orientações que já constam na ficha; acrescente outras aqui.
const EXERCISE_TIPS = {
  "ter-1": "Não puxe os ombros excessivamente para trás nem eleve os ombros em direção às orelhas.",
  "ter-5": "Primeiro estímulo de peito: apenas uma exposição de baixa intensidade, não um treino pesado.",
  "qua-4": "Use um posicionamento confortável, conforme sua tolerância e a orientação presencial.",
  "sex-1": "Somente com validação do cirurgião ou fisioterapeuta.",
  "sex-2": "Somente com validação do cirurgião ou fisioterapeuta.",
  "sex-3": "Somente com validação do cirurgião ou fisioterapeuta."
};

const defaultState = {
  activeDay: "seg",
  theme: "dark",
  completedSets: {},
  currentWeights: {},
  lastWeights: {},
  defaultRest: 60,
  // Tempo da sessão: segundos de trechos já pausados + trecho atual desde sessionStartedAt (ms)
  sessionSeconds: 0,
  sessionStartedAt: null,
  sessionFirstStartAt: null,
  // Descanso: { endsAt (ms), total (s), pausedRemaining (s|null), notified }
  rest: null,
  // Exercício em foco em cada dia
  focusIndex: {},
  // Histórico de cargas: { "ter-2": [{ date: "2026-12-08", kg: 42.5, sets: 3 }, ...] }
  history: {},
  // Dias concluídos: { "2026-12-08": "ter" }
  finishedOn: {},
  // Tela atual e filtros do histórico
  view: "train",
  historyEx: null,
  historyRange: "all"
};

let state = loadState();
let ticker = null;
let restHideTimer = null;
let audioCtx = null;
let lastNotesDay = null;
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

// O último peso que já existia vira o primeiro ponto do histórico
function migrateHistory() {
  state.history = state.history || {};
  state.finishedOn = state.finishedOn || {};
  Object.entries(state.lastWeights || {}).forEach(([id, kg]) => {
    const n = toNumber(kg);
    if (n === null) return;
    if (!state.history[id] || state.history[id].length === 0) {
      state.history[id] = [{ date: null, kg: n, sets: null }];
    }
  });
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

function formatShort(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function formatClock(ms) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function formatKg(value) {
  return String(+Number(value).toFixed(1)).replace(".", ",");
}

function hasValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

function toNumber(value) {
  if (!hasValue(value)) return null;
  const n = parseFloat(String(value).replace(",", "."));
  return Number.isNaN(n) ? null : n;
}

function weightInputWidth(value) {
  const len = String(value ?? "").length || 1;
  return `${Math.max(1, len) + 0.6}ch`;
}

function toISODate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseISODate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatDayMonth(iso) {
  if (!iso) return "antes";
  const d = parseISODate(iso);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatDayMonthLong(iso) {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function getActiveDay() {
  return WORKOUT_PLAN.find((d) => d.id === state.activeDay) || WORKOUT_PLAN[0];
}

const ICONS = {
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  minus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
  checkSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
  timer: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
  warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
  dumbbell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/></svg>',
  lotus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M4 20h16M7 16l5-6 5 6M12 10v6"/></svg>',
  prev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  flag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>'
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

/* ---------- Cronômetro da sessão (horário real) ---------- */

function isSessionRunning() {
  return typeof state.sessionStartedAt === "number";
}

function getSessionElapsed() {
  let total = Number(state.sessionSeconds) || 0;
  if (isSessionRunning()) total += Math.max(0, (Date.now() - state.sessionStartedAt) / 1000);
  return Math.floor(total);
}

function updateSessionUI() {
  const running = isSessionRunning();
  const btn = document.getElementById("sessionStartBtn");
  document.getElementById("sessionClock").textContent = formatTime(getSessionElapsed());
  document.getElementById("sessionStateLabel").textContent = running ? "Pausar" : "Iniciar";
  btn.classList.toggle("running", running);
  btn.setAttribute("aria-label", running ? "Pausar sessão" : "Iniciar sessão");
  document.getElementById("sessionSince").textContent = state.sessionFirstStartAt
    ? `início ${formatClock(state.sessionFirstStartAt)}`
    : "";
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

/* ---------- Timer de descanso (horário real) ---------- */

function getRestRemaining() {
  const r = state.rest;
  if (!r) return 0;
  if (r.pausedRemaining !== null && r.pausedRemaining !== undefined) return r.pausedRemaining;
  return Math.max(0, Math.ceil((r.endsAt - Date.now()) / 1000));
}

function isRestPaused() {
  return !!state.rest && state.rest.pausedRemaining !== null && state.rest.pausedRemaining !== undefined;
}

function startRestTimer(seconds = state.defaultRest) {
  const sec = Math.max(5, Number(seconds) || 60);
  clearTimeout(restHideTimer);
  state.rest = { endsAt: Date.now() + sec * 1000, total: sec, pausedRemaining: null, notified: false };
  saveState();
  renderRest();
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
  renderRest();
}

function adjustRestTimer(delta) {
  if (!state.rest) return;
  const next = Math.max(5, getRestRemaining() + delta);
  if (isRestPaused()) state.rest.pausedRemaining = next;
  else state.rest.endsAt = Date.now() + next * 1000;
  if (next > state.rest.total) state.rest.total = next;
  state.rest.notified = false;
  clearTimeout(restHideTimer);
  saveState();
  renderRest();
}

function stopRestTimer() {
  clearTimeout(restHideTimer);
  state.rest = null;
  saveState();
  renderRest();
}

function checkRestFinished() {
  const r = state.rest;
  if (!r || isRestPaused() || r.notified) return;
  if (getRestRemaining() > 0) return;

  r.notified = true;
  saveState();
  renderRest();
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

function restStatus() {
  if (!state.rest) return "idle";
  if (isRestPaused()) return "paused";
  if (getRestRemaining() <= 0) return "finished";
  return "running";
}

const FAB_C = 2 * Math.PI * 37;

function renderRestFab() {
  const fab = document.getElementById("restFab");
  if (!fab) return;
  const status = restStatus();
  const remaining = getRestRemaining();
  fab.classList.toggle("paused", status === "paused");
  fab.classList.toggle("finished", status === "finished");
  const total = state.rest ? Math.max(1, state.rest.total) : 1;
  const offset = status === "idle" ? FAB_C : FAB_C * (1 - Math.min(1, remaining / total));
  const fill = fab.querySelector(".fab-ring-fill");
  if (fill) fill.setAttribute("stroke-dashoffset", offset.toFixed(1));
  fab.querySelector(".rest-fab-time").textContent =
    status === "idle" ? formatShort(state.defaultRest) : formatShort(remaining);
  fab.setAttribute(
    "aria-label",
    status === "idle"
      ? `Iniciar descanso de ${formatShort(state.defaultRest)}`
      : status === "running"
      ? `Pausar descanso, ${formatShort(remaining)} restantes`
      : status === "paused"
      ? "Retomar descanso"
      : "Repetir descanso"
  );
}

function renderRestSheet() {
  const el = document.getElementById("restBar");
  const status = restStatus();
  el.classList.remove("paused", "finished");

  if (status === "idle") {
    el.classList.add("hidden");
    el.innerHTML = "";
    document.body.classList.remove("rest-open");
    return;
  }

  el.classList.remove("hidden");
  document.body.classList.add("rest-open");
  if (status === "paused") el.classList.add("paused");
  if (status === "finished") el.classList.add("finished");

  const presets = [45, 60, 90, 120]
    .map((sec) => {
      const label = sec === 120 ? "2m" : `${sec}s`;
      const active = Number(state.defaultRest) === sec;
      return `<button type="button" class="preset-btn ${active ? "active" : ""}" data-preset="${sec}" aria-pressed="${active}">${label}</button>`;
    })
    .join("");

  el.innerHTML = `
    <div class="rest-top">
      <div class="rest-info">
        <div class="rest-title">${status === "finished" ? "Descanso concluído" : status === "paused" ? "Descanso pausado" : "Descanso"}</div>
        <div id="restDisplay" class="rest-display">${formatTime(getRestRemaining())}</div>
      </div>
      <div class="rest-controls">
        <button type="button" class="rest-btn" data-adjust="-15" aria-label="Menos 15 segundos">-15s</button>
        <button type="button" class="rest-btn" data-adjust="15" aria-label="Mais 15 segundos">+15s</button>
        <button type="button" id="restToggleBtn" class="rest-btn" data-rest-toggle="true">${status === "paused" ? "Retomar" : status === "finished" ? "Repetir" : "Pausar"}</button>
        <button type="button" id="restCloseBtn" class="rest-btn ghost" data-rest-skip="true">Pular</button>
      </div>
    </div>
    <div class="rest-presets" aria-label="Tempo padrão de descanso">${presets}</div>
  `;
}

function renderRest() {
  renderRestSheet();
  renderRestFab();
}

function updateRestFrame() {
  const display = document.getElementById("restDisplay");
  if (display) display.textContent = formatTime(getRestRemaining());
  renderRestFab();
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

/* ---------- Semana ---------- */

function getTodayDayId() {
  // Segunda = 1º treino da lista, Terça = 2º, ... Sábado = 6º; domingo não tem treino
  const weekday = new Date().getDay();
  const dayObj = weekday >= 1 ? WORKOUT_PLAN[weekday - 1] : null;
  return dayObj ? dayObj.id : null;
}

function getTodayDefaultDayId() {
  return getTodayDayId() || "seg";
}

// Data de cada dia (Seg–Sáb) da semana atual. No domingo, mostra a semana que terminou.
function getWeekDates() {
  const today = new Date();
  const offset = (today.getDay() + 6) % 7;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
  const dates = {};
  WORKOUT_PLAN.forEach((d, i) => {
    dates[d.id] = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
  });
  return dates;
}

/* ---------- Dias e exercícios ---------- */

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
  const top = document.getElementById("trainView").getBoundingClientRect().top + window.scrollY - 8;
  if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
}

const RING_C = 2 * Math.PI * 20;

function renderWeek() {
  const todayId = getTodayDayId();
  const dates = getWeekDates();
  document.getElementById("dayTabs").innerHTML = WORKOUT_PLAN.map((d) => {
    const date = dates[d.id];
    const iso = toISODate(date);
    const finished = !!(state.finishedOn && state.finishedOn[iso]);
    const { done, total } = getDayProgress(d);
    const pct = finished ? 1 : total > 0 ? done / total : 0;
    const classes = ["week-day"];
    if (d.id === state.activeDay) classes.push("active");
    if (d.id === todayId) classes.push("is-today");
    if (finished) classes.push("done");
    const offset = RING_C * (1 - pct);
    return `
      <button type="button" class="${classes.join(" ")}" data-day="${d.id}"
        aria-pressed="${d.id === state.activeDay}"
        aria-label="${d.day.split(" ·")[0]}, dia ${date.getDate()} — ${d.title}${finished ? ", concluído" : ""}${d.id === todayId ? " (hoje)" : ""}">
        <span class="week-name">${d.short}</span>
        <span class="week-ring">
          <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
            <circle class="ring-track" cx="23" cy="23" r="20" fill="none" stroke-width="2.5"/>
            <circle class="ring-fill" cx="23" cy="23" r="20" fill="none" stroke-width="3" stroke-linecap="round"
              stroke-dasharray="${RING_C.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"${pct === 0 ? ' stroke-opacity="0"' : ""}/>
          </svg>
          <span class="week-date">${date.getDate()}</span>
        </span>
      </button>`;
  }).join("");
}

function renderHero(dayObj) {
  document.getElementById("dayKicker").textContent = dayObj.day;
  document.getElementById("dayTitle").textContent = dayObj.title;
  const tag = DAY_TAGS[dayObj.id];
  document.getElementById("dayTag").innerHTML = tag
    ? `${dayObj.type === "pilates" ? ICONS.lotus : ICONS.dumbbell}${tag}`
    : "";
  const histBtn = document.getElementById("historyToggle");
  histBtn.setAttribute("aria-pressed", String(state.view === "history"));
  histBtn.classList.toggle("hidden", dayObj.type === "pilates" && state.view !== "history");
}

function renderProgressRow(dayObj) {
  const { done, total } = getDayProgress(dayObj);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const unit = dayObj.type === "pilates" ? "pontos" : "séries";
  document.getElementById("dayProgress").textContent = `${done}/${total} ${unit} · ${pct}%`;

  const el = document.getElementById("exerciseSteps");
  if (dayObj.type === "pilates") {
    el.innerHTML = "";
    return;
  }
  const focus = getFocusIndex(dayObj);
  el.innerHTML = dayObj.exercises
    .map((ex, i) => {
      const doneSets = getExerciseDone(ex);
      const cls = ["step"];
      if (doneSets >= ex.sets) cls.push("full");
      else if (doneSets > 0) cls.push("partial");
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

function getPreviousEntry(exId) {
  const list = (state.history && state.history[exId]) || [];
  return list.length >= 2 ? list[list.length - 2] : null;
}

function renderFocusExercise(dayObj) {
  const idx = getFocusIndex(dayObj);
  const ex = dayObj.exercises[idx];
  const n = dayObj.exercises.length;
  const lastW = state.lastWeights[ex.id];
  const currW = state.currentWeights[ex.id] ?? "";
  const hasLast = hasValue(lastW);
  const allDone = getExerciseDone(ex) === ex.sets;
  const badgeText = ex.setsLabel ? `${ex.setsLabel} · ${ex.reps}` : `${ex.sets} × ${ex.reps}`;
  const tip = EXERCISE_TIPS[ex.id];

  // Variação do último peso em relação à sessão anterior
  let delta = "";
  const prev = getPreviousEntry(ex.id);
  const lastN = toNumber(lastW);
  if (prev && lastN !== null) {
    const diff = +(lastN - prev.kg).toFixed(1);
    if (diff > 0) delta = `<span class="delta-up">▲ ${formatKg(diff)}</span>`;
    else if (diff < 0) delta = `<span class="delta-down">▼ ${formatKg(-diff)}</span>`;
  }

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
      <button type="button" class="${cls}" data-set-key="${sKey}" aria-pressed="${isDone}">
        ${isDone ? ICONS.check : ""}Série ${s}
      </button>`;
  }

  return `
    <div class="${slideDirection}">
      <div class="ex-meta">Exercício ${idx + 1} de ${n} · ${badgeText}</div>
      <h2 class="ex-name ${ex.name.length > 26 ? "long" : ""}">${ex.name}${allDone ? `<span class="ex-done-tag">${ICONS.checkSm}Feito</span>` : ""}</h2>
      ${tip ? `<p class="ex-tip">${tip}</p>` : ""}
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
        <span class="last-weight">Último peso: <strong>${hasLast ? `${formatKg(lastW)} kg` : "—"}</strong>${delta}</span>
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
      <div class="ex-meta">${dayObj.subtitle} · checklist da instrutora</div>
    </div>
    <div class="pilates-card">${items}</div>
  `;
}

function renderNotes(dayObj) {
  const notesBox = document.getElementById("notesBox");
  if (dayObj.notes && dayObj.notes.length) {
    const keepOpen = notesBox.open && lastNotesDay === dayObj.id;
    notesBox.classList.remove("hidden");
    notesBox.innerHTML = `
      <summary>Orientações da ficha</summary>
      <ul>${dayObj.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
    `;
    notesBox.open = keepOpen;
  } else {
    notesBox.classList.add("hidden");
    notesBox.innerHTML = "";
  }
  lastNotesDay = dayObj.id;
}

function renderDock(dayObj) {
  const dock = document.getElementById("dockBar");
  const isStrength = dayObj.type !== "pilates" && state.view === "train";
  const idx = isStrength ? getFocusIndex(dayObj) : 0;
  const n = isStrength ? dayObj.exercises.length : 0;
  const isLast = isStrength && idx === n - 1;

  const left = state.view === "history"
    ? `<button type="button" class="dock-btn strong" data-back-train="true">${ICONS.prev}Treino</button>`
    : isStrength
    ? `<button type="button" class="dock-btn" data-focus-prev="true" ${idx === 0 ? "disabled" : ""}>${ICONS.prev}Anterior</button>`
    : `<span></span>`;
  const right = !isStrength
    ? `<span></span>`
    : isLast
    ? `<button type="button" class="dock-btn finish" data-finish="true">${ICONS.flag}Concluir</button>`
    : `<button type="button" class="dock-btn strong" data-focus-next="true">${ICONS.next}Próximo</button>`;

  dock.innerHTML = `
    ${left}
    <div class="dock-center">
      <button type="button" id="restFab" class="rest-fab" data-rest-fab="true">
        <svg class="fab-ring" viewBox="0 0 80 80" aria-hidden="true">
          <circle class="fab-ring-fill" cx="40" cy="40" r="37" fill="none" stroke-width="3" stroke-linecap="round"
            stroke-dasharray="${FAB_C.toFixed(1)}" stroke-dashoffset="${FAB_C.toFixed(1)}"/>
        </svg>
        ${ICONS.timer}
        <span class="rest-fab-time">1:00</span>
      </button>
    </div>
    ${right}
  `;
  renderRestFab();
}

/* ---------- Histórico ---------- */

function getHistory(exId) {
  return ((state.history && state.history[exId]) || []).slice();
}

function renderHistory(dayObj) {
  const view = document.getElementById("historyView");
  if (dayObj.type === "pilates") {
    view.innerHTML = `<p class="chart-empty">O dia de Pilates não tem cargas. Escolha outro dia na semana acima.</p>`;
    return;
  }

  const exercises = dayObj.exercises;
  let exId = state.historyEx;
  if (!exercises.some((e) => e.id === exId)) exId = exercises[getFocusIndex(dayObj)].id;
  const ex = exercises.find((e) => e.id === exId);

  const chips = exercises
    .map((e) => `<button type="button" class="chip ${e.id === exId ? "active" : ""}" data-history-ex="${e.id}" aria-pressed="${e.id === exId}">${e.name}</button>`)
    .join("");

  // Filtro de período
  const all = getHistory(exId);
  const range = state.historyRange || "all";
  const days = range === "1m" ? 31 : range === "2m" ? 62 : null;
  let points = all;
  if (days) {
    const limit = new Date();
    limit.setDate(limit.getDate() - days);
    const limitIso = toISODate(limit);
    points = all.filter((p) => p.date && p.date >= limitIso);
  }

  const ranges = [["1m", "1 mês"], ["2m", "2 meses"], ["all", "Tudo"]]
    .map(([k, label]) => `<button type="button" class="range-btn ${range === k ? "active" : ""}" data-range="${k}" aria-pressed="${range === k}">${label}</button>`)
    .join("");

  const current = all.length ? all[all.length - 1].kg : null;
  let deltaHtml = "";
  if (points.length >= 2) {
    const diff = +(points[points.length - 1].kg - points[0].kg).toFixed(1);
    const since = points[0].date ? `desde ${formatDayMonthLong(points[0].date)}` : "desde o início";
    const label = diff > 0 ? `▲ ${formatKg(diff)} kg` : diff < 0 ? `▼ ${formatKg(-diff)} kg` : "= mesma carga";
    deltaHtml = `<div class="delta-pill ${diff > 0 ? "" : "neutral"}">${label}</div><div class="delta-since">${since}</div>`;
  }

  // Últimas sessões (mais recentes primeiro)
  let best = -Infinity;
  const annotated = all.map((p, i) => {
    const prev = i > 0 ? all[i - 1] : null;
    const isBest = p.kg > best;
    best = Math.max(best, p.kg);
    let note = "Primeiro registro";
    if (prev) {
      const d = +(p.kg - prev.kg).toFixed(1);
      note = d > 0 ? `+${formatKg(d)} kg` : d < 0 ? `−${formatKg(-d)} kg` : "Igual à anterior";
      if (isBest && d > 0) note = `Recorde · +${formatKg(d)} kg`;
    }
    return { ...p, note, best: isBest && !!prev };
  });
  const rows = annotated
    .slice(-6)
    .reverse()
    .map(
      (p) => `
      <div class="session-row ${p.best ? "best" : ""}">
        <div class="session-date">${formatDayMonth(p.date)}</div>
        <div class="session-info">
          <div class="session-title">${p.date ? `${dayObj.short}${p.sets ? ` · ${p.sets} ${p.sets === 1 ? "série" : "séries"}` : ""}` : "Registro anterior"}</div>
          <div class="session-note">${p.note}</div>
        </div>
        <div class="session-kg">${formatKg(p.kg)} kg</div>
      </div>`
    )
    .join("");

  view.innerHTML = `
    <div class="history-chips" role="group" aria-label="Exercício">${chips}</div>

    <div class="history-stat">
      <div>
        <div class="history-label">${ex.name} · carga atual</div>
        <div class="history-value">${current !== null ? `${formatKg(current)}<small> kg</small>` : "—"}</div>
      </div>
      <div class="history-delta">${deltaHtml}</div>
    </div>

    <div class="chart-card">
      <div class="range-tabs" role="group" aria-label="Período">${ranges}</div>
      ${renderChart(points, ex.name)}
    </div>

    <div class="session-list">
      <h2>Últimas sessões</h2>
      ${rows || `<p class="chart-empty">Nenhuma carga registrada ainda. Toque em "Concluir treino e salvar cargas" ao fim do treino para começar o histórico.</p>`}
    </div>
  `;
}

function renderChart(points, name) {
  if (points.length < 2) {
    return `<p class="chart-empty">${
      points.length === 1
        ? "O gráfico aparece a partir da segunda sessão salva."
        : "Nenhuma sessão neste período."
    }</p>`;
  }

  const W = 326;
  const H = 196;
  const left = 28;
  const right = W - 12;
  const top = 18;
  const bottom = 166;

  const kgs = points.map((p) => p.kg);
  let min = Math.floor((Math.min(...kgs) - 2.5) / 5) * 5;
  let max = Math.ceil((Math.max(...kgs) + 2.5) / 5) * 5;
  if (min < 0) min = 0;
  if (max - min < 10) max = min + 10;
  const yOf = (kg) => bottom - ((kg - min) / (max - min)) * (bottom - top);
  const step = points.length > 1 ? (right - left - 8) / (points.length - 1) : 0;
  const xOf = (i) => left + 8 + i * step;

  const ticks = [];
  const tickStep = (max - min) / 3;
  for (let i = 0; i <= 3; i++) ticks.push(+(min + tickStep * i).toFixed(1));

  const grid = ticks
    .map((t) => `<line x1="${left}" y1="${yOf(t).toFixed(1)}" x2="${W}" y2="${yOf(t).toFixed(1)}"/>`)
    .join("");
  const yLabels = ticks
    .map((t) => `<text x="0" y="${(yOf(t) + 3).toFixed(1)}">${formatKg(t)}</text>`)
    .join("");

  const coords = points.map((p, i) => [xOf(i), yOf(p.kg)]);
  const linePath = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)} ${bottom} L${coords[0][0].toFixed(1)} ${bottom} Z`;

  const dots = coords
    .map(([x, y], i) => `<circle class="point ${i === coords.length - 1 ? "last" : ""}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === coords.length - 1 ? 6 : 4}"/>`)
    .join("");

  // Até 4 rótulos de data distribuídos
  const labelIdx = new Set([0, points.length - 1]);
  if (points.length > 3) {
    labelIdx.add(Math.round((points.length - 1) / 3));
    labelIdx.add(Math.round(((points.length - 1) * 2) / 3));
  }
  const xLabels = [...labelIdx]
    .sort((a, b) => a - b)
    .map((i) => {
      const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
      return `<text x="${xOf(i).toFixed(1)}" y="${H - 6}" text-anchor="${anchor}">${formatDayMonth(points[i].date)}</text>`;
    })
    .join("");

  const first = points[0];
  const last = points[points.length - 1];
  const aria = `Gráfico da carga de ${name}: de ${formatKg(first.kg)} kg a ${formatKg(last.kg)} kg em ${points.length} sessões`;

  return `
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">
      <defs>
        <linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" class="area-stop" stop-opacity="0.3"/>
          <stop offset="100%" class="area-stop" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g class="grid">${grid}</g>
      ${yLabels}
      <path d="${areaPath}" fill="url(#chartArea)"/>
      <path class="line" d="${linePath}"/>
      ${dots}
      ${xLabels}
    </svg>
  `;
}

/* ---------- Render geral ---------- */

function renderDay() {
  const dayObj = getActiveDay();
  const isHistory = state.view === "history";
  renderHero(dayObj);
  document.getElementById("trainView").classList.toggle("hidden", isHistory);
  document.getElementById("historyView").classList.toggle("hidden", !isHistory);

  if (isHistory) {
    renderHistory(dayObj);
  } else {
    renderProgressRow(dayObj);
    renderAlert(dayObj);
    document.getElementById("focusView").innerHTML =
      dayObj.type === "pilates" ? renderPilates(dayObj) : renderFocusExercise(dayObj);
    renderNotes(dayObj);
  }
  renderDock(dayObj);
  slideDirection = "";
}

function render() {
  renderWeek();
  renderDay();
  renderRestSheet();
}

function setView(view) {
  state.view = view;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Ações do dia ---------- */

function finishDay() {
  const dayObj = WORKOUT_PLAN.find((d) => d.id === state.activeDay);
  if (!dayObj) return;
  const dateIso = toISODate(getWeekDates()[dayObj.id] || new Date());

  if (dayObj.type === "pilates") {
    const any = dayObj.pilatesTopics.some((_, idx) => state.completedSets[`qui-p-${idx}`]);
    dayObj.pilatesTopics.forEach((_, idx) => {
      delete state.completedSets[`qui-p-${idx}`];
    });
    if (any) state.finishedOn = { ...(state.finishedOn || {}), [dateIso]: dayObj.id };
  } else {
    let anyDone = false;
    dayObj.exercises.forEach((ex) => {
      const doneSets = getExerciseDone(ex);
      if (doneSets > 0) anyDone = true;
      const val = state.currentWeights[ex.id];
      if (val !== undefined && String(val).trim() !== "") {
        const kg = Number(String(val).replace(",", "."));
        state.lastWeights[ex.id] = kg;
        if (!Number.isNaN(kg)) {
          // Guarda no histórico (uma entrada por data; refazer no mesmo dia substitui)
          const list = (state.history[ex.id] || []).filter((p) => p.date !== dateIso);
          list.push({ date: dateIso, kg, sets: doneSets || null });
          list.sort((a, b) => (a.date || "") < (b.date || "") ? -1 : 1);
          state.history[ex.id] = list;
        }
      }
      for (let s = 1; s <= ex.sets; s++) {
        delete state.completedSets[`${ex.id}-s${s}`];
      }
    });
    if (anyDone) state.finishedOn = { ...(state.finishedOn || {}), [dateIso]: dayObj.id };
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
    if (confirm("Concluir o treino e salvar as cargas?")) finishDay();
    return;
  }

  if (e.target.closest("[data-back-train]")) {
    setView("train");
    return;
  }

  if (e.target.closest("[data-rest-fab]")) {
    if (restStatus() === "idle") startRestTimer(state.defaultRest);
    else toggleRestTimer();
    return;
  }

  const histEx = e.target.closest("[data-history-ex]");
  if (histEx) {
    state.historyEx = histEx.dataset.historyEx;
    saveState();
    renderDay();
    return;
  }

  const rangeBtn = e.target.closest("[data-range]");
  if (rangeBtn) {
    state.historyRange = rangeBtn.dataset.range;
    saveState();
    renderDay();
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
        // Mantém o gráfico coerente: corrige o ponto mais recente do histórico
        const list = state.history[id] || [];
        if (list.length) list[list.length - 1].kg = Number(cleaned);
        else state.history[id] = [{ date: null, kg: Number(cleaned), sets: null }];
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
    renderWeek();
  }
});
window.addEventListener("pageshow", tick);
window.addEventListener("focus", tick);

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("historyToggle").addEventListener("click", () => {
  setView(state.view === "history" ? "train" : "history");
});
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
}
migrateHistory();
saveState();

applyTheme();
render();
tick();
startTicker();
