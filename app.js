const STORAGE_KEY = "life_rpg_save_v18";
const LATEST_MIRROR_KEY = "life_rpg_save_latest";
const LEGACY_KEYS = [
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

const STREAK_MILESTONES = [
  { days: 3, emblem: "🔥", it: "Il Costante", en: "The Steady" },
  { days: 10, emblem: "⚡", it: "L'Inarrestabile", en: "The Unstoppable" },
  { days: 30, emblem: "🛡️", it: "Veterano della Routine", en: "Routine Veteran" },
  { days: 100, emblem: "⏳", it: "Guardiano del Tempo", en: "Timekeeper" },
  { days: 200, emblem: "🏛️", it: "Titano della Disciplina", en: "Discipline Titan" },
  { days: 300, emblem: "👑", it: "Leggenda Vivente", en: "Living Legend" }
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
      cat: "🩺 Salute & Sonno",
      stat: "salute",
      q: "Perché dormire abbastanza la sera aiuta sia il recupero fisico sia la memoria?",
      options: [
        "Perché durante il sonno profondo il corpo ripara i tessuti e il cervello consolida ciò che hai studiato",
        "Perché dormire poco accelera il metabolismo in modo sano",
        "Perché il cervello smette di consumare energia solo se dormi meno di 5 ore"
      ],
      correct: 0,
      explain: "Il sonno regolare favorisce il recupero muscolare, l'equilibrio ormonale e il consolidamento della memoria."
    },
    {
      cat: "⚔️ Essenza di LIFE RPG",
      stat: "disciplina",
      q: "Secondo le regole di LIFE RPG, cosa succede se salti un giorno di allenamento o missioni?",
      options: [
        "Perdi tutti gli XP accumulati finora",
        "Non perdi mai gli XP guadagnati: il riposo fa parte del percorso e riparti con calma",
        "Il tuo livello scende automaticamente a 1"
      ],
      correct: 1,
      explain: "La costanza nel lungo periodo batte la perfezione di un singolo giorno: non perdi mai gli XP già conquistati."
    },
    {
      cat: "💧 Idratazione & Energia",
      stat: "energia",
      q: "Qual è un segnale comune di lieve disidratazione durante la giornata?",
      options: [
        "Aumento improvviso della forza massimale",
        "Calata di concentrazione, stanchezza o mal di testa leggero",
        "Riduzione della frequenza cardiaca a riposo"
      ],
      correct: 1,
      explain: "Anche una lieve disidratazione può far calare attenzione ed energia mentale: bere regolarmente aiuta."
    },
    {
      cat: "💪 Forza & Costanza",
      stat: "forza",
      q: "Cosa rende davvero efficace un obiettivo a tappe come una sfida settimanale o mensile?",
      options: [
        "Provare a fare tutto in un solo pomeriggio fino allo sfinimento",
        "Svolgere le missioni giornaliere con costanza giorno dopo giorno",
        "Cambiare obiettivo ogni due giorni"
      ],
      correct: 1,
      explain: "La costanza quotidiana sulle missioni fa avanzare in modo reale e automatico le sfide."
    },
    {
      cat: "🥗 Nutrizione & Salute",
      stat: "salute",
      q: "Qual è una scelta equilibrata per sostenere energia e salute quotidiana?",
      options: [
        "Saltare i pasti principali per guadagnare punti o tempo",
        "Abbinare fonti di proteine, carboidrati complessi, fibre e acqua durante la giornata",
        "Vivere solo di snack dolci e bevande zuccherate"
      ],
      correct: 1,
      explain: "Un'alimentazione equilibrata e regolare sostiene energia stabile, recupero e salute."
    },
    {
      cat: "🧠 Mente & Studio",
      stat: "intelligenza",
      q: "Quale abitudine rende lo studio o l'apprendimento di una nuova abilità più efficace?",
      options: [
        "Sessioni focalizzate con pause brevi e ripasso attivo",
        "Tenere aperte notifiche, video e chat mentre provi a concentrarti",
        "Leggere una pagina a memoria senza fermarti a capire"
      ],
      correct: 0,
      explain: "L'attenzione focalizzata senza distrazioni e il richiamo attivo aiutano a fissare i concetti."
    },
    {
      cat: "🛡️ Disciplina & Identità",
      stat: "disciplina",
      q: "Qual è il vero traguardo finale in LIFE RPG?",
      options: [
        "Diventare ogni giorno una persona più coerente e di cui essere orgoglioso",
        "Accumulare monete senza mai godersi una ricompensa meritata",
        "Confrontarsi continuamente con gli altri per sentirsi superiore"
      ],
      correct: 0,
      explain: "I numeri, i livelli e i soprannomi sono uno specchio del tuo impegno: il vero premio è chi diventi."
    },
    {
      cat: "🏃 Movimento Quotidiano",
      stat: "energia",
      q: "Perché anche una camminata all'aperto o un po' di mobilità fanno bene nei giorni più leggeri?",
      options: [
        "Attivano la circolazione, schiariscono la mente e mantengono attiva la routine",
        "Sostituiscono completamente il sonno notturno",
        "Fanno salire il livello senza alcun impegno"
      ],
      correct: 0,
      explain: "Il movimento leggero all'aperto migliora il tono dell'umore e aiuta a restare in movimento senza sovraccaricarti."
    }
  ],
  en: [
    {
      cat: "🩺 Health & Sleep",
      stat: "salute",
      q: "Why does getting enough sleep matter for both physical recovery and learning?",
      options: [
        "Deep sleep supports tissue recovery and helps your brain consolidate what you learned",
        "Sleeping very little speeds up healthy metabolism",
        "Your brain only saves energy if you sleep under 5 hours"
      ],
      correct: 0,
      explain: "Consistent sleep supports physical recovery, hormonal balance, and memory consolidation."
    },
    {
      cat: "⚔️ LIFE RPG Essence",
      stat: "disciplina",
      q: "According to LIFE RPG rules, what happens if you miss a day of quests or training?",
      options: [
        "You lose all XP earned so far",
        "You never lose earned XP: rest is part of the journey and you keep going",
        "Your level drops back to 1 automatically"
      ],
      correct: 1,
      explain: "Long-term consistency beats single-day perfection—your earned XP stays yours."
    },
    {
      cat: "💧 Hydration & Energy",
      stat: "energia",
      q: "What is a common sign of mild dehydration during the day?",
      options: [
        "A sudden surge in maximal strength",
        "Lower focus, tiredness, or a mild headache",
        "A drop in resting heart rate"
      ],
      correct: 1,
      explain: "Even mild dehydration can dip mental focus and energy; drinking water steadily helps."
    },
    {
      cat: "💪 Strength & Consistency",
      stat: "forza",
      q: "What makes weekly and monthly challenges advance reliably?",
      options: [
        "Trying to do everything in one exhausting afternoon",
        "Completing daily quests consistently day after day",
        "Changing your goal every two days"
      ],
      correct: 1,
      explain: "Consistent daily quest completion drives your weekly and monthly challenge progress automatically."
    },
    {
      cat: "🥗 Nutrition & Health",
      stat: "salute",
      q: "Which habit best supports steady daily energy and health?",
      options: [
        "Skipping meals to chase points or save time",
        "Pairing protein, complex carbs, fiber, and water across the day",
        "Living off sugary snacks and sweet drinks"
      ],
      correct: 1,
      explain: "Balanced, regular meals support steady energy, recovery, and overall health."
    },
    {
      cat: "🧠 Mind & Study",
      stat: "intelligenza",
      q: "Which habit improves studying or learning a new skill?",
      options: [
        "Focused blocks with short breaks and active recall",
        "Keeping pings, videos, and chats open while trying to focus",
        "Skimming pages without checking if you understood"
      ],
      correct: 0,
      explain: "Focused attention with fewer distractions and active recall build lasting understanding."
    },
    {
      cat: "🛡️ Discipline & Identity",
      stat: "disciplina",
      q: "What is the real ultimate goal of LIFE RPG?",
      options: [
        "Becoming someone consistent and proud of your own growth",
        "Hoarding coins and never enjoying a deserved reward",
        "Constantly comparing yourself to others to feel superior"
      ],
      correct: 0,
      explain: "Levels, XP, and honorifics are tools to reflect your effort—your real growth is what matters."
    },
    {
      cat: "🏃 Daily Movement",
      stat: "energia",
      q: "Why is a walk outdoors or light movement helpful on lighter days?",
      options: [
        "It boosts circulation, clears your head, and keeps momentum alive",
        "It completely replaces nighttime sleep",
        "It raises your level with zero effort"
      ],
      correct: 0,
      explain: "Light outdoor movement refreshes your mind and keeps your routine moving smoothly."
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
    lbl_level: "LIVELLO",
    lbl_coins: "MONETE",
    lbl_xp: "Esperienza (XP)",
    total_power: "Potenza Totale",
    panel_attributes: "✦ ATTRIBUTI (0 – 100)",
    gear_ranks: ["Grado I • Recluta", "Grado II • Forgiato", "Grado III • Veterano", "Grado IV • Campione", "Grado V • Mitico"],
    tab_quests: "📜 Missioni",
    tab_bosses: "🐉 Sfide (Settimanali & Mensili)",
    tab_history: "📊 Storico & Grafico",
    tab_quiz: "🧠 Quiz Giornaliero",
    tab_shop: "🛒 Armeria & Gadget",
    tab_settings: "⚙️ Impostazioni",
    title_daily: "Missioni Quotidiane",
    auto_reset_note: "Si resettano automaticamente a mezzanotte (ora locale) • Le missioni fatte restano salvate tra le versioni",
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
    cartesian_title: "📐 Piano Cartesiano (Andamento a Segmenti — Ultimi 7 Giorni)",
    chart_total_pill: "{total} negli ultimi 7g",
    stat_breakdown_title: "✦ Riparto Completamenti per Attributo",
    completed_log_title: "🗂️ Registro Missioni Completate",
    no_completed_log: "Nessuna missione completata registrata finora. Spunta una missione nella scheda Missioni!",
    title_quiz: "Quiz Giornaliero",
    quiz_sub_ready: "Una domanda diversa ogni giorno — risposta esatta: +20 XP",
    quiz_sub_done: "Quiz completato per oggi ({date}). Torna domani per una nuova domanda!",
    quiz_correct_msg: "✅ Risposta esatta! Hai guadagnato +20 XP! ",
    quiz_wrong_msg: "❌ Risposta non corretta per oggi. ",
    title_shop: "Armeria Accessori & Gadget",
    shop_equipped_count: "Equipaggiati sul personaggio: {equipped} / {total} (Posseduti: {owned})",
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
    milestone_desc: "Hai mantenuto la tua fiamma accesa! Ecco il tuo nuovo soprannome d'onorificenza:",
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
        title: "Missioni Principali, Secondarie & Difficili",
        body: "Ogni giorno hai le Missioni Principali, 2 Secondarie a scelta dal menu a tendina e 1 Missione Difficile a scelta dal menu a tendina. Le missioni fatte restano salvate tra le versioni."
      },
      {
        icon: "🐉",
        title: "Sfide Settimanali (4) & Mensili (2)",
        body: "Avanzano in automatico in base alle missioni giornaliere completate e ai giorni attivi, assegnando XP e monete al raggiungimento del traguardo."
      },
      {
        icon: "📊",
        title: "Storico & Grafico Missioni",
        body: "Nella scheda Storico & Grafico trovi il grafico a barre, il piano cartesiano a segmenti sui vari giorni, il riparto per attributo e l'elenco delle missioni completate."
      },
      {
        icon: "🛒",
        title: "Armeria Accessori & Gadget",
        body: "Spendi le tue monete (🪙) per acquistare e indossare Visore Runico, Amuleto, Guanti d'Acciaio, Cappuccio, Mantello, Lama Solare, Scudo Egida e Corona."
      },
      {
        icon: "🧠",
        title: "Quiz Giornaliero",
        body: "Ogni giorno c'è una domanda diversa dedicata a salute, abitudini, studio e costanza: rispondere correttamente ti fa guadagnare +20 XP."
      },
      {
        icon: "🔥",
        title: "Serie 🔥, Soprannomi & Impostazioni",
        body: "La fiamma della serie sblocca soprannomi d'onorificenza ai giorni 3, 10, 30, 100, 200 e 300. Nelle Impostazioni puoi cambiare lingua, fuso orario, genere e fare il backup (.json)."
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
    lbl_level: "LEVEL",
    lbl_coins: "COINS",
    lbl_xp: "Experience (XP)",
    total_power: "Total Power",
    panel_attributes: "✦ ATTRIBUTES (0 – 100)",
    gear_ranks: ["Rank I • Recruit", "Rank II • Forged", "Rank III • Veteran", "Rank IV • Champion", "Rank V • Mythic"],
    tab_quests: "📜 Quests",
    tab_bosses: "🐉 Challenges (Weekly & Monthly)",
    tab_history: "📊 History & Chart",
    tab_quiz: "🧠 Daily Quiz",
    tab_shop: "🛒 Armory & Gadgets",
    tab_settings: "⚙️ Settings",
    title_daily: "Daily Quests",
    auto_reset_note: "Automatically resets at midnight (local time) • Completed quests stay saved across versions",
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
    cartesian_title: "📐 Cartesian Plane (Segmented Line — Last 7 Days)",
    chart_total_pill: "{total} in last 7d",
    stat_breakdown_title: "✦ Completions by Attribute",
    completed_log_title: "🗂️ Completed Quests Log",
    no_completed_log: "No completed quests recorded yet. Check off a quest in the Quests tab!",
    title_quiz: "Daily Quiz",
    quiz_sub_ready: "A fresh question every day — right answer: +20 XP",
    quiz_sub_done: "Today's quiz completed ({date}). Come back tomorrow for a new question!",
    quiz_correct_msg: "✅ Spot on! You earned +20 XP! ",
    quiz_wrong_msg: "❌ Not quite right for today. ",
    title_shop: "Armory Accessories & Gadgets",
    shop_equipped_count: "Equipped on hero: {equipped} / {total} (Owned: {owned})",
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
    milestone_desc: "You kept your flame burning! Here is your new honorific title:",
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
        title: "Main, Side & Hard Daily Quests",
        body: "Every day features Main Quests, 2 Side Quests chosen from a dropdown, and 1 Hard Quest chosen from a dropdown. Completed quests stay saved across versions."
      },
      {
        icon: "🐉",
        title: "Weekly (4) & Monthly (2) Challenges",
        body: "They progress automatically based on your completed daily quests and active days, granting XP and coins when reached."
      },
      {
        icon: "📊",
        title: "Quest History & Chart",
        body: "In History & Chart you can view the bar chart, segmented Cartesian line across days, attribute breakdown, and chronological quest log."
      },
      {
        icon: "🛒",
        title: "Armory Accessories & Gadgets",
        body: "Spend your coins (🪙) to buy and equip Runic Visor, Dawn Amulet, Steel Gauntlets, Shadow Hood, Gilded Cape, Solar Blade, Aegis Shield, and Crown."
      },
      {
        icon: "🧠",
        title: "Daily Quiz",
        body: "Answer a fresh question every day focused on health, habits, study, and discipline to earn +20 XP."
      },
      {
        icon: "🔥",
        title: "Streaks 🔥, Honorifics & Settings",
        body: "Your streak flame unlocks honorific titles on days 3, 10, 30, 100, 200, and 300. Adjust language, timezone, gender, and .json backups in Settings."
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
let pendingMilestones = [];
let currentTutorialIndex = 0;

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

// --- PERSISTENZA E FUSIONE CUMULATIVA TRA VERSIONI ---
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

function mergeTwoStates(base, incoming) {
  if (!base) return incoming ? JSON.parse(JSON.stringify(incoming)) : null;
  if (!incoming) return JSON.parse(JSON.stringify(base));

  const out = JSON.parse(JSON.stringify(base));

  out.character = {
    ...(incoming.character || {}),
    ...(out.character || {})
  };

  out.character.name = out.character.name || incoming.character?.name || "Avventuriero";
  out.character.gender = out.character.gender || incoming.character?.gender || "male";
  out.character.charClass = out.character.charClass || incoming.character?.charClass || "Guerriero";
  out.character.difficulty = out.character.difficulty || incoming.character?.difficulty || "Normale";
  out.character.goal = out.character.goal || incoming.character?.goal || "goal_strong";
  out.character.lang = out.character.lang || incoming.character?.lang || "it";
  out.character.timezone = out.character.timezone || incoming.character?.timezone || "Europe/Rome";

  const bLvl = Number(out.character.level) || 1;
  const iLvl = Number(incoming.character?.level) || 1;
  const bXp = Number(out.character.xp) || 0;
  const iXp = Number(incoming.character?.xp) || 0;

  if (iLvl > bLvl || (iLvl === bLvl && iXp > bXp)) {
    out.character.level = iLvl;
    out.character.xp = iXp;
  } else {
    out.character.level = bLvl;
    out.character.xp = bXp;
  }

  const bCoins = Number(out.character.coins) || 0;
  const iCoins = Number(incoming.character?.coins) || 0;
  const bDate = out.lastActiveDate || "";
  const iDate = incoming.lastActiveDate || "";
  if (iDate > bDate) {
    out.character.coins = iCoins;
  } else if (bDate === iDate) {
    out.character.coins = Math.max(bCoins, iCoins);
  } else {
    out.character.coins = bCoins;
  }

  out.character.unspentStatPoints = Math.max(
    Number(out.character.unspentStatPoints) || 0,
    Number(incoming.character?.unspentStatPoints) || 0
  );

  out.stats = out.stats || {};
  Object.keys(STAT_ICONS).forEach((k) => {
    out.stats[k] = Math.max(clampStat(out.stats[k]), clampStat(incoming.stats?.[k]));
  });

  out.streak = out.streak || { count: 1, unlockedMilestones: [], equippedHonorific: null };
  const incStreak = incoming.streak || {};
  out.streak.count = Math.max(Number(out.streak.count) || 1, Number(incStreak.count) || 1);
  out.streak.unlockedMilestones = Array.from(
    new Set([...(out.streak.unlockedMilestones || []), ...(incStreak.unlockedMilestones || [])])
  );
  if (out.streak.equippedHonorific == null && incStreak.equippedHonorific != null) {
    out.streak.equippedHonorific = incStreak.equippedHonorific;
  }

  out.completedTodayMap = {
    ...(incoming.completedTodayMap || {}),
    ...(out.completedTodayMap || {})
  };
  const allDates = new Set([
    ...Object.keys(incoming.completedTodayMap || {}),
    ...Object.keys(out.completedTodayMap || {})
  ]);
  allDates.forEach((dKey) => {
    out.completedTodayMap[dKey] = {
      ...(incoming.completedTodayMap?.[dKey] || {}),
      ...(out.completedTodayMap?.[dKey] || {})
    };
  });

  const baseQuests = Array.isArray(out.quests) ? out.quests : [];
  const incQuests = Array.isArray(incoming.quests) ? incoming.quests : [];
  const questById = new Map();

  incQuests.forEach((q) => {
    if (q && q.id != null) questById.set(q.id, { ...q });
  });
  baseQuests.forEach((q) => {
    if (!q || q.id == null) return;
    const prev = questById.get(q.id);
    questById.set(q.id, {
      ...(prev || {}),
      ...q,
      completed: Boolean(q.completed || prev?.completed)
    });
  });
  if (questById.size > 0) {
    out.quests = Array.from(questById.values());
  }

  const bDs = out.dailySlots || {};
  const iDs = incoming.dailySlots || {};
  out.dailySlots = {
    side1Id: bDs.side1Id || iDs.side1Id || SECONDARY_QUEST_OPTIONS[0].id,
    side1Completed: Boolean(bDs.side1Completed || iDs.side1Completed),
    side2Id: bDs.side2Id || iDs.side2Id || SECONDARY_QUEST_OPTIONS[1].id,
    side2Completed: Boolean(bDs.side2Completed || iDs.side2Completed),
    hardId: bDs.hardId || iDs.hardId || HARD_QUEST_OPTIONS[0].id,
    hardCompleted: Boolean(bDs.hardCompleted || iDs.hardCompleted)
  };

  const logMap = new Map();
  [...(incoming.completedQuestLog || []), ...(out.completedQuestLog || [])].forEach((entry) => {
    if (!entry) return;
    const key = entry.uid || `${entry.date}_${entry.slotKey}_${entry.title}`;
    if (!logMap.has(key)) {
      logMap.set(key, { ...entry, uid: key });
    }
  });
  out.completedQuestLog = Array.from(logMap.values()).slice(0, 250);

  out.ownedGear = Array.from(new Set([...(incoming.ownedGear || []), ...(out.ownedGear || [])]));
  out.equippedGear = Array.from(new Set([...(incoming.equippedGear || []), ...(out.equippedGear || [])]));
  out.history = Array.from(new Set([...(out.history || []), ...(incoming.history || [])]));

  if (incoming.challengeTracker || out.challengeTracker) {
    const bCt = out.challengeTracker || {};
    const iCt = incoming.challengeTracker || {};
    out.challengeTracker = {
      ...iCt,
      ...bCt,
      weeklyQuestsCompleted: Math.max(Number(bCt.weeklyQuestsCompleted) || 0, Number(iCt.weeklyQuestsCompleted) || 0),
      weeklyFullDays: Math.max(Number(bCt.weeklyFullDays) || 0, Number(iCt.weeklyFullDays) || 0),
      weeklyActiveDays: Math.max(Number(bCt.weeklyActiveDays) || 1, Number(iCt.weeklyActiveDays) || 1),
      monthlyQuestsCompleted: Math.max(Number(bCt.monthlyQuestsCompleted) || 0, Number(iCt.monthlyQuestsCompleted) || 0),
      monthlyActiveDays: Math.max(Number(bCt.monthlyActiveDays) || 1, Number(iCt.monthlyActiveDays) || 1),
      claimedWeeklyIds: Array.from(new Set([...(iCt.claimedWeeklyIds || []), ...(bCt.claimedWeeklyIds || [])])),
      claimedMonthlyIds: Array.from(new Set([...(iCt.claimedMonthlyIds || []), ...(bCt.claimedMonthlyIds || [])]))
    };
  }

  if (!out.lastDailyBonusDate || (incoming.lastDailyBonusDate && incoming.lastDailyBonusDate > out.lastDailyBonusDate)) {
    out.lastDailyBonusDate = incoming.lastDailyBonusDate || out.lastDailyBonusDate;
  }

  if (incoming.lastActiveDate && (!out.lastActiveDate || incoming.lastActiveDate > out.lastActiveDate)) {
    out.lastActiveDate = incoming.lastActiveDate;
  }

  return out;
}

function loadAndMigrateSave() {
  let merged = null;
  const keysToCheck = getAllSaveKeys();

  for (const key of keysToCheck) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.character) continue;
      merged = mergeTwoStates(merged, parsed);
    } catch {
      // Ignora salvataggi corrotti
    }
  }

  return merged;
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

  const lang = state.character.lang || "it";
  const tz = state?.character?.timezone || "Europe/Rome";
  const todayKey = state.lastActiveDate || getLocalDateKey(tz);
  const weekKey = getWeekKey(todayKey);
  const monthKey = getMonthKey(todayKey);

  if (!state.lastDailyBonusDate) {
    state.lastDailyBonusDate = todayKey;
  }

  if (!state.completedTodayMap || typeof state.completedTodayMap !== "object") {
    state.completedTodayMap = {};
  }
  if (!state.completedTodayMap[todayKey] || typeof state.completedTodayMap[todayKey] !== "object") {
    state.completedTodayMap[todayKey] = {};
  }
  const dayMap = state.completedTodayMap[todayKey];

  const defaultMains = getDefaultMainQuests(lang);
  if (!Array.isArray(state.quests) || state.quests.length === 0) {
    state.quests = defaultMains;
  }

  state.quests = state.quests.map((q) => {
    const key = `main_${q.id}`;
    const isDone = Boolean(q.completed || dayMap[key]);
    if (isDone) {
      q.completed = true;
      dayMap[key] = true;
    } else {
      q.completed = false;
    }
    return q;
  });

  if (!state.dailySlots) {
    state.dailySlots = {
      side1Id: SECONDARY_QUEST_OPTIONS[0].id,
      side1Completed: Boolean(dayMap.side1),
      side2Id: SECONDARY_QUEST_OPTIONS[1].id,
      side2Completed: Boolean(dayMap.side2),
      hardId: HARD_QUEST_OPTIONS[0].id,
      hardCompleted: Boolean(dayMap.hard1)
    };
  } else {
    state.dailySlots.side1Id = state.dailySlots.side1Id || SECONDARY_QUEST_OPTIONS[0].id;
    state.dailySlots.side2Id = state.dailySlots.side2Id || SECONDARY_QUEST_OPTIONS[1].id;
    state.dailySlots.hardId = state.dailySlots.hardId || HARD_QUEST_OPTIONS[0].id;

    state.dailySlots.side1Completed = Boolean(state.dailySlots.side1Completed || dayMap.side1);
    state.dailySlots.side2Completed = Boolean(state.dailySlots.side2Completed || dayMap.side2);
    state.dailySlots.hardCompleted = Boolean(state.dailySlots.hardCompleted || dayMap.hard1);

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
      unlockedMilestones: [],
      equippedHonorific: null
    };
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
      weeklyFullDays: 0,
      weeklyActiveDays: 1,
      claimedWeeklyIds: [],
      monthKey,
      monthlyQuestsCompleted: 0,
      monthlyActiveDays: 1,
      claimedMonthlyIds: []
    };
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

