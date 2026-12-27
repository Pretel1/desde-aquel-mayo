/* =============================================================
   DESDE AQUEL MAYO — Lógica principal
   ============================================================= */
const CONFIG = {
  whatsappNumber: "51935738276",
  metIn: new Date(2026, 4, 1),        // mayo de 2026 (sin día exacto)
  luzBirthday: { month: 2, day: 17 }  // 17 de marzo
};

const TRACKS = [
  {
    title: "Pero Te Conocí",
    artist: "Reik",
    moment: "Cuando nos conocimos en mayo",
    ids: ["gZcm-t2OZoM", "rcRX1ma5Zh4"],
    spotify: "https://open.spotify.com/search/Pero%20Te%20Conoci%20Reik",
    youtube: "https://www.youtube.com/watch?v=rcRX1ma5Zh4",
    lyrics: [
      { line: "Nunca había creído en los planes, pero te conocí.", hl: false },
      { line: "Nunca había sentido por nadie lo que por ti sentí.", hl: false },
      { line: "Sin explicación llegaste así", hl: true },
      { line: "y me enamoraste el corazón.", hl: true }
    ]
  },
  {
    title: "AYAYAY",
    artist: "Jorge Cuellar",
    moment: "Por tus ojitos tan bellos",
    ids: ["_TGWL21qe44", "MMxHDM83nF8"],
    spotify: "https://open.spotify.com/search/AYAYAY%20Jorge%20Cuellar",
    youtube: "https://www.youtube.com/watch?v=MMxHDM83nF8",
    lyrics: [
      { line: "No sé lo que estoy sintiendo, creo que me estoy enamorando de ti.", hl: false },
      { line: "Yo que no me suelo enamorar,", hl: true },
      { line: "pero tienes unos ojitos tan bellos,", hl: true },
      { line: "porfa dame chance de perderme en ellos.", hl: false }
    ]
  },
  {
    title: "Te Voy a Amar",
    artist: "Axel",
    moment: "Mi promesa para lo que viene",
    ids: ["8OJ3qsWtkGg", "KZh60U1PqSE"],
    spotify: "https://open.spotify.com/search/Te%20Voy%20a%20Amar%20Axel",
    youtube: "https://www.youtube.com/watch?v=KZh60U1PqSE",
    lyrics: [
      { line: "Es poco decir que eres mi luz, mi cielo, mi otra mitad.", hl: false },
      { line: "Lo blanco y negro se vuelve color, y todo es dulce cuando está en tu voz.", hl: false },
      { line: "Te voy a amar y hacerte sentir", hl: true },
      { line: "que cada día yo te vuelvo a elegir.", hl: true }
    ]
  }
];

const ICONS = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
  replay: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  vol: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12z"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.59 3L19 9.59 17.59 8.17 15.17 10.6 12.76 8.17 11.34 9.59 13.76 12l-2.42 2.41 1.42 1.42 2.41-2.42 2.42 2.42L19 14.41z"/></svg>'
};

/* =============================================================
   FOTOS CURADAS VISUALMENTE (cero fotos fuera de contexto)
   ============================================================= */
const P = (f) => "luz/WhatsApp Image 2026-12-25 at " + f + ".jpeg";

// Primera foto principal en portada: Luz con traje típico (2 chicas)
const HERO_PHOTO = P("7.26.03 PM (2)");

// La única foto real de Luz y Dany juntos (protagonista de Nuestra Historia)
const TOGETHER_PHOTO = P("7.24.43 PM");

// Avatar circular cercano para el visor de historias
const AVATAR_PHOTO = P("7.26.02 PM (1)");

// Galería de Luz (20 momentos únicos, sin repetir la foto de portada ni la foto juntos)
const GALLERY = [
  { file: P("7.26.02 PM (1)"), title: "Tu sonrisa", text: "Tienes esa calma bonita que mejora e ilumina cualquier día." },
  { file: P("7.26.00 PM (3)"), title: "Un corazón para guardar", text: "Ese gesto tuyo con traje típico dice más que mil palabras." },
  { file: P("7.07.48 PM"), title: "Orgullo y dulzura", text: "Tus raíces, tu sombrero bordado y tu sonrisa te hacen única." },
  { file: P("7.25.56 PM (1)"), title: "Tus logros", text: "Admiro tu esfuerzo y todo lo que vas consiguiendo con dedicación." },
  { file: P("7.25.56 PM"), title: "Entre montañas", text: "Con tu poncho lleno de colores, sigues siendo lo más bonito del paisaje." },
  { file: P("7.25.57 PM"), title: "Noche de medalla", text: "Celebrando tus metas con esa elegancia que ilumina todo." },
  { file: P("7.25.57 PM (2)"), title: "Desde lo alto", text: "Con toda la ciudad detrás y tú robándote toda mi atención." },
  { file: P("7.25.59 PM (1)"), title: "Rincón con encanto", text: "Haces que cualquier escalera llena de flores parezca una postal." },
  { file: P("7.25.59 PM"), title: "Calma natural", text: "Esa ternura tan tuya de conectar con la naturaleza y lo sencillo." },
  { file: P("7.26.00 PM"), title: "Dulzura", text: "Esa sonrisa tranquila que me fue enamorando poco a poco." },
  { file: P("7.26.00 PM (1)"), title: "Tu mirada", text: "Basta mirarte un segundo para sentir calma de verdad." },
  { file: P("7.26.00 PM (2)"), title: "Detalles tuyos", text: "Cada gesto tuyo tiene una calidez imposible de olvidar." },
  { file: P("7.26.00 PM (4)"), title: "Tal como eres", text: "Me gustas así, auténtica, serena y sin poses." },
  { file: P("7.26.01 PM (1)"), title: "Tu estilo", text: "Siempre lista para llenar de color cualquier día." },
  { file: P("7.26.01 PM"), title: "Luz serena", text: "Llevas tu nombre con toda la razón del mundo." },
  { file: P("7.26.02 PM (2)"), title: "Compartir", text: "Me encanta ver el cariño con el que rodeas a quienes quieres." },
  { file: P("7.26.02 PM (3)"), title: "Presencia", text: "Tienes una elegancia natural que atrapa sin esfuerzo." },
  { file: P("7.26.02 PM"), title: "En mi mente", text: "La sonrisa que se me viene a la memoria en medio del día." },
  { file: P("7.26.03 PM (1)"), title: "Esencia de Piscis", text: "Sensible, noble y con un corazón enorme." },
  { file: P("7.26.13 PM"), title: "Tu lado espontáneo", text: "Esa ternura divertida que siempre logra sacarme una sonrisa." }
];

