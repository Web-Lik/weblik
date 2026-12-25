/* ============================================================================
   WEB LIK — APPLICATION (Vite · Vanilla JS · CSS)
   Une page : hero + collage des 3 premières maquettes, maquettes (01), services (02),
   chiffres sur fond noir (03), méthode (04), contact noir avec formulaire (05),
   pied de page. FR par défaut, AR en RTL au choix (choix gardé en local).
   Mouvement : apparitions en fondu + montée au scroll, survols sur les lignes
   et les boutons. Respecte prefers-reduced-motion.
   ========================================================================== */

import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/bricolage-grotesque/latin-800.css';
import '@fontsource/reem-kufi/arabic-700.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import './tokens.css';
import './style.css';

import { initLang, getLang, setLang, t } from './lang.js';
import { SITE, UI, HERO, WORKS, PROJECTS, SERVICES, METRICS, PROCESS, CONTACT, FOOTER } from './data.js';

initLang();

const root = document.getElementById('app');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) document.documentElement.classList.add('has-motion');

/* ============================================================================
   ICÔNES (SVG en ligne, décoratives : aria-hidden)
   ========================================================================== */

const ICON = {
  ne: '<svg class="icon icon--ne" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M17 7H9M17 7v8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  e: '<svg class="icon icon--e" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  close:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  logo: null,
};

/* ============================================================================
   OUTILS
   ========================================================================== */

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}

function titleLines(lines) {
  return lines.map((line) => `<span class="ln">${esc(line)}</span>`).join('');
}

function label(text, delay = 0) {
  return `<span class="label reveal" style="--d:${delay}ms"><span>${esc(text)}</span></span>`;
}

function sectionHead(s, id, delayBase = 0) {
  return `
    <div class="section-head">
      <div class="section-head__title">
        ${label(t(s.label), delayBase)}
        <h2 id="${id}" class="reveal" style="--d:${delayBase + 60}ms">${titleLines(t(s.title))}</h2>
      </div>
      <div class="section-head__aside">
        <span class="index reveal" style="--d:${delayBase + 100}ms" dir="ltr">${s.num}</span>
        <p class="reveal" style="--d:${delayBase + 140}ms">${esc(t(s.intro))}</p>
      </div>
    </div>`;
}

/* ============================================================================
   BLOCS
   ========================================================================== */

function renderLangGroup(modifier, compact) {
  const lang = getLang();
  const frLabel = compact ? 'FR' : esc(t(UI.langFr));
  const arLabel = compact ? 'AR' : esc(t(UI.langAr));
  return `
    <div class="lang lang--${modifier}" role="group" aria-label="${esc(t(UI.langAria))}">
      <button type="button" class="lang__btn" data-lang="fr" aria-pressed="${lang === 'fr'}" lang="fr">${frLabel}</button>
      <span class="lang__sep" aria-hidden="true">/</span>
      <button type="button" class="lang__btn" data-lang="ar" aria-pressed="${lang === 'ar'}" lang="ar">${arLabel}</button>
    </div>`;
}

function renderMenuLinks() {
  /* Ordre de la page : 01 Maquettes, 02 Services, 03 Chiffres, 04 Méthode, 05 Contact */
  const [maquettes, services, methode, contact] = UI.nav;
  return [
    maquettes,
    services,
    { href: '#chiffres', label: { fr: 'Chiffres', ar: 'الأرقام' } },
    methode,
    contact,
  ]
    .map(
      (item, i) => `
      <li>
        <a class="menu__link" href="${item.href}">
          <span class="index" dir="ltr">0${i + 1}</span>
          <span class="menu__name">${esc(t(item.label))}</span>
          ${ICON.ne}
        </a>
      </li>`
    )
    .join('');
}