function syncChallengePeriods(todayKey) {
  ensureStateStructure();
  const ct = state.challengeTracker;
  const currentWeek = getWeekKey(todayKey);
  const currentMonth = getMonthKey(todayKey);

  if (ct.weekKey !== currentWeek) {
    ct.weekKey = currentWeek;
    ct.weeklyQuestsCompleted = 0;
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
      showToast(dict.toast_challenge_done.replace("{title}", ch.title).replace("{xp}", ch.xp));
    }
  });

  monthly.forEach((ch) => {
    const claimKey = `${ct.monthKey}_${ch.id}`;
    if (ch.current >= ch.target && !ct.claimedMonthlyIds.includes(claimKey)) {
      ct.claimedMonthlyIds.push(claimKey);
      awardedAny = true;
      addXpAndCoins(ch.xp, ch.stat, false);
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
  if (delta > 0 && completedToday === fullDayTarget) {
    ct.weeklyFullDays += 1;
  }

  evaluateAutomaticChallengeRewards();
}

function checkNewMilestones(previousStreak, currentStreak) {
  STREAK_MILESTONES.forEach((m) => {
    const alreadyUnlocked = state.streak.unlockedMilestones.includes(m.days);
    if (!alreadyUnlocked && previousStreak < m.days && currentStreak >= m.days) {
      state.streak.unlockedMilestones.push(m.days);
      state.streak.equippedHonorific = m.days;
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
  syncChallengePeriods(todayKey);

  if (!state.lastActiveDate) {
    state.lastActiveDate = todayKey;
    state.lastDailyBonusDate = todayKey;
    saveState();
    return;
  }

  if (state.lastActiveDate !== todayKey) {
    const dayGap = diffDaysBetweenKeys(state.lastActiveDate, todayKey);
    const prevStreak = state.streak.count || 0;

    if (dayGap === 1) {
      state.streak.count = prevStreak + 1;
    } else {
      state.streak.count = 1;
    }

    syncChallengePeriods(todayKey);
    state.challengeTracker.weeklyActiveDays += 1;
    state.challengeTracker.monthlyActiveDays += 1;

    state.completedTodayMap[todayKey] = {};
    state.quests.forEach((q) => (q.completed = false));
    state.dailySlots.side1Completed = false;
    state.dailySlots.side2Completed = false;
    state.dailySlots.hardCompleted = false;
    resetDailyQuizState(todayKey);
    state.lastActiveDate = todayKey;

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
      const msg = I18N[lang].toast_daily_bonus
        .replace("{xp}", DAILY_LOGIN_XP)
        .replace("{streak}", state.streak.count);
      showToast(msg);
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

    checkAutomaticDayRollover(true);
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

  // --- GRAFICO A BARRE ---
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

  // --- PIANO CARTESIANO A SEGMENTI ---
  const cartBox = document.getElementById("cartesian-chart-container");
  const cartPill = document.getElementById("cartesian-summary-pill");
  if (cartBox) {
    if (cartPill) {
      cartPill.textContent = lang === "en"
        ? `Max: ${maxVal} • Total: ${last7Total}`
        : `Max: ${maxVal} • Totale: ${last7Total}`;
    }

    const cW = 560;
    const cH = 205;
    const cPadL = 38;
    const cPadR = 20;
    const cPadT = 20;
    const cPadB = 34;
    const cPlotW = cW - cPadL - cPadR;
    const cPlotH = cH - cPadT - cPadB;

    const yTicks = 4;
    let gridAndYAxis = "";
    for (let t = 0; t <= yTicks; t += 1) {
      const ratio = t / yTicks;
      const yVal = Math.round(ratio * maxVal);
      const yPos = cPadT + cPlotH - ratio * cPlotH;
      gridAndYAxis += `
        <line x1="${cPadL}" y1="${yPos.toFixed(1)}" x2="${cW - cPadR}" y2="${yPos.toFixed(1)}"
              stroke="${t === 0 ? "rgba(226,232,240,0.45)" : "rgba(255,255,255,0.08)"}"
              stroke-width="${t === 0 ? "1.4" : "1"}" ${t > 0 ? 'stroke-dasharray="3 3"' : ""}/>
        <text x="${(cPadL - 8).toFixed(1)}" y="${(yPos + 4).toFixed(1)}"
              text-anchor="end" fill="#94a3b8" font-size="10.5" font-weight="600">${yVal}</text>
      `;
    }

    const coords = days.map((d, idx) => {
      const x = days.length > 1
        ? cPadL + (idx / (days.length - 1)) * cPlotW
        : cPadL + cPlotW / 2;
      const y = cPadT + cPlotH - (d.count / maxVal) * cPlotH;
      return { ...d, x, y, isToday: d.dateKey === todayKey };
    });

    const segmentsSvg = coords.slice(0, -1).map((pt, idx) => {
      const next = coords[idx + 1];
      return `
        <line x1="${pt.x.toFixed(1)}" y1="${pt.y.toFixed(1)}"
              x2="${next.x.toFixed(1)}" y2="${next.y.toFixed(1)}"
              stroke="url(#cartSegmentGrad)" stroke-width="2.6" stroke-linecap="round"/>
      `;
    }).join("");

    const pointsAndLabelsSvg = coords.map((pt) => `
      <line x1="${pt.x.toFixed(1)}" y1="${cPadT}" x2="${pt.x.toFixed(1)}" y2="${cPadT + cPlotH}"
            stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="2 4"/>
      <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${pt.isToday ? "5.2" : "4.2"}"
              fill="${pt.isToday ? "#fbbf24" : "#38bdf8"}" stroke="#0f172a" stroke-width="1.6"/>
      <text x="${pt.x.toFixed(1)}" y="${(pt.y - 8).toFixed(1)}"
            text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">${pt.count}</text>
      <text x="${pt.x.toFixed(1)}" y="${(cH - 10).toFixed(1)}"
            text-anchor="middle" fill="${pt.isToday ? "#fde68a" : "#94a3b8"}"
            font-size="10.5" font-weight="${pt.isToday ? "800" : "600"}">${pt.shortLbl}</text>
    `).join("");

    cartBox.innerHTML = `
      <svg viewBox="0 0 ${cW} ${cH}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cartSegmentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="65%" stop-color="#818cf8"/>
            <stop offset="100%" stop-color="#fbbf24"/>
          </linearGradient>
        </defs>
        ${gridAndYAxis}
        <line x1="${cPadL}" y1="${cPadT - 6}" x2="${cPadL}" y2="${cPadT + cPlotH}"
              stroke="rgba(226,232,240,0.45)" stroke-width="1.4"/>
        <polygon points="${cPadL},${cPadT - 11} ${cPadL - 3.5},${cPadT - 4} ${cPadL + 3.5},${cPadT - 4}" fill="rgba(226,232,240,0.55)"/>
        <polygon points="${cW - cPadR + 5},${cPadT + cPlotH} ${cW - cPadR - 2},${cPadT + cPlotH - 3.5} ${cW - cPadR - 2},${cPadT + cPlotH + 3.5}" fill="rgba(226,232,240,0.55)"/>
        ${segmentsSvg}
        ${pointsAndLabelsSvg}
      </svg>
    `;
  }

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

// --- ARMERIA ACCESSORI & GADGET ---
function renderShop() {
  const grid = document.getElementById("shop-list");
  if (!grid || !state) return;

  ensureStateStructure();
  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const coins = state.character.coins || 0;

  document.getElementById("shop-coins-pill").textContent = `🪙 ${coins} ${dict.shop_coins_word}`;
  document.getElementById("shop-equipped-summary").textContent = dict.shop_equipped_count
    .replace("{equipped}", state.equippedGear.length)
    .replace("{total}", HERO_GEAR_CATALOG.length)
    .replace("{owned}", state.ownedGear.length);

  grid.innerHTML = "";

  HERO_GEAR_CATALOG.forEach((item) => {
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

// --- QUIZ GIORNALIERO ---
function getDailyQuizForDate(lang, dateKey) {
  const pool = DAILY_QUIZZES[lang] || DAILY_QUIZZES.it;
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
  const quiz = getDailyQuizForDate(lang, todayKey);

  const alreadyAnsweredToday = state.quizState.answeredDate === todayKey;

  document.getElementById("quiz-subtitle").textContent = alreadyAnsweredToday
    ? dict.quiz_sub_done.replace("{date}", todayKey)
    : dict.quiz_sub_ready;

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
    addXpAndCoins(DAILY_QUIZ_XP, quiz.stat, true);
  } else {
    saveState();
    renderDailyQuiz();
  }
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
  localStorage.setItem(STORAGE_KEY, serialized);
  localStorage.setItem(LATEST_MIRROR_KEY, serialized);
}

function showApp() {
  document.getElementById("onboarding-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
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
  applyTranslations(lang);
  renderHero();
  renderStreakAndHonors();
  renderHeroAvatar();
  renderStats();
  renderQuests();
  renderChallenges();
  renderHistoryAndChart();
  renderDailyQuiz();
  renderShop();
  populateSettingsForm();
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

  const flameEl = document.getElementById("streak-flame");
  flameEl.className = "streak-flame";
  if (count >= 30) flameEl.classList.add("tier-3");
  else if (count >= 10) flameEl.classList.add("tier-2");
  else if (count >= 3) flameEl.classList.add("tier-1");

  document.getElementById("streak-count").textContent = count;
  document.getElementById("streak-label").textContent =
    count === 1 ? dict.streak_day_one : dict.streak_day_many;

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
        state.stats[stat] = clampStat(state.stats[stat] + 1);
        state.character.unspentStatPoints -= 1;
        saveState();
        renderAll();
        showToast(`${STAT_ICONS[stat]} ${dict["stat_" + stat]} -> ${state.stats[stat]}/${MAX_STAT_VALUE}!`);
      }
    });
  });
}

function renderQuests() {
  ensureStateStructure();
  const mainList = document.getElementById("main-quests-list");
  const sideList = document.getElementById("side-quests-list");
  const hardList = document.getElementById("hard-quest-list");
  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  if (!state.completedTodayMap[todayKey]) {
    state.completedTodayMap[todayKey] = {};
  }
  const dayMap = state.completedTodayMap[todayKey];

  mainList.innerHTML = "";
  state.quests.forEach((q) => {
    const slotKey = `main_${q.id}`;
    const isDone = Boolean(q.completed || dayMap[slotKey]);
    q.completed = isDone;
    if (isDone) dayMap[slotKey] = true;

    const icon = STAT_ICONS[q.stat] || "⭐";
    const label = dict["stat_" + q.stat] || "";
    const coinsReward = calculateCoinsForXp(q.xp);
    const coinLabel = coinsReward > 0 ? ` • +${coinsReward} 🪙` : "";
    const div = document.createElement("div");
    div.className = `item-card ${isDone ? "completed" : ""}`;
    div.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check main-quest-check" ${isDone ? "checked" : ""} data-id="${q.id}">
        <div>
          <span class="item-title">${q.title}</span>
          <span class="item-tags">+${q.xp} XP${coinLabel} • ${icon} ${label}</span>
        </div>
      </div>
    `;
    mainList.appendChild(div);
  });

  mainList.querySelectorAll(".main-quest-check").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      const quest = state.quests.find((item) => item.id === id);
      if (!quest) return;
      const slotKey = `main_${quest.id}`;
      const coinsReward = calculateCoinsForXp(quest.xp);

      if (e.target.checked && !quest.completed) {
        quest.completed = true;
        dayMap[slotKey] = true;
        logQuestCompletion(slotKey, quest.title, quest.xp, quest.stat);
        recordQuestProgressChange(1);
        addXpAndCoins(quest.xp, quest.stat);
      } else if (!e.target.checked && quest.completed) {
        quest.completed = false;
        delete dayMap[slotKey];
        unlogQuestCompletion(slotKey);
        recordQuestProgressChange(-1);
        state.character.xp = Math.max(0, state.character.xp - quest.xp);
        state.character.coins = Math.max(0, state.character.coins - coinsReward);
        saveState();
        renderAll();
      }
    });
  });

  sideList.innerHTML = "";
  const ds = state.dailySlots;
  const sideSlots = [
    {
      slotKey: "side1",
      labelText: dict.side_slot_1,
      selectedId: ds.side1Id,
      completed: Boolean(ds.side1Completed || dayMap.side1)
    },
    {
      slotKey: "side2",
      labelText: dict.side_slot_2,
      selectedId: ds.side2Id,
      completed: Boolean(ds.side2Completed || dayMap.side2)
    }
  ];

  sideSlots.forEach((slot) => {
    const chosen = SECONDARY_QUEST_OPTIONS.find((opt) => opt.id === slot.selectedId) || SECONDARY_QUEST_OPTIONS[0];
    const titleStr = chosen[lang] || chosen.it;
    const icon = STAT_ICONS[chosen.stat] || "🧭";
    const statLabel = dict["stat_" + chosen.stat] || "";
    const coinsReward = calculateCoinsForXp(chosen.xp);
    const coinLabel = coinsReward > 0 ? ` • +${coinsReward} 🪙` : "";

    const optionsHtml = SECONDARY_QUEST_OPTIONS.map((opt) => {
      const txt = opt[lang] || opt.it;
      const selAttr = opt.id === chosen.id ? "selected" : "";
      return `<option value="${opt.id}" ${selAttr}>${txt} (+${opt.xp} XP)</option>`;
    }).join("");

    const card = document.createElement("div");
    card.className = `item-card ${slot.completed ? "completed" : ""}`;
    card.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check side-quest-check" data-slot="${slot.slotKey}" ${slot.completed ? "checked" : ""}>
        <div class="quest-select-wrap">
          <span class="quest-slot-label">${slot.labelText}</span>
          <select class="quest-dropdown side-quest-select" data-slot="${slot.slotKey}">
            ${optionsHtml}
          </select>
          <span class="item-tags">${titleStr} • +${chosen.xp} XP${coinLabel} • ${icon} ${statLabel}</span>
        </div>
      </div>
    `;
    sideList.appendChild(card);
  });

  sideList.querySelectorAll(".side-quest-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const slotKey = e.target.dataset.slot;
      const newId = e.target.value;
      if (slotKey === "side1") {
        if (ds.side1Completed) {
          const prev = SECONDARY_QUEST_OPTIONS.find((o) => o.id === ds.side1Id) || SECONDARY_QUEST_OPTIONS[0];
          delete dayMap.side1;
          unlogQuestCompletion("side1");
          recordQuestProgressChange(-1);
          state.character.xp = Math.max(0, state.character.xp - prev.xp);
          state.character.coins = Math.max(0, state.character.coins - calculateCoinsForXp(prev.xp));
          ds.side1Completed = false;
        }
        ds.side1Id = newId;
      } else {
        if (ds.side2Completed) {
          const prev = SECONDARY_QUEST_OPTIONS.find((o) => o.id === ds.side2Id) || SECONDARY_QUEST_OPTIONS[1];
          delete dayMap.side2;
          unlogQuestCompletion("side2");
          recordQuestProgressChange(-1);
          state.character.xp = Math.max(0, state.character.xp - prev.xp);
          state.character.coins = Math.max(0, state.character.coins - calculateCoinsForXp(prev.xp));
          ds.side2Completed = false;
        }
        ds.side2Id = newId;
      }
      saveState();
      renderAll();
    });
  });

  sideList.querySelectorAll(".side-quest-check").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const slotKey = e.target.dataset.slot;
      const isSide1 = slotKey === "side1";
      const chosenId = isSide1 ? ds.side1Id : ds.side2Id;
      const wasDone = isSide1 ? ds.side1Completed : ds.side2Completed;
      const chosen = SECONDARY_QUEST_OPTIONS.find((o) => o.id === chosenId) || SECONDARY_QUEST_OPTIONS[0];
      const chosenTitle = chosen[lang] || chosen.it;
      const coinsReward = calculateCoinsForXp(chosen.xp);

      if (e.target.checked && !wasDone) {
        if (isSide1) ds.side1Completed = true;
        else ds.side2Completed = true;
        dayMap[slotKey] = true;
        logQuestCompletion(slotKey, chosenTitle, chosen.xp, chosen.stat);
        recordQuestProgressChange(1);
        addXpAndCoins(chosen.xp, chosen.stat);
      } else if (!e.target.checked && wasDone) {
        if (isSide1) ds.side1Completed = false;
        else ds.side2Completed = false;
        delete dayMap[slotKey];
        unlogQuestCompletion(slotKey);
        recordQuestProgressChange(-1);
        state.character.xp = Math.max(0, state.character.xp - chosen.xp);
        state.character.coins = Math.max(0, state.character.coins - coinsReward);
        saveState();
        renderAll();
      }
    });
  });

  hardList.innerHTML = "";
  const chosenHard = HARD_QUEST_OPTIONS.find((o) => o.id === ds.hardId) || HARD_QUEST_OPTIONS[0];
  const hardTitle = chosenHard[lang] || chosenHard.it;
  const hardIcon = STAT_ICONS[chosenHard.stat] || "🔥";
  const hardStatLabel = dict["stat_" + chosenHard.stat] || "";
  const isHardDone = Boolean(ds.hardCompleted || dayMap.hard1);
  const hardCoinsReward = calculateCoinsForXp(chosenHard.xp);
  const hardCoinLabel = hardCoinsReward > 0 ? ` • +${hardCoinsReward} 🪙` : "";

  const hardOptionsHtml = HARD_QUEST_OPTIONS.map((opt) => {
    const txt = opt[lang] || opt.it;
    const selAttr = opt.id === chosenHard.id ? "selected" : "";
    return `<option value="${opt.id}" ${selAttr}>${txt} (+${opt.xp} XP)</option>`;
  }).join("");

  const hardCard = document.createElement("div");
  hardCard.className = `item-card hard-quest-card ${isHardDone ? "completed" : ""}`;
  hardCard.innerHTML = `
    <div class="item-main">
      <input type="checkbox" class="quest-check hard-quest-check" ${isHardDone ? "checked" : ""}>
      <div class="quest-select-wrap">
        <span class="quest-slot-label" style="color:#fca5a5;">${dict.hard_slot_1}</span>
        <select class="quest-dropdown hard-quest-select">
          ${hardOptionsHtml}
        </select>
        <span class="item-tags">${hardTitle} • +${chosenHard.xp} XP${hardCoinLabel} • ${hardIcon} ${hardStatLabel}</span>
      </div>
    </div>
  `;
  hardList.appendChild(hardCard);

  hardList.querySelector(".hard-quest-select").addEventListener("change", (e) => {
    if (ds.hardCompleted) {
      const prev = HARD_QUEST_OPTIONS.find((o) => o.id === ds.hardId) || HARD_QUEST_OPTIONS[0];
      delete dayMap.hard1;
      unlogQuestCompletion("hard1");
      recordQuestProgressChange(-1);
      state.character.xp = Math.max(0, state.character.xp - prev.xp);
      state.character.coins = Math.max(0, state.character.coins - calculateCoinsForXp(prev.xp));
      ds.hardCompleted = false;
    }
    ds.hardId = e.target.value;
    saveState();
    renderAll();
  });

  hardList.querySelector(".hard-quest-check").addEventListener("change", (e) => {
    const chosen = HARD_QUEST_OPTIONS.find((o) => o.id === ds.hardId) || HARD_QUEST_OPTIONS[0];
    const titleStr = chosen[lang] || chosen.it;
    if (e.target.checked && !ds.hardCompleted) {
      ds.hardCompleted = true;
      dayMap.hard1 = true;
      logQuestCompletion("hard1", titleStr, chosen.xp, chosen.stat);
      recordQuestProgressChange(1);
      addXpAndCoins(chosen.xp, chosen.stat);
    } else if (!e.target.checked && ds.hardCompleted) {
      ds.hardCompleted = false;
      delete dayMap.hard1;
      unlogQuestCompletion("hard1");
      recordQuestProgressChange(-1);
      state.character.xp = Math.max(0, state.character.xp - chosen.xp);
      state.character.coins = Math.max(0, state.character.coins - calculateCoinsForXp(chosen.xp));
      saveState();
      renderAll();
    }
  });
}