// Línea editorial de Nuestra Historia (sin fotos sueltas fuera de lugar)
const TIMELINE = [
  { when: "Mayo de 2026", title: "El comienzo sin fecha", text: "No anotamos el día exacto en el calendario. Solo sé que fue en mayo cuando coincidimos y algo distinto empezó a nacer." },
  { when: "Los primeros meses", title: "Conocernos sin prisa", text: "Conversaciones que se alargaban, risas sinceras y las ganas de saber un poco más de ti cada semana." },
  { when: "En el camino", title: "Me fui enamorando", text: "No hubo un instante forzado. Con el paso del tiempo entendí que ya te quería de verdad y que tu presencia me daba paz." },
  { when: "Hoy y lo que viene", title: "Todo por escribirse", text: "Hasta hoy solo tenemos una foto juntos, porque los mejores recuerdos y capítulos empiezan a escribirse desde el momento en que te vea." }
];

/* =============================================================
   CARTAS
   ============================================================= */
const LETTERS = [
  {
    tag: "Primera carta",
    title: "Aquel mayo",
    preview: "No tengo marcado el día, pero sí lo que empezó a cambiar desde entonces.",
    body: `Luz,

Si busco una fecha exacta en el calendario, no la encuentro. Solo sé que fue en mayo de 2026 cuando nos conocimos, y que a veces las cosas más verdaderas llegan así: sin avisar y sin necesidad de contar los días.

Al principio era solo el gusto de hablar contigo y conocerte un poco más. No había apuro ni planes. Pero sin darme cuenta, tu presencia se fue volviendo una de las mejores partes de mis días.

Hoy miro hacia atrás y agradezco que nuestros caminos se hayan cruzado en ese mayo.`
  },
  {
    tag: "Segunda carta",
    title: "Cómo me fui enamorando",
    preview: "No fue un impulso. Fue el tiempo, la confianza y la forma en que me tratas.",
    body: `Luz,

Lo más bonito de lo que siento es que no nació de un impulso, sino del tiempo que fuimos compartiendo. Mes a mes, entre conversaciones sinceras, risas y esa forma tan cálida que tienes de tratarme, me fui enamorando de ti casi sin notarlo.

Llegó un punto en que ya nos tratábamos con cariño, con cuidado y con esa complicidad que solo aparece cuando dos personas encajan de verdad.

No me enamoré de una idea perfecta. Me enamoré de ti: de cómo eres, de cómo sientes y de la paz que me da saberte cerca.`
  },
  {
    tag: "Tercera carta",
    title: "Agua y tierra",
    preview: "Tú naciste un diecisiete de marzo, yo un nueve de mayo. Y encajamos.",
    body: `Luz,

Me gusta pensar en cómo se complementan tu forma de ser y la mía. Tú, nacida un diecisiete de marzo, con la sensibilidad y la ternura de Piscis. Yo, nacido un nueve de mayo, con la paciencia y la lealtad de Tauro.

Dicen que el agua y la tierra se necesitan: el agua hace florecer a la tierra, y la tierra le da al agua un lugar donde descansar.

Eso quiero ser para ti: un lugar tranquilo y seguro donde puedas ser tú misma, mientras yo sigo aprendiendo de tu luz.`
  },
  {
    tag: "Cuarta carta",
    title: "Cuando te vea",
    preview: "Llegó el momento de decírtelo de frente, y dejar que esto siga fluyendo.",
    body: `Luz,

Siento que ya llegó el momento de dar este paso y decírtelo cuando te vea. Ya nos tratamos con amor, ya te pienso a cada rato y ya ocupas un lugar enorme en mi vida.

No quiero prometerte perfección ni apurar el tiempo. Quiero pedirte que seas mi novia para ponerle nombre a esto tan real que estamos viviendo, y dejar que nuestra historia siga fluyendo hacia adelante, con calma, respeto y mucho cariño.

Lo mejor de nosotros todavía está por escribirse. Y quiero escribirlo contigo.`
  }
];

const POEMS = [
  {
    tag: "Poema uno",
    title: "Mayo sin fecha",
    verses: `No guardé en el calendario
el día exacto de aquel mayo,
pero guardé en la memoria
la calma con que llegaste.

Sin prisa pasó el tiempo,
sin ruido creció el cariño,
y cuando quise darme cuenta
ya eras mi lugar favorito.`
  },
  {
    tag: "Poema dos",
    title: "Agua y tierra",
    verses: `Naciste en marzo, agua serena,
con luz de cielo en la mirada;
nací en mayo, tierra firme
que cuida aquello que más ama.

Cuando el agua toca la tierra
no hay tormenta ni desvelo:
nace un camino tranquilo
donde florece lo sincero.`
  },
  {
    tag: "Poema tres",
    title: "Lo que empieza contigo",
    verses: `Ya nos hablamos con ternura,
ya nos cuidamos sin pedirlo,
solo faltaba una pregunta
para nombrar este camino.

Que fluya el tiempo que nos espera,
que vengan risas y destinos,
porque si tomo hoy tu mano
sé que el futuro es contigo.`
  }
];

/* =============================================================
   UTILIDADES
   ============================================================= */
const $ = (id) => document.getElementById(id);
const full = (p) => encodeURI(p);
const thumb = (p) => encodeURI("thumbs/" + p);
const setIcon = (el, name) => { if (el) el.innerHTML = ICONS[name]; };

