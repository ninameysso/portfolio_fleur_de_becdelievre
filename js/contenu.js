/* =====================================================================
   CONTENU DU SITE — c'est le seul fichier à modifier pour changer les textes.
   ---------------------------------------------------------------------
   • Remplacez les « Lorem ipsum » par les vrais textes, entre guillemets.
   • Pour une apostrophe dans un texte, utilisez ’ (apostrophe typographique)
     ou écrivez \' .
   • pdf : chemin ou lien vers le dossier PDF (ex. "documents/danse-des-morts.pdf"
     ou "https://…"). Laissez "" tant qu'il n'y a pas de PDF : le bouton
     s'affiche alors comme « Dossier PDF à venir ».
   • fiche : chaque ligne est ["Intitulé", "valeur"] ; pour plusieurs lignes,
     mettez une liste : ["Missions", ["ligne 1", "ligne 2"]].
   • couleur : "vert" ou "bordeaux" (alternance comme dans le modèle).
   ===================================================================== */

const LOREM_COURT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.";
const LOREM_1 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi.";
const LOREM_2 = "Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor.";
const LOREM_CITATION = "Lorem ipsum dolor sit amet, consectetur adipiscing.";

const SITE = {
  nom: "Fleur de Becdelièvre",
  surtitre: "Portfolio",
  metier: "Metteure en scène et assistante metteur en scène",
  photoAccueil: "images/accueil-page-de-garde.jpg",
  cv: "documents/CV-Fleur-de-Becdelievre.pdf", // laissez "" pour masquer le bouton CV
  contact: "f.debecdelievre86@gmail.com" // ex. "fleur@exemple.fr" — laissez "" pour ne rien afficher
};

const PROJETS = [
  {
    id: "atelier-dramaturgique",
    numero: "I",
    titre: "Atelier Dramaturgique",
    couleur: "vert",
    sousTitre: "Université Paris 8",
    accroche: LOREM_COURT,          // petit texte qui apparaît au survol sur l'accueil
    texte: [LOREM_1, LOREM_2],      // paragraphes de la page projet
    citation: LOREM_CITATION,
    fiche: [
      ["Rôle", "Metteure en scène, dramaturge et scénographe"],
      ["Cadre", "Atelier dramaturgie, Université Paris 8 (Musicologie)"],
      ["Direction pédagogique", "Carmelo Agnello"],
      ["Spectacles", ["Récits en scène : les dessous de la parole (2023)", "Des mots, des voix… (juin 2024)", "Corps à cœurs (juin 2026)"]],
      ["Années", "2023 – 2026"]
    ],
    pdf: null,                      // null = pas de bouton PDF pour ce projet
    imageAccueil: "images/atelier-repetition.jpg",
    images: [
      ["images/atelier-repetition.jpg", "En répétition"],
      ["images/atelier-des-mots-des-voix.jpg", "Des mots, des voix…, affiche, juin 2024"],
      ["images/atelier-corps-a-coeurs.jpg", "Corps à cœurs, affiche, juin 2026"]
    ]
  },
  {
    id: "la-danse-des-morts",
    numero: "II",
    titre: "La Danse des morts",
    couleur: "bordeaux",
    sousTitre: "Arthur Honegger",
    accroche: LOREM_COURT,
    texte: [LOREM_1, LOREM_2],
    citation: LOREM_CITATION,
    fiche: [
      ["Œuvre", "La Danse des morts, H. 131 : II. Danse des morts"],
      ["Compositeur", "Arthur Honegger"],
      ["Format", "À compléter"],
      ["Rôle", "À compléter"],
      ["Année", "À compléter"]
    ],
    pdf: "",                        // ← mettre ici le lien du PDF
    imageAccueil: "images/danse-des-morts-1.jpg",
    images: [
      ["images/danse-des-morts-1.jpg", "Gravure, « Der König »"],
      ["images/danse-des-morts-2.jpg", "Gravure, danse macabre"]
    ]
  },
  {
    id: "elisir-d-amore",
    numero: "III",
    titre: "L’Elisir d’Amore",
    couleur: "vert",
    sousTitre: "Gaetano Donizetti",
    accroche: LOREM_COURT,
    texte: [LOREM_1, LOREM_2],
    citation: LOREM_CITATION,
    fiche: [
      ["Œuvre", "L’Elisir d’Amore, Donizetti"],
      ["Format", "À compléter"],
      ["Rôle", "À compléter"],
      ["Année", "À compléter"]
    ],
    pdf: "",                        // ← mettre ici le lien du PDF
    imageAccueil: "images/elisir-1.jpg",
    images: [
      ["images/elisir-1.jpg", "Référence picturale"],
      ["images/elisir-2.jpg", "Référence picturale, personnages"],
      ["images/elisir-3.jpg", "Scène comique, les escaliers du proscenium divergent"]
    ]
  },
  {
    id: "don-giovanni",
    numero: "IV",
    titre: "Don Giovanni",
    couleur: "bordeaux",
    sousTitre: "Wolfgang Amadeus Mozart",
    accroche: LOREM_COURT,
    texte: [LOREM_1, LOREM_2],
    citation: LOREM_CITATION,
    fiche: [
      ["Œuvre", "Don Giovanni, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Festival des Soirées Lyriques de Sanxay"],
      ["Dates", "Novembre 2022 – août 2023"]
    ],
    pdf: null,
    imageAccueil: "images/don-giovanni-spectacle-1.jpg",
    images: [
      ["images/don-giovanni-travail-1.jpg", "En travail"],
      ["images/don-giovanni-spectacle-1.jpg", "Spectacle"],
      ["images/don-giovanni-spectacle-2.jpg", "Spectacle, vue d’ensemble du plateau"],
      ["images/don-giovanni-spectacle-3.jpg", "Spectacle"]
    ]
  },
  {
    id: "enlevement-au-serail",
    numero: "V",
    titre: "L’Enlèvement au Sérail",
    couleur: "vert",
    sousTitre: "Wolfgang Amadeus Mozart",
    accroche: LOREM_COURT,
    texte: [LOREM_1, LOREM_2],
    citation: LOREM_CITATION,
    fiche: [
      ["Œuvre", "Die Entführung aus dem Serail, W. A. Mozart"],
      ["Rôle", "Assistante metteur en scène"],
      ["Mise en scène", "Jean-Christophe Mast"],
      ["Lieu", "Opéra de Saint-Étienne"],
      ["Dates", "Janvier – juin 2025"]
    ],
    pdf: null,
    imageAccueil: "images/enlevement-1.jpg",
    images: [
      ["images/enlevement-1.jpg", "Spectacle"],
      ["images/enlevement-2.jpg", "Spectacle, rideau"]
    ]
  }
];
