// Spanish text lives in index.html; this map holds the English versions.
const EN = {
  skip: 'Skip to content',
  'nav.about': 'About',
  'nav.skills': 'Skills',
  'nav.experience': 'Experience',
  'nav.contact': 'Contact',
  'hero.status': 'Open to new projects',
  'nav.education': 'Education',
  'nav.projects': 'Projects',
  'about.f0k': 'Location',
  'about.f2k': 'Company',
  'skills.it': 'IT support · Windows Server',
  'exp.d0': 'Oct 2026 — Present',
  'exp.l0': '3 mos',
  'exp.cambro.role': 'Founder &amp; Software Developer',
  'exp.cambro.desc': 'Custom software and process automation for businesses. <strong>Jornexc</strong>: shift-scheduling SaaS with an optimization engine that builds the monthly roster in seconds (previously days of manual work). <strong>Nuvitra</strong>: real-time hospital diet management between dietitians and kitchen, with audit trail and Excel billing.',
  'exp.d1': 'Jun 2020 — Sep 2026',
  'exp.l1': '6 yrs 4 mos',
  'exp.serviucis.role': 'Systems Analyst &amp; Web Developer (Laravel)',
  'exp.serviucis.desc': 'Built a centralized platform (Laravel, Livewire, MySQL) with several internal apps for about 150 employees. Removed manual work and cut processes from 30 to 5–10 minutes (up to 83% less time). Implemented role-based access control, reporting and real-time notifications, and managed the IT infrastructure and internal user support.',
  'exp.tag.support': 'IT support',
  'exp.d2': 'May 2023 — Jan 2025',
  'exp.l2': '1 yr 9 mos',
  'exp.censa.role': 'Programming Instructor',
  'exp.censa.desc': 'Taught PHP, object-oriented programming, SQL, relational databases and C# to 35 students through hands-on projects.',
  'exp.tag.oop': 'OOP',
  'exp.d3': 'Dec 2017 — Jul 2020',
  'exp.l3': '2 yrs 8 mos',
  'exp.unisys.role': 'Technical Service Analyst',
  'exp.unisys.desc': 'Diagnosed and resolved complex hardware and software incidents for users in a multinational corporate environment.',
  'exp.d4': 'Feb 2015 — Feb 2016',
  'exp.l4': '1 yr 1 mo',
  'exp.cetasdi.role': 'Programming Instructor · IT Technician',
  'exp.cetasdi.desc': 'Taught programming fundamentals and provided technical support for the institution’s equipment.',
  'proj.title': 'Projects',
  'proj.lead': 'Products I build at <a href="https://www.cambrocode.com" target="_blank" rel="noopener">CambroSoft</a>, my custom software company.',
  'proj.visit': 'Visit site',
  'proj.more': 'See on CambroSoft',
  'proj.jx.badge': 'Live SaaS',
  'proj.jx.desc': 'Shift scheduling with an optimization engine: builds the monthly roster respecting coverage, labor rules and each person’s constraints — in seconds, not days.',
  'proj.jx.f1': 'Zero conflicts',
  'proj.jx.f2': 'Configurable labor rules',
  'proj.jx.f3': 'Fair split of nights and holidays',
  'proj.sk.badge': 'Restaurants',
  'proj.sk.desc': 'QR digital menu and table-side ordering: the kitchen gets orders instantly and the register manages tables, payments and loyalty points.',
  'proj.sk.f1': 'QR menu',
  'proj.sk.f2': 'Real-time orders',
  'proj.sk.f3': 'Register &amp; tables',
  'proj.sk.f4': 'Loyalty',
  'proj.nt.badge': 'Interactive demo',
  'proj.nt.desc': 'Real-time hospital diet management: dietitians record and version diets, the kitchen dispatches them and delivery is confirmed, with audit trail and Excel billing.',
  'proj.nt.cta': 'View demo',
  'edu.title': 'Education',
  'edu.studies': 'Studies',
  'edu.ongoing': 'In progress',
  'edu.iud.title': 'Software and Data Engineering',
  'edu.iud.date': 'since Jun 2025',
  'edu.cetasdi.title': 'Systems Technician — Computer Programming',
  'edu.sena1.title': 'Computer Hardware Maintenance',
  'edu.sena2.title': 'Computer Systems Programming Methodology',
  'edu.certs': 'Certifications',
  'edu.react.title': 'React course',
  'edu.react.desc': 'Building modern, component-based interfaces',
  'edu.verify': 'Verify',
  'edu.date.oct26': 'Oct 2026',
  'edu.date.mar25': 'Mar 2025',
  'edu.date.oct24': 'Oct 2024',
  'edu.date.jan24': 'Jan 2024',
  'edu.platzi.api': 'REST APIs with Laravel',
  'edu.platzi.oop': 'Object-oriented programming with C#',
  'hero.role': 'Software developer · Laravel &amp; React',
  'hero.lead': 'More than a developer — a <em>backend craftsman</em>. I build Laravel web applications that solve real-world processes, and I teach others how to do it.',
  'hero.cta1': "Let's talk",
  'about.title': 'About me',
  'about.p1': 'Software developer with 6+ years building applications with <strong>Laravel</strong>, founder of <strong>CambroSoft</strong> and former <strong>programming instructor</strong>. I analyze complex requirements and build management systems that are clear, secure and easy to maintain. Studying <strong>Software and Data Engineering</strong> and building with <strong>React</strong> and <strong>Claude Code</strong>.',
  'about.f1k': 'Focus',
  'about.f1v': 'Backend · Full-stack',
  'about.f3k': 'Teaching',
  'skills.title': 'Skills',
  'exp.title': 'Experience',
  'exp.now': 'Present',
  'exp.dev.role': 'Full-stack Web Developer',
  'exp.dev.desc': 'Design and development of Laravel management applications: admin modules, operational workflows, role-based access control, report generation and real-time notifications.',
  'exp.teach.role': 'Programming Instructor',
  'exp.teach.desc': 'Teaching web programming with PHP, object-oriented programming, relational databases and C#, with a hands-on, project-based approach.',
  'contact.title': 'Contact',
  'contact.lead': 'Got a project, a job opening or an idea? Reach out and let’s talk.',
  footer: 'Handcrafted, like good backend.'
};

