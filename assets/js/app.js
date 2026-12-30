/* =========================================================
   Portfolio — interactions, i18n, and the cartoon cat
   ========================================================= */

/* ---------------------------------------------------------
   1. Internationalisation (ID <-> EN)
   --------------------------------------------------------- */

const I18N = {
  id: {
    "meta.title": "Syahrial Rafky — Portofolio",
    "a11y.home": "Syahrial Rafky, kembali ke atas",
    "a11y.nav": "Navigasi utama",
    "a11y.lang": "ID / EN, ganti bahasa ke Inggris",

    "nav.about": "Tentang",
    "nav.project": "Proyek",

    "hero.kicker": "PORTOFOLIO",
    "hero.role": "Mahasiswa Teknologi Informasi&nbsp;&middot; Pengembang Game &amp; Perangkat Lunak",
    "hero.tagline":
      "Membangun sistem interaktif, dari game Godot hingga platform web Laravel, dengan fokus pada performa dan keamanan.",
    "hero.ctaProject": "Lihat Proyek",
    "hero.ctaAbout": "Kenali Saya",
    "hero.scroll": "Gulir untuk menjelajah",

    "about.lead":
      "Saya mahasiswa semester tujuh Teknologi Informasi Universitas Jember, fokus pada pengembangan game dan rekayasa web.",
    "about.body":
      "Pekerjaan saya mencakup keseluruhan alur: merancang sistem permainan di Godot dengan GDScript dan ekstensi C++, membangun platform web multi-peran dengan Laravel, serta meneliti keamanan aplikasi melalui skripsi kuantitatif tentang performa anti-cheat.",
    "about.skills": "Keahlian",
    "about.education": "Pendidikan",
    "about.now": "sekarang",
    "about.degree": "S1 Teknologi Informasi, Fakultas Ilmu Komputer",
    "about.mbkmTitle": "Magang MBKM",
    "about.mbkmMeta": "Pengembangan platform web manajemen proyek konstruksi",

    "skill.game": "Pengembangan Game",
    "skill.web": "Rekayasa Web",
    "skill.sec": "Keamanan &amp; Riset",
    "skill.secItems": "AES-GCM&nbsp;&middot; Analisis Statistik&nbsp;&middot; Penulisan Ilmiah",
    "skill.tools": "Perkakas",

    "stats.a": "Proyek",
    "stats.b": "Bidang",
    "stats.c": "Semester",

    "project.lead": "Tiga karya pilihan yang mewakili minat saya pada permainan, web, dan keamanan.",
    "project.p1kind": "Permainan",
    "project.p1desc":
      "Permainan puzzle top-down yang mengikuti Ahan dan robot pendampingnya, Solus, dalam misi mematikan superkomputer yang menguasai kota. Dibuat dengan Godot, dengan karya seni gambar tangan dan musik orisinal.",
    "project.p1alt": "Sampul game Solus: Ahan memeluk robot Solus di bawah logo judul",
    "project.p2kind": "Platform Web",
    "project.p2desc":
      "Platform manajemen proyek konstruksi yang dikembangkan selama magang MBKM. Memuat akses multi-peran, single sign-on OAuth eksternal, pelacakan termin pembayaran, dan penjadwalan proyek.",
    "project.internal": "Proyek magang",
    "project.p3kind": "Riset",
    "project.p3title": "Anti-Cheat Godot",
    "project.p3desc":
      "Studi kuantitatif yang membandingkan performa dan ketahanan modul anti-cheat Godot antara implementasi GDScript dan GDExtension, mencakup proteksi memori, integritas berkas, dan enkripsi AES-GCM.",
    "project.thesis": "Skripsi",

    "works.title": "Karya Lain",
    "works.g2alt": "Layar judul game: ilmuwan berjas lab yang terkejut, dikelilingi mamut, ikan biru, dan katak hijau",
    "works.g2desc":
      "Kecelakaan di laboratorium melempar seorang ilmuwan jutaan tahun ke masa lalu dan mengubahnya menjadi ikan kecil. Untuk kembali ke masa depan, ia harus berevolusi menjadi hewan-hewan lain dalam platformer piksel 2D ini.",
    "works.g2credit":
      "Karya tim untuk Gamevidia by Arkavidia 11.0. Program: Skylumi, Ayuma, krgtw. Aset 2D: Tamaeru, Riz.",
    "works.link": "Lihat di itch.io",

    "tag.design": "Desain",
    "tag.stats": "Statistik",

    "nav.awards": "Penghargaan",

    "project.p7name": "Game Edukasi",
    "project.p7desc": "Kumpulan game edukasi 2D / 3D untuk web, desktop, dan mobile — dari kuis dan permainan motorik sampai RPG naratif dan game dengan Computer Vision.",
    "project.p7alt": "Kolase game edukasi: SOLUS, Gelembung Ajaib, Tangkap Rasa, dan UNWRITTEN",

    "awards.title": "Penghargaan &amp; Pencapaian",
    "awards.second": "Juara 2",
    "awards.runnerUp": "Juara Harapan&nbsp;1",
    "awards.finalist": "Finalis",
    "awards.d1": "Penghargaan juara 2 pada tim Pecah Telor. Sebagai tim support, bertanggung jawab atas pengembangan website dan 4 game di dalamnya.",
    "awards.d2": "Penghargaan juara 2 pada tim Gedebog Pisang.",
    "awards.d3": "Menjadi finalis dalam kompetisi LIDM divisi ITDP bersama tim Pecah Telor.",
    "awards.d4": "Penghargaan juara 2 pada tim Bismillah kategori Data Mining.",
    "awards.d5": "Juara harapan pertama dalam kompetisi Game Development bersama tim Arerumi.",
    "awards.d6": "Menjadi finalis dalam kompetisi Game Development bersama tim Arerumi.",
    "awards.d7": "Menjadi finalis Capture The Flag bersama tim Gedebog Pisang.",
    "awards.d8": "Menjadi finalis Capture The Flag bersama tim Gedebog Pisang.",
    "awards.d9": "Menjadi finalis Capture The Flag bersama tim Gedebog Pisang.",
    "awards.d10": "Menjadi finalis Capture The Flag bersama tim Gedebog Pisang.",
    "awards.d11": "Menjadi finalis Capture The Flag bersama tim Gedebog Pisang.",

    "exp.title": "Pengalaman",
    "exp.now": "Sekarang",
    "exp.locJember": "Jember, Jawa Timur, Indonesia",
    "exp.locUnej": "Universitas Jember, Jawa Timur, Indonesia",
    "exp.eastJava": "Jawa Timur",
    "exp.t2": "Penelitian &mdash; Lab Infrastruktur Teknologi",
    "exp.t5": "Teknologi Informasi",
    "exp.d1": "Menjadi sistem administrator website dan jurnal di Delta Kreatif.",
    "exp.d2": "Asisten praktikum dan pengajar Sistem Operasi untuk lebih dari 70 mahasiswa, serta melakukan penelitian dosen.",
    "exp.d3": "Mengajar cybersecurity tentang game hacking kepada anggota internal UKM dan menjadi Ketua Pelaksana Pembinaan CTF.",
    "exp.d4": "Membuat website UKM LAOS, mengajar Git kepada anggota internal UKM, dan menjadi Ketua Pelaksana Website Development Competition.",
    "exp.d5": "Mahasiswa aktif Teknologi Informasi Universitas Jember.",
    "exp.d6": "Kegiatan ekstrakurikuler musik, dengan peran sebagai music producer dan pianist.",
    "exp.d7": "Menyelesaikan pendidikan menengah atas dengan prestasi yang baik.",

    "contact.title": "Mari Bekerja Sama",
    "contact.text": "Tertarik untuk berkolaborasi, atau sekadar ingin mengobrol? Saya selalu terbuka untuk proyek menarik dan kesempatan kerja sama yang menantang.",

    "g.metaTitle": "Game Edukasi 2D / 3D — Syahrial Rafky",
    "g.home": "Syahrial Rafky, kembali ke portofolio",
    "g.kicker": "GAME DEVELOPMENT",
    "g.title": "Game Edukasi 2D / 3D",
    "g.lead": "Kumpulan game edukatif berbasis website, desktop, dan mobile. Materi kurikulum diterjemahkan menjadi mekanik permainan — dari kuis dan permainan motorik sampai RPG naratif dan game dengan deteksi gerakan kamera.",
    "g.meta1": "24 tangkapan layar",
    "g.cta": "Lihat Layanan",
    "g.pdf": "Unduh Portofolio (PDF)",
    "g.back": "&larr; Kembali ke portofolio",
    "g.solusT": "SOLUS",
    "g.solusS": "Game naratif 3D bertema edukasi — menu utama, eksplorasi ruang, dan sistem peta misi.",
    "g.gelembungT": "Gelembung Ajaib",
    "g.gelembungS": "Game edukasi anak bertema kebersihan — menu, pemilihan level, dan permainan.",
    "g.tangkapRasaT": "Tangkap Rasa",
    "g.tangkapRasaS": "Game motorik dan pengenalan rasa — menu, instruksi, dan permainan.",
    "g.papanSeimbangT": "Papan Seimbang",
    "g.papanSeimbangS": "Game keseimbangan dan koordinasi tangan — menu, instruksi, dan permainan.",
    "g.kartuCocokT": "Kartu Cocok",
    "g.kartuCocokS": "Game memori dan pencocokan kartu — menu, instruksi, dan permainan.",
    "g.petaLevelT": "Peta Level &amp; Progres",
    "g.petaLevelS": "Aplikasi pembelajaran interaktif: peta misi, level, dan rapor kompetensi siswa.",
    "g.unwrittenT": "UNWRITTEN",
    "g.unwrittenS": "Game 3D low-poly: menu utama dan eksplorasi dunia.",
    "g.lainnyaT": "Game Lainnya",
    "g.lainnyaS": "Eksplorasi ruang, mini-game kartu edukasi, dan berbagai prototipe permainan.",
    "g.shot": "tangkapan layar",
    "g.preview": "Pratinjau tangkapan layar",
    "g.close": "Tutup",
    "g.prev": "Sebelumnya",
    "g.next": "Berikutnya",

    "footer.title": "Mari membangun sesuatu.",
    "footer.text": "Terbuka untuk kolaborasi di bidang pengembangan game, web, dan riset.",
    "footer.rights": "Seluruh hak cipta dilindungi.",
  },

  en: {
    "meta.title": "Syahrial Rafky — Portfolio",
    "a11y.home": "Syahrial Rafky, back to top",
    "a11y.nav": "Main navigation",
    "a11y.lang": "ID / EN, switch language to Indonesian",

    "nav.about": "About",
    "nav.project": "Project",

    "hero.kicker": "PORTFOLIO",
    "hero.role": "Informatics Engineering Student&nbsp;&middot; Game &amp; Software Developer",
    "hero.tagline":
      "Building interactive systems, from Godot games to Laravel web platforms, with a focus on performance and security.",
    "hero.ctaProject": "View Project",
    "hero.ctaAbout": "Get to Know Me",
    "hero.scroll": "Scroll to explore",

    "about.lead":
      "I am a seventh-semester Informatics Engineering student at Universitas Jember, focusing on game development and web engineering.",
    "about.body":
      "My work spans the full pipeline: designing gameplay systems in Godot with GDScript and C++ extensions, building multi-role web platforms with Laravel, and researching application security through a quantitative thesis on anti-cheat performance.",
    "about.skills": "Skills",
    "about.education": "Education",
    "about.now": "present",
    "about.degree": "B.Sc. Informatics Engineering, Faculty of Computer Science",
    "about.mbkmTitle": "MBKM Internship",
    "about.mbkmMeta": "Development of a construction project management web platform",

    "skill.game": "Game Development",
    "skill.web": "Web Engineering",
    "skill.sec": "Security &amp; Research",
    "skill.secItems": "AES-GCM&nbsp;&middot; Statistical Analysis&nbsp;&middot; Scientific Writing",
    "skill.tools": "Tooling",

    "stats.a": "Projects",
    "stats.b": "Domains",
    "stats.c": "Semester",

    "project.lead": "Three selected works that represent my interests in games, the web, and security.",
    "project.p1kind": "Game",
    "project.p1desc":
      "A top-down puzzle game following Ahan and his robot companion, Solus, on a mission to shut down the supercomputer ruling the city. Built in Godot with hand-drawn art and an original soundtrack.",
    "project.p1alt": "Solus game cover: Ahan holding the robot Solus beneath the title logo",
    "project.p2kind": "Web Platform",
    "project.p2desc":
      "A construction project management platform developed during an MBKM internship. It features multi-role access, external OAuth single sign-on, payment-term tracking, and project scheduling.",
    "project.internal": "Internship project",
    "project.p3kind": "Research",
    "project.p3title": "Godot Anti-Cheat",
    "project.p3desc":
      "A quantitative study comparing the performance and resilience of Godot anti-cheat modules between GDScript and GDExtension implementations, covering memory protection, file integrity, and AES-GCM encryption.",
    "project.thesis": "Thesis",

    "works.title": "Other Works",
    "works.g2alt": "Game title screen: a startled scientist in a lab coat, surrounded by a mammoth, a blue fish, and a green frog",
    "works.g2desc":
      "A lab accident throws a scientist millions of years into the past and turns him into a small fish. To get back to the future, he has to evolve into other animals in this 2D pixel platformer.",
    "works.g2credit":
      "Team project for Gamevidia by Arkavidia 11.0. Programming: Skylumi, Ayuma, krgtw. 2D assets: Tamaeru, Riz.",
    "works.link": "View on itch.io",

    "tag.design": "Design",
    "tag.stats": "Statistics",

    "nav.awards": "Awards",

    "project.p7name": "Educational Games",
    "project.p7desc": "A collection of 2D / 3D educational games for web, desktop, and mobile — from quizzes and motor-skill games to narrative RPGs and Computer Vision games.",
    "project.p7alt": "Educational games collage: SOLUS, Gelembung Ajaib, Tangkap Rasa, and UNWRITTEN",

    "awards.title": "Awards &amp; Recognition",
    "awards.second": "2nd Place",
    "awards.runnerUp": "1st Runner Up",
    "awards.finalist": "Finalist",
    "awards.d1": "2nd place with team Pecah Telor. As the support team, responsible for developing the website and the four games inside it.",
    "awards.d2": "2nd place with team Gedebog Pisang.",
    "awards.d3": "Finalist in the LIDM competition, ITDP division, with team Pecah Telor.",
    "awards.d4": "2nd place with team Bismillah in the Data Mining category.",
    "awards.d5": "First runner-up in a Game Development competition with team Arerumi.",
    "awards.d6": "Finalist in a Game Development competition with team Arerumi.",
    "awards.d7": "Finalist in Capture The Flag with team Gedebog Pisang.",
    "awards.d8": "Finalist in Capture The Flag with team Gedebog Pisang.",
    "awards.d9": "Finalist in Capture The Flag with team Gedebog Pisang.",
    "awards.d10": "Finalist in Capture The Flag with team Gedebog Pisang.",
    "awards.d11": "Finalist in Capture The Flag with team Gedebog Pisang.",

    "exp.title": "Experience",
    "exp.now": "Present",
    "exp.locJember": "Jember, East Java, Indonesia",
    "exp.locUnej": "University of Jember, East Java, Indonesia",
    "exp.eastJava": "East Java",
    "exp.t2": "Research &mdash; Technology Infrastructure Lab",
    "exp.t5": "Information Technology",
    "exp.d1": "System administrator for the website and journal at Delta Kreatif.",
    "exp.d2": "Operating Systems teaching assistant for more than 70 students, while also supporting faculty research.",
    "exp.d3": "Teaching cybersecurity — especially game hacking — to internal UKM members, and serving as Head of CTF Training.",
    "exp.d4": "Built the UKM LAOS website, taught Git to internal UKM members, and served as Head of the Website Development Competition.",
    "exp.d5": "Active Information Technology student at Universitas Jember.",
    "exp.d6": "Music extracurricular activity, serving as a music producer and pianist.",
    "exp.d7": "Completed secondary education with good academic results.",

    "contact.title": "Let’s Work Together",
    "contact.text": "Interested in collaborating, or just want to chat? I am always open to interesting projects and challenging opportunities.",

    "g.metaTitle": "2D / 3D Educational Games — Syahrial Rafky",
    "g.home": "Syahrial Rafky, back to portfolio",
    "g.kicker": "GAME DEVELOPMENT",
    "g.title": "2D / 3D Educational Games",
    "g.lead": "A collection of educational games for web, desktop, and mobile. Curriculum material is translated into game mechanics — from quizzes and motor-skill games to narrative RPGs and camera-motion detection.",
    "g.meta1": "24 screenshots",
    "g.cta": "View Service",
    "g.pdf": "Download Portfolio (PDF)",
    "g.back": "&larr; Back to portfolio",
    "g.solusT": "SOLUS",
    "g.solusS": "Narrative 3D educational game — main menu, room exploration, and a mission map system.",
    "g.gelembungT": "Gelembung Ajaib",
    "g.gelembungS": "Children's hygiene-themed educational game — menu, level select, and gameplay.",
    "g.tangkapRasaT": "Tangkap Rasa",
    "g.tangkapRasaS": "Motor-skill and taste-recognition game — menu, instructions, and gameplay.",
    "g.papanSeimbangT": "Papan Seimbang",
    "g.papanSeimbangS": "Balance and hand-coordination game — menu, instructions, and gameplay.",
    "g.kartuCocokT": "Kartu Cocok",
    "g.kartuCocokS": "Memory and card-matching game — menu, instructions, and gameplay.",
    "g.petaLevelT": "Level Map &amp; Progress",
    "g.petaLevelS": "Interactive learning app: mission map, levels, and student competency reports.",
    "g.unwrittenT": "UNWRITTEN",
    "g.unwrittenS": "Low-poly 3D game: main menu and world exploration.",
    "g.lainnyaT": "Other Games",
    "g.lainnyaS": "Room exploration, educational card mini-games, and various game prototypes.",
    "g.shot": "screenshot",
    "g.preview": "Screenshot preview",
    "g.close": "Close",
    "g.prev": "Previous",
    "g.next": "Next",

    "footer.title": "Let’s build something.",
    "footer.text": "Open to collaborations in game development, web engineering, and research.",
    "footer.rights": "All rights reserved.",
  },
};

