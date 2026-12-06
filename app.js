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
  theme: "light",
  completedSets: {},
  currentWeights: {},
  lastWeights: {},
  defaultRest: 60,
  sessionSeconds: 0
};

let state = loadState();
let sessionInterval = null;
let sessionRunning = false;

let restRemaining = 0;
let restTotal = 0;
let restRunning = false;
let restInterval = null;
let restHideTimer = null;

let audioCtx = null;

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
  // força o reinício da animação de entrada
  void el.offsetWidth;
  el.classList.remove("hidden");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatKg(value) {
  return String(value).replace(".", ",");
}

function hasValue(value) {
  return value !== undefined && value !== null && value !== "";
}

function getActiveDay() {
  return WORKOUT_PLAN.find((d) => d.id === state.activeDay) || WORKOUT_PLAN[0];
}

/* ---------- Tema ---------- */

function applyTheme() {
  const isDark = state.theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.getElementById("themeIcon").textContent = isDark ? "☀️" : "🌙";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#0c3532" : "#0f766e");
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
}

/* ---------- Cronômetro da sessão ---------- */

function updateSessionUI() {
  document.getElementById("sessionClock").textContent = formatTime(state.sessionSeconds);
  document.getElementById("sessionStartBtn").textContent = sessionRunning ? "Pausar" : "Iniciar";
}

function startSessionTimer() {
  if (sessionRunning) return;
  sessionRunning = true;
  updateSessionUI();
  sessionInterval = setInterval(() => {
    state.sessionSeconds += 1;
    saveState();
    updateSessionUI();
  }, 1000);
}

function toggleSessionTimer() {
  if (sessionRunning) {
    sessionRunning = false;
    clearInterval(sessionInterval);
    updateSessionUI();
  } else {
    startSessionTimer();
  }
}

function resetSessionTimer() {
  sessionRunning = false;
  clearInterval(sessionInterval);
  state.sessionSeconds = 0;
  saveState();
  updateSessionUI();
}

/* ---------- Som ---------- */

// O iOS só libera áudio depois de um toque do usuário: o contexto é
// criado/desbloqueado no primeiro toque e reaproveitado no bipe.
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
    if (!ctx) return;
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
  } catch {}
  if (navigator.vibrate) {
    try { navigator.vibrate([120, 80, 120]); } catch {}
  }
}

/* ---------- Timer de descanso ---------- */

function showRestBar() {
  clearTimeout(restHideTimer);
  document.getElementById("restBar").classList.remove("hidden");
  document.body.classList.add("rest-open");
}

function hideRestBar() {
  clearTimeout(restHideTimer);
  document.getElementById("restBar").classList.add("hidden");
  document.body.classList.remove("rest-open");
}

function startRestTimer(seconds = state.defaultRest) {
  restRemaining = Math.max(5, seconds);
  restTotal = restRemaining;
  restRunning = true;
  showRestBar();
  renderRestBar();

  clearInterval(restInterval);
  restInterval = setInterval(() => {
    if (!restRunning) return;
    restRemaining -= 1;
    if (restRemaining <= 0) {
      clearInterval(restInterval);
      restRunning = false;
      restRemaining = 0;
      renderRestBar();
      playBeep();
      showToast("Descanso concluído! Hora da próxima série.");
      restHideTimer = setTimeout(() => {
        if (!restRunning && restRemaining === 0) hideRestBar();
      }, 2500);
      return;
    }
    renderRestBar();
  }, 1000);
}

function renderRestBar() {
  const bar = document.getElementById("restBar");
  document.getElementById("restDisplay").textContent = formatTime(restRemaining);
  document.getElementById("restToggleBtn").textContent = restRunning ? "Pausar" : "Retomar";

  const pct = restTotal > 0 ? Math.max(0, Math.min(100, (restRemaining / restTotal) * 100)) : 0;
  document.getElementById("restProgress").style.width = `${pct}%`;

  bar.classList.toggle("finished", restRemaining === 0);
  bar.classList.toggle("paused", !restRunning && restRemaining > 0);

  bar.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.preset) === Number(state.defaultRest));
  });
}

/* ---------- Dias ---------- */

