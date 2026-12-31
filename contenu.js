/* =====================================================================
   LE SEUL FICHIER À MODIFIER POUR CHANGER LES TEXTES, IMAGES ET LIENS

   - Les textes se changent entre les guillemets "..."
   - Les images se déposent dans le dossier "images", puis on écrit
     leur nom ici. Tant qu'une image manque, un cadre gris affiche
     le nom du fichier attendu.
   - Pour ajouter une offre ou une diapo : copier un bloc { ... },
   - Pour en enlever une : supprimer son bloc { ... },
   ===================================================================== */

const CONTENU = {

  /* ---------- COULEURS ---------- */
  couleurs: {
    principale: "#ff6b2c",   // étiquettes, bouton Réserver
    secondaire: "#c9e265",   // bouton Devis
    menu:       "#1e2a25",   // fond du menu et du pied de page
  },

  /* ---------- IDENTITÉ ET CONTACT ---------- */
  nom:       "Paintball de la Maugerais",
  logo:      "images/logo.png",           // carré, environ 300 x 300
  adresse:   "Adresse, code postal, ville",
  telephone: "00 00 00 00 00",
  email:     "contact@exemple.fr",

  /* ---------- BOUTONS EN HAUT À DROITE ---------- */
  boutonDevis:    { texte: "Devis",    lien: "#contact" },
  boutonReserver: { texte: "Réserver", lien: "#contact" },

  /* ---------- MENU ----------
     "sousMenu" est facultatif : il crée un menu déroulant. */
  menu: [
    { texte: "Le parc", lien: "index.html#accueil" },
    { texte: "Offres & tarifs", lien: "index.html#offres", sousMenu: [
      { texte: "100 billes", lien: "index.html#offres" },
      { texte: "200 billes", lien: "index.html#offres" },
      { texte: "300 billes", lien: "index.html#offres" },
      { texte: "500 billes", lien: "index.html#offres" },
    ]},
    { texte: "Terrains & scénarios", lien: "terrains.html" },
    { texte: "Avis",            lien: "#" },
    { texte: "Contact & accès", lien: "#contact" },
  ],

  /* ---------- RÉSEAUX SOCIAUX ----------
     Laisser "" pour cacher l'icône. */
  facebook:  "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",

  /* ---------- GRAND BANDEAU QUI DÉFILE ----------
     Images larges, environ 1920 x 600 */
  secondesParDiapo: 6,
  diapos: [
    { image: "images/accueil-1.jpg", titre: "Paintball de la Maugerais",
      texte: "Entre amis, en famille ou en groupe, venez jouer.",
      bouton: "Voir les offres", lien: "index.html#offres" },
    { image: "images/accueil-2.jpg", titre: "Des formules dès 20 €",
      texte: "De 100 à 500 billes, choisissez la vôtre.",
      bouton: "Voir les tarifs", lien: "index.html#offres" },
    { image: "images/accueil-3.jpg", titre: "EVG & EVJF",
      texte: "Fêtez la fin du célibat sur le terrain.",
      bouton: "Voir les packs", lien: "index.html#evenements" },
  ],

  /* ---------- FORMULES (nombre de billes) ----------
     Photos des lanceurs : environ 800 x 600
     Le prix est toujours affiché en haut à droite de la photo.
     Au passage de la souris : niveau, texte, duree et avance
     (et tout le temps sur téléphone).
     Une info laissée vide ("") est cachée. */
  titreOffres: "Offres & tarifs",
  offres: [
    { titre: "100 billes", prix: "20 €", image: "images/lanceur-100.jpg",
      niveau: "Découverte", texte: "Ça pique un peu.",
      duree: "45 min", avance: "30 min", lien: "#contact" },
    { titre: "200 billes", prix: "25 €", image: "images/lanceur-200.jpg",
      niveau: "Intermédiaire", texte: "Rate, recommence.",
      duree: "1 h 30", avance: "30 min", lien: "#contact" },
    { titre: "300 billes", prix: "30 €", image: "images/lanceur-300.jpg",
      niveau: "Pro", texte: "Tes potes vont courir.",
      duree: "2 h", avance: "30 min", lien: "#contact" },
    { titre: "500 billes", prix: "40 €", image: "images/lanceur-500.jpg",
      niveau: "Ultra pro", texte: "Viser ? Pas besoin.",
      duree: "2 h 30", avance: "30 min", lien: "#contact" },
  ],

  /* ---------- CARTE ----------
     Mettre l'adresse complète, ou des coordonnées GPS : "47.0000, -1.0000" */
  titreCarte:   "Où nous trouver",
  adresseCarte: "",

  /* ---------- LES DEUX BLOCS SOUS LA CARTE ----------
     Photos environ 1200 x 700. Le bouton fait une des deux choses :
     - "suite" : il affiche ce texte en dessous
     - "lien"  : il ouvre cette page */
  evenements: [
    { image: "images/evg-evjf.jpg", titre: "EVG & EVJF",
      texte: "Nous proposons des packs pour les enterrements de vie de garçon et de jeune fille. Réunissez la bande, on s'occupe du terrain et de l'équipement.",
      bouton: "En savoir plus",
      suite: "Le détail des packs arrive bientôt. En attendant, contactez-nous pour organiser votre journée." },
    { image: "images/terrains-scenarios.jpg", titre: "Terrains & scénarios",
      texte: "Découvrez nos terrains et nos différents modes de jeu, et choisissez votre prochain champ de bataille.",
      bouton: "En savoir plus",
      lien: "terrains.html" },
  ],

  /* ---------- PAGE TERRAINS & SCÉNARIOS ----------
     Photos environ 1200 x 700. La photo passe à gauche puis à droite,
     automatiquement. Une info laissée vide ("") est cachée. */
  titreTerrains: "Terrains & scénarios",
  texteTerrains: "Une phrase qui présente vos terrains.",
  terrains: [
    { image: "images/terrain-1.jpg", nom: "Nom du terrain 1",
      texte: "Un texte qui décrit le terrain : à quoi il ressemble, son ambiance et la façon dont on y joue.",
      style: "À compléter", joueurs: "00 à 00", obstacles: "À compléter" },
    { image: "images/terrain-2.jpg", nom: "Nom du terrain 2",
      texte: "Un texte qui décrit le terrain : à quoi il ressemble, son ambiance et la façon dont on y joue.",
      style: "À compléter", joueurs: "00 à 00", obstacles: "À compléter" },
    { image: "images/terrain-3.jpg", nom: "Nom du terrain 3",
      texte: "Un texte qui décrit le terrain : à quoi il ressemble, son ambiance et la façon dont on y joue.",
      style: "À compléter", joueurs: "00 à 00", obstacles: "À compléter" },
  ],
  titreScenarios: "Les scénarios",
  scenarios: [
    { nom: "Élimination",        texte: "La dernière équipe debout gagne." },
    { nom: "Capture du drapeau", texte: "Prenez le drapeau adverse et ramenez-le." },
    { nom: "Attaque et défense", texte: "Une équipe tient la base, l'autre l'attaque." },
    { nom: "Protéger le VIP",    texte: "Escortez un joueur sans qu'il soit touché." },
  ],
};
