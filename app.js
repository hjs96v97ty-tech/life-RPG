const STORAGE_KEY = "life_rpg_save_v2.11";
const LATEST_MIRROR_KEY = "life_rpg_save_latest";
const LEGACY_KEYS = [
  "life_rpg_save_v17",
  "life_rpg_save_v7",
  "life_rpg_save_v6",
  "life_rpg_save_v5",
  "life_rpg_save_v4",
  "life_rpg_save_v3",
  "life_rpg_save_v2",
  "life_rpg_save_v1"
];

const DAILY_LOGIN_XP = 10;
const DAILY_QUIZ_XP = 20;
const QUICK_HABIT_XP = 5;
const FREEZE_SHIELD_COST = 90;
const MAX_FREEZE_SHIELDS = 2;
const MAX_STAT_VALUE = 100;

function calculateCoinsForXp(xpAmount) {
  const xp = Number(xpAmount) || 0;
  if (xp < 20) return 0;
  if (xp >= 200) return 30;
  if (xp >= 100) return 15;
  if (xp >= 50) return 8;
  if (xp >= 35) return 5;
  return 2;
}

// --- WEB AUDIO API SYNTHESIZER ---
let audioCtx = null;
function playSfx(type) {
  if (!state?.preferences?.soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const playTone = (freq, duration, wave = "sine", delay = 0, vol = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    if (type === "check") {
      playTone(587.33, 0.11, "triangle", 0, 0.07);
      playTone(880, 0.16, "triangle", 0.07, 0.07);
    } else if (type === "levelup") {
      playTone(523.25, 0.14, "triangle", 0, 0.09);
      playTone(659.25, 0.14, "triangle", 0.1, 0.09);
      playTone(783.99, 0.14, "triangle", 0.2, 0.09);
      playTone(1046.5, 0.32, "triangle", 0.3, 0.11);
    } else if (type === "victory") {
      playTone(440, 0.12, "sine", 0, 0.08);
      playTone(554.37, 0.12, "sine", 0.09, 0.08);
      playTone(659.25, 0.24, "sine", 0.18, 0.09);
    } else if (type === "error") {
      playTone(220, 0.16, "sawtooth", 0, 0.05);
      playTone(175, 0.22, "sawtooth", 0.12, 0.05);
    } else if (type === "buy") {
      playTone(987.77, 0.09, "sine", 0, 0.07);
      playTone(1318.51, 0.18, "sine", 0.07, 0.08);
    } else {
      playTone(520, 0.06, "sine", 0, 0.04);
    }
  } catch {
    // Ignora blocchi autoplay audio del browser
  }
}

const STREAK_MILESTONES = [
  { days: 3, emblem: "🔥", it: "Il Costante", en: "The Steady" },
  { days: 10, emblem: "⚡", it: "L'Inarrestabile", en: "The Unstoppable" },
  { days: 30, emblem: "🛡️", it: "Veterano della Routine", en: "Routine Veteran" },
  { days: 100, emblem: "⏳", it: "Guardiano del Tempo", en: "Timekeeper" },
  { days: 200, emblem: "🏛️", it: "Titano della Disciplina", en: "Discipline Titan" },
  { days: 300, emblem: "👑", it: "Leggenda Vivente", en: "Living Legend" }
];

const UNLOCKABLE_THEMES = [
  {
    id: "default",
    minLevel: 1,
    minStreak: 1,
    swatches: ["#07090e", "#6366f1", "#f59e0b"],
    it: { name: "Gold & Indigo", req: "Predefinito" },
    en: { name: "Gold & Indigo", req: "Default" }
  },
  {
    id: "cyberpunk",
    minLevel: 3,
    minStreak: 3,
    swatches: ["#050510", "#ec4899", "#22d3ee"],
    it: { name: "Neon Cyberpunk", req: "Livello 3 o Serie 3g" },
    en: { name: "Neon Cyberpunk", req: "Level 3 or 3d Streak" }
  },
  {
    id: "dragonfire",
    minLevel: 6,
    minStreak: 10,
    swatches: ["#060b08", "#10b981", "#f97316"],
    it: { name: "Forest Dragonfire", req: "Livello 6 o Serie 10g" },
    en: { name: "Forest Dragonfire", req: "Level 6 or 10d Streak" }
  },
  {
    id: "monochrome",
    minLevel: 10,
    minStreak: 30,
    swatches: ["#080808", "#737373", "#ffffff"],
    it: { name: "Minimal Monochrome", req: "Livello 10 o Serie 30g" },
    en: { name: "Minimal Monochrome", req: "Level 10 or 30d Streak" }
  }
];

const QUICK_HABITS = [
  {
    id: "qh_move",
    stat: "energia",
    icon: "🏃",
    it: "Hai fatto movimento oggi?",
    en: "Did you move your body today?"
  },
  {
    id: "qh_sleep",
    stat: "salute",
    icon: "😴",
    it: "Hai dormito bene stanotte?",
    en: "Did you sleep well last night?"
  },
  {
    id: "qh_water",
    stat: "salute",
    icon: "💧",
    it: "Hai bevuto acqua a sufficienza?",
    en: "Did you drink enough water?"
  }
];

const HERO_GEAR_CATALOG = [
  {
    id: "visor",
    icon: "🕶️",
    cost: 40,
    it: {
      name: "Visore Runico",
      slot: "Gadget Occhi",
      desc: "Lente ottica sfaccettata con riflessi ciano e micro-cornice sul volto."
    },
    en: {
      name: "Runic Visor",
      slot: "Eye Gadget",
      desc: "Faceted optical lens with cyan reflections and micro-frame on the face."
    }
  },
  {
    id: "amulet",
    icon: "📿",
    cost: 60,
    it: {
      name: "Amuleto dell'Alba",
      slot: "Gioiello",
      desc: "Medaglione d'oro cesellato con castone e gemma luminosa sul petto."
    },
    en: {
      name: "Dawn Amulet",
      slot: "Jewelry",
      desc: "Chiseled gold medallion with bezel and radiant gem on the chest."
    }
  },
  {
    id: "gauntlets",
    icon: "🥊",
    cost: 75,
    it: {
      name: "Guanti d'Acciaio",
      slot: "Guanti",
      desc: "Guanti rinforzati con nocche metalliche segmentate e cinturini."
    },
    en: {
      name: "Steel Gauntlets",
      slot: "Gloves",
      desc: "Reinforced gauntlets with segmented metallic knuckles and straps."
    }
  },
  {
    id: "hood",
    icon: "🥷",
    cost: 90,
    it: {
      name: "Cappuccio dell'Ombra",
      slot: "Copricapo",
      desc: "Cappuccio profondo con fodera interna scura e bordo rifinito."
    },
    en: {
      name: "Shadow Hood",
      slot: "Headgear",
      desc: "Deep hooded cowl with dark inner lining and trimmed edge."
    }
  },
  {
    id: "cape",
    icon: "🧥",
    cost: 110,
    it: {
      name: "Mantello Cremisi Dorato",
      slot: "Mantello",
      desc: "Ampio mantello con pieghe realistiche e spilla dorata sulle spalle."
    },
    en: {
      name: "Crimson Gilded Cape",
      slot: "Cloak",
      desc: "Wide cape with realistic folds and gilded clasp on the shoulders."
    }
  },
  {
    id: "flame_blade",
    icon: "🔥",
    cost: 140,
    it: {
      name: "Lama Solare",
      slot: "Arma",
      desc: "Lama forgiata con nucleo incandescente, guizzi di fuoco e guardia d'oro."
    },
    en: {
      name: "Solar Blade",
      slot: "Weapon",
      desc: "Forged blade with incandescent core, flame wisps, and gold crossguard."
    }
  },
  {
    id: "aegis_shield",
    icon: "🛡️",
    cost: 160,
    it: {
      name: "Scudo Egida",
      slot: "Scudo",
      desc: "Scudo a goccia con borchie metalliche, cerchio runico e gemma centrale."
    },
    en: {
      name: "Aegis Shield",
      slot: "Shield",
      desc: "Kite shield with metal rivets, runic ring, and center gem."
    }
  },
  {
    id: "crown",
    icon: "👑",
    cost: 220,
    it: {
      name: "Corona del Sovrano",
      slot: "Corona",
      desc: "Corona reale cesellata in oro massiccio con gemme incastonate."
    },
    en: {
      name: "Sovereign Crown",
      slot: "Crown",
      desc: "Chiseled solid-gold crown set with precious gems."
    }
  }
];

const SECONDARY_QUEST_OPTIONS = [
  {
    id: "sec_stretch",
    xp: 15,
    stat: "salute",
    it: "Stretching o mobilità articolare per 15 minuti",
    en: "15 minutes of stretching or joint mobility"
  },
  {
    id: "sec_no_phone",
    xp: 20,
    stat: "disciplina",
    it: "1 ora senza social o notifiche durante lo studio/lavoro",
    en: "1 hour free of social media or pings while studying/working"
  },
  {
    id: "sec_sunlight",
    xp: 15,
    stat: "energia",
    it: "Prendere aria fresca / luce naturale appena sveglio",
    en: "Get fresh air and natural daylight after waking up"
  },
  {
    id: "sec_journal",
    xp: 15,
    stat: "intelligenza",
    it: "Scrivere 3 priorità o riflessioni della giornata",
    en: "Write down 3 daily priorities or reflections"
  },
  {
    id: "sec_prep",
    xp: 15,
    stat: "disciplina",
    it: "Preparare in anticipo zaino, vestiti o postazione per domani",
    en: "Prep bag, clothes, or desk ahead of tomorrow"
  },
  {
    id: "sec_fruit_veg",
    xp: 15,
    stat: "salute",
    it: "Aggiungere una porzione extra di frutta o verdura",
    en: "Add an extra serving of fruit or vegetables"
  }
];

const HARD_QUEST_OPTIONS = [
  {
    id: "hard_workout_plus",
    xp: 60,
    stat: "forza",
    it: "Sessione di forza intensa + finitura cardio/calisthenics",
    en: "Intense strength session + cardio/calisthenics finisher"
  },
  {
    id: "hard_deep_study",
    xp: 55,
    stat: "intelligenza",
    it: "2 ore di studio profondo a blocchi focalizzati senza distrazioni",
    en: "2 hours of deep focused study blocks with zero distractions"
  },
  {
    id: "hard_reset_order",
    xp: 50,
    stat: "disciplina",
    it: "Riordino completo della stanza/scrivania + tutti gli impegni chiusi",
    en: "Full room/desk reset + all daily commitments wrapped up"
  },
  {
    id: "hard_endurance",
    xp: 55,
    stat: "energia",
    it: "Uscita lunga all'aperto / camminata veloce o corsa sostenuta",
    en: "Long outdoor walk, brisk hike, or sustained run"
  }
];

const DAILY_QUIZZES = {
  it: [
    {
      tier: 1,
      cat: "🩺 Salute & Sonno",
      stat: "salute",
      q: "Perché dormire 8–9 ore la sera aiuta sia il recupero fisico sia la memoria?",
      options: [
        "Perché durante il sonno profondo il corpo ripara i tessuti e il cervello consolida ciò che hai studiato",
        "Perché dormire poco accelera il metabolismo in modo sano",
        "Perché il cervello smette di consumare energia solo se dormi meno di 5 ore"
      ],
      correct: 0,
      explain: "Durante il sonno profondo aumenta la secrezione dell'ormone della crescita (GH) per riparare i muscoli e l'ippocampo trasferisce le nozioni nella memoria a lungo termine."
    },
    {
      tier: 1,
      cat: "💧 Idratazione & Energia",
      stat: "energia",
      q: "Qual è un segnale comune di lieve disidratazione durante la giornata?",
      options: [
        "Aumento improvviso della forza massimale",
        "Calata di concentrazione, stanchezza o mal di testa leggero",
        "Riduzione della frequenza cardiaca a riposo"
      ],
      correct: 1,
      explain: "Anche una perdita dell'1–2% di liquidi riduce il volume plasmatico e l'ossigenazione cerebrale, causando cali di attenzione e affaticamento precoce."
    },
    {
      tier: 1,
      cat: "🥗 Nutrizione & Salute",
      stat: "salute",
      q: "Qual è una scelta equilibrata per sostenere energia e salute quotidiana?",
      options: [
        "Saltare i pasti principali per guadagnare punti o tempo",
        "Abbinare fonti di proteine, carboidrati complessi, fibre e acqua durante la giornata",
        "Vivere solo di snack dolci e bevande zuccherate"
      ],
      correct: 1,
      explain: "Carboidrati complessi e fibre rallentano l'assorbimento del glucosio evitando picchi e crolli glicemici, mentre le proteine forniscono amminoacidi essenziali."
    },
    {
      tier: 2,
      cat: "💪 Fisiologia & Allenamento",
      stat: "forza",
      q: "Perché i tendini e le articolazioni richiedono progressioni graduali rispetto ai muscoli?",
      options: [
        "Perché i tendini hanno una vascolarizzazione minore rispetto al tessuto muscolare e si adattano più lentamente",
        "Perché i tendini non possono mai rinforzarsi con l'esercizio",
        "Perché i muscoli si rigenerano solo una volta al mese"
      ],
      correct: 0,
      explain: "Il tessuto muscolare è molto vascolarizzato e recupera in 48–72 ore, mentre il collagene tendineo ha un ricambio metabolico più lento e necessita di carichi progressivi."
    },
    {
      tier: 2,
      cat: "🧠 Neuroscienze & Studio",
      stat: "intelligenza",
      q: "Perché il 'richiamo attivo' (chiudere il libro e ripetere o fare esercizi) batte la semplice rilettura?",
      options: [
        "Perché rileggere attiva solo il riconoscimento passivo, mentre il richiamo rafforza le sinapsi di recupero",
        "Perché rileggere consuma troppi carboidrati",
        "Perché studiare senza pause elimina la necessità di dormire"
      ],
      correct: 0,
      explain: "La rilettura crea un'illusione di familiarità; sforzarsi di estrarre l'informazione dalla memoria consolida i circuiti neurali legati a quel concetto."
    },
    {
      tier: 2,
      cat: "☀️ Ritmo Circadiano",
      stat: "energia",
      q: "Come influisce la luce naturale al mattino sulla qualità del sonno la sera seguente?",
      options: [
        "Non ha alcun effetto sull'orologio biologico",
        "Blocca la melatonina mattutina e avvia il timer biologico che la rilascerà circa 14–16 ore dopo",
        "Riduce permanentemente il bisogno di dormire"
      ],
      correct: 1,
      explain: "I fotorecettori retinici comunicano con il nucleo soprachiasmatico: la luce mattutina sincronizza cortisolo diurno e picco serale di melatonina."
    },
    {
      tier: 3,
      cat: "🧬 Metabolismo & Recupero",
      stat: "salute",
      q: "Cosa succede se si mantiene un deficit calorico eccessivo e prolungato mentre ci si allena intensamente?",
      options: [
        "Aumentano i livelli di cortisolo, cala il recupero neuromuscolare e diminuisce la sintesi proteica",
        "Il corpo costruisce massa muscolare più velocemente",
        "Il sistema immunitario diventa immune alla stanchezza"
      ],
      correct: 0,
      explain: "Una scarsa disponibilità energetica (LEA) inibisce i processi anabolici, alza lo stress cortisolemico e compromette il recupero tendineo e immunitario."
    },
    {
      tier: 3,
      cat: "🛡️ Psicologia delle Abitudini",
      stat: "disciplina",
      q: "Perché la regola 'mai saltare due giorni di fila' funziona meglio della ricerca della perfezione assoluta?",
      options: [
        "Perché evita che un singolo imprevisto si trasformi in una nuova abitudine di abbandono",
        "Perché saltare un giorno cancella tutti i progressi fisiologici",
        "Perché la disciplina dipende solo dalla motivazione momentanea"
      ],
      correct: 0,
      explain: "Un singolo giorno di pausa non intacca gli adattamenti acquisiti, ma riprendere subito il giorno dopo preserva l'identità e l'automatismo dell'abitudine."
    }
  ],
  en: [
    {
      tier: 1,
      cat: "🩺 Health & Sleep",
      stat: "salute",
      q: "Why does getting 8–9 hours of sleep matter for both physical recovery and memory?",
      options: [
        "Deep sleep supports tissue repair and helps your brain consolidate what you learned",
        "Sleeping very little speeds up healthy metabolism",
        "Your brain only saves energy if you sleep under 5 hours"
      ],
      correct: 0,
      explain: "Deep sleep boosts growth hormone release for muscle repair while the hippocampus transfers daily learning into long-term memory."
    },
    {
      tier: 1,
      cat: "💧 Hydration & Energy",
      stat: "energia",
      q: "What is a common sign of mild dehydration during the day?",
      options: [
        "A sudden surge in maximal strength",
        "Lower focus, tiredness, or a mild headache",
        "A drop in resting heart rate"
      ],
      correct: 1,
      explain: "Even a 1–2% fluid loss lowers blood volume and brain oxygenation, leading to reduced concentration and early fatigue."
    },
    {
      tier: 1,
      cat: "🥗 Nutrition & Health",
      stat: "salute",
      q: "Which habit best supports steady daily energy and health?",
      options: [
        "Skipping meals to chase points or save time",
        "Pairing protein, complex carbs, fiber, and water across the day",
        "Living off sugary snacks and sweet drinks"
      ],
      correct: 1,
      explain: "Complex carbs and fiber slow glucose absorption to prevent energy crashes, while protein supplies essential amino acids."
    },
    {
      tier: 2,
      cat: "💪 Physiology & Training",
      stat: "forza",
      q: "Why do tendons and joints need slower progression than muscles?",
      options: [
        "Tendons have lower blood supply than muscle tissue and adapt at a slower metabolic pace",
        "Tendons can never adapt to mechanical load",
        "Muscles only recover once per month"
      ],
      correct: 0,
      explain: "Skeletal muscle is richly vascularized and recovers within 48–72 hours, whereas tendon collagen remodels more slowly and requires gradual loading."
    },
    {
      tier: 2,
      cat: "🧠 Neuroscience & Study",
      stat: "intelligenza",
      q: "Why does active recall (testing yourself without looking) beat passive re-reading?",
      options: [
        "Re-reading creates familiarity, while retrieving strengthens neural recall pathways",
        "Re-reading burns too many carbohydrates",
        "Studying without breaks removes the need for sleep"
      ],
      correct: 0,
      explain: "Passive review triggers recognition illusions; effortful retrieval strengthens synaptic connections for long-term retention."
    },
    {
      tier: 2,
      cat: "☀️ Circadian Rhythm",
      stat: "energia",
      q: "How does morning sunlight affect sleep quality the following night?",
      options: [
        "It has zero effect on your internal clock",
        "It suppresses morning melatonin and sets the biological timer for melatonin release 14–16 hours later",
        "It permanently removes the need for sleep"
      ],
      correct: 1,
      explain: "Retinal photoreceptors signal the suprachiasmatic nucleus, anchoring daytime alertness and nighttime melatonin timing."
    },
    {
      tier: 3,
      cat: "🧬 Metabolism & Recovery",
      stat: "salute",
      q: "What happens during a steep, prolonged calorie deficit paired with intense training?",
      options: [
        "Cortisol rises, neuromuscular recovery drops, and muscle protein synthesis slows down",
        "The body builds muscle tissue faster",
        "Immune function becomes completely immune to fatigue"
      ],
      correct: 0,
      explain: "Low energy availability blunts anabolic signaling, elevates stress hormones, and impairs tissue and immune recovery."
    },
    {
      tier: 3,
      cat: "🛡️ Habit Psychology",
      stat: "disciplina",
      q: "Why does the 'never miss twice' rule outperform chasing perfection?",
      options: [
        "It prevents a single off-day from turning into a new habit of quitting",
        "Missing one day erases all physiological adaptations",
        "Discipline relies purely on fleeting motivation"
      ],
      correct: 0,
      explain: "One rest day does not erase fitness or knowledge, and resuming immediately protects habit identity and automaticity."
    }
  ]
};

const TIMEZONES = [
  { id: "Europe/Rome", label: "🇮🇹 Italia / Roma (CET)" },
  { id: "Europe/London", label: "🇬🇧 Regno Unito / Londra (GMT)" },
  { id: "Europe/Paris", label: "🇫🇷 Francia / Parigi (CET)" },
  { id: "Europe/Madrid", label: "🇪🇸 Spagna / Madrid (CET)" },
  { id: "Europe/Berlin", label: "🇩🇪 Germania / Berlino (CET)" },
  { id: "Europe/Zurich", label: "🇨🇭 Svizzera / Zurigo (CET)" },
  { id: "America/New_York", label: "🇺🇸 USA Est / New York (EST)" },
  { id: "America/Chicago", label: "🇺🇸 USA Centro / Chicago (CST)" },
  { id: "America/Los_Angeles", label: "🇺🇸 USA Ovest / Los Angeles (PST)" },
  { id: "America/Sao_Paulo", label: "🇧🇷 Brasile / San Paolo (BRT)" },
  { id: "Asia/Dubai", label: "🇦🇪 Emirati Arabi / Dubai (GST)" },
  { id: "Asia/Tokyo", label: "🇯🇵 Giappone / Tokyo (JST)" },
  { id: "Australia/Sydney", label: "🇦🇺 Australia / Sydney (AEST)" }
];

const I18N = {
  it: {
    onb_subtitle: "Trasforma la tua vita quotidiana in un'avventura.",
    lbl_lang: "Lingua / Language",
    lbl_country: "Paese / Fuso Orario",
    lbl_name: "1. Nome del Personaggio",
    lbl_name_short: "Nome Personaggio",
    lbl_gender: "2. Eroe (Maschio / Femmina)",
    lbl_gender_short: "Eroe (Maschio / Femmina)",
    gender_male: "Maschio",
    gender_female: "Femmina",
    stage_hero_male: "EROE ♂️",
    stage_hero_female: "EROINA ♀️",
    lbl_class: "3. Scegli la tua Classe",
    lbl_class_short: "Classe",
    class_warrior: "Guerriero",
    class_mage: "Mago",
    class_assassin: "Assassino",
    class_paladin: "Paladino",
    class_adventurer: "Avventuriero",
    bonus_warrior: "+2 Forza",
    bonus_mage: "+2 Intelligenza",
    bonus_assassin: "+2 Disciplina",
    bonus_paladin: "+2 Salute",
    bonus_adventurer: "+2 Energia",
    lbl_diff: "4. Difficoltà del Gioco",
    lbl_diff_short: "Difficoltà",
    diff_easy: "🟢 Facile — Progressione fluida (80 XP / livello)",
    diff_normal: "🟡 Normale — Equilibrata (100 XP / livello)",
    diff_hard: "🔴 Difficile — Sfida intensa (130 XP / livello)",
    lbl_goal: "5. Obiettivo Principale",
    lbl_goal_short: "Obiettivo Principale",
    goal_strong: "💪 Diventare più forte e disciplinato",
    goal_all: "🌍 Migliorare in tutto",
    goal_best: "👑 Diventare la versione migliore di me stesso",
    btn_start: "⚔️ INIZIA LA PARTITA",
    btn_share_card: "📸 Card",
    lbl_level: "LIVELLO",
    lbl_coins: "MONETE",
    lbl_xp: "Esperienza (XP)",
    total_power: "Potenza Totale",
    panel_attributes: "✦ ATTRIBUTI (0 – 100)",
    unspent_pill: "{count} pt da assegnare",
    gear_ranks: ["Grado I • Recluta", "Grado II • Forgiato", "Grado III • Veterano", "Grado IV • Campione", "Grado V • Mitico"],
    tab_quests: "📜 Missioni",
    tab_bosses: "🐉 Sfide (Settimanali & Mensili)",
    tab_history: "📊 Storico & Grafico",
    tab_quiz: "🧠 Quiz Giornaliero",
    tab_shop: "🛒 Armeria & Gadget",
    tab_settings: "⚙️ Impostazioni",
    title_daily: "Missioni Quotidiane",
    auto_reset_note: "Si resettano automaticamente a mezzanotte (ora locale) • Le missioni fatte restano salvate nello storico",
    quick_habits_title: "⚡ Check-in Rapido Abitudini (+5 XP ciascuna)",
    main_quests_title: "⚔️ Missioni Principali",
    side_quests_title: "🧭 Missioni Secondarie (2 a scelta dal menu a tendina)",
    hard_quest_title: "🔥 Missione Difficile (1 a scelta dal menu a tendina)",
    side_slot_1: "Secondaria #1",
    side_slot_2: "Secondaria #2",
    hard_slot_1: "Sfida Difficile Giornaliera",
    title_challenges: "Sfide Settimanali & Mensili Automatiche",
    challenges_cycle_note: "Avanzano in base alle missioni giornaliere e alla tua costanza • Settimana: {week} • Mese: {month}",
    weekly_challenges_title: "🗓️ Sfide Settimanali (4)",
    monthly_challenges_title: "🌙 Sfide Mensili (2)",
    challenge_claimed: "✅ Completata e riscattata",
    challenge_in_progress: "⏳ Avanza completando le missioni giornaliere",
    challenge_reward_lbl: "Premio",
    toast_challenge_done: "🏆 Sfida completata: {title} (+{xp} XP)!",
    title_history_tab: "Storico & Grafico Missioni",
    history_tab_sub: "Totale missioni completate registrate: {total} • Completate oggi: {today}",
    chart_title: "📈 Missioni Completate (Ultimi 7 Giorni)",
    chart_total_pill: "{total} negli ultimi 7g",
    stat_breakdown_title: "✦ Riparto Completamenti per Attributo",
    completed_log_title: "🗂️ Registro Missioni Completate",
    no_completed_log: "Nessuna missione completata registrata finora. Spunta una missione nella scheda Missioni!",
    title_quiz: "Quiz Giornaliero",
    quiz_sub_ready: "Difficoltà progressiva con la serie — risposta esatta: +20 XP",
    quiz_sub_done: "Quiz completato per oggi ({date}). Torna domani per una nuova domanda!",
    quiz_tier_label: "Difficoltà {tier}/3",
    quiz_correct_msg: "✅ Risposta esatta! (+20 XP) — Perché è così: ",
    quiz_wrong_msg: "❌ Risposta non corretta per oggi — Perché è così: ",
    title_shop: "Armeria Accessori & Gadget",
    shop_filter_all: "Tutti",
    shop_filter_equipped: "Equipaggiati",
    shop_equipped_count: "Equipaggiati sul personaggio: {equipped} / {total} (Posseduti: {owned})",
    no_equipped_items: "Nessun accessorio equipaggiato al momento. Seleziona «Tutti» per acquistarli o indossarli.",
    freeze_item_title: "Scudo della Fiamma (Streak Freeze)",
    freeze_item_desc: "Salva automaticamente la tua serie se per un giorno non riesci ad aprire l'app (max 2 scudi). Si ottiene anche ai traguardi della serie!",
    toast_freeze_bought: "❄️ Scudo della Fiamma acquistato!",
    toast_freeze_saved: "❄️ Scudo della Fiamma attivato! La tua serie di {streak} giorni è salva!",
    shop_coins_word: "monete",
    shop_buy: "Acquista",
    shop_equip: "Equipaggia",
    shop_unequip: "Rimuovi",
    shop_not_enough: "Monete insufficienti",
    toast_gear_bought: "🛒 Acquistato ed equipaggiato: {name}!",
    toast_gear_equipped: "⚔️ Equipaggiato: {name}",
    toast_gear_unequipped: "📦 Rimosso: {name}",
    title_shop_history: "📜 Registro Acquisti & Equipaggiamenti",
    no_history: "Nessun accessorio acquistato finora.",
    themes_title: "🎨 Temi Visivi Sbloccabili",
    themes_desc: "Sblocca nuove palette cromatiche salendo di livello o aumentando la tua serie giornaliera.",
    theme_active: "Attivo",
    theme_select: "Seleziona",
    toast_theme_changed: "🎨 Tema attivato: {name}",
    share_kicker: "✦ SCHEDA TRAGUARDO",
    share_challenges_lbl: "SFIDE",
    share_quests_lbl: "MISSIONI",
    btn_copy_summary: "📋 Copia Testo",
    btn_download_png: "🖼️ Scarica Card PNG",
    toast_copied: "📋 Riepilogo copiato negli appunti!",
    settings_profile_title: "Preferenze, Lingua e Fuso Orario",
    settings_profile_desc: "Modifica l'identità del tuo eroe (maschio o femmina), la classe, la lingua dell'app o il paese per l'orologio e il reset automatico.",
    btn_save_settings: "💾 Salva Modifiche",
    settings_backup_title: "Gestione Salvataggi e Backup",
    settings_backup_desc: "I dati vengono salvati automaticamente nel tuo browser e migrano tra le versioni senza perdere missioni completate o progressi. Puoi anche esportare un file di backup (.json).",
    btn_export: "⬇️ Esporta Salvataggio (.json)",
    btn_import: "⬆️ Importa Salvataggio (.json)",
    btn_force_day: "🌅 Forza Reset Giornaliero",
    btn_reset: "🗑️ Ricomincia da Zero",
    ethics: "🏆 <strong>Regole dell'Avventuriero:</strong> Non perdi mai XP se salti una giornata. Il riposo fa parte dell'allenamento. Non si guadagnano punti saltando i pasti. La missione finale non è raggiungere il livello 100, ma diventare una persona di cui essere orgoglioso.",
    stat_forza: "Forza",
    stat_intelligenza: "Intelligenza",
    stat_disciplina: "Disciplina",
    stat_salute: "Salute",
    stat_energia: "Energia",
    titles: ["Principiante", "Esploratore", "Combattente", "Guerriero", "Veterano", "Campione", "Maestro", "Leggenda", "Mitico"],
    streak_day_one: "giorno",
    streak_day_many: "giorni",
    honors_label: "Onorificenze:",
    milestone_heading: "Traguardo di Serie Sbloccato!",
    milestone_desc: "Hai mantenuto la tua fiamma accesa! Hai sbloccato +1 ❄️ Scudo della Fiamma e questo soprannome:",
    milestone_btn: "✨ Fantastico!",
    toast_daily_bonus: "🔥 Nuovo giorno! +{xp} XP bonus accesso (Serie: {streak})",
    toast_settings_saved: "✅ Impostazioni aggiornate!",
    confirm_reset: "Vuoi davvero cancellare tutti i progressi e ricreare il personaggio?",
    btn_tutorial: "❓ Guida",
    tut_prev: "← Indietro",
    tut_next: "Avanti →",
    tut_finish: "Chiudi guida →",
    tut_step_of: "PASSO {curr} / {tot}",
    tut_confirm_title: "Sei sicuro?",
    tut_confirm_desc: "Vuoi chiudere la guida ora? Potrai sempre riaprirla dal pulsante ❓ Guida.",
    tut_dont_show: "Non far comparire più",
    tut_back_guide: "Torna alla guida",
    tut_confirm_yes: "Conferma",
    tutorial_slides: [
      {
        icon: "🛡️",
        title: "Il tuo Eroe (♂️ / ♀️) & Attributi (0–100)",
        body: "Scegli se essere Maschio o Femmina e la tua Classe. Portare le barre da 0 a 100 potenzia proporzioni, equipaggiamenti, arma ed aura del personaggio."
      },
      {
        icon: "📜",
        title: "Check-in Rapido & Missioni Quotidiane",
        body: "Spunta le 3 mini-abitudini rapide (+5 XP), le Missioni Principali, 2 Secondarie e 1 Difficile. Le missioni fatte restano salvate nello storico."
      },
      {
        icon: "❄️",
        title: "Scudo della Fiamma & Serie 🔥",
        body: "La fiamma della serie sblocca soprannomi e Scudi della Fiamma (❄️) che proteggono automaticamente la tua serie se per un giorno non riesci ad aprire l'app."
      },
      {
        icon: "🐉",
        title: "Sfide Settimanali (4) & Mensili (2)",
        body: "Avanzano in automatico in base alle missioni giornaliere completate e ai giorni attivi, assegnando XP e monete al raggiungimento del traguardo."
      },
      {
        icon: "🛒",
        title: "Armeria & Temi Visivi Sbloccabili",
        body: "Spendi le monete (🪙) per equipaggiare armi e gadget sull'eroe, e sblocca nuove palette cromatiche nelle Impostazioni salendo di livello."
      },
      {
        icon: "🧠",
        title: "Quiz Giornaliero Progressivo",
        body: "La difficoltà delle domande cresce con la tua serie e mostra sempre una spiegazione scientifica dopo ogni risposta (+20 XP)."
      },
      {
        icon: "📸",
        title: "Card Riassuntiva & Backup (.json)",
        body: "Usa il pulsante 📸 Card in alto per condividere i tuoi record in testo o PNG, attiva/disattiva l'audio (🔊) ed esporta salvataggi (.json) nelle Impostazioni."
      }
    ]
  },
  en: {
    onb_subtitle: "Turn your daily life into a real RPG adventure.",
    lbl_lang: "Language / Lingua",
    lbl_country: "Country / Timezone",
    lbl_name: "1. Character Name",
    lbl_name_short: "Character Name",
    lbl_gender: "2. Hero (Male / Female)",
    lbl_gender_short: "Hero (Male / Female)",
    gender_male: "Male",
    gender_female: "Female",
    stage_hero_male: "HERO ♂️",
    stage_hero_female: "HEROINE ♀️",
    lbl_class: "3. Choose your Class",
    lbl_class_short: "Class",
    class_warrior: "Warrior",
    class_mage: "Mage",
    class_assassin: "Assassin",
    class_paladin: "Paladin",
    class_adventurer: "Adventurer",
    bonus_warrior: "+2 Strength",
    bonus_mage: "+2 Intelligence",
    bonus_assassin: "+2 Discipline",
    bonus_paladin: "+2 Health",
    bonus_adventurer: "+2 Energy",
    lbl_diff: "4. Game Difficulty",
    lbl_diff_short: "Difficulty",
    diff_easy: "🟢 Easy — Smooth progression (80 XP / level)",
    diff_normal: "🟡 Normal — Balanced (100 XP / level)",
    diff_hard: "🔴 Hard — Intense challenge (130 XP / level)",
    lbl_goal: "5. Main Goal",
    lbl_goal_short: "Main Goal",
    goal_strong: "💪 Become stronger and more disciplined",
    goal_all: "🌍 Improve in everything",
    goal_best: "👑 Become the best version of myself",
    btn_start: "⚔️ START ADVENTURE",
    btn_share_card: "📸 Card",
    lbl_level: "LEVEL",
    lbl_coins: "COINS",
    lbl_xp: "Experience (XP)",
    total_power: "Total Power",
    panel_attributes: "✦ ATTRIBUTES (0 – 100)",
    unspent_pill: "{count} pt to spend",
    gear_ranks: ["Rank I • Recruit", "Rank II • Forged", "Rank III • Veteran", "Rank IV • Champion", "Rank V • Mythic"],
    tab_quests: "📜 Quests",
    tab_bosses: "🐉 Challenges (Weekly & Monthly)",
    tab_history: "📊 History & Chart",
    tab_quiz: "🧠 Daily Quiz",
    tab_shop: "🛒 Armory & Gadgets",
    tab_settings: "⚙️ Settings",
    title_daily: "Daily Quests",
    auto_reset_note: "Automatically resets at midnight (local time) • Completed quests stay saved in your history",
    quick_habits_title: "⚡ Quick Habit Check-in (+5 XP each)",
    main_quests_title: "⚔️ Main Quests",
    side_quests_title: "🧭 Side Quests (2 chosen from dropdown)",
    hard_quest_title: "🔥 Hard Quest (1 chosen from dropdown)",
    side_slot_1: "Side Quest #1",
    side_slot_2: "Side Quest #2",
    hard_slot_1: "Daily Hard Quest",
    title_challenges: "Automatic Weekly & Monthly Challenges",
    challenges_cycle_note: "Driven by completed daily quests and consistency • Week: {week} • Month: {month}",
    weekly_challenges_title: "🗓️ Weekly Challenges (4)",
    monthly_challenges_title: "🌙 Monthly Challenges (2)",
    challenge_claimed: "✅ Completed & claimed",
    challenge_in_progress: "⏳ Progresses via daily quests & consistency",
    challenge_reward_lbl: "Reward",
    toast_challenge_done: "🏆 Challenge complete: {title} (+{xp} XP)!",
    title_history_tab: "Quest History & Chart",
    history_tab_sub: "Total recorded completed quests: {total} • Completed today: {today}",
    chart_title: "📈 Completed Quests (Last 7 Days)",
    chart_total_pill: "{total} in last 7d",
    stat_breakdown_title: "✦ Completions by Attribute",
    completed_log_title: "🗂️ Completed Quests Log",
    no_completed_log: "No completed quests recorded yet. Check off a quest in the Quests tab!",
    title_quiz: "Daily Quiz",
    quiz_sub_ready: "Progressive difficulty with your streak — right answer: +20 XP",
    quiz_sub_done: "Today's quiz completed ({date}). Come back tomorrow for a new question!",
    quiz_tier_label: "Tier {tier}/3",
    quiz_correct_msg: "✅ Spot on! (+20 XP) — Why it works: ",
    quiz_wrong_msg: "❌ Not quite right for today — Why it works: ",
    title_shop: "Armory Accessories & Gadgets",
    shop_filter_all: "All",
    shop_filter_equipped: "Equipped",
    shop_equipped_count: "Equipped on hero: {equipped} / {total} (Owned: {owned})",
    no_equipped_items: "No accessories equipped right now. Select «All» to buy or equip gear.",
    freeze_item_title: "Flame Shield (Streak Freeze)",
    freeze_item_desc: "Automatically protects your streak if you miss opening the app for a day (max 2 shields). Also earned at streak milestones!",
    toast_freeze_bought: "❄️ Flame Shield acquired!",
    toast_freeze_saved: "❄️ Flame Shield activated! Your {streak}-day streak is safe!",
    shop_coins_word: "coins",
    shop_buy: "Buy",
    shop_equip: "Equip",
    shop_unequip: "Unequip",
    shop_not_enough: "Not enough coins",
    toast_gear_bought: "🛒 Bought & equipped: {name}!",
    toast_gear_equipped: "⚔️ Equipped: {name}",
    toast_gear_unequipped: "📦 Unequipped: {name}",
    title_shop_history: "📜 Purchases & Equipment Log",
    no_history: "No accessories purchased yet.",
    themes_title: "🎨 Unlockable Visual Themes",
    themes_desc: "Unlock new color palettes by leveling up or growing your daily streak.",
    theme_active: "Active",
    theme_select: "Select",
    toast_theme_changed: "🎨 Theme equipped: {name}",
    share_kicker: "✦ MILESTONE CARD",
    share_challenges_lbl: "CHALLENGES",
    share_quests_lbl: "QUESTS",
    btn_copy_summary: "📋 Copy Text",
    btn_download_png: "🖼️ Download PNG Card",
    toast_copied: "📋 Summary copied to clipboard!",
    settings_profile_title: "Preferences, Language & Timezone",
    settings_profile_desc: "Edit your hero's identity (male or female), class, app language, or country for the real-time clock and automatic daily reset.",
    btn_save_settings: "💾 Save Changes",
    settings_backup_title: "Saves & Backup Management",
    settings_backup_desc: "Data is automatically saved in your browser and migrates across versions without losing completed quests or progress. You can also export a (.json) backup.",
    btn_export: "⬇️ Export Save (.json)",
    btn_import: "⬆️ Import Save (.json)",
    btn_force_day: "🌅 Force Daily Reset",
    btn_reset: "🗑️ Start Over",
    ethics: "🏆 <strong>Adventurer's Rules:</strong> You never lose XP if you skip a day. Rest is part of training. You never earn points by skipping meals. The final quest isn't reaching level 100—it's becoming someone you're proud of.",
    stat_forza: "Strength",
    stat_intelligenza: "Intelligence",
    stat_disciplina: "Discipline",
    stat_salute: "Health",
    stat_energia: "Energy",
    titles: ["Beginner", "Explorer", "Fighter", "Warrior", "Veteran", "Champion", "Master", "Legend", "Mythic"],
    streak_day_one: "day",
    streak_day_many: "days",
    honors_label: "Honorifics:",
    milestone_heading: "Streak Milestone Unlocked!",
    milestone_desc: "You kept your flame burning! You unlocked +1 ❄️ Flame Shield and this honorific title:",
    milestone_btn: "✨ Awesome!",
    toast_daily_bonus: "🔥 New day! +{xp} daily login XP (Streak: {streak})",
    toast_settings_saved: "✅ Settings updated!",
    confirm_reset: "Do you really want to erase all progress and recreate your character?",
    btn_tutorial: "❓ Guide",
    tut_prev: "← Back",
    tut_next: "Next →",
    tut_finish: "Close guide →",
    tut_step_of: "STEP {curr} / {tot}",
    tut_confirm_title: "Are you sure?",
    tut_confirm_desc: "Do you want to close the guide now? You can always reopen it from the ❓ Guide button.",
    tut_dont_show: "Don't show again",
    tut_back_guide: "Back to guide",
    tut_confirm_yes: "Confirm",
    tutorial_slides: [
      {
        icon: "🛡️",
        title: "Your Hero (♂️ / ♀️) & Attributes (0–100)",
        body: "Choose Male or Female and your Class. Raising your 0–100 attribute bars upgrades your hero's proportions, gear, weapon, and aura."
      },
      {
        icon: "📜",
        title: "Quick Check-in & Daily Quests",
        body: "Check off 3 quick habit check-ins (+5 XP), Main Quests, 2 Side Quests, and 1 Hard Quest. Completed quests stay saved in your history."
      },
      {
        icon: "❄️",
        title: "Flame Shield & Streaks 🔥",
        body: "Your streak flame unlocks honorifics and Flame Shields (❄️) that automatically save your streak if you miss opening the app for a day."
      },
      {
        icon: "🐉",
        title: "Weekly (4) & Monthly (2) Challenges",
        body: "They progress automatically based on your completed daily quests and active days, granting XP and coins when reached."
      },
      {
        icon: "🛒",
        title: "Armory & Unlockable Visual Themes",
        body: "Spend coins (🪙) to equip weapons and gadgets on your hero, and unlock new color themes in Settings as you level up."
      },
      {
        icon: "🧠",
        title: "Progressive Daily Quiz",
        body: "Question difficulty scales with your streak and always provides a concise explanation after every answer (+20 XP)."
      },
      {
        icon: "📸",
        title: "Milestone Card & Backup (.json)",
        body: "Tap 📸 Card at the top to copy or download a PNG summary card, toggle sound effects (🔊), and export .json backups in Settings."
      }
    ]
  }
};

function getDefaultMainQuests(lang) {
  if (lang === "en") {
    return [
      { id: 1, title: "Sleep 8–10 hours", xp: 25, stat: "salute", completed: false },
      { id: 2, title: "Strength training", xp: 35, stat: "forza", completed: false },
      { id: 3, title: "Walk or outdoor activity", xp: 15, stat: "energia", completed: false },
      { id: 4, title: "Focused study for 1 hour", xp: 25, stat: "intelligenza", completed: false },
      { id: 5, title: "Read for 20 minutes", xp: 10, stat: "intelligenza", completed: false },
      { id: 6, title: "Eat a balanced meal", xp: 10, stat: "salute", completed: false },
      { id: 7, title: "Stay hydrated during the day", xp: 10, stat: "salute", completed: false },
      { id: 8, title: "Tidy up room", xp: 10, stat: "disciplina", completed: false },
      { id: 9, title: "Help someone", xp: 10, stat: "disciplina", completed: false },
      { id: 10, title: "Learn something new", xp: 15, stat: "intelligenza", completed: false }
    ];
  }
  return [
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
}

const STAT_ICONS = {
  forza: "💪",
  intelligenza: "🧠",
  disciplina: "🛡️",
  salute: "❤️",
  energia: "⚡"
};

let state = null;
let clockInterval = null;
let lastRolloverCheckMs = 0;
let pendingMilestones = [];
let currentTutorialIndex = 0;
let shopFilterMode = "all";
let triggerLevelFlash = false;

function clampStat(val) {
  return Math.max(0, Math.min(MAX_STAT_VALUE, Number(val) || 0));
}

// --- DATA, SETTIMANA ISO, MESE & FUSO ORARIO ---
function getLocalDateKey(tz) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function getShiftedDateKey(tz, offsetDays) {
  const now = new Date(Date.now() + offsetDays * 86400000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);
}

function getMonthKey(dateKey) {
  return dateKey.slice(0, 7);
}

function getWeekKey(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function diffDaysBetweenKeys(prevKey, currKey) {
  if (!prevKey || !currKey || prevKey === currKey) return 0;
  const [y1, m1, d1] = prevKey.split("-").map(Number);
  const [y2, m2, d2] = currKey.split("-").map(Number);
  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
}

// --- PERSISTENZA E CARICAMENTO AFFIDABILE ---
function getAllSaveKeys() {
  const dynamicKeys = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith("life_rpg_save_") && ![STORAGE_KEY, LATEST_MIRROR_KEY, ...LEGACY_KEYS].includes(k)) {
        dynamicKeys.push(k);
      }
    }
  } catch {
    // Ignora eventuali errori di accesso a localStorage
  }
  return [STORAGE_KEY, LATEST_MIRROR_KEY, ...LEGACY_KEYS, ...dynamicKeys];
}