function renderHeader() {
  const nav = UI.nav
    .map((item) => `<li><a class="nav__link" href="${item.href}">${esc(t(item.label))}</a></li>`)
    .join('');

  return `
  <a class="skip" href="#contenu">${esc(t(UI.skip))}</a>
  <header class="header" id="haut">
    <div class="container header__inner">
      <a class="brand" href="#" aria-label="${esc(t(UI.brandAria))}">
        <img class="logo" aria-hidden="true" focusable="false" src="/weblik-logo-nobg-128.png" width="32" height="32" />
        <span class="brand__word" dir="ltr">Web Lik</span>
      </a>
      <nav class="nav" aria-label="${esc(t(UI.navAria))}">
        <ul class="nav__list">${nav}</ul>
      </nav>
      <div class="header__actions">
        ${renderLangGroup('header', true)}
        <a class="btn btn--primary header__cta" href="#contact"><span>${esc(t(UI.cta))}</span>${ICON.ne}</a>
        <button type="button" class="menu-btn" data-menu aria-expanded="false" aria-controls="menu" aria-label="${esc(t(UI.menuOpen))}">${ICON.menu}</button>
      </div>
    </div>
  </header>
  <div class="menu" id="menu" hidden>
    <div class="container menu__inner">
      <nav class="menu__nav" aria-label="${esc(t(UI.menuAria))}">
        <p class="label label--plain menu__label">${esc(t(UI.menuSections))}</p>
        <ol class="menu__list">${renderMenuLinks()}</ol>
      </nav>
      <div class="menu__foot">
        ${renderLangGroup('menu', false)}
        <a class="btn btn--primary" href="#contact" data-menu-link><span>${esc(t(UI.cta))}</span>${ICON.ne}</a>
        <a class="menu__mail" href="${SITE.mailto}" dir="ltr">${SITE.email}</a>
      </div>
    </div>
  </div>`;
}

function renderStrip() {
  return `
  <div class="strip">
    <div class="container strip__inner">
      <span>${esc(t(UI.stripLeft))}</span>
      <span>${esc(t(UI.stripRight))}</span>
    </div>
  </div>`;
}

function renderFrame(project, index, delay) {
  const linkLabel = `${t(WORKS.link)} ${project.name} (${t(UI.newTab)})`;
  const loading = index === 0 ? 'eager' : 'lazy';
  const priority = index === 0 ? ' fetchpriority="high"' : '';
  return `
    <a class="frame frame--${index + 1} reveal" style="--d:${delay}ms" href="${project.url}" target="_blank" rel="noopener" aria-label="${esc(linkLabel)}">
      <img src="${project.image}" width="1440" height="900" loading="${loading}" decoding="async"${priority} alt="${esc(t(project.alt))}">
      <span class="frame__cap">${esc(t(project.cap))}</span>
    </a>`;
}

function renderHero() {
  const proof = HERO.proof
    .map((item, i) => `${i ? '<span class="sep" aria-hidden="true"></span>' : ''}<span>${esc(t(item))}</span>`)
    .join('');
  const frames = PROJECTS.slice(0, 3).map((project, i) => renderFrame(project, i, 280 + i * 90)).join('');

  return `
  <section class="section hero section--ruled" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero__eyebrow">
        ${label(t(HERO.label), 0)}
        <span class="index hero__aside reveal" style="--d:80ms">${esc(t(HERO.aside))}</span>
      </div>
      <div class="hero__grid">
        <div class="hero__copy">
          <h1 class="display hero__title" id="hero-title">${t(HERO.title)
            .map((line, i) => `<span class="ln reveal" style="--d:${60 + i * 80}ms">${esc(line)}</span>`)
            .join('')}</h1>
          <p class="lead reveal" style="--d:180ms">${esc(t(HERO.lead))}</p>
          <div class="hero__actions reveal" style="--d:260ms">
            <a class="btn btn--primary btn--lg" href="#contact"><span>${esc(t(HERO.ctaPrimary))}</span>${ICON.ne}</a>
            <a class="btn btn--secondary btn--lg" href="#maquettes"><span>${esc(t(HERO.ctaSecondary))}</span>${ICON.e}</a>
          </div>
          <p class="hero__proof reveal" style="--d:340ms">${proof}</p>
        </div>
        <div class="montage" role="group" aria-label="${esc(t(HERO.montageAria))}">
          ${frames}
          <p class="montage__note reveal" style="--d:560ms"><span class="sq" aria-hidden="true"></span>${esc(t(HERO.montageNote))}</p>
        </div>
      </div>
    </div>
  </section>`;
}

