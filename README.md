# Web Lik — Site de l'agence

Page d'accueil de **Web Lik**, studio web marocain, et portfolio de ses templates.
Chaque projet présente une vraie capture d'un site en ligne et mène vers ce site.

- Français par défaut, arabe (RTL) au choix, choix gardé en local (`localStorage`).
- Vite 6 + JavaScript vanilla + CSS. Aucune dépendance de mouvement : fondu + montée
  au scroll (IntersectionObserver), zoom léger sur les captures au survol.
- Contact : contact@weblik.store (lien `mailto:`). Pas de formulaire.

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
public/favicon.svg    étoile à 8 branches (safran sur nuit)
public/images/        captures réelles des 3 sites en ligne (1440 px, < 300 Ko)
src/main.js           rendu de la page, langue, menu mobile, révélations au scroll
src/data.js           tout le texte FR / AR et les liens des projets
src/lang.js           langue + direction (fr / ar, RTL), stockage local
src/tokens.css        couleurs, polices, espacements, mouvement
src/style.css         mise en page, RTL, responsive, mouvement réduit
```

## Projets présentés

| Ordre | Projet | Site en ligne | Capture |
| --- | --- | --- | --- |
| 01 | Food Outlaws (restaurant street-food, Fès) | https://food-outlaws.vercel.app | `public/images/food-outlaws.jpg` |
| 02 | Niya Parfum (parfumerie artisanale, Meknès) | https://niya-parfum.vercel.app | `public/images/niya-parfum.jpg` |
| 03 | Dar Jellaba (boutique de djellabas) | https://dar-jellaba.vercel.app | `public/images/dar-jellaba.jpg` |

Les captures ont été prises avec Chromium headless (1440 × 900, vue du hero), puis
compressées en JPEG. Aucune image de stock, aucune image générée.

## Déploiement

Le build est statique (`dist/`), avec des chemins relatifs (`base: './'`).
Domaine visé : weblik.store. Aucun fait inventé (pas de clients, d'années,
de témoignages ni de numéro de téléphone) : le seul contact est l'e-mail.