function parseSaveSafe(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.character) return null;
    return parsed;
  } catch {
    return null;
  }
}

function compareSaveProgress(a, b) {
  const dateA = a.lastActiveDate || "";
  const dateB = b.lastActiveDate || "";
  if (dateA !== dateB) return dateA > dateB ? 1 : -1;

  const logA = Array.isArray(a.completedQuestLog) ? a.completedQuestLog.length : 0;
  const logB = Array.isArray(b.completedQuestLog) ? b.completedQuestLog.length : 0;
  if (logA !== logB) return logA > logB ? 1 : -1;

  const lvlA = Number(a.character?.level) || 1;
  const lvlB = Number(b.character?.level) || 1;
  if (lvlA !== lvlB) return lvlA > lvlB ? 1 : -1;

  const xpA = Number(a.character?.xp) || 0;
  const xpB = Number(b.character?.xp) || 0;
  return xpA > xpB ? 1 : xpA < xpB ? -1 : 0;
}

function mergeTwoStates(base, incoming) {
  if (!base) return incoming ? JSON.parse(JSON.stringify(incoming)) : null;
  if (!incoming) return JSON.parse(JSON.stringify(base));

  // Se uno dei due salvataggi è chiaramente più recente come data attiva, parte da quello come base
  const incomingIsNewer = (incoming.lastActiveDate || "") > (base.lastActiveDate || "");
  const primary = incomingIsNewer ? incoming : base;
  const secondary = incomingIsNewer ? base : incoming;

  const out = JSON.parse(JSON.stringify(primary));

  out.character = {
    ...(secondary.character || {}),
    ...(primary.character || {})
  };

  out.character.name = primary.character?.name || secondary.character?.name || "Avventuriero";
  out.character.gender = primary.character?.gender || secondary.character?.gender || "male";
  out.character.charClass = primary.character?.charClass || secondary.character?.charClass || "Guerriero";
  out.character.difficulty = primary.character?.difficulty || secondary.character?.difficulty || "Normale";
  out.character.goal = primary.character?.goal || secondary.character?.goal || "goal_strong";
  out.character.lang = primary.character?.lang || secondary.character?.lang || "it";
  out.character.timezone = primary.character?.timezone || secondary.character?.timezone || "Europe/Rome";

  out.character.level = Number(primary.character?.level ?? secondary.character?.level) || 1;
  out.character.xp = Number(primary.character?.xp ?? secondary.character?.xp) || 0;
  out.character.coins = Number(primary.character?.coins ?? secondary.character?.coins) || 0;
  out.character.unspentStatPoints = Number(primary.character?.unspentStatPoints ?? secondary.character?.unspentStatPoints) || 0;

  out.stats = out.stats || {};
  Object.keys(STAT_ICONS).forEach((k) => {
    out.stats[k] = clampStat(primary.stats?.[k] ?? secondary.stats?.[k]);
  });

  out.statXp = {
    forza: 0,
    intelligenza: 0,
    disciplina: 0,
    salute: 0,
    energia: 0,
    ...(secondary.statXp || {}),
    ...(primary.statXp || {})
  };

  out.streak = {
    count: 1,
    freezeCount: 0,
    unlockedMilestones: [],
    equippedHonorific: null,
    ...(secondary.streak || {}),
    ...(primary.streak || {})
  };
  out.streak.freezeCount = Math.min(MAX_FREEZE_SHIELDS, Number(out.streak.freezeCount) || 0);
  out.streak.unlockedMilestones = Array.from(
    new Set([...(secondary.streak?.unlockedMilestones || []), ...(primary.streak?.unlockedMilestones || [])])
  );

  out.preferences = {
    soundEnabled: true,
    activeTheme: "default",
    ...(secondary.preferences || {}),
    ...(primary.preferences || {})
  };

  out.completedTodayMap = {
    ...(secondary.completedTodayMap || {}),
    ...(primary.completedTodayMap || {})
  };
  const allDates = new Set([
    ...Object.keys(secondary.completedTodayMap || {}),
    ...Object.keys(primary.completedTodayMap || {})
  ]);
  allDates.forEach((dKey) => {
    out.completedTodayMap[dKey] = {
      ...(secondary.completedTodayMap?.[dKey] || {}),
      ...(primary.completedTodayMap?.[dKey] || {})
    };
  });

  const activeDate = out.lastActiveDate || getLocalDateKey(out.character.timezone);
  const pQuests = Array.isArray(primary.quests) ? primary.quests : [];
  const sQuests = Array.isArray(secondary.quests) ? secondary.quests : [];
  const questById = new Map();

  sQuests.forEach((q) => {
    if (q && q.id != null) questById.set(q.id, { ...q });
  });
  pQuests.forEach((q) => {
    if (!q || q.id == null) return;
    const prev = questById.get(q.id);
    questById.set(q.id, { ...(prev || {}), ...q });
  });

  if (questById.size > 0) {
    out.quests = Array.from(questById.values()).map((q) => ({
      ...q,
      completed: Boolean(out.completedTodayMap?.[activeDate]?.[`main_${q.id}`] ?? q.completed)
    }));
  }

  const pDs = primary.dailySlots || {};
  const sDs = secondary.dailySlots || {};
  const activeDayMap = out.completedTodayMap?.[activeDate] || {};
  out.dailySlots = {
    side1Id: pDs.side1Id || sDs.side1Id || SECONDARY_QUEST_OPTIONS[0].id,
    side1Completed: Boolean(activeDayMap.side1 ?? pDs.side1Completed ?? sDs.side1Completed ?? false),
    side2Id: pDs.side2Id || sDs.side2Id || SECONDARY_QUEST_OPTIONS[1].id,
    side2Completed: Boolean(activeDayMap.side2 ?? pDs.side2Completed ?? sDs.side2Completed ?? false),
    hardId: pDs.hardId || sDs.hardId || HARD_QUEST_OPTIONS[0].id,
    hardCompleted: Boolean(activeDayMap.hard1 ?? pDs.hardCompleted ?? sDs.hardCompleted ?? false)
  };

  const logMap = new Map();
  [...(primary.completedQuestLog || []), ...(secondary.completedQuestLog || [])].forEach((entry) => {
    if (!entry) return;
    const key = entry.uid || `${entry.date}_${entry.slotKey}_${entry.title}`;
    if (!logMap.has(key)) {
      logMap.set(key, { ...entry, uid: key });
    }
  });
  out.completedQuestLog = Array.from(logMap.values()).slice(0, 250);

  out.ownedGear = Array.from(new Set([...(primary.ownedGear || []), ...(secondary.ownedGear || [])]));
  out.equippedGear = Array.isArray(primary.equippedGear)
    ? [...primary.equippedGear]
    : [...(secondary.equippedGear || [])];
  out.history = Array.from(new Set([...(primary.history || []), ...(secondary.history || [])]));

  out.challengeTracker = {
    ...(secondary.challengeTracker || {}),
    ...(primary.challengeTracker || {})
  };

  out.lastDailyBonusDate = primary.lastDailyBonusDate || secondary.lastDailyBonusDate || activeDate;
  out.lastActiveDate = activeDate;

  return out;
}

