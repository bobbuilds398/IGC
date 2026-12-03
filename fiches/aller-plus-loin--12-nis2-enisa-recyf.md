# Appliquer NIS2 : le guide de l'ENISA et le ReCyF

**L'article 21 de NIS2 (Network and Information Security 2) fixe des objectifs. Deux documents les traduisent en mesures concrètes : le guide technique de l'ENISA (European Network and Information Security Agency) et le ReCyF (Référentiel Cyber France) de l'ANSSI (Agence nationale de la sécurité des systèmes d'information).**

## De l'objectif à la mesure

1. **Directive NIS2 (Network and Information Security 2), article 21** : objectifs de sécurité, approche « tous risques », proportionnalité.
2. **Règlement d'exécution 2024/2690** : exigences techniques directement applicables, pour les seules entités du numérique.
3. **Guide de l'ENISA (European Network and Information Security Agency)** : conseils, exemples de preuves et astuces pour chaque exigence du règlement.
4. **ReCyF (Référentiel Cyber France)** : en France, les mesures recommandées par l'ANSSI (Agence nationale de la sécurité des systèmes d'information) pour toutes les EE (entités essentielles) et EI (entités importantes).

## Le guide technique de l'ENISA (European Network and Information Security Agency)

- **Publié le 26 juin 2025** (version 1.0), il accompagne le règlement d'exécution 2024/2690. C'est une aide pratique, **pas une interprétation juridique**.
- **Entités visées** : fournisseurs DNS (Domain Name System), registres de TLD (Top-Level Domain), cloud, centres de données, CDN (Content Delivery Network), MSP (Managed Service Provider), MSSP (Managed Security Service Provider), places de marché, moteurs de recherche, réseaux sociaux, prestataires de services de confiance.
- **13 thèmes**, alignés sur l'annexe du règlement : politique de sécurité, gestion des risques, incidents, continuité et crise, chaîne d'approvisionnement, développement et maintenance, évaluation de l'efficacité, cyberhygiène et formation, cryptographie, sécurité RH (ressources humaines), contrôle d'accès, gestion des actifs, sécurité physique.
- **Chaque exigence** est suivie de trois rubriques : *Guidance* (conseils), *Examples of evidence* (exemples de preuves), *Tips* (astuces).
- **Non contraignant** : suivre le guide ne vaut pas conformité, et d'autres méthodes ou preuves restent possibles.
- **Politiques à rédiger** : une politique de sécurité des SI (systèmes d'information) « chapeau », plus 10 politiques thématiques (risques, incidents, chaîne d'approvisionnement, tests de sécurité, efficacité, cryptographie, contrôle d'accès, comptes à privilèges, manipulation des actifs, supports amovibles), revues au moins une fois par an.
- **Exemples de preuves concrètes** : PCA (plan de continuité d'activité) et PRA (plan de reprise d'activité) testés au moins une fois par an ; BIA (Business Impact Analysis) fixant le RTO (Recovery Time Objective) et le RPO (Recovery Point Objective) ; sauvegardes hors ligne avec clés de chiffrement stockées à part ; exercices annuels sur des scénarios de rançongiciel, d'hameçonnage, de fuite de données et de DoS (Denial of Service).
- **Seuils d'alerte donnés en exemple** : 3 verrouillages de compte ou plus en 15 minutes ; un trafic supérieur de plus de 50 % à la normale pendant 10 minutes.
- **Proportionnalité** : dans une petite structure, le cumul des rôles est possible ; à défaut de séparation hiérarchique, on recourt à la rotation du personnel ou à des réviseurs externes.
- **Table de correspondance** (Excel, version 1.2 de septembre 2025) avec ISO/IEC (International Organization for Standardization / International Electrotechnical Commission) 27001 et 27002, le NIST CSF 2.0 (National Institute of Standards and Technology Cybersecurity Framework), ETSI (European Telecommunications Standards Institute) EN (European Norm) 319 401 et CEN (Comité européen de normalisation) TS (Technical Specification) 18026. **Une correspondance indique un même sujet, pas une équivalence** : une certification ISO 27001 (International Organization for Standardization) ne vaut pas conformité NIS2 (Network and Information Security 2) automatique, et il faut analyser les écarts.

## Le ReCyF (Référentiel Cyber France)

- **Ce que c'est** : la liste des « mesures recommandées par l'ANSSI (Agence nationale de la sécurité des systèmes d'information) pour atteindre les objectifs de sécurité fixés par NIS 2 (Network and Information Security 2) ».
- **Calendrier** : dévoilé le **17 mars 2026** au Campus Cyber ; la version en ligne est la 2.5.
- **Statut** : **document de travail** tant que la transposition de NIS2 (Network and Information Security 2) n'est pas terminée et qu'une consultation n'a pas eu lieu.
- **20 objectifs de sécurité** :
  - gouvernance (1 à 4) : recensement des SI (systèmes d'information), cadre de gouvernance, maîtrise de l'écosystème, ressources humaines ;
  - maîtrise des SI (systèmes d'information) (5) : cartographie, MCO (maintien en condition opérationnelle) et MCS (maintien en condition de sécurité) ;
  - protection (6 à 11) : accès physiques, architecture, accès distants, codes malveillants, identités et accès, administration ;
  - défense (12 à 15) : incidents, continuité, crises cyber, exercices ;
  - objectifs réservés aux EE (entités essentielles) (16 à 20) : approche par les risques, audit, configuration, administration depuis des ressources dédiées, supervision.
- **Objectifs 1 à 15** : pour les EI (entités importantes) et les EE (entités essentielles). **Objectifs 16 à 20** : pour les EE (entités essentielles) seulement.
- **Ce qui est obligatoire** : les objectifs. Les quelque 150 MAC (moyens acceptables de conformité) sont recommandés ; une entité peut prouver sa conformité autrement, par exemple par une certification ISO/IEC 27001 (International Organization for Standardization / International Electrotechnical Commission) ou une prestation qualifiée par l'ANSSI (Agence nationale de la sécurité des systèmes d'information). La certification est un moyen possible de démontrer sa conformité, sans automatisme.
- **Comparateur** sur MesServicesCyber : il met le ReCyF (Référentiel Cyber France) en regard des normes ISO 2700X (International Organization for Standardization) et de l'annexe du règlement 2024/2690, avec des filtres par thème et par type d'entité.

## Sources

- ENISA (European Network and Information Security Agency), [NIS2 Technical Implementation Guidance](https://www.enisa.europa.eu/publications/nis2-technical-implementation-guidance) et [guide v1.0](https://www.enisa.europa.eu/sites/default/files/2025-06/ENISA_Technical_implementation_guidance_on_cybersecurity_risk_management_measures_version_1.0.pdf)
- Lab de l'ANSSI (Agence nationale de la sécurité des systèmes d'information), [ReCyF : publication du référentiel d'exigences et du comparateur](https://lab.cyber.gouv.fr/les-actualit%C3%A9s-du-lab-anssi/recyf--publication-du-r%C3%A9f%C3%A9rentiel-dexigences-et-du-comparateur/)
- ANSSI (Agence nationale de la sécurité des systèmes d'information), [NIS 2 : l'ANSSI poursuit et renforce sa dynamique d'accompagnement](https://cyber.gouv.fr/actualites/nis-2-lanssi-poursuit-et-renforce-sa-dynamique-daccompagnement/)
- ANSSI (Agence nationale de la sécurité des systèmes d'information), [Suivi des modifications ReCyF v2.4 vers v2.5](https://messervices.cyber.gouv.fr/documents-ressources/20260317_NIS_V2_Suivi%20des%20modifications%20ReCyF%20v2.4%20vers%20v2.5-vfinale.pdf)