function hydrateIcons(root = document) {
  root.querySelectorAll(".ico[data-icon]").forEach((el) => setIcon(el, el.dataset.icon));
}

/* =============================================================
   INICIO
   ============================================================= */
document.addEventListener("DOMContentLoaded", () => {
  hydrateIcons();
  $("heroImg").src = full(HERO_PHOTO);
  $("togetherImg").src = full(TOGETHER_PHOTO);
  $("keepsakeImg").src = thumb(TOGETHER_PHOTO);
  $("storyAvatar").src = thumb(AVATAR_PHOTO);

  initIntro();
  initNav();
  initCounters();
  renderTimeline();
  renderGallery();
  renderLetters();
  renderPoems();
  initReveal();
  initArchTilt();
  initStories();
  initLetterModal();
  initMusic();
  initGames();
  initHeart();
  initProposal();

  if (window.YT && window.YT.Player) window.onYouTubeIframeAPIReady();
});

/* ---------- Intro ---------- */
let introPick = "random";

function initIntro() {
  $("introTracks").addEventListener("click", (e) => {
    const btn = e.target.closest(".intro-track");
    if (!btn) return;
    introPick = btn.dataset.pick;
    document.querySelectorAll(".intro-track").forEach((b) => b.classList.toggle("active", b === btn));

    if (introPick === "random") {
      setShuffleMode(true);
      selectTrack(Math.floor(Math.random() * TRACKS.length), false);
    } else {
      setShuffleMode(false);
      selectTrack(Number(introPick), false);
    }
  });

  $("introBtn").addEventListener("click", () => {
    if (introPick === "random") {
      setShuffleMode(true);
    }
    $("intro").classList.add("out");
    document.body.classList.remove("locked");
    $("dock").classList.add("show");
    playMusic();
    document.querySelectorAll("#inicio .reveal").forEach((el) => el.classList.add("in"));
  });
}

/* ---------- Navegación ---------- */
function initNav() {
  const nav = $("nav");
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 30), { passive: true });

  const links = document.querySelectorAll(".nav-links a, .mobile-nav a");
  const sections = ["historia", "signos", "galeria", "cartas", "poemas", "musica", "juegos", "pregunta"].map($);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && io.observe(s));
}

/* ---------- Fechas y contadores que se actualizan cada día ---------- */
const YES_STORAGE_KEY = "desdeAquelMayo_yesDate";
let lastDayKey = "";

function getLocalToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toIsoDay(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function parseIsoDay(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
  const [y, m, day] = str.split("-").map(Number);
  return new Date(y, m - 1, day);
}

function formatLongDate(d, withWeekday = false) {
  try {
    const opts = withWeekday
      ? { weekday: "long", day: "numeric", month: "long", year: "numeric" }
      : { day: "numeric", month: "long", year: "numeric" };
    return new Intl.DateTimeFormat("es-PE", opts).format(d);
  } catch (_) {
    return toIsoDay(d);
  }
}

function updateYesStatusDates() {
  let savedIso = null;
  try { savedIso = localStorage.getItem(YES_STORAGE_KEY); } catch (_) {}
  const yesDate = parseIsoDay(savedIso);
  if (!yesDate) return;

  const today = getLocalToday();
  const elapsed = Math.max(0, Math.round((today - yesDate) / 86400000));
  $("yesDateLabel").textContent = formatLongDate(yesDate, false);

  if (elapsed === 0) {
    $("yesElapsedLabel").textContent = "Piscis y Tauro, nuestra historia comienza hoy";
  } else if (elapsed === 1) {
    $("yesElapsedLabel").textContent = "Piscis y Tauro, 1 día escribiendo nuestra historia";
  } else {
    $("yesElapsedLabel").textContent = `Piscis y Tauro, ${elapsed} días escribiendo nuestra historia`;
  }
}

function refreshLiveDates(animate = false) {
  const today = getLocalToday();
  lastDayKey = toIsoDay(today);

  // 1. Fecha actual viva en portada
  $("liveDateText").textContent = "Hoy, " + formatLongDate(today, true);

  // 2. Días transcurridos desde mayo de 2026
  const days = Math.max(0, Math.round((today - CONFIG.metIn) / 86400000));
  $("statDaysLabel").textContent = days === 1 ? "día desde mayo de 2026" : "días desde mayo de 2026";
  if (animate) animateNumber($("statDays"), days);
  else $("statDays").textContent = String(days);

  // 3. Cuenta regresiva automática para el cumpleaños de Luz (17 de marzo)
  let bday = new Date(today.getFullYear(), CONFIG.luzBirthday.month, CONFIG.luzBirthday.day);
  if (bday < today) {
    bday = new Date(today.getFullYear() + 1, CONFIG.luzBirthday.month, CONFIG.luzBirthday.day);
  }
  const toBday = Math.max(0, Math.round((bday - today) / 86400000));

  if (toBday === 0) {
    $("statBirthday").textContent = "Hoy";
    $("statBirthdayLabel").textContent = "feliz cumpleaños, Luz";
  } else {
    $("statBirthdayLabel").textContent = toBday === 1 ? "día para tu cumpleaños" : "días para tu cumpleaños";
    if (animate) animateNumber($("statBirthday"), toBday);
    else $("statBirthday").textContent = String(toBday);
  }

  // 4. Días desde que aceptó (si ya presionó Sí, quiero)
  updateYesStatusDates();
}

function scheduleMidnightRefresh() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
  const msUntilMidnight = Math.max(1000, nextMidnight - now);
  setTimeout(() => {
    refreshLiveDates(false);
    scheduleMidnightRefresh();
  }, msUntilMidnight);
}

function initCounters() {
  refreshLiveDates(true);
  scheduleMidnightRefresh();

  const checkDayRollover = () => {
    if (toIsoDay(getLocalToday()) !== lastDayKey) {
      refreshLiveDates(false);
    }
  };

  setInterval(checkDayRollover, 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkDayRollover();
  });
  window.addEventListener("focus", checkDayRollover);
}

