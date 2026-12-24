/* ============================================================================
   WEB LIK — APPLICATION (Vite · Vanilla JS · CSS)
   Une page : hero, travaux (3 templates en ligne), services, étapes, contact.
   FR par défaut, AR en RTL au choix (choix gardé en local).
   Mouvement : fondu + montée au scroll, zoom léger sur les captures.
   ========================================================================== */

import '@fontsource-variable/bricolage-grotesque/index.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/cairo/arabic-700.css';
import '@fontsource/cairo/arabic-900.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './tokens.css';
import './style.css';

import { initLang, getLang, setLang, t } from './lang.js';
import { SITE, UI, HERO, WORKS, PROJECTS, SERVICES, PROCESS, CONTACT, FOOTER } from './data.js';

initLang();

const root = document.getElementById('app');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) document.documentElement.classList.add('has-motion');

/* ============================================================================
   ICÔNES (SVG en ligne, décoratives : aria-hidden)
   ========================================================================== */

const ICON = {
  star: '<svg class="star" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1 13.76 7.75 19.78 4.22 16.25 10.24 23 12 16.25 13.76 19.78 19.78 13.76 16.25 12 23 10.24 16.25 4.22 19.78 7.75 13.76 1 12 7.75 10.24 4.22 4.22 10.24 7.75Z"/></svg>',
  arrowDown:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrowExt:
    '<svg class="icon icon--ext" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>',
  close:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>',
};

/* Motif zellige : étoiles à 8 branches (khatam), pavé sans couture de 96 px */
const ZELLIGE = `<svg class="zellige" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="zellige" width="96" height="96" patternUnits="userSpaceOnUse">
      <polygon class="zellige__star" points="48,18 52.75,36.54 69.21,26.79 59.46,43.25 78,48 59.46,52.75 69.21,69.21 52.75,59.46 48,78 43.25,59.46 26.79,69.21 36.54,52.75 18,48 36.54,43.25 26.79,26.79 43.25,36.54"/>
      <polygon points="0,-30 4.75,-11.46 21.21,-21.21 11.46,-4.75 30,0 11.46,4.75 21.21,21.21 4.75,11.46 0,30 -4.75,11.46 -21.21,21.21 -11.46,4.75 -30,0 -11.46,-4.75 -21.21,-21.21 -4.75,-11.46"/>
      <polygon points="96,-30 100.75,-11.46 117.21,-21.21 107.46,-4.75 126,0 107.46,4.75 117.21,21.21 100.75,11.46 96,30 91.25,11.46 74.79,21.21 84.54,4.75 66,0 84.54,-4.75 74.79,-21.21 91.25,-11.46"/>
      <polygon points="0,66 4.75,84.54 21.21,74.79 11.46,91.25 30,96 11.46,100.75 21.21,117.21 4.75,107.46 0,126 -4.75,107.46 -21.21,117.21 -11.46,100.75 -30,96 -11.46,91.25 -21.21,74.79 -4.75,84.54"/>
      <polygon points="96,66 100.75,84.54 117.21,74.79 107.46,91.25 126,96 107.46,100.75 117.21,117.21 100.75,107.46 96,126 91.25,107.46 74.79,117.21 84.54,100.75 66,96 84.54,91.25 74.79,74.79 91.25,84.54"/>
      <polygon points="48,-7 55,0 48,7 41,0"/>
      <polygon points="-7,48 0,55 7,48 0,41"/>
      <polygon points="89,48 96,55 103,48 96,41"/>
      <polygon points="48,89 55,96 48,103 41,96"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#zellige)"/>
</svg>`;

/* ============================================================================
   OUTILS
   ========================================================================== */

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}

function label(num, text) {
  return `<p class="label reveal">${
    num ? `<span class="label__num" dir="ltr">${esc(num)}</span><span class="label__rule" aria-hidden="true"></span>` : ''
  }<span>${esc(text)}</span></p>`;
}

/* ============================================================================
   BLOCS
   ========================================================================== */

