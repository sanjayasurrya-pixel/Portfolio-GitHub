// Hero typewriter
(function initTypewriter() {
  const el = document.querySelector('.typewriter');
  const caret = document.querySelector('.type-caret');
  if (!el) return;
  const full = 'Sanjaya\nSurya\nPradana';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.innerHTML = full.replace(/\n/g, '<br>');
    if (caret) caret.classList.add('is-done');
    return;
  }
  el.textContent = '';
  let i = 0;
  function tick() {
    const ch = full[i];
    if (ch === '\n') el.appendChild(document.createElement('br'));
    else el.appendChild(document.createTextNode(ch));
    i += 1;
    if (i < full.length) {
      const delay = ch === '\n' ? 260 : 70 + Math.random() * 55;
      setTimeout(tick, delay);
    } else if (caret) {
      setTimeout(() => caret.classList.add('is-done'), 900);
    }
  }
  setTimeout(tick, 420);
})();

// Intersection Observer for scroll reveals
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealEls.forEach(el => observer.observe(el));
  // auto-reveal headings
  const headingEls = document.querySelectorAll('h1:not(.hero-name), h2, h3, h4');
  headingEls.forEach((h) => {
    if (h.closest('.hero-stagger')) return;
    if (!h.classList.contains('reveal')) h.classList.add('reveal');
    if (![...h.classList].some(c => c.startsWith('reveal-delay-'))) {
      const d = h.tagName === 'H2' ? 'reveal-delay-1' : h.tagName === 'H3' ? 'reveal-delay-2' : 'reveal-delay-1';
      h.classList.add(d);
    }
    observer.observe(h);
  });
  // safety fallback: reveal anything still hidden after load
  const revealVisibleNow = () => {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) el.classList.add('visible');
    });
  };
  requestAnimationFrame(revealVisibleNow);
  window.addEventListener('load', revealVisibleNow, { once: true });
  setTimeout(() => document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible')), 2500);

  // Stagger children inside [data-reveal-stagger] containers
  document.querySelectorAll('[data-reveal-stagger]').forEach((container) => {
    const children = Array.from(container.children);
    children.forEach((child, i) => {
      if (!child.classList.contains('reveal')) child.classList.add('reveal');
      if (![...child.classList].some(c => c.startsWith('reveal-delay-'))) {
        child.classList.add(`reveal-delay-${Math.min((i % 8) + 1, 8)}`);
      }
      observer.observe(child);
    });
  });
} else {
  revealEls.forEach(el => el.classList.add('visible'));
  document.querySelectorAll('[data-reveal-stagger] > *').forEach(el => el.classList.add('visible'));
  document.querySelectorAll('h1, h2, h3, h4').forEach(el => el.classList.add('visible'));
}

