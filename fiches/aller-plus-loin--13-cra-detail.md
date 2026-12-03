# Le CRA en détail

**Le CRA (Cyber Resilience Act) impose la cybersécurité à tout produit numérique vendu dans l'UE (Union européenne) : sécurité dès la conception, 5 ans de support minimum, signalement des failles exploitées sous 24 h.** C'est le règlement (UE) 2024/2847 du 23 octobre 2024, en vigueur depuis le 10 décembre 2024 et directement applicable.

## Champ d'application

- **Produits visés** : tout « produit comportant des éléments numériques », logiciel ou matériel, qui se connecte à un appareil ou à un réseau. Le traitement de données à distance indispensable au produit est inclus : le cloud « compagnon » d'un objet connecté est donc couvert.
- **Exclusions** : dispositifs médicaux, véhicules, aéronautique, équipements marins (déjà couverts par d'autres textes), pièces détachées identiques, produits développés exclusivement pour la défense ou la sécurité nationale.
- **Fabricant** : celui qui commercialise le produit sous son nom, **à titre payant ou gratuit**.
- **Différence avec NIS2 (Network and Information Security 2)** : le CRA (Cyber Resilience Act) vise les produits et leurs fabricants, NIS2 (Network and Information Security 2) vise les entités qui exploitent des services essentiels ou importants.

## Obligations du fabricant (article 13)

| Obligation | Règle |
| --- | --- |
| Conception | Respecter les exigences essentielles de l'annexe I |
| Analyse de risques | Documentée et mise à jour pendant tout le support |
| Composants tiers, y compris libres | Diligence raisonnable ; signaler au mainteneur toute faille trouvée |
| Période de support | **Au moins 5 ans**, sauf durée d'utilisation prévue plus courte |
| Mises à jour de sécurité | Gratuites ; chacune reste disponible **10 ans** |
| Avant la vente | Documentation technique, évaluation de conformité, déclaration UE (Union européenne) de conformité, **marquage CE (Conformité européenne)** |
| Conservation | Documentation gardée **10 ans**, ou pendant toute la durée du support si elle est plus longue |
| Fin du support | Date (mois et année) indiquée clairement **au moment de l'achat** |
| SBOM (Software Bill of Materials) | À tenir et à fournir aux autorités sur demande, sans obligation de publication |

## Signalement (article 14)

Le fabricant signale au CSIRT (Computer Security Incident Response Team) coordinateur **et** à l'ENISA (European Network and Information Security Agency), en même temps, via une plateforme unique.

| Étape | Vulnérabilité activement exploitée | Incident grave |
| --- | --- | --- |
| Alerte précoce | **24 h** | **24 h** |
| Notification | **72 h** | **72 h** |
| Rapport final | **14 jours après la mise à disposition du correctif** | **1 mois après la notification** |

- Attention au point de départ : les 14 jours courent à partir du correctif, pas de la découverte. Exemple : une vulnérabilité activement exploitée est découverte un lundi et le correctif sort dix jours plus tard. L'alerte précoce est due sous 24 h et la notification sous 72 h après la découverte ; le rapport final est dû au plus tard 14 jours après le correctif, soit environ 24 jours après la découverte.
- L'article 14 s'applique aussi aux produits déjà vendus avant décembre 2027.
- Le fabricant informe les utilisateurs touchés et leur indique quoi faire.

## Classes de produits

| Classe | Exemples | Évaluation de conformité |
| --- | --- | --- |
| Par défaut | Tout produit qui ne figure ni en annexe III ni en annexe IV | Autoévaluation possible (module A) |
| Importants, classe I (annexe III) | Gestionnaires de mots de passe, VPN (Virtual Private Network), navigateurs, systèmes d'exploitation, routeurs, SIEM (Security Information and Event Management), caméras et serrures connectées, jouets connectés | Autoévaluation seulement si le fabricant applique des normes harmonisées, des spécifications communes ou une certification européenne ; sinon, organisme tiers obligatoire |
| Importants, classe II (annexe III) | Hyperviseurs, pare-feu, IDS/IPS (Intrusion Detection System / Intrusion Prevention System), microcontrôleurs inviolables | Organisme tiers obligatoire ou certification |
| Critiques (annexe IV) | Boîtiers matériels de sécurité (par exemple les terminaux de paiement), passerelles de compteurs intelligents et dispositifs de cryptoprocessing sécurisé (HSM (Hardware Security Module), TPM (Trusted Platform Module)), cartes à puce et éléments sécurisés (cartes SIM (Subscriber Identity Module), cartes bancaires, documents d'identité) | Certification européenne de cybersécurité lorsqu'un acte délégué l'exige ; à défaut, procédures de la classe II |

- Un routeur Wi-Fi grand public est donc un produit important de classe I.
- Un produit est important si sa **fonctionnalité principale** relève d'une catégorie. Le règlement d'exécution 2025/2392 précise qu'un smartphone n'est généralement pas un « système d'exploitation » et qu'une appli avec navigateur intégré n'est pas un navigateur.
- Le règlement d'exécution 2025/2392, en vigueur depuis le 21 décembre 2025, donne la description technique de chaque catégorie.

## Sanctions (article 64)

| Manquement | Plafond (le plus élevé des deux) |
| --- | --- |
| Exigences essentielles, articles 13 et 14 | **15 M€ ou 2,5 %** du CA (chiffre d'affaires) mondial |
| Autres obligations (importateurs, distributeurs…) | **10 M€ ou 2 %** |
| Informations inexactes, incomplètes ou trompeuses fournies aux autorités | **5 M€ ou 1 %** |

Il n'y a pas d'amende pour les micro et petites entreprises qui manquent seulement le délai de l'alerte de 24 h, ni pour les gestionnaires de logiciels libres.

## Calendrier

| Date | Étape |
| --- | --- |
| 10 décembre 2024 | Entrée en vigueur |
| 11 juin 2026 | Règles sur les organismes d'évaluation de la conformité |
| **11 septembre 2026** | Obligations de signalement (article 14), déjà applicables |
| **11 décembre 2027** | Application générale |

## Liens avec NIS2

- NIS2 (Network and Information Security 2) régit les **entités** qui exploitent des services ; le CRA (Cyber Resilience Act) régit les **produits** et leurs fabricants.
- Le CSIRT (Computer Security Incident Response Team) coordinateur du CRA (Cyber Resilience Act) est celui désigné au titre de NIS2 (Network and Information Security 2).
- Pour classer un produit comme critique, on tient compte notamment de la dépendance des entités essentielles au sens de NIS2 (Network and Information Security 2) à son égard.
- Une entité soumise à NIS2 (Network and Information Security 2) qui achète des produits conformes au CRA (Cyber Resilience Act) sécurise plus facilement sa chaîne d'approvisionnement.

## Sources

- [Règlement (UE) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng), lu article par article sur [european-cyber-resilience-act.com](https://www.european-cyber-resilience-act.com/) et [Springlex](https://www.springlex.eu/en/packages/cra/cra-regulation/annex-3/)
- [Règlement d'exécution (UE) 2025/2392](https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32025R2392)