function renderHeader() {
  const lang = getLang();
  const nav = UI.nav.map((item) => `<a class="nav__link" href="${item.href}">${esc(t(item.label))}</a>`).join('');
  const menuNav = UI.nav
    .map((item) => `<a class="menu-mobile__link" href="${item.href}"><span>${esc(t(item.label))}</span>${ICON.arrowDown}</a>`)
    .join('');

  return `
  <a class="skip" href="#contenu">${esc(t(UI.skip))}</a>
  <header class="site-header" id="haut">
    <div class="container header__inner">
      <a class="brand" href="#haut" aria-label="${esc(t(UI.brandAria))}">
        ${ICON.star}<span class="brand__word" dir="ltr">WEB <span>LIK</span></span>
      </a>
      <nav class="nav" aria-label="${esc(t(UI.navAria))}">${nav}</nav>
      <div class="header__actions">
        <div class="lang" role="group" aria-label="${esc(t(UI.langAria))}">
          <button type="button" class="lang__btn" data-lang="fr" aria-pressed="${lang === 'fr'}" lang="fr">FR</button>
          <button type="button" class="lang__btn" data-lang="ar" aria-pressed="${lang === 'ar'}" lang="ar">AR</button>
        </div>
        <a class="btn btn--ghost btn--sm header__cta" href="${SITE.mailto}">${esc(t(UI.cta))}</a>
        <button type="button" class="menu-btn" data-menu aria-expanded="false" aria-controls="menu-mobile" aria-label="${esc(t(UI.menuOpen))}">${ICON.menu}</button>
      </div>
    </div>
    <div class="menu-mobile" id="menu-mobile" hidden>
      <nav class="menu-mobile__nav container" aria-label="${esc(t(UI.menuAria))}">
        ${menuNav}
        <a class="menu-mobile__mail" href="${SITE.mailto}" dir="ltr">${SITE.email}</a>
      </nav>
    </div>
  </header>`;
}

function renderHero() {
  const facts = HERO.facts.map((fact) => `<li>${ICON.star}<span>${esc(t(fact))}</span></li>`).join('');
  return `
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__pattern" aria-hidden="true">${ZELLIGE}</div>
    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="label reveal">${ICON.star}<span>${esc(t(HERO.label))}</span></p>
        <h1 class="hero__title" id="hero-title">
          <span class="hero__line reveal" style="--reveal-delay: 80ms">${esc(t(HERO.titleA))}</span>
          <span class="hero__line hero__line--b reveal" style="--reveal-delay: 160ms"><em>${esc(t(HERO.titleB))}</em></span>
        </h1>
        <p class="hero__lead reveal" style="--reveal-delay: 240ms">${esc(t(HERO.lead))}</p>
        <div class="hero__actions reveal" style="--reveal-delay: 320ms">
          <a class="btn btn--primary" href="#travaux"><span>${esc(t(HERO.cta))}</span>${ICON.arrowDown}</a>
          <a class="link-mail" href="${SITE.mailto}" dir="ltr">${SITE.email}</a>
        </div>
      </div>
      <ul class="hero__facts reveal" style="--reveal-delay: 400ms">${facts}</ul>
    </div>
  </section>`;
}

function renderProject(project) {
  /* Les puces sont du HTML statique de confiance (data.js) : <bdi> isole les noms latins en arabe */
  const features = project.features.map((feature) => `<li>${t(feature)}</li>`).join('');
  const linkLabel = `${t(WORKS.link)} ${project.name} (${t(UI.newTab)})`;
  const headingId = `projet-${project.id}-nom`;

  return `
  <article class="project" id="projet-${project.id}" aria-labelledby="${headingId}">
    <header class="project__head reveal">
      <span class="project__num" dir="ltr" aria-hidden="true">${project.num}</span>
      <h3 class="project__name" id="${headingId}">${project.name}</h3>
      <span class="project__tag">${ICON.star}<span>${esc(t(project.tag))}</span></span>
      <p class="project__brand">${esc(t(project.brand))}</p>
    </header>
    <figure class="project__media reveal" style="--reveal-delay: 80ms">
      <img src="${project.image}" width="1440" height="900" loading="lazy" decoding="async" alt="${esc(t(project.alt))}">
    </figure>
    <div class="project__body reveal" style="--reveal-delay: 140ms">
      <p class="project__desc">${esc(t(project.desc))}</p>
      <div class="project__side">
        <ul class="project__features">${features}</ul>
        <div class="project__cta">
          <a class="project__link" href="${project.url}" target="_blank" rel="noopener" aria-label="${esc(linkLabel)}">
            <span>${esc(t(WORKS.link))}</span>${ICON.arrowExt}
          </a>
          <span class="project__url" dir="ltr" aria-hidden="true">${project.display}</span>
        </div>
      </div>
    </div>
  </article>`;
}

function renderWorks() {
  return `
  <section class="section section--works" id="travaux" aria-labelledby="travaux-title">
    <div class="container">
      <header class="section-head">
        ${label(WORKS.num, t(WORKS.label))}
        <div class="section-head__row">
          <h2 class="section-title reveal" id="travaux-title">${esc(t(WORKS.title))}</h2>
          <p class="section-intro reveal" style="--reveal-delay: 100ms">${esc(t(WORKS.intro))}</p>
        </div>
      </header>
      <div class="projects">
        ${PROJECTS.map(renderProject).join('')}
      </div>
    </div>
  </section>`;
}

