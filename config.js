// ===================================================================
//  TOUTES LES INFOS DU SITE SONT ICI. Pas besoin de toucher au reste.
// ===================================================================
const SITE = {
  nom: "AGIE nature",
  slogan: "Aménagement paysager et entretien",
  public: "Particuliers et entreprises",
  adresse: "28 rue des Vendéens, 85590 Saint-Malô-du-Bois",
  horaires: "Du lundi au vendredi, de 8h à 18h",
  siret: "791 857 451 00011",
  logo: "photos/logo.png",
  banniere: "photos/piscine-apres-2.jpg",
  camion: "photos/camion.jpg",

  // Les deux activités et leur contact
  poles: [
    {
      titre: "Maçonnerie paysagère et aménagement",
      contact: "Nathan Graton",
      telephone: "+33783447032", affichage: "07 83 44 70 32",
      email: "nathan.agienature@hotmail.com",
      prestations: ["Terrasses, allées, murets", "Béton désactivé, balayé, poreux",
        "Pose de clôtures (béton, alu, bois)", "Réalisation de gazon naturel",
        "Pose de gazon synthétique", "Réalisation de massifs", "Bacs et bordures Corten sur mesure"],
    },
    {
      titre: "Entretien d'espaces verts, parcs et jardins",
      contact: "Guillaume Bouchet",
      telephone: "+33618922761", affichage: "06 18 92 27 61",
      email: "bouchetgui@orange.fr",
      prestations: ["Taille de haies, d'arbres, de fruitiers, d'arbustes", "Tonte",
        "Débroussaillage", "Entretien des massifs", "Restauration de berges (étangs, rivières)",
        "Pose de clôtures agricoles", "Plantations"],
    },
  ],

  // Réseaux : coller le lien complet, ou laisser "" pour masquer le bouton
  instagram: "https://instagram.com/agienature/",
  facebook: "https://www.facebook.com/61593218567753",
  tiktok: "",
  avisGoogle: "",
};

// Les chantiers de la galerie sont dans data/chantiers.json (modifiables via Pages CMS).