function loadAndMigrateSave() {
  const mainSave = parseSaveSafe(STORAGE_KEY);
  const mirrorSave = parseSaveSafe(LATEST_MIRROR_KEY);

  let currentBest = null;
  if (mainSave && mirrorSave) {
    currentBest = compareSaveProgress(mirrorSave, mainSave) > 0 ? mirrorSave : mainSave;
  } else {
    currentBest = mainSave || mirrorSave;
  }

  // Se esiste già un salvataggio attivo principale/mirror, usiamo quello come base primaria
  // e integriamo solo eventuali dati mancanti da chiavi legacy più vecchie senza sovrascrivere lo stato corrente.
  if (currentBest) {
    let result = JSON.parse(JSON.stringify(currentBest));
    const legacyCandidates = [STORAGE_KEY, LATEST_MIRROR_KEY, ...LEGACY_KEYS]
      .filter((k) => k !== STORAGE_KEY && k !== LATEST_MIRROR_KEY)
      .map(parseSaveSafe)
      .filter(Boolean);

    for (const oldSave of legacyCandidates) {
      if ((oldSave.lastActiveDate || "") <= (result.lastActiveDate || "")) {
        if (!result.completedQuestLog?.length && oldSave.completedQuestLog?.length) {
          result.completedQuestLog = oldSave.completedQuestLog;
        }
        if (!result.ownedGear?.length && oldSave.ownedGear?.length) {
          result.ownedGear = oldSave.ownedGear;
        }
        if (!result.history?.length && oldSave.history?.length) {
          result.history = oldSave.history;
        }
      } else {
        result = mergeTwoStates(result, oldSave);
      }
    }
    return result;
  }

  // Nessun salvataggio v2.1 / latest: cerca tra le chiavi legacy
  let mergedLegacy = null;
  for (const key of LEGACY_KEYS) {
    const parsed = parseSaveSafe(key);
    if (parsed) {
      mergedLegacy = mergeTwoStates(mergedLegacy, parsed);
    }
  }
  return mergedLegacy;
}