function getTodayDayId() {
  const map = { 1: "seg", 2: "ter", 3: "qua", 4: "qui", 5: "sex", 6: "sab" };
  return map[new Date().getDay()] || null;
}

function getTodayDefaultDayId() {
  return getTodayDayId() || "seg";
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
    for (let s = 1; s <= ex.sets; s++) {
      if (state.completedSets[`${ex.id}-s${s}`]) done += 1;
    }
  });
  return { done, total };
}

function renderTabs() {
  const todayId = getTodayDayId();
  const container = document.getElementById("dayTabs");
  container.innerHTML = WORKOUT_PLAN.map((d) => {
    const { done, total } = getDayProgress(d);
    const dotClass = done === 0 ? "" : done >= total ? "full" : "partial";
    const classes = ["day-tab"];
    if (d.id === state.activeDay) classes.push("active");
    if (d.id === todayId) classes.push("is-today");
    return `
      <button
        type="button"
        class="${classes.join(" ")}"
        data-day="${d.id}"
        aria-pressed="${d.id === state.activeDay}"
        aria-label="${d.day} — ${d.title}${d.id === todayId ? " (hoje)" : ""}"
      >
        ${d.short}
        <span class="tab-dot ${dotClass}" aria-hidden="true"></span>
      </button>
    `;
  }).join("");
}

function renderStrengthExercise(ex, index) {
  const lastW = state.lastWeights[ex.id];
  const currW = state.currentWeights[ex.id] ?? "";
  const hasLast = hasValue(lastW);
  let doneSets = 0;
  let setBtns = "";

  for (let s = 1; s <= ex.sets; s++) {
    const sKey = `${ex.id}-s${s}`;
    const isDone = !!state.completedSets[sKey];
    if (isDone) doneSets += 1;
    setBtns += `
      <button
        type="button"
        class="set-btn ${isDone ? "done" : ""}"
        data-set-key="${sKey}"
        aria-pressed="${isDone}"
      >${isDone ? `✓ Série ${s}` : `Série ${s}`}</button>
    `;
  }

  const allDone = doneSets === ex.sets;
  const badgeText = ex.setsLabel ? `${ex.setsLabel} · ${ex.reps}` : `${ex.sets}x ${ex.reps}`;

  return `
    <article class="exercise-card ${allDone ? "completed" : ""}">
      <div class="ex-header">
        <span class="ex-index" aria-hidden="true">${allDone ? "✓" : index + 1}</span>
        <div class="ex-heading">
          <h3 class="ex-title">${ex.name}</h3>
        </div>
        <span class="ex-badge">${badgeText}</span>
      </div>

      <div class="weight-panel">
        <div class="weight-col">
          <span class="weight-label">Último peso</span>
          <span class="last-weight-value ${hasLast ? "" : "empty"}">
            ${hasLast ? `${formatKg(lastW)} <small>kg</small>` : "—"}
          </span>
        </div>

        <div class="weight-col">
          <label class="weight-label" for="w-${ex.id}">Carga de hoje</label>
          <div class="weight-input-wrap">
            <input
              id="w-${ex.id}"
              type="number"
              inputmode="decimal"
              step="0.5"
              min="0"
              placeholder="0"
              class="weight-input"
              value="${currW}"
              data-weight-input="${ex.id}"
              aria-label="Carga atual em kg para ${ex.name}"
            />
            <span class="weight-unit">kg</span>
          </div>
        </div>

        <div class="weight-actions">
          ${
            hasLast
              ? `<button type="button" class="mini-pill" data-copy-weight="${ex.id}">Repetir</button>
                 <button type="button" class="mini-pill accent" data-add-weight="${ex.id}">+2,5 kg</button>`
              : ""
          }
          <button type="button" class="mini-pill ${hasLast ? "subtle" : ""}" data-edit-last="${ex.id}">Editar hist.</button>
        </div>
      </div>

      <div class="sets-row">
        <div class="sets-buttons" style="--sets: ${ex.sets}">${setBtns}</div>
        <button
          type="button"
          class="timer-trigger"
          data-start-rest="true"
          aria-label="Iniciar descanso"
          title="Descanso"
        >⏱</button>
      </div>
    </article>
  `;
}

