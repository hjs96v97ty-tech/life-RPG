const STORAGE_KEY = "life_rpg_save_v11";
const DAILY_LOGIN_XP = 10;
const DAILY_QUIZ_XP = 20;
const MAX_STAT_VALUE = 100;

const STREAK_MILESTONES = [
  { days: 3, emblem: "🔥", it: "Il Costante", en: "The Steady" },
  { days: 10, emblem: "⚡", it: "L'Inarrestabile", en: "The Unstoppable" },
  { days: 30, emblem: "🛡️", it: "Veterano della Routine", en: "Routine Veteran" },
  { days: 100, emblem: "⏳", it: "Guardiano del Tempo", en: "Timekeeper" },
  { days: 200, emblem: "🏛️", it: "Titano della Disciplina", en: "Discipline Titan" },
  { days: 300, emblem: "👑", it: "Leggenda Vivente", en: "Living Legend" }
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
    tab_quiz: "🧠 Quiz Giornaliero",
    tab_shop: "🛒 Negozio",
    tab_settings: "⚙️ Impostazioni",
    title_daily: "Missioni Quotidiane",
    auto_reset_note: "Si resettano automaticamente a mezzanotte (ora locale)",
    btn_new_quest: "+ Nuova Missione",
    ph_quest: "Nome missione (es. Allenamento calisthenics)",
    btn_save: "Salva",
    title_challenges: "Sfide Settimanali & Mensili Automatiche",
    challenges_cycle_note: "Avanzano in base alle missioni giornaliere e alla tua costanza • Settimana: {week} • Mese: {month}",
    weekly_challenges_title: "🗓️ Sfide Settimanali (4)",
    monthly_challenges_title: "🌙 Sfide Mensili (2)",
    challenge_claimed: "✅ Completata e riscattata",
    challenge_in_progress: "⏳ Avanza completando le missioni giornaliere",
    challenge_reward_lbl: "Premio",
    toast_challenge_done: "🏆 Sfida completata: {title} (+{xp} XP)!",
    title_quiz: "Quiz Giornaliero",
    quiz_sub_ready: "Una domanda diversa ogni giorno — risposta esatta: +20 XP",
    quiz_sub_done: "Quiz completato per oggi ({date}). Torna domani per una nuova domanda!",
    quiz_correct_msg: "✅ Risposta esatta! Hai guadagnato +20 XP! ",
    quiz_wrong_msg: "❌ Risposta non corretta per oggi. ",
    title_shop: "Negozio delle Ricompense",
    btn_new_reward: "+ Nuova Ricompensa",
    ph_reward: "Nome ricompensa (es. Serata pizza)",
    ph_cost: "Costo monete",
    btn_add: "Aggiungi",
    title_history: "📜 Storico Ricompense Riscattate",
    no_history: "Nessuna ricompensa riscattata finora.",
    settings_profile_title: "Preferenze, Lingua e Fuso Orario",
    settings_profile_desc: "Modifica l'identità del tuo eroe (maschio o femmina), la classe, la lingua dell'app o il paese per l'orologio e il reset automatico.",
    btn_save_settings: "💾 Salva Modifiche",
    settings_backup_title: "Gestione Salvataggi e Backup",
    settings_backup_desc: "I dati vengono salvati automaticamente nel tuo browser. Puoi esportare un file di backup per conservarlo o spostarlo su un altro dispositivo.",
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
    shop_coins: "monete",
    shop_redeem: "Riscatta Ricompensa",
    shop_insufficient: "Monete insufficienti",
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
        body: "Scegli all'inizio (e modifica quando vuoi nelle Impostazioni) se essere Maschio o Femmina e la tua Classe. Potenziando le barre da 0 a 100 migliori armatura, arma, aura e dettagli del tuo personaggio sul piedistallo!"
      },
      {
        icon: "📜",
        title: "Missioni Quotidiane",
        body: "Spunta le attività che completi ogni giorno per guadagnare XP, monete (🪙) e far salire le barre degli attributi. A mezzanotte (nell'ora del paese scelto) si resettano da sole: se salti un giorno non perdi XP."
      },
      {
        icon: "🐉",
        title: "Sfide Settimanali (4) & Mensili (2)",
        body: "Non si modificano a mano e non si superano a caso: avanzano in automatico in base alle missioni giornaliere completate e alla tua costanza. Al completamento incassi il premio XP!"
      },
      {
        icon: "🧠",
        title: "Quiz Giornaliero (+20 XP)",
        body: "Ogni giorno trovi una domanda diversa su salute e spirito di LIFE RPG. Se rispondi correttamente guadagni +20 XP (e relative monete) per far crescere il personaggio e le statistiche."
      },
      {
        icon: "🔥",
        title: "Serie, Negozio e Impostazioni",
        body: "Entrare ogni giorno fa crescere la fiamma 🔥 (sbloccando soprannomi ai giorni 3, 10, 30, 100, 200 e 300). Usa le monete nel Negozio per ricompense reali e gestisci lingua, fuso orario e backup (.json) nelle Impostazioni."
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
    tab_quiz: "🧠 Daily Quiz",
    tab_shop: "🛒 Shop",
    tab_settings: "⚙️ Settings",
    title_daily: "Daily Quests",
    auto_reset_note: "Automatically resets at midnight (local time)",
    btn_new_quest: "+ New Quest",
    ph_quest: "Quest name (e.g. Calisthenics workout)",
    btn_save: "Save",
    title_challenges: "Automatic Weekly & Monthly Challenges",
    challenges_cycle_note: "Driven by completed daily quests and consistency • Week: {week} • Month: {month}",
    weekly_challenges_title: "🗓️ Weekly Challenges (4)",
    monthly_challenges_title: "🌙 Monthly Challenges (2)",
    challenge_claimed: "✅ Completed & claimed",
    challenge_in_progress: "⏳ Progresses via daily quests & consistency",
    challenge_reward_lbl: "Reward",
    toast_challenge_done: "🏆 Challenge complete: {title} (+{xp} XP)!",
    title_quiz: "Daily Quiz",
    quiz_sub_ready: "A fresh question every day — right answer: +20 XP",
    quiz_sub_done: "Today's quiz completed ({date}). Come back tomorrow for a new question!",
    quiz_correct_msg: "✅ Spot on! You earned +20 XP! ",
    quiz_wrong_msg: "❌ Not quite right for today. ",
    title_shop: "Rewards Shop",
    btn_new_reward: "+ New Reward",
    ph_reward: "Reward name (e.g. Pizza night)",
    ph_cost: "Coin cost",
    btn_add: "Add",
    title_history: "📜 Redeemed Rewards History",
    no_history: "No rewards redeemed yet.",
    settings_profile_title: "Preferences, Language & Timezone",
    settings_profile_desc: "Edit your hero's identity (male or female), class, app language, or country for the real-time clock and automatic daily reset.",
    btn_save_settings: "💾 Save Changes",
    settings_backup_title: "Saves & Backup Management",
    settings_backup_desc: "Data is automatically saved in your browser. Export a backup file to keep it safe or transfer it to another device.",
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
    shop_coins: "coins",
    shop_redeem: "Redeem Reward",
    shop_insufficient: "Not enough coins",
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
        body: "Pick Male or Female and your Class at start (and update them anytime in Settings). Raising your 0–100 attribute bars upgrades your hero's armor, weapon, aura, and details on the pedestal!"
      },
      {
        icon: "📜",
        title: "Daily Quests",
        body: "Check off tasks you complete each day to earn XP, coins (🪙), and raise your attribute bars. They reset automatically at midnight (in your chosen timezone)—skipping a day never costs you XP."
      },
      {
        icon: "🐉",
        title: "Weekly (4) & Monthly (2) Challenges",
        body: "No manual editing or fake clicks: challenges progress automatically based on your completed daily quests and consistency. Reaching the target grants the XP reward automatically!"
      },
      {
        icon: "🧠",
        title: "Daily Quiz (+20 XP)",
        body: "Each day brings a fresh question about health and LIFE RPG's mindset. Answering right rewards +20 XP (plus coins) to boost your level and stats."
      },
      {
        icon: "🔥",
        title: "Streaks, Shop & Settings",
        body: "Checking in daily grows your flame 🔥 (unlocking honorifics on days 3, 10, 30, 100, 200, and 300). Spend coins in the Shop on real-life rewards and manage language, timezone, and .json backups in Settings."
      }
    ]
  }
};