function ensureStateStructure() {
  if (!state.character.gender) {
    state.character.gender = "male";
  }
  if (!Array.isArray(state.ownedGear)) {
    state.ownedGear = [];
  }
  if (!Array.isArray(state.equippedGear)) {
    state.equippedGear = [];
  }
  if (!state.preferences) {
    state.preferences = { soundEnabled: true, activeTheme: "default" };
  }
  if (typeof state.preferences.soundEnabled !== "boolean") {
    state.preferences.soundEnabled = true;
  }
  if (!state.preferences.activeTheme) {
    state.preferences.activeTheme = "default";
  }
  if (!state.statXp) {
    state.statXp = { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 };
  }

  const lang = state.character.lang || "it";
  const tz = state?.character?.timezone || "Europe/Rome";
  const realTodayKey = getLocalDateKey(tz);
  const isNewDay = Boolean(state.lastActiveDate && state.lastActiveDate !== realTodayKey);
  const weekKey = getWeekKey(realTodayKey);
  const monthKey = getMonthKey(realTodayKey);

  if (!state.lastActiveDate) {
    state.lastActiveDate = realTodayKey;
  }
  if (!state.lastDailyBonusDate) {
    state.lastDailyBonusDate = realTodayKey;
  }

  if (!state.completedTodayMap || typeof state.completedTodayMap !== "object") {
    state.completedTodayMap = {};
  }
  if (isNewDay || !state.completedTodayMap[realTodayKey] || typeof state.completedTodayMap[realTodayKey] !== "object") {
    state.completedTodayMap[realTodayKey] = {};
  }
  const dayMap = state.completedTodayMap[realTodayKey];

  const defaultMains = getDefaultMainQuests(lang);
  if (!Array.isArray(state.quests) || state.quests.length === 0) {
    state.quests = defaultMains;
  }

  state.quests = state.quests.map((q) => {
    const key = `main_${q.id}`;
    const isDone = isNewDay ? false : Boolean(dayMap[key] ?? q.completed);
    q.completed = isDone;
    if (isDone) dayMap[key] = true;
    return q;
  });

  if (!state.dailySlots) {
    state.dailySlots = {
      side1Id: SECONDARY_QUEST_OPTIONS[0].id,
      side1Completed: false,
      side2Id: SECONDARY_QUEST_OPTIONS[1].id,
      side2Completed: false,
      hardId: HARD_QUEST_OPTIONS[0].id,
      hardCompleted: false
    };
  } else {
    state.dailySlots.side1Id = state.dailySlots.side1Id || SECONDARY_QUEST_OPTIONS[0].id;
    state.dailySlots.side2Id = state.dailySlots.side2Id || SECONDARY_QUEST_OPTIONS[1].id;
    state.dailySlots.hardId = state.dailySlots.hardId || HARD_QUEST_OPTIONS[0].id;

    state.dailySlots.side1Completed = isNewDay ? false : Boolean(dayMap.side1 ?? state.dailySlots.side1Completed);
    state.dailySlots.side2Completed = isNewDay ? false : Boolean(dayMap.side2 ?? state.dailySlots.side2Completed);
    state.dailySlots.hardCompleted = isNewDay ? false : Boolean(dayMap.hard1 ?? state.dailySlots.hardCompleted);

    if (state.dailySlots.side1Completed) dayMap.side1 = true;
    if (state.dailySlots.side2Completed) dayMap.side2 = true;
    if (state.dailySlots.hardCompleted) dayMap.hard1 = true;
  }

  if (!Array.isArray(state.completedQuestLog)) {
    state.completedQuestLog = [];
  }

  if (!state.streak) {
    state.streak = {
      count: 1,
      freezeCount: 0,
      unlockedMilestones: [],
      equippedHonorific: null
    };
  }
  if (typeof state.streak.freezeCount !== "number") {
    state.streak.freezeCount = 0;
  }
  if (!Array.isArray(state.streak.unlockedMilestones)) {
    state.streak.unlockedMilestones = [];
  }
  if (typeof state.hasSeenTutorial !== "boolean") {
    state.hasSeenTutorial = false;
  }
  if (!state.quizState) {
    state.quizState = {
      answeredDate: null,
      selectedIndex: null,
      isCorrect: null
    };
  }
  if (!state.challengeTracker) {
    state.challengeTracker = {
      weekKey,
      weeklyQuestsCompleted: 0,
      weeklyFullDayKeys: [],
      weeklyFullDays: 0,
      weeklyActiveDays: 1,
      claimedWeeklyIds: [],
      monthKey,
      monthlyQuestsCompleted: 0,
      monthlyActiveDays: 1,
      claimedMonthlyIds: []
    };
  }
  if (!Array.isArray(state.challengeTracker.weeklyFullDayKeys)) {
    state.challengeTracker.weeklyFullDayKeys = [];
  }
  if (!Array.isArray(state.challengeTracker.claimedWeeklyIds)) {
    state.challengeTracker.claimedWeeklyIds = [];
  }
  if (!Array.isArray(state.challengeTracker.claimedMonthlyIds)) {
    state.challengeTracker.claimedMonthlyIds = [];
  }
  if (!Array.isArray(state.history)) {
    state.history = [];
  }
  if (state.stats) {
    Object.keys(STAT_ICONS).forEach((k) => {
      state.stats[k] = clampStat(state.stats[k]);
    });
  }
}