// Dua bahasa: Indonesia & Inggris, toggle di pill navigasi
const I18N = {
  id: {
    nav_home: 'Beranda', nav_about: 'Tentang', nav_portfolio: 'Portofolio', nav_contact: 'Kontak', nav_cta: 'Hubungi saya',
    hero_greeting: 'Halo, saya Sanjaya, Junior Programmer',
    hero_tagline: 'Siswa SMKN 1 Kepanjen jurusan RPL. Saya membangun aplikasi web yang rapi dan mudah dipakai, dan siap belajar cepat di tim.',
    hero_meta: 'Junior Programmer  ·  Malang, Jawa Timur',
    btn_cv: 'Unduh CV', btn_projects: 'Lihat proyek',
    sec_profile: 'Profil', about_title: 'Tentang Saya',
    about_p1: 'Saya Siswa SMKN 1 Kepanjen jurusan Rekayasa Perangkat Lunak (RPL) tahun 2026. Selama 3 tahun di SMK, saya belajar fundamental pemrograman, basis data, dan pengembangan aplikasi berbasis web.',
    about_p2: 'Saya memiliki ketertarikan kuat pada pengembangan aplikasi web menggunakan JavaScript/TypeScript, serta antusias mempelajari teknologi modern seperti React, Node.js, dan database PostgreSQL. Saat ini saya mencari kesempatan sebagai Junior Programmer untuk mulai karier dan terus berkembang.',
    hl_edu_l: 'Pendidikan', hl_year_l: 'Tahun Lulus', hl_role_l: 'Posisi', hl_role_v: 'Junior Programmer', hl_loc_l: 'Lokasi', hl_loc_v: 'Kepanjen, Malang, Jawa Timur',
    sec_skills: 'Keahlian', skills_title: 'Teknologi & Tools',
    tab_projects: 'Proyek', tab_certificates: 'Sertifikat', tab_techstack: 'Tech Stack',
    sec_portfolio: 'Portofolio', portfolio_title: 'Proyek & Portofolio',
    pr_title_login: 'Halaman Login',
    pr_desc_login: 'Form login dengan kartu efek kaca, input username dan password, tombol tampil kata sandi, dan tautan daftar. Dibangun responsif dengan latar dekoratif yang mewah.',
    pr_desc_rekap: 'Website informasi wisata Pesona Kelok Mertan yang memperkenalkan keindahan panorama kereta api di Kulon Progo, Yogyakarta.',
    pr_desc_modal: 'Website promosi keripik singkong premium dengan desain modern dan elegan untuk memperkenalkan produk kepada pelanggan.',
    pr_title_task: 'Atlas Tata Surya',
    pr_desc_task: 'Visualisasi tata surya interaktif yang menampilkan planet, orbit, dan informasi singkat tiap benda langit dalam tampilan web.',
    pr_more: 'Lihat detail', pr_less: 'Tutup detail', pr_features: 'Fitur utama',
    sec_contact: 'Kontak', contact_title: 'Mari Terhubung',
    contact_text: 'Saya terbuka untuk menjawab berbagai pertanyaan.',
    form_name: 'Nama', form_email: 'Email', form_message: 'Pesan', form_submit: 'Kirim pesan',
    form_sending: 'Mengirim...', form_success: 'Pesan terkirim. Saya akan membalas ke email Anda.', form_error: 'Pesan belum terkirim. Coba lagi atau kirim lewat email.',
    ph_name: 'Tulis nama lengkap Anda', ph_email: 'nama@email.com',
    ph_message: 'Ceritakan keperluan Anda, misalnya tawaran kerja, magang, atau kolaborasi proyek. Jangan lupa sertakan cara menghubungi Anda kembali.',
    contact_links_heading: 'Atau temui saya di',
    footer_summary: 'Siswa SMKN 1 Kepanjen jurusan RPL. Membangun aplikasi web yang rapi, mudah dipakai, dan siap belajar di tiap proyek.',
    footer_nav: 'Navigasi', footer_projects: 'Proyek', footer_contact: 'Kontak', footer_top: 'Ke atas',
    skill_use_label: 'Dipakai untuk: '
  },
  en: {
    nav_home: 'Home', nav_about: 'About', nav_portfolio: 'Portfolio', nav_contact: 'Contact', nav_cta: 'Contact me',
    hero_greeting: "Hi, I'm Sanjaya, Junior Programmer",
    hero_tagline: 'Vocational high school student at SMKN 1 Kepanjen, software engineering major. I build clean, easy-to-use web apps and learn fast on a team.',
    hero_meta: 'Junior Programmer  ·  Malang, East Java',
    btn_cv: 'Download CV', btn_projects: 'View projects',
    sec_profile: 'Profile', about_title: 'About Me',
    about_p1: "I'm a vocational high school student at SMKN 1 Kepanjen, software engineering major, class of 2026. Over three years there I've learned programming fundamentals, databases, and web application development.",
    about_p2: "I'm strongly interested in web development with JavaScript/TypeScript and enjoy learning modern tools like React, Node.js, and PostgreSQL. I'm currently looking for a junior programmer role to start my career and keep growing.",
    hl_edu_l: 'Education', hl_year_l: 'Graduation', hl_role_l: 'Role', hl_role_v: 'Junior Programmer', hl_loc_l: 'Location', hl_loc_v: 'Kepanjen, Malang, East Java',
    sec_skills: 'Skills', skills_title: 'Tech & Tools',
    tab_projects: 'Projects', tab_certificates: 'Certificates', tab_techstack: 'Tech Stack',
    sec_portfolio: 'Portfolio', portfolio_title: 'Projects & Work',
    pr_title_login: 'Login Page',
    pr_desc_login: 'A responsive login form with a glass-effect card, username and password inputs, a show-password toggle, and a register link. Built responsively over an elegant decorative background.',
    pr_desc_rekap: 'A tourism website for Pesona Kelok Mertan, introducing the beauty of the railway panorama in Kulon Progo, Yogyakarta.',
    pr_desc_modal: 'A promotional website for premium cassava chips with a modern, elegant design to introduce the product to customers.',
    pr_title_task: 'Solar System Atlas',
    pr_desc_task: 'An interactive solar system visualization showing planets, orbits, and short facts about each celestial body on the web.',
    pr_more: 'View details', pr_less: 'Close details', pr_features: 'Key features',
    sec_contact: 'Contact', contact_title: "Let's Connect",
    contact_text: "I'm happy to answer any questions you have.",
    form_name: 'Name', form_email: 'Email', form_message: 'Message', form_submit: 'Send message',
    form_sending: 'Sending...', form_success: 'Message sent. I will reply to your email.', form_error: 'Message not sent. Please try again or send an email.',
    ph_name: 'Your full name', ph_email: 'name@email.com',
    ph_message: "Tell me what you need, a job offer, internship, or project collaboration. Don't forget to include how I can reach you back.",
    contact_links_heading: 'Or find me on',
    footer_summary: 'Vocational student at SMKN 1 Kepanjen, software engineering major. Building clean, easy-to-use web apps and learning on every project.',
    footer_nav: 'Navigation', footer_projects: 'Projects', footer_contact: 'Contact', footer_top: 'Back to top',
    skill_use_label: 'Used for: '
  }
};

