# CRA

**Le CRA (Cyber Resilience Act) est la première législation de l'UE (Union Européenne) qui impose des exigences de cybersécurité aux produits comportant des éléments numériques, sur tout leur cycle de vie.** Formule clé : « NIS2 (Network and Information Security 2) régit l'entité, le CRA (Cyber Resilience Act) régit le produit ». Leurs obligations se cumulent sans s'annuler.

## Objet

Renforcer la sécurité des produits connectés (matériels et logiciels) mis sur le marché européen. Le CRA (Cyber Resilience Act) est un règlement, le règlement 2024/2847 : il s'applique directement et uniformément dans toute l'UE (Union Européenne), contrairement à NIS2 (Network and Information Security 2), qui est une directive.

## Périmètre : les opérateurs économiques

Le rôle s'apprécie produit par produit, et une organisation peut en cumuler plusieurs. Certains produits sont exclus parce qu'ils relèvent déjà de règles sectorielles (dispositifs médicaux, véhicules, aviation, par exemple).

| Rôle | Définition courte (art. 3) |
| --- | --- |
| Fabricant (point 13) | Développe ou fait fabriquer un produit et le commercialise sous son nom ou sa marque. Rôle central, obligations les plus étendues |
| Intendant de logiciels ouverts (point 14) | Soutient durablement des logiciels libres destinés à un usage commercial |
| Mandataire (point 15) | Établi dans l'UE (Union Européenne), agit pour le compte du fabricant en vertu d'un mandat écrit |
| Importateur (point 16) | Établi dans l'UE (Union Européenne), met sur le marché un produit portant la marque d'une personne établie hors de l'UE (Union Européenne) |
| Distributeur (point 17) | Met le produit à disposition sur le marché sans en modifier les propriétés |

**Quel est mon rôle ?** Première question : je développe et je vends sous ma marque ? Je suis fabricant. Sinon, deuxième question : je suis établi dans l'UE (Union Européenne) et je vends un produit d'une marque établie hors de l'UE (Union Européenne) ? Je suis importateur. Sinon, troisième question : je mets le produit à disposition sans le modifier ? Je suis distributeur.

**Requalification** : un importateur ou un distributeur qui vend un produit sous sa propre marque, ou qui le modifie substantiellement, devient fabricant (art. 21 et 22). Par exemple, un distributeur qui vend sous sa marque un routeur fabriqué en Asie est considéré comme fabricant.

## Obligations clés

1. **Exigences essentielles de cybersécurité (annexe I, partie I)** : sécurité dès la conception, mise sur le marché sans vulnérabilité exploitable connue, configuration sécurisée par défaut, mises à jour de sécurité, contrôle d'accès, confidentialité et intégrité des données, minimisation des données, disponibilité, réduction de la surface d'attaque, journalisation, suppression sécurisée des données.
2. **Gestion des vulnérabilités (annexe I, partie II)** : SBOM (Software Bill Of Materials), c'est-à-dire la liste des composants logiciels du produit ; correction selon les risques ; tests réguliers ; politique CVD (Coordinated Vulnerability Disclosure) ; mises à jour de sécurité gratuites, rapides et distribuées de façon sécurisée.
3. **Obligations du fabricant (art. 13)** : évaluation documentée des risques ; diligence sur les composants tiers et open source ; période d'assistance d'**au moins 5 ans** (sauf durée d'utilisation prévue plus courte) ; chaque mise à jour de sécurité reste disponible **au moins 10 ans** ou pendant le reste de la période d'assistance si elle est plus longue ; documentation technique, évaluation de la conformité, déclaration UE (Union Européenne) de conformité et **marquage CE (Conformité Européenne)** ; date de fin de la période d'assistance indiquée au moment de l'achat.
4. **Signalement (art. 14)** des vulnérabilités activement exploitées et des incidents graves, au CSIRT (Computer Security Incident Response Team) désigné comme coordinateur et à l'ENISA (European Network and Information Security Agency), par une plateforme unique : alerte précoce sous **24 h**, notification sous **72 h**, rapport final sous 14 jours après la mise à disposition d'un correctif (vulnérabilité) ou sous un mois (incident). Les utilisateurs sont informés.
5. **Importateur et distributeur (art. 19 et 20)** : vérifier la conformité et le marquage CE (Conformité Européenne), informer le fabricant des vulnérabilités. L'importateur conserve la déclaration UE (Union Européenne) de conformité pendant 10 ans.

## Sanctions (art. 64)

Le plafond retenu est le montant le plus élevé des deux.

| Manquement | Plafond |
| --- | --- |
| Exigences essentielles (annexe I) et obligations des art. 13 et 14 | 15 M€ ou 2,5 % du CA (Chiffre d'Affaires) annuel mondial |
| Autres obligations | 10 M€ ou 2 % du CA (Chiffre d'Affaires) annuel mondial |
| Informations inexactes, incomplètes ou trompeuses fournies aux autorités | 5 M€ ou 1 % du CA (Chiffre d'Affaires) annuel mondial |

## Dates

| Date | Étape |
| --- | --- |
| 23/10/2024 | Adoption (signature du règlement) |
| 20/11/2024 | Publication au JOUE (Journal Officiel de l'Union Européenne) |
| 10/12/2024 | Entrée en vigueur |
| 03/04/2025 | Acceptation de la demande de normalisation par l'ETSI (European Telecommunications Standards Institute), le CEN (Comité Européen de Normalisation) et le CENELEC (Comité Européen de Normalisation ÉLECtrotechnique) |
| 2025 | Guide technique TR-03183 du BSI (Bundesamt für Sicherheit in der Informationstechnik), qui précise notamment les exigences sur le SBOM (Software Bill Of Materials) |
| 11/06/2026 | Application des règles sur la notification des organismes d'évaluation de la conformité |
| 11/09/2026 | Application des obligations de signalement |
| 11/12/2027 | Application complète : mise en conformité obligatoire |

## Autorités

Autorités de surveillance du marché, organismes notifiés, ENISA (European Network and Information Security Agency), CSIRT (Computer Security Incident Response Team) coordinateur.

## Impacts dans l'entreprise

- **Gouvernance** : cartographie des produits et des rôles, budget.
- **R&D (Recherche et Développement)** : sécurité dès la conception, SBOM (Software Bill Of Materials).
- **PSIRT (Product Security Incident Response Team)** : politique CVD (Coordinated Vulnerability Disclosure), signalement sous 24 h et 72 h.
- **Achats** : diligence sur les composants.
- **Qualité et juridique** : marquage CE (Conformité Européenne), conservation de la documentation pendant 10 ans.
- **Ventes** : affichage de la date de fin d'assistance.