function logQuestCompletion(slotKey, title, xp, stat) {
  const tz = state.character.timezone || "Europe/Rome";
  const dateKey = getLocalDateKey(tz);
  const uid = `${dateKey}_${slotKey}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  state.completedQuestLog.unshift({
    uid,
    slotKey,
    date: dateKey,
    title,
    xp,
    coins: calculateCoinsForXp(xp),
    stat: stat || "disciplina"
  });
  if (state.completedQuestLog.length > 250) {
    state.completedQuestLog.length = 250;
  }
}

function unlogQuestCompletion(slotKey) {
  const tz = state.character.timezone || "Europe/Rome";
  const dateKey = getLocalDateKey(tz);
  const idx = state.completedQuestLog.findIndex(
    (item) => item.date === dateKey && item.slotKey === slotKey
  );
  if (idx !== -1) {
    state.completedQuestLog.splice(idx, 1);
  }
}

function revertQuestReward(xpAmount, coinsAmount, statKey = null) {
  const xpPerLevel = getXpNeeded(state.character.difficulty);
  let remainingXpToRemove = Number(xpAmount) || 0;

  if (statKey && state.statXp) {
    let curStatXp = (state.statXp[statKey] || 0) - remainingXpToRemove;
    while (curStatXp < 0 && state.stats[statKey] > 1) {
      curStatXp += 50;
      state.stats[statKey] = clampStat(state.stats[statKey] - 1);
    }
    state.statXp[statKey] = Math.max(0, curStatXp);
  }

  while (remainingXpToRemove > 0) {
    if (state.character.xp >= remainingXpToRemove) {
      state.character.xp -= remainingXpToRemove;
      remainingXpToRemove = 0;
    } else {
      remainingXpToRemove -= (state.character.xp + 1);
      if (state.character.level > 1) {
        state.character.level -= 1;
        state.character.unspentStatPoints = Math.max(0, (state.character.unspentStatPoints || 0) - 1);
        state.character.xp = xpPerLevel - 1;
      } else {
        state.character.xp = 0;
        remainingXpToRemove = 0;
      }
    }
  }

  state.character.coins = Math.max(0, (state.character.coins || 0) - (Number(coinsAmount) || 0));
}

function syncChallengePeriods(todayKey) {
  ensureStateStructure();
  const ct = state.challengeTracker;
  const currentWeek = getWeekKey(todayKey);
  const currentMonth = getMonthKey(todayKey);

  if (ct.weekKey !== currentWeek) {
    ct.weekKey = currentWeek;
    ct.weeklyQuestsCompleted = 0;
    ct.weeklyFullDayKeys = [];
    ct.weeklyFullDays = 0;
    ct.weeklyActiveDays = 1;
    ct.claimedWeeklyIds = [];
  }

  if (ct.monthKey !== currentMonth) {
    ct.monthKey = currentMonth;
    ct.monthlyQuestsCompleted = 0;
    ct.monthlyActiveDays = 1;
    ct.claimedMonthlyIds = [];
  }
}

function getCompletedDailyQuestsCount() {
  const mainDone = (state.quests || []).filter((q) => q.completed).length;
  const ds = state.dailySlots || {};
  const extraDone =
    (ds.side1Completed ? 1 : 0) +
    (ds.side2Completed ? 1 : 0) +
    (ds.hardCompleted ? 1 : 0);
  return mainDone + extraDone;
}

function getTotalDailyQuestsCount() {
  return Math.max(1, (state.quests || []).length + 3);
}

function buildAutomaticChallenges(lang) {
  ensureStateStructure();
  const ct = state.challengeTracker;
  const isEn = lang === "en";
  const streakDays = state.streak?.count || 1;
  const fullDayTarget = Math.min(getTotalDailyQuestsCount(), 6);

  const weekly = [
    {
      id: "w1",
      title: isEn ? "Complete 15 daily quests this week" : "Completa 15 missioni giornaliere in settimana",
      current: Math.min(15, ct.weeklyQuestsCompleted),
      target: 15,
      xp: 90,
      stat: "disciplina"
    },
    {
      id: "w2",
      title: isEn ? "Keep consistency for 5 days in a row" : "Mantieni la costanza per 5 giorni di fila",
      current: Math.min(5, streakDays),
      target: 5,
      xp: 80,
      stat: "energia"
    },
    {
      id: "w3",
      title: isEn ? `Complete ${fullDayTarget} quests in a single day (3 days)` : `Completa ${fullDayTarget} missioni in un giorno (3 giorni)`,
      current: Math.min(3, ct.weeklyFullDays),
      target: 3,
      xp: 110,
      stat: "forza"
    },
    {
      id: "w4",
      title: isEn ? "Stay active across 5 days this week" : "Resta attivo in 5 giorni questa settimana",
      current: Math.min(5, ct.weeklyActiveDays),
      target: 5,
      xp: 75,
      stat: "salute"
    }
  ];

  const monthly = [
    {
      id: "m1",
      title: isEn ? "Complete 50 daily quests this month" : "Completa 50 missioni giornaliere questo mese",
      current: Math.min(50, ct.monthlyQuestsCompleted),
      target: 50,
      xp: 220,
      stat: "disciplina"
    },
    {
      id: "m2",
      title: isEn ? "Stay active for 18 days this month" : "Resta attivo per 18 giorni questo mese",
      current: Math.min(18, ct.monthlyActiveDays),
      target: 18,
      xp: 240,
      stat: "intelligenza"
    }
  ];

  return { weekly, monthly };
}

function evaluateAutomaticChallengeRewards() {
  if (!state || !state.character) return;
  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const ct = state.challengeTracker;
  const { weekly, monthly } = buildAutomaticChallenges(lang);
  let awardedAny = false;

  weekly.forEach((ch) => {
    const claimKey = `${ct.weekKey}_${ch.id}`;
    if (ch.current >= ch.target && !ct.claimedWeeklyIds.includes(claimKey)) {
      ct.claimedWeeklyIds.push(claimKey);
      awardedAny = true;
      addXpAndCoins(ch.xp, ch.stat, false);
      playSfx("victory");
      showToast(dict.toast_challenge_done.replace("{title}", ch.title).replace("{xp}", ch.xp));
    }
  });

  monthly.forEach((ch) => {
    const claimKey = `${ct.monthKey}_${ch.id}`;
    if (ch.current >= ch.target && !ct.claimedMonthlyIds.includes(claimKey)) {
      ct.claimedMonthlyIds.push(claimKey);
      awardedAny = true;
      addXpAndCoins(ch.xp, ch.stat, false);
      playSfx("victory");
      showToast(dict.toast_challenge_done.replace("{title}", ch.title).replace("{xp}", ch.xp));
    }
  });

  if (awardedAny) {
    saveState();
  }
}

function recordQuestProgressChange(delta) {
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  syncChallengePeriods(todayKey);

  const ct = state.challengeTracker;
  ct.weeklyQuestsCompleted = Math.max(0, ct.weeklyQuestsCompleted + delta);
  ct.monthlyQuestsCompleted = Math.max(0, ct.monthlyQuestsCompleted + delta);

  const completedToday = getCompletedDailyQuestsCount();
  const fullDayTarget = Math.min(getTotalDailyQuestsCount(), 6);
  if (delta > 0 && completedToday >= fullDayTarget && !ct.weeklyFullDayKeys.includes(todayKey)) {
    ct.weeklyFullDayKeys.push(todayKey);
    ct.weeklyFullDays = ct.weeklyFullDayKeys.length;
  }

  evaluateAutomaticChallengeRewards();
}

function checkNewMilestones(previousStreak, currentStreak) {
  STREAK_MILESTONES.forEach((m) => {
    const alreadyUnlocked = state.streak.unlockedMilestones.includes(m.days);
    if (!alreadyUnlocked && previousStreak < m.days && currentStreak >= m.days) {
      state.streak.unlockedMilestones.push(m.days);
      state.streak.equippedHonorific = m.days;
      state.streak.freezeCount = Math.min(MAX_FREEZE_SHIELDS, (state.streak.freezeCount || 0) + 1);
      pendingMilestones.push(m);
    }
  });
  if (pendingMilestones.length > 0) {
    processNextMilestoneModal();
  }
}

function processNextMilestoneModal() {
  if (pendingMilestones.length === 0) return;
  const m = pendingMilestones.shift();
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  const honorName = lang === "en" ? m.en : m.it;

  playSfx("levelup");
  document.getElementById("milestone-emblem").textContent = m.emblem;
  document.getElementById("milestone-days").textContent =
    lang === "en" ? `${m.days}-DAY STREAK` : `SERIE DI ${m.days} GIORNI`;
  document.getElementById("milestone-heading").textContent = dict.milestone_heading;
  document.getElementById("milestone-desc").textContent = dict.milestone_desc;
  document.getElementById("milestone-honor-name").textContent = `${m.emblem} «${honorName}»`;
  document.getElementById("btn-close-milestone").textContent = dict.milestone_btn;
  document.getElementById("milestone-modal").classList.remove("hidden");
}

function resetDailyQuizState(dateKey) {
  state.quizState = {
    answeredDate: null,
    selectedIndex: null,
    isCorrect: null,
    dateKey
  };
}

function checkAutomaticDayRollover(notify = true) {
  if (!state || !state.character) return;
  ensureStateStructure();

  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);

  if (!state.lastActiveDate) {
    state.lastActiveDate = todayKey;
    state.lastDailyBonusDate = todayKey;
    syncChallengePeriods(todayKey);
    saveState();
    return;
  }

  if (state.lastActiveDate !== todayKey) {
    const dayGap = Math.max(1, diffDaysBetweenKeys(state.lastActiveDate, todayKey));
    const prevStreak = state.streak.count || 0;
    let savedByFreeze = false;

    if (dayGap === 1) {
      state.streak.count = prevStreak + 1;
    } else if (dayGap === 2 && (state.streak.freezeCount || 0) > 0) {
      state.streak.freezeCount -= 1;
      state.streak.count = prevStreak + 1;
      savedByFreeze = true;
    } else {
      state.streak.count = 1;
    }

    state.lastActiveDate = todayKey;
    syncChallengePeriods(todayKey);

    state.challengeTracker.weeklyActiveDays = Math.min(7, (state.challengeTracker.weeklyActiveDays || 1) + 1);
    state.challengeTracker.monthlyActiveDays = Math.min(31, (state.challengeTracker.monthlyActiveDays || 1) + 1);

    state.completedTodayMap[todayKey] = {};
    state.quests.forEach((q) => (q.completed = false));
    state.dailySlots.side1Completed = false;
    state.dailySlots.side2Completed = false;
    state.dailySlots.hardCompleted = false;
    resetDailyQuizState(todayKey);

    if (state.lastDailyBonusDate !== todayKey) {
      state.lastDailyBonusDate = todayKey;
      addXpAndCoins(DAILY_LOGIN_XP, "disciplina", false);
    }

    checkNewMilestones(prevStreak, state.streak.count);
    evaluateAutomaticChallengeRewards();

    saveState();
    renderAll();

    if (notify) {
      const lang = state.character.lang || "it";
      const dict = I18N[lang];
      if (savedByFreeze) {
        showToast(dict.toast_freeze_saved.replace("{streak}", state.streak.count));
      } else {
        const msg = dict.toast_daily_bonus
          .replace("{xp}", DAILY_LOGIN_XP)
          .replace("{streak}", state.streak.count);
        showToast(msg);
      }
    }
  }
}

function startLiveClock() {
  if (clockInterval) clearInterval(clockInterval);

  const updateClock = () => {
    if (!state || !state.character) return;
    const tz = state.character.timezone || "Europe/Rome";
    const lang = state.character.lang || "it";
    const locale = lang === "en" ? "en-US" : "it-IT";
    const now = new Date();

    const dateStr = new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(now);

    const timeStr = new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(now);

    const tzObj = TIMEZONES.find((t) => t.id === tz);
    const countryLabel = tzObj ? tzObj.label.split(" ")[0] : "🌍";

    document.getElementById("live-date").textContent = `📅 ${dateStr}`;
    document.getElementById("live-time").textContent = `${countryLabel} ${timeStr}`;

    const nowMs = Date.now();
    if (nowMs - lastRolloverCheckMs >= 30000) {
      lastRolloverCheckMs = nowMs;
      checkAutomaticDayRollover(true);
    }
  };

  updateClock();
  clockInterval = setInterval(updateClock, 1000);
}

// --- PERSONAGGIO & GADGET ---
function renderHeroAvatar() {
  const container = document.getElementById("hero-avatar-container");
  if (!container || !state) return;

  ensureStateStructure();
  const s = state.stats;
  const charClass = state.character.charClass || "Guerriero";
  const gender = state.character.gender === "female" ? "female" : "male";
  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const equipped = new Set(state.equippedGear);

  document.getElementById("hero-gender-badge").textContent =
    gender === "female" ? dict.stage_hero_female : dict.stage_hero_male;

  const totalPower =
    clampStat(s.forza) +
    clampStat(s.intelligenza) +
    clampStat(s.disciplina) +
    clampStat(s.salute) +
    clampStat(s.energia);
  document.getElementById("display-total-power").textContent = `${totalPower} / 500`;

  let rankIdx = 0;
  if (totalPower >= 350) rankIdx = 4;
  else if (totalPower >= 220) rankIdx = 3;
  else if (totalPower >= 110) rankIdx = 2;
  else if (totalPower >= 35) rankIdx = 1;
  document.getElementById("hero-gear-rank").textContent = dict.gear_ranks[rankIdx];

  const strLvl = s.forza >= 65 ? 3 : s.forza >= 30 ? 2 : s.forza >= 10 ? 1 : 0;
  const intLvl = s.intelligenza >= 65 ? 3 : s.intelligenza >= 30 ? 2 : s.intelligenza >= 10 ? 1 : 0;
  const disLvl = s.disciplina >= 65 ? 3 : s.disciplina >= 30 ? 2 : s.disciplina >= 10 ? 1 : 0;
  const salLvl = s.salute >= 65 ? 3 : s.salute >= 30 ? 2 : s.salute >= 10 ? 1 : 0;
  const eneLvl = s.energia >= 65 ? 3 : s.energia >= 30 ? 2 : s.energia >= 10 ? 1 : 0;

  const classThemes = {
    Guerriero: {
      tunicLight: "#2b3648",
      tunicMid: "#161d29",
      tunicDark: "#090d14",
      trim: "#eab308",
      gem: "#ef4444"
    },
    Mago: {
      tunicLight: "#471b82",
      tunicMid: "#240d47",
      tunicDark: "#0e041f",
      trim: "#38bdf8",
      gem: "#c084fc"
    },
    Assassino: {
      tunicLight: "#27272a",
      tunicMid: "#141417",
      tunicDark: "#070709",
      trim: "#10b981",
      gem: "#2dd4bf"
    },
    Paladino: {
      tunicLight: "#4d3c24",
      tunicMid: "#291f12",
      tunicDark: "#120d07",
      trim: "#fbbf24",
      gem: "#fef08a"
    },
    Avventuriero: {
      tunicLight: "#1b4f3e",
      tunicMid: "#0e2b22",
      tunicDark: "#06140f",
      trim: "#fb923c",
      gem: "#38bdf8"
    }
  };
  const theme = classThemes[charClass] || classThemes.Guerriero;

  const shoulderHalf =
    gender === "male"
      ? 34 + Math.round((clampStat(s.forza) / 100) * 9)
      : 27 + Math.round((clampStat(s.forza) / 100) * 6);
  const waistHalf = gender === "male" ? 22 : 18.5;
  const hipHalf = gender === "male" ? 24 : 26;

  const leftShX = 110 - shoulderHalf;
  const rightShX = 110 + shoulderHalf;
  const leftWaX = 110 - waistHalf;
  const rightWaX = 110 + waistHalf;
  const leftHipX = 110 - hipHalf;
  const rightHipX = 110 + hipHalf;

  const armorStroke = disLvl >= 2 ? "#f59e0b" : disLvl === 1 ? "#94a3b8" : "#475569";
  const pedestalGlowOpacity = (0.32 + (clampStat(s.salute) / 100) * 0.6).toFixed(2);
  const pedestalColor = salLvl >= 2 ? "#10b981" : "#6366f1";

  const hasCape = equipped.has("cape");
  const capeColors = hasCape
    ? { light: "#b91c1c", mid: "#7f1d1d", dark: "#3b0707", border: "#fbbf24" }
    : { light: theme.tunicLight, mid: theme.tunicMid, dark: theme.tunicDark, border: theme.trim };

  const cloakSvg =
    hasCape || rankIdx >= 1
      ? `
    <g>
      <path d="M${leftShX + 2},82 C${leftShX - 13},126 ${leftShX - 18},168 ${leftShX - 9},204 L${rightShX + 9},204 C${rightShX + 18},168 ${rightShX + 13},126 ${rightShX - 2},82 Z"
            fill="url(#capeGrad)" stroke="${capeColors.border}" stroke-width="${hasCape ? "2.1" : "1.3"}"/>
      <path d="M${leftShX + 4},85 C${leftShX - 10},127 ${leftShX - 14},167 ${leftShX - 6},201"
            fill="none" stroke="rgba(255,228,181,0.22)" stroke-width="1.3"/>
      <path d="M110,84 L102,200 M110,84 L118,200" stroke="rgba(0,0,0,0.48)" stroke-width="1.6"/>
      <path d="M${leftShX + 5},106 C${leftShX - 3},138 ${leftShX - 4},169 ${leftShX - 2},198"
            fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"/>
      <path d="M${rightShX - 5},106 C${rightShX + 3},138 ${rightShX + 4},169 ${rightShX + 2},198"
            fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"/>
      <path d="M${leftShX - 8},199 Q110,206 ${rightShX + 8},199" fill="none" stroke="${capeColors.border}" stroke-width="1.5" opacity="0.7"/>
      ${
        hasCape
          ? `
        <ellipse cx="110" cy="83" rx="13" ry="5.6" fill="url(#goldMetal)" stroke="#78350f" stroke-width="1.3"/>
        <circle cx="110" cy="83" r="2.4" fill="#ef4444"/>
      `
          : ""
      }
    </g>
  `
      : "";

  const hairSvg =
    gender === "female"
      ? `
      <g>
        <path d="M90,52 C89,24 131,24 130,52 C136,76 138,104 130,118 C126,120 123,116 124,108 C126,88 124,65 120,55 C113,46 107,46 100,55 C96,65 94,88 96,108 C97,116 94,120 90,118 C82,104 84,76 90,52 Z"
              fill="url(#hairGrad)" stroke="#140d09" stroke-width="1.3"/>
        <path d="M94,44 C103,35 117,35 126,44" fill="none" stroke="rgba(255,245,235,0.28)" stroke-width="2" stroke-linecap="round"/>
        <path d="M95,56 C94,76 94,95 96,112" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.2"/>
        <path d="M125,56 C126,76 126,95 124,112" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      </g>
    `
      : `
      <g>
        <path d="M92,50 C92,28 128,28 128,50 C125,39 116,36 110,41 C104,36 95,39 92,50 Z"
              fill="url(#hairGrad)" stroke="#140d09" stroke-width="1.3"/>
        <path d="M96,43 C104,36 116,36 124,43" fill="none" stroke="rgba(255,245,235,0.25)" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M101,35 L103,44 M110,34 L110,43 M119,35 L117,44" stroke="rgba(0,0,0,0.32)" stroke-width="1.15"/>
        <path d="M97,61 Q110,69 123,61 Q120,68 110,69.5 Q100,68 97,61 Z" fill="rgba(35,22,16,0.36)"/>
      </g>
    `;

  const hoodSvg = equipped.has("hood")
    ? `
    <g>
      <path d="M85,57 C84,21 136,21 135,57 C135,68 129,74 123,74 C126,56 122,36 110,36 C98,36 94,56 97,74 C91,74 85,68 85,57 Z"
            fill="#141923" stroke="#94a3b8" stroke-width="1.7"/>
      <path d="M96,72 C94,55 98,38 110,38 C122,38 126,55 124,72" fill="none" stroke="#05070c" stroke-width="2.4"/>
      <path d="M88,45 C95,31 125,31 132,45" fill="none" stroke="rgba(226,232,240,0.25)" stroke-width="1.3"/>
    </g>
  `
    : "";

  const visorSvg = equipped.has("visor")
    ? `
    <g filter="url(#cyanGlow)">
      <path d="M94.5,50.5 L125.5,50.5 L123.5,59 L112.5,57.5 L110,55.2 L107.5,57.5 L96.5,59 Z"
            fill="url(#visorLensGrad)" stroke="#7dd3fc" stroke-width="1.5"/>
      <line x1="98" y1="53" x2="106.5" y2="53" stroke="#ffffff" stroke-width="1.35" stroke-linecap="round" opacity="0.9"/>
      <line x1="113.5" y1="53" x2="122" y2="53" stroke="#ffffff" stroke-width="1.35" stroke-linecap="round" opacity="0.9"/>
      <circle cx="110" cy="54.2" r="1.35" fill="#e0f2fe"/>
    </g>
  `
    : "";

  const crownSvg =
    equipped.has("crown") || rankIdx >= 3
      ? `
    <g filter="url(#goldGlow)">
      <path d="M93.5,35 L97.5,22.5 L105,31.5 L110,19.5 L115,31.5 L122.5,22.5 L126.5,35 Z"
            fill="url(#goldMetal)" stroke="#78350f" stroke-width="1.3"/>
      <rect x="94.5" y="32" width="31" height="3.2" rx="1" fill="rgba(120,53,15,0.45)"/>
      <circle cx="110" cy="30.5" r="2.4" fill="#38bdf8"/>
      <circle cx="101.5" cy="31.5" r="1.75" fill="#ef4444"/>
      <circle cx="118.5" cy="31.5" r="1.75" fill="#10b981"/>
    </g>
  `
      : "";

  const amuletSvg = equipped.has("amulet")
    ? `
    <g filter="url(#goldGlow)">
      <path d="M97.5,81 Q110,99.5 122.5,81" fill="none" stroke="url(#goldMetal)" stroke-width="1.85"/>
      <polygon points="110,89 116.8,96.2 110,104.5 103.2,96.2" fill="url(#goldMetal)" stroke="#78350f" stroke-width="1.3"/>
      <circle cx="110" cy="96.8" r="3.1" fill="#38bdf8"/>
      <circle cx="109.1" cy="95.8" r="1.1" fill="#ffffff"/>
    </g>
  `
    : "";

  const hasGauntlets = equipped.has("gauntlets") || strLvl >= 2;
  const gloveFill = hasGauntlets ? "url(#steelGrad)" : "url(#skinGrad)";
  const gauntletDetailSvg = hasGauntlets
    ? `
    <line x1="${leftWaX - 20}" y1="136" x2="${leftWaX - 12}" y2="136" stroke="#f8fafc" stroke-width="1.15"/>
    <line x1="${rightWaX + 12}" y1="136" x2="${rightWaX + 20}" y2="136" stroke="#f8fafc" stroke-width="1.15"/>
    <rect x="${leftWaX - 21}" y="129.5" width="10" height="3.2" rx="1" fill="url(#goldMetal)"/>
    <rect x="${rightWaX + 11}" y="129.5" width="10" height="3.2" rx="1" fill="url(#goldMetal)"/>
  `
    : "";

  const hasFlameBlade = equipped.has("flame_blade");
  const bladeLen = 78 + strLvl * 13;
  let weaponSvg = "";
  if (hasFlameBlade) {
    weaponSvg = `
      <g filter="url(#flameGlow)">
        <polygon points="165.5,122 174.5,122 170,${122 + bladeLen + 11}" fill="url(#flameBladeGrad)"/>
        <path d="M167,134 Q163,148 167,162 M173,142 Q177,156 173,172" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"/>
        <line x1="170" y1="125" x2="170" y2="${122 + bladeLen}" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M153.5,119 Q170,111.5 186.5,119 L183,124.5 Q170,120 157,124.5 Z" fill="url(#goldMetal)" stroke="#78350f" stroke-width="1.1"/>
        <rect x="167.5" y="106" width="5" height="13" fill="#451a03"/>
        <circle cx="170" cy="104" r="3.4" fill="url(#goldMetal)"/>
      </g>
    `;
  } else if (charClass === "Mago") {
    weaponSvg = `
      <g ${intLvl >= 2 ? `filter="url(#cyanGlow)"` : ""}>
        <line x1="170" y1="58" x2="170" y2="220" stroke="#78350f" stroke-width="5.2" stroke-linecap="round"/>
        <line x1="168.5" y1="62" x2="168.5" y2="216" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
        <path d="M161.5,48 Q170,33 178.5,48" fill="none" stroke="url(#goldMetal)" stroke-width="2.1"/>
        <polygon points="170,37 181.5,55 170,71.5 158.5,55" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/>
        <circle cx="170" cy="55" r="4.1" fill="#fff"/>
      </g>
    `;
  } else {
    weaponSvg = `
      <g ${strLvl >= 2 ? `filter="url(#goldGlow)"` : ""}>
        <polygon points="166.5,123 173.5,123 170,${123 + bladeLen}" fill="url(#steelGrad)"/>
        <line x1="170" y1="126" x2="170" y2="${123 + bladeLen - 8}" stroke="#f8fafc" stroke-width="1.35"/>
        <rect x="156.5" y="119" width="27" height="5.2" rx="2" fill="url(#goldMetal)"/>
        <rect x="167.5" y="106" width="5" height="13" fill="#5c3a21"/>
        <circle cx="170" cy="103.5" r="3.9" fill="url(#goldMetal)"/>
      </g>
    `;
  }

  const hasAegis = equipped.has("aegis_shield");
  let shieldSvg = "";
  if (hasAegis || disLvl >= 1) {
    const sc = hasAegis ? 1.1 : 0.88 + disLvl * 0.08;
    shieldSvg = `
      <g transform="translate(44, 128) scale(${sc})" ${hasAegis ? `filter="url(#goldGlow)"` : ""}>
        <path d="M-16.5,-18.5 L16.5,-18.5 L16.5,5 C16.5,20.5 0,29.5 0,29.5 C0,29.5 -16.5,20.5 -16.5,5 Z"
              fill="url(#steelGrad)" stroke="${hasAegis ? "#fbbf24" : theme.trim}" stroke-width="2.4"/>
        <path d="M-14,-16 L14,-16 L14,4.5 C14,17.5 0,26 0,26" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.1"/>
        <circle cx="-12.5" cy="-14.5" r="1.4" fill="#fde68a"/>
        <circle cx="12.5" cy="-14.5" r="1.4" fill="#fde68a"/>
        <circle cx="-12.5" cy="5" r="1.4" fill="#fde68a"/>
        <circle cx="12.5" cy="5" r="1.4" fill="#fde68a"/>
        <circle cx="0" cy="2" r="8" fill="none" stroke="${hasAegis ? "#fbbf24" : "#94a3b8"}" stroke-width="1.4"/>
        <circle cx="0" cy="2" r="4.2" fill="${hasAegis ? "#38bdf8" : theme.gem}"/>
      </g>
    `;
  }

  const arcaneAuraSvg =
    intLvl >= 1
      ? `
    <g opacity="${0.35 + intLvl * 0.18}">
      <circle cx="110" cy="98" r="${50 + intLvl * 7}" fill="none" stroke="#38bdf8" stroke-width="1.15" stroke-dasharray="6 5"/>
    </g>`
      : "";

  const energySparksSvg =
    eneLvl >= 1
      ? `
    <g stroke="#e879f9" stroke-width="1.85" fill="none" stroke-linecap="round" opacity="${0.45 + eneLvl * 0.18}">
      <polyline points="54,74 62,67 58,64 67,55"/>
      <polyline points="166,74 158,67 162,64 153,55"/>
    </g>`
      : "";

  const pauldronsSvg =
    strLvl >= 1 || disLvl >= 1 || hasCape
      ? `
    <g>
      <path d="M${leftShX + 2},77 Q${leftShX - 17},84 ${leftShX - 13},104 L${leftShX + 5},97 Z"
            fill="url(#steelGrad)" stroke="${armorStroke}" stroke-width="1.85"/>
      <path d="M${rightShX - 2},77 Q${rightShX + 17},84 ${rightShX + 13},104 L${rightShX - 5},97 Z"
            fill="url(#steelGrad)" stroke="${armorStroke}" stroke-width="1.85"/>
      <path d="M${leftShX - 11},89 Q${leftShX - 4},87 ${leftShX + 3},85" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.2"/>
      <path d="M${rightShX + 11},89 Q${rightShX + 4},87 ${rightShX - 3},85" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.2"/>
      <path d="M${leftShX - 12},96 L${leftShX + 4},91 M${rightShX + 12},96 L${rightShX - 4},91" stroke="rgba(0,0,0,0.4)" stroke-width="1.2"/>
    </g>
  `
      : "";

  container.innerHTML = `
    <svg viewBox="0 0 220 272" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${pedestalColor}" stop-opacity="${pedestalGlowOpacity}"/>
          <stop offset="100%" stop-color="${pedestalColor}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="skinGrad" cx="38%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#fae0cd"/>
          <stop offset="62%" stop-color="#dfaa8c"/>
          <stop offset="100%" stop-color="#a86d50"/>
        </radialGradient>
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5c4234"/>
          <stop offset="100%" stop-color="#170f0a"/>
        </linearGradient>
        <linearGradient id="tunicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.tunicLight}"/>
          <stop offset="55%" stop-color="${theme.tunicMid}"/>
          <stop offset="100%" stop-color="${theme.tunicDark}"/>
        </linearGradient>
        <linearGradient id="capeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${capeColors.light}"/>
          <stop offset="50%" stop-color="${capeColors.mid}"/>
          <stop offset="100%" stop-color="${capeColors.dark}"/>
        </linearGradient>
        <linearGradient id="steelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="48%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
        <linearGradient id="goldMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
        <linearGradient id="visorLensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(56, 189, 248, 0.58)"/>
          <stop offset="100%" stop-color="rgba(2, 132, 199, 0.25)"/>
        </linearGradient>
        <linearGradient id="flameBladeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#dc2626"/>
        </linearGradient>
        <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#f59e0b" flood-opacity="0.82"/>
        </filter>
        <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#38bdf8" flood-opacity="0.88"/>
        </filter>
        <filter id="flameGlow" x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow dx="0" dy="0" stdDeviation="4.5" flood-color="#f97316" flood-opacity="0.92"/>
        </filter>
      </defs>

      ${arcaneAuraSvg}
      ${energySparksSvg}

      <ellipse cx="110" cy="238" rx="76" ry="21" fill="url(#pedestalGlow)"/>
      <ellipse cx="110" cy="238" rx="60" ry="14" fill="#0d111b" stroke="url(#goldMetal)" stroke-width="2"/>
      <ellipse cx="110" cy="238" rx="44" ry="9" fill="none" stroke="${pedestalColor}" stroke-width="1.15" stroke-dasharray="4 4"/>

      ${cloakSvg}

      <path d="M92,152 L106,152 L104,202 L90,202 Z" fill="#1b2432" stroke="#334155" stroke-width="1.2"/>
      <path d="M114,152 L128,152 L130,202 L116,202 Z" fill="#1b2432" stroke="#334155" stroke-width="1.2"/>
      <line x1="94" y1="154" x2="92" y2="200" stroke="rgba(255,255,255,0.14)" stroke-width="1.1"/>
      <line x1="116" y1="154" x2="118" y2="200" stroke="rgba(255,255,255,0.14)" stroke-width="1.1"/>
      <line x1="97" y1="176" x2="103" y2="176" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
      <line x1="117" y1="176" x2="123" y2="176" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>

      <path d="M88,198 L106,198 L107,230 L85,230 Z" fill="#111827" stroke="${disLvl >= 2 ? "#eab308" : "#475569"}" stroke-width="1.45"/>
      <path d="M114,198 L132,198 L135,230 L113,230 Z" fill="#111827" stroke="${disLvl >= 2 ? "#eab308" : "#475569"}" stroke-width="1.45"/>
      <path d="M90,201 L104,201" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <path d="M116,201 L130,201" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>

      <path d="M${leftShX},78 Q110,73.5 ${rightShX},78 L${rightWaX},126 L${rightHipX},155 L${leftHipX},155 L${leftWaX},126 Z"
            fill="url(#tunicGrad)" stroke="${armorStroke}" stroke-width="1.85"/>
      <path d="M${leftShX + 2},80 Q110,76 ${rightShX - 2},80" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
      <path d="M98,84 Q110,90 122,84" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.35"/>
      <line x1="110" y1="86" x2="110" y2="141" stroke="rgba(0,0,0,0.35)" stroke-width="1.4"/>
      <path d="M${leftWaX + 4},104 L104,122 M${rightWaX - 4},104 L116,122" stroke="rgba(255,255,255,0.08)" stroke-width="1.1"/>

      <path d="M${leftWaX - 1},142 L${rightWaX + 1},142 L${rightHipX - 1},153 L${leftHipX + 1},153 Z"
            fill="#291d14" stroke="url(#goldMetal)" stroke-width="1.45"/>
      <rect x="104.5" y="141" width="11" height="13" rx="2" fill="url(#goldMetal)"/>
      <circle cx="110" cy="147.5" r="2.2" fill="#451a03"/>

      ${amuletSvg}

      <path d="M${leftShX - 12},82 L${leftShX + 1},82 L${leftWaX - 11},134 L${leftWaX - 21},134 Z"
            fill="url(#tunicGrad)" stroke="#475569" stroke-width="1.25"/>
      <path d="M${rightShX - 1},82 L${rightShX + 12},82 L${rightWaX + 21},134 L${rightWaX + 11},134 Z"
            fill="url(#tunicGrad)" stroke="#475569" stroke-width="1.25"/>
      <line x1="${leftShX - 10}" y1="84" x2="${leftWaX - 19}" y2="132" stroke="rgba(255,255,255,0.18)" stroke-width="1.1"/>
      <line x1="${rightShX + 10}" y1="84" x2="${rightWaX + 19}" y2="132" stroke="rgba(255,255,255,0.18)" stroke-width="1.1"/>

      <circle cx="${leftWaX - 16}" cy="138" r="6.5" fill="${gloveFill}" stroke="#334155" stroke-width="1.25"/>
      <circle cx="${rightWaX + 16}" cy="138" r="6.5" fill="${gloveFill}" stroke="#334155" stroke-width="1.25"/>
      ${gauntletDetailSvg}

      ${pauldronsSvg}
      ${shieldSvg}
      ${weaponSvg}

      <rect x="103.5" y="66" width="13" height="14" rx="4" fill="url(#skinGrad)"/>
      <path d="M104.5,68 L115.5,68 L114,74.5 L106,74.5 Z" fill="rgba(0,0,0,0.25)"/>

      <path d="M93,51 C93,37 127,37 127,51 C127,62 119,70 110,70 C101,70 93,62 93,51 Z"
            fill="url(#skinGrad)" stroke="#8c583e" stroke-width="1.25"/>
      ${hairSvg}
      ${hoodSvg}

      <path d="M99,49.5 Q104,47.2 107,49.5" fill="none" stroke="#2c1d16" stroke-width="1.45" stroke-linecap="round"/>
      <path d="M113,49.5 Q116,47.2 121,49.5" fill="none" stroke="#2c1d16" stroke-width="1.45" stroke-linecap="round"/>
      <ellipse cx="104" cy="53.5" rx="2.4" ry="1.8" fill="#1e293b"/>
      <circle cx="104.6" cy="52.9" r="0.75" fill="#ffffff"/>
      <ellipse cx="116" cy="53.5" rx="2.4" ry="1.8" fill="#1e293b"/>
      <circle cx="116.6" cy="52.9" r="0.75" fill="#ffffff"/>
      <path d="M110,52 L108.5,58.5 L111.5,59" fill="none" stroke="#9b6347" stroke-width="1.25" stroke-linecap="round"/>
      <path d="M106.5,63 Q110,64.8 113.5,63" fill="none" stroke="#8c523b" stroke-width="1.35" stroke-linecap="round"/>
      <path d="M107.5,65.7 Q110,66.6 112.5,65.7" fill="none" stroke="rgba(120,60,40,0.38)" stroke-width="1.05"/>

      ${visorSvg}
      ${crownSvg}
    </svg>
  `;
}

// --- STORICO & GRAFICO MISSIONI FATTE ---
function renderHistoryAndChart() {
  if (!state || !state.character) return;
  ensureStateStructure();

  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  const log = state.completedQuestLog || [];

  document.getElementById("history-tab-subtitle").textContent = dict.history_tab_sub
    .replace("{total}", log.length)
    .replace("{today}", getCompletedDailyQuestsCount());

  const days = [];
  for (let i = -6; i <= 0; i += 1) {
    const dKey = getShiftedDateKey(tz, i);
    const countForDay = log.filter((item) => item.date === dKey).length;
    const shortLbl = dKey.slice(5);
    days.push({ dateKey: dKey, shortLbl, count: countForDay });
  }

  const last7Total = days.reduce((acc, d) => acc + d.count, 0);
  document.getElementById("chart-summary-pill").textContent = dict.chart_total_pill.replace("{total}", last7Total);

  const maxVal = Math.max(4, ...days.map((d) => d.count));
  const chartBox = document.getElementById("quests-chart-container");

  const svgW = 560;
  const svgH = 185;
  const padL = 28;
  const padR = 16;
  const padT = 22;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const stepX = plotW / days.length;
  const barW = Math.min(36, stepX * 0.52);

  const barsSvg = days.map((d, idx) => {
    const h = Math.round((d.count / maxVal) * plotH);
    const x = padL + idx * stepX + (stepX - barW) / 2;
    const y = padT + (plotH - h);
    const isToday = d.dateKey === todayKey;
    const fill = isToday ? "url(#barGoldGrad)" : "url(#barIndigoGrad)";

    return `
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, h)}"
            rx="5" fill="${fill}" stroke="${isToday ? "#fde68a" : "rgba(165,180,252,0.35)"}" stroke-width="1"/>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}"
            text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">${d.count}</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(svgH - 10).toFixed(1)}"
            text-anchor="middle" fill="${isToday ? "#fde68a" : "#94a3b8"}" font-size="10.5" font-weight="${isToday ? "800" : "600"}">${d.shortLbl}</text>
    `;
  }).join("");

  chartBox.innerHTML = `
    <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="barIndigoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#818cf8"/>
          <stop offset="100%" stop-color="#4338ca"/>
        </linearGradient>
        <linearGradient id="barGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fcd34d"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>
      <line x1="${padL}" y1="${padT + plotH}" x2="${svgW - padR}" y2="${padT + plotH}" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
      <line x1="${padL}" y1="${padT}" x2="${svgW - padR}" y2="${padT}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="3 3"/>
      ${barsSvg}
    </svg>
  `;

  const breakdownEl = document.getElementById("stat-completions-grid");
  const countsByStat = { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 };
  log.forEach((item) => {
    if (countsByStat[item.stat] !== undefined) {
      countsByStat[item.stat] += 1;
    }
  });

  breakdownEl.innerHTML = Object.keys(STAT_ICONS).map((key) => `
    <div class="stat-breakdown-chip">
      <span>${STAT_ICONS[key]} ${dict["stat_" + key]}</span>
      <strong class="gold">${countsByStat[key]}</strong>
    </div>
  `).join("");

  const logListEl = document.getElementById("completed-quests-log");
  if (!log.length) {
    logListEl.innerHTML = `<li>${dict.no_completed_log}</li>`;
  } else {
    logListEl.innerHTML = log.slice(0, 60).map((item) => {
      const icon = STAT_ICONS[item.stat] || "⭐";
      const coinPart = item.coins > 0 ? `, +${item.coins} 🪙` : "";
      return `<li><strong>${item.date}</strong> — ${icon} ${item.title} <span class="gold">(+${item.xp} XP${coinPart})</span></li>`;
    }).join("");
  }
}

// --- ARMERIA ACCESSORI, SCUDO FIAMMA & GADGET ---
function updateShopFilterButtons() {
  document.querySelectorAll(".shop-filter-btn").forEach((btn) => {
    const active = btn.dataset.filter === shopFilterMode;
    btn.classList.toggle("active", active);
    btn.classList.toggle("btn-primary", active);
    btn.classList.toggle("btn-secondary", !active);
  });
}

function renderShop() {
  const grid = document.getElementById("shop-list");
  if (!grid || !state) return;

  ensureStateStructure();
  updateShopFilterButtons();

  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const coins = state.character.coins || 0;
  const freezes = state.streak.freezeCount || 0;

  document.getElementById("shop-coins-pill").textContent = `🪙 ${coins} ${dict.shop_coins_word}`;
  document.getElementById("shop-equipped-summary").textContent = dict.shop_equipped_count
    .replace("{equipped}", state.equippedGear.length)
    .replace("{total}", HERO_GEAR_CATALOG.length)
    .replace("{owned}", state.ownedGear.length);

  document.getElementById("freeze-owned-pill").textContent = `${freezes} / ${MAX_FREEZE_SHIELDS}`;
  const buyFreezeBtn = document.getElementById("btn-buy-freeze");
  buyFreezeBtn.textContent = `🪙 ${FREEZE_SHIELD_COST} ${dict.shop_buy}`;
  buyFreezeBtn.disabled = coins < FREEZE_SHIELD_COST || freezes >= MAX_FREEZE_SHIELDS;

  grid.innerHTML = "";

  const visibleItems = shopFilterMode === "equipped"
    ? HERO_GEAR_CATALOG.filter((item) => state.equippedGear.includes(item.id))
    : HERO_GEAR_CATALOG;

  if (!visibleItems.length) {
    grid.innerHTML = `<div class="card"><p class="meta-text">${dict.no_equipped_items}</p></div>`;
  }

  visibleItems.forEach((item) => {
    const info = item[lang] || item.it;
    const isOwned = state.ownedGear.includes(item.id);
    const isEquipped = state.equippedGear.includes(item.id);
    const canAfford = coins >= item.cost;

    const card = document.createElement("div");
    card.className = `gear-card ${isEquipped ? "equipped" : ""}`;

    let actionBtnHtml = "";
    if (!isOwned) {
      actionBtnHtml = `
        <button type="button" class="btn ${canAfford ? "btn-gold" : "btn-secondary"} btn-full btn-gear-buy"
                data-id="${item.id}" ${!canAfford ? "disabled" : ""}>
          ${canAfford ? `🪙 ${dict.shop_buy} (${item.cost})` : dict.shop_not_enough}
        </button>`;
    } else if (isEquipped) {
      actionBtnHtml = `
        <button type="button" class="btn btn-equipped btn-full btn-gear-toggle" data-id="${item.id}">
          ✅ ${dict.shop_unequip}
        </button>`;
    } else {
      actionBtnHtml = `
        <button type="button" class="btn btn-primary btn-full btn-gear-toggle" data-id="${item.id}">
          ⚔️ ${dict.shop_equip}
        </button>`;
    }

    card.innerHTML = `
      <div class="gear-card-top">
        <div class="gear-icon-box">${item.icon}</div>
        <div>
          <div class="gear-title-row">
            <strong>${info.name}</strong>
          </div>
          <div class="gear-slot-tag">${info.slot}</div>
          <p class="gear-desc">${info.desc}</p>
        </div>
      </div>
      <div class="gear-footer">
        <div class="gear-price-line">
          <span class="gold" style="font-weight:800;">🪙 ${item.cost} ${dict.shop_coins_word}</span>
          <span class="item-tags">${isEquipped ? (lang === "en" ? "Equipped" : "Equipaggiato") : isOwned ? (lang === "en" ? "Owned" : "Posseduto") : ""}</span>
        </div>
        ${actionBtnHtml}
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".btn-gear-buy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const gear = HERO_GEAR_CATALOG.find((g) => g.id === id);
      if (!gear || state.ownedGear.includes(id) || state.character.coins < gear.cost) return;

      state.character.coins -= gear.cost;
      state.ownedGear.push(id);
      if (!state.equippedGear.includes(id)) {
        state.equippedGear.push(id);
      }

      const tz = state.character.timezone || "Europe/Rome";
      const dateStr = getLocalDateKey(tz);
      const gearName = (gear[lang] || gear.it).name;
      state.history.unshift(`${dateStr} — ${gear.icon} ${gearName} (-${gear.cost} 🪙)`);

      playSfx("buy");
      saveState();
      renderAll();
      showToast(dict.toast_gear_bought.replace("{name}", gearName));
    });
  });

  grid.querySelectorAll(".btn-gear-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const gear = HERO_GEAR_CATALOG.find((g) => g.id === id);
      if (!gear) return;
      const gearName = (gear[lang] || gear.it).name;

      playSfx("click");
      if (state.equippedGear.includes(id)) {
        state.equippedGear = state.equippedGear.filter((x) => x !== id);
        saveState();
        renderHeroAvatar();
        renderShop();
        showToast(dict.toast_gear_unequipped.replace("{name}", gearName));
      } else {
        state.equippedGear.push(id);
        saveState();
        renderHeroAvatar();
        renderShop();
        showToast(dict.toast_gear_equipped.replace("{name}", gearName));
      }
    });
  });

  const histList = document.getElementById("redeem-history");
  histList.innerHTML = state.history.length
    ? state.history.map((h) => `<li>${h}</li>`).join("")
    : `<li>${dict.no_history}</li>`;
}