let CURRENT_LANG = 'id';
try { CURRENT_LANG = localStorage.getItem('lang') === 'en' ? 'en' : 'id'; } catch {}

function t(key) {
  return (I18N[CURRENT_LANG] && I18N[CURRENT_LANG][key]) ?? I18N.id[key] ?? '';
}

function applyI18n() {
  const dict = I18N[CURRENT_LANG];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const v = dict[el.dataset.i18nPh];
    if (v != null) el.placeholder = v;
  });
  document.documentElement.lang = CURRENT_LANG;
  document.querySelectorAll('.lang-btn').forEach((b) => {
    const on = b.dataset.lang === CURRENT_LANG;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  if (typeof window.__onLangChange === 'function') window.__onLangChange();
}

document.querySelectorAll('.lang-btn').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.dataset.lang === CURRENT_LANG) return;
    CURRENT_LANG = b.dataset.lang;
    try { localStorage.setItem('lang', CURRENT_LANG); } catch {}
    applyI18n();
  });
});
applyI18n();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    let target = null;
    try {
      target = document.querySelector(href);
    } catch {
      return;
    }
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Tab Navigation for Portfolio Showcase
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function switchTab(targetTab) {
  // Update buttons
  tabButtons.forEach(btn => {
    const isActive = btn.dataset.tab === targetTab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
  });

  // Update panels
  tabPanels.forEach(panel => {
    const isActive = panel.id === `panel-${targetTab}`;
    panel.classList.toggle('active', isActive);
    panel.hidden = !isActive;
    if (isActive) {
      // Re-trigger reveal animations for the newly visible panel
      panel.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 50);
      });
    }
  });
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchTab(btn.dataset.tab);
  });

  // Keyboard navigation
  btn.addEventListener('keydown', (e) => {
    let targetIndex = -1;
    const currentIndex = Array.from(tabButtons).indexOf(btn);
    
    if (e.key === 'ArrowRight') {
      targetIndex = (currentIndex + 1) % tabButtons.length;
    } else if (e.key === 'ArrowLeft') {
      targetIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
    } else if (e.key === 'Home') {
      targetIndex = 0;
    } else if (e.key === 'End') {
      targetIndex = tabButtons.length - 1;
    }
    
    if (targetIndex >= 0) {
      e.preventDefault();
      tabButtons[targetIndex].focus();
      switchTab(tabButtons[targetIndex].dataset.tab);
    }
  });
});