function renderWork(project, index) {
  const features = project.features.map((feature) => `<li><span>${t(feature)}</span></li>`).join('');
  const linkLabel = `${t(WORKS.link)} ${project.name} (${t(UI.newTab)})`;
  const headingId = `projet-${project.id}-nom`;

  return `
    <article class="work reveal" id="projet-${project.id}" aria-labelledby="${headingId}" style="--d:${(index % 3) * 60}ms">
      <div class="work__media">
        <img src="${project.image}" width="1440" height="900" loading="lazy" decoding="async" alt="${esc(t(project.alt))}">
      </div>
      <div class="work__body">
        <p class="work__meta">
          <span class="work__num" dir="ltr">${project.num}</span>
          <span class="sq" aria-hidden="true"></span>
          <span>${esc(t(project.tag))}</span>
        </p>
        <h3 class="work__name" id="${headingId}">
          <a href="${project.url}" target="_blank" rel="noopener" aria-label="${esc(linkLabel)}">${project.name}</a>
        </h3>
        <p class="work__brand">${esc(t(project.brand))}</p>
        <p class="work__desc">${esc(t(project.desc))}</p>
        <ul class="work__features">${features}</ul>
        <p class="work__go" aria-hidden="true">
          <span class="work__go-label">${esc(t(WORKS.link))}</span>${ICON.ne}
          <span class="work__url" dir="ltr">${project.display}</span>
        </p>
      </div>
    </article>`;
}

function renderWorks() {
  return `
  <section class="section section--surface" id="maquettes" aria-labelledby="maquettes-title">
    <div class="container">
      ${sectionHead(WORKS, 'maquettes-title')}
      <div class="works">${PROJECTS.map(renderWork).join('')}</div>
    </div>
  </section>`;
}

function renderServices() {
  const items = SERVICES.items
    .map(
      (item, i) => `
      <a class="service reveal" href="#contact" data-opt="${item.opt}" style="--d:${(i % 3) * 50}ms">
        <span class="service__inner">
          <span class="service__num" dir="ltr">${item.num}</span>
          <span class="service__title">${esc(t(item.title))}</span>
          <span class="service__meta">
            <span class="service__desc">${esc(t(item.text))}</span>
            <span class="service__tags">${esc(t(item.tags))}</span>
          </span>
          <span class="service__go"><span>${esc(t(SERVICES.go))}</span>${ICON.ne}</span>
        </span>
      </a>`
    )
    .join('');

  return `
  <section class="section section--ruled" id="services" aria-labelledby="services-title">
    <div class="container">
      ${sectionHead(SERVICES, 'services-title')}
      <div class="services">${items}</div>
    </div>
  </section>`;
}

function renderMetrics() {
  const items = METRICS.items
    .map(
      (item, i) => `
      <div class="metric reveal" style="--d:${i * 70}ms">
        <dt class="metric__figure" dir="ltr">${esc(item.figure)}</dt>
        <dd class="metric__label">${esc(t(item.label))}</dd>
        <dd class="metric__support">${esc(t(item.support))}</dd>
      </div>`
    )
    .join('');

  return `
  <section class="section inverse" id="chiffres" aria-labelledby="chiffres-title">
    <div class="container">
      ${sectionHead(METRICS, 'chiffres-title')}
      <dl class="metrics metrics--4">${items}</dl>
    </div>
  </section>`;
}

function renderProcess() {
  const steps = PROCESS.steps
    .map(
      (step, i) => `
      <li class="step reveal" style="--d:${(i % 4) * 50}ms">
        <span class="step__num" dir="ltr"><span class="sq" aria-hidden="true"></span>${step.num}</span>
        <h3 class="step__title">${esc(t(step.title))}</h3>
        <p class="step__text">${esc(t(step.text))}</p>
      </li>`
    )
    .join('');

  return `
  <section class="section" id="methode" aria-labelledby="methode-title">
    <div class="container">
      ${sectionHead(PROCESS, 'methode-title')}
      <ol class="steps">${steps}</ol>
    </div>
  </section>`;
}

function fieldError(id) {
  return `<span class="field__error" id="${id}" role="alert"></span>`;
}