// --- QUIZ GIORNALIERO PROGRESSIVO CON SPIEGAZIONE ---
function getStreakQuizTier(streakCount) {
  if (streakCount >= 14) return 3;
  if (streakCount >= 4) return 2;
  return 1;
}

function getDailyQuizForDate(lang, dateKey, streakCount) {
  const fullPool = DAILY_QUIZZES[lang] || DAILY_QUIZZES.it;
  const maxTier = getStreakQuizTier(streakCount);
  const eligible = fullPool.filter((q) => q.tier <= maxTier);
  const pool = eligible.length ? eligible : fullPool;

  const numericSeed = dateKey
    .split("-")
    .map(Number)
    .reduce((acc, n, idx) => acc + n * (idx + 1) * 17, 0);
  const index = Math.abs(numericSeed) % pool.length;
  return pool[index];
}

function renderDailyQuiz() {
  if (!state || !state.character) return;
  ensureStateStructure();

  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  const streakCount = state.streak?.count || 1;
  const quiz = getDailyQuizForDate(lang, todayKey, streakCount);

  const alreadyAnsweredToday = state.quizState.answeredDate === todayKey;

  document.getElementById("quiz-subtitle").textContent = alreadyAnsweredToday
    ? dict.quiz_sub_done.replace("{date}", todayKey)
    : dict.quiz_sub_ready;

  document.getElementById("quiz-difficulty-pill").textContent = dict.quiz_tier_label.replace("{tier}", quiz.tier);
  document.getElementById("quiz-category-tag").textContent = quiz.cat;
  document.getElementById("quiz-question-text").textContent = quiz.q;

  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  optionsEl.innerHTML = "";

  quiz.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = optText;

    if (alreadyAnsweredToday) {
      btn.disabled = true;
      if (idx === quiz.correct) {
        btn.classList.add("correct");
      } else if (idx === state.quizState.selectedIndex && !state.quizState.isCorrect) {
        btn.classList.add("wrong");
      }
    } else {
      btn.addEventListener("click", () => handleQuizAnswer(idx, quiz, todayKey));
    }

    optionsEl.appendChild(btn);
  });

  if (alreadyAnsweredToday) {
    feedbackEl.classList.remove("hidden", "success", "error");
    if (state.quizState.isCorrect) {
      feedbackEl.classList.add("success");
      feedbackEl.textContent = dict.quiz_correct_msg + quiz.explain;
    } else {
      feedbackEl.classList.add("error");
      feedbackEl.textContent = dict.quiz_wrong_msg + quiz.explain;
    }
  } else {
    feedbackEl.classList.add("hidden");
  }
}

function handleQuizAnswer(selectedIndex, quiz, todayKey) {
  const isCorrect = selectedIndex === quiz.correct;
  state.quizState = {
    answeredDate: todayKey,
    selectedIndex,
    isCorrect
  };

  if (isCorrect) {
    playSfx("victory");
    addXpAndCoins(DAILY_QUIZ_XP, quiz.stat, true);
  } else {
    playSfx("error");
    saveState();
    renderDailyQuiz();
  }
}

// --- TEMI VISIVI SBLOCCABILI ---
function isThemeUnlocked(themeObj) {
  const lvl = state?.character?.level || 1;
  const stk = state?.streak?.count || 1;
  return lvl >= themeObj.minLevel || stk >= themeObj.minStreak;
}

function applyActiveTheme() {
  const activeId = state?.preferences?.activeTheme || "default";
  const found = UNLOCKABLE_THEMES.find((t) => t.id === activeId && isThemeUnlocked(t));
  const finalId = found ? found.id : "default";
  document.body.setAttribute("data-theme", finalId);
}