function renderServices() {
  const items = SERVICES.items
    .map(
      (item) => `
      <article class="service reveal">
        <span class="service__num" dir="ltr" aria-hidden="true">${item.num}</span>
        <h3 class="service__title">${esc(t(item.title))}</h3>
        <p class="service__text">${esc(t(item.text))}</p>
      </article>`
    )
    .join('');

  return `
  <section class="section section--services" id="services" aria-labelledby="services-title">
    <div class="container">
      <header class="section-head">
        ${label(SERVICES.num, t(SERVICES.label))}
        <div class="section-head__row">
          <h2 class="section-title reveal" id="services-title">${esc(t(SERVICES.title))}</h2>
          <p class="section-intro reveal" style="--reveal-delay: 100ms">${esc(t(SERVICES.intro))}</p>
        </div>
      </header>
      <div class="services__grid">${items}</div>
    </div>
  </section>`;
}

function renderProcess() {
  const steps = PROCESS.steps
    .map(
      (step, index) => `
      <li class="step reveal" style="--reveal-delay: ${index * 90}ms">
        <span class="step__num" dir="ltr" aria-hidden="true">${step.num}</span>
        <h3 class="step__title">${esc(t(step.title))}</h3>
        <p class="step__text">${esc(t(step.text))}</p>
      </li>`
    )
    .join('');

  return `
  <section class="section section--process" id="process" aria-labelledby="process-title">
    <div class="container">
      <header class="section-head">
        ${label(PROCESS.num, t(PROCESS.label))}
        <div class="section-head__row">
          <h2 class="section-title reveal" id="process-title">${esc(t(PROCESS.title))}</h2>
        </div>
      </header>
      <ol class="process__list">${steps}</ol>
    </div>
  </section>`;
}

function renderContact() {
  return `
  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="container">
      ${label(CONTACT.num, t(CONTACT.label))}
      <h2 class="contact__title reveal" id="contact-title" style="--reveal-delay: 60ms">
        <span>${esc(t(CONTACT.titleA))}</span>
        <em>${esc(t(CONTACT.titleB))}</em>
      </h2>
      <p class="contact__lead reveal" style="--reveal-delay: 120ms">${esc(t(CONTACT.lead))}</p>
      <div class="contact__action reveal" style="--reveal-delay: 180ms">
        <a class="contact__mail" href="${SITE.mailto}" aria-label="${esc(t(CONTACT.mailAria))}">
          <span dir="ltr">${SITE.email}</span>${ICON.arrowExt}
        </a>
        <p class="contact__note">${esc(t(CONTACT.note))}</p>
      </div>
    </div>
  </section>`;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <a class="footer__mark reveal" href="#haut" aria-label="${esc(t(UI.brandAria))}">
        ${ICON.star}<span dir="ltr">WEB LIK</span>
      </a>
      <div class="footer__bar">
        <a class="footer__mail" href="${SITE.mailto}" dir="ltr">${SITE.email}</a>
        <span>${esc(t(FOOTER.country))}</span>
        <span dir="ltr">© ${SITE.year} Web Lik</span>
      </div>
    </div>
  </footer>`;
}

/* ============================================================================
   ÉTAT, MOUVEMENT, ÉVÉNEMENTS
   ========================================================================== */

let menuOpen = false;

function render() {
  menuOpen = false;
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  document.title = t(UI.title);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t(UI.description));

  root.innerHTML = `${renderHeader()}<main id="contenu">${renderHero()}${renderWorks()}${renderServices()}${renderProcess()}${renderContact()}</main>${renderFooter()}`;

  syncHeader();
  setupReveal();
}

function syncHeader() {
  const header = document.querySelector('.site-header');
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
}

function setMenu(open, focusToggle = false) {
  const header = document.querySelector('.site-header');
  const btn = header?.querySelector('[data-menu]');
  const panel = header?.querySelector('#menu-mobile');
  if (!btn || !panel) return;

  menuOpen = open;
  panel.hidden = !open;
  header.classList.toggle('is-open', open);
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', t(open ? UI.menuClose : UI.menuOpen));
  btn.innerHTML = open ? ICON.close : ICON.menu;
  if (open) syncHeader();
  if (focusToggle) btn.focus();
}

let observer = null;

function setupReveal() {
  const items = root.querySelectorAll('.reveal');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );

  /* Ce qui est déjà dans le premier écran (hero, haut de page) entre tout
     de suite, avec le décalage prévu. Le reste attend le scroll. */
  const fold = window.innerHeight - 8;
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < fold) {
      requestAnimationFrame(() => el.classList.add('is-in'));
    } else {
      observer.observe(el);
    }
  });
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const langBtn = target.closest('.lang__btn');
  if (langBtn) {
    const next = langBtn.dataset.lang;
    if (setLang(next)) {
      render();
      const again = document.querySelector(`.lang__btn[data-lang="${next}"]`);
      if (again) again.focus({ preventScroll: true });
    }
    return;
  }

  if (target.closest('[data-menu]')) {
    setMenu(!menuOpen);
    return;
  }

  if (target.closest('.menu-mobile a')) {
    setMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) setMenu(false, true);
});

window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024 && menuOpen) setMenu(false);
});

render();