function renderChallenges() {
  const weeklyContainer = document.getElementById("weekly-challenges-list");
  const monthlyContainer = document.getElementById("monthly-challenges-list");
  if (!weeklyContainer || !monthlyContainer || !state) return;

  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;
  const ct = state.challengeTracker;

  document.getElementById("challenges-cycle-info").textContent = dict.challenges_cycle_note
    .replace("{week}", ct.weekKey)
    .replace("{month}", ct.monthKey);

  const { weekly, monthly } = buildAutomaticChallenges(lang);

  const renderGroup = (items, container, claimedList, periodKey, badgePrefix) => {
    container.innerHTML = "";
    items.forEach((ch) => {
      const pct = Math.min(100, Math.round((ch.current / ch.target) * 100));
      const claimKey = `${periodKey}_${ch.id}`;
      const isDone = claimedList.includes(claimKey) || claimedList.includes(ch.id) || ch.current >= ch.target;
      const coinReward = calculateCoinsForXp(ch.xp);
      const coinText = coinReward > 0 ? ` • +${coinReward} 🪙` : "";

      const card = document.createElement("div");
      card.className = `boss-card ${isDone ? "completed" : ""}`;
      card.innerHTML = `
        <div class="boss-top">
          <strong>${badgePrefix} ${ch.title}</strong>
          <span class="badge">+${ch.xp} XP</span>
        </div>
        <div class="xp-labels">
          <span>${ch.current} / ${ch.target}</span>
          <span>${dict.challenge_reward_lbl}: +${ch.xp} XP${coinText}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill boss-fill" style="width: ${pct}%;"></div>
        </div>
        <div class="boss-actions">
          <span class="item-tags">${isDone ? dict.challenge_claimed : dict.challenge_in_progress}</span>
        </div>
      `;
      container.appendChild(card);
    });
  };

  renderGroup(weekly, weeklyContainer, ct.claimedWeeklyIds, ct.weekKey, "🗓️");
  renderGroup(monthly, monthlyContainer, ct.claimedMonthlyIds, ct.monthKey, "🌙");
}