function renderContact() {
  const f = CONTACT.form;
  const typeOptions = f.typeOptions
    .map((o) => `<option value="${o.opt}">${esc(t(o.label))}</option>`)
    .join('');
  const budgetOptions = f.budgetOptions
    .map((o) => `<option value="${esc(o.value)}">${esc(t(o.label))}</option>`)
    .join('');

  return `
  <section class="section inverse contact" id="contact" aria-labelledby="contact-title">
    <div class="container">
      <div class="formband">
        <div class="formband__copy">
          ${label(t(CONTACT.label), 0)}
          <h2 id="contact-title" class="reveal" style="--d:60ms">${titleLines(t(CONTACT.title))}</h2>
          <p class="lead reveal" style="--d:120ms">${esc(t(CONTACT.lead))}</p>
          <div class="contact-direct reveal" style="--d:180ms">
            <a class="contact-direct__link" href="${SITE.mailto}" aria-label="${esc(t(CONTACT.mailAria))}">
              <span dir="ltr">${SITE.email}</span>${ICON.ne}
            </a>
            <p class="contact-direct__note"><span class="sq" aria-hidden="true"></span>${esc(t(CONTACT.directNote))}</p>
          </div>
        </div>

        <form class="form reveal" id="brief-form" style="--d:140ms" novalidate>
          <div class="form__row form__row--2">
            <label class="field">
              <span class="field__label">${esc(t(f.name))}</span>
              <input name="name" type="text" autocomplete="name" required aria-describedby="err-name">
              ${fieldError('err-name')}
            </label>
            <label class="field">
              <span class="field__label">${esc(t(f.email))}</span>
              <input name="email" type="email" inputmode="email" autocomplete="email" dir="ltr" required aria-describedby="err-email">
              ${fieldError('err-email')}
            </label>
          </div>
          <div class="form__row form__row--2">
            <label class="field">
              <span class="field__label">${esc(t(f.type))}</span>
              <select name="type" required aria-describedby="err-type">
                <option value="">${esc(t(f.typePlaceholder))}</option>
                ${typeOptions}
              </select>
              ${fieldError('err-type')}
            </label>
            <label class="field">
              <span class="field__label">${esc(t(f.budget))} <i>${esc(t(f.optional))}</i></span>
              <select name="budget">
                <option value="">${esc(t(f.budgetPlaceholder))}</option>
                ${budgetOptions}
              </select>
            </label>
          </div>
          <label class="field">
            <span class="field__label">${esc(t(f.desc))}</span>
            <textarea name="message" rows="5" minlength="20" maxlength="2000" required aria-describedby="hint-desc err-desc"></textarea>
            <span class="field__foot">
              <span class="field__hint" id="hint-desc">${esc(t(f.descHint))}</span>
              <span class="field__count" data-count dir="ltr" aria-hidden="true">0 / 2000</span>
            </span>
            ${fieldError('err-desc')}
          </label>
          <div class="form__hp" aria-hidden="true">
            <label>Ne pas remplir <input name="fax" type="text" tabindex="-1" autocomplete="off"></label>
          </div>
          <p class="form__status" data-status role="status" aria-live="polite" hidden></p>
          <button class="btn btn--primary btn--lg btn--block" type="submit"><span>${esc(t(f.submit))}</span>${ICON.ne}</button>
          <p class="form__legal">${esc(t(f.legal))}</p>
        </form>
      </div>
    </div>
  </section>`;
}

function renderFooter() {
  const serviceLinks = SERVICES.items
    .map((item) => `<li><a href="#services" data-opt="${item.opt}">${esc(t(item.title))}</a></li>`)
    .join('');
  const agencyLinks = FOOTER.agencyLinks
    .map((item) => `<li><a href="${item.href}">${esc(t(item.label))}</a></li>`)
    .join('');

  return `
  <footer class="footer inverse">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="footer__mark" href="#" aria-label="${esc(t(UI.brandAria))}">
            <img class="logo" aria-hidden="true" focusable="false" src="/weblik-logo-nobg-128.png" width="40" height="40" />
            <span dir="ltr">Web Lik</span>
          </a>
          <p class="footer__desc">${esc(t(FOOTER.desc))}</p>
        </div>
        <div class="footer__cols">
          <div class="footer__col">
            <h2>${esc(t(FOOTER.colServices))}</h2>
            <ul>${serviceLinks}</ul>
          </div>
          <div class="footer__col">
            <h2>${esc(t(FOOTER.colAgency))}</h2>
            <ul>${agencyLinks}</ul>
          </div>
          <div class="footer__col">
            <h2>${esc(t(FOOTER.colContact))}</h2>
            <ul>
              <li><a href="${SITE.mailto}" dir="ltr">${SITE.email}</a></li>
              <li><span>${esc(t(FOOTER.bottomRight))}</span></li>
              <li><span>${esc(t(FOOTER.contactNote))}</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <span dir="auto">© ${SITE.year} Web Lik. ${esc(t(FOOTER.copyright))}</span>
        <span>${esc(t(FOOTER.bottomRight))}</span>
      </div>
    </div>
  </footer>`;
}

/* ============================================================================
   ÉTAT, MOUVEMENT, ÉVÉNEMENTS
   ========================================================================== */

let menuOpen = false;
let observer = null;