function getDefaultQuests(lang) {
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

function getDefaultRewards(lang) {
  if (lang === "en") {
    return [
      { id: 1, title: "30 mins extra video games", cost: 50 },
      { id: 2, title: "Movie night", cost: 80 },
      { id: 3, title: "Special outing", cost: 150 },
      { id: 4, title: "Small desired purchase", cost: 300 }
    ];
  }
  return [
    { id: 1, title: "30 minuti di videogiochi extra", cost: 50 },
    { id: 2, title: "Serata film", cost: 80 },
    { id: 3, title: "Uscita speciale", cost: 150 },
    { id: 4, title: "Piccolo acquisto desiderato", cost: 300 }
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

function ensureStateStructure() {
  if (!state.character.gender) {
    state.character.gender = "male";
  }

  const tz = state?.character?.timezone || "Europe/Rome";
  const todayKey = state.lastActiveDate || getLocalDateKey(tz);
  const weekKey = getWeekKey(todayKey);
  const monthKey = getMonthKey(todayKey);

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
  if (state.stats) {
    Object.keys(STAT_ICONS).forEach((k) => {
      state.stats[k] = clampStat(state.stats[k]);
    });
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

function buildAutomaticChallenges(lang) {
  ensureStateStructure();
  const ct = state.challengeTracker;
  const isEn = lang === "en";
  const streakDays = state.streak?.count || 1;
  const totalQuestsCount = Math.max(1, (state.quests || []).length);
  const fullDayTarget = Math.min(totalQuestsCount, 5);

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

  weekly.forEach((ch) => {
    if (ch.current >= ch.target && !ct.claimedWeeklyIds.includes(ch.id)) {
      ct.claimedWeeklyIds.push(ch.id);
      addXpAndCoins(ch.xp, ch.stat, false);
      showToast(dict.toast_challenge_done.replace("{title}", ch.title).replace("{xp}", ch.xp));
    }
  });

  monthly.forEach((ch) => {
    if (ch.current >= ch.target && !ct.claimedMonthlyIds.includes(ch.id)) {
      ct.claimedMonthlyIds.push(ch.id);
      addXpAndCoins(ch.xp, ch.stat, false);
      showToast(dict.toast_challenge_done.replace("{title}", ch.title).replace("{xp}", ch.xp));
    }
  });
}

function recordQuestProgressChange(delta) {
  const tz = state.character.timezone || "Europe/Rome";
  const todayKey = getLocalDateKey(tz);
  syncChallengePeriods(todayKey);

  const ct = state.challengeTracker;
  ct.weeklyQuestsCompleted = Math.max(0, ct.weeklyQuestsCompleted + delta);
  ct.monthlyQuestsCompleted = Math.max(0, ct.monthlyQuestsCompleted + delta);

  const completedToday = state.quests.filter((q) => q.completed).length;
  const fullDayTarget = Math.min(Math.max(1, state.quests.length), 5);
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

    state.quests.forEach((q) => (q.completed = false));
    resetDailyQuizState(todayKey);
    state.lastActiveDate = todayKey;

    addXpAndCoins(DAILY_LOGIN_XP, "disciplina", false);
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

// --- AVATAR DINAMICO SUL PIEDISTALLO (MASCHIO / FEMMINA + EVOLUZIONE 0-100) ---
function renderHeroAvatar() {
  const container = document.getElementById("hero-avatar-container");
  if (!container || !state) return;

  const s = state.stats;
  const charClass = state.character.charClass || "Guerriero";
  const gender = state.character.gender === "female" ? "female" : "male";
  const lang = state.character.lang || "it";
  const dict = I18N[lang] || I18N.it;

  document.getElementById("hero-gender-badge").textContent =
    gender === "female" ? dict.stage_hero_female : dict.stage_hero_male;

  const totalPower = clampStat(s.forza) + clampStat(s.intelligenza) + clampStat(s.disciplina) + clampStat(s.salute) + clampStat(s.energia);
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
    Guerriero: { cloak: "#1d3557", cloakDark: "#0f1e36", trim: "#f59e0b", gem: "#ef4444" },
    Mago: { cloak: "#4c1d95", cloakDark: "#2e1065", trim: "#38bdf8", gem: "#a855f7" },
    Assassino: { cloak: "#1e293b", cloakDark: "#0f172a", trim: "#10b981", gem: "#34d399" },
    Paladino: { cloak: "#78350f", cloakDark: "#451a03", trim: "#fbbf24", gem: "#fde047" },
    Avventuriero: { cloak: "#065f46", cloakDark: "#022c22", trim: "#fb923c", gem: "#38bdf8" }
  };
  const theme = classThemes[charClass] || classThemes.Guerriero;

  // Proporzioni Maschio vs Femmina + Forza
  const shoulderSpread = Math.round((clampStat(s.forza) / 100) * (gender === "male" ? 11 : 7));
  const leftShoulderX = (gender === "male" ? 78 : 83) - shoulderSpread;
  const rightShoulderX = (gender === "male" ? 142 : 137) + shoulderSpread;
  const leftWaistX = gender === "male" ? 87 : 91;
  const rightWaistX = gender === "male" ? 133 : 129;

  const chestStroke = disLvl >= 2 ? "#fbbf24" : disLvl === 1 ? "#94a3b8" : "#475569";
  const chestFill = disLvl >= 3 ? "#334155" : disLvl >= 1 ? "#1e293b" : "#151a26";
  const pedestalGlowOpacity = (0.28 + (clampStat(s.salute) / 100) * 0.62).toFixed(2);
  const pedestalColor = salLvl >= 2 ? "#10b981" : "#6366f1";

  // Capelli Maschio vs Femmina
  const hairSvg = gender === "female"
    ? `
      <path d="M90,54 C88,30 132,30 130,54 L135,104 C130,108 124,104 123,96 L122,60 L98,60 L97,96 C96,104 90,108 85,104 Z"
            fill="#2b1e1a" stroke="#140e0c" stroke-width="1.2"/>
      <path d="M93,48 C96,35 124,35 127,48 C118,41 102,41 93,48 Z" fill="#4a352f"/>
    `
    : `
      <path d="M92,52 C92,33 128,33 128,52 C123,43 114,41 110,45 C105,40 96,43 92,52 Z"
            fill="#261d18" stroke="#111827" stroke-width="1.2"/>
      <path d="M96,44 Q110,36 124,44" fill="none" stroke="#574438" stroke-width="1.6" stroke-linecap="round"/>
    `;

  // Arma
  let weaponSvg = "";
  const bladeLen = 80 + strLvl * 14;
  const bladeGlow = strLvl >= 2 ? `filter="url(#goldGlow)"` : "";
  if (charClass === "Mago") {
    weaponSvg = `
      <g ${bladeGlow}>
        <line x1="170" y1="60" x2="170" y2="218" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <polygon points="170,40 180,56 170,70 160,56" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6"/>
        ${intLvl >= 2 ? `<circle cx="170" cy="56" r="${15 + intLvl * 2}" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3"/>` : ""}
      </g>`;
  } else if (charClass === "Assassino") {
    weaponSvg = `
      <g ${bladeGlow}>
        <polygon points="165,128 172,128 168.5,${128 + 44 + strLvl * 6}" fill="#e2e8f0"/>
        <rect x="160" y="124" width="17" height="4.5" rx="2" fill="${theme.trim}"/>
        <polygon points="47,128 54,128 50.5,${128 + 44 + strLvl * 6}" fill="#e2e8f0"/>
        <rect x="42" y="124" width="17" height="4.5" rx="2" fill="${theme.trim}"/>
      </g>`;
  } else {
    weaponSvg = `
      <g ${bladeGlow}>
        <polygon points="166,124 174,124 170,${124 + bladeLen}" fill="${strLvl >= 3 ? "#fef08a" : "#cbd5e1"}"/>
        <line x1="170" y1="128" x2="170" y2="${124 + bladeLen - 8}" stroke="#94a3b8" stroke-width="1.2"/>
        <rect x="157" y="120" width="26" height="5" rx="2" fill="${theme.trim}"/>
        <rect x="167.5" y="107" width="5" height="13" fill="#78350f"/>
        <circle cx="170" cy="105" r="4" fill="${theme.trim}"/>
      </g>`;
  }

  let offhandSvg = "";
  if (disLvl >= 1 && charClass !== "Assassino") {
    const shieldScale = 0.86 + disLvl * 0.1;
    offhandSvg = `
      <g transform="translate(45, 128) scale(${shieldScale})">
        <path d="M-15,-17 L15,-17 L15,6 C15,19 0,27 0,27 C0,27 -15,19 -15,6 Z"
              fill="#1e293b" stroke="${theme.trim}" stroke-width="2.5"/>
        <path d="M-9,-11 L9,-11 L9,4 C9,12 0,18 0,18 C0,18 -9,12 -9,4 Z"
              fill="none" stroke="rgba(253,230,138,0.28)" stroke-width="1"/>
        <circle cx="0" cy="2" r="4.5" fill="${theme.gem}"/>
      </g>`;
  }

  const arcaneAuraSvg = intLvl >= 1 ? `
    <g opacity="${0.35 + intLvl * 0.2}">
      <circle cx="110" cy="96" r="${48 + intLvl * 8}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="6 5"/>
      ${intLvl >= 2 ? `<polygon points="110,34 114,42 106,42" fill="#38bdf8"/>` : ""}
      ${intLvl >= 3 ? `<circle cx="110" cy="96" r="78" fill="none" stroke="#818cf8" stroke-width="1" stroke-dasharray="3 6"/>` : ""}
    </g>` : "";

  const energySparksSvg = eneLvl >= 1 ? `
    <g stroke="#e879f9" stroke-width="2" fill="none" stroke-linecap="round" opacity="${0.45 + eneLvl * 0.18}">
      <polyline points="54,74 63,66 58,64 68,53"/>
      <polyline points="166,74 157,66 162,64 152,53"/>
      ${eneLvl >= 2 ? `<polyline points="44,162 55,154 50,150 61,141"/>` : ""}
      ${eneLvl >= 3 ? `<polyline points="176,162 165,154 170,150 159,141"/>` : ""}
    </g>` : "";

  const pauldronsSvg = (strLvl >= 1 || disLvl >= 1) ? `
    <path d="M${leftShoulderX},78 Q${leftShoulderX - 15},86 ${leftShoulderX - 13},103 L${leftShoulderX + 6},97 Z"
          fill="${chestFill}" stroke="${theme.trim}" stroke-width="2"/>
    <path d="M${rightShoulderX},78 Q${rightShoulderX + 15},86 ${rightShoulderX + 13},103 L${rightShoulderX - 6},97 Z"
          fill="${chestFill}" stroke="${theme.trim}" stroke-width="2"/>` : "";

  const crownSvg = rankIdx >= 3 ? `
    <path d="M94,35 L99,26 L105,33 L110,23 L115,33 L121,26 L126,35 Z"
          fill="${theme.trim}" stroke="#fef08a" stroke-width="1"/>` : "";

  container.innerHTML = `
    <svg viewBox="0 0 220 268" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${pedestalColor}" stop-opacity="${pedestalGlowOpacity}"/>
          <stop offset="100%" stop-color="${pedestalColor}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="cloakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${theme.cloak}"/>
          <stop offset="100%" stop-color="${theme.cloakDark}"/>
        </linearGradient>
        <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#f59e0b" flood-opacity="0.85"/>
        </filter>
      </defs>

      ${arcaneAuraSvg}
      ${energySparksSvg}

      <!-- Piedistallo Runico -->
      <ellipse cx="110" cy="235" rx="76" ry="22" fill="url(#pedestalGlow)"/>
      <ellipse cx="110" cy="235" rx="60" ry="15" fill="#0d111c" stroke="${theme.trim}" stroke-width="2"/>
      <ellipse cx="110" cy="235" rx="45" ry="10" fill="none" stroke="${pedestalColor}" stroke-width="1.2" stroke-dasharray="5 4"/>

      <!-- Mantello -->
      <path d="M${leftShoulderX + 2},82 L${leftShoulderX - 10},198 L${rightShoulderX + 10},198 L${rightShoulderX - 2},82 Z"
            fill="url(#cloakGrad)" stroke="${theme.trim}" stroke-width="1.5"/>

      <!-- Gambe & Stivali -->
      <rect x="92" y="152" width="13" height="68" rx="5" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
      <rect x="115" y="152" width="13" height="68" rx="5" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
      <path d="M89,198 L106,198 L106,227 L86,227 Z" fill="#0f172a" stroke="${disLvl >= 2 ? theme.trim : "#475569"}" stroke-width="1.5"/>
      <path d="M114,198 L131,198 L134,227 L114,227 Z" fill="#0f172a" stroke="${disLvl >= 2 ? theme.trim : "#475569"}" stroke-width="1.5"/>

      <!-- Busto & Corazza -->
      <path d="M${leftShoulderX},78 L${rightShoulderX},78 L${rightWaistX},154 L${leftWaistX},154 Z"
            fill="${chestFill}" stroke="${chestStroke}" stroke-width="2.2"/>

      <!-- Cintura con Fibbia Dorata -->
      <rect x="${leftWaistX - 1}" y="142" width="${rightWaistX - leftWaistX + 2}" height="10" rx="3" fill="#451a03" stroke="${theme.trim}" stroke-width="1.5"/>
      <rect x="104" y="140" width="12" height="14" rx="2" fill="${theme.trim}"/>

      <!-- Nucleo Vitale sul petto (Salute) -->
      <circle cx="110" cy="108" r="${6 + salLvl * 1.4}" fill="${theme.gem}" stroke="#fff" stroke-width="1.2" opacity="${0.65 + salLvl * 0.11}"/>

      <!-- Braccia -->
      <rect x="${leftShoulderX - 13}" y="84" width="13" height="58" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <rect x="${rightShoulderX}" y="84" width="13" height="58" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>

      ${pauldronsSvg}
      ${offhandSvg}
      ${weaponSvg}

      <!-- Testa, Capelli & Occhi -->
      <circle cx="110" cy="54" r="17.5" fill="#e6baa0" stroke="#1e293b" stroke-width="1.5"/>
      ${hairSvg}
      <circle cx="104" cy="54.5" r="2" fill="#0f172a"/>
      <circle cx="116" cy="54.5" r="2" fill="#0f172a"/>
      ${crownSvg}
    </svg>
  `;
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

  const phMap = {
    "new-quest-title": "ph_quest",
    "new-reward-title": "ph_reward",
    "new-reward-cost": "ph_cost"
  };
  Object.keys(phMap).forEach((id) => {
    const el = document.getElementById(id);
    if (el && dict[phMap[id]]) el.placeholder = dict[phMap[id]];
  });

  const ethicsEl = document.getElementById("ethics-text");
  if (ethicsEl) ethicsEl.innerHTML = dict.ethics;
}

function init() {
  populateTimezones();
  bindEvents();

  const savedV4 = localStorage.getItem(STORAGE_KEY);
  const savedV3 = localStorage.getItem("life_rpg_save_v3");
  const savedV2 = localStorage.getItem("life_rpg_save_v2");
  const savedV1 = localStorage.getItem("life_rpg_save_v1");

  if (savedV4) {
    state = JSON.parse(savedV4);
    ensureStateStructure();
    showApp();
  } else if (savedV3 || savedV2 || savedV1) {
    state = JSON.parse(savedV3 || savedV2 || savedV1);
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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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

  const earnedCoins = Math.floor(xpAmount / 5);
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
    } else {
      showToast(`+${xpAmount} XP | +${earnedCoins} 🪙`);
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
  const list = document.getElementById("quests-list");
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
  list.innerHTML = "";

  state.quests.forEach((q) => {
    const icon = STAT_ICONS[q.stat] || "⭐";
    const label = dict["stat_" + q.stat] || "";
    const div = document.createElement("div");
    div.className = `item-card ${q.completed ? "completed" : ""}`;
    div.innerHTML = `
      <div class="item-main">
        <input type="checkbox" class="quest-check" ${q.completed ? "checked" : ""} data-id="${q.id}">
        <div>
          <span class="item-title">${q.title}</span>
          <span class="item-tags">+${q.xp} XP • +${Math.floor(q.xp / 5)} 🪙 • ${icon} ${label}</span>
        </div>
      </div>
      <button class="btn-icon-del" data-id="${q.id}">✕</button>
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
        recordQuestProgressChange(1);
        addXpAndCoins(quest.xp, quest.stat);
      } else if (!e.target.checked && quest.completed) {
        quest.completed = false;
        recordQuestProgressChange(-1);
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
      renderChallenges();
    });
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

  const renderGroup = (items, container, claimedList, badgePrefix) => {
    container.innerHTML = "";
    items.forEach((ch) => {
      const pct = Math.min(100, Math.round((ch.current / ch.target) * 100));
      const isDone = claimedList.includes(ch.id) || ch.current >= ch.target;

      const card = document.createElement("div");
      card.className = `boss-card ${isDone ? "completed" : ""}`;
      card.innerHTML = `
        <div class="boss-top">
          <strong>${badgePrefix} ${ch.title}</strong>
          <span class="badge">+${ch.xp} XP</span>
        </div>
        <div class="xp-labels">
          <span>${ch.current} / ${ch.target}</span>
          <span>${dict.challenge_reward_lbl}: +${ch.xp} XP • +${Math.floor(ch.xp / 5)} 🪙</span>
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

  renderGroup(weekly, weeklyContainer, ct.claimedWeeklyIds, "🗓️");
  renderGroup(monthly, monthlyContainer, ct.claimedMonthlyIds, "🌙");
}

function renderShop() {
  const grid = document.getElementById("shop-list");
  const lang = state.character.lang || "it";
  const dict = I18N[lang];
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
        <p class="gold reward-cost-label">🪙 ${r.cost} ${dict.shop_coins}</p>
        <button class="btn ${canAfford ? "btn-primary" : "btn-secondary"} btn-full btn-buy" data-id="${r.id}" ${!canAfford ? "disabled" : ""}>
          ${canAfford ? dict.shop_redeem : dict.shop_insufficient}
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
        const tz = state.character.timezone || "Europe/Rome";
        const dateStr = getLocalDateKey(tz);
        state.history.unshift(`${dateStr} — ${reward.title} (-${reward.cost} 🪙)`);
        saveState();
        renderAll();
        showToast(`🎁 ${reward.title}!`);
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
    : `<li>${dict.no_history}</li>`;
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
      hasSeenTutorial: false,
      lastActiveDate: todayKey,
      stats,
      statXp: { forza: 0, intelligenza: 0, disciplina: 0, salute: 0, energia: 0 },
      quests: getDefaultQuests(lang),
      rewards: getDefaultRewards(lang),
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
    state.quests.forEach((q) => (q.completed = false));
    resetDailyQuizState(todayKey);
    state.lastActiveDate = todayKey;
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

  document.getElementById("btn-toggle-quest-form").addEventListener("click", () => {
    document.getElementById("add-quest-form").classList.toggle("hidden");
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
    renderChallenges();
    e.target.reset();
    e.target.classList.add("hidden");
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
          ensureStateStructure();
          saveState();
          renderAll();
          startLiveClock();
          showToast("✅ Backup OK!");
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
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem("life_rpg_save_v3");
      localStorage.removeItem("life_rpg_save_v2");
      localStorage.removeItem("life_rpg_save_v1");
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
