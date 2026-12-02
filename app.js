const STORAGE_KEY = "life_rpg_save_v1";

const DEFAULT_QUESTS = [
  { id: 1, title: "Dormire 8–10 ore", xp: 25, stat: "salute", completed: false },
  { id: 2, title: "Allenamento di forza", xp: 35, stat: "forza", completed: false },
  { id: 3, title: "Camminare o attività all’aperto", xp: 15, stat: "energia", completed: false },
  { id: 4, title: "Studiare 1 ora concentrato", xp: 25, stat: "intelligenza", completed: false },
  { id: 5, title: "Leggere 20 minuti", xp: 10, stat: "intelligenza", completed: false },
  { id: 6, title: "Mangiare un pasto equilibrato", xp: 10, stat: "salute", completed: false },
  { id: 7, title: "Bere regolarmente durante la giornata", xp: 10, stat: "salute", completed: false },
  { id: 8, title: "Riordinare la camera", xp: 10, stat: "disciplina", completed: false },
  { id: 9, title: "Aiutare qualcuno", xp: 10, stat: "disciplina", completed: false },
  { id: 10, title: "Imparare qualcosa di nuovo", xp: 15, stat: "intelligenza", completed: false }
];

const DEFAULT_BOSSES = [
  { id: 1, title: "Boss Settimanale: 3 allenamenti completati", current: 0, total: 3, xp: 100 },
  { id: 2, title: "Missione Leggendaria: Finire un libro intero", current: 0, total: 10, xp: 250 }
];

const DEFAULT_REWARDS = [
  { id: 1, title: "30 minuti di videogiochi extra", cost: 50 },
  { id: 2, title: "Serata film", cost: 80 },
  { id: 3, title: "Uscita speciale", cost: 150 },
  { id: 4, title: "Piccolo acquisto desiderato", cost: 300 }
];

const STAT_META = {
  forza: { label: "Forza", icon: "💪" },
  intelligenza: { label: "Intelligenza", icon: "🧠" },
  disciplina: { label: "Disciplina", icon: "🛡️" },
  salute: { label: "Salute", icon: "❤️" },
  energia: { label: "Energia", icon: "⚡" }
};

let state = null;
let memoryFallback = null;

function readStorage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (err) {
    return memoryFallback;
  }
}

function writeStorage(value) {
  memoryFallback = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch (err) {
    console.warn("localStorage non disponibile, uso memoria temporanea:", err);
  }
}

function clearStorage() {
  memoryFallback = null;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn("Impossibile pulire localStorage:", err);
  }
}

function showOnboarding() {
  document.getElementById("app-screen").classList.add("hidden");
  document.getElementById("onboarding-screen").classList.remove("hidden");
}

function init() {
  try {
    bindEvents();
    const saved = readStorage();
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.character && parsed.stats && Array.isArray(parsed.quests)) {
        state = parsed;
        showApp();
        return;
      }
    }
    showOnboarding();
  } catch (err) {
    console.error("Errore durante l'inizializzazione:", err);
    showOnboarding();
  }
}

function saveState() {
  writeStorage(JSON.stringify(state));
}

