// =============================================
//   BEM DISCOVERY — Quiz Engine
// =============================================

const scores = { DATA: 0, MANAGEMENT: 0, INTERNATIONAL: 0, AGRO: 0, INDUSTRIE: 0, ENTREPRENEURIAT: 0 };
let currentQuestion = 0;
let sliderValue = 50;
let activeScreen = null;
let isTransitioningScreen = false;
let questionTransitioning = false;
let questionStartedAt = 0;
const answerDurations = [];

const questions = [
  // ── PHASE 1 : INSTINCT (curseurs) ──────────────────────────
  {
    id: 1, phase: 1, phaseLabel: "Instinct", type: "slider",
    left:  { icon: "AN", text: "Analyser les données avec précision" },
    right: { icon: "CR", text: "Imaginer des solutions créatives" },
    leftScore:  { DATA: 2 },
    rightScore: { MANAGEMENT: 2 }
  },
  {
    id: 2, phase: 1, phaseLabel: "Instinct", type: "slider",
    left:  { icon: "OB", text: "Celui qui analyse en silence" },
    right: { icon: "LD", text: "Celui qui prend la parole et dirige" },
    leftScore:  { DATA: 2 },
    rightScore: { MANAGEMENT: 2 }
  },
  {
    id: 3, phase: 1, phaseLabel: "Instinct", type: "slider",
    left:  { icon: "TI", text: "Travailler avec des logiciels et des modèles" },
    right: { icon: "RH", text: "Travailler directement avec des personnes" },
    leftScore:  { DATA: 2 },
    rightScore: { MANAGEMENT: 2 }
  },
  {
    id: 4, phase: 1, phaseLabel: "Instinct", type: "slider",
    left:  { icon: "AF", text: "Développer et transformer l'Afrique" },
    right: { icon: "GL", text: "Travailler et voyager dans le monde entier" },
    leftScore:  { AGRO: 2 },
    rightScore: { INTERNATIONAL: 2 }
  },

  // ── PHASE 2 : PRÉFÉRENCES (choix A/B/C) ───────────────────
  {
    id: 5, phase: 2, phaseLabel: "Préférences", type: "choice",
    question: "Quel sujet te passionne le plus ?",
    options: [
      { icon: "DA", label: "Statistiques & Données", scores: { DATA: 3 } },
      { icon: "ST", label: "Business & Stratégie",   scores: { MANAGEMENT: 3 } },
      { icon: "AG", label: "Agriculture & Industrie", scores: { AGRO: 3 } }
    ]
  },
  {
    id: 6, phase: 2, phaseLabel: "Préférences", type: "choice",
    question: "Quel type de projet t'excite le plus ?",
    options: [
      { icon: "AI", label: "Un algorithme qui analyse des données massives", scores: { DATA: 3 } },
      { icon: "UP", label: "Lancer une startup ambitieuse",                  scores: { ENTREPRENEURIAT: 3 } },
      { icon: "IN", label: "Créer une entreprise agroalimentaire africaine", scores: { AGRO: 3 } }
    ]
  },
  {
    id: 7, phase: 2, phaseLabel: "Préférences", type: "choice",
    question: "Quel stage te ferait rêver ?",
    options: [
      { icon: "TE", label: "Analyste dans une entreprise tech",            scores: { DATA: 3 } },
      { icon: "IN", label: "Business developer à l'international",          scores: { INTERNATIONAL: 3 } },
      { icon: "OP", label: "Gestion d'une production industrielle",         scores: { INDUSTRIE: 3 } }
    ]
  },

  // ── PHASE 3 : CHOIX VISUELS ────────────────────────────────
  {
    id: 8, phase: 3, phaseLabel: "Ambition", type: "visual",
    question: "Quelle image t'inspire le plus ?",
    options: [
      { bg: "data",    label: "Analyste face à ses tableaux de bord",       scores: { DATA: 3 } },
      { bg: "mgmt",    label: "Réunion stratégique dans une grande firme",  scores: { MANAGEMENT: 3 } },
      { bg: "agro",    label: "Ferme intelligente pilotée par des drones",  scores: { AGRO: 3 } }
    ]
  },
  {
    id: 9, phase: 3, phaseLabel: "Ambition", type: "visual",
    question: "Ton futur bureau, c'est…",
    options: [
      { bg: "intl",    label: "Une salle de marché internationale",         scores: { INTERNATIONAL: 3 } },
      { bg: "entre",   label: "Un incubateur de startups en plein essor",   scores: { ENTREPRENEURIAT: 3 } },
      { bg: "indus",   label: "Une usine moderne hautement automatisée",   scores: { INDUSTRIE: 3 } }
    ]
  },
  {
    id: 10, phase: 3, phaseLabel: "Ambition", type: "visual",
    question: "Quelle mission te motive le plus ?",
    options: [
      { bg: "data",    label: "Piloter des tableaux de bord data analytics", scores: { DATA: 3 } },
      { bg: "mgmt",    label: "Mener des négociations à haut niveau",        scores: { MANAGEMENT: 3 } },
      { bg: "agro",    label: "Optimiser une chaîne logistique agricole",    scores: { AGRO: 3 } }
    ]
  },

  // ── PHASE 4 : MISE EN SITUATION (cas pratiques) ────────────
  {
    id: 11, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 1",
    context: "Une entreprise veut lancer un nouveau produit au Sénégal. Elle te demande de prendre les rênes. Tu fais quoi en premier ?",
    options: [
      { label: "J'analyse les statistiques du marché pour valider la demande",    scores: { DATA: 4 } },
      { label: "Je construis une stratégie marketing pour conquérir le marché",   scores: { MANAGEMENT: 4 } },
      { label: "J'organise toute la chaîne de production et de livraison",        scores: { INDUSTRIE: 4 } }
    ]
  },
  {
    id: 12, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 2",
    context: "Une startup prometteuse cherche un cofondateur. Elle t'approche. Quel rôle choisis-tu ?",
    options: [
      { label: "Data analyst — je transforme les données en décisions",       scores: { DATA: 4 } },
      { label: "Responsable international — j'ouvre les marchés étrangers",   scores: { INTERNATIONAL: 4 } },
      { label: "Manager de l'équipe — je coordonne et je fais grandir",       scores: { MANAGEMENT: 4 } }
    ]
  },
  {
    id: 13, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 3",
    context: "Une entreprise agricole africaine veut doubler sa production en 2 ans. Quelle est ta proposition ?",
    options: [
      { label: "Analyser les données de rendement pour identifier les blocages", scores: { DATA: 4 } },
      { label: "Exporter les produits vers de nouveaux marchés africains",        scores: { INTERNATIONAL: 4 } },
      { label: "Moderniser les méthodes et équipements agricoles",               scores: { AGRO: 4 } }
    ]
  },
  {
    id: 14, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 4",
    context: "Un projet d'entreprise est en difficulté. Retards, démotivation, budget dépassé. Ta première réaction ?",
    options: [
      { label: "J'examine les chiffres pour localiser la source exacte du problème", scores: { DATA: 4 } },
      { label: "Je rassemble l'équipe et je remotive tout le monde",                   scores: { MANAGEMENT: 4 } },
      { label: "J'optimise les opérations pour récupérer le temps perdu",            scores: { INDUSTRIE: 4 } }
    ]
  },
  {
    id: 15, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 5",
    context: "Tu dois créer un projet innovant qui peut changer la donne. Lequel choisis-tu ?",
    options: [
      { label: "Une plateforme d'analyse de données pour les entreprises africaines", scores: { DATA: 4 } },
      { label: "Une startup internationale dans le e-commerce ou la fintech",         scores: { ENTREPRENEURIAT: 4 } },
      { label: "Une industrie agroalimentaire qui transforme les ressources locales", scores: { AGRO: 4 } }
    ]
  },
  {
    id: 16, phase: 4, phaseLabel: "Action", type: "case",
    scenario: "Cas Pratique 6",
    context: "Dans un grand projet ambitieux, quel est ton rôle naturel ?",
    options: [
      { label: "Analyser — je donne du sens aux données et je guide les décisions", scores: { DATA: 4 } },
      { label: "Diriger — je coordonne les talents et j'inspire l'équipe",          scores: { MANAGEMENT: 4 } },
      { label: "Produire — j'exécute, j'optimise et je livre des résultats concrets", scores: { INDUSTRIE: 4 } }
    ]
  }
];

const profiles = {
  DATA: {
    badge: "DATA",
    name: "L'Analyste Visionnaire",
    tagline: "Tu penses en chiffres, tu décides avec précision.",
    metier: "Data Analyst · Actuaire · Ingénieur Décisionnel",
    formation: "Bachelor / Licence Statistique & Informatique Décisionnelle",
    niveau: "BAC+3",
    argument: "Les données sont l'or de demain. Cette formation te donne une double compétence rare (statistiques + informatique de gestion) pour guider les décisions stratégiques des grandes organisations.",
    color: "#0A1B3D"
  },
  AGRO: {
    badge: "AGRO",
    name: "L'Innovateur Durable",
    tagline: "Tu veux transformer l'Afrique par l'industrie et l'impact.",
    metier: "Manager Agrobusiness · Responsable Supply Chain · Chef de Projet Qualité",
    formation: "Bachelor / Licence Agrobusiness & Industry",
    niveau: "BAC+3",
    argument: "L'Afrique doit transformer ses ressources. Ce co-diplôme avec l'ISARA Lyon te donne la double compétence technique et managériale pour révolutionner l'industrie agroalimentaire africaine.",
    color: "#2D6A4F"
  },
  INTERNATIONAL: {
    badge: "INTL",
    name: "L'Explorateur Sans Frontières",
    tagline: "Le monde entier est ton terrain de jeu.",
    metier: "Business Developer International · Manager Export · Consultant Global",
    formation: "International Management Program",
    niveau: "BAC+3/4 ou 5",
    argument: "Ton terrain de jeu, c'est le monde. Ce programme exige une mobilité internationale et un apprentissage poussé des langues (Anglais, Chinois) pour diriger dans n'importe quel pays.",
    color: "#1A5276"
  },
  MANAGEMENT: {
    badge: "MGMT",
    name: "L'Architecte des Affaires",
    tagline: "Tu vises l'excellence et les grandes réseaux européens.",
    metier: "Consultant en Stratégie · Auditeur · Directeur Marketing",
    formation: "Bachelor KEDGE Business School",
    niveau: "BAC+3",
    argument: "Tu vises l'excellence reconnue. Ce programme classé n°1 en France te prépare à être immédiatement opérationnel, avec la possibilité d'étudier à Bordeaux ou Marseille.",
    color: "#6B2D50"
  },
  ENTREPRENEURIAT: {
    badge: "ENTR",
    name: "L'Entrepreneur Global",
    tagline: "Tu as l'âme d'un leader — sans frontières.",
    metier: "Créateur d'entreprise · Analyste d'affaires · Directeur Général",
    formation: "Baccalauréat en Administration des Affaires — BAA",
    niveau: "BAC+4",
    argument: "Ce parcours d'élite (2 ans à Dakar, 2 ans à HEC Montréal) te délivre un double diplôme nord-américain prestigieux pour diriger partout dans le monde.",
    color: "#7D3C1A"
  },
  INDUSTRIE: {
    badge: "IND",
    name: "Le Manager Opérationnel",
    tagline: "Tu aimes l'action concrète et la gestion d'équipe.",
    metier: "Chef de Projet Digital · Responsable RH · Gestionnaire Financier",
    formation: "Bachelor SUP TG",
    niveau: "BAC+3",
    argument: "Tu aimes l'action concrète. Ce programme te permet de choisir ta propre trajectoire (RH, Marketing, Logistique ou Finance) tout en développant intensément tes soft skills.",
    color: "#4A235A"
  }
};

// ── DOM refs ─────────────────────────────────────────────────
const welcomeScreen   = document.getElementById("screen-welcome");
const quizScreen      = document.getElementById("screen-quiz");
const loadingScreen   = document.getElementById("screen-loading");
const resultScreen    = document.getElementById("screen-result");

const phaseLabel      = document.getElementById("phase-label");
const questionCounter = document.getElementById("question-counter");
const progressFill    = document.getElementById("progress-fill");
const progressTrack   = document.querySelector(".progress-track");
const progressEnergy  = document.getElementById("progress-energy");
const questionArea    = document.getElementById("question-area");
const resultHeroImage = document.getElementById("result-hero-image");

function registerAnswerTempo() {
  const elapsed = Date.now() - questionStartedAt;
  answerDurations.push(elapsed);
  if (answerDurations.length > 8) answerDurations.shift();
}

function getTempoLabel() {
  if (answerDurations.length === 0) return "Rythme en construction";
  const avg = answerDurations.reduce((a, b) => a + b, 0) / answerDurations.length;
  if (avg < 2200) return "Rythme rapide";
  if (avg < 4200) return "Rythme stable";
  return "Rythme reflechi";
}

function getPhaseBoost(q) {
  if (!q) return "";
  if (q.phase === 1) return "Suis ton instinct.";
  if (q.phase === 2) return "Choisis ce qui te ressemble le plus.";
  if (q.phase === 3) return "Projette-toi dans ton futur.";
  return "Prends une decision claire.";
}