const LANG_KEY = "portfolio.lang";

let currentLang = detectLang();

function detectLang() {
  let stored = null;
  try {
    stored = localStorage.getItem(LANG_KEY);
  } catch (e) {
    /* storage unavailable, ignore */
  }
  if (stored === "id" || stored === "en") return stored;
  const nav = (navigator.language || "id").toLowerCase();
  return nav.startsWith("id") ? "id" : "en";
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict[document.documentElement.dataset.title || "meta.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    const value = dict[el.getAttribute("data-i18n-label")];
    if (value != null) el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const value = dict[el.getAttribute("data-i18n-alt")];
    if (value != null) el.setAttribute("alt", value);
  });

  document.querySelectorAll(".lang-opt").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.lang === lang);
  });

  document.dispatchEvent(new CustomEvent("langchange", { detail: dict }));

  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    /* storage unavailable — ignore */
  }
}

const langToggle = document.getElementById("langToggle");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLang(currentLang === "id" ? "en" : "id");
  });
}

applyLang(currentLang);

/* ---------------------------------------------------------
   2. Header, progress bar, navigation state
   --------------------------------------------------------- */

const header = document.getElementById("header");
const progress = document.getElementById("progress");

function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop;
  if (header) header.classList.toggle("is-scrolled", y > 24);

  if (progress) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = h > 0 ? Math.min(y / h, 1) : 0;
    progress.style.width = (ratio * 100).toFixed(2) + "%";
  }
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------------------------------------------------------
   3. Opening animation, scroll reveal + counters
   --------------------------------------------------------- */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Runs `ready` once the rectangles start to part, or straight away without an intro.
   Any click, key or scroll skips ahead. */
