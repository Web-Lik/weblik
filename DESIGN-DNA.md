# Web Lik — Design DNA

Site de l'agence **Web Lik**, agence de design web à Fès. Direction : système
éditorial monochrome, inspiré de la structure et du rythme de justai.ma.
Blanc cassé, encre, un seul accent orange, sections inverses noires, filets fins,
typographie Satoshi 900, labels et index en JetBrains Mono.

---

## 1. Principes directeurs

1. **Le travail d'abord** : le hero dit ce que fait l'agence (« Des sites web qui
   font vendre. ») et montre tout de suite les trois maquettes réelles. Chaque
   capture mène au site en ligne.
2. **Un seul accent** : l'orange `#FF5733` sert de carré devant les labels, de
   puce, de barre de survol, de bouton principal et de lien actif. Sur fond clair,
   le texte orange utilise `#C2350F` pour rester lisible.
3. **Rythme clair → noir** : hero, maquettes (surface), services (clair) puis
   chiffres (noir), méthode (clair), contact (noir) et pied de page (noir).
4. **Typographie comme image** : Satoshi 900 pour les titres, Satoshi 400/500
   pour le texte, JetBrains Mono pour les labels, index et chiffres. Pas de carte
   arrondie, pas d'ombre, pas de dégradé décoratif.
5. **L'arabe est un citoyen de première classe** : RTL par propriétés logiques,
   Cairo 900 pour les titres, IBM Plex Sans Arabic pour le texte, aucun
   interlettrage ni capitales forcées en arabe.

## 2. Tokens (`src/tokens.css`)

| Rôle | Token | Valeur |
| --- | --- | --- |
| Fond | `--soft-white` | `#FAFAF7` |
| Surface (maquettes, survols) | `--light-grey` | `#F1F1ED` |
| Encre / sections inverses | `--carbon` | `#0A0A0A` (cartes internes `#141412`) |
| Texte secondaire | `--dark-grey` | `#686864` (inverse : `#A3A39D`) |
| Accent | `--signal-orange` | `#FF5733` (survol `#FF7455`) |
| Accent lisible sur clair | `--orange-ink` | `#C2350F` |
| Filets | `--neutral-grey` / `--rule-soft` | `#D8D8D2` / `#E4E4DF` (inverse : `#2A2A27` / `#1E1E1C`) |
| Bordure de champ | `--control-bd` | `#8E8E88` |

Contrastes : `#0A0A0A` sur `#FAFAF7` ≈ 19:1 · `#686864` sur `#FAFAF7` ≈ 5,4:1 ·
`#A3A39D` sur `#0A0A0A` ≈ 7,6:1 · texte encre sur bouton orange ≈ 5,5:1 ·
`#C2350F` sur `#FAFAF7` ≈ 5,3:1. Focus visible : orange foncé sur clair, orange
vif sur fond noir. Le focus des champs est un contour orange de 2 px.

### Typographie
- **Titres** : Satoshi 900, interlettrage −0.03 à −0.035em, ligne 0.95 (hero) et
  1.06 (sections). Hero `clamp(2.5rem, 5vw, 4.5rem)`, titres de section
  `clamp(2rem, 4.4vw, 3.75rem)`.
- **Texte** : Satoshi 400, 16 px / 25.9 px. Chapeau : `clamp(1.0625rem, 1.3vw, 1.25rem)`, 1.5.
- **Labels, index, chiffres** : JetBrains Mono 500, 12 px, capitales, interlettrage 0.16em.
- **Arabe** : Cairo 900 (titres, ligne 1.25 à 1.4), IBM Plex Sans Arabic
  400/500/600 (texte, ligne 1.8 à 1.85). Les noms de marque latins restent en
  Satoshi et sont isolés par `<bdi>` dans les listes.

### Espacement et grille
Base 8 px : `--s-1` 4 px → `--s-10` 120 px. Conteneur 1360 px (1480 px à partir
de 1600 px), gouttière `clamp(1.25rem, 4.4vw, 3.5rem)`, sections
`clamp(4.5rem, 9vw, 8.75rem)`. En-tête 72 px (mobile) / 80 px (≥ 1024).
Points de rupture : 640 (collage 6 colonnes, formulaire 2 colonnes), 900 (lignes
de service et travaux en grille, chiffres en 4 colonnes, pied de page), 1024
(navigation, langue, bouton d'en-tête, lignes de grille du fond), 1100 (hero en
deux colonnes, formulaire en deux colonnes).

## 3. Structure de la page

1. **En-tête collant** : wordmark « Web Lik » avec carré orange, nav (Maquettes,
   Ce qu'on fait, Méthode, Contact), FR / AR, bouton orange « Démarrer un projet »,
   bouton menu. Le menu s'ouvre en plein écran (toutes largeurs) : sections
   numérotées 01 à 05, FR / AR, bouton, e-mail.
2. **Bandeau mono** : « FÈS · MAROC » à gauche, « SITES WEB UNIQUEMENT » à droite.
3. **Hero** : label « Agence web · Fès · Maroc », titre sur deux lignes, chapeau,
   bouton orange + bouton contour, ligne mono (« Sites vitrines · One-page ·
   Refonte »). À côté, collage de trois captures : Food Outlaws (grand cadre),
   Niya Parfum (portrait, aligné en bas), Dar Jellaba (cadre large décalé).
   Légende noire sur chaque capture, note « Sites de démonstration ». Chaque cadre
   est un lien vers le site en ligne (`target="_blank" rel="noopener"`).
4. **01 — Nos maquettes** (surface) : trois lignes séparées par des filets. Image
   16:10, numéro, tag, nom (toute la ligne est cliquable via le lien du nom),
   marque, description, trois points concrets, « Voir le site » et l'URL. Survol :
   fond blanc cassé, barre orange à gauche, zoom 1.035 de l'image, flèche.
5. **02 — Ce qu'on fait** : six lignes de service (Site vitrine, One-page, Refonte
   de site, Responsive, Performance, SEO de base). Numéro + carré orange, titre,
   description, tags, « Parlons-en ». Un clic mène au formulaire et présélectionne
   le type de projet. Survol : fond surface, barre orange, flèche.
6. **03 — Les chiffres** (noir) : 3 maquettes en ligne · 0 logo, réseau social ou
   pub · FR · AR · 100 % sur mesure. Quatre colonnes séparées par des filets.
7. **04 — La méthode** : Brief, Maquette, Développement, Mise en ligne. Lignes
   numérotées, titre, texte.
8. **05 — Contact** (noir) : titre « Parlez-nous de votre projet. », chapeau,
   e-mail en grand lien souligné (pas de téléphone), puis formulaire : nom,
   e-mail, type de projet, budget (Moins de 5 000 DH, 5 000–10 000 DH,
   10 000–20 000 DH, 20 000+ DH), description avec compteur, bouton orange
   « Envoyer le brief ». Validation côté client, messages d'erreur sous chaque
   champ, puis ouverture du logiciel de messagerie avec le brief pré-rempli et
   message de confirmation.
9. **Pied de page** (noir) : wordmark, une phrase, colonnes Services / Agence /
   Contact, ligne de copyright. Aucun réseau social (Web Lik ne vend que des sites).

## 4. Mouvement

- Courbe unique `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`, durées 150 / 250 / 400 ms.
- Apparition : fondu + montée de 20 px, 700 ms, décalages de 40 à 160 ms par
  groupe (hero : 60/140/180/260/340, collage : 280/370/460). Une seule fois par
  élément, déclenché par `IntersectionObserver`. Ce qui est déjà dans le premier
  écran entre tout de suite.
- Survols : lignes (fond, barre orange qui se déploie, flèche décalée), cadres
  (zoom 1.04, légende qui passe en orange), boutons (fond plus clair, flèche
  décalée), liens (soulignement).
- `prefers-reduced-motion: reduce` : aucune apparition masquée, aucune transition,
  défilement instantané. Sans JavaScript, tout le contenu reste visible.

## 5. RTL et accessibilité

- Propriétés logiques partout (`padding-inline`, `inset-inline-start`,
  `border-inline-start`, `margin-inline-start`). Icônes directionnelles
  retournées par `--flip` (−1 en RTL). E-mails et chiffres en `dir="ltr"`.
- Lien d'évitement, un seul `h1`, `main`, `header`, `footer`, `article` nommés,
  `alt` sur chaque capture, `aria-label` explicite sur les liens vers les sites,
  menu avec `aria-expanded` / `aria-controls`, focus placé sur le premier lien à
  l'ouverture, fermeture par Échap avec retour du focus, verrouillage du
  défilement. Changer de langue reconstruit la page et rend le focus au bouton
  choisi. Champs avec `label`, `aria-describedby`, `aria-invalid`, erreurs en
  `role="alert"`, statut en `role="status"`.
- Cibles tactiles ≥ 44 px (liens de nav, boutons de langue, menu, champs, liens
  du pied de page).