function renderThemesSelector() {
  const container = document.getElementById("themes-grid");
  if (!container || !state) return;

  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const activeId = state.preferences.activeTheme || "default";
  container.innerHTML = "";

  UNLOCKABLE_THEMES.forEach((t) => {
    const unlocked = isThemeUnlocked(t);
    const isActive = activeId === t.id;
    const info = t[lang] || t.it;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `theme-card-btn ${unlocked ? "unlocked" : "locked"} ${isActive ? "active" : ""}`;
    btn.disabled = !unlocked;

    const dotsHtml = t.swatches
      .map((hex) => `<span class="theme-swatch-dot" style="background:${hex};"></span>`)
      .join("");

    btn.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong>${unlocked ? info.name : `🔒 ${info.name}`}</strong>
        <span class="badge">${isActive ? dict.theme_active : unlocked ? dict.theme_select : info.req}</span>
      </div>
      <div class="theme-swatches">${dotsHtml}</div>
      <small class="meta-text">${info.req}</small>
    `;

    if (unlocked && !isActive) {
      btn.addEventListener("click", () => {
        state.preferences.activeTheme = t.id;
        playSfx("click");
        saveState();
        applyActiveTheme();
        renderThemesSelector();
        showToast(dict.toast_theme_changed.replace("{name}", info.name));
      });
    }

    container.appendChild(btn);
  });
}

// --- CARD RIASSUNTIVA & CONDIVISIONE ---
function getCompletedChallengesCount() {
  const ct = state?.challengeTracker || {};
  return (ct.claimedWeeklyIds?.length || 0) + (ct.claimedMonthlyIds?.length || 0);
}

function openShareModal() {
  if (!state || !state.character) return;
  const c = state.character;
  const lang = c.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const s = state.stats;
  const totalPower =
    clampStat(s.forza) +
    clampStat(s.intelligenza) +
    clampStat(s.disciplina) +
    clampStat(s.salute) +
    clampStat(s.energia);

  const equippedDays = state.streak.equippedHonorific;
  const equippedObj = STREAK_MILESTONES.find((m) => m.days === equippedDays);
  const honorStr = equippedObj ? ` • ${equippedObj.emblem} ${lang === "en" ? equippedObj.en : equippedObj.it}` : "";

  document.getElementById("share-rank-pill").textContent = getTitleForLevel(c.level, lang);
  document.getElementById("share-streak-pill").textContent = `🔥 ${state.streak.count} ${state.streak.count === 1 ? dict.streak_day_one : dict.streak_day_many}`;
  document.getElementById("share-hero-name").textContent = c.name;
  document.getElementById("share-hero-sub").textContent = `${c.charClass}${honorStr}`;
  document.getElementById("share-val-level").textContent = c.level;
  document.getElementById("share-val-xp").textContent = `${c.xp}/${getXpNeeded(c.difficulty)}`;
  document.getElementById("share-val-challenges").textContent = getCompletedChallengesCount();
  document.getElementById("share-val-quests").textContent = state.completedQuestLog?.length || 0;
  document.getElementById("share-val-power").textContent = `${totalPower} / 500`;

  playSfx("click");
  document.getElementById("share-modal").classList.remove("hidden");
}

function downloadShareCardPng() {
  if (!state || !state.character) return;
  const c = state.character;
  const lang = c.lang || "it";
  const s = state.stats;
  const totalPower =
    clampStat(s.forza) +
    clampStat(s.intelligenza) +
    clampStat(s.disciplina) +
    clampStat(s.salute) +
    clampStat(s.energia);

  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 800, 440);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(1, "#1e1b4b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 440);

  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 764, 404);

  ctx.fillStyle = "#fde68a";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("⚔️ LIFE RPG — CHRONICLE CARD", 44, 60);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 42px sans-serif";
  ctx.fillText(c.name, 44, 118);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 22px sans-serif";
  ctx.fillText(`${getTitleForLevel(c.level, lang)} • ${c.charClass}`, 44, 152);

  const boxes = [
    { label: lang === "en" ? "LEVEL" : "LIVELLO", val: String(c.level) },
    { label: "XP", val: `${c.xp}/${getXpNeeded(c.difficulty)}` },
    { label: "STREAK", val: `🔥 ${state.streak.count}d` },
    { label: lang === "en" ? "CHALLENGES" : "SFIDE", val: String(getCompletedChallengesCount()) }
  ];

  boxes.forEach((b, idx) => {
    const bx = 44 + idx * 182;
    const by = 195;
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(bx, by, 166, 115);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, 166, 115);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(b.label, bx + 16, by + 34);

    ctx.fillStyle = "#fde68a";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(b.val, bx + 16, by + 82);
  });

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(
    `${lang === "en" ? "Total Power" : "Potenza Totale"}: ${totalPower} / 500   •   ${lang === "en" ? "Quests Completed" : "Missioni Completate"}: ${state.completedQuestLog?.length || 0}`,
    44,
    375
  );

  const link = document.createElement("a");
  link.download = `life-rpg-${c.name.toLowerCase()}-lv${c.level}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  playSfx("buy");
}

// --- TUTORIAL & CONFERMA CHIUSURA ---
function openTutorial(startIndex = 0) {
  const lang = state?.character?.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const slides = dict.tutorial_slides;

  currentTutorialIndex = Math.max(0, Math.min(startIndex, slides.length - 1));

  document.getElementById("tutorial-slide-view").classList.remove("hidden");
  document.getElementById("tutorial-confirm-view").classList.add("hidden");
  document.getElementById("chk-dont-show-tutorial").checked = Boolean(state?.hasSeenTutorial);

  document.getElementById("tut-confirm-title").textContent = dict.tut_confirm_title;
  document.getElementById("tut-confirm-desc").textContent = dict.tut_confirm_desc;
  document.getElementById("tut-dont-show-label").textContent = dict.tut_dont_show;
  document.getElementById("btn-tut-back-to-guide").textContent = dict.tut_back_guide;
  document.getElementById("btn-tut-confirm-close").textContent = dict.tut_confirm_yes;

  renderTutorialSlide();
  document.getElementById("tutorial-modal").classList.remove("hidden");
}

function askCloseTutorial() {
  const slideView = document.getElementById("tutorial-slide-view");
  const confirmView = document.getElementById("tutorial-confirm-view");
  if (!confirmView.classList.contains("hidden")) {
    finalizeCloseTutorial();
    return;
  }
  slideView.classList.add("hidden");
  confirmView.classList.remove("hidden");
}

function finalizeCloseTutorial() {
  const dontShowAgain = document.getElementById("chk-dont-show-tutorial").checked;
  if (state) {
    state.hasSeenTutorial = dontShowAgain;
    saveState();
  }
  document.getElementById("tutorial-modal").classList.add("hidden");
}

function renderTutorialSlide() {
  const lang = state?.character?.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const slides = dict.tutorial_slides;
  const slide = slides[currentTutorialIndex];
  const isLast = currentTutorialIndex === slides.length - 1;

  document.getElementById("tutorial-step-badge").textContent = dict.tut_step_of
    .replace("{curr}", currentTutorialIndex + 1)
    .replace("{tot}", slides.length);
  document.getElementById("tutorial-icon").textContent = slide.icon;
  document.getElementById("tutorial-title").textContent = slide.title;
  document.getElementById("tutorial-body").textContent = slide.body;

  const dotsEl = document.getElementById("tutorial-dots");
  dotsEl.innerHTML = slides
    .map((_, idx) => `<span class="tutorial-dot ${idx === currentTutorialIndex ? "active" : ""}"></span>`)
    .join("");

  const prevBtn = document.getElementById("btn-tutorial-prev");
  const nextBtn = document.getElementById("btn-tutorial-next");
  prevBtn.disabled = currentTutorialIndex === 0;
  prevBtn.style.opacity = currentTutorialIndex === 0 ? "0.45" : "1";
  nextBtn.textContent = isLast ? dict.tut_finish : dict.tut_next;
}

// --- INIZIALIZZAZIONE ---
function populateTimezones() {
  const tzIds = ["char-tz", "set-tz"];
  tzIds.forEach((id) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = "";
    TIMEZONES.forEach((tz) => {
      const opt = document.createElement("option");
      opt.value = tz.id;
      opt.textContent = tz.label;
      sel.appendChild(opt);
    });
    if (!sel.value) sel.value = "Europe/Rome";
  });
}

function applyTranslations(lang) {
  const dict = I18N[lang] || I18N.it;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const ethicsEl = document.getElementById("ethics-text");
  if (ethicsEl) ethicsEl.innerHTML = dict.ethics;
}

function init() {
  populateTimezones();
  bindEvents();

  const migrated = loadAndMigrateSave();
  if (migrated) {
    state = migrated;
    state.character.lang = state.character.lang || "it";
    state.character.timezone = state.character.timezone || "Europe/Rome";
    state.character.gender = state.character.gender || "male";
    ensureStateStructure();
    saveState();
    showApp();
  } else {
    applyTranslations("it");
    document.getElementById("char-tz").value = "Europe/Rome";
    document.getElementById("onboarding-screen").classList.remove("hidden");
  }
}

function saveState() {
  if (!state) return;
  ensureStateStructure();
  const serialized = JSON.stringify(state);
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    localStorage.setItem(LATEST_MIRROR_KEY, serialized);
  } catch {
    // Ignora eventuali quote piene o restrizioni storage
  }
}

