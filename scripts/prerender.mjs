/* Injecte le contenu français de la page dans dist/index.html au moment du
   build. Les moteurs de recherche et les agents qui n'exécutent pas le
   JavaScript lisent ainsi tout le texte, les titres et les liens. Le script
   de l'application remplace ensuite #app par la version interactive. */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { SITE, HERO, WORKS, PROJECTS, SERVICES, METRICS, PROCESS, CONTACT, FOOTER } from '../src/data.js';

const here = dirname(fileURLToPath(import.meta.url));
const file = resolve(here, '../dist/index.html');
const tr = (x) => (typeof x === 'string' ? x : x?.fr ?? '');
const esc = (v = '') =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = (v = '') => String(v).replace(/<[^>]+>/g, '');

const title = (lines) => lines.map((l) => esc(l)).join(' ');

const works = PROJECTS.map(
  (p, i) => `
      <article>
        <img src="${esc(p.image)}" width="1440" height="900" loading="${i === 0 ? 'eager' : 'lazy'}"${i === 0 ? ' fetchpriority="high"' : ''} decoding="async" alt="${esc(tr(p.alt))}">
        <h3><a href="${esc(p.url)}">${esc(p.name)}</a></h3>
        <p>${esc(tr(p.brand))}</p>
        <p>${esc(tr(p.desc))}</p>
        <ul>${p.features.map((f) => `<li>${esc(plain(tr(f)))}</li>`).join('')}</ul>
      </article>`
).join('');

const services = SERVICES.items
  .map(
    (s) => `
        <li>
          <h3>${esc(tr(s.title))}</h3>
          <p>${esc(tr(s.text))}</p>
          <p>${esc(tr(s.tags))}</p>
        </li>`
  )
  .join('');

const metrics = METRICS.items
  .map((m) => `<dt>${esc(m.figure)}</dt><dd>${esc(tr(m.label))} — ${esc(tr(m.support))}</dd>`)
  .join('');

const steps = PROCESS.steps
  .map((s) => `<li><h3>${esc(tr(s.title))}</h3><p>${esc(tr(s.text))}</p></li>`)
  .join('');

const staticHtml = `
    <main id="contenu">
      <section>
        <p>${esc(tr(HERO.label))}</p>
        <h1>${title(tr(HERO.title))}</h1>
        <p>${esc(tr(HERO.lead))}</p>
        <p><a href="#contact">${esc(tr(HERO.ctaPrimary))}</a> · <a href="#maquettes">${esc(tr(HERO.ctaSecondary))}</a></p>
      </section>
      <section id="maquettes">
        <h2>${title(tr(WORKS.title))}</h2>
        <p>${esc(tr(WORKS.intro))}</p>
        ${works}
      </section>
      <section id="services">
        <h2>${title(tr(SERVICES.title))}</h2>
        <p>${esc(tr(SERVICES.intro))}</p>
        <ul>${services}</ul>
      </section>
      <section id="chiffres">
        <h2>${title(tr(METRICS.title))}</h2>
        <p>${esc(tr(METRICS.intro))}</p>
        <dl>${metrics}</dl>
      </section>
      <section id="methode">
        <h2>${title(tr(PROCESS.title))}</h2>
        <p>${esc(tr(PROCESS.intro))}</p>
        <ol>${steps}</ol>
      </section>
      <section id="contact">
        <h2>${title(tr(CONTACT.title))}</h2>
        <p>${esc(tr(CONTACT.lead))}</p>
        <p><a href="${esc(SITE.mailto)}">${esc(SITE.email)}</a></p>
        <p>${esc(tr(CONTACT.directNote))}</p>
      </section>
      <footer>
        <p>${esc(tr(FOOTER.desc))}</p>
        <nav aria-label="${esc(tr(FOOTER.colAgency))}">
          <ul>${FOOTER.agencyLinks.map((l) => `<li><a href="${esc(l.href)}">${esc(tr(l.label))}</a></li>`).join('')}</ul>
        </nav>
        <p>© ${SITE.year} Web Lik. ${esc(tr(FOOTER.copyright))}</p>
      </footer>
    </main>`;

const html = readFileSync(file, 'utf8');
if (!html.includes('<div id="app"></div>')) {
  throw new Error('prerender: <div id="app"></div> introuvable dans dist/index.html');
}
writeFileSync(file, html.replace('<div id="app"></div>', `<div id="app">${staticHtml}\n    </div>`), 'utf8');
console.log('prerender: contenu statique injecté dans dist/index.html');