function animateNumber(el, target) {
  const start = performance.now();
  const dur = 1600;
  const step = (t) => {
    const k = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Render ---------- */
function renderTimeline() {
  $("timeline").innerHTML = TIMELINE.map((t) => `
    <li class="t-item reveal">
      <div class="t-body">
        <p class="t-when">${t.when}</p>
        <h3>${t.title}</h3>
        <p>${t.text}</p>
      </div>
    </li>`).join("");
}

function renderGallery() {
  $("gallery").innerHTML = GALLERY.map((g, i) => `
    <button class="m-item reveal" type="button" data-i="${i}">
      <img src="${thumb(g.file)}" alt="${g.title}" loading="lazy" decoding="async" />
      <figcaption>${g.title}</figcaption>
    </button>`).join("");
}

function renderLetters() {
  $("letters").innerHTML = LETTERS.map((l, i) => `
    <button class="envelope reveal" type="button" data-i="${i}">
      <span class="flap" aria-hidden="true"></span>
      <span class="seal" aria-hidden="true">L</span>
      <p class="e-tag">${l.tag}</p>
      <h3>${l.title}</h3>
      <p>${l.preview}</p>
    </button>`).join("");
}

function renderPoems() {
  $("poems").innerHTML = POEMS.map((p) => `
    <article class="poem reveal">
      <p class="eyebrow">${p.tag}</p>
      <h3>${p.title}</h3>
      <div class="poem-verses">${p.verses}</div>
    </article>`).join("");
}

/* ---------- Aparición suave al hacer scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (!el.closest("#inicio")) io.observe(el);
  });
}

function initArchTilt() {
  const arch = $("heroArch");
  if (!window.matchMedia("(hover: hover)").matches) return;
  arch.addEventListener("mousemove", (e) => {
    const r = arch.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    arch.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  arch.addEventListener("mouseleave", () => (arch.style.transform = ""));
}

/* =============================================================
   VISOR DE HISTORIAS (estilo Instagram)
   ============================================================= */
function initStories() {
  const box = $("stories");
  const bars = $("storyBars");
  const img = $("storyImg");
  let cur = 0;
  let pressAt = 0;

  const show = (i) => {
    cur = i;
    const item = GALLERY[i];
    const tSrc = thumb(item.file);
    img.src = tSrc;
    $("storyBgImg").src = tSrc;
    const hi = new Image();
    hi.onload = () => { if (cur === i) img.src = hi.src; };
    hi.src = full(item.file);
    if (GALLERY[i + 1]) { const pre = new Image(); pre.src = thumb(GALLERY[i + 1].file); }
    $("storyTitle").textContent = item.title;
    $("storyText").textContent = item.text;

    [...bars.children].forEach((b, j) => {
      b.className = j < i ? "done" : "";
      if (j === i) {
        void b.offsetWidth;
        b.className = "active";
      }
    });
  };

  const open = (i) => {
    bars.innerHTML = GALLERY.map(() => "<span><i></i></span>").join("");
    box.classList.remove("hidden", "paused");
    document.body.classList.add("locked");
    show(i);
  };

  const close = () => {
    box.classList.add("hidden");
    document.body.classList.remove("locked");
  };

  const next = () => (cur < GALLERY.length - 1 ? show(cur + 1) : close());
  const prev = () => show(Math.max(0, cur - 1));

  $("gallery").addEventListener("click", (e) => {
    const btn = e.target.closest(".m-item");
    if (btn) open(Number(btn.dataset.i));
  });

  bars.addEventListener("animationend", next);
  $("storyClose").addEventListener("click", close);

  let downX = 0;
  [["zonePrev", prev], ["zoneNext", next]].forEach(([id, fn]) => {
    const z = $(id);
    z.addEventListener("contextmenu", (e) => e.preventDefault());
    z.addEventListener("pointerdown", (e) => {
      pressAt = Date.now();
      downX = e.clientX;
      box.classList.add("paused");
    });
    z.addEventListener("pointerup", (e) => {
      box.classList.remove("paused");
      const dx = e.clientX - downX;
      if (Math.abs(dx) > 42) {
        dx < 0 ? next() : prev();
      } else if (Date.now() - pressAt < 260) {
        fn();
      }
    });
    z.addEventListener("pointercancel", () => box.classList.remove("paused"));
    z.addEventListener("pointerleave", () => box.classList.remove("paused"));
  });

  document.addEventListener("keydown", (e) => {
    if (box.classList.contains("hidden")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });
}

/* ---------- Cartas ---------- */
function initLetterModal() {
  const modal = $("letterModal");
  const close = () => { modal.classList.add("hidden"); document.body.classList.remove("locked"); };

  $("letters").addEventListener("click", (e) => {
    const env = e.target.closest(".envelope");
    if (!env) return;
    const l = LETTERS[Number(env.dataset.i)];
    $("letterTag").textContent = l.tag;
    $("letterTitle").textContent = l.title;
    $("letterBody").textContent = l.body;
    modal.classList.remove("hidden");
    document.body.classList.add("locked");
  });

  $("letterClose").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.classList.contains("hidden")) close(); });
}

/* =============================================================
   MÚSICA MULTICANCIONES (ELECCIÓN + MODO ALEATORIO + AUTO-NEXT)
   ============================================================= */
let yt = null;
let ytReady = false;
let trackIdx = Math.floor(Math.random() * TRACKS.length);
let backupIdx = 0;
let shuffleMode = true;
let playing = false;
let wantPlay = false;
let muted = false;
let tick = null;

function renderPlaylist() {
  $("playlist").innerHTML = TRACKS.map((t, i) => `
    <button type="button" class="track-item${i === trackIdx ? " active" : ""}" data-track="${i}">
      <span class="track-info">
        <span class="track-tag">${t.moment}</span>
        <span class="track-name">${t.title}</span>
        <span class="track-artist">${t.artist}</span>
      </span>
      <span class="track-badge" aria-hidden="true">${i === trackIdx && playing ? ICONS.pause : ICONS.play}</span>
    </button>`).join("");
}

