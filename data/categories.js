// Catégories du quiz. Pour en ajouter une : ajoute une entrée ici,
// puis un fichier questions/<nom>.json avec "category": "<id>", et lance tools/build.py.
window.QUIZ_CATEGORIES = [
  {
    id: "bases",
    title: "Bases de la gouvernance",
    description: "Menace cyber, définitions, acteurs, référentiels, LPM, NIS2, CRA, DORA"
  },
  {
    id: "aller-plus-loin",
    title: "Aller plus loin",
    description: "Panoramas de la menace, NIST CSF 2.0, trois lignes, EBIOS RM, détails de la LPM, de NIS2, du ReCyF et du CRA"
  },
  {
    id: "acronymes",
    title: "Acronymes",
    description: "Les sigles de la cybergouvernance : OIV, PASSI, TLPT, SBOM…"
  }
];