function renderPilates(dayObj) {
  const items = dayObj.pilatesTopics
    .map((topic, idx) => {
      const key = `qui-p-${idx}`;
      const checked = !!state.completedSets[key];
      return `
        <button
          type="button"
          class="pilates-item ${checked ? "done" : ""}"
          data-pilates-key="${key}"
          aria-pressed="${checked}"
        >
          <span class="pilates-check" aria-hidden="true">✓</span>
          <span class="pilates-text">${topic}</span>
          <span class="pilates-status">${checked ? "Trabalhado" : "Marcar"}</span>
        </button>
      `;
    })
    .join("");

  return `
    <div class="pilates-card">
      <div class="pilates-head">Pontos trabalhados pela instrutora</div>
      ${items}
    </div>
  `;
}

function renderDay() {
  const dayObj = getActiveDay();
  const { done, total } = getDayProgress(dayObj);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("dayHeaderCard").innerHTML = `
    <div class="summary-top">
      <div>
        <span class="summary-day">${dayObj.day}</span>
        <h2>${dayObj.title}</h2>
        <p class="summary-sub">${dayObj.subtitle}</p>
      </div>
      <span class="progress-pill">${done}/${total} · ${pct}%</span>
    </div>
    <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
      <div class="progress-fill" style="width: ${pct}%"></div>
    </div>
  `;

  const alertBox = document.getElementById("alertBox");
  if (dayObj.alert) {
    alertBox.classList.remove("hidden");
    alertBox.innerHTML = `<strong>⚠️ ${dayObj.alert.title}</strong><span>${dayObj.alert.text}</span>`;
  } else {
    alertBox.classList.add("hidden");
    alertBox.innerHTML = "";
  }

  const listEl = document.getElementById("exerciseList");
  if (dayObj.type === "pilates") {
    listEl.innerHTML = renderPilates(dayObj);
  } else {
    listEl.innerHTML = dayObj.exercises.map((ex, i) => renderStrengthExercise(ex, i)).join("");
  }

  const notesBox = document.getElementById("notesBox");
  if (dayObj.notes && dayObj.notes.length) {
    notesBox.classList.remove("hidden");
    notesBox.innerHTML = `
      <h3>Orientações da ficha</h3>
      <ul>${dayObj.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
    `;
  } else {
    notesBox.classList.add("hidden");
    notesBox.innerHTML = "";
  }
}

function render() {
  renderTabs();
  renderDay();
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

  const setBtn = e.target.closest("[data-set-key]");
  if (setBtn) {
    const key = setBtn.dataset.setKey;
    const nextVal = !state.completedSets[key];
    state.completedSets[key] = nextVal;
    saveState();
    render();
    if (nextVal) {
      if (!sessionRunning) startSessionTimer();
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
    restRemaining = Math.max(5, restRemaining + Number(adjustBtn.dataset.adjust));
    if (restRemaining > restTotal) restTotal = restRemaining;
    clearTimeout(restHideTimer);
    renderRestBar();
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
  saveState();
});

// "Ir" no teclado numérico fecha o teclado
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-weight-input]")) {
    e.target.blur();
  }
});

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("sessionStartBtn").addEventListener("click", toggleSessionTimer);
document.getElementById("sessionResetBtn").addEventListener("click", resetSessionTimer);

document.getElementById("restToggleBtn").addEventListener("click", () => {
  if (restRemaining <= 0) {
    // timer já zerado: "Retomar" reinicia com o tempo padrão
    startRestTimer(state.defaultRest);
    return;
  }
  restRunning = !restRunning;
  renderRestBar();
});

document.getElementById("restCloseBtn").addEventListener("click", () => {
  restRunning = false;
  clearInterval(restInterval);
  hideRestBar();
});

document.getElementById("finishDayBtn").addEventListener("click", () => {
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
  }

  resetSessionTimer();
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Treino salvo! Cargas atualizadas para a próxima sessão.");
});

document.getElementById("resetDayBtn").addEventListener("click", () => {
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
  }
  saveState();
  render();
  showToast("Séries do dia limpas.");
});

/* ---------- Inicialização ---------- */

if (!localStorage.getItem(STORAGE_KEY)) {
  state.activeDay = getTodayDefaultDayId();
  saveState();
}

applyTheme();
updateSessionUI();
render();
