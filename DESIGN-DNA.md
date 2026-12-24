# Web Lik — Design DNA

Site de l'agence **Web Lik**. Direction : studio confiant, « nuit de Fès » (indigo
profond) et un seul accent, le safran, avec un final papier clair. Motif signature :
l'étoile à 8 branches (khatam) — marque, favicon et panneau zellige du hero.

---

## 1. Principes directeurs

1. **Le travail d'abord** : le hero dit ce que fait le studio (« On fait des sites.
   Rien d'autre. »), puis les trois captures des sites en ligne mènent chacune à leur
   site. Toute la carte projet est cliquable.
2. **Un seul accent** : le safran `#FFB224` sur la nuit `#0C1322` ; sur papier,
   il s'assombrit en `#8F5000` pour garder le contraste.
3. **Rythme sombre → clair** : hero, travaux, services (bande `--ink-2`) et étapes
   sur fond nuit ; contact et pied de page sur papier. Une seule inversion, à la fin.
4. **Typographie comme image** : Bricolage Grotesque 800 pour les titres, Fraunces
   italique pour la phrase d'accroche, Instrument Sans pour le texte, IBM Plex Mono
   pour les numéros, labels et URL. Pas de carte à ombre, pas de dégradé décoratif.
5. **L'arabe est un citoyen de première classe** : RTL par propriétés logiques,
   Cairo 700/900 pour les titres, IBM Plex Sans Arabic pour le texte, aucun
   interlettrage ni italique en arabe.

## 2. Tokens (`src/tokens.css`)

| Rôle | Token | Valeur |
| --- | --- | --- |
| Fond nuit | `--ink` / `--ink-2` / `--ink-3` | `#0c1322` / `#111a2c` / `#18233a` |
| Texte sur nuit | `--on-ink` / `--on-ink-soft` / `--on-ink-muted` | `#f4f0e8` / 76 % / 60 % |
| Papier (contact, pied de page) | `--paper` | `#f2eee6` |
| Texte sur papier | `--on-paper` / `--on-paper-soft` / `--on-paper-muted` | `#10182a` / `#3d475d` / `#59627a` |
| Accent unique | `--safran` / `--safran-hover` / `--safran-deep` | `#ffb224` / `#ffc251` / `#8f5000` |
| Filets | `--line` / `--line-strong` / `--line-paper` | blanc 14 % / 30 % · noir 14 % |

Contrastes : `--on-ink` sur `--ink` ≈ 15:1 · `--on-ink-soft` ≈ 9:1 · `--on-ink-muted`
≈ 6,5:1 · safran sur nuit ≈ 10:1 · encre sur safran ≈ 10:1 · `--safran-deep` sur
papier ≈ 5,3:1. Le focus visible est safran sur nuit, `--safran-deep` sur papier.

### Typographie
- **Titres** : Bricolage Grotesque Variable 700/800, interlettrage −0.02 à −0.04em.
  Hero `clamp(2.4rem, 5.6vw + 0.9rem, 7rem)`, ligne 0.9. Titres de section
  `clamp(2.125rem, 3.4vw + 1rem, 4.25rem)`, ligne 0.98.
- **Accroche** : Fraunces Variable italique 420, safran, 1.06em.
- **Texte** : Instrument Sans Variable 400–600, 16 px / 25.6 px.
- **Labels, numéros, URL** : IBM Plex Mono 500, 12 px, capitales, interlettrage 0.1–0.14em.
- **Arabe** : Cairo 700/900 (titres, ligne 1.25–1.45), IBM Plex Sans Arabic (texte,
  ligne 1.8). Les noms de marque latins restent en Bricolage et sont isolés par `<bdi>`.

### Espacement et grille
Base 8 px : `--space-1` 4 px → `--space-32` 128 px. Conteneur 1320 px, gouttière
`clamp(1rem, 4vw, 2.5rem)`, sections `clamp(4.5rem, 8vw, 8rem)`. En-tête 64 px
(mobile) / 80 px (≥ 768). Points de rupture : 640 (CTA en-tête), 720 (tête de projet),
768 (faits du hero en 3 colonnes), 900 (corps de projet et étapes en colonnes),
960 (services en 3 colonnes), 1024 (navigation + panneau zellige).

## 3. Structure de la page

1. **En-tête fixe** : étoile + WEB LIK, nav (Travaux, Services, Contact), FR / AR
   (`aria-pressed`), bouton « Nous écrire », bouton menu < 1024 px.
2. **Hero** (100svh) : label, H1 sur deux lignes, une phrase, bouton « Voir les
   travaux » + e-mail, barre de 3 faits en bas, panneau zellige à droite (ou à gauche
   en RTL) sous l'en-tête.
3. **01 — Les travaux** : Food Outlaws, Niya Parfum, Dar Jellaba. Chaque projet :
   numéro, nom, tag, une ligne de marque, capture 16:10, 3 lignes de description,
   3 puces concrètes, bouton « Voir le site » (`target="_blank" rel="noopener"`).
4. **02 — Les services** : site vitrine · boutique en ligne avec commande WhatsApp ·
   refonte et site multilingue FR / AR.
5. **03 — Comment ça marche** : 3 étapes en lignes (numéro serif italique, titre, texte).
6. **04 — Contact** (papier) : grand titre, e-mail en très grand (`mailto:`), note
   honnête « pas de formulaire, pas de robot ».
7. **Pied de page** (papier) : WEB LIK en très grand, e-mail, Maroc, © année.

## 4. Mouvement

- Personnalité **Premium**, retenue. Courbe `--ease: cubic-bezier(0.22, 1, 0.36, 1)`.
- Révélation : fondu + montée 24 px, 700 ms, décalage 0–400 ms (hero), 90 ms (étapes),
  80/140 ms (titres et corps de projet). Une seule fois par élément.
- Ce qui est déjà dans le premier écran entre tout de suite (décalage du hero) ;
  le reste est observé par `IntersectionObserver` (`rootMargin` bas −6 %).
- Captures : zoom 1.035 en 900 ms au survol de la carte ; le bouton « Voir le site »
  passe en safran et la flèche glisse. Tout est piloté par CSS (`:hover`, `:has`).
- En-tête : fond nuit à 92 % + flou 12 px dès 8 px de scroll.
- `prefers-reduced-motion: reduce` : aucune révélation masquée, aucun zoom, défilement
  instantané. Sans JavaScript, tout le contenu reste visible.

## 5. RTL et accessibilité

- Propriétés logiques partout (`padding-inline`, `inset-inline`, `border-inline-start`).
  Flèches externes retournées (`scaleX(-1)`), dégradé du motif retourné
  (`--pattern-fade`), e-mail toujours en `dir="ltr"`.
- Lien d'évitement, un seul `h1`, `main`, `header`, `footer`, `article` nommés,
  `alt` sur chaque capture, `aria-label` explicite sur les liens « Voir le site »,
  menu mobile avec `aria-expanded`/`aria-controls`, fermeture par Échap avec retour
  du focus. Le changement de langue rend le focus au bouton choisi.
- Le zoom au survol est désactivé sous mouvement réduit ; cibles tactiles ≥ 44 px
  (langues 40 × 34 px dans une pastille de 44 px).
