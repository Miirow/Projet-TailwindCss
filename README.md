# Dragon Fan - Projet Tailwind CSS v4

## Installation
1. Installer Node.js, vérifier : `node --version` et `npm --version`
2. Cloner le dépôt, puis `npm install`

## Lancement
- `npm run dev`   : génère `dist/style.css` et surveille les modifications (laisser tourner)
- `npm run build` : CSS minifié pour le rendu final
- Ouvrir `index.html` dans le navigateur

## Structure
- `src/main.css` : thème (`@theme`), dark mode, composants `btn-primary` / `btn-secondary`/ ...
- `js/theme.js` : bascule clair/sombre 
| `js/nav.js` : menu mobile 
| `js/form.js` : validation du formulaire
- `index.html` : page de base (header, nav, footer à copier dans les autres pages)
- `tournoi.html` : pages d'inscription
## Règles d'équipe
- Une branche par personne (`feature/...`), commits réguliers
- Composants récurrents -> `@layer components` dans `src/main.css`
- Tester clair ET sombre, mobile ET desktop