function populateSettingsForm() {
  if (!state || !state.character) return;
  const c = state.character;
  document.getElementById("set-lang").value = c.lang || "it";
  document.getElementById("set-tz").value = c.timezone || "Europe/Rome";
  document.getElementById("set-name").value = c.name;
  document.getElementById("set-gender").value = c.gender || "male";
  document.getElementById("set-class").value = c.charClass;
  document.getElementById("set-difficulty").value = c.difficulty;
  document.getElementById("set-goal").value = c.goal;
}

// --- EVENTI & FORM ---
function bindEvents() {
  document.getElementById("btn-open-tutorial").addEventListener("click", () => openTutorial(0));
  document.getElementById("btn-close-tutorial").addEventListener("click", askCloseTutorial);
  document.getElementById("btn-tut-back-to-guide").addEventListener("click", () => {
    document.getElementById("tutorial-confirm-view").classList.add("hidden");
    document.getElementById("tutorial-slide-view").classList.remove("hidden");
  });
  document.getElementById("btn-tut-confirm-close").addEventListener("click", finalizeCloseTutorial);
  document.getElementById("btn-tutorial-prev").addEventListener("click", () => {
    if (currentTutorialIndex > 0) {
      currentTutorialIndex -= 1;
      renderTutorialSlide();
    }
  });
  document.getElementById("btn-tutorial-next").addEventListener("click", () => {
    const lang = state?.character?.lang || "it";
    const slides = (I18N[lang] || I18N.it).tutorial_slides;
    if (currentTutorialIndex < slides.length - 1) {
      currentTutorialIndex += 1;
      renderTutorialSlide();
    } else {
      askCloseTutorial();
    }
  });

  document.getElementById("btn-close-milestone").addEventListener("click", () => {
    document.getElementById("milestone-modal").classList.add("hidden");
    processNextMilestoneModal();
  });

  document.getElementById("char-lang").addEventListener("change", (e) => {
    applyTranslations(e.target.value);
  });

  document.getElementById("character-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = document.getElementById("char-lang").value;
    const timezone = document.getElementById("char-tz").value;
    const name = document.getElementById("char-name").value.trim();
    const gender = document.querySelector('input[name="char-gender"]:checked')?.value || "male";
    const charClass = document.querySelector('input[name="char-class"]:checked').value;
    const difficulty = document.getElementById("char-difficulty").value;
    const goal = document.getElementById("char-goal").value;

    const stats = { forza: 1, intelligenza: 1, disciplina: 1, salute: 1, energia: 1 };
    if (charClass === "Guerriero") stats.forza += 2;
    if (charClass === "Mago") stats.intelligenza += 2;
    if (charClass === "Assassino") stats.disciplina += 2;
    if (charClass === "Paladino") stats.salute += 2;
    if (charClass === "Avventuriero") stats.energia += 2;

    const todayKey = getLocalDateKey(timezone);

    state = {
      character: {
        name,
        gender,
        charClass,
        difficulty,
        goal,
        lang,
        timezone,
        level: 1,
        xp: 0,
        coins: 0,
        unspentStatPoints: 0
      },
      streak: {
        count: 1,
        unlockedMilestones: [],
        equippedHonorific: null
      },
      quizState: {
        answeredDate: null,
        selectedIndex: null,
        isCorrect: null
      },
      challengeTracker: {
        weekKey: getWeekKey(todayKey),
        weeklyQuestsCompleted: 0,
        weeklyFullDays: 0,
        weeklyActiveDays: 1,
        claimedWeeklyIds: [],
        monthKey: getMonthKey(todayKey),
        monthlyQuestsCompleted: 0,
        monthlyActiveDays: 1,
        claimedMonthlyIds: []
      },
      dailySlots: {
        side1Id: SECONDARY_QUEST_OPTIONS[0].id,
        side1Completed: false,
        side2Id: SECONDARY_QUEST_OPTIONS[1].id,
        side2Completed: false,
        hardId: HARD_QUEST_OPTIONS[0].id,
        hardCompleted: false
      },
      completedTodayMap: {
        [todayKey]: {}
      },
      completedQuestLog: [],
      ownedGear: [],
      equippedGear: [],
      hasSeenTutorial: false,
      lastActiveDate: todayKey,
      lastDailyBonusDate: todayKey,
      stats,
      statXp: { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 },
      quests: getDefaultMainQuests(lang),
      history: []
    };

    saveState();
    showApp();
  });

  document.getElementById("settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newLang = document.getElementById("set-lang").value;
    const newTz = document.getElementById("set-tz").value;

    state.character.lang = newLang;
    state.character.timezone = newTz;
    state.character.name = document.getElementById("set-name").value.trim();
    state.character.gender = document.getElementById("set-gender").value || "male";
    state.character.charClass = document.getElementById("set-class").value;
    state.character.difficulty = document.getElementById("set-difficulty").value;
    state.character.goal = document.getElementById("set-goal").value;

    saveState();
    renderAll();
    startLiveClock();
    showToast(I18N[newLang].toast_settings_saved);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
    });
  });

  document.getElementById("btn-force-reset-day").addEventListener("click", () => {
    ensureStateStructure();
    const tz = state.character.timezone || "Europe/Rome";
    const prevStreak = state.streak.count || 0;
    const todayKey = getLocalDateKey(tz);
    state.streak.count = prevStreak + 1;
    syncChallengePeriods(todayKey);
    state.challengeTracker.weeklyActiveDays += 1;
    state.challengeTracker.monthlyActiveDays += 1;
    state.completedTodayMap[todayKey] = {};
    state.quests.forEach((q) => (q.completed = false));
    state.dailySlots.side1Completed = false;
    state.dailySlots.side2Completed = false;
    state.dailySlots.hardCompleted = false;
    resetDailyQuizState(todayKey);
    state.lastActiveDate = todayKey;
    state.lastDailyBonusDate = todayKey;
    addXpAndCoins(DAILY_LOGIN_XP, "disciplina", false);
    checkNewMilestones(prevStreak, state.streak.count);
    evaluateAutomaticChallengeRewards();
    saveState();
    renderAll();
    showToast(
      I18N[state.character.lang || "it"].toast_daily_bonus
        .replace("{xp}", DAILY_LOGIN_XP)
        .replace("{streak}", state.streak.count)
    );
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
        if (imported && (imported.character || imported.stats || imported.quests)) {
          state = mergeTwoStates(state, imported);
          ensureStateStructure();
          saveState();
          renderAll();
          startLiveClock();
          showToast("✅ Backup unito senza perdere i progressi!");
        }
      } catch {
        alert("JSON Error");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    const lang = state.character.lang || "it";
    if (confirm(I18N[lang].confirm_reset)) {
      getAllSaveKeys().forEach((k) => localStorage.removeItem(k));
      location.reload();
    }
  });
}

// --- NOTIFICHE TOAST ---
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

init();