function showApp() {
  document.getElementById("onboarding-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
  renderAll();
}

function getTitleForLevel(lvl) {
  if (lvl <= 5) return "Principiante";
  if (lvl <= 10) return "Esploratore";
  if (lvl <= 20) return "Combattente";
  if (lvl <= 30) return "Guerriero";
  if (lvl <= 40) return "Veterano";
  if (lvl <= 50) return "Campione";
  if (lvl <= 75) return "Maestro";
  if (lvl <= 99) return "Leggenda";
  return "Mitico";
}

function getXpNeeded(difficulty) {
  if (difficulty === "Facile") return 80;
  if (difficulty === "Difficile") return 130;
  return 100;
}

function addXpAndCoins(xpAmount, statKey = null) {
  const xpPerLevel = getXpNeeded(state.character.difficulty);
  state.character.xp += xpAmount;

  const earnedCoins = Math.floor(xpAmount / 5);
  state.character.coins += earnedCoins;

  if (statKey && state.statXp) {
    state.statXp[statKey] = (state.statXp[statKey] || 0) + xpAmount;
    if (state.statXp[statKey] >= 50) {
      state.statXp[statKey] -= 50;
      state.stats[statKey] += 1;
      showToast(`⬆️ ${STAT_META[statKey].label} salita a ${state.stats[statKey]}!`);
    }
  }

  let leveledUp = false;
  while (state.character.xp >= xpPerLevel) {
    state.character.xp -= xpPerLevel;
    state.character.level += 1;
    state.character.unspentStatPoints += 1;
    leveledUp = true;
  }

  if (leveledUp) {
    showToast(`🎉 LEVEL UP! Ora sei al Livello ${state.character.level} (${getTitleForLevel(state.character.level)})!`);
  } else {
    showToast(`+${xpAmount} XP e +${earnedCoins} 🪙 guadagnati!`);
  }

  saveState();
  renderAll();
}

function renderAll() {
  renderHero();
  renderStats();
  renderQuests();
  renderBosses();
  renderShop();
}

function renderHero() {
  const c = state.character;
  const xpNeeded = getXpNeeded(c.difficulty);

  document.getElementById("display-title").textContent = getTitleForLevel(c.level);
  document.getElementById("display-name").textContent = c.name;
  document.getElementById("display-meta").textContent = `${c.charClass} • Difficoltà ${c.difficulty} • ${c.goal}`;
  document.getElementById("display-level").textContent = c.level;
  document.getElementById("display-coins").textContent = `🪙 ${c.coins}`;
  document.getElementById("display-xp-text").textContent = `${c.xp} / ${xpNeeded} XP`;

  const pct = Math.min(100, Math.round((c.xp / xpNeeded) * 100));
  document.getElementById("xp-bar-fill").style.width = `${pct}%`;

  const banner = document.getElementById("stat-points-banner");
  if (c.unspentStatPoints > 0) {
    banner.classList.remove("hidden");
    document.getElementById("available-stat-points").textContent = c.unspentStatPoints;
  } else {
    banner.classList.add("hidden");
  }
}

function renderStats() {
  const container = document.getElementById("stats-container");
  container.innerHTML = "";

  Object.keys(STAT_META).forEach((key) => {
    const meta = STAT_META[key];
    const val = state.stats[key];
    const canUpgrade = state.character.unspentStatPoints > 0;

    const div = document.createElement("div");
    div.className = "stat-box";
    div.innerHTML = `
      <div class="stat-info">
        <span class="stat-name">${meta.icon} ${meta.label}</span>
        <span class="stat-val">${val}</span>
      </div>
      ${canUpgrade ? `<button class="btn-stat-plus" data-stat="${key}" title="Assegna punto">+</button>` : ""}
    `;
    container.appendChild(div);
  });

  container.querySelectorAll(".btn-stat-plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stat = btn.dataset.stat;
      if (state.character.unspentStatPoints > 0) {
        state.stats[stat] += 1;
        state.character.unspentStatPoints -= 1;
        saveState();
        renderAll();
        showToast(`${STAT_META[stat].icon} ${STAT_META[stat].label} aumentata a ${state.stats[stat]}!`);
      }
    });
  });
}

