(() => {
  "use strict";

  const STORAGE_KEY = "xinzuo-academy-progress-v0.2";
  const LOCALE_KEY = "xinzuo-academy-locale";
  const SUPPORTED = ["it", "en"];

  const copy = {
    it: {
      headerSubtitle: "Formazione interattiva del personale",
      language: "Lingua",
      reset: "Azzera progressi",
      resetConfirm: "Vuoi davvero azzerare tutti i progressi della Academy su questo browser?",
      heroEyebrow: "Formazione del personale Xinzuo",
      heroTitle: "Conosci il coltello. Comprendi il cliente.",
      heroText: "Un percorso pratico costruito sulla base di conoscenza: apprendi un concetto, rispondi, comprendi gli errori e ritrovi più avanti ciò che deve essere consolidato.",
      progress: "I tuoi progressi",
      acquired: "Acquisiti",
      review: "Da rivedere",
      interactions: "Interazioni",
      curriculumEyebrow: "Percorso su tre livelli",
      curriculumTitle: "Curriculum",
      curriculumNote: "Tutti e tre i livelli sono attivi e coprono gli stessi grandi temi del libro. Cambia la profondità richiesta: Base riconosce e applica i fondamenti; Intermedio collega cause e compromessi; Avanzato diagnostica e giustifica decisioni.",
      active: "Attivo",
      planned: "In preparazione",
      lessons: "lezioni",
      start: "Inizia",
      resume: "Riprendi",
      back: "← Curriculum",
      source: "Apri la fonte nella base di conoscenza",
      continue: "Continua",
      toQuestion: "Vai alla domanda",
      critical: "Conoscenza critica",
      learningQuestion: "Domanda di apprendimento",
      recoveryQuestion: "Verifica differita",
      correct: "Corretto",
      wrong: "Da rivedere",
      choose: "Seleziona una risposta prima di continuare.",
      mastery: "Stato",
      states: {
        unseen: "Non visto",
        weak: "Debole",
        nearly_acquired: "Quasi acquisito",
        acquired: "Acquisito"
      },
      miniKicker: "Mini-test informativo",
      miniIntro: "Questo risultato serve a capire che cosa consolidare. Non è l'esame certificativo finale.",
      submitMini: "Concludi il mini-test",
      answerAll: "Rispondi a tutte le domande prima di concludere.",
      miniResult: "Risultato del mini-test",
      criticalErrors: "errori su conoscenze critiche",
      score: "Punteggio",
      completed: "Modulo completato",
      completedText: "Hai completato il contenuto e il mini-test. Le verifiche differite possono riapparire più avanti finché i concetti non risultano acquisiti.",
      returnCurriculum: "Torna al curriculum",
      bookTruth: "Il Gongfu di Xinzuo resta la fonte tecnica autorevole.",
      openBook: "Apri la knowledge base",
      unavailable: "Questo modulo è già previsto nel percorso, ma non viene aperto finché contenuti e domande non hanno superato la revisione.",
      moduleProgress: "Progresso modulo",
      level: "Livello",
      courseChooserEyebrow: "Scegli il corso",
      courseChooserTitle: "Due lingue, un unico percorso",
      courseChooserNote: "Italiano e inglese hanno la stessa struttura didattica e condividono progressi e certificazione.",
      courseItalianTitle: "Corso in italiano",
      courseItalianText: "Contenuti, domande e verifiche in italiano.",
      courseEnglishTitle: "Course in English",
      courseEnglishText: "Contents, questions and reviews in English.",
      courseActive: "Corso attivo"
    },
    en: {
      headerSubtitle: "Interactive staff training",
      language: "Language",
      reset: "Reset progress",
      resetConfirm: "Reset all Academy progress stored in this browser?",
      heroEyebrow: "Xinzuo staff training",
      heroTitle: "Learn the knife. Understand the customer.",
      heroText: "A practical path built on the knowledge base: learn one concept, answer, understand errors and meet weak concepts again later.",
      progress: "Your progress",
      acquired: "Acquired",
      review: "To review",
      interactions: "Interactions",
      curriculumEyebrow: "Three-level path",
      curriculumTitle: "Curriculum",
      curriculumNote: "All three levels are active with 27 lessons each: three lessons in every knowledge domain. The topics stay parallel while the required depth changes: Base recognizes and applies fundamentals; Intermediate connects causes and trade-offs; Advanced diagnoses and justifies decisions.",
      active: "Active",
      planned: "Planned",
      lessons: "lessons",
      start: "Start",
      resume: "Resume",
      back: "← Curriculum",
      source: "Open source in the knowledge base",
      continue: "Continue",
      toQuestion: "Go to question",
      critical: "Critical knowledge",
      learningQuestion: "Learning question",
      recoveryQuestion: "Delayed review",
      correct: "Correct",
      wrong: "Review needed",
      choose: "Select an answer before continuing.",
      mastery: "State",
      states: {
        unseen: "Unseen",
        weak: "Weak",
        nearly_acquired: "Nearly acquired",
        acquired: "Acquired"
      },
      miniKicker: "Informational mini-test",
      miniIntro: "This result shows what to consolidate. It is not the final certification exam.",
      submitMini: "Finish mini-test",
      answerAll: "Answer every question before finishing.",
      miniResult: "Mini-test result",
      criticalErrors: "critical-knowledge errors",
      score: "Score",
      completed: "Module completed",
      completedText: "You completed the content and mini-test. Delayed reviews may still return later until concepts are acquired.",
      returnCurriculum: "Return to curriculum",
      bookTruth: "The Gongfu of Xinzuo remains the technical source of truth.",
      openBook: "Open the knowledge base",
      unavailable: "This module is already mapped in the path, but stays locked until its content and question bank pass review.",
      moduleProgress: "Module progress",
      level: "Level",
      courseChooserEyebrow: "Choose your course",
      courseChooserTitle: "Two languages, one learning path",
      courseChooserNote: "Italian and English use the same learning structure and share progress and certification.",
      courseItalianTitle: "Corso in italiano",
      courseItalianText: "Contenuti, domande e verifiche in italiano.",
      courseEnglishTitle: "Course in English",
      courseEnglishText: "Contents, questions and reviews in English.",
      courseActive: "Active course"
    }
  };

  let locale = pickInitialLocale();
  let course = null;
  let currentModule = null;
  let progress = loadProgress();

  const el = {
    headerSubtitle: document.getElementById("headerSubtitle"),
    languageLabel: document.getElementById("languageLabel"),
    languageSelect: document.getElementById("languageSelect"),
    resetProgress: document.getElementById("resetProgress"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroTitle: document.getElementById("heroTitle"),
    heroText: document.getElementById("heroText"),
    progressTitle: document.getElementById("progressTitle"),
    progressPercent: document.getElementById("progressPercent"),
    progressBar: document.getElementById("progressBar"),
    masteredLabel: document.getElementById("masteredLabel"),
    masteredCount: document.getElementById("masteredCount"),
    reviewLabel: document.getElementById("reviewLabel"),
    reviewCount: document.getElementById("reviewCount"),
    interactionsLabel: document.getElementById("interactionsLabel"),
    interactionCount: document.getElementById("interactionCount"),
    curriculumEyebrow: document.getElementById("curriculumEyebrow"),
    curriculumTitle: document.getElementById("curriculumTitle"),
    curriculumNote: document.getElementById("curriculumNote"),
    courseLanguageEyebrow: document.getElementById("courseLanguageEyebrow"),
    courseLanguageTitle: document.getElementById("courseLanguageTitle"),
    courseLanguageNote: document.getElementById("courseLanguageNote"),
    courseItalian: document.getElementById("courseItalian"),
    courseEnglish: document.getElementById("courseEnglish"),
    courseItalianTitle: document.getElementById("courseItalianTitle"),
    courseItalianText: document.getElementById("courseItalianText"),
    courseEnglishTitle: document.getElementById("courseEnglishTitle"),
    courseEnglishText: document.getElementById("courseEnglishText"),
    levels: document.getElementById("levels"),
    homeView: document.getElementById("homeView"),
    learningView: document.getElementById("learningView"),
    backHome: document.getElementById("backHome"),
    modulePosition: document.getElementById("modulePosition"),
    moduleProgressBar: document.getElementById("moduleProgressBar"),
    learningSurface: document.getElementById("learningSurface"),
    footerText: document.getElementById("footerText"),
    bookLink: document.getElementById("bookLink")
  };

  function pickInitialLocale() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.includes(requested)) return requested;
    const saved = localStorage.getItem(LOCALE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.language || "en").toLowerCase();
    return browser.startsWith("it") ? "it" : "en";
  }

  function freshProgress() {
    return {
      _courseVersion: null,
      interactions: 0,
      lessons: {},
      concepts: {},
      miniTests: {},
      moduleCompleted: {}
    };
  }

  function canMigrateCourseProgress(fromVersion, toVersion) {
    return fromVersion === "0.2.0" && toVersion === "0.3.0";
  }

  function migrateCourseProgress(source, toVersion) {
    const fromVersion = source?._courseVersion || null;
    if (!canMigrateCourseProgress(fromVersion, toVersion)) return null;

    const migrated = {
      ...freshProgress(),
      ...(source || {}),
      lessons: { ...(source?.lessons || {}) },
      concepts: { ...(source?.concepts || {}) },
      miniTests: { ...(source?.miniTests || {}) },
      moduleCompleted: { ...(source?.moduleCompleted || {}) },
      _courseVersion: toVersion
    };

    // v0.3 keeps all existing lesson/concept IDs but expands Intermediate and
    // Advanced from one to three lessons per module. Their old mini-tests no
    // longer cover the complete module, so only those completion artifacts are
    // invalidated. Base progress and all answered lessons/concepts are retained.
    for (const key of Object.keys(migrated.miniTests)) {
      if (key.startsWith("intermediate-") || key.startsWith("advanced-")) {
        delete migrated.miniTests[key];
      }
    }
    for (const key of Object.keys(migrated.moduleCompleted)) {
      if (key.startsWith("intermediate-") || key.startsWith("advanced-")) {
        delete migrated.moduleCompleted[key];
      }
    }
    migrated._updatedAt = new Date().toISOString();
    return migrated;
  }

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return parsed && typeof parsed === "object" ? { ...freshProgress(), ...parsed } : freshProgress();
    } catch {
      return freshProgress();
    }
  }

  function saveProgress() {
    progress._courseVersion = course?.course_version || progress._courseVersion || null;
    progress._updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    updateProgressCard();
    window.AcademyAccount?.syncProgress?.(progress, course?.course_version || "0.1.0");
  }

  function mergeProgress(localProgress, remoteProgress) {
    const local = { ...freshProgress(), ...(localProgress || {}) };
    const remote = { ...freshProgress(), ...(remoteProgress || {}) };
    const merged = freshProgress();

    merged.interactions = Math.max(Number(local.interactions || 0), Number(remote.interactions || 0));
    merged.lessons = { ...(remote.lessons || {}), ...(local.lessons || {}) };
    for (const key of new Set([...Object.keys(remote.lessons || {}), ...Object.keys(local.lessons || {})])) {
      merged.lessons[key] = Boolean(remote.lessons?.[key] || local.lessons?.[key]);
    }

    const stateRank = { unseen: 0, weak: 1, nearly_acquired: 2, acquired: 3 };
    merged.concepts = {};
    for (const key of new Set([...Object.keys(remote.concepts || {}), ...Object.keys(local.concepts || {})])) {
      const a = remote.concepts?.[key] || {};
      const b = local.concepts?.[key] || {};
      const winner = (stateRank[b.state] || 0) > (stateRank[a.state] || 0) ? b :
        (stateRank[b.state] || 0) < (stateRank[a.state] || 0) ? a :
        Number(b.attempts || 0) >= Number(a.attempts || 0) ? b : a;
      merged.concepts[key] = {
        ...winner,
        attempts: Math.max(Number(a.attempts || 0), Number(b.attempts || 0)),
        correct: Math.max(Number(a.correct || 0), Number(b.correct || 0)),
        reviewIndex: Math.max(Number(a.reviewIndex || 0), Number(b.reviewIndex || 0))
      };
      if (merged.concepts[key].state === "acquired") merged.concepts[key].due = null;
    }

    merged.miniTests = {};
    for (const key of new Set([...Object.keys(remote.miniTests || {}), ...Object.keys(local.miniTests || {})])) {
      const a = remote.miniTests?.[key];
      const b = local.miniTests?.[key];
      if (!a) merged.miniTests[key] = b;
      else if (!b) merged.miniTests[key] = a;
      else merged.miniTests[key] = String(b.completedAt || "") >= String(a.completedAt || "") ? b : a;
    }

    merged.moduleCompleted = {};
    for (const key of new Set([...Object.keys(remote.moduleCompleted || {}), ...Object.keys(local.moduleCompleted || {})])) {
      merged.moduleCompleted[key] = Boolean(remote.moduleCompleted?.[key] || local.moduleCompleted?.[key]);
    }

    merged._updatedAt = [local._updatedAt, remote._updatedAt].filter(Boolean).sort().pop() || new Date().toISOString();
    return merged;
  }

  function mergeRemoteProgress(remoteProgress) {
    if (course && remoteProgress?._courseVersion !== course.course_version) {
      const migratedRemote = migrateCourseProgress(remoteProgress, course.course_version);
      const localForMerge = progress?._courseVersion === course.course_version
        ? progress
        : migrateCourseProgress(progress, course.course_version);
      if (migratedRemote || localForMerge) {
        progress = mergeProgress(localForMerge || freshProgress(), migratedRemote || freshProgress());
        progress._courseVersion = course.course_version;
      } else {
        // Older incompatible curricula must not inflate completion or manager metrics.
        progress = freshProgress();
        progress._courseVersion = course.course_version;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      updateProgressCard();
      if (course && !currentModule) renderHome();
      window.AcademyAccount?.syncProgress?.(progress, course.course_version);
      return;
    }
    progress = mergeProgress(progress, remoteProgress);
    progress._courseVersion = course?.course_version || progress._courseVersion;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    updateProgressCard();
    if (course && !currentModule) renderHome();
    window.AcademyAccount?.syncProgress?.(progress, course?.course_version || "0.1.0");
  }

  function t(key) {
    return copy[locale][key];
  }

  async function loadCourse(nextLocale) {
    locale = SUPPORTED.includes(nextLocale) ? nextLocale : "en";
    localStorage.setItem(LOCALE_KEY, locale);
    document.documentElement.lang = locale;
    const accountLabels = [
  [
    "Impara. Verifica. Certifica.",
    "Learn. Test yourself. Get certified."
  ],
  [
    "La registrazione è aperta a tutti. Inserisci email e cellulare; verifichiamo l'account esclusivamente tramite email e poi salviamo progressi, risultati e certificati.",
    "Registration is open to everyone. Enter your email and mobile number. We verify your account by email only and save your progress, results and certificates."
  ],
  [
    "Login",
    "Login"
  ],
  [
    "Registrazione",
    "Register"
  ],
  [
    "Password",
    "Password"
  ],
  [
    "Email",
    "Email"
  ],
  [
    "Mantieni l'accesso su questo dispositivo",
    "Keep me signed in on this device"
  ],
  [
    "Accedi",
    "Sign in"
  ],
  [
    "Nome",
    "First name"
  ],
  [
    "Cognome",
    "Last name"
  ],
  [
    "Cellulare",
    "Mobile number"
  ],
  [
    "Il codice di verifica e tutti gli accessi di sicurezza vengono inviati esclusivamente via email. Il cellulare non viene usato per OTP.",
    "We send verification and security codes by email only. We do not send codes to your phone."
  ],
  [
    "Minimo 12 caratteri. Sono ammesse passphrase lunghe.",
    "Use at least 12 characters. Long passphrases are welcome."
  ],
  [
    "Privacy e trattamento dei dati",
    "Privacy and data processing"
  ],
  [
    "Academy usa i dati per account, sicurezza, formazione, progressi, certificazione, registro dei certificati e gestione del servizio. Il marketing è separato e facoltativo.",
    "The Academy uses your data to manage your account, security, training, progress, certification, the certificate register and the service. Marketing is separate and optional."
  ],
  [
    "Dichiaro di avere almeno 18 anni.",
    "I am at least 18 years old."
  ],
  [
    "Accetto i",
    "I accept the"
  ],
  [
    "Termini Academy e le regole di certificazione",
    "Academy Terms and certification rules"
  ],
  [
    "Ho letto l'",
    "I have read the "
  ],
  [
    "Informativa Privacy",
    "Privacy Notice"
  ],
  [
    "Consensi facoltativi marketing e fidelizzazione",
    "Optional marketing and loyalty preferences"
  ],
  [
    "Email promozionali, novità, fidelizzazione e formazione aggiuntiva.",
    "Promotional emails, news, loyalty offers and additional training."
  ],
  [
    "Contatti telefonici promozionali e di fidelizzazione.",
    "Promotional and loyalty phone calls."
  ],
  [
    "Puoi rifiutare o revocare questi consensi senza perdere accesso ad Academy o ai certificati.",
    "You can decline or withdraw these permissions without losing access to the Academy or your certificates."
  ],
  [
    "Crea account e invia codice",
    "Create account and send code"
  ],
  [
    "Verifica il tuo account",
    "Verify your account"
  ],
  [
    "Codice a 6 cifre",
    "6-digit code"
  ],
  [
    "Verifica e accedi",
    "Verify and sign in"
  ],
  [
    "Invia un nuovo codice",
    "Send a new code"
  ],
  [
    "Email verificata",
    "Verified email"
  ],
  [
    "Se l'account esiste, riceverai un codice di reset sul recapito indicato.",
    "If your account exists, we’ll send a reset code to that address."
  ],
  [
    "Richiedi reset password",
    "Request password reset"
  ],
  [
    "Codice di reset",
    "Reset code"
  ],
  [
    "Nuova password",
    "New password"
  ],
  [
    "Imposta nuova password",
    "Set new password"
  ],
  [
    "Termini & certificazione",
    "Terms & certification"
  ],
  [
    "Verifica certificato",
    "Verify certificate"
  ]
];
    for (const root of document.querySelectorAll("#authGate, footer")) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const label = accountLabels.find(pair => pair.some(value => value.trim() === node.data.trim()));
        if (label) node.data = node.data.replace(node.data.trim(), label[locale === "en" ? 1 : 0].trim() + (label[0] === "Ho letto l'" && locale === "en" ? " " : ""));
      }
    }
    el.languageSelect.value = locale;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", locale);
    window.history.replaceState({}, "", url);
    updateCourseLanguageCards();

    const response = await fetch(`data/course.${locale}.json`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Unable to load course data (${response.status})`);
    course = await response.json();
    if (progress._courseVersion !== course.course_version) {
      const migrated = migrateCourseProgress(progress, course.course_version);
      progress = migrated || freshProgress();
      progress._courseVersion = course.course_version;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
    applyStaticCopy();
    renderHome();
    const practiceId = url.searchParams.get("practice");
    const practice = practiceId && course.levels[0].modules.find(
      m => m.status === "active" && m.mini_test?.id === practiceId && m.mini_test.informational
    );
    document.getElementById("practiceDestination")?.remove();
    if (practice) {
      const gate = document.getElementById("authGate");
      if (gate) {
        const hint = document.createElement("p");
        hint.id = "practiceDestination";
        hint.className = "lead";
        hint.textContent = practice.mini_test.title + (locale === "it"
          ? " — Accedi o registrati gratuitamente per aprire il mini-test."
          : " — Sign in or register for free to open the quiz.");
        gate.prepend(hint);
      }
      currentModule = practice;
      el.homeView.hidden = true;
      el.learningView.hidden = false;
      renderMiniTest(practice.mini_test, true);
      el.learningView.scrollIntoView({block: "start"});
    }
    window.dispatchEvent(new CustomEvent("academy-locale-changed", { detail: { locale } }));
    window.AcademyAccount?.trackEvent?.("course_opened", { metadata: { locale, courseVersion: course.course_version } });
  }

  function applyStaticCopy() {
    el.headerSubtitle.textContent = t("headerSubtitle");
    el.languageLabel.textContent = t("language");
    el.resetProgress.textContent = t("reset");
    el.heroEyebrow.textContent = t("heroEyebrow");
    el.heroTitle.textContent = t("heroTitle");
    el.heroText.textContent = t("heroText");
    el.progressTitle.textContent = t("progress");
    el.masteredLabel.textContent = t("acquired");
    el.reviewLabel.textContent = t("review");
    el.interactionsLabel.textContent = t("interactions");
    el.curriculumEyebrow.textContent = t("curriculumEyebrow");
    el.curriculumTitle.textContent = t("curriculumTitle");
    el.curriculumNote.textContent = t("curriculumNote");
    el.courseLanguageEyebrow.textContent = t("courseChooserEyebrow");
    el.courseLanguageTitle.textContent = t("courseChooserTitle");
    el.courseLanguageNote.textContent = t("courseChooserNote");
    el.courseItalianTitle.textContent = t("courseItalianTitle");
    el.courseItalianText.textContent = t("courseItalianText");
    el.courseEnglishTitle.textContent = t("courseEnglishTitle");
    el.courseEnglishText.textContent = t("courseEnglishText");
    updateCourseLanguageCards();
    el.backHome.textContent = t("back");
    el.footerText.textContent = t("bookTruth");
    el.bookLink.textContent = t("openBook");
    el.bookLink.href = `../${locale}/`;
    updateProgressCard();
  }

  function updateCourseLanguageCards() {
    const cards = [
      [el.courseItalian, "it"],
      [el.courseEnglish, "en"]
    ];
    cards.forEach(([card, code]) => {
      if (!card) return;
      const active = code === locale;
      card.classList.toggle("course-language-card--active", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
      const codeEl = card.querySelector(".course-language-card__code");
      if (codeEl) codeEl.setAttribute("data-active-label", active ? t("courseActive") : "");
    });
  }

  function activeLessons() {
    if (!course) return [];
    return course.levels.flatMap(level =>
      level.modules.filter(module => module.status === "active")
        .flatMap(module => module.lessons || [])
    );
  }

  function updateProgressCard() {
    const lessons = activeLessons();
    const completed = lessons.filter(lesson => progress.lessons[lesson.id]).length;
    const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
    const concepts = Object.values(progress.concepts || {});
    const acquired = concepts.filter(c => c.state === "acquired").length;
    const toReview = concepts.filter(c => c.state === "weak" || c.state === "nearly_acquired").length;

    el.progressPercent.textContent = `${pct}%`;
    el.progressBar.style.width = `${pct}%`;
    el.masteredCount.textContent = String(acquired);
    el.reviewCount.textContent = String(toReview);
    el.interactionCount.textContent = String(progress.interactions || 0);
  }

  function renderHome() {
    currentModule = null;
    el.homeView.hidden = false;
    el.learningView.hidden = true;
    el.levels.replaceChildren();

    course.levels.forEach((level, index) => {
      const levelCard = document.createElement("article");
      levelCard.className = "level-card";

      const heading = document.createElement("div");
      heading.className = "level-card__heading";
      heading.innerHTML = `
        <div>
          <p class="eyebrow">${escapeHtml(t("level"))} ${index + 1}</p>
          <h3>${escapeHtml(level.title)}</h3>
          <p>${escapeHtml(level.purpose || "")}</p>
        </div>
        <span class="level-badge">${escapeHtml(level.title)}</span>
      `;

      const modules = document.createElement("div");
      modules.className = "modules";

      level.modules.forEach(module => {
        const active = module.status === "active";
        const card = document.createElement("div");
        card.className = "module-card";

        const lessonCount = (module.lessons || []).length;
        const completedCount = (module.lessons || []).filter(item => progress.lessons[item.id]).length;
        const moduleDone = Boolean(progress.moduleCompleted[module.id]);

        const statusLabel = active ? t("active") : t("planned");
        const actionLabel = completedCount > 0 || moduleDone ? t("resume") : t("start");

        card.innerHTML = `
          <div class="module-meta">
            <span class="module-status ${active ? "module-status--active" : ""}">${escapeHtml(statusLabel)}</span>
            <span>${active ? `${completedCount}/${lessonCount} ${escapeHtml(t("lessons"))}` : ""}</span>
          </div>
          <h4>${escapeHtml(module.title)}</h4>
          <p>${escapeHtml(module.summary || t("unavailable"))}</p>
        `;

        const button = document.createElement("button");
        button.type = "button";
        button.className = active ? "button" : "button button--quiet";
        button.textContent = active ? actionLabel : statusLabel;
        button.disabled = !active;
        if (active) button.addEventListener("click", () => openModule(module.id));
        card.appendChild(button);
        modules.appendChild(card);
      });

      levelCard.append(heading, modules);
      el.levels.appendChild(levelCard);
    });

    updateProgressCard();
  }

  function findModule(moduleId) {
    for (const level of course.levels) {
      const module = level.modules.find(item => item.id === moduleId);
      if (module) return { level, module };
    }
    return null;
  }

  function openModule(moduleId) {
    const found = findModule(moduleId);
    if (!found || found.module.status !== "active") return;
    currentModule = found.module;
    el.homeView.hidden = true;
    el.learningView.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    advanceModule();
  }

  function sourceHref(sourcePath) {
    const page = sourcePath.replace(/\.md$/, "/");
    return `../${locale}/${page}`;
  }

  function getConcept(conceptId) {
    if (!progress.concepts[conceptId]) {
      progress.concepts[conceptId] = {
        state: "unseen",
        attempts: 0,
        correct: 0,
        due: null,
        reviewIndex: 0
      };
    }
    return progress.concepts[conceptId];
  }

  function stableDelay(conceptId, min, max, salt = 0) {
    let hash = salt;
    for (let i = 0; i < conceptId.length; i += 1) {
      hash = ((hash << 5) - hash + conceptId.charCodeAt(i)) | 0;
    }
    const range = max - min + 1;
    return min + (Math.abs(hash) % range);
  }

  function applyConceptAnswer(conceptId, isCorrect, mode) {
    const concept = getConcept(conceptId);
    concept.attempts += 1;
    if (isCorrect) concept.correct += 1;

    if (!isCorrect) {
      concept.state = "weak";
      concept.due = progress.interactions + stableDelay(conceptId, 4, 8, concept.attempts);
      return;
    }

    if (concept.state === "nearly_acquired" && mode !== "learning") {
      concept.state = "acquired";
      concept.due = null;
      return;
    }

    if (concept.state === "weak" || concept.state === "unseen") {
      concept.state = "nearly_acquired";
      concept.due = progress.interactions + stableDelay(conceptId, 8, 12, concept.attempts);
      return;
    }

    if (concept.state === "nearly_acquired") {
      concept.state = "acquired";
      concept.due = null;
    }
  }

  function updateModulePosition() {
    const lessons = currentModule?.lessons || [];
    const completed = lessons.filter(item => progress.lessons[item.id]).length;
    const pct = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
    el.modulePosition.textContent = `${currentModule.title} · ${t("moduleProgress")} ${completed}/${lessons.length}`;
    el.moduleProgressBar.style.width = `${pct}%`;
  }

  function allActiveModuleLessons() {
    if (!course) return [];
    return course.levels.flatMap(level =>
      level.modules
        .filter(module => module.status === "active")
        .flatMap(module => (module.lessons || []).map(lesson => ({ module, lesson })))
    );
  }

  function dueReview() {
    const due = allActiveModuleLessons()
      .map(item => ({
        ...item,
        concept: progress.concepts[item.lesson.concept_id]
      }))
      .filter(item =>
        item.concept &&
        Number.isFinite(item.concept.due) &&
        item.concept.due <= progress.interactions &&
        item.concept.state !== "acquired"
      )
      .sort((a, b) => a.concept.due - b.concept.due);
    return due[0] || null;
  }

  function advanceModule() {
    updateModulePosition();

    const review = dueReview();
    if (review) {
      renderRecovery(review.lesson, review.module);
      return;
    }

    const nextLesson = (currentModule.lessons || []).find(lesson => !progress.lessons[lesson.id]);
    if (nextLesson) {
      renderLesson(nextLesson);
      return;
    }

    if (!progress.miniTests[currentModule.mini_test.id]) {
      renderMiniTest(currentModule.mini_test);
      return;
    }

    renderModuleComplete();
  }

  function lessonPhotos(photos = []) {
    if (!photos.length) return "";
    const surface = photos[0].id.startsWith("care-");
    const layout = surface ? "surface" : photos.length === 1 ? "single" : "product";
    return `<div class="lesson-photos lesson-photos--${layout}">${photos.map(({ id, caption }) =>
      `<figure>
        <img src="data/catalog-images/${encodeURIComponent(id)}.webp" alt="" decoding="async">
        <figcaption>${escapeHtml(caption)}</figcaption>
      </figure>`
    ).join("")}</div>`;
  }

  function vickersReference(data) {
    if (!data) return "";
    return `<section class="table-wrap">
      <h3>${escapeHtml(data.title)}</h3>
      ${data.body.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
      <table class="manager-table" style="min-width:0;font-size:inherit">
        <thead><tr>${data.headers.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead>
        <tbody>${data.rows.map(([material, hv]) =>
          `<tr><td>${escapeHtml(material)}</td><td>${escapeHtml(hv)}</td></tr>`).join("")}</tbody>
      </table>
      <p>${escapeHtml(data.note)}</p>
    </section>`;
  }

  function renderLesson(lesson) {
    updateModulePosition();
    const study = lesson.content.caseStudy;
    const studyHref = study && sourceHref('01-foundations/five-dimensions-of-knife-steel.md') + '#' + encodeURIComponent(study.anchor);
    const source = lesson.content.reference;
    const href = sourceHref(lesson.source_path) + (source ? "#" + encodeURIComponent(source.anchor) : "");
    el.learningSurface.innerHTML = `
      <div class="lesson-kicker">
        <span>${escapeHtml(currentModule.title)}</span>
        ${lesson.critical ? `<span class="critical-flag">${escapeHtml(t("critical"))}</span>` : ""}
      </div>
      <h2>${escapeHtml(lesson.title)}</h2>
      <p class="lead">${escapeHtml(lesson.content.lead)}</p>
      ${lessonPhotos(lesson.content.photos)}
      <ul class="learning-points">
        ${lesson.content.points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}
      </ul>
      ${vickersReference(lesson.content.vickers)}
      <div class="takeaway">${escapeHtml(lesson.content.takeaway)}</div>
      ${masteryHtml(lesson.concept_id)}
      ${study ? `<p><a href="${escapeHtml(studyHref)}" target="_blank" rel="noopener">${escapeHtml(study.label)}</a></p>` : ""}
      <div class="source-row">
        <a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(source?.label || t("source"))}</a>
        <button id="lessonNext" class="button" type="button">${escapeHtml(t("toQuestion"))}</button>
      </div>
    `;
    document.getElementById("lessonNext").addEventListener("click", () => renderQuestion(lesson.question, lesson, "learning", currentModule));
  }

  function renderRecovery(lesson, sourceModule) {
    const concept = getConcept(lesson.concept_id);
    const variants = lesson.recovery_questions || [];
    const index = variants.length ? concept.reviewIndex % variants.length : 0;
    concept.reviewIndex += 1;
    saveProgress();
    const question = variants[index];
    renderQuestion(question, lesson, "recovery", sourceModule);
  }

  function renderQuestion(question, lesson, mode, sourceModule) {
    updateModulePosition();
    const kicker = mode === "recovery" ? t("recoveryQuestion") : t("learningQuestion");
    const contextLabel = mode === "recovery" ? `${kicker} · ${sourceModule.title}` : kicker;
    const form = document.createElement("form");
    form.className = "question-form";
    form.innerHTML = `
      <div class="lesson-kicker">
        <span>${escapeHtml(contextLabel)}</span>
        ${lesson.critical ? `<span class="critical-flag">${escapeHtml(t("critical"))}</span>` : ""}
      </div>
      <h2>${escapeHtml(lesson.title)}</h2>
      <fieldset>
        <legend>${escapeHtml(question.prompt)}</legend>
        ${shuffledOptions(question).map(option => `
          <label class="option">
            <input type="radio" name="answer" value="${escapeHtml(option.id)}">
            <span>${escapeHtml(option.text)}</span>
          </label>
        `).join("")}
      </fieldset>
      <p id="formMessage" class="planned-note" role="alert"></p>
      <div class="learning-actions">
        <button class="button" type="submit">${escapeHtml(t("continue"))}</button>
      </div>
    `;

    el.learningSurface.replaceChildren(form);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const selected = form.querySelector('input[name="answer"]:checked');
      const message = form.querySelector("#formMessage");
      if (!selected) {
        message.textContent = t("choose");
        return;
      }

      const isCorrect = selected.value === question.correct;
      progress.interactions += 1;
      applyConceptAnswer(lesson.concept_id, isCorrect, mode);
      if (mode === "learning") progress.lessons[lesson.id] = true;
      saveProgress();
      window.AcademyAccount?.trackEvent?.("question_answered", {
        moduleId: sourceModule?.id || currentModule?.id,
        conceptId: lesson.concept_id,
        correct: isCorrect,
        metadata: { questionId: question.id, mode, critical: Boolean(lesson.critical) }
      });

      form.querySelectorAll("input").forEach(input => { input.disabled = true; });
      form.querySelector('button[type="submit"]').remove();

      const feedback = document.createElement("div");
      feedback.className = `feedback ${isCorrect ? "feedback--correct" : "feedback--wrong"}`;
      feedback.innerHTML = `
        <strong>${escapeHtml(isCorrect ? t("correct") : t("wrong"))}</strong>
        <span>${escapeHtml(question.explanation)}</span>
        ${masteryHtml(lesson.concept_id)}
      `;
      form.appendChild(feedback);

      const actions = document.createElement("div");
      actions.className = "learning-actions";
      const next = document.createElement("button");
      next.type = "button";
      next.className = "button";
      next.textContent = t("continue");
      next.addEventListener("click", advanceModule);
      actions.appendChild(next);
      form.appendChild(actions);
    });
  }

  function masteryHtml(conceptId) {
    const concept = progress.concepts[conceptId] || { state: "unseen" };
    const label = copy[locale].states[concept.state] || concept.state;
    return `
      <div class="mastery-strip">
        <span class="mastery-pill mastery-pill--${escapeHtml(concept.state)}">${escapeHtml(t("mastery"))}: ${escapeHtml(label)}</span>
      </div>
    `;
  }

  function renderMiniTest(test, practice = false) {
    updateModulePosition();
    const form = document.createElement("form");
    form.className = "question-form";
    form.innerHTML = `
      <div class="lesson-kicker"><span>${escapeHtml(t("miniKicker"))}</span></div>
      <h2>${escapeHtml(test.title)}</h2>
      <p class="lead">${escapeHtml(t("miniIntro"))}</p>
      <div class="mini-grid">
        ${test.questions.map((question, index) => `
          <fieldset class="mini-question">
            <legend>${index + 1}. ${escapeHtml(question.prompt)}</legend>
            ${shuffledOptions(question).map(option => `
              <label class="option">
                <input type="radio" name="${escapeHtml(question.id)}" value="${escapeHtml(option.id)}">
                <span>${escapeHtml(option.text)}</span>
              </label>
            `).join("")}
          </fieldset>
        `).join("")}
      </div>
      <p id="miniMessage" class="planned-note" role="alert"></p>
      <div class="learning-actions">
        <button class="button" type="submit">${escapeHtml(t("submitMini"))}</button>
      </div>
    `;

    if (practice) {
      form.querySelector(".lead").textContent = locale === "it"
        ? "Esercitazione libera. Il risultato non modifica i progressi del corso."
        : "Practice only. Your course progress will not change.";
    }
    el.learningSurface.replaceChildren(form);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const answers = {};
      for (const question of test.questions) {
        const selected = form.querySelector(`input[name="${cssEscape(question.id)}"]:checked`);
        if (!selected) {
          form.querySelector("#miniMessage").textContent = t("answerAll");
          return;
        }
        answers[question.id] = selected.value;
      }

      let correct = 0;
      let criticalErrors = 0;
      if (practice) {
        const results = document.createElement("section");
        const heading = document.createElement("h2");
        results.append(heading);
        for (const q of test.questions) {
          const ok = answers[q.id] === q.correct;
          if (ok) correct++;
          const line = document.createElement("p");
          const right = q.options.find(o => o.id === q.correct);
          line.textContent = (ok ? "✓ " : "✗ ") + q.prompt + " — " + right.text + (q.explanation ? " · " + q.explanation : "");
          results.append(line);
        }
        heading.textContent = t("score") + ": " + correct + "/" + test.questions.length;
        const retry = document.createElement("button");
        retry.className = "button";
        retry.textContent = locale === "it" ? "Riprova" : "Try again";
        retry.onclick = () => renderMiniTest(test, true);
        results.append(retry);
        el.learningSurface.replaceChildren(results);
        results.scrollIntoView({block: "start"});
        return;
      }
      progress.interactions += test.questions.length;

      test.questions.forEach(question => {
        const isCorrect = answers[question.id] === question.correct;
        if (isCorrect) correct += 1;
        if (!isCorrect && question.critical) criticalErrors += 1;
        applyConceptAnswer(question.concept_id, isCorrect, "mini_test");
      });

      const score = correct / test.questions.length;
      progress.miniTests[test.id] = {
        score,
        correct,
        total: test.questions.length,
        criticalErrors,
        completedAt: new Date().toISOString()
      };
      progress.moduleCompleted[currentModule.id] = true;
      saveProgress();
      window.AcademyAccount?.trackEvent?.("mini_test_completed", {
        moduleId: currentModule.id,
        score,
        criticalErrors,
        metadata: { testId: test.id, correct, total: test.questions.length }
      });
      window.AcademyAccount?.trackEvent?.("module_completed", {
        moduleId: currentModule.id,
        score,
        criticalErrors
      });
      renderMiniTestResult(test, progress.miniTests[test.id], answers);
    });
  }

  function renderMiniTestResult(test, result, answers) {
    updateModulePosition();
    const pct = Math.round(result.score * 100);
    el.learningSurface.innerHTML = `
      <div class="lesson-kicker"><span>${escapeHtml(t("miniResult"))}</span></div>
      <h2>${escapeHtml(test.title)}</h2>
      <div class="result-score">
        <strong>${pct}%</strong>
        <div>
          <b>${escapeHtml(t("score"))}: ${result.correct}/${result.total}</b><br>
          <span>${result.criticalErrors} ${escapeHtml(t("criticalErrors"))}</span>
        </div>
      </div>
      <p>${escapeHtml(t("miniIntro"))}</p>
      ${test.questions.map(q => {
        const ok = answers[q.id] === q.correct;
        const answer = q.options.find(option => option.id === q.correct);
        return `<div class="feedback ${ok ? "feedback--correct" : "feedback--wrong"}">
          <strong>${escapeHtml(ok ? t("correct") : t("wrong"))} · ${escapeHtml(q.prompt)}</strong>
          <div>${escapeHtml(answer.text)}</div>
          <span>${escapeHtml(q.explanation)}</span>
        </div>`;
      }).join("")}
      <div class="learning-actions">
        <button id="afterMini" class="button" type="button">${escapeHtml(t("continue"))}</button>
      </div>
    `;
    document.getElementById("afterMini").addEventListener("click", advanceModule);
  }

  function renderModuleComplete() {
    updateModulePosition();
    el.learningSurface.innerHTML = `
      <div class="lesson-kicker"><span>${escapeHtml(currentModule.title)}</span></div>
      <h2>${escapeHtml(t("completed"))}</h2>
      <p class="lead">${escapeHtml(t("completedText"))}</p>
      <div class="learning-actions">
        <button id="completeHome" class="button" type="button">${escapeHtml(t("returnCurriculum"))}</button>
      </div>
    `;
    document.getElementById("completeHome").addEventListener("click", renderHome);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function shuffledOptions(question) {
    const out = [...(question?.options || [])];
    if (out.length < 2) return out;
    const random = new Uint32Array(out.length);
    crypto.getRandomValues(random);
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = random[i] % (i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(value);
    return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
  }

  [el.courseItalian, el.courseEnglish].forEach(card => {
    card?.addEventListener("click", async () => {
      const nextLocale = card.dataset.courseLocale;
      if (!SUPPORTED.includes(nextLocale) || nextLocale === locale) return;
      try {
        await loadCourse(nextLocale);
        window.scrollTo({ top: document.getElementById("homeView").offsetTop - 24, behavior: "smooth" });
      } catch (error) {
        el.learningSurface.textContent = String(error);
      }
    });
  });

  el.languageSelect.addEventListener("change", async event => {
    try {
      await loadCourse(event.target.value);
    } catch (error) {
      el.learningSurface.textContent = String(error);
    }
  });

  el.resetProgress.addEventListener("click", () => {
    if (!window.confirm(t("resetConfirm"))) return;
    progress = freshProgress();
    saveProgress();
    renderHome();
  });

  el.backHome.addEventListener("click", () => {
    const url = new URL(window.location.href);
    document.getElementById("practiceDestination")?.remove();
    url.searchParams.delete("practice");
    window.history.replaceState({}, "", url);
    renderHome();
  });

  window.XinzuoAcademy = Object.freeze({
    getProgress: () => JSON.parse(JSON.stringify(progress)),
    mergeRemoteProgress,
    getCourseVersion: () => course?.course_version || "0.1.0",
    getLocale: () => locale
  });

  window.addEventListener("academy-auth-state", event => {
    if (event.detail?.user && course) {
      if (currentModule && document.getElementById("practiceDestination")) el.learningView.scrollIntoView({block:"start"});
      window.AcademyAccount?.fetchProgress?.()
        .then(result => {
          if (result?.progress) mergeRemoteProgress(result.progress);
          else window.AcademyAccount?.syncProgress?.(progress, course.course_version);
        })
        .catch(error => console.warn("Progress restore failed", error));
    }
  });

  loadCourse(locale).catch(error => {
    el.homeView.innerHTML = `<p role="alert">${escapeHtml(String(error))}</p>`;
  });
})();
