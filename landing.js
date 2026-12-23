// SecondBrain landing page, without dependencies: language switch (ca/es/en), store links and module tour.
// The HTML is written in Spanish; Catalan and English replace those texts. The Spanish texts
// are read back from the page, so each text is written only once.
(() => {
  // Store links. While googlePlay is empty, the Google Play badge says "coming soon" and has no link.
  // When the app is public on Google Play, paste its URL here: the badge becomes a link and the
  // texts marked with data-i18n-play switch to their Google Play version.
  const STORE_LINKS = {
    appStore: 'https://apps.apple.com/es/app/id6839811402',
    googlePlay: '',
  };

  const SUPPORTED = ['ca', 'es', 'en'];
  const STORAGE_KEY = 'secondbrain-lang';

  const T = {
    // Spanish texts that are not on the page at load time.
    es: {
      'final.notePlay': 'Descárgala en la App Store o en Google Play y pide tu invitación para registrarte. Disponible en castellano, catalán e inglés.',
      'tour.pause': 'Pausar el recorrido',
      'tour.play': 'Reanudar el recorrido',
      'mail.subject': 'Invitación a SecondBrain',
      'mail.body': 'Hola, me gustaría probar SecondBrain.\n\nMóvil (iPhone o Android):\nCorreo con el que me registraré (y, si tengo Android, mi cuenta de Google):\n',
    },
    ca: {
      'meta.title': 'SecondBrain · El teu dia, tot en un lloc',
      'meta.description': 'Entrenament, àpats, hàbits, finances, diari, projectes i calendari en una sola app, amb un coach d’IA que proposa i només desa el que confirmes.',
      'nav.aria': 'Seccions',
      'nav.features': 'Funcions',
      'nav.coach': 'Coach d’IA',
      'nav.privacy': 'Privacitat',
      'hero.eyebrow': 'La teva vida, amb claredat',
      'hero.title': 'El teu dia, <em>tot en un lloc</em>.',
      'hero.lead': 'Entrenaments, àpats, hàbits, finances, diari, projectes i calendari en una sola app. I un coach d’IA que t’ajuda a planificar-ho, però només desa el que tu confirmes.',
      'cta.invite': 'Demana una invitació',
      'store.on': 'Disponible a',
      'store.soon': 'Aviat a',
      'store.launch': 'Des del 12 de gener a',
      'hero.note': 'Oberta a tothom el 12 de gener · Abans, per invitació · iPhone i Android · Gratuïta durant la beta',
      'alt.calendar': 'Calendari de SecondBrain amb un dia que reuneix diari, projecte, àpats i entrenament',
      'hero.chipA': 'Una sola agenda',
      'hero.chipB': 'Tu confirmes cada canvi',
      'all.eyebrow': 'Tot en un lloc',
      'all.title': 'Una sola app per organitzar el teu dia.',
      'all.lead': 'Cada entrenament, àpat, hàbit, tasca i nota apareix al mateix calendari. Obres l’app i saps què toca avui.',
      'tour.aria': 'Mòduls de SecondBrain',
      'tour.training': 'Entrenament',
      'tour.exercises': 'Exercicis',
      'tour.food': 'Alimentació',
      'tour.habits': 'Hàbits',
      'tour.projects': 'Projectes',
      'tour.finance': 'Finances',
      'tour.agenda': 'Agenda',
      'tour.prev': 'Anterior',
      'tour.next': 'Següent',
      'tour.pause': 'Atura el recorregut',
      'tour.play': 'Reprèn el recorregut',
      'f1.title': 'Entrena amb un pla.',
      'f1.text': 'Prepara rutines amb sèries, repeticions, pes i descans. Durant la sessió confirmes cada sèrie amb el que has fet de veritat.',
      'f1.l1': 'Força i cardio a la mateixa rutina',
      'f1.l2': 'Calendari setmanal d’entrenaments',
      'f1.l3': 'Sessions en directe, sèrie a sèrie',
      'alt.session': 'Edició d’una sessió de força amb sèries, repeticions, pes i descans',
      'f4.title': 'Més de 800 exercicis, ben explicats.',
      'f4.text': 'Consulta com es fa cada exercici abans de començar, amb fotos de la posició inicial i final.',
      'f4.l1': 'Instruccions pas a pas',
      'f4.l2': 'Múscul principal i secundaris',
      'f4.l3': 'Filtres per múscul',
      'alt.exercise': 'Fitxa de l’exercici «Esquat amb barra» amb foto, músculs i instruccions',
      'f2.title': 'Àpats planificats, sense complicacions.',
      'f2.text': 'Consulta què toca menjar, marca el que has menjat i revisa les kcal i els macros del dia.',
      'f2.l1': 'Àpats per hora, amb ingredients i quantitats',
      'f2.l2': 'Kcal i macros de cada àpat',
      'f2.l3': 'Llista de la compra a partir dels teus plans',
      'alt.meals': 'Pla d’àpats del dia amb un àpat completat, kcal, macros i ingredients',
      'f6.title': 'Hàbits que es queden.',
      'f6.text': 'Tria què vols repetir i cada quan. Marca-ho amb un toc i mira la teva ratxa i el compliment dels últims 30 dies.',
      'f6.l1': 'Freqüència a la teva mida: cada dia, dies concrets o vegades per setmana',
      'f6.l2': 'Ratxes i compliment de 30 dies',
      'f6.l3': 'Avisos opcionals',
      'alt.habits': 'Pantalla d’hàbits amb el compliment de 30 dies, les ratxes i els últims 7 dies',
      'f3.title': 'Objectius que avancen.',
      'f3.text': 'Divideix un objectiu en tasques i decideix el pas següent. Cada projecte mostra el seu progrés i les tasques apareixen a la teva agenda.',
      'f3.l1': 'Tasques amb data i prioritat',
      'f3.l2': 'Progrés per estat: idees, per fer, en curs i fet',
      'f3.l3': 'Diversos projectes actius alhora',
      'alt.projects': 'Projecte «Córrer una cursa de 10 km» amb les seves tasques i un 25 % de progrés',
      'f7.title': 'Els teus diners, sota control.',
      'f7.text': 'Apunta ingressos i despeses, posa un límit a cada categoria i tingues a la vista el que pagues cada mes.',
      'f7.l1': 'Balanç del mes i despesa per categoria',
      'f7.l2': 'Pressupost mensual per categoria',
      'f7.l3': 'Subscripcions i propers càrrecs',
      'alt.finance': 'Resum de finances del mes amb ingressos, despeses, balanç i despesa per categoria amb pressupost',
      'f5.title': 'Tot junt al teu calendari.',
      'f5.text': 'Entrenaments, àpats, tasques i notes del diari en una sola vista. Tries un dia i veus tot el que tens previst.',
      'f5.l1': 'Vista de setmana i de mes',
      'f5.l2': 'Cada tipus d’element amb el seu color',
      'f5.l3': 'Marca el que ja has fet',
      'also.label': 'I a més',
      'also.journal': 'Diari i estat d’ànim',
      'also.reminders': 'Recordatoris',
      'also.theme': 'Tema clar o fosc',
      'also.export': 'Exporta les teves dades',
      'coach.eyebrow': 'Coach d’IA',
      'coach.title': 'Ell proposa. <em>Tu decideixes.</em>',
      'coach.lead': 'Explica-li què vols aconseguir i et prepara una proposta: un pla d’entrenament, una dieta, un hàbit, un projecte o un esdeveniment. La revises i l’ajustes abans de desar-la. Si no la confirmes, no es desa res.',
      'coach.l1': 'Només desa el que confirmes',
      'coach.l2': 'Et demana consentiment abans de fer servir la IA',
      'coach.l3': 'És opcional: l’app funciona igual sense',
      'coach.aria': 'Exemple de conversa amb el coach',
      'chat.me': 'Vull preparar una cursa de 10 km per a la primavera.',
      'chat.coach': 'Et proposo tres sessions per setmana. Revisa-ho i canvia el que vulguis.',
      'chat.label': 'Proposta del coach',
      'chat.title': 'Pla de 3 entrenaments setmanals',
      'chat.d1': 'Dt',
      'chat.s1': 'Cursa suau · 30 min',
      'chat.d2': 'Dj',
      'chat.s2': 'Força: cames i core',
      'chat.d3': 'Ds',
      'chat.s3': 'Tirada llarga · 50 min',
      'chat.back': 'Torna al xat',
      'chat.confirm': 'Confirma i crea',
      'chat.caption': 'Exemple il·lustratiu',
      'priv.eyebrow': 'Privacitat',
      'priv.title': 'Les teves dades són teves.',
      'priv.lead': 'SecondBrain no mostra anuncis ni et segueix. Les teves dades se sincronitzen de forma privada amb el teu compte.',
      'priv.i1': 'Sense anuncis',
      'priv.i2': 'Sense seguiment',
      'priv.i3': 'Exporta les teves dades quan vulguis',
      'priv.i4': 'Elimina el compte quan vulguis',
      'priv.link': 'Llegeix la política de privacitat (en castellà)',
      'final.eyebrow': 'Beta per invitació',
      'final.title': 'Entra a la beta.',
      'final.lead': 'SecondBrain és en beta per invitació i és gratuïta durant aquesta fase. Escriu-nos i t’enviarem l’accés per a iPhone o Android.',
      'final.note': 'A l’iPhone, des de l’App Store. A Android, amb la prova tancada de Google Play: t’enviarem l’enllaç amb la invitació. Disponible en català, castellà i anglès.',
      'final.notePlay': 'Descarrega-la a l’App Store o a Google Play i demana la teva invitació per registrar-te. Disponible en català, castellà i anglès.',
      'foot.disclaimer': 'SecondBrain no és un producte sanitari i les seves propostes no substitueixen el consell d’un professional. Només per a majors de 18 anys.',
      'foot.privacy': 'Política de privacitat',
      'foot.delete': 'Elimina el compte',
      'foot.support': 'Suport:',
      'foot.follow': 'Segueix-nos:',
      'foot.controller': 'Responsable:',
      'foot.country': 'Espanya',
      'mail.subject': 'Invitació a SecondBrain',
      'mail.body': 'Hola, m’agradaria provar SecondBrain.\n\nMòbil (iPhone o Android):\nCorreu amb què em registraré (i, si tinc Android, el meu compte de Google):\n',
    },
    en: {
      'meta.title': 'SecondBrain · Your day, all in one place',
      'meta.description': 'Training, meals, habits, finances, journal, projects and calendar in one app, with an AI coach that suggests and only saves what you confirm.',
      'nav.aria': 'Sections',
      'nav.features': 'Features',
      'nav.coach': 'AI coach',
      'nav.privacy': 'Privacy',
      'hero.eyebrow': 'Your life, with clarity',
      'hero.title': 'Your day, <em>all in one place</em>.',
      'hero.lead': 'Workouts, meals, habits, finances, journal, projects and calendar in one app. Plus an AI coach that helps you plan it all, but only saves what you confirm.',
      'cta.invite': 'Request an invite',
      'store.on': 'Available on',
      'store.soon': 'Coming soon to',
      'store.launch': 'From 12 January on',
      'hero.note': 'Open to everyone on 12 January · Invite-only until then · iPhone and Android · Free during the beta',
      'alt.calendar': 'SecondBrain calendar with a day that brings together journal, project, meals and training',
      'hero.chipA': 'One agenda',
      'hero.chipB': 'You confirm every change',
      'all.eyebrow': 'All in one place',
      'all.title': 'One app to organise your day.',
      'all.lead': 'Every workout, meal, habit, task and note shows up on the same calendar. Open the app and see what today holds.',
      'tour.aria': 'SecondBrain modules',
      'tour.training': 'Training',
      'tour.exercises': 'Exercises',
      'tour.food': 'Nutrition',
      'tour.habits': 'Habits',
      'tour.projects': 'Projects',
      'tour.finance': 'Finances',
      'tour.agenda': 'Agenda',
      'tour.prev': 'Previous',
      'tour.next': 'Next',
      'tour.pause': 'Pause the tour',
      'tour.play': 'Play the tour',
      'f1.title': 'Train with a plan.',
      'f1.text': 'Build routines with sets, reps, weight and rest. During the session you confirm each set with what you actually did.',
      'f1.l1': 'Strength and cardio in the same routine',
      'f1.l2': 'Weekly training calendar',
      'f1.l3': 'Live sessions, set by set',
      'alt.session': 'Editing a strength session with sets, reps, weight and rest',
      'f4.title': '800+ exercises, clearly explained.',
      'f4.text': 'Check how each exercise is done before you start, with photos of the start and end positions.',
      'f4.l1': 'Step-by-step instructions',
      'f4.l2': 'Primary and secondary muscles',
      'f4.l3': 'Filter by muscle',
      'alt.exercise': '“Barbell Squat” exercise guide with photo, muscles and instructions',
      'f2.title': 'Meals, planned without the hassle.',
      'f2.text': 'See what to eat, tick off what you have eaten and check the day’s kcal and macros.',
      'f2.l1': 'Meals by time, with ingredients and amounts',
      'f2.l2': 'Kcal and macros for every meal',
      'f2.l3': 'Shopping list built from your plans',
      'alt.meals': 'Daily meal plan with one meal completed, kcal, macros and ingredients',
      'f6.title': 'Habits that stick.',
      'f6.text': 'Choose what you want to repeat and how often. Tick it off with one tap and see your streak and your last 30 days.',
      'f6.l1': 'Your own frequency: every day, specific days or times a week',
      'f6.l2': 'Streaks and 30-day completion',
      'f6.l3': 'Optional reminders',
      'alt.habits': 'Habits screen with 30-day completion, streaks and the last 7 days',
      'f3.title': 'Goals that move forward.',
      'f3.text': 'Break a goal into tasks and decide the next step. Each project shows its progress, and its tasks appear in your agenda.',
      'f3.l1': 'Tasks with dates and priority',
      'f3.l2': 'Progress by status: ideas, to do, in progress and done',
      'f3.l3': 'Several active projects at once',
      'alt.projects': 'Project “Run a 10K” with its tasks and 25% progress',
      'f7.title': 'Your money, under control.',
      'f7.text': 'Log income and expenses, set a limit for each category and keep an eye on what you pay every month.',
      'f7.l1': 'Monthly balance and spending by category',
      'f7.l2': 'Monthly budget per category',
      'f7.l3': 'Subscriptions and upcoming charges',
      'alt.finance': 'Monthly finance summary with income, expenses, balance and spending by category against budget',
      'f5.title': 'Everything together on your calendar.',
      'f5.text': 'Workouts, meals, tasks and journal notes in one view. Pick a day and see everything you have planned.',
      'f5.l1': 'Week and month views',
      'f5.l2': 'Each type of item in its own colour',
      'f5.l3': 'Tick off what you have done',
      'also.label': 'And also',
      'also.journal': 'Journal and mood',
      'also.reminders': 'Reminders',
      'also.theme': 'Light or dark theme',
      'also.export': 'Export your data',
      'coach.eyebrow': 'AI coach',
      'coach.title': 'It suggests. <em>You decide.</em>',
      'coach.lead': 'Tell it what you want to achieve and it prepares a proposal: a training plan, a diet, a habit, a project or an event. You review and adjust it before saving. If you don’t confirm it, nothing is saved.',
      'coach.l1': 'Only saves what you confirm',
      'coach.l2': 'Asks for your consent before using AI',
      'coach.l3': 'Optional: the app works just as well without it',
      'coach.aria': 'Example conversation with the coach',
      'chat.me': 'I want to get ready for a 10K race this spring.',
      'chat.coach': 'Here’s a plan with three sessions a week. Review it and change anything you like.',
      'chat.label': 'Coach proposal',
      'chat.title': '3-workout weekly plan',
      'chat.d1': 'Tue',
      'chat.s1': 'Easy run · 30 min',
      'chat.d2': 'Thu',
      'chat.s2': 'Strength: legs and core',
      'chat.d3': 'Sat',
      'chat.s3': 'Long run · 50 min',
      'chat.back': 'Back to chat',
      'chat.confirm': 'Confirm and create',
      'chat.caption': 'Illustrative example',
      'priv.eyebrow': 'Privacy',
      'priv.title': 'Your data is yours.',
      'priv.lead': 'SecondBrain shows no ads and does not track you. Your data syncs privately with your account.',
      'priv.i1': 'No ads',
      'priv.i2': 'No tracking',
      'priv.i3': 'Export your data at any time',
      'priv.i4': 'Delete your account at any time',
      'priv.link': 'Read the privacy policy (in Spanish)',
      'final.eyebrow': 'Invite-only beta',
      'final.title': 'Join the beta.',
      'final.lead': 'SecondBrain is in an invite-only beta and is free during this phase. Write to us and we’ll send you access for iPhone or Android.',
      'final.note': 'On iPhone, from the App Store. On Android, through the Google Play closed test: we’ll send you the link with your invite. Available in English, Spanish and Catalan.',
      'final.notePlay': 'Download it from the App Store or Google Play and request your invite to sign up. Available in English, Spanish and Catalan.',
      'foot.disclaimer': 'SecondBrain is not a medical device and its suggestions do not replace professional advice. For adults aged 18 and over.',
      'foot.privacy': 'Privacy policy',
      'foot.delete': 'Delete your account',
      'foot.support': 'Support:',
      'foot.follow': 'Follow us:',
      'foot.controller': 'Controller:',
      'foot.country': 'Spain',
      'mail.subject': 'SecondBrain invitation',
      'mail.body': 'Hi, I’d like to try SecondBrain.\n\nPhone (iPhone or Android):\nEmail I’ll sign up with (and, on Android, my Google account):\n',
    },
  };

  const root = document.documentElement;
  const description = document.querySelector('meta[name="description"]');
  const support = document.body.dataset.support;
  let lang = 'es';
  const t = (key) => T[lang][key] ?? T.es[key];

  // Read the Spanish texts from the page before anything changes it.
  const es = T.es;
  es['meta.title'] = document.title;
  es['meta.description'] = description.content;
  document.querySelectorAll('[data-i18n]').forEach((node) => { es[node.dataset.i18n] ??= node.innerHTML; });
  document.querySelectorAll('[data-i18n-alt]').forEach((node) => { es[node.dataset.i18nAlt] ??= node.alt; });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => { es[node.dataset.i18nAria] ??= node.getAttribute('aria-label'); });

  // Store badges. Until registration opens (12-01-2027) the App Store badge in the HTML is a span
  // without a link, so nobody downloads the app without an invite; then it goes back to an <a>.
  document.querySelectorAll('a[data-store="appStore"]').forEach((link) => { link.href = STORE_LINKS.appStore; });
  if (STORE_LINKS.googlePlay) {
    document.querySelectorAll('[data-i18n-play]').forEach((node) => { node.dataset.i18n = node.dataset.i18nPlay; });
    document.querySelectorAll('[data-store="googlePlay"]').forEach((badge) => {
      const link = document.createElement('a');
      link.className = 'store';
      link.dataset.store = 'googlePlay';
      link.href = STORE_LINKS.googlePlay;
      link.rel = 'noopener';
      link.innerHTML = badge.innerHTML;
      badge.replaceWith(link);
    });
  }

  const tour = setupTour();

  function apply(next) {
    lang = next;
    root.lang = lang;
    document.title = t('meta.title');
    description.content = t('meta.description');
    document.querySelectorAll('[data-i18n]').forEach((node) => { node.innerHTML = t(node.dataset.i18n); });
    document.querySelectorAll('[data-i18n-alt]').forEach((node) => { node.alt = t(node.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-aria]').forEach((node) => { node.setAttribute('aria-label', t(node.dataset.i18nAria)); });
    document.querySelectorAll('img[data-shot]').forEach((img) => { img.src = `assets/${lang}-${img.dataset.shot}.jpg`; });
    const mailto = `mailto:${support}?subject=${encodeURIComponent(t('mail.subject'))}&body=${encodeURIComponent(t('mail.body'))}`;
    document.querySelectorAll('[data-mailto]').forEach((link) => { link.href = mailto; });
    document.querySelectorAll('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    tour.relabel();
  }

  // Order: ?lang= in the link, the visitor's earlier choice, the browser languages, then Spanish.
  function initialLanguage() {
    const fromLink = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.includes(fromLink)) return fromLink;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch { /* storage blocked: ignore */ }
    for (const tag of navigator.languages ?? [navigator.language]) {
      const base = String(tag).slice(0, 2).toLowerCase();
      if (SUPPORTED.includes(base)) return base;
    }
    return 'es';
  }

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      apply(button.dataset.lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage blocked: ignore */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    });
  });

  // Module tour: the tabs, the text panels and the phone screens share one index. It advances on
  // its own while the phone is on screen, pauses on keyboard focus, mouse hover over the phone or
  // a hidden tab, and stops for good once the visitor picks a module (the button resumes it).
  // With reduced motion it does not start on its own.
  function setupTour() {
    const element = document.querySelector('[data-tour]');
    if (!element) return { relabel() {} };
    const tablist = element.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const screens = [...element.querySelectorAll('.tour-screens img')];
    const count = element.querySelector('[data-tour-count]');
    const toggle = element.querySelector('[data-tour-toggle]');
    const device = element.querySelector('.tour-device');
    const phone = element.querySelector('.tour-phone');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pausedBy = { offscreen: true, focus: false, hover: false, hidden: document.hidden };
    let index = 0;

    const playing = () => element.classList.contains('is-playing');
    const relabel = () => toggle.setAttribute('aria-label', t(playing() ? 'tour.pause' : 'tour.play'));
    const updatePause = () => element.classList.toggle('is-paused', Object.values(pausedBy).some(Boolean));

    function restartBar() {
      const bar = tabs[index].querySelector('.tour-bar span');
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }

    function show(next) {
      index = (next + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].classList.toggle('is-active', active);
        screens[i].classList.toggle('is-active', active);
      });
      count.textContent = `${index + 1} / ${tabs.length}`;
      // Keep the active tab visible in the scrollable row on phones, without moving the page.
      const tab = tabs[index];
      if (tablist.scrollWidth > tablist.clientWidth) {
        tablist.scrollTo({ left: tab.offsetLeft - (tablist.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      restartBar();
    }

    function setPlaying(on) {
      element.classList.toggle('is-playing', on);
      relabel();
      if (on) restartBar();
    }

    const choose = (next) => { show(next); setPlaying(false); };

    tabs.forEach((tab, i) => tab.addEventListener('click', () => choose(i)));
    tablist.addEventListener('keydown', (event) => {
      const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in targets)) return;
      event.preventDefault();
      choose(targets[event.key]);
      tabs[index].focus();
    });
    element.querySelector('[data-tour-prev]').addEventListener('click', () => choose(index - 1));
    element.querySelector('[data-tour-next]').addEventListener('click', () => choose(index + 1));
    toggle.addEventListener('click', () => setPlaying(!playing()));
    element.addEventListener('animationend', (event) => {
      if (event.animationName === 'tour-fill') show(index + 1);
    });

    // Swipe the phone to change module; vertical scrolling keeps working (touch-action: pan-y).
    let start = null;
    phone.addEventListener('pointerdown', (event) => { start = { x: event.clientX, y: event.clientY }; });
    phone.addEventListener('pointercancel', () => { start = null; });
    phone.addEventListener('pointerup', (event) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) choose(index + (dx < 0 ? 1 : -1));
    });

    device.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { pausedBy.hover = true; updatePause(); } });
    device.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') { pausedBy.hover = false; updatePause(); } });
    element.addEventListener('focusin', (event) => { pausedBy.focus = event.target.matches(':focus-visible'); updatePause(); });
    element.addEventListener('focusout', (event) => {
      if (!element.contains(event.relatedTarget)) { pausedBy.focus = false; updatePause(); }
    });
    document.addEventListener('visibilitychange', () => { pausedBy.hidden = document.hidden; updatePause(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { pausedBy.offscreen = !entry.isIntersecting; updatePause(); }, { threshold: 0.5 }).observe(phone);
    } else {
      pausedBy.offscreen = false;
    }

    show(0);
    setPlaying(!reducedMotion);
    updatePause();
    return { relabel };
  }

  apply(initialLanguage());
  root.classList.remove('i18n-pending');
})();