function syncTrackUI() {
  const t = TRACKS[trackIdx];
  $("chipTitle").textContent = t.title;
  $("chipArtist").textContent = t.artist;
  $("dockTitle").textContent = t.title;
  $("dockArtist").textContent = t.artist;
  $("vinylArtist").textContent = t.artist;
  $("playerMoment").textContent = t.moment;
  $("playerTitle").textContent = t.title;
  $("playerArtist").textContent = t.artist;
  $("spotifyLink").href = t.spotify;
  $("youtubeLink").href = t.youtube;
  $("playerLyrics").innerHTML = t.lyrics.map((l) => `<p${l.hl ? ' class="hl"' : ""}>${l.line}</p>`).join("");
  $("progressFill").style.width = "0%";
  $("curTime").textContent = "0:00";

  document.querySelectorAll(".track-item").forEach((el, i) => {
    const isCur = i === trackIdx;
    el.classList.toggle("active", isCur);
    const badge = el.querySelector(".track-badge");
    if (badge) badge.innerHTML = isCur && playing ? ICONS.pause : ICONS.play;
  });
}

function setShuffleMode(on) {
  shuffleMode = on;
  const btn = $("shuffleBtn");
  if (btn) btn.classList.toggle("active", on);
}

function selectTrack(newIdx, autoPlay = true) {
  trackIdx = ((newIdx % TRACKS.length) + TRACKS.length) % TRACKS.length;
  backupIdx = 0;
  syncTrackUI();

  const vid = TRACKS[trackIdx].ids[0];
  if (!ytReady || !yt) {
    if (autoPlay) wantPlay = true;
    return;
  }

  try {
    if (autoPlay) {
      wantPlay = false;
      if (!muted) { yt.unMute(); yt.setVolume(85); }
      yt.loadVideoById(vid);
      $("ytStatus").textContent = "Reproduciendo " + TRACKS[trackIdx].title;
    } else {
      yt.cueVideoById(vid);
    }
  } catch (_) {}
}

function stepTrack(dir = 1, autoPlay = true) {
  if (shuffleMode && TRACKS.length > 1) {
    const candidates = TRACKS.map((_, i) => i).filter((i) => i !== trackIdx);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    selectTrack(pick, autoPlay);
  } else {
    selectTrack(trackIdx + dir, autoPlay);
  }
}

window.onYouTubeIframeAPIReady = function () {
  if (yt || !window.YT || !YT.Player) return;
  const firstId = TRACKS[trackIdx].ids[0];
  const vars = { autoplay: 0, controls: 0, loop: 0, playsinline: 1, rel: 0 };
  if (location.protocol.startsWith("http")) vars.origin = location.origin;

  yt = new YT.Player("ytPlayerHost", {
    width: "240",
    height: "180",
    videoId: firstId,
    playerVars: vars,
    events: {
      onReady: () => {
        ytReady = true;
        if (wantPlay) playMusic();
      },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING) {
          setPlaying(true);
          $("ytStatus").textContent = "Sonando " + TRACKS[trackIdx].title + " de " + TRACKS[trackIdx].artist;
        } else if (e.data === YT.PlayerState.PAUSED) {
          setPlaying(false);
          $("ytStatus").textContent = "En pausa";
        } else if (e.data === YT.PlayerState.ENDED) {
          stepTrack(1, true);
        }
      },
      onError: () => {
        const curTrack = TRACKS[trackIdx];
        if (backupIdx + 1 < curTrack.ids.length) {
          backupIdx++;
          const nextId = curTrack.ids[backupIdx];
          if (playing || wantPlay) yt.loadVideoById(nextId);
          else yt.cueVideoById(nextId);
          return;
        }
        setPlaying(false);
        $("ytStatus").innerHTML = 'Si no suena aquí, <a href="' + curTrack.youtube + '" target="_blank" rel="noopener noreferrer">escúchala en YouTube</a>.';
      }
    }
  });
};

function playMusic() {
  if (!ytReady) { wantPlay = true; $("ytStatus").textContent = "Cargando " + TRACKS[trackIdx].title; return; }
  wantPlay = false;
  try {
    if (!muted) { yt.unMute(); yt.setVolume(85); }
    yt.playVideo();
  } catch (_) {}
}

function pauseMusic() { if (ytReady) yt.pauseVideo(); }
const toggleMusic = () => (playing ? pauseMusic() : playMusic());

function setPlaying(on) {
  playing = on;
  ["playBtn", "dockPlay"].forEach((id) => setIcon($(id).querySelector(".ico"), on ? "pause" : "play"));
  const hero = $("heroPlayBtn");
  setIcon(hero.querySelector(".ico"), on ? "pause" : "play");
  hero.querySelector(".lbl").textContent = on ? "Pausar canción" : "Escuchar nuestras canciones";
  ["chipEq", "dockEq"].forEach((id) => $(id).classList.toggle("on", on));
  ["vinylDisc", "dockDisc"].forEach((id) => $(id).classList.toggle("spinning", on));

  document.querySelectorAll(".track-item").forEach((el, i) => {
    const badge = el.querySelector(".track-badge");
    if (badge) badge.innerHTML = i === trackIdx && on ? ICONS.pause : ICONS.play;
  });

  clearInterval(tick);
  if (on) tick = setInterval(updateProgress, 700);
}

function updateProgress() {
  if (!ytReady) return;
  const cur = yt.getCurrentTime() || 0;
  const dur = yt.getDuration() || 230;
  $("progressFill").style.width = Math.min(100, (cur / dur) * 100) + "%";
  $("curTime").textContent = fmt(cur);
  $("durTime").textContent = fmt(dur);
}

const fmt = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

