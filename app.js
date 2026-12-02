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
let restRunning = false;
let restInterval = null;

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

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function applyTheme() {
  const isDark = state.theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.getElementById("themeIcon").textContent = isDark ? "☀️" : "🌙";
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyTheme();
}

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

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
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
}

function startRestTimer(seconds = state.defaultRest) {
  restRemaining = Math.max(5, seconds);
  restRunning = true;
  document.getElementById("restBar").classList.remove("hidden");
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
      setTimeout(() => {
        if (!restRunning && restRemaining === 0) {
          document.getElementById("restBar").classList.add("hidden");
        }
      }, 2500);
      return;
    }
    renderRestBar();
  }, 1000);
}

function renderRestBar() {
  document.getElementById("restDisplay").textContent = formatTime(restRemaining);
  document.getElementById("restToggleBtn").textContent = restRunning ? "Pausar" : "Retomar";
}

function getTodayDefaultDayId() {
  const map = { 1: "seg", 2: "ter", 3: "qua", 4: "qui", 5: "sex", 6: "sab" };
  return map[new Date().getDay()] || "seg";
}

function renderTabs() {
  const container = document.getElementById("dayTabs");
  container.innerHTML = WORKOUT_PLAN.map(
    (d) => `
      <button
        type="button"
        class="day-tab ${d.id === state.activeDay ? "active" : ""}"
        data-day="${d.id}"
      >
        ${d.short}
      </button>
    `
  ).join("");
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

function renderDay() {
  const dayObj = WORKOUT_PLAN.find((d) => d.id === state.activeDay) || WORKOUT_PLAN[0];
  const { done, total } = getDayProgress(dayObj);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("dayHeaderCard").innerHTML = `
    <div class="summary-top">
      <div>
        <span class="eyebrow" style="color: var(--primary); font-weight: 700;">${dayObj.day}</span>
        <h2>${dayObj.title}</h2>
        <p class="summary-sub">${dayObj.subtitle}</p>
      </div>
      <span class="progress-pill">${done}/${total} · ${pct}%</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width: ${pct}%"></div>
    </div>
  `;

  const alertBox = document.getElementById("alertBox");
  if (dayObj.alert) {
    alertBox.classList.remove("hidden");
    alertBox.innerHTML = `<strong>⚠️ ${dayObj.alert.title}</strong><span>${dayObj.alert.text}</span>`;
  } else {
    alertBox.classList.add("hidden");
  }

  const listEl = document.getElementById("exerciseList");
  if (dayObj.type === "pilates") {
    listEl.innerHTML = dayObj.pilatesTopics
      .map((topic, idx) => {
        const key = `qui-p-${idx}`;
        const checked = !!state.completedSets[key];
        return `
          <article class="exercise-card ${checked ? "completed" : ""}">
            <div class="ex-header">
              <h3 class="ex-title">${topic}</h3>
              <button
                type="button"
                class="set-btn ${checked ? "done" : ""}"
                data-pilates-key="${key}"
              >
                ${checked ? "✓ Trabalhado" : "Marcar"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  } else {
    listEl.innerHTML = dayObj.exercises
      .map((ex) => {
        const lastW = state.lastWeights[ex.id];
        const currW = state.currentWeights[ex.id] ?? "";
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
            >
              ${isDone ? `✓ Série ${s}` : `Série ${s}`}
            </button>
          `;
        }

        const allDone = doneSets === ex.sets;
        const badgeText = ex.setsLabel ? `${ex.setsLabel} · ${ex.reps}` : `${ex.sets}x ${ex.reps}`;

        return `
          <article class="exercise-card ${allDone ? "completed" : ""}">
            <div class="ex-header">
              <h3 class="ex-title">${ex.name}</h3>
              <span class="ex-badge">${badgeText}</span>
            </div>

            <div class="weight-row">
              <div class="last-weight-box">
                <span class="last-weight-label">
                  Último peso: <strong>${lastW !== undefined && lastW !== "" ? `${lastW} kg` : "—"}</strong>
                </span>
                <div class="last-weight-actions">
                  ${
                    lastW !== undefined && lastW !== ""
                      ? `<button type="button" class="mini-pill" data-copy-weight="${ex.id}">Repetir</button>
                         <button type="button" class="mini-pill accent" data-add-weight="${ex.id}">+2,5 kg</button>`
                      : ""
                  }
                  <button type="button" class="mini-pill" data-edit-last="${ex.id}">Editar hist.</button>
                </div>
              </div>

              <div class="current-weight-box">
                <input
                  type="number"
                  inputmode="decimal"
                  step="0.5"
                  min="0"
                  placeholder="kg"
                  class="weight-input"
                  value="${currW}"
                  data-weight-input="${ex.id}"
                  aria-label="Carga atual em kg para ${ex.name}"
                />
                <span style="font-size:0.82rem; font-weight:700; color:var(--text-muted);">kg</span>
              </div>
            </div>

            <div class="sets-row">
              <div class="sets-buttons">${setBtns}</div>
              <button type="button" class="timer-trigger" data-start-rest="true">⏱ Descanso</button>
            </div>
          </article>
        `;
      })
      .join("");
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
  }
}

document.addEventListener("click", (e) => {
  const dayBtn = e.target.closest("[data-day]");
  if (dayBtn) {
    state.activeDay = dayBtn.dataset.day;
    saveState();
    renderTabs();
    renderDay();
    return;
  }

  const setBtn = e.target.closest("[data-set-key]");
  if (setBtn) {
    const key = setBtn.dataset.setKey;
    const nextVal = !state.completedSets[key];
    state.completedSets[key] = nextVal;
    saveState();
    renderDay();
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
    restRemaining = Math.max(5, restRemaining + Number(adjustBtn.dataset.adjust));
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

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
document.getElementById("sessionStartBtn").addEventListener("click", toggleSessionTimer);
document.getElementById("sessionResetBtn").addEventListener("click", resetSessionTimer);

document.getElementById("restToggleBtn").addEventListener("click", () => {
  restRunning = !restRunning;
  renderRestBar();
});

document.getElementById("restCloseBtn").addEventListener("click", () => {
  restRunning = false;
  clearInterval(restInterval);
  document.getElementById("restBar").classList.add("hidden");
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
  renderDay();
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
  renderDay();
  showToast("Séries do dia limpas.");
});

if (!localStorage.getItem(STORAGE_KEY)) {
  state.activeDay = getTodayDefaultDayId();
  saveState();
}

applyTheme();
updateSessionUI();
renderTabs();
renderDay();