function playIntro(ready) {
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro || !root.classList.contains("intro-on")) {
    intro?.remove();
    ready();
    return;
  }

  const skipOn = ["pointerdown", "keydown", "wheel", "touchmove"];
  let opened = false;
  function open() {
    if (opened) return;
    opened = true;
    skipOn.forEach((type) => window.removeEventListener(type, open));
    intro.classList.add("is-open");
    setTimeout(ready, 450);
    setTimeout(() => {
      intro.remove();
      root.classList.remove("intro-on");
    }, 1150);
  }
  skipOn.forEach((type) => window.addEventListener(type, open, { passive: true }));

  // wait for the logo, but not for long on a slow connection
  const logo = intro.querySelector("img");
  Promise.race([logo.decode().catch(() => {}), new Promise((done) => setTimeout(done, 1500))]).then(() => {
    intro.classList.add("is-pop");
    setTimeout(open, 1450);
  });
}

if (!reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = Array.from(el.parentElement?.children || []);
        const idx = siblings.indexOf(el);
        const delay = Math.min(Math.max(idx, 0), 6) * 70;
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-in");
        // hand the element back to its own hover transitions once revealed
        setTimeout(() => {
          el.classList.remove("reveal", "is-in");
          el.style.transitionDelay = "";
        }, delay + 800);
        obs.unobserve(el);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  playIntro(() => document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el)));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
}

