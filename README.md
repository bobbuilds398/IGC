# IGC : quiz gouvernance cyber

Petit site de révision en mode quiz, pensé pour le téléphone. 116 questions au format de l'exercice corrigé du cours (4 propositions, une ou plusieurs bonnes réponses), chacune avec une explication et la justification de chaque proposition retenue ou écartée.

**Site :** https://bobbuilds398.github.io/IGC/

## Catégories

| Catégorie | Contenu | Questions |
| --- | --- | --- |
| Slides et vidéo | Modules 1, 2 et 3 du cours, vidéo DORA | 60 |
| Aller plus loin | Fiches « pour aller plus loin » (ANSSI, ENISA, WEF, NIST CSF 2.0, IIA, EBIOS RM, LPM, NIS2, ReCyF, CRA) | 36 |
| Acronymes | Les 68 sigles du cours | 20 |

On choisit une ou plusieurs catégories et le nombre de questions à l'accueil. À la fin, le bouton « Revoir mes erreurs » relance uniquement les questions ratées.

## Fiabilité

Chaque lot a été relu question par question par un vérificateur indépendant contre la source citée : voir [VERIFICATION.md](VERIFICATION.md). Les numéros de diapo renvoient aux pages des PDF du cours. Écarts connus entre supports et textes officiels, signalés dans les explications : la vidéo date DORA de janvier 2024 (il s'applique depuis le 17/01/2025), la diapo des articles DORA reprend la numérotation de la proposition de 2020, et la slide CRA sur les informations inexactes indique 10 M€ / 2 % (le texte dit 5 M€ / 1 %).

## Ajouter des questions ou une catégorie

1. Déclarer la catégorie dans `data/categories.js` (si elle est nouvelle).
2. Ajouter un fichier `questions/<nom>.json` au même format que les autres (`category` = l'id de la catégorie, `answers` = index à partir de 0).
3. Lancer `python3 tools/build.py`, qui contrôle le format et régénère `data/questions.js`.

Le site est statique (HTML, CSS, JS sans dépendance) : il fonctionne aussi en ouvrant `index.html` directement.