function showPhaseTransition(nextQuestionData, onDone) {
  const transition = document.createElement("div");
  transition.className = "phase-transition";
  transition.innerHTML = `
    <div class="phase-transition-card">
      <p class="phase-transition-step">Phase ${nextQuestionData.phase}</p>
      <h3>${nextQuestionData.phaseLabel}</h3>
      <p>${getPhaseBoost(nextQuestionData)}</p>
    </div>
  `;
  document.body.appendChild(transition);
  requestAnimationFrame(() => transition.classList.add("show"));

  setTimeout(() => {
    transition.classList.remove("show");
    setTimeout(() => {
      transition.remove();
      onDone();
    }, 280);
  }, 850);
}

// ── Interactions ──────────────────────────────────────────────
function vibrateSoft() {
  if (navigator.vibrate) navigator.vibrate(12);
}

function pressFeedback(btn) {
  btn.classList.add("is-pressing");
  setTimeout(() => btn.classList.remove("is-pressing"), 120);
}

document.addEventListener("pointerdown", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  pressFeedback(target);
});

function setupParallaxCards() {
  const cards = document.querySelectorAll(".visual-btn, .welcome-visual");
  cards.forEach((card) => {
    card.classList.add("parallax-card");
    const intensity = card.classList.contains("welcome-visual") ? 12 : 9;

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * intensity;
      const ry = (px - 0.5) * intensity;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px) scale(1.01)`;
      card.style.boxShadow = "0 22px 60px rgba(10,27,61,0.28)";
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

// ── Navigation ───────────────────────────────────────────────
function showScreen(screen) {
  if (isTransitioningScreen || activeScreen === screen) return;
  isTransitioningScreen = true;

  const previous = activeScreen;
  if (previous) previous.classList.add("screen-leaving");

  setTimeout(() => {
    [welcomeScreen, quizScreen, loadingScreen, resultScreen].forEach(s => {
      s.classList.remove("active", "screen-leaving");
    });
    screen.classList.add("active");
    activeScreen = screen;
    isTransitioningScreen = false;
  }, previous ? 280 : 0);
}

document.getElementById("btn-start").addEventListener("click", () => {
  vibrateSoft();
  showScreen(quizScreen);
  renderQuestion();
});

// ── Progress ─────────────────────────────────────────────────
function updateProgress() {
  const pct = ((currentQuestion) / questions.length) * 100;
  const tempo = getTempoLabel();
  progressFill.style.width = pct + "%";
  progressTrack.classList.add("progress-active");
  setTimeout(() => progressTrack.classList.remove("progress-active"), 420);
  questionCounter.textContent = `${currentQuestion + 1} / ${questions.length}`;
  phaseLabel.textContent = `Phase ${questions[currentQuestion].phase} — ${questions[currentQuestion].phaseLabel}`;
  if (progressEnergy) {
    if (pct < 25) progressEnergy.textContent = `On demarre fort · ${tempo}`;
    else if (pct < 50) progressEnergy.textContent = `Tu prends ton rythme · ${tempo}`;
    else if (pct < 75) progressEnergy.textContent = `Excellent, tu y es presque · ${tempo}`;
    else progressEnergy.textContent = `Derniere ligne droite · ${tempo}`;
  }
}

// ── Render ───────────────────────────────────────────────────
function renderQuestion() {
  if (!questions[currentQuestion]) return;
  updateProgress();
  questionStartedAt = Date.now();
  const q = questions[currentQuestion];
  questionArea.innerHTML = "";
  questionArea.classList.remove("fade-in", "cinematic-in", "cinematic-out");
  void questionArea.offsetWidth;
  questionArea.classList.add("cinematic-in");

  if (q.type === "slider") renderSlider(q);
  else if (q.type === "choice") renderChoice(q);
  else if (q.type === "visual") renderVisual(q);
  else if (q.type === "case")   renderCase(q);

  setupParallaxCards();
}

function renderSlider(q) {
  sliderValue = 50;
  questionArea.innerHTML = `
    <div class="slider-card">
      <p class="question-kicker">${getPhaseBoost(q)}</p>
      <p class="slider-instruction">Fais glisser pour exprimer ton style</p>
      <div class="slider-poles">
        <button class="pole pole-left" type="button" data-set="15">
          <span class="pole-icon">${q.left.icon}</span>
          <span class="pole-text">${q.left.text}</span>
          <span class="pole-hint">Plutot ce cote</span>
        </button>
        <button class="pole pole-right" type="button" data-set="85">
          <span class="pole-icon">${q.right.icon}</span>
          <span class="pole-text">${q.right.text}</span>
          <span class="pole-hint">Plutot ce cote</span>
        </button>
      </div>
      <div class="slider-wrap">
        <div class="slider-balance">
          <span id="slider-left-pct">50%</span>
          <span id="slider-mood">Equilibre</span>
          <span id="slider-right-pct">50%</span>
        </div>
        <input type="range" id="main-slider" min="0" max="100" value="50" class="bem-slider">
        <div class="slider-labels">
          <span>Exploration</span>
          <span>Leadership</span>
        </div>
      </div>
      <button class="btn-next" id="btn-validate-slider">Confirmer →</button>
    </div>
  `;

  const slider = document.getElementById("main-slider");
  const leftPct = document.getElementById("slider-left-pct");
  const rightPct = document.getElementById("slider-right-pct");
  const mood = document.getElementById("slider-mood");

  const updateSliderUI = (value) => {
    sliderValue = value;
    const pct = (sliderValue / 100) * 100;
    const leftValue = 100 - sliderValue;
    const rightValue = sliderValue;
    leftPct.textContent = `${leftValue}%`;
    rightPct.textContent = `${rightValue}%`;
    if (sliderValue < 35) mood.textContent = "Profil analytique";
    else if (sliderValue > 65) mood.textContent = "Profil leader";
    else mood.textContent = "Profil equilibre";
    slider.style.background = `linear-gradient(90deg, var(--navy) 0%, var(--navy) ${pct}%, var(--bordeaux) 100%)`;
  };

  slider.addEventListener("input", e => {
    updateSliderUI(parseInt(e.target.value, 10));
  });

  questionArea.querySelectorAll(".pole[data-set]").forEach((poleBtn) => {
    poleBtn.addEventListener("click", () => {
      const value = parseInt(poleBtn.dataset.set, 10);
      slider.value = value;
      updateSliderUI(value);
      poleBtn.classList.add("pole-boost");
      setTimeout(() => poleBtn.classList.remove("pole-boost"), 280);
    });
  });

  updateSliderUI(50);

  document.getElementById("btn-validate-slider").addEventListener("click", () => {
    registerAnswerTempo();
    applySliderScore(q);
    nextQuestion();
  });
}

function applySliderScore(q) {
  const ratio = sliderValue / 100;
  if (ratio < 0.5) {
    Object.entries(q.leftScore).forEach(([k, v]) => { scores[k] += v * (1 - ratio * 2); });
  } else {
    Object.entries(q.rightScore).forEach(([k, v]) => { scores[k] += v * ((ratio - 0.5) * 2); });
  }
}

function renderChoice(q) {
  questionArea.innerHTML = `
    <div class="choice-card">
      <p class="question-kicker">${getPhaseBoost(q)}</p>
      <p class="choice-question">${q.question}</p>
      <div class="choice-options">
        ${q.options.map((opt, i) => `
          <button class="choice-btn" data-idx="${i}">
            <span class="choice-icon">${opt.icon}</span>
            <span class="choice-label">${opt.label}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  questionArea.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      vibrateSoft();
      registerAnswerTempo();
      const idx = parseInt(btn.dataset.idx);
      Object.entries(q.options[idx].scores).forEach(([k, v]) => { scores[k] += v; });
      questionArea.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      setTimeout(nextQuestion, 400);
    });
  });
}

function renderVisual(q) {
  questionArea.innerHTML = `
    <div class="choice-card">
      <p class="question-kicker">${getPhaseBoost(q)}</p>
      <p class="choice-question">${q.question}</p>
      <div class="visual-options">
        ${q.options.map((opt, i) => `
          <button class="visual-btn visual-bg-${opt.bg}" data-idx="${i}">
            <span class="visual-label">${opt.label}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  questionArea.querySelectorAll(".visual-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      vibrateSoft();
      registerAnswerTempo();
      const idx = parseInt(btn.dataset.idx);
      Object.entries(q.options[idx].scores).forEach(([k, v]) => { scores[k] += v; });
      btn.classList.add("selected");
      setTimeout(nextQuestion, 400);
    });
  });
}

function renderCase(q) {
  questionArea.innerHTML = `
    <div class="case-card">
      <p class="question-kicker">${getPhaseBoost(q)}</p>
      <div class="case-scenario">${q.scenario}</div>
      <p class="case-context">${q.context}</p>
      <div class="case-options">
        ${q.options.map((opt, i) => `
          <button class="case-btn" data-idx="${i}">
            <span class="case-letter">${String.fromCharCode(65 + i)}</span>
            <span class="case-text">${opt.label}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  questionArea.querySelectorAll(".case-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      vibrateSoft();
      registerAnswerTempo();
      const idx = parseInt(btn.dataset.idx);
      Object.entries(q.options[idx].scores).forEach(([k, v]) => { scores[k] += v; });
      btn.classList.add("selected");
      setTimeout(nextQuestion, 400);
    });
  });
}

// ── Navigation ───────────────────────────────────────────────
function nextQuestion() {
  if (questionTransitioning) return;
  questionTransitioning = true;
  questionArea.classList.remove("cinematic-in");
  questionArea.classList.add("cinematic-out");

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
      showLoading();
      questionTransitioning = false;
      return;
    }

    const previous = questions[currentQuestion - 1];
    const next = questions[currentQuestion];
    if (previous && next && previous.phase !== next.phase) {
      showPhaseTransition(next, () => {
        renderQuestion();
        questionTransitioning = false;
      });
      return;
    }
    renderQuestion();
    questionTransitioning = false;
  }, 240);
}

// ── Loading ──────────────────────────────────────────────────
function showLoading() {
  showScreen(loadingScreen);
  const messages = [
    "Analyse de tes réponses…",
    "Calcul de ton profil unique…",
    "Identification de ta formation idéale…",
    "Finalisation de ta révélation…"
  ];
  let i = 0;
  const msgEl = document.getElementById("loading-msg");
  const interval = setInterval(() => {
    i = (i + 1) % messages.length;
    msgEl.textContent = messages[i];
  }, 700);
  setTimeout(() => {
    clearInterval(interval);
    showResult();
  }, 3000);
}

// ── Result ───────────────────────────────────────────────────
function showResult() {
  const topKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const profile = profiles[topKey];

  // Score bar data for all profiles (sorted)
  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const maxScore = sortedScores[0][1] || 1;

  const scoreNames = {
    DATA: "Analytique", MANAGEMENT: "Management", INTERNATIONAL: "International",
    AGRO: "Agrobusiness", INDUSTRIE: "Industrie", ENTREPRENEURIAT: "Entrepreneuriat"
  };
  const profileImages = {
    DATA: "assets/visual-data.svg",
    AGRO: "assets/visual-agro.svg",
    INTERNATIONAL: "assets/visual-international.svg",
    MANAGEMENT: "assets/visual-management.svg",
    ENTREPRENEURIAT: "assets/visual-entrepreneurship.svg",
    INDUSTRIE: "assets/visual-industry.svg"
  };

  document.getElementById("result-badge").textContent = profile.badge;
  document.getElementById("result-name").textContent = profile.name;
  document.getElementById("result-tagline").textContent = profile.tagline;
  document.getElementById("result-metier").textContent = profile.metier;
  document.getElementById("result-formation").textContent = profile.formation;
  document.getElementById("result-niveau").textContent = profile.niveau;
  document.getElementById("result-argument").textContent = profile.argument;
  resultHeroImage.src = profileImages[topKey];

  // Score bars
  const barsHtml = sortedScores.map(([key, val]) => `
    <div class="score-row">
      <span class="score-name">${scoreNames[key]}</span>
      <div class="score-bar-wrap">
        <div class="score-bar-fill" style="width:0%" data-width="${Math.round((val / maxScore) * 100)}%"></div>
      </div>
      <span class="score-pct">${Math.round((val / maxScore) * 100)}%</span>
    </div>
  `).join("");
  document.getElementById("score-bars").innerHTML = barsHtml;

  // Apply profile accent color
  document.documentElement.style.setProperty("--profile-color", profile.color);

  showScreen(resultScreen);

  // Animate bars
  setTimeout(() => {
    document.querySelectorAll(".score-bar-fill").forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }, 300);
}

document.getElementById("btn-restart").addEventListener("click", () => {
  vibrateSoft();
  Object.keys(scores).forEach(k => scores[k] = 0);
  currentQuestion = 0;
  showScreen(welcomeScreen);
});

activeScreen = welcomeScreen;