// Deskripsi per keahlian, satu panel, diganti sesuai tombol yang dipilih
(function initSkills() {
  const buttons = document.querySelectorAll('.skill-item[data-skill]');
  const panel = document.querySelector('.skill-detail');
  const titleEl = document.getElementById('skill-detail-title');
  const levelEl = document.getElementById('skill-detail-level');
  const descEl = document.getElementById('skill-detail-desc');
  const useEl = document.getElementById('skill-detail-use');
  if (!buttons.length || !panel || !titleEl || !descEl) return;

  const INFO = {
    html: { name: 'HTML & CSS', id: { level: 'Terampil', desc: 'Menulis struktur semantik yang rapi dan stylesheet yang mudah dirawat, termasuk layout flexbox/grid dan halaman yang tetap rapi di layar HP.', use: 'halaman login, dashboard rekap, dan seluruh tampilan portfolio ini.' }, en: { level: 'Proficient', desc: 'Writing clean semantic structure and maintainable stylesheets, including flexbox/grid layout and pages that stay tidy on small screens.', use: 'the login page, the recap dashboard, and this whole portfolio.' } },
    js: { name: 'JavaScript (ES6+)', id: { level: 'Terampil', desc: 'Mengolah DOM, fetch data, dan modul ES6 untuk interaksi seperti tab portfolio, validasi form, dan modal notifikasi.', use: 'tab Projects/Sertifikat dan modal.' }, en: { level: 'Proficient', desc: 'DOM manipulation, fetching data, and ES6 modules for interactions like portfolio tabs, form validation, and notification modals.', use: 'the Projects/Certificates tabs and modals.' } },
    ts: { name: 'TypeScript Dasar', id: { level: 'Dasar', desc: 'Memahami tipe dasar, interface, dan type untuk props agar kesalahan operands tertangkap sebelum dijalankan.', use: 'mencoba menulis ulang komponen kecil React dengan aman.' }, en: { level: 'Basic', desc: 'Understanding basic types, interfaces, and prop typing so operand errors are caught before the code runs.', use: 'safely rewriting small React components.' } },
    react: { name: 'React.js', id: { level: 'Menengah', desc: 'Membangun UI dari komponen, mengatur state dengan hooks, dan mengambil data API dengan loading dan error yang jelas.', use: 'latihan aplikasi daftar tugas dan halaman dinamis.' }, en: { level: 'Intermediate', desc: 'Building UIs from components, managing state with hooks, and fetching API data with clear loading and error states.', use: 'to-do list practice apps and dynamic pages.' } },
    node: { name: 'Node.js & Express', id: { level: 'Menengah', desc: 'Menyusun server kecil dengan routing, middleware, dan autentikasi JWT, lalu mengujinya lewat Postman sebelum disambung ke aplikasi.', use: 'Task Management API di daftar proyek.' }, en: { level: 'Intermediate', desc: 'Setting up small servers with routing, middleware, and JWT auth, then testing through Postman before wiring into an app.', use: 'the Task Management API in the projects list.' } },
    php: { name: 'PHP & Laravel', id: { level: 'Menengah', desc: 'Terbiasa dari praktik SMK: routing, Blade, Eloquent, dan validasi form untuk aplikasi CRUD yang utuh.', use: 'tugas sekolah dan proyek CRUD berbasis server.' }, en: { level: 'Intermediate', desc: 'Comfortable from school practice: routing, Blade, Eloquent, and form validation for complete CRUD apps.', use: 'school assignments and server-based CRUD projects.' } },
    db: { name: 'MySQL / PostgreSQL', id: { level: 'Menengah', desc: 'Merancang tabel berelasi, menulis join dan agregasi, serta memakai ORM seperti Prisma agar query konsisten.', use: 'penyimpanan task, kategori, dan rekap pengujian.' }, en: { level: 'Intermediate', desc: 'Designing relational tables, writing joins and aggregations, and using ORMs like Prisma to keep queries consistent.', use: 'storing tasks, categories, and test recaps.' } },
    git: { name: 'Git & GitHub', id: { level: 'Terampil', desc: 'Bekerja dengan branch, commit yang jelas, dan pull request untuk kolaborasi tanpa menimpa pekerjaan orang lain.', use: 'menyimpan semua proyek dan riwayat perubahannya.' }, en: { level: 'Proficient', desc: 'Working with branches, clear commits, and pull requests to collaborate without overwriting other people\u2019s work.', use: 'storing all projects and their change history.' } },
    tailwind: { name: 'Tailwind CSS', id: { level: 'Terampil', desc: 'Menyusun tampilan cepat dengan kelas utilitas dan menjaga konsistensi spacing serta breakpoint tanpa CSS berulang.', use: 'prototyping halaman dan varian layout responsif.' }, en: { level: 'Proficient', desc: 'Building UIs quickly with utility classes and keeping spacing and breakpoints consistent without repetitive CSS.', use: 'page prototyping and responsive layout variants.' } },
    api: { name: 'REST API', id: { level: 'Menengah', desc: 'Merancang endpoint dengan method dan status code yang tepat, plus dokumentasi Swagger agar mudah dipakai aplikasi.', use: 'autentikasi, CRUD task, dan integrasi aplikasi-backend.' }, en: { level: 'Intermediate', desc: 'Designing endpoints with proper methods and status codes, plus Swagger docs so apps can consume them easily.', use: 'auth, task CRUD, and app-backend integration.' } },
    vscode: { name: 'VS Code', id: { level: 'Harian', desc: 'Alur kerja sehari-hari: debugging, multi-kursor, snippet, dan ekstensi formatter agar kode konsisten.', use: 'seluruh pengembangan di portfolio ini.' }, en: { level: 'Daily', desc: 'Daily workflow: debugging, multi-cursor editing, snippets, and formatter extensions to keep code consistent.', use: 'all development in this portfolio.' } },
    figma: { name: 'Figma (Dasar)', id: { level: 'Dasar', desc: 'Membaca desain, mengukur spacing, dan mengekstrak warna serta aset agar hasil slicing mendekati mockup.', use: 'menerjemahkan mockup sederhana menjadi halaman.' }, en: { level: 'Basic', desc: 'Reading designs, measuring spacing, and extracting colors and assets so the built page matches the mockup.', use: 'translating simple mockups into pages.' } }
  };

  function select(key) {
    const info = INFO[key];
    if (!info) return;
    const l = info[CURRENT_LANG] || info.id;
    buttons.forEach((b) => {
      const on = b.dataset.skill === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    titleEl.textContent = info.name;
    if (levelEl) levelEl.textContent = l.level;
    descEl.textContent = l.desc;
    if (useEl) {
      useEl.innerHTML = '';
      const label = document.createElement('strong');
      label.textContent = t('skill_use_label');
      useEl.appendChild(label);
      useEl.appendChild(document.createTextNode(l.use));
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.classList.remove('is-switching');
      void panel.offsetWidth;
      panel.classList.add('is-switching');
    }
  }

  buttons.forEach((b) => b.addEventListener('click', () => select(b.dataset.skill)));
  select('html');
  window.__reselectSkill = () => {
    const active = document.querySelector('.skill-item.is-active');
    if (active) select(active.dataset.skill);
  };
})();

// Tech stack mengikuti kursor: sorotan + tag magnetis di sekitar pointer
(function initTechStackCursor() {
  const wrap = document.querySelector('.techstack-categories');
  if (!wrap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const tags = Array.from(wrap.querySelectorAll('.techstack-tag'));
  if (!tags.length) return;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  let raf = 0, cx = 0, cy = 0;

  function render() {
    raf = 0;
    const wr = wrap.getBoundingClientRect();
    wrap.style.setProperty('--mx', `${(cx - wr.left).toFixed(1)}px`);
    wrap.style.setProperty('--my', `${(cy - wr.top).toFixed(1)}px`);
    wrap.style.setProperty('--spot-o', '1');
    tags.forEach((tag) => {
      const r = tag.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
      const dx = cx - tx, dy = cy - ty;
      const dist = Math.hypot(dx, dy);
      if (dist < 150) {
        const pull = 1 - dist / 150;
        tag.style.setProperty('--tx', `${clamp(dx * 0.09, -7, 7).toFixed(1)}px`);
        tag.style.setProperty('--ty', `${clamp(dy * 0.09, -6, 6).toFixed(1)}px`);
        tag.classList.toggle('is-near', dist < 95 || pull > 0.35);
      } else {
        tag.style.setProperty('--tx', '0px');
        tag.style.setProperty('--ty', '0px');
        tag.classList.remove('is-near');
      }
    });
  }

  wrap.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    cx = e.clientX; cy = e.clientY;
    if (!raf) raf = requestAnimationFrame(render);
  }, { passive: true });

  wrap.addEventListener('pointerleave', () => {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    wrap.style.setProperty('--spot-o', '0');
    tags.forEach((tag) => {
      tag.style.setProperty('--tx', '0px');
      tag.style.setProperty('--ty', '0px');
      tag.classList.remove('is-near');
    });
  });
})();

// Detail proyek inline: tombol mengembang di dalam kartu (bukan popup)
(function initProjectInline() {
  const cards = document.querySelectorAll('.project-card[data-project]');
  if (!cards.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DATA = {
    login: {
      id: {
        desc: 'Halaman login responsif untuk aplikasi web dengan kartu efek kaca di atas latar dekoratif. Fokusnya pada kejelasan form: label terbaca, status error terlihat, dan alur masuk-daftar tidak membingungkan.',
        features: ['Input username dan password dengan tombol tampil kata sandi', 'Validasi kosong dan pesan error di bawah field', 'Tautan daftar dan lupa kata sandi yang jelas', 'Tata letak responsif dari HP sampai desktop']
      },
      en: {
        desc: 'A responsive login page for web apps with a glass-effect card over a decorative background. The focus is form clarity: readable labels, visible error states, and a login-signup flow that never confuses.',
        features: ['Username and password inputs with a show-password toggle', 'Empty-field validation and error messages under each field', 'Clear register and forgot-password links', 'Responsive layout from phone to desktop']
      }
    },
    rekap: {
      id: {
        desc: 'Website informasi wisata Pesona Kelok Mertan yang memperkenalkan keindahan panorama kereta api di Kulon Progo, Yogyakarta. Halaman menyusun cerita perjalanan, daftar destinasi, dan informasi praktis pengunjung sebelum berangkat.',
        features: ['Hero menyajikan konteks perjalanan dan ajakan jelajahi', 'Daftar destinasi dengan cerita singkat di setiap lokasi', 'Informasi praktis wisata dan kontak pengelola', 'Tampilan responsif dari HP sampai desktop']
      },
      en: {
        desc: 'A tourism website for Pesona Kelok Mertan, introducing the beauty of the railway panorama in Kulon Progo, Yogyakarta. The page builds a travel story, a destination list, and practical visitor information before the trip.',
        features: ['A hero that sets the travel context and invites exploration', 'Destination list with a short story for each location', 'Practical tourism info and operator contact', 'Responsive layout from phone to desktop']
      }
    },
    modal: {
      id: {
        desc: 'Website promosi keripik singkong premium dengan desain modern dan elegan untuk memperkenalkan produk kepada pelanggan. Halaman menyampaikan keunggulan produk, cerita pembuat, dan ajakan mencoba.',
        features: ['Hero produk dengan nilai premium dan ajakan coba', 'Ringkasan keunggulan singkong dan bahan produk', 'Cerita pembuat keripik singkong', 'Tampilan responsif dari HP sampai desktop']
      },
      en: {
        desc: 'A promotional website for premium cassava chips with a modern, elegant design that introduces the product to customers. The page covers product strengths, the maker\u2019s story, and an invitation to try it.',
        features: ['Product hero with premium value and a try-it invitation', 'Summary of the cassava qualities and ingredients', 'The story of the cassava chip maker', 'Responsive layout from phone to desktop']
      }
    },
    task: {
      id: {
        desc: 'Proyek visualisasi tata surya berbasis web yang menampilkan planet beserta orbitnya. Pengguna dapat melihat susunan tata surya dan mengenal informasi singkat tiap planet secara interaktif.',
        features: ['Tampilan planet dan orbit tata surya', 'Informasi singkat tiap planet', 'Animasi pergerakan/orbit yang halus', 'Tata letak responsif untuk berbagai ukuran layar']
      },
      en: {
        desc: 'A web-based solar system visualization showing the planets and their orbits. Users can see how the solar system is arranged and learn short facts about each planet interactively.',
        features: ['Planet and solar system orbit view', 'Short facts about each planet', 'Smooth motion/orbit animation', 'Responsive layout for various screen sizes']
      }
    }
  };

  function buildExtra(card, d) {
    let extra = card.querySelector('.project-extra');
    if (extra) return extra;
    extra = document.createElement('div');
    extra.className = 'project-extra';
    extra.hidden = true;
    const p = document.createElement('p');
    p.className = 'project-extra-desc';
    p.textContent = d.desc;
    const h = document.createElement('h4');
    h.className = 'project-extra-sub';
    h.textContent = t('pr_features');
    const ul = document.createElement('ul');
    ul.className = 'project-extra-features';
    d.features.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      ul.appendChild(li);
    });
    extra.append(p, h, ul);
    card.appendChild(extra);
    return extra;
  }

  function closeCard(card) {
    card.classList.remove('is-open');
    const extra = card.querySelector('.project-extra');
    if (extra) extra.hidden = true;
    const btn = card.querySelector('[data-open]');
    if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.textContent = t('pr_more'); }
  }

  function openCard(card) {
    const d = DATA[card.dataset.project];
    if (!d) return;
    cards.forEach((c) => { if (c !== card) closeCard(c); });
    const extra = buildExtra(card, d[CURRENT_LANG] || d.id);
    card.classList.add('is-open');
    extra.hidden = false;
    const btn = card.querySelector('[data-open]');
    if (btn) { btn.setAttribute('aria-expanded', 'true'); btn.textContent = t('pr_less'); }
    if (!reduced) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  cards.forEach((card) => {
    const btn = card.querySelector('[data-open]');
    if (btn) btn.addEventListener('click', () => {
      if (card.classList.contains('is-open')) closeCard(card);
      else openCard(card);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cards.forEach(closeCard);
  });

  // Saat bahasa diganti: tutup semua kartu dan segarkan panel keahlian
  window.__onLangChange = () => {
    cards.forEach(closeCard);
    if (typeof window.__reselectSkill === 'function') window.__reselectSkill();
  };
})();

// Navigasi: tandai link aktif sesuai section yang terlihat
(function initNavSpy() {
  const links = Array.from(document.querySelectorAll('.bar-link[href^="#"]'));
  if (!links.length) return;
  const pairs = links.map((link) => {
    const id = link.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    return section ? { link, section } : null;
  }).filter(Boolean);
  if (!pairs.length) return;

  function setActive(id) {
    links.forEach((link) => {
      const on = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      if (id) setActive(id);
    });
  });

  if ('IntersectionObserver' in window) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let bestId = null, bestRatio = 0;
      visible.forEach((ratio, id) => {
        if (ratio > bestRatio) { bestRatio = ratio; bestId = id; }
      });
      if (bestId) setActive(bestId);
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });
    pairs.forEach(({ section }) => observer.observe(section));
  }
})();