function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  const duration = 1100;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

if (!reduceMotion) {
  const countObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll(".count").forEach((el) => countObserver.observe(el));
} else {
  document.querySelectorAll(".count").forEach((el) => {
    el.textContent = el.dataset.count || "0";
  });
}

/* ---------------------------------------------------------
   4. Active nav link
   --------------------------------------------------------- */

const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = document.querySelectorAll("main > section[id]");

if (sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => navObserver.observe(s));
}

/* ---------------------------------------------------------
   5. Footer year
   --------------------------------------------------------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------------------------------------------------------
   6. Hero cat: pupils follow the pointer
   --------------------------------------------------------- */

const cat = document.getElementById("cat");
const pupils = document.getElementById("pupils");

if (cat && pupils && !reduceMotion) {
  let queued = false;
  let px = 0;
  let py = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      px = e.clientX;
      py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const r = cat.getBoundingClientRect();
        if (r.bottom < 0) return;
        const dx = px - (r.left + r.width / 2);
        const dy = py - (r.top + r.height * 0.35);
        const reach = Math.min(Math.hypot(dx, dy) / 160, 1);
        const angle = Math.atan2(dy, dx);
        pupils.style.transform = `translate(${(Math.cos(angle) * 8 * reach).toFixed(1)}px, ${(Math.sin(angle) * 10 * reach).toFixed(1)}px)`;
      });
    },
    { passive: true }
  );
}

onScroll();