function initMusic() {
  renderPlaylist();
  syncTrackUI();
  setShuffleMode(true);

  $("playlist").addEventListener("click", (e) => {
    const item = e.target.closest(".track-item");
    if (!item) return;
    const idx = Number(item.dataset.track);
    if (idx === trackIdx) toggleMusic();
    else selectTrack(idx, true);
  });

  ["heroPlayBtn", "chipPlayBtn", "playBtn", "dockPlay"].forEach((id) => $(id).addEventListener("click", toggleMusic));
  $("prevBtn").addEventListener("click", () => stepTrack(-1, true));
  $("nextBtn").addEventListener("click", () => stepTrack(1, true));
  $("dockNext").addEventListener("click", () => stepTrack(1, true));

  $("shuffleBtn").addEventListener("click", () => {
    setShuffleMode(!shuffleMode);
    $("ytStatus").textContent = shuffleMode ? "Modo aleatorio activado" : "Orden continuo activado";
  });

  $("muteBtn").addEventListener("click", () => {
    if (!ytReady) return;
    muted = !muted;
    muted ? yt.mute() : yt.unMute();
    setIcon($("muteBtn").querySelector(".ico"), muted ? "mute" : "vol");
  });

  $("seekBar").addEventListener("click", (e) => {
    if (!ytReady) return;
    const r = e.currentTarget.getBoundingClientRect();
    yt.seekTo(yt.getDuration() * ((e.clientX - r.left) / r.width), true);
    updateProgress();
  });
}

/* =============================================================
   JUEGOS ROTATIVOS (RULETA + CARTAS GIRATORIAS + RASPA)
   ============================================================= */
const WHEEL_SLICES = [
  {
    short: "Un abrazo",
    tag: "Promesa uno",
    title: "Un abrazo largo sin prisa",
    text: "El primer abrazo fuerte cuando nos veamos, de esos que dicen todo lo que guardamos desde mayo."
  },
  {
    short: "Una foto",
    tag: "Promesa dos",
    title: "Nuestra segunda foto juntos",
    text: "Tomarnos nuestra próxima foto juntos para que aquella primera ya no esté sola y empiece nuestro álbum."
  },
  {
    short: "Una salida",
    tag: "Promesa tres",
    title: "Una cita elegida por ti",
    text: "Ir al lugar que tú elijas, sin apuros, solo para conversar, reírnos y disfrutar de estar juntos."
  },
  {
    short: "Canciones",
    tag: "Promesa cuatro",
    title: "Escuchar nuestras canciones juntos",
    text: "Oír frente a frente cada canción que te dediqué, sabiendo que cada frase habla de ti."
  },
  {
    short: "Un deseo",
    tag: "Promesa cinco",
    title: "Un deseo cumplido para ti",
    text: "Vale por algo especial que quieras que hagamos juntos el día que nos encontremos."
  },
  {
    short: "La pregunta",
    tag: "El destino",
    title: "Directo al capítulo final",
    text: "La ruleta dice que ya llegó el momento de bajar y responder la pregunta que preparé para ti."
  }
];

function initGames() {
  const order = ["wheel", "memory", "scratch"];
  const panelMap = { wheel: "gameWheel", memory: "gameMemory", scratch: "gameScratch" };
  let activeGame = "wheel";
  let scratchPainter = null;

  const activateGame = (g) => {
    activeGame = g;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.game === g));
    order.forEach((key) => {
      const el = $(panelMap[key]);
      el.classList.toggle("active", key === g);
      if (key === g) el.classList.add("in");
    });
    if (g === "scratch") {
      requestAnimationFrame(() => {
        if (!scratchPainter) scratchPainter = initScratch();
        else scratchPainter();
      });
    }
  };

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => activateGame(tab.dataset.game));
  });

  $("nextGameBtn").addEventListener("click", () => {
    const nextIdx = (order.indexOf(activeGame) + 1) % order.length;
    activateGame(order[nextIdx]);
  });

  initWheel();
  initMemory();
}

function initWheel() {
  const canvas = $("wheelCanvas");
  const ctx = canvas.getContext("2d");
  const TAU = Math.PI * 2;
  const n = WHEEL_SLICES.length;
  const sliceAngle = TAU / n;
  const size = 340;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 10;
  const accents = ["#9be7ff", "#ffb3d9", "#ffe3a3", "#c9a7ff", "#9be7ff", "#d8bf94"];

  let rot = -Math.PI / 2 - sliceAngle / 2;
  let spinning = false;
  let activeIndex = -1;
  let bag = [];

  const drawWheel = () => {
    ctx.clearRect(0, 0, size, size);

    // Aro exterior holográfico
    const ringGrad = ctx.createLinearGradient(0, 0, size, size);
    ringGrad.addColorStop(0, "#9be7ff");
    ringGrad.addColorStop(0.35, "#c9a7ff");
    ringGrad.addColorStop(0.7, "#ffb3d9");
    ringGrad.addColorStop(1, "#ffe3a3");

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, TAU);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 3;
    ctx.stroke();

    for (let i = 0; i < n; i++) {
      const a0 = rot + i * sliceAngle;
      const a1 = a0 + sliceAngle;
      const isWinner = !spinning && i === activeIndex;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, a0, a1);
      ctx.closePath();

      if (isWinner) {
        const wg = ctx.createRadialGradient(cx, cy, 24, cx, cy, radius);
        wg.addColorStop(0, "#231d33");
        wg.addColorStop(1, "#35294a");
        ctx.fillStyle = wg;
      } else {
        ctx.fillStyle = i % 2 === 0 ? "#121118" : "#181622";
      }
      ctx.fill();

      ctx.strokeStyle = "rgba(216, 191, 148, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Punto luminoso en el borde de cada sección
      const mid = a0 + sliceAngle / 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(mid) * (radius - 12), cy + Math.sin(mid) * (radius - 12), 3, 0, TAU);
      ctx.fillStyle = accents[i % accents.length];
      ctx.fill();

      // Texto de cada sección
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(mid);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isWinner ? "#ffe3a3" : "#f3eee5";
      ctx.font = (isWinner ? "600 " : "500 ") + "14px 'Manrope', sans-serif";
      ctx.fillText(WHEEL_SLICES[i].short, radius - 26, 0);
      ctx.restore();
    }
  };

  const nextTarget = () => {
    if (!bag.length) {
      bag = WHEEL_SLICES.map((_, idx) => idx).sort(() => Math.random() - 0.5);
      if (bag[bag.length - 1] === activeIndex && bag.length > 1) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
    }
    return bag.pop();
  };

  const spin = () => {
    if (spinning) return;
    spinning = true;

    const targetIdx = nextTarget();
    const desiredMod = ((-Math.PI / 2 - (targetIdx + 0.5) * sliceAngle) % TAU + TAU) % TAU;
    const currentMod = ((rot % TAU) + TAU) % TAU;
    const delta = (desiredMod - currentMod + TAU) % TAU;
    const jitter = (Math.random() - 0.5) * sliceAngle * 0.36;

    const startRot = rot;
    const endRot = startRot + 6 * TAU + delta + jitter;
    const dur = 3400;
    const t0 = performance.now();

    $("wheelTag").textContent = "Girando la ruleta";
    $("spinWheelBtn").disabled = true;
    $("wheelCenterBtn").disabled = true;

    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - k, 4);
      rot = startRot + (endRot - startRot) * ease;
      drawWheel();

      if (k < 1) {
        requestAnimationFrame(step);
      } else {
        spinning = false;
        activeIndex = targetIdx;
        drawWheel();
        const res = WHEEL_SLICES[targetIdx];
        $("wheelTag").textContent = res.tag;
        $("wheelResultTitle").textContent = res.title;
        $("wheelResultText").textContent = res.text;
        $("spinWheelBtn").disabled = false;
        $("wheelCenterBtn").disabled = false;
        $("spinWheelBtn").textContent = "Volver a girar";
        confetti(45);
      }
    };

    requestAnimationFrame(step);
  };

  $("spinWheelBtn").addEventListener("click", spin);
  $("wheelCenterBtn").addEventListener("click", spin);
  canvas.addEventListener("click", spin);
  drawWheel();
}

