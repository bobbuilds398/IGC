# IGC : quiz gouvernance cyber

Petit site de révision en mode quiz, pensé pour le téléphone. 155 questions à 4 propositions, avec une ou plusieurs bonnes réponses. Chaque question est accompagnée d'une explication et de la justification de chaque proposition, retenue ou écartée.

**Site :** https://bobbuilds398.github.io/IGC/

## Deux modes

- **Réviser** : 34 fiches de révision (12 « Bases de la gouvernance », 21 « Aller plus loin », 1 liste des acronymes), avec fiche précédente et suivante.
- **Se tester** : le quiz, avec un score de complétion calculé sur toutes les questions (une question est acquise quand sa dernière réponse du premier coup est juste), détaillé par catégorie et remis à zéro par le bouton « Remettre à zéro ».

Les fiches sont dans `fiches/<catégorie>--<NN>-<nom>.md` ; `tools/build.py` les convertit en HTML (module Python `markdown`).

## Catégories

| Catégorie | Contenu | Questions |
| --- | --- | --- |
| Bases de la gouvernance | Menace cyber, définitions, acteurs, référentiels, LPM, NIS2, CRA, DORA, cybergouvernance de groupe | 78 |
| Aller plus loin | Panoramas de la menace (ANSSI, ENISA, WEF), NIST CSF 2.0, modèle des trois lignes, EBIOS RM, détails de la LPM, de NIS2, du ReCyF et du CRA ; cybercriminalité en 2025 (rapport du ministère de l'Intérieur) | 51 |
| Acronymes | Les sigles de la cybergouvernance, dont COBIT et GRC | 30 |

Chaque acronyme est suivi de son développé dans sa langue d'origine, entre parenthèses (par exemple « NIS2 (Network and Information Security 2) »), sauf dans l'énoncé et les propositions quand ce développé serait la réponse. Les développés sont définis dans `data/glossaire.js`.

À l'accueil, on choisit une ou plusieurs catégories et le nombre de questions.

## Répétition des questions ratées (façon Anki)

- **Pendant une session**, une question ratée revient 3 à 5 questions plus tard, avec ses propositions remélangées, jusqu'à ce qu'elle soit réussie. La barre de progression compte les questions acquises.
- **D'une session à l'autre**, chaque question a une boîte (Leitner), gardée dans le navigateur. Réussie du premier coup, elle monte d'une boîte et revient après 1, 3, 7, 14 puis 30 jours. Ratée, elle retombe dans la première boîte. Au lancement, les questions ratées ou arrivées à échéance passent en premier, puis les nouvelles.
- Le score final compte les réussites du premier coup. Le bouton « Revoir mes erreurs » relance les questions ratées du premier coup.

## Fiabilité

Chaque question a été relue par un vérificateur indépendant, qui a contrôlé la bonne réponse, les distracteurs et les explications : voir [VERIFICATION.md](VERIFICATION.md).

## Ajouter des questions ou une catégorie

1. Déclarer la catégorie dans `data/categories.js` si elle est nouvelle.
2. Ajouter un fichier `questions/<nom>.json` au même format que les autres. `category` reprend l'id de la catégorie, et `answers` donne les index des bonnes réponses, en partant de 0.
3. Si la question utilise un nouveau sigle, l'ajouter dans `data/glossaire.js`. Champs facultatifs d'une question : `glossary` (sens propre à la question) et `no_expand` (sigles à ne pas développer dans l'énoncé et les propositions).
4. Lancer `python3 tools/build.py`. Le script contrôle le format et régénère `data/questions.js`.

Le site est statique (HTML, CSS et JS, sans dépendance). Il fonctionne aussi en ouvrant `index.html` directement.
