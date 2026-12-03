# Le sabotage étatique

**En octobre 2026, des acteurs iraniens liés au CGRI (Corps des gardiens de la révolution islamique) ont saboté les contrôleurs de froid d'environ 700 supermarchés en France.** Référence : rapport CERTFR-2026-CTI-009 du CERT-FR (Computer Emergency Response Team France), publié le 9 novembre 2026.

## Les faits

- **Attribution** : le C4 (Centre de coordination des crises cyber), qui réunit l'ANSSI (Agence nationale de la sécurité des systèmes d'information), le COMCYBER (Commandement de la cyberdéfense), la DGA (Direction générale de l'armement), la DGSE (Direction générale de la sécurité extérieure) et la DGSI (Direction générale de la sécurité intérieure), attribue ces attaques au Centre électronique et cyber du **CGRI (Corps des gardiens de la révolution islamique)**, les Gardiens de la révolution iraniens.
- **Octobre 2026** : l'unité Shahid Kaveh compromet les contrôleurs de froid d'environ 700 supermarchés. Bilan : pertes de marchandises et au moins 15 départs de feu. De petites centrales hydroélectriques sont aussi ciblées.
- **Techniques** : recherche massive d'automates industriels exposés sur Internet (protocole Modbus), avec des scripts visant les équipements Schneider, Siemens et Rockwell.
- **Antécédents** : Charlie Hebdo (2020, 2023) et bornes d'affichage piratées pendant les JO (Jeux olympiques) 2024 pour diffuser des photomontages de propagande. Ces attaques sont attribuées à une autre unité, Shahid Shoostari (Emennet Pasargad).

## La façade hacktiviste

Les attaques sont revendiquées sous des noms de groupes « hacktivistes », comme CyberAv3ngers ou Soldiers of Solomon. Un État se cache ainsi derrière un faux groupe de militants : le but est de masquer l'origine étatique et de brouiller l'attribution.

## La leçon de gouvernance

- Des équipements industriels exposés sur Internet sans protection deviennent une cible de **sabotage** à portée géopolitique.
- Le risque cyber touche le monde physique : chaîne du froid, sécurité incendie, énergie.
- L'inventaire des actifs exposés et la sécurité des systèmes industriels, dits OT (Operational Technology), relèvent donc de la gouvernance et doivent être traités comme un risque métier, pas seulement comme un sujet technique.

## Sources

- CERT-FR (Computer Emergency Response Team France), [CERTFR-2026-CTI-009](https://www.cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-009/)