function renderQuests() {
  const list = document.getElementById("quests-list");
  list.innerHTML = "";

  state.quests.forEach((q) => {
    const meta = STAT_META[q.stat] || { icon: "⭐", label: "" };
    const div = document.createElement("div");
    div.className = `item-card ${q.completed ? "completed" : ""}`;
    div.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check" ${q.completed ? "checked" : ""} data-id="${q.id}">
        <div>
          <span class="item-title">${q.title}</span>
          <span class="item-tags">+${q.xp} XP • +${Math.floor(q.xp / 5)} 🪙 • ${meta.icon} ${meta.label}</span>
        </div>
      </div>
      <button class="btn-icon-del" data-id="${q.id}" title="Elimina missione">✕</button>
    `;
    list.appendChild(div);
  });

  list.querySelectorAll(".quest-check").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      const quest = state.quests.find((item) => item.id === id);
      if (!quest) return;

      if (e.target.checked && !quest.completed) {
        quest.completed = true;
        addXpAndCoins(quest.xp, quest.stat);
      } else if (!e.target.checked && quest.completed) {
        quest.completed = false;
        state.character.xp = Math.max(0, state.character.xp - quest.xp);
        state.character.coins = Math.max(0, state.character.coins - Math.floor(quest.xp / 5));
        saveState();
        renderAll();
      }
    });
  });

  list.querySelectorAll(".btn-icon-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      state.quests = state.quests.filter((q) => q.id !== id);
      saveState();
      renderQuests();
    });
  });
}

function renderBosses() {
  const list = document.getElementById("bosses-list");
  list.innerHTML = "";

  state.bosses.forEach((b) => {
    const pct = Math.min(100, Math.round((b.current / b.total) * 100));
    const isDefeated = b.current >= b.total;

    const div = document.createElement("div");
    div.className = "boss-card";
    div.innerHTML = `
      <div class="boss-top">
        <strong>${isDefeated ? "🏆 " : "🐉 "}${b.title}</strong>
        <button class="btn-icon-del" data-id="${b.id}">✕</button>
      </div>
      <div class="xp-labels">
        <span>Progresso: ${b.current} / ${b.total} step</span>
        <span>Ricompensa: +${b.xp} XP</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill boss-fill" style="width: ${pct}%;"></div>
      </div>
      <div class="boss-actions">
        <span class="item-tags">${isDefeated ? "Boss sconfitto!" : "Colpisci il boss completando uno step"}</span>
        ${!isDefeated ? `<button class="btn btn-primary btn-hit-boss" data-id="${b.id}">⚔️ +1 Step</button>` : ""}
      </div>
    `;
    list.appendChild(div);
  });

  list.querySelectorAll(".btn-hit-boss").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const boss = state.bosses.find((b) => b.id === id);
      if (boss && boss.current < boss.total) {
        boss.current += 1;
        if (boss.current >= boss.total) {
          addXpAndCoins(boss.xp, "disciplina");
        } else {
          saveState();
          renderBosses();
          showToast(`⚔️ Colpo inflitto! (${boss.current}/${boss.total})`);
        }
      }
    });
  });

  list.querySelectorAll(".btn-icon-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      state.bosses = state.bosses.filter((b) => b.id !== id);
      saveState();
      renderBosses();
    });
  });
}

function renderShop() {
  const grid = document.getElementById("shop-list");
  grid.innerHTML = "";

  state.rewards.forEach((r) => {
    const canAfford = state.character.coins >= r.cost;
    const div = document.createElement("div");
    div.className = "reward-card";
    div.innerHTML = `
      <div class="reward-header">
        <strong>${r.title}</strong>
        <button class="btn-icon-del" data-id="${r.id}">✕</button>
      </div>
      <div>
        <p class="gold" style="font-weight:700; margin-bottom:8px;">🪙 ${r.cost} monete</p>
        <button class="btn ${canAfford ? "btn-primary" : "btn-secondary"} btn-full btn-buy" data-id="${r.id}" ${!canAfford ? "disabled" : ""}>
          ${canAfford ? "Riscatta Ricompensa" : "Monete insufficienti"}
        </button>
      </div>
    `;
    grid.appendChild(div);
  });

  grid.querySelectorAll(".btn-buy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const reward = state.rewards.find((r) => r.id === id);
      if (reward && state.character.coins >= reward.cost) {
        state.character.coins -= reward.cost;
        const dateStr = new Date().toLocaleDateString("it-IT");
        state.history.unshift(`${dateStr} — Riscattato: ${reward.title} (-${reward.cost} 🪙)`);
        saveState();
        renderAll();
        showToast(`🎁 Hai riscattato: ${reward.title}!`);
      }
    });
  });

  grid.querySelectorAll(".btn-icon-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      state.rewards = state.rewards.filter((r) => r.id !== id);
      saveState();
      renderShop();
    });
  });

  const histList = document.getElementById("redeem-history");
  histList.innerHTML = state.history.length
    ? state.history.map((h) => `<li>${h}</li>`).join("")
    : "<li>Nessuna ricompensa riscattata finora.</li>";
}

function bindEvents() {
  document.getElementById("character-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("char-name").value.trim();
    const charClass = document.querySelector('input[name="char-class"]:checked').value;
    const difficulty = document.getElementById("char-difficulty").value;
    const goal = document.getElementById("char-goal").value;

    const stats = { forza: 1, intelligenza: 1, disciplina: 1, salute: 1, energia: 1 };
    if (charClass === "Guerriero") stats.forza += 1;
    if (charClass === "Mago") stats.intelligenza += 1;
    if (charClass === "Assassino") stats.disciplina += 1;
    if (charClass === "Paladino") stats.salute += 1;
    if (charClass === "Avventuriero") stats.energia += 1;

    state = {
      character: {
        name,
        charClass,
        difficulty,
        goal,
        level: 1,
        xp: 0,
        coins: 0,
        unspentStatPoints: 0
      },
      stats,
      statXp: { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 },
      quests: JSON.parse(JSON.stringify(DEFAULT_QUESTS)),
      bosses: JSON.parse(JSON.stringify(DEFAULT_BOSSES)),
      rewards: JSON.parse(JSON.stringify(DEFAULT_REWARDS)),
      history: []
    };

    saveState();
    showApp();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
    });
  });

  document.getElementById("btn-new-day").addEventListener("click", () => {
    state.quests.forEach((q) => (q.completed = false));
    saveState();
    renderQuests();
    showToast("🌅 Nuovo giorno iniziato! Missioni giornaliere pronte.");
  });

  document.getElementById("btn-toggle-quest-form").addEventListener("click", () => {
    document.getElementById("add-quest-form").classList.toggle("hidden");
  });
  document.getElementById("btn-toggle-boss-form").addEventListener("click", () => {
    document.getElementById("add-boss-form").classList.toggle("hidden");
  });
  document.getElementById("btn-toggle-shop-form").addEventListener("click", () => {
    document.getElementById("add-shop-form").classList.toggle("hidden");
  });

  document.getElementById("add-quest-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("new-quest-title").value.trim();
    const xp = Number(document.getElementById("new-quest-xp").value);
    const stat = document.getElementById("new-quest-stat").value;

    state.quests.push({ id: Date.now(), title, xp, stat, completed: false });
    saveState();
    renderQuests();
    e.target.reset();
    e.target.classList.add("hidden");
    showToast("📜 Nuova missione aggiunta!");
  });

  document.getElementById("add-boss-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("new-boss-title").value.trim();
    const total = Number(document.getElementById("new-boss-steps").value);
    const xp = Number(document.getElementById("new-boss-xp").value);

    state.bosses.push({ id: Date.now(), title, current: 0, total, xp });
    saveState();
    renderBosses();
    e.target.reset();
    e.target.classList.add("hidden");
    showToast("🐉 Nuovo Boss creato!");
  });

  document.getElementById("add-shop-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("new-reward-title").value.trim();
    const cost = Number(document.getElementById("new-reward-cost").value);

    state.rewards.push({ id: Date.now(), title, cost });
    saveState();
    renderShop();
    e.target.reset();
    e.target.classList.add("hidden");
    showToast("🎁 Ricompensa aggiunta al negozio!");
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `life-rpg-save-${state.character.name.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (imported.character && imported.stats && imported.quests) {
          state = imported;
          saveState();
          renderAll();
          showToast("✅ Salvataggio importato con successo!");
        } else {
          alert("File non valido.");
        }
      } catch {
        alert("Errore nella lettura del file JSON.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Vuoi davvero cancellare tutti i progressi e ricreare il personaggio?")) {
      clearStorage();
      location.reload();
    }
  });
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

init();