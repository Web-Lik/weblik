# Web Lik — Site de l'agence

Page d'accueil de **Web Lik**, agence de design web à Fès. Le site présente
l'agence, ses six services (sites web uniquement), sa méthode, et les cinq
maquettes en ligne : Food Outlaws, Niya Parfum, Dar Tin, KORA CLUB et Dar Jellaba, chacune
avec une vraie capture et un lien vers le site réel.

- Français par défaut, arabe (RTL) au choix, choix gardé en local (`localStorage`).
- Vite 6 + JavaScript vanilla + CSS. Aucune dépendance de mouvement : apparitions
  en fondu + montée au scroll (IntersectionObserver), survols sur les lignes et
  les boutons. `prefers-reduced-motion` est respecté.
- Contact : contact@weblik.store et un formulaire de brief. Le formulaire valide
  les champs côté client, puis ouvre le logiciel de messagerie avec le brief
  pré-rempli (`mailto:`). Aucun serveur, aucune donnée stockée.

## Commandes

```bash
npm install
npm run dev       # http://127.0.0.1:5177
npm run build     # dist/
npm run preview   # http://127.0.0.1:4177
```

## Structure

```
index.html            coquille HTML (lang fr, dir ltr, titre, description, favicon)
public/favicon.svg    carré encre, carré orange, W
public/images/        captures réelles des 5 sites en ligne (1440 px, < 300 Ko)
src/fonts/            Satoshi 400 / 500 / 700 / 900 (woff2, auto-hébergé)
src/tokens.css        couleurs, polices, espacements (base 8 px), mouvement
src/style.css         mise en page, RTL, arabe, responsive, mouvement réduit
src/data.js           tout le texte FR / AR, les liens des projets, les options du formulaire
src/lang.js           langue + direction (fr / ar, RTL), stockage local
src/main.js           rendu de la page, menu, formulaire, révélations au scroll
```

## Identité

Système monochrome éditorial : fond blanc cassé `#FAFAF7`, surfaces `#F1F1ED`,
encre `#0A0A0A`, sections inverses noires `#0A0A0A` (cartes `#141412`), un seul
accent orange `#FF5733` (carrés, puces, liens, bouton principal), filets `#D8D8D2`.
Titres Satoshi 900, labels et index JetBrains Mono en capitales. Pas de coins
arrondis, pas d'ombre, pas de dégradé décoratif. Détail complet dans
[DESIGN-DNA.md](./DESIGN-DNA.md).

## Projets présentés

| Ordre | Projet | Site en ligne | Capture |
| --- | --- | --- | --- |
| 01 | Food Outlaws (restaurant street-food, Fès) | https://food-outlaws.vercel.app | `public/images/food-outlaws.jpg` |
| 02 | Niya Parfum (parfumerie artisanale, Meknès) | https://niya-parfum.vercel.app | `public/images/niya-parfum.jpg` |
| 03 | Dar Tin (atelier de poterie, Fès : tajine en grès émaillé) | https://dar-tin.vercel.app | `public/images/dar-tin.jpg` |
| 04 | KORA CLUB (boutique de maillots de foot, Fès) | https://kora-club-web-lik.vercel.app | `public/images/kora-club.jpg` |
| 05 | Dar Jellaba (boutique de djellabas) | https://dar-jellaba.vercel.app | `public/images/dar-jellaba.jpg` |

Les captures ont été prises avec Chromium headless (1440 × 900, vue du hero), puis
compressées en JPEG. Aucune image de stock, aucune image générée.

## Polices

- **Satoshi** (Indian Type Foundry, licence libre Fontshare), auto-hébergée dans
  `src/fonts/`.
- **JetBrains Mono** (SIL OFL), via `@fontsource/jetbrains-mono`.
- **Cairo** et **IBM Plex Sans Arabic** pour l'arabe, via Fontsource.

## Déploiement

Build statique (`dist/`) avec des chemins relatifs (`base: './'`). Projet Vercel :
`weblik` (`https://weblik.vercel.app`). Domaine visé : weblik.store. Aucun fait
inventé : pas de clients, d'années, de témoignages ni de numéro de téléphone.
Le seul contact est l'e-mail.