function initMemory() {
  const grid = $("memoryGrid");
  const allPool = [TOGETHER_PHOTO, HERO_PHOTO, ...GALLERY.map((g) => g.file)];
  let first = null, lock = false, pairs = 0, moves = 0;

  const pickSix = () => {
    const shuffled = [...allPool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 6);
  };

  const build = () => {
    first = null; lock = false; pairs = 0; moves = 0;
    $("memPairs").textContent = "0 de 6";
    $("memMoves").textContent = "0";
    $("memWin").classList.add("hidden");
    const chosen = pickSix();
    const deck = [...chosen, ...chosen].sort(() => Math.random() - 0.5);
    grid.innerHTML = deck.map((src) => `
      <button class="card" type="button" data-src="${src}" aria-label="Carta de memoria">
        <span class="card-inner">
          <span class="card-face card-back">L</span>
          <span class="card-face card-front"><img src="${thumb(src)}" alt="" loading="lazy" decoding="async" /></span>
        </span>
      </button>`).join("");
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card || lock || card === first || card.classList.contains("matched")) return;
    card.classList.add("flipped");
    if (!first) { first = card; return; }

    moves++;
    $("memMoves").textContent = moves;
    const a = first, b = card;
    first = null;

    if (a.dataset.src === b.dataset.src) {
      a.classList.add("matched");
      b.classList.add("matched");
      pairs++;
      $("memPairs").textContent = pairs + " de 6";
      if (pairs === 6) { $("memWin").classList.remove("hidden"); confetti(70); }
    } else {
      lock = true;
      setTimeout(() => { a.classList.remove("flipped"); b.classList.remove("flipped"); lock = false; }, 700);
    }
  });

  $("memRestart").addEventListener("click", build);
  build();
}

function initScratch() {
  const canvas = $("scratchCanvas");
  const box = $("scratchBox");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let down = false, last = null;

  const paintCover = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.classList.remove("done");
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#b99567");
    g.addColorStop(0.35, "#f1dcb5");
    g.addColorStop(0.65, "#caa877");
    g.addColorStop(1, "#e8cfa3");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(42, 30, 18, 0.78)";
    ctx.font = "italic 500 30px 'Cormorant Garamond', serif";
    ctx.textAlign = "center";
    ctx.fillText("Raspa aquí", r.width / 2, r.height / 2 + 10);

    ctx.globalCompositeOperation = "destination-out";
  };

  const pos = (e) => {
    const b = canvas.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top };
  };

  const scratch = (p) => {
    ctx.lineWidth = 48;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo((last || p).x, (last || p).y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  };

  const checkCleared = () => {
    if (canvas.classList.contains("done") || !canvas.width) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 128) { total++; if (data[i] === 0) clear++; }
    if (total && clear / total > 0.45) {
      canvas.classList.add("done");
      confetti(60);
    }
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (!canvas.width) paintCover();
    down = true;
    last = null;
    canvas.setPointerCapture(e.pointerId);
    scratch(pos(e));
  });
  canvas.addEventListener("pointermove", (e) => { if (down) scratch(pos(e)); });
  const endStroke = () => { if (!down) return; down = false; last = null; checkCleared(); };
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  $("scratchReset").addEventListener("click", paintCover);

  paintCover();
  return () => { if (!canvas.width) paintCover(); };
}

/* =============================================================
   CORAZÓN HOLOGRÁFICO 3D (solo se anima cuando está visible)
   ============================================================= */
let heartBoost = 1;

