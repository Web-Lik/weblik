/* ============================================================================
   WEB LIK — LANGUE (FR par défaut, AR en RTL au choix)
   Le choix est stocké localement. « t() » rend la bonne version d'un texte
   bilingue { fr, ar }. Changer de langue reconstruit la page.
   ========================================================================== */

const KEY = 'weblik-lang';
let lang = 'fr';

export function initLang() {
  try {
    const saved = localStorage.getItem(KEY);
    lang = saved === 'fr' || saved === 'ar' ? saved : 'fr';
  } catch {
    lang = 'fr';
  }
  applyDir();
  return lang;
}

export function getLang() {
  return lang;
}

export function isRTL() {
  return lang === 'ar';
}

export function applyDir() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

/* Texte bilingue → chaîne de la langue courante */
export function t(x) {
  if (x === null || x === undefined) return '';
  if (typeof x === 'string') return x;
  return x[lang] ?? x.fr ?? '';
}

export function setLang(next) {
  if (next !== 'ar' && next !== 'fr') return false;
  if (next === lang) return false;
  lang = next;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* stockage indisponible */
  }
  applyDir();
  return true;
}
