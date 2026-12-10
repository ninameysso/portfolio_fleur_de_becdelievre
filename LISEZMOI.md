# Site portfolio de Fleur de Becdelièvre

Site statique (HTML, CSS, JavaScript), sans installation : ouvrir `index.html` dans un navigateur.

## Modifier les textes
Tout se trouve dans `js/contenu.js` : accroches (texte au survol des bandes), paragraphes, citation, fiche (Œuvre, Format, Rôle, Année), légendes des photos.

## Ajouter les PDF (La Danse des morts, L'Elisir d'Amore)
1. Déposer le PDF dans un dossier `documents/` (ex. `documents/danse-des-morts.pdf`).
2. Dans `js/contenu.js`, remplir `pdf: "documents/danse-des-morts.pdf"`.
Tant que `pdf` vaut `""`, le bouton affiche « Dossier PDF à venir ».

## Mettre en ligne
Déposer tout le dossier tel quel sur un hébergement statique (Netlify, GitHub Pages, OVH, o2switch…).

## Couleurs et polices
Vert #24503F, bordeaux #5A1C18, écru #F3EBD8, sable #E8DAB0. Titres : Italiana. Texte : EB Garamond (Google Fonts).