function initHeart() {
  const canvas = $("heartCanvas");
  const ctx = canvas.getContext("2d");
  const colors = ["#9be7ff", "#c9a7ff", "#ffb3d9", "#ffe3a3", "#f3eee5"];
  const pts = [];

  for (let i = 0; i < 220; i++) {
    const t = (i / 220) * Math.PI * 2;
    const k = 0.8 + Math.random() * 0.22;
    const layer = (Math.random() - 0.5) * 2;
    pts.push({
      x: 16 * Math.pow(Math.sin(t), 3) * k,
      y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k,
      z: layer * 5,
      s: 1.2 + Math.random() * 1.5,
      c: colors[i % colors.length],
      ph: Math.random() * 6.28
    });
  }

  let angle = 0, visible = false, raf = 0;

  const draw = (time) => {
    if (!visible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    angle += 0.01 * heartBoost;
    const cx = canvas.width / 2, cy = canvas.height / 2 - 6;
    const sc = 6.2 * (1 + Math.sin(time * 0.0042) * 0.045);
    const cos = Math.cos(angle), sin = Math.sin(angle);

    for (const p of pts) {
      const rx = p.x * cos - p.z * sin;
      const rz = p.x * sin + p.z * cos;
      const per = 240 / (240 - rz * 6);
      ctx.globalAlpha = 0.4 + 0.55 * Math.abs(Math.sin(time * 0.002 + p.ph));
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(cx + rx * sc * per, cy + p.y * sc * per, p.s * per, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(draw);
  }).observe(canvas);
}

/* =============================================================
   PROPUESTA + RECUERDO CONMEMORATIVO + WHATSAPP
   ============================================================= */
function initProposal() {
  const no = $("btnNo");
  const note = $("note");
  const preview = $("waPreviewText");
  const baseLine = "Dany, vi la página que hiciste para mí y mi respuesta es sí. Quiero ser tu novia.";
  const phrases = [
    "Ese botón prefiere no ser presionado.",
    "Inténtalo otra vez, creo que tampoco quiere.",
    "Mejor mira el otro botón.",
    "En esta historia solo hay una respuesta."
  ];
  let n = 0;

  const composeMessage = () => {
    const extra = note.value.trim();
    return extra ? baseLine + "\n\n" + extra : baseLine;
  };

  const syncPreview = () => {
    preview.textContent = composeMessage();
  };

  note.addEventListener("input", syncPreview);

  $("phraseChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".phrase-chip");
    if (!chip) return;
    const phrase = chip.dataset.phrase;
    const current = note.value.trim();

    if (chip.classList.contains("selected")) {
      chip.classList.remove("selected");
      note.value = current.replace(phrase, "").replace(/\s{2,}/g, " ").trim();
    } else {
      chip.classList.add("selected");
      note.value = current ? current + " " + phrase : phrase;
    }
    syncPreview();
  });

  const dodge = (e) => {
    e.preventDefault();
    const mx = Math.min(100, window.innerWidth * 0.2);
    const my = 56;
    no.style.transform = `translate(${(Math.random() - 0.5) * 2 * mx}px, ${(Math.random() - 0.5) * my}px) scale(${Math.max(0.72, 1 - n * 0.05)})`;
    $("tease").textContent = phrases[n % phrases.length];
    n++;
  };
  no.addEventListener("mouseenter", dodge);
  no.addEventListener("touchstart", dodge, { passive: false });
  no.addEventListener("click", dodge);

  const gate = $("questionGate");
  const stage = $("questionStage");
  const cel = $("celebrate");

  // Paso 1 -> Paso 2: Al presionar aparece la pregunta
  $("revealQuestionBtn").addEventListener("click", () => {
    heartBoost = 1.45;
    gate.classList.add("hidden");
    cel.classList.add("hidden");
    stage.classList.remove("hidden");
    $("answers").classList.remove("hidden");
    $("tease").textContent = "";
    no.style.transform = "";
    n = 0;
    confetti(36);
    setTimeout(() => stage.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
  });

  // Paso 2 -> Paso 3: Al presionar "Sí, quiero" aparece el recuerdo y WhatsApp
  $("btnYes").addEventListener("click", () => {
    try {
      if (!parseIsoDay(localStorage.getItem(YES_STORAGE_KEY))) {
        localStorage.setItem(YES_STORAGE_KEY, toIsoDay(getLocalToday()));
      }
    } catch (_) {}

    heartBoost = 2;
    stage.classList.add("hidden");
    gate.classList.add("hidden");

    const saved = (() => {
      try { return parseIsoDay(localStorage.getItem(YES_STORAGE_KEY)); } catch (_) { return null; }
    })();
    if (saved) updateYesStatusDates();
    else $("yesDateLabel").textContent = formatLongDate(getLocalToday(), false);

    cel.classList.remove("hidden");
    syncPreview();
    confetti(140);
    setTimeout(() => confetti(90), 700);
    setTimeout(() => cel.scrollIntoView({ behavior: "smooth", block: "nearest" }), 180);
    if (!playing) playMusic();
  });

  // Volver al inicio de la pregunta para volver a verla
  $("replayQuestionBtn").addEventListener("click", () => {
    heartBoost = 1;
    cel.classList.add("hidden");
    stage.classList.add("hidden");
    gate.classList.remove("hidden");
    no.style.transform = "";
    n = 0;
  });

  $("sendWa").addEventListener("click", () => {
    const msg = composeMessage();
    window.open("https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  });
}

/* =============================================================
   CONFETI ELEGANTE
   ============================================================= */
function confetti(count) {
  const c = $("confetti");
  const ctx = c.getContext("2d");
  c.width = innerWidth;
  c.height = innerHeight;
  const colors = ["#9be7ff", "#c9a7ff", "#ffb3d9", "#ffe3a3", "#d8bf94", "#f3eee5"];
  const ps = Array.from({ length: count }, () => ({
    x: Math.random() * c.width,
    y: -20 - Math.random() * 160,
    w: 4 + Math.random() * 5,
    h: 8 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 3,
    vy: 2.4 + Math.random() * 3.4,
    r: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 0.2,
    col: colors[(Math.random() * colors.length) | 0]
  }));
  let f = 0;
  const step = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = 0;
    for (const p of ps) {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y < c.height + 20) alive++;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive && ++f < 240) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, c.width, c.height);
  };
  step();
}