// Contact form: kirim langsung ke email via FormSubmit (tanpa Outlook/mail client)
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;
  const submitBtn = form.querySelector('[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    status.textContent = t('form_sending');
    status.className = 'form-status';
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t('form_sending'); }
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send-failed');
      form.reset();
      status.textContent = t('form_success');
      status.className = 'form-status is-success';
    } catch {
      status.textContent = t('form_error');
      status.className = 'form-status is-error';
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = t('form_submit'); }
    }
  });
})();

// Efek interaktif ringan: progres scroll, sorotan kartu, tombol magnetis
(function initInteractive() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;

  // Garis progres scroll, informatif, bukan dekorasi
  const progress = document.querySelector('.scroll-progress');
  if (progress) {
    let ticking = false;
    function updateProgress() {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progress.style.setProperty('--prog', `${(ratio * 100).toFixed(2)}%`);
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();
  }

  if (reduced || coarse) return;

  // Sorotan mengikuti kursor di kartu proyek
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--px', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
      card.style.setProperty('--py', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
      card.style.setProperty('--spot-o', '1');
    }, { passive: true });
    card.addEventListener('pointerleave', () => card.style.setProperty('--spot-o', '0'));
  });

  // Tech tiles: glow mengikuti kursor + tilt halus
  document.querySelectorAll('.tech-tile').forEach((tile) => {
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, hovering = false;
    const max = 6;
    function loop() {
      raf = 0;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      tile.style.setProperty('--tx', `${cx.toFixed(2)}px`);
      tile.style.setProperty('--ty', `${cy.toFixed(2)}px`);
      if (hovering || Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(loop);
      else { tile.style.setProperty('--tx', '0px'); tile.style.setProperty('--ty', '0px'); }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    tile.addEventListener('pointermove', (e) => {
      const r = tile.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      tile.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      tile.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      tx = (px - 0.5) * max;
      ty = (py - 0.5) * max;
      hovering = true;
      kick();
    }, { passive: true });
    tile.addEventListener('pointerleave', () => { hovering = false; tx = 0; ty = 0; kick(); });
    tile.addEventListener('focus', () => { tile.style.setProperty('--gx', '50%'); tile.style.setProperty('--gy', '35%'); });
    tile.addEventListener('blur', () => { hovering = false; tx = 0; ty = 0; kick(); });
  });

  // Tombol magnetis: bergeser halus mengikuti kursor di dekatnya
  const strength = 0.18, maxShift = 5;
  document.querySelectorAll('.btn, .bar-cta, .project-more').forEach((el) => {
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, hovering = false;
    function loop() {
      raf = 0;
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      el.style.translate = `${cx.toFixed(2)}px ${cy.toFixed(2)}px`;
      if (hovering || Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        el.style.translate = '';
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    el.addEventListener('pointerenter', () => { hovering = true; kick(); });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      tx = Math.max(-maxShift, Math.min(maxShift, dx * strength));
      ty = Math.max(-maxShift, Math.min(maxShift, dy * strength));
      kick();
    }, { passive: true });
    el.addEventListener('pointerleave', () => { hovering = false; tx = 0; ty = 0; kick(); });
  });
})();
