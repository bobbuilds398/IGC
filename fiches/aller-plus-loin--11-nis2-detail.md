# NIS2 en détail

**NIS2 (Network and Information Security 2), directive européenne 2022/2555, couvre 18 secteurs et rend la direction responsable de la cybersécurité, avec des amendes jusqu'à 10 M€ ou 2 % du CA (chiffre d'affaires) mondial.** Adoptée le 14 décembre 2022, en vigueur depuis le 16 janvier 2023, elle abroge la première directive NIS (Network and Information Security).

## Qui est concerné (articles 2 et 3)

- **Règle de taille** : les entités moyennes et grandes d'un des 18 secteurs. En France : au moins 50 salariés, ou un CA (chiffre d'affaires) et un bilan supérieurs à 10 M€.
- **Quelle que soit la taille** : opérateurs de communications électroniques, prestataires de services de confiance, registres de TLD (Top-Level Domain) et fournisseurs DNS (Domain Name System), administrations centrales, entités critiques au sens de la directive REC (résilience des entités critiques). Par exemple, une PME (petite et moyenne entreprise) de 30 salariés qui gère un registre de TLD (Top-Level Domain) est soumise à NIS2 (Network and Information Security 2), comme entité essentielle.
- **Annexe I, 11 secteurs hautement critiques** : énergie, transports, banque, infrastructures des marchés financiers, santé, eau potable, eaux usées, infrastructures numériques, gestion des services TIC (technologies de l'information et de la communication) entre entreprises, administration publique, espace.
- **Annexe II, 7 secteurs critiques** : services postaux, déchets, produits chimiques, alimentation, fabrication, fournisseurs numériques (places de marché, moteurs de recherche, réseaux sociaux), recherche.
- **France** : ajout des communes de plus de 30 000 habitants et de la facturation électronique. On passe d'environ 600 entités sous la première directive NIS (Network and Information Security) à plus de 15 000.

## Entités essentielles et importantes

|  | Entités essentielles (EE) | Entités importantes (EI) |
| --- | --- | --- |
| Qui | Grandes entités de l'annexe I, registres de TLD (Top-Level Domain) et fournisseurs DNS (Domain Name System), prestataires de confiance qualifiés, entités critiques… | Toutes les autres entités des annexes I et II |
| Supervision | **Ex ante** : contrôle continu, audits réguliers (art. 32) | **Ex post** : sur indices de manquement (art. 33) |
| Mesures extrêmes | Suspension de certification, interdiction temporaire de diriger | Non prévues |
| Amende maximale | **10 M€ ou 2 %** du CA (chiffre d'affaires) mondial, le plus élevé des deux | **7 M€ ou 1,4 %**, le plus élevé des deux |

Exemple de calcul : pour une EE (entité essentielle) qui réalise 800 M€ de CA (chiffre d'affaires) mondial, 2 % donnent 16 M€, ce qui dépasse 10 M€. Le plafond est donc de 16 M€.

## Responsabilité de la direction (article 20)

- Les organes de direction **approuvent** les mesures de l'article 21, **supervisent** leur mise en œuvre et **peuvent être tenus responsables** des manquements.
- Ils doivent **suivre une formation**.
- Pour une EE (entité essentielle), le dirigeant peut être **personnellement responsable** et frappé d'une interdiction temporaire de diriger (art. 32).

## Les 10 mesures minimales (article 21)

L'approche est « tous risques », avec des mesures proportionnées à l'exposition et à la taille :

1. politiques d'analyse des risques et de sécurité des SI (systèmes d'information) ;
2. gestion des incidents ;
3. continuité d'activité (sauvegardes, reprise, gestion de crise) ;
4. sécurité de la **chaîne d'approvisionnement** ;
5. sécurité de l'acquisition, du développement et de la maintenance, dont la gestion des vulnérabilités ;
6. évaluation de l'efficacité des mesures ;
7. cyberhygiène et formation ;
8. cryptographie et chiffrement ;
9. sécurité RH (ressources humaines), contrôle d'accès, gestion des actifs ;
10. **MFA** (Multi-Factor Authentication), communications sécurisées et d'urgence.

## Notification des incidents (article 23)

| Étape | Délai | Contenu |
| --- | --- | --- |
| Alerte précoce | **24 h** après la prise de connaissance | Soupçon d'acte malveillant, impact transfrontière possible |
| Notification | **72 h** | Évaluation initiale de la gravité, indicateurs de compromission |
| Rapport intermédiaire | Sur demande | État d'avancement |
| Rapport final | **1 mois** après la notification | Cause profonde, mesures, impact transfrontière |

Un incident est « important » s'il cause une perturbation grave des services ou une perte financière, ou s'il cause des dommages considérables à des tiers.

## Le règlement d'exécution 2024/2690

- Adopté le 17 octobre 2024, il est **directement applicable**. Il vise **11 types de fournisseurs numériques** : DNS (Domain Name System), TLD (Top-Level Domain), cloud, centres de données, CDN (Content Delivery Network), MSP (Managed Service Provider), MSSP (Managed Security Service Provider), places de marché, moteurs de recherche, réseaux sociaux, prestataires de confiance.
- Son annexe détaille les exigences techniques en **13 thèmes**, reliés à l'article 21.
- **Incident important** si un seul critère est atteint, par exemple : perte financière supérieure à **500 000 € ou 5 % du CA (chiffre d'affaires)**, le plus faible des deux ; vol de secrets d'affaires ; décès. Pour le cloud : indisponibilité totale de plus de **30 minutes**.
- Exemple : un fournisseur cloud qui réalise 4 M€ de CA (chiffre d'affaires) a un seuil de 200 000 € (5 % de 4 M€, plus faible que 500 000 €). Une perte de 300 000 € rend donc l'incident important.

## La transposition en France (au 3 décembre 2026)

- Le projet de loi « Résilience » transpose à la fois la directive **REC** (résilience des entités critiques), **NIS2** (Network and Information Security 2) et le volet directive de **DORA** (Digital Operational Resilience Act). Il a été déposé au Sénat le 15 octobre 2024 et adopté par le Sénat en mars 2025.
- Il a été adopté par l'Assemblée nationale le **17 novembre 2026** (464 voix contre 64), puis renvoyé au Sénat le 24 novembre 2026. **Il n'est pas encore promulgué.** Restent ensuite les décrets et la stratégie de contrôle de l'ANSSI (Agence nationale de la sécurité des systèmes d'information).
- Ajouts français : guichet unique de déclaration pour l'ANSSI (Agence nationale de la sécurité des systèmes d'information), la CNIL (Commission nationale de l'informatique et des libertés), l'ACPR (Autorité de contrôle prudentiel et de résolution) et l'AMF (Autorité des marchés financiers) ; prise en compte des risques non techniques (portes dérobées, influence d'un État tiers) ; recours prioritaire aux prestataires qualifiés par l'ANSSI (Agence nationale de la sécurité des systèmes d'information).
- L'État et les collectivités sont exonérés d'amende. Objectif : conformité de toutes les entités **fin 2028**.
- En Europe, 24 États sur 27 ont transposé. En juillet 2026, la Commission a saisi la CJUE (Cour de justice de l'Union européenne) contre la France, l'Irlande, l'Espagne et les Pays-Bas pour défaut de transposition.

## Sources

- [Directive (UE) 2022/2555](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng), lue article par article sur [Springlex](https://www.springlex.eu/en/packages/nis2/nis2-directive/article-23/)
- Commission européenne, [règlement d'exécution 2024/2690](https://digital-strategy.ec.europa.eu/fr/library/nis2-commission-implementing-regulation-critical-entities-and-networks) et [article 3 sur Springlex](https://www.springlex.eu/fr/packages/nis2/cmsi-regulation/article-3/)
- ECSO (European Cyber Security Organisation), [NIS2 Transposition Tracker](https://ecs-org.eu/nis2-tracker/)
- Sénat, [projet de loi n° 189 (2026-2027)](https://www.senat.fr/leg/pjl26-189.pdf) ; [Leto](https://www.leto.legal/news/nis-2-loi-resilience-adoptee-assemblee-464-voix-17-novembre-2026) ; [Next](https://next.ink/268104/derniere-ligne-droite-pour-le-pjl-resilience-qui-passe-le-vote-solennel-a-lassemblee/) ; [Journal du Net](https://www.journaldunet.com/cybersecurite/1557881-nis2-l-assemblee-adopte-enfin-la-transposition-et-la-reecrit-contre-l-avis-du-gouvernement/)
- Commission européenne, [saisine de la Cour de justice contre l'Irlande, l'Espagne, la France et les Pays-Bas](https://digital-strategy.ec.europa.eu/nl/news/commission-refers-ireland-spain-france-and-netherlands-court-justice-failing-transpose-rules)