function showApp() {
  document.getElementById("onboarding-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
  lastRolloverCheckMs = Date.now();
  checkAutomaticDayRollover(true);
  evaluateAutomaticChallengeRewards();
  renderAll();
  startLiveClock();

  if (!state.hasSeenTutorial) {
    openTutorial(0);
  }
}

// --- CALCOLO TITOLI E LIVELLI ---
function getTitleForLevel(lvl, lang) {
  const titles = (I18N[lang] || I18N.it).titles;
  if (lvl <= 5) return titles[0];
  if (lvl <= 10) return titles[1];
  if (lvl <= 20) return titles[2];
  if (lvl <= 30) return titles[3];
  if (lvl <= 40) return titles[4];
  if (lvl <= 50) return titles[5];
  if (lvl <= 75) return titles[6];
  if (lvl <= 99) return titles[7];
  return titles[8];
}

function getXpNeeded(difficulty) {
  if (difficulty === "Facile") return 80;
  if (difficulty === "Difficile") return 130;
  return 100;
}

function addXpAndCoins(xpAmount, statKey = null, emitToast = true) {
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  const xpPerLevel = getXpNeeded(state.character.difficulty);
  state.character.xp += xpAmount;

  const earnedCoins = calculateCoinsForXp(xpAmount);
  state.character.coins += earnedCoins;

  if (statKey && state.statXp) {
    state.statXp[statKey] = (state.statXp[statKey] || 0) + xpAmount;
    if (state.statXp[statKey] >= 50) {
      state.statXp[statKey] -= 50;
      if (state.stats[statKey] < MAX_STAT_VALUE) {
        state.stats[statKey] = clampStat(state.stats[statKey] + 1);
        if (emitToast) showToast(`⬆️ ${dict["stat_" + statKey]} -> ${state.stats[statKey]}/${MAX_STAT_VALUE}!`);
      }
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
    triggerLevelFlash = true;
    playSfx("levelup");
  } else if (emitToast) {
    playSfx("check");
  }

  if (emitToast) {
    if (leveledUp) {
      showToast(`🎉 LEVEL UP! Lv ${state.character.level} (${getTitleForLevel(state.character.level, lang)})!`);
    } else if (earnedCoins > 0) {
      showToast(`+${xpAmount} XP | +${earnedCoins} 🪙`);
    } else {
      showToast(`+${xpAmount} XP`);
    }
  }

  saveState();
  renderAll();
}

// --- RENDERING INTERFACCIA ---
function renderAll() {
  const lang = state.character.lang || "it";
  applyActiveTheme();
  applyTranslations(lang);
  renderSoundToggle();
  renderHero();
  renderStreakAndHonors();
  renderHeroAvatar();
  renderStats();
  renderQuickHabits();
  renderQuests();
  renderChallenges();
  renderHistoryAndChart();
  renderDailyQuiz();
  renderShop();
  renderThemesSelector();
  populateSettingsForm();
}

function renderSoundToggle() {
  const btn = document.getElementById("btn-toggle-sound");
  if (!btn || !state) return;
  btn.textContent = state.preferences.soundEnabled ? "🔊" : "🔇";
}

function renderHero() {
  const c = state.character;
  const lang = c.lang || "it";
  const dict = I18N[lang];
  const xpNeeded = getXpNeeded(c.difficulty);

  const classMap = {
    Guerriero: dict.class_warrior,
    Mago: dict.class_mage,
    Assassino: dict.class_assassin,
    Paladino: dict.class_paladin,
    Avventuriero: dict.class_adventurer
  };

  const genderLabel = c.gender === "female"
    ? `♀️ ${dict.gender_female}`
    : `♂️ ${dict.gender_male}`;
  const goalText = dict[c.goal] || c.goal;

  document.getElementById("display-title").textContent = getTitleForLevel(c.level, lang);
  document.getElementById("display-name").textContent = c.name;
  document.getElementById("display-meta").textContent = `${genderLabel} • ${classMap[c.charClass] || c.charClass} • ${goalText}`;
  document.getElementById("display-level").textContent = c.level;
  document.getElementById("display-coins").textContent = `🪙 ${c.coins}`;
  document.getElementById("display-xp-text").textContent = `${c.xp} / ${xpNeeded} XP`;

  const levelBox = document.getElementById("level-box");
  if (levelBox) {
    levelBox.classList.toggle("has-points", c.unspentStatPoints > 0);
    if (triggerLevelFlash) {
      levelBox.classList.remove("level-up-flash");
      void levelBox.offsetWidth;
      levelBox.classList.add("level-up-flash");
      triggerLevelFlash = false;
    }
  }

  const unspentPill = document.getElementById("unspent-points-pill");
  if (unspentPill) {
    if (c.unspentStatPoints > 0) {
      unspentPill.textContent = dict.unspent_pill.replace("{count}", c.unspentStatPoints);
      unspentPill.classList.remove("hidden");
    } else {
      unspentPill.classList.add("hidden");
    }
  }

  const pct = Math.min(100, Math.round((c.xp / xpNeeded) * 100));
  document.getElementById("xp-bar-fill").style.width = `${pct}%`;

  const banner = document.getElementById("stat-points-banner");
  const bannerText = document.getElementById("stat-banner-text");
  if (c.unspentStatPoints > 0) {
    banner.classList.remove("hidden");
    bannerText.innerHTML = lang === "en"
      ? `🎉 You have <strong>${c.unspentStatPoints} attribute point(s)</strong> to assign! Click <strong>+</strong> to upgrade your hero.`
      : `🎉 Hai <strong>${c.unspentStatPoints} punti attributo</strong> da assegnare! Clicca sul <strong>+</strong> per potenziare il personaggio.`;
  } else {
    banner.classList.add("hidden");
  }
}

function renderStreakAndHonors() {
  ensureStateStructure();
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  const count = state.streak.count || 1;
  const freezes = state.streak.freezeCount || 0;

  const flameEl = document.getElementById("streak-flame");
  flameEl.className = "streak-flame";
  if (count >= 30) flameEl.classList.add("tier-3");
  else if (count >= 10) flameEl.classList.add("tier-2");
  else if (count >= 3) flameEl.classList.add("tier-1");

  document.getElementById("streak-count").textContent = count;
  document.getElementById("streak-label").textContent =
    count === 1 ? dict.streak_day_one : dict.streak_day_many;
  document.getElementById("freeze-count").textContent = freezes;

  const honorEl = document.getElementById("display-honorific");
  const equippedDays = state.streak.equippedHonorific;
  const equippedObj = STREAK_MILESTONES.find((m) => m.days === equippedDays);
  if (equippedObj && state.streak.unlockedMilestones.includes(equippedDays)) {
    const titleStr = lang === "en" ? equippedObj.en : equippedObj.it;
    honorEl.textContent = `${equippedObj.emblem} «${titleStr}»`;
  } else {
    honorEl.textContent = "";
  }

  const container = document.getElementById("honors-container");
  container.innerHTML = `<span>${dict.honors_label}</span>`;

  STREAK_MILESTONES.forEach((m) => {
    const unlocked = state.streak.unlockedMilestones.includes(m.days);
    const isEquipped = state.streak.equippedHonorific === m.days && unlocked;
    const titleStr = lang === "en" ? m.en : m.it;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `honor-chip ${unlocked ? "unlocked" : ""} ${isEquipped ? "active-honor" : ""}`;
    btn.textContent = unlocked ? `${m.emblem} ${titleStr} (${m.days}g)` : `🔒 ${m.days}g`;
    btn.title = unlocked
      ? (lang === "en" ? "Click to equip/unequip title" : "Clicca per equipaggiare/togliere il soprannome")
      : (lang === "en" ? `Reach a ${m.days}-day streak to unlock` : `Raggiungi ${m.days} giorni di serie per sbloccare`);

    if (unlocked) {
      btn.addEventListener("click", () => {
        playSfx("click");
        state.streak.equippedHonorific = isEquipped ? null : m.days;
        saveState();
        renderStreakAndHonors();
      });
    }

    container.appendChild(btn);
  });
}

function renderStats() {
  const container = document.getElementById("stats-container");
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  container.innerHTML = "";

  Object.keys(STAT_ICONS).forEach((key) => {
    const icon = STAT_ICONS[key];
    const label = dict["stat_" + key];
    const val = clampStat(state.stats[key]);
    const canUpgrade = state.character.unspentStatPoints > 0 && val < MAX_STAT_VALUE;

    const row = document.createElement("div");
    row.className = `stat-bar-row ${canUpgrade ? "can-upgrade" : ""}`;
    row.innerHTML = `
      <div class="stat-bar-top">
        <span class="stat-bar-label">${icon} ${label}</span>
        <div class="stat-bar-right">
          <span class="stat-bar-score">${val} <small>/ ${MAX_STAT_VALUE}</small></span>
          ${canUpgrade ? `<button type="button" class="btn-stat-plus" data-stat="${key}">+</button>` : ""}
        </div>
      </div>
      <div class="stat-track">
        <div class="stat-track-fill fill-${key}" style="width: ${val}%;"></div>
      </div>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll(".btn-stat-plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stat = btn.dataset.stat;
      if (state.character.unspentStatPoints > 0 && state.stats[stat] < MAX_STAT_VALUE) {
        playSfx("check");
        state.stats[stat] = clampStat(state.stats[stat] + 1);
        state.character.unspentStatPoints -= 1;
        saveState();
        renderAll();
        showToast(`${STAT_ICONS[stat]} ${dict["stat_" + stat]} -> ${state.stats[stat]}/${MAX_STAT_VALUE}!`);
      }
    });
  });
}

// --- MINI-SFIDE GIORNALIERE ABITUDINI ---
function renderQuickHabits() {
  const container = document.getElementById("quick-habits-list");
  if (!container || !state) return;

  const lang = state.character.lang || "it";
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  if (!state.completedTodayMap[todayKey]) {
    state.completedTodayMap[todayKey] = {};
  }
  const dayMap = state.completedTodayMap[todayKey];

  let doneCount = 0;
  container.innerHTML = "";

  QUICK_HABITS.forEach((qh) => {
    const isDone = Boolean(dayMap[qh.id]);
    if (isDone) doneCount += 1;

    const label = document.createElement("label");
    label.className = `quick-habit-chip ${isDone ? "done" : ""}`;
    label.innerHTML = `
      <input type="checkbox" ${isDone ? "checked" : ""}>
      <span>${qh.icon} ${lang === "en" ? qh.en : qh.it}</span>
    `;

    const chk = label.querySelector("input");
    chk.addEventListener("change", () => {
      if (chk.checked) {
        dayMap[qh.id] = true;
        addXpAndCoins(QUICK_HABIT_XP, qh.stat, true);
      } else {
        delete dayMap[qh.id];
        revertQuestReward(QUICK_HABIT_XP, 0, qh.stat);
        playSfx("click");
        saveState();
        renderAll();
      }
    });

    container.appendChild(label);
  });

  const pill = document.getElementById("quick-habits-pill");
  if (pill) {
    pill.textContent = `${doneCount} / ${QUICK_HABITS.length}`;
  }
}

// --- MISSIONI PRINCIPALI, 2 SECONDARIE E 1 DIFFICILE ---
function renderQuests() {
  ensureStateStructure();
  const mainList = document.getElementById("main-quests-list");
  const sideList = document.getElementById("side-quests-list");
  const hardList = document.getElementById("hard-quest-list");
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);

  if (!state.completedTodayMap[todayKey]) {
    state.completedTodayMap[todayKey] = {};
  }
  const dayMap = state.completedTodayMap[todayKey];

  mainList.innerHTML = "";
  state.quests.forEach((q) => {
    const statLabel = dict["stat_" + q.stat] || q.stat;
    const coinReward = calculateCoinsForXp(q.xp);
    const coinBadge = coinReward > 0 ? ` • +${coinReward} 🪙` : "";
    const card = document.createElement("div");
    card.className = `item-card ${q.completed ? "completed" : ""}`;
    card.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check" ${q.completed ? "checked" : ""}>
        <div>
          <span class="item-title">${q.title}</span>
          <span class="item-tags">+${q.xp} XP${coinBadge} • ${STAT_ICONS[q.stat] || "⭐"} ${statLabel}</span>
        </div>
      </div>
    `;

    const chk = card.querySelector(".quest-check");
    chk.addEventListener("change", () => {
      const mKey = `main_${q.id}`;
      if (chk.checked && !q.completed) {
        q.completed = true;
        dayMap[mKey] = true;
        logQuestCompletion(mKey, q.title, q.xp, q.stat);
        recordQuestProgressChange(1);
        addXpAndCoins(q.xp, q.stat, true);
      } else if (!chk.checked && q.completed) {
        q.completed = false;
        delete dayMap[mKey];
        unlogQuestCompletion(mKey);
        revertQuestReward(q.xp, coinReward, q.stat);
        recordQuestProgressChange(-1);
        playSfx("click");
        saveState();
        renderAll();
      }
    });

    mainList.appendChild(card);
  });

  sideList.innerHTML = "";
  const sideConfigs = [
    {
      slotKey: "side1",
      label: dict.side_slot_1,
      idProp: "side1Id",
      doneProp: "side1Completed",
      otherId: state.dailySlots.side2Id
    },
    {
      slotKey: "side2",
      label: dict.side_slot_2,
      idProp: "side2Id",
      doneProp: "side2Completed",
      otherId: state.dailySlots.side1Id
    }
  ];

  sideConfigs.forEach((cfg) => {
    const selectedId = state.dailySlots[cfg.idProp];
    const isCompleted = Boolean(state.dailySlots[cfg.doneProp]);
    const currentOpt = SECONDARY_QUEST_OPTIONS.find((o) => o.id === selectedId) || SECONDARY_QUEST_OPTIONS[0];
    const optTitle = lang === "en" ? currentOpt.en : currentOpt.it;
    const statLabel = dict["stat_" + currentOpt.stat] || currentOpt.stat;
    const coinReward = calculateCoinsForXp(currentOpt.xp);
    const coinBadge = coinReward > 0 ? ` • +${coinReward} 🪙` : "";

    const optionsHtml = SECONDARY_QUEST_OPTIONS.map((o) => {
      const labelTxt = lang === "en" ? o.en : o.it;
      const disabledAttr = o.id === cfg.otherId ? "disabled" : "";
      const selectedAttr = o.id === currentOpt.id ? "selected" : "";
      return `<option value="${o.id}" ${selectedAttr} ${disabledAttr}>${labelTxt} (+${o.xp} XP)</option>`;
    }).join("");

    const card = document.createElement("div");
    card.className = `item-card ${isCompleted ? "completed" : ""}`;
    card.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check" ${isCompleted ? "checked" : ""}>
        <div class="quest-select-wrap">
          <span class="quest-slot-label">${cfg.label}</span>
          <select class="quest-dropdown" ${isCompleted ? "disabled" : ""}>
            ${optionsHtml}
          </select>
          <span class="item-tags">+${currentOpt.xp} XP${coinBadge} • ${STAT_ICONS[currentOpt.stat]} ${statLabel}</span>
        </div>
      </div>
    `;

    const sel = card.querySelector(".quest-dropdown");
    sel.addEventListener("change", () => {
      playSfx("click");
      state.dailySlots[cfg.idProp] = sel.value;
      saveState();
      renderQuests();
    });

    const chk = card.querySelector(".quest-check");
    chk.addEventListener("change", () => {
      if (chk.checked && !state.dailySlots[cfg.doneProp]) {
        state.dailySlots[cfg.doneProp] = true;
        dayMap[cfg.slotKey] = true;
        logQuestCompletion(cfg.slotKey, optTitle, currentOpt.xp, currentOpt.stat);
        recordQuestProgressChange(1);
        addXpAndCoins(currentOpt.xp, currentOpt.stat, true);
      } else if (!chk.checked && state.dailySlots[cfg.doneProp]) {
        state.dailySlots[cfg.doneProp] = false;
        delete dayMap[cfg.slotKey];
        unlogQuestCompletion(cfg.slotKey);
        revertQuestReward(currentOpt.xp, coinReward, currentOpt.stat);
        recordQuestProgressChange(-1);
        playSfx("click");
        saveState();
        renderAll();
      }
    });

    sideList.appendChild(card);
  });

  hardList.innerHTML = "";
  const hardOpt = HARD_QUEST_OPTIONS.find((o) => o.id === state.dailySlots.hardId) || HARD_QUEST_OPTIONS[0];
  const hardCompleted = Boolean(state.dailySlots.hardCompleted);
  const hardTitle = lang === "en" ? hardOpt.en : hardOpt.it;
  const hardStatLabel = dict["stat_" + hardOpt.stat] || hardOpt.stat;
  const hardCoins = calculateCoinsForXp(hardOpt.xp);
  const hardCoinBadge = hardCoins > 0 ? ` • +${hardCoins} 🪙` : "";

  const hardOptionsHtml = HARD_QUEST_OPTIONS.map((o) => {
    const labelTxt = lang === "en" ? o.en : o.it;
    const selectedAttr = o.id === hardOpt.id ? "selected" : "";
    return `<option value="${o.id}" ${selectedAttr}>${labelTxt} (+${o.xp} XP)</option>`;
  }).join("");

  const hardCard = document.createElement("div");
  hardCard.className = `item-card hard-quest-card ${hardCompleted ? "completed" : ""}`;
  hardCard.innerHTML = `
    <div class="item-main">
      <input type="checkbox" class="quest-check" ${hardCompleted ? "checked" : ""}>
      <div class="quest-select-wrap">
        <span class="quest-slot-label">${dict.hard_slot_1}</span>
        <select class="quest-dropdown" ${hardCompleted ? "disabled" : ""}>
          ${hardOptionsHtml}
        </select>
        <span class="item-tags">+${hardOpt.xp} XP${hardCoinBadge} • ${STAT_ICONS[hardOpt.stat]} ${hardStatLabel}</span>
      </div>
    </div>
  `;

  const hardSel = hardCard.querySelector(".quest-dropdown");
  hardSel.addEventListener("change", () => {
    playSfx("click");
    state.dailySlots.hardId = hardSel.value;
    saveState();
    renderQuests();
  });

  const hardChk = hardCard.querySelector(".quest-check");
  hardChk.addEventListener("change", () => {
    if (hardChk.checked && !state.dailySlots.hardCompleted) {
      state.dailySlots.hardCompleted = true;
      dayMap.hard1 = true;
      logQuestCompletion("hard1", hardTitle, hardOpt.xp, hardOpt.stat);
      recordQuestProgressChange(1);
      addXpAndCoins(hardOpt.xp, hardOpt.stat, true);
    } else if (!hardChk.checked && state.dailySlots.hardCompleted) {
      state.dailySlots.hardCompleted = false;
      delete dayMap.hard1;
      unlogQuestCompletion("hard1");
      revertQuestReward(hardOpt.xp, hardCoins, hardOpt.stat);
      recordQuestProgressChange(-1);
      playSfx("click");
      saveState();
      renderAll();
    }
  });

  hardList.appendChild(hardCard);
}

// --- SFIDE SETTIMANALI (4) & MENSILI (2) AUTOMATICHE ---
function renderChallenges() {
  const weeklyContainer = document.getElementById("weekly-challenges-list");
  const monthlyContainer = document.getElementById("monthly-challenges-list");
  if (!weeklyContainer || !monthlyContainer) return;

  ensureStateStructure();
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  const ct = state.challengeTracker;
  const { weekly, monthly } = buildAutomaticChallenges(lang);

  document.getElementById("challenges-cycle-info").textContent = dict.challenges_cycle_note
    .replace("{week}", ct.weekKey)
    .replace("{month}", ct.monthKey);

  const renderChallengeGroup = (items, container, periodKey, claimedArray) => {
    container.innerHTML = "";
    items.forEach((ch) => {
      const claimKey = `${periodKey}_${ch.id}`;
      const isDone = claimedArray.includes(claimKey) || ch.current >= ch.target;
      const pct = Math.min(100, Math.round((ch.current / ch.target) * 100));
      const statName = dict["stat_" + ch.stat] || ch.stat;
      const rewardCoins = calculateCoinsForXp(ch.xp);

      const card = document.createElement("div");
      card.className = `boss-card ${isDone ? "completed" : ""}`;
      card.innerHTML = `
        <div class="boss-top">
          <strong>${isDone ? "🏆" : "⚔️"} ${ch.title}</strong>
          <span class="badge">${ch.current} / ${ch.target}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${isDone ? "xp-fill" : "boss-fill"}" style="width: ${pct}%;"></div>
        </div>
        <div class="boss-actions">
          <span class="item-tags">${dict.challenge_reward_lbl}: +${ch.xp} XP, +${rewardCoins} 🪙 (${STAT_ICONS[ch.stat]} ${statName})</span>
          <span class="item-tags">${isDone ? dict.challenge_claimed : dict.challenge_in_progress}</span>
        </div>
      `;
      container.appendChild(card);
    });
  };

  renderChallengeGroup(weekly, weeklyContainer, ct.weekKey, ct.claimedWeeklyIds);
  renderChallengeGroup(monthly, monthlyContainer, ct.monthKey, ct.claimedMonthlyIds);
}

// --- SETTINGS FORM ---
function populateSettingsForm() {
  const c = state.character;
  document.getElementById("set-lang").value = c.lang || "it";
  document.getElementById("set-tz").value = c.timezone || "Europe/Rome";
  document.getElementById("set-name").value = c.name;
  document.getElementById("set-gender").value = c.gender || "male";
  document.getElementById("set-class").value = c.charClass;
  document.getElementById("set-difficulty").value = c.difficulty;
  document.getElementById("set-goal").value = c.goal || "goal_strong";
}

// --- EVENTI ---
function bindEvents() {
  document.getElementById("char-lang").addEventListener("change", (e) => {
    applyTranslations(e.target.value);
  });

  document.getElementById("btn-toggle-sound").addEventListener("click", () => {
    if (!state) return;
    state.preferences.soundEnabled = !state.preferences.soundEnabled;
    if (state.preferences.soundEnabled) playSfx("check");
    saveState();
    renderSoundToggle();
  });

  document.getElementById("btn-open-share").addEventListener("click", openShareModal);
  document.getElementById("btn-close-share").addEventListener("click", () => {
    document.getElementById("share-modal").classList.add("hidden");
  });
  document.getElementById("share-modal").addEventListener("click", (e) => {
    if (e.target.id === "share-modal") {
      document.getElementById("share-modal").classList.add("hidden");
    }
  });
  document.getElementById("btn-copy-share").addEventListener("click", async () => {
    if (!state) return;
    const c = state.character;
    const lang = c.lang || "it";
    const dict = I18N[lang];
    const summaryText = `⚔️ LIFE RPG — ${c.name} (${getTitleForLevel(c.level, lang)} • ${c.charClass})\n` +
      `⭐ Lv ${c.level} (${c.xp}/${getXpNeeded(c.difficulty)} XP) | 🔥 Streak: ${state.streak.count}d | 🏆 Sfide: ${getCompletedChallengesCount()} | 📜 Missioni: ${state.completedQuestLog?.length || 0}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      playSfx("buy");
      showToast(dict.toast_copied);
    } catch {
      showToast(summaryText);
    }
  });
  document.getElementById("btn-download-share").addEventListener("click", downloadShareCardPng);

  document.getElementById("btn-buy-freeze").addEventListener("click", () => {
    if (!state) return;
    const lang = state.character.lang || "it";
    const dict = I18N[lang];
    if (state.character.coins < FREEZE_SHIELD_COST || state.streak.freezeCount >= MAX_FREEZE_SHIELDS) return;
    state.character.coins -= FREEZE_SHIELD_COST;
    state.streak.freezeCount += 1;
    const dateStr = getLocalDateKey(state.character.timezone || "Europe/Rome");
    state.history.unshift(`${dateStr} — ❄️ ${dict.freeze_item_title} (-${FREEZE_SHIELD_COST} 🪙)`);
    playSfx("buy");
    saveState();
    renderAll();
    showToast(dict.toast_freeze_bought);
  });

  document.getElementById("btn-open-tutorial").addEventListener("click", () => openTutorial(0));
  document.getElementById("btn-close-tutorial").addEventListener("click", askCloseTutorial);
  document.getElementById("btn-tut-back-to-guide").addEventListener("click", () => {
    document.getElementById("tutorial-confirm-view").classList.add("hidden");
    document.getElementById("tutorial-slide-view").classList.remove("hidden");
  });
  document.getElementById("btn-tut-confirm-close").addEventListener("click", finalizeCloseTutorial);
  document.getElementById("tutorial-modal").addEventListener("click", (e) => {
    if (e.target.id === "tutorial-modal") askCloseTutorial();
  });
  document.getElementById("btn-tutorial-prev").addEventListener("click", () => {
    if (currentTutorialIndex > 0) {
      currentTutorialIndex -= 1;
      renderTutorialSlide();
    }
  });
  document.getElementById("btn-tutorial-next").addEventListener("click", () => {
    const lang = state?.character?.lang || "it";
    const total = (I18N[lang] || I18N.it).tutorial_slides.length;
    if (currentTutorialIndex < total - 1) {
      currentTutorialIndex += 1;
      renderTutorialSlide();
    } else {
      askCloseTutorial();
    }
  });

  document.getElementById("btn-close-milestone").addEventListener("click", () => {
    document.getElementById("milestone-modal").classList.add("hidden");
    if (pendingMilestones.length > 0) {
      setTimeout(processNextMilestoneModal, 220);
    }
  });

  document.querySelectorAll(".shop-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      shopFilterMode = btn.dataset.filter || "all";
      renderShop();
    });
  });

  document.getElementById("character-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = document.getElementById("char-lang").value;
    const tz = document.getElementById("char-tz").value;
    const name = document.getElementById("char-name").value.trim() || "Avventuriero";
    const genderInput = document.querySelector('input[name="char-gender"]:checked');
    const gender = genderInput ? genderInput.value : "male";
    const charClass = document.querySelector('input[name="char-class"]:checked').value;
    const difficulty = document.getElementById("char-difficulty").value;
    const goal = document.getElementById("char-goal").value;
    const todayKey = getLocalDateKey(tz);

    const stats = { forza: 1, intelligenza: 1, disciplina: 1, salute: 1, energia: 1 };
    if (charClass === "Guerriero") stats.forza += 2;
    if (charClass === "Mago") stats.intelligenza += 2;
    if (charClass === "Assassino") stats.disciplina += 2;
    if (charClass === "Paladino") stats.salute += 2;
    if (charClass === "Avventuriero") stats.energia += 2;

    state = {
      character: {
        name,
        gender,
        charClass,
        difficulty,
        goal,
        lang,
        timezone: tz,
        level: 1,
        xp: 0,
        coins: 50,
        unspentStatPoints: 0
      },
      preferences: {
        soundEnabled: true,
        activeTheme: "default"
      },
      stats,
      statXp: { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 },
      lastActiveDate: todayKey,
      lastDailyBonusDate: todayKey,
      hasSeenTutorial: false,
      ownedGear: [],
      equippedGear: [],
      completedTodayMap: { [todayKey]: {} },
      completedQuestLog: [],
      streak: {
        count: 1,
        freezeCount: 1,
        unlockedMilestones: [],
        equippedHonorific: null
      },
      quizState: {
        answeredDate: null,
        selectedIndex: null,
        isCorrect: null
      },
      dailySlots: {
        side1Id: SECONDARY_QUEST_OPTIONS[0].id,
        side1Completed: false,
        side2Id: SECONDARY_QUEST_OPTIONS[1].id,
        side2Completed: false,
        hardId: HARD_QUEST_OPTIONS[0].id,
        hardCompleted: false
      },
      challengeTracker: {
        weekKey: getWeekKey(todayKey),
        weeklyQuestsCompleted: 0,
        weeklyFullDayKeys: [],
        weeklyFullDays: 0,
        weeklyActiveDays: 1,
        claimedWeeklyIds: [],
        monthKey: getMonthKey(todayKey),
        monthlyQuestsCompleted: 0,
        monthlyActiveDays: 1,
        claimedMonthlyIds: []
      },
      quests: getDefaultMainQuests(lang),
      history: []
    };

    playSfx("victory");
    saveState();
    showApp();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playSfx("click");
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => {
        c.classList.add("hidden");
        c.classList.remove("active");
      });
      btn.classList.add("active");
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      target.classList.remove("hidden");
      target.classList.add("active");
    });
  });

  document.getElementById("settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("set-name").value.trim();
    if (newName) state.character.name = newName;
    state.character.gender = document.getElementById("set-gender").value;
    state.character.lang = document.getElementById("set-lang").value;
    state.character.timezone = document.getElementById("set-tz").value;
    state.character.charClass = document.getElementById("set-class").value;
    state.character.difficulty = document.getElementById("set-difficulty").value;
    state.character.goal = document.getElementById("set-goal").value;

    playSfx("check");
    saveState();
    checkAutomaticDayRollover(false);
    renderAll();
    showToast(I18N[state.character.lang].toast_settings_saved);
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `life-rpg-${state.character.name.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed && parsed.character && parsed.stats) {
          state = mergeTwoStates(state, parsed);
          ensureStateStructure();
          saveState();
          renderAll();
          showToast("✅ Salvataggio importato e unito ai progressi!");
        }
      } catch {
        showToast("❌ File non valido.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-force-reset-day").addEventListener("click", () => {
    state.lastActiveDate = "2000-01-01";
    checkAutomaticDayRollover(true);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    const lang = state?.character?.lang || "it";
    if (confirm(I18N[lang].confirm_reset)) {
      getAllSaveKeys().forEach((k) => localStorage.removeItem(k));
      location.reload();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state && state.character) {
      lastRolloverCheckMs = Date.now();
      checkAutomaticDayRollover(true);
    }
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
}

init();