function render() {
  menuOpen = false;
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  document.documentElement.classList.remove('menu-open');
  document.title = t(UI.title);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t(UI.description));

  root.innerHTML = `${renderHeader()}${renderStrip()}<main id="contenu">${renderHero()}${renderWorks()}${renderServices()}${renderMetrics()}${renderProcess()}${renderContact()}</main>${renderFooter()}`;

  syncHeader();
  setupReveal();
}

function syncHeader() {
  const header = document.querySelector('.header');
  if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
}

function setMenu(open, focusToggle = false) {
  const header = document.querySelector('.header');
  const btn = header?.querySelector('[data-menu]');
  const panel = document.getElementById('menu');
  if (!btn || !panel) return;

  menuOpen = open;
  panel.hidden = !open;
  header.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', t(open ? UI.menuClose : UI.menuOpen));
  btn.innerHTML = open ? ICON.close : ICON.menu;

  if (open) {
    const first = panel.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  } else if (focusToggle) {
    btn.focus({ preventScroll: true });
  }
}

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
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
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

/* ----------------------------------------------------------------------------
   Formulaire : validation côté client, puis ouverture du logiciel de
   messagerie avec le brief pré-rempli. Aucun serveur, aucune donnée stockée.
   -------------------------------------------------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(field, message) {
  const wrap = field.closest('.field');
  if (!wrap) return;
  const error = wrap.querySelector('.field__error');
  wrap.classList.toggle('has-error', Boolean(message));
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) error.textContent = message || '';
}

function handleSubmit(form) {
  const errs = CONTACT.form.errors;
  const status = form.querySelector('[data-status]');
  const name = form.elements.name;
  const email = form.elements.email;
  const type = form.elements.type;
  const budget = form.elements.budget;
  const message = form.elements.message;

  if (status) {
    status.hidden = true;
    status.classList.remove('is-ok');
  }

  const problems = [];
  const nameBad = name.value.trim().length < 2;
  const emailBad = !EMAIL_RE.test(email.value.trim());
  const typeBad = !type.value;
  const msgBad = message.value.trim().length < 20;

  setError(name, nameBad ? t(errs.name) : '');
  setError(email, emailBad ? t(errs.email) : '');
  setError(type, typeBad ? t(errs.type) : '');
  setError(message, msgBad ? t(errs.desc) : '');
  if (nameBad) problems.push(name);
  if (emailBad) problems.push(email);
  if (typeBad) problems.push(type);
  if (msgBad) problems.push(message);

  if (problems.length) {
    problems[0].focus();
    return;
  }

  const lines = [
    `${t(CONTACT.form.name)}: ${name.value.trim()}`,
    `${t(CONTACT.form.email)}: ${email.value.trim()}`,
    `${t(CONTACT.form.type)}: ${type.options[type.selectedIndex].textContent}`,
  ];
  if (budget.value) lines.push(`${t(CONTACT.form.budget)}: ${budget.options[budget.selectedIndex].textContent}`);
  lines.push('', message.value.trim());

  const subject = `${t(UI.cta)} · ${type.options[type.selectedIndex].textContent}`;
  const href = `${SITE.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;

  if (status) {
    status.textContent = t(CONTACT.form.status);
    status.hidden = false;
    status.classList.add('is-ok');
  }
  window.location.href = href;
}

function selectProjectType(opt) {
  const select = document.querySelector('#brief-form select[name="type"]');
  if (!select) return;
  const match = Array.from(select.options).find((option) => option.value === opt);
  if (match) select.value = opt;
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

  const optLink = target.closest('[data-opt]');
  if (optLink) selectProjectType(optLink.dataset.opt);

  if (target.closest('.menu a')) {
    setMenu(false);
  }

  const brandLink = target.closest('.brand, .footer__mark');
  if (brandLink) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || form.id !== 'brief-form') return;
  event.preventDefault();
  handleSubmit(form);
});

document.addEventListener('input', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const form = target.closest('#brief-form');
  if (!form) return;
  if (target.matches('[name="message"]')) {
    const count = form.querySelector('[data-count]');
    if (count) count.textContent = `${target.value.length} / 2000`;
  }
  if (target.getAttribute('aria-invalid') === 'true') setError(target, '');
});

document.addEventListener('change', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.closest('#brief-form') && target.getAttribute('aria-invalid') === 'true') setError(target, '');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) setMenu(false, true);
});

window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', syncHeader);

render();