const root = document.documentElement;
const nodes = [...document.querySelectorAll('[data-i18n]')];
const ES = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));

function setLang(lang) {
  const dict = lang === 'en' ? EN : ES;
  nodes.forEach(n => { const v = dict[n.dataset.i18n]; if (v != null) n.innerHTML = v; });
  root.lang = lang;
  document.title = lang === 'en'
    ? 'Camilo Rojas · Full-stack Developer'
    : 'Camilo Rojas · Desarrollador Full-stack';
  document.getElementById('themeToggle').setAttribute('aria-label', lang === 'en' ? 'Toggle theme' : 'Cambiar tema');
  document.getElementById('menuToggle').setAttribute('aria-label', lang === 'en' ? 'Toggle menu' : 'Abrir menú');
  try { localStorage.setItem('lang', lang); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang(saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'));

document.getElementById('langToggle').addEventListener('click', () => {
  setLang(root.lang === 'es' ? 'en' : 'es');
  moveIndicator();
});

document.getElementById('themeToggle').addEventListener('click', () => {
  const current = root.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Mobile menu
const nav = document.querySelector('.nav');
const menuToggle = document.getElementById('menuToggle');
const navLinks = [...document.querySelectorAll('#navLinks a')];

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', open);
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
navLinks.forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });

navLinks.forEach((a, i) => a.style.setProperty('--i', i)); // stagger on open

// Sliding underline under the active link (desktop)
const indicator = document.querySelector('.nav__indicator');
function moveIndicator() {
  const active = navLinks.find(a => a.classList.contains('is-active'));
  indicator.classList.toggle('is-on', !!active);
  if (!active) return;
  indicator.style.width = active.offsetWidth + 'px';
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
}
addEventListener('resize', moveIndicator);
document.fonts && document.fonts.ready.then(moveIndicator);

// Highlight the link of the section in view
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      moveIndicator();
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section) spy.observe(section);
  });
  spy.observe(document.getElementById('top')); // clears the highlight back at the hero
}

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el, i) => {
    el.style.setProperty('--d', (i % 4) * 70 + 'ms');
    io.observe(el);
  });
} else {
  reveals.forEach(el => el.classList.add('is-visible'));
}

document.getElementById('year').textContent = new Date().getFullYear();
