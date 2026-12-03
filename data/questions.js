// Fichier généré par tools/build.py à partir de questions/*.json. Ne pas éditer.
window.QUIZ_QUESTIONS = [
 {
  "id": "acro-01",
  "category": "acronymes",
  "theme": "Acronymes : LPM",
  "question": "Que signifie l'acronyme OIV ?",
  "options": [
   "Organisme d'Intérêt Vital",
   "Opérateur d'Infrastructure Vitale",
   "Opérateur d'Importance Vitale",
   "Office d'Information Vitale"
  ],
  "answers": [
   2
  ],
  "explanation": "OIV signifie Opérateur d'Importance Vitale. C'est une notion française issue de la LPM (Loi de Programmation Militaire), à rapprocher des AIV (Activités d'Importance Vitale) et des SIIV (Systèmes d'Information d'Importance Vitale).",
  "options_explanations": [
   "Faux : le « O » désigne un opérateur, pas un organisme, et on parle d'importance vitale, pas d'intérêt vital.",
   "Faux : la formule ressemble mais le « I » signifie Importance, pas Infrastructure.",
   "Juste : Opérateur d'Importance Vitale, notion de la LPM.",
   "Faux : cette expression n'existe pas dans le cours ; le « O » désigne un opérateur."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-02",
  "category": "acronymes",
  "theme": "Acronymes : NIS",
  "question": "Que désigne l'acronyme OSE, et de quel texte est-il issu ?",
  "options": [
   "Opérateur de Services Essentiels, issu de la directive NIS (NIS1)",
   "Opérateur de Services Essentiels, catégorie créée par NIS2",
   "Opérateur de Sécurité Essentielle, issu de la LPM",
   "Organisme de Supervision Européen, issu de DORA"
  ],
  "answers": [
   0
  ],
  "explanation": "OSE signifie Opérateur de Services Essentiels, une catégorie de la première directive NIS (NIS1). Il ne faut pas le confondre avec l'OIV, qui relève de la LPM, ni avec les EE / EI (Entités Essentielles / Entités Importantes), qui sont les catégories de NIS2.",
  "options_explanations": [
   "Juste : l'OSE est la catégorie d'opérateurs définie par NIS1.",
   "Faux : NIS2 ne parle plus d'OSE mais d'Entités Essentielles et d'Entités Importantes (EE / EI).",
   "Faux : la signification est déformée, et la LPM utilise la notion d'OIV, pas d'OSE.",
   "Faux : cette signification n'existe pas ; OSE n'est pas un acronyme de DORA."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-03",
  "category": "acronymes",
  "theme": "Acronymes : LPM",
  "question": "Quel acronyme désigne un prestataire qualifié par l'ANSSI pour la réponse aux incidents de sécurité ?",
  "options": [
   "PASSI",
   "PSIRT",
   "CSIRT",
   "PRIS"
  ],
  "answers": [
   3
  ],
  "explanation": "PRIS signifie Prestataire de Réponse aux Incidents de Sécurité, qualifié par l'ANSSI. Le PASSI, également qualifié ANSSI, est un Prestataire d'Audit de la Sécurité des Systèmes d'Information : l'un répond aux incidents, l'autre audite.",
  "options_explanations": [
   "Faux : le PASSI est un prestataire qualifié ANSSI, mais pour l'audit de la sécurité des SI, pas pour la réponse aux incidents.",
   "Faux : le PSIRT est une équipe de réponse aux incidents de sécurité des produits (CRA), pas un prestataire qualifié ANSSI.",
   "Faux : le CSIRT est une équipe de réponse aux incidents de sécurité informatique (NIS2 / CRA), pas un statut de prestataire qualifié.",
   "Juste : Prestataire de Réponse aux Incidents de Sécurité, qualifié ANSSI."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-04",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Quelle proposition distingue correctement CSIRT et PSIRT ?",
  "options": [
   "CSIRT : Product Security Incident Response Team ; PSIRT : Computer Security Incident Response Team",
   "CSIRT : Computer Security Incident Response Team ; PSIRT : Product Security Incident Response Team",
   "CSIRT : Cyber Security Incident Reporting Tool ; PSIRT : Public Sector Incident Response Team",
   "CSIRT et PSIRT sont deux noms de la même équipe nationale de réponse aux incidents"
  ],
  "answers": [
   1
  ],
  "explanation": "CSIRT signifie Computer Security Incident Response Team (rencontré dans NIS2 et le CRA). PSIRT signifie Product Security Incident Response Team : c'est l'équipe qui traite les incidents et vulnérabilités des produits, notion rencontrée dans le CRA.",
  "options_explanations": [
   "Faux : les deux significations sont inversées ; le « P » de PSIRT renvoie à Product.",
   "Juste : le « C » renvoie à Computer et le « P » à Product.",
   "Faux : un CSIRT est une équipe (Team), pas un outil, et le « P » de PSIRT ne signifie pas Public Sector.",
   "Faux : les deux acronymes ont des significations distinctes, l'un orienté sécurité informatique, l'autre sécurité des produits."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-05",
  "category": "acronymes",
  "theme": "Acronymes : NIS2",
  "question": "Dans la directive NIS2, que signifient les acronymes EE / EI ?",
  "options": [
   "Entité Européenne / Entité Internationale",
   "Entité Essentielle / Entité d'Importance vitale",
   "Entité Essentielle / Entité Importante",
   "Établissement Essentiel / Établissement d'Intérêt"
  ],
  "answers": [
   2
  ],
  "explanation": "EE / EI signifie Entité Essentielle / Entité Importante. Ce sont les deux catégories d'entités régulées par NIS2, qui remplacent la logique des OSE et DSP de NIS1.",
  "options_explanations": [
   "Faux : la classification NIS2 ne repose pas sur la géographie mais sur la criticité de l'entité.",
   "Faux : la notion d'importance vitale relève de la LPM (OIV, AIV, SIIV), pas de NIS2.",
   "Juste : Entité Essentielle / Entité Importante, les deux catégories de NIS2.",
   "Faux : NIS2 parle d'entités, et le second terme est « Importante », pas « d'Intérêt »."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-06",
  "category": "acronymes",
  "theme": "Acronymes : NIS",
  "question": "Que désignent respectivement DSP et DSP2 dans le cours ?",
  "options": [
   "DSP : Directive sur les Services de Paiement ; DSP2 : sa version révisée pour le cloud",
   "DSP : Digital Service Provider (fournisseur de service numérique, NIS1) ; DSP2 : Directive sur les Services de Paiement 2",
   "DSP : Digital Service Provider ; DSP2 : Digital Service Provider de NIS2",
   "DSP : Délégué à la Sécurité des Paiements ; DSP2 : Digital Services Act 2"
  ],
  "answers": [
   1
  ],
  "explanation": "Malgré leur ressemblance, les deux acronymes n'ont rien à voir. DSP signifie Digital Service Provider (fournisseur de service numérique), catégorie de NIS1 aux côtés des OSE. DSP2 désigne la Directive sur les Services de Paiement 2, un texte européen distinct.",
  "options_explanations": [
   "Faux : dans le contexte NIS, DSP désigne un fournisseur de service numérique, pas une directive sur les paiements.",
   "Juste : DSP vient de NIS1, DSP2 est la directive européenne sur les services de paiement.",
   "Faux : DSP2 n'est pas une déclinaison NIS2 de DSP ; NIS2 utilise les catégories EE / EI.",
   "Faux : ces significations sont inventées ; le Digital Services Act a pour acronyme DSA."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-07",
  "category": "acronymes",
  "theme": "Acronymes : DORA",
  "question": "Dans DORA, que signifie RTS ?",
  "options": [
   "Risk Tolerance Statement",
   "Resilience Testing Scheme",
   "Regulatory Technical Standards (normes techniques de réglementation)",
   "Reporting of Threats and Security incidents"
  ],
  "answers": [
   2
  ],
  "explanation": "RTS signifie Regulatory Technical Standards, c'est-à-dire normes techniques de réglementation. Ce sont les textes de niveau technique qui précisent la mise en œuvre de DORA.",
  "options_explanations": [
   "Faux : la tolérance au risque n'est pas ce que recouvre RTS dans DORA.",
   "Faux : les tests de résilience fondés sur la menace sont désignés par TLPT, pas par RTS.",
   "Juste : Regulatory Technical Standards, les normes techniques de réglementation associées à DORA.",
   "Faux : cette signification est inventée ; RTS renvoie à des normes techniques."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-08",
  "category": "acronymes",
  "theme": "Acronymes : DORA",
  "question": "Quel acronyme DORA désigne les tests d'intrusion fondés sur la menace ?",
  "options": [
   "TLPT",
   "RTS",
   "APT",
   "TIC"
  ],
  "answers": [
   0
  ],
  "explanation": "TLPT signifie Threat-Led Penetration Testing, soit tests d'intrusion fondés sur la menace. Ce sont des tests avancés prévus par DORA.",
  "options_explanations": [
   "Juste : Threat-Led Penetration Testing, tests d'intrusion fondés sur la menace (DORA).",
   "Faux : les RTS sont des normes techniques de réglementation (Regulatory Technical Standards), pas des tests.",
   "Faux : une APT est une Advanced Persistent Threat, c'est-à-dire une menace persistante avancée, pas un test.",
   "Faux : TIC (ICT) signifie Technologies de l'Information et de la Communication."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-09",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Que signifie SBOM, notion rencontrée dans le Cyber Resilience Act ?",
  "options": [
   "Security Baseline Of Management",
   "Software Bill of Materials (nomenclature logicielle)",
   "System Backup and Operations Manual",
   "Secure Boot Operating Mode"
  ],
  "answers": [
   1
  ],
  "explanation": "SBOM signifie Software Bill of Materials, c'est-à-dire nomenclature logicielle : l'inventaire des composants d'un logiciel. La notion est rencontrée dans le CRA (Cyber Resilience Act).",
  "options_explanations": [
   "Faux : cette signification est inventée ; le « B » renvoie à Bill (nomenclature).",
   "Juste : Software Bill of Materials, la nomenclature logicielle du CRA.",
   "Faux : il ne s'agit pas d'un manuel de sauvegarde mais d'un inventaire des composants logiciels.",
   "Faux : cette signification est inventée et sans rapport avec le CRA."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-10",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Que désigne l'acronyme CVD dans le CRA ?",
  "options": [
   "Common Vulnerability Database",
   "Critical Vulnerability Detection",
   "Cyber Vulnerability Directive",
   "Coordinated Vulnerability Disclosure (divulgation coordonnée des vulnérabilités)"
  ],
  "answers": [
   3
  ],
  "explanation": "CVD signifie Coordinated Vulnerability Disclosure, c'est-à-dire divulgation coordonnée des vulnérabilités. Le CRA s'appuie sur ce processus pour la gestion des vulnérabilités des produits.",
  "options_explanations": [
   "Faux : il ne s'agit pas d'une base de données mais d'un processus de divulgation.",
   "Faux : le « D » renvoie à Disclosure (divulgation), pas à la détection.",
   "Faux : CVD n'est pas une directive ; le texte concerné est le CRA, un « Act ».",
   "Juste : Coordinated Vulnerability Disclosure, divulgation coordonnée des vulnérabilités."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-11",
  "category": "acronymes",
  "theme": "Acronymes : LPM",
  "question": "Lequel de ces couples acronyme / signification est faux ?",
  "options": [
   "AIV : Activité d'Importance Vitale",
   "SIIV : Système d'Information d'Importance Vitale",
   "PSSI : Plan de Sécurité des Systèmes d'Information",
   "SAIV : Sécurité des Activités d'Importance Vitale"
  ],
  "answers": [
   2
  ],
  "explanation": "PSSI signifie Politique de Sécurité des Systèmes d'Information, et non Plan. Les trois autres couples sont exacts et relèvent tous du vocabulaire de la LPM.",
  "options_explanations": [
   "Couple exact : AIV signifie Activité d'Importance Vitale (LPM), il n'est donc pas la réponse.",
   "Couple exact : SIIV signifie Système d'Information d'Importance Vitale (LPM).",
   "Couple faux, donc bonne réponse : le « P » de PSSI signifie Politique (LPM / NIS2).",
   "Couple exact : SAIV signifie Sécurité des Activités d'Importance Vitale (LPM)."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-12",
  "category": "acronymes",
  "theme": "Acronymes : DORA",
  "question": "Parmi ces acronymes, lesquels sont rattachés à DORA dans la liste du cours ? Plusieurs réponses possibles.",
  "options": [
   "RTS",
   "SBOM",
   "TLPT",
   "CRO"
  ],
  "answers": [
   0,
   2,
   3
  ],
  "explanation": "RTS (Regulatory Technical Standards), TLPT (Threat-Led Penetration Testing) et CRO (Chief Risk Officer, directeur des risques) sont classés dans le thème DORA. SBOM relève du CRA.",
  "options_explanations": [
   "Juste : les RTS sont les normes techniques de réglementation de DORA.",
   "Faux : la SBOM (Software Bill of Materials) est une notion du CRA, pas de DORA.",
   "Juste : les TLPT sont les tests d'intrusion fondés sur la menace prévus par DORA.",
   "Juste : le CRO (Chief Risk Officer, directeur des risques) est rattaché au thème DORA dans la liste du cours."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-13",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Parmi ces acronymes, lesquels sont rattachés au Cyber Resilience Act (CRA) ? Plusieurs réponses possibles.",
  "options": [
   "ReCyF",
   "SBOM",
   "PSIRT",
   "TLPT"
  ],
  "answers": [
   1,
   2
  ],
  "explanation": "SBOM (Software Bill of Materials) et PSIRT (Product Security Incident Response Team) relèvent du CRA, qui porte sur la sécurité des produits. ReCyF relève de NIS2 et TLPT de DORA.",
  "options_explanations": [
   "Faux : le ReCyF (Référentiel Cyber France) est le référentiel de l'ANSSI pour les objectifs NIS2.",
   "Juste : la nomenclature logicielle (SBOM) est une notion du CRA.",
   "Juste : le PSIRT, équipe de réponse aux incidents de sécurité des produits, est rattaché au CRA.",
   "Faux : les TLPT sont des tests d'intrusion fondés sur la menace prévus par DORA."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-14",
  "category": "acronymes",
  "theme": "Acronymes : UE",
  "question": "Lesquels de ces acronymes désignent un « Act » européen ? Plusieurs réponses possibles.",
  "options": [
   "DGA",
   "DSP2",
   "DMA",
   "DSA"
  ],
  "answers": [
   0,
   2,
   3
  ],
  "explanation": "DGA (Data Governance Act), DMA (Digital Markets Act) et DSA (Digital Services Act) sont des « Acts » européens. DSP2 est une directive : la Directive sur les Services de Paiement 2.",
  "options_explanations": [
   "Juste : DGA signifie Data Governance Act.",
   "Faux : DSP2 est la Directive sur les Services de Paiement 2, une directive et non un « Act ».",
   "Juste : DMA signifie Digital Markets Act.",
   "Juste : DSA signifie Digital Services Act."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-15",
  "category": "acronymes",
  "theme": "Acronymes : NIS2",
  "question": "Quel acronyme désigne le réseau européen de liaison pour les crises cyber, prévu par NIS2 ?",
  "options": [
   "ENISA",
   "EU-CyCLONe",
   "CJUE",
   "CSIRT"
  ],
  "answers": [
   1
  ],
  "explanation": "EU-CyCLONe signifie European Cyber Crises Liaison Organisation Network, le réseau européen de liaison des organisations en charge des crises cyber, rencontré dans NIS2.",
  "options_explanations": [
   "Faux : l'ENISA est l'agence de l'Union européenne pour la cybersécurité, pas un réseau de liaison de crise.",
   "Juste : European Cyber Crises Liaison Organisation Network (NIS2).",
   "Faux : la CJUE est la Cour de Justice de l'Union Européenne.",
   "Faux : un CSIRT est une équipe de réponse aux incidents (Computer Security Incident Response Team), pas le réseau européen de gestion de crise."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-16",
  "category": "acronymes",
  "theme": "Acronymes : NIS2",
  "question": "Que signifie ReCyF ?",
  "options": [
   "Réseau Cyber Français, fédération des CSIRT régionaux",
   "Recommandations Cyber Fondamentales de l'ENISA",
   "Référentiel de Cyber-résilience Financière, issu de DORA",
   "Référentiel Cyber France, publié par l'ANSSI pour les objectifs NIS2"
  ],
  "answers": [
   3
  ],
  "explanation": "ReCyF signifie Référentiel Cyber France. Il est publié par l'ANSSI et décline les objectifs de sécurité de NIS2.",
  "options_explanations": [
   "Faux : le « Re » renvoie à Référentiel, pas à Réseau.",
   "Faux : le ReCyF est un référentiel français de l'ANSSI, pas un document de l'ENISA.",
   "Faux : le ReCyF est lié à NIS2, pas à DORA, et ne concerne pas spécifiquement le secteur financier.",
   "Juste : Référentiel Cyber France (ANSSI, objectifs NIS2)."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-17",
  "category": "acronymes",
  "theme": "Acronymes : UE",
  "question": "Quel acronyme désigne la directive sur la résilience des entités critiques ?",
  "options": [
   "CRA",
   "DORA",
   "REC",
   "RTS"
  ],
  "answers": [
   2
  ],
  "explanation": "REC désigne la Directive sur la Résilience des Entités Critiques. Le mot « résilience » apparaît aussi dans le CRA (Cyber Resilience Act) et dans DORA (Digital Operational Resilience Act), d'où la confusion fréquente.",
  "options_explanations": [
   "Faux : le CRA est le Cyber Resilience Act, qui porte sur la cybersécurité des produits.",
   "Faux : DORA est le Digital Operational Resilience Act, centré sur la résilience opérationnelle numérique.",
   "Juste : Directive sur la Résilience des Entités Critiques.",
   "Faux : les RTS sont les Regulatory Technical Standards de DORA."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-18",
  "category": "acronymes",
  "theme": "Acronymes : Gouvernance",
  "question": "Que signifient les lettres de la matrice RACI ?",
  "options": [
   "Responsable, Auditeur, Contrôleur, Informé",
   "Réalisateur (Responsible), Approbateur (Accountable), Consulté, Informé",
   "Risque, Audit, Conformité, Incident",
   "Réalisateur, Administrateur, Contributeur, Intervenant"
  ],
  "answers": [
   1
  ],
  "explanation": "RACI signifie Réalisateur (Responsible), Approbateur (Accountable), Consulté et Informé. C'est un outil de gouvernance qui précise le rôle de chacun pour une activité donnée.",
  "options_explanations": [
   "Faux : le « A » désigne l'approbateur (Accountable), pas un auditeur, et le « C » le consulté.",
   "Juste : Responsible, Accountable, Consulted, Informed.",
   "Faux : ces termes évoquent la GRC mais ne correspondent pas aux lettres de RACI.",
   "Faux : seul le « R » est correct ; le « A » est l'approbateur, le « C » le consulté et le « I » l'informé."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-19",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Dans le cours, que désigne BSI, cité à propos du CRA ?",
  "options": [
   "Le Bundesamt für Sicherheit in der Informationstechnik, agence cyber allemande",
   "Le Bureau de Sécurité Informatique, service de l'ANSSI",
   "La Baseline Security Indicator du NIST",
   "Le Business Security Index de l'ENISA"
  ],
  "answers": [
   0
  ],
  "explanation": "BSI signifie Bundesamt für Sicherheit in der Informationstechnik : c'est l'agence cyber allemande, homologue de l'ANSSI. Elle est citée dans le contexte du CRA.",
  "options_explanations": [
   "Juste : le BSI est l'agence cyber allemande.",
   "Faux : le BSI n'est pas un service de l'ANSSI, mais son homologue allemand.",
   "Faux : le BSI n'est pas un indicateur du NIST, qui est un institut américain.",
   "Faux : cette signification est inventée ; l'ENISA est l'agence de l'UE, distincte du BSI."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "acro-20",
  "category": "acronymes",
  "theme": "Acronymes : Référentiels",
  "question": "Dans quel référentiel rencontre-t-on la notion de SMSI (Système de Management de la Sécurité de l'Information) ?",
  "options": [
   "EBIOS RM",
   "NIST CSF",
   "COBIT",
   "ISO 27001"
  ],
  "answers": [
   3
  ],
  "explanation": "SMSI signifie Système de Management de la Sécurité de l'Information. C'est la notion centrale de la norme ISO 27001.",
  "options_explanations": [
   "Faux : EBIOS RM est une méthode d'analyse de risques (Expression des Besoins et Identification des Objectifs de Sécurité, Risk Manager), pas la norme du SMSI.",
   "Faux : le CSF (Cybersecurity Framework) est le cadre du NIST, distinct du SMSI.",
   "Faux : COBIT (Control Objectives for Information and related Technology) est un autre référentiel, distinct du SMSI d'ISO 27001.",
   "Juste : le SMSI est défini par la norme ISO 27001."
  ],
  "source": "Liste des acronymes (acronymes.csv)"
 },
 {
  "id": "apl-m1-01",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Selon le Panorama de la cybermenace 2025 de l'ANSSI, combien d'incidents confirmés l'agence a-t-elle traités en 2025 ?",
  "options": [
   "3 586",
   "1 366",
   "831",
   "8 257"
  ],
  "answers": [
   1
  ],
  "explanation": "L'ANSSI a traité 1 366 incidents confirmés en 2025, un niveau proche de 2024 (1 361) et nettement supérieur à 2022 (831). Le chiffre de 3 586 correspond à l'ensemble des événements de sécurité traités, pas aux seuls incidents confirmés.",
  "options_explanations": [
   "Faux : 3 586 est le nombre d'événements de sécurité traités (en baisse de 18 % par rapport à 2024, effet JO 2024), qui englobe plus que les incidents confirmés.",
   "Juste : c'est le nombre d'incidents confirmés en 2025 indiqué dans le tableau des chiffres clés.",
   "Faux : 831 est le nombre d'incidents confirmés en 2022, cité pour montrer la hausse sur quatre ans.",
   "Faux : 8 257 est le nombre d'incidents analysés par l'ENISA dans toute l'UE pour 2025, pas un chiffre de l'ANSSI."
  ],
  "source": "Fiche Module 1 aller plus loin, section 1 « Panorama de la cybermenace 2025 (ANSSI) », chiffres clés 2025"
 },
 {
  "id": "apl-m1-02",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "D'après l'ENISA Threat Landscape 2026, quel est le secteur le plus visé en Europe et par quel type d'attaque principalement ?",
  "options": [
   "La finance, surtout par des rançongiciels",
   "Les transports, surtout par l'exploitation de vulnérabilités",
   "L'administration publique, surtout par des DDoS hacktivistes",
   "L'éducation et la recherche, surtout par du phishing"
  ],
  "answers": [
   2
  ],
  "explanation": "L'ENISA place l'administration publique en tête avec 31,8 % des incidents, surtout à cause des attaques DDoS menées par des hacktivistes. Les autres secteurs cités par l'ENISA pèsent beaucoup moins.",
  "options_explanations": [
   "Faux : la finance ne représente que 5,6 % des incidents dans le rapport ENISA.",
   "Faux : les transports pèsent 8 %, loin derrière l'administration publique.",
   "Juste : l'administration publique concentre 31,8 % des incidents, principalement des DDoS hacktivistes.",
   "Faux : l'éducation et la recherche est le secteur n°1 en France selon l'ANSSI (34 %), pas en Europe selon l'ENISA. C'est une confusion classique entre les deux rapports."
  ],
  "source": "Fiche Module 1 aller plus loin, section 2 « ENISA Threat Landscape 2026 », points Secteurs ; L'essentiel, point 5"
 },
 {
  "id": "apl-m1-03",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Dans le Global Risks Report 2026 du World Economic Forum, quelle place occupent la désinformation et la cyber-insécurité dans le classement des risques à 2 ans ?",
  "options": [
   "Cyber-insécurité n°1, désinformation n°2",
   "Désinformation n°1, cyber-insécurité n°4",
   "Désinformation n°5, cyber-insécurité n°30",
   "Désinformation n°2, cyber-insécurité n°6"
  ],
  "answers": [
   3
  ],
  "explanation": "À 2 ans, le WEF classe la confrontation géoéconomique en n°1, la désinformation et mésinformation en n°2 et la cyber-insécurité en n°6. Le cyber apparaît ainsi comme un risque systémique discuté au niveau des dirigeants et des États.",
  "options_explanations": [
   "Faux : la première place à 2 ans revient à la confrontation géoéconomique, pas à la cyber-insécurité.",
   "Faux : la désinformation est n°2 et non n°1, et la 4e place est occupée par les phénomènes météo extrêmes.",
   "Faux : ces rangs (n°5 et n°30) concernent les effets négatifs de l'IA, n°5 à 10 ans et n°30 à 2 ans.",
   "Juste : c'est le classement à 2 ans indiqué dans la fiche."
  ],
  "source": "Fiche Module 1 aller plus loin, section 3 « Global Risks Report 2026 (WEF) » ; L'essentiel, point 8"
 },
 {
  "id": "apl-m1-04",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Pour adhérer à InterCERT France, une équipe doit notamment fournir une RFC 2350. De quoi s'agit-il ?",
  "options": [
   "De la fiche d'identité d'un CERT",
   "De la grille d'auto-évaluation de maturité d'un CERT",
   "Des règles de partage de l'information entre membres",
   "De la plateforme de partage d'indicateurs de compromission"
  ],
  "answers": [
   0
  ],
  "explanation": "La RFC 2350 est la fiche d'identité d'un CERT, demandée lors de l'adhésion à InterCERT France. Les autres conditions d'adhésion et outils de l'association portent d'autres noms : SIM3, TLP et MISP.",
  "options_explanations": [
   "Juste : la fiche présente la RFC 2350 comme la fiche d'identité d'un CERT.",
   "Faux : l'auto-évaluation de maturité se fait avec SIM3, une autre condition d'adhésion.",
   "Faux : les règles de partage sont les règles TLP.",
   "Faux : le partage d'indicateurs passe par l'instance MISP, qui est un outil et non une condition d'adhésion."
  ],
  "source": "Fiche Module 1 aller plus loin, section 4 « InterCERT France », points Adhésion et Outils"
 },
 {
  "id": "apl-m1-05",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Un poste de travail est compromis par un rançongiciel. Que recommande l'ANSSI dans son Panorama 2025 pour la conduite de crise ?",
  "options": [
   "Débrancher immédiatement tout le système d'information pour stopper la propagation",
   "Attendre la fin de l'analyse technique avant toute action",
   "Ne pas débrancher brutalement, mais isoler et révoquer les accès sur arbitrage de la cellule de crise",
   "Payer la rançon pour récupérer rapidement les données"
  ],
  "answers": [
   2
  ],
  "explanation": "L'ANSSI recommande de ne pas débrancher brutalement un système compromis : il faut isoler et révoquer les accès, sur décision de la cellule de crise. Cette recommandation s'ajoute à l'existence d'un PCA et d'un PRA, jugés indispensables.",
  "options_explanations": [
   "Faux : c'est précisément le réflexe que l'ANSSI déconseille ; un débranchement brutal n'est pas la méthode recommandée.",
   "Faux : la fiche ne recommande pas l'attente, elle prévoit d'isoler et de révoquer les accès.",
   "Juste : c'est la recommandation de gouvernance reprise dans la fiche, avec l'arbitrage de la cellule de crise.",
   "Faux : la fiche ne mentionne pas le paiement de rançon parmi les recommandations ; elle insiste sur le PCA, le PRA et la coopération avec les forces de l'ordre et les CERT."
  ],
  "source": "Fiche Module 1 aller plus loin, section 1, « Recommandations utiles en gouvernance »"
 },
 {
  "id": "apl-m1-06",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Plusieurs réponses possibles. Que dit le rapport CERT-FR du 9 novembre 2026 sur les acteurs iraniens liés au CGRI ciblant la France ?",
  "options": [
   "L'attribution a été faite par le C4, qui réunit notamment l'ANSSI, le COMCYBER, la DGSE et la DGSI.",
   "Les attaquants revendiquent sous des noms comme CyberAveng3rs ou Soldiers of Solomon, une façade hacktiviste qui masque l'origine étatique.",
   "Ils recherchent massivement des automates industriels exposés sur Internet via le protocole Modbus.",
   "Le rapport se conclut par une liste détaillée de recommandations pour les exploitants de supermarchés."
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "Le rapport attribue les attaques au CGRI via le C4, décrit une façade hacktiviste destinée à masquer l'origine étatique et détaille la recherche d'automates exposés (Modbus). En revanche, la fiche précise que le rapport ne donne pas de recommandations.",
  "options_explanations": [
   "Juste : le C4 (ANSSI, COMCYBER, DGA, DGSE, DGSI) est l'auteur de l'attribution.",
   "Juste : c'est la définition de la façade hacktiviste donnée dans la fiche.",
   "Juste : la recherche d'automates exposés via Modbus, avec des scripts pour Schneider, Siemens et Rockwell, fait partie des techniques décrites.",
   "Faux : la fiche indique explicitement que le rapport ne donne pas de recommandations."
  ],
  "source": "Fiche Module 1 aller plus loin, section 8 « Acteurs iraniens liés au CGRI ciblant la France (CERT-FR) »"
 },
 {
  "id": "apl-m1-07",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Selon l'ANSSI, quelle souche de rançongiciel est en tête des compromissions connues en France en 2025 ?",
  "options": [
   "LockBit 3.0",
   "Qilin",
   "Akira",
   "NoName057(16)"
  ],
  "answers": [
   1
  ],
  "explanation": "Sur 128 compromissions par rançongiciel connues de l'ANSSI en 2025, Qilin arrive en tête avec 21 % des souches. L'ANSSI note aussi une tendance à l'exfiltration de données plutôt qu'au chiffrement.",
  "options_explanations": [
   "Faux : LockBit 3.0 ne représente que 5 % des souches en 2025.",
   "Juste : Qilin représente 21 % des souches observées.",
   "Faux : Akira arrive en deuxième position avec 9 %.",
   "Faux : NoName057(16) est un groupe hacktiviste pro-russe connu pour ses DDoS, cité par l'ENISA, pas une souche de rançongiciel."
  ],
  "source": "Fiche Module 1 aller plus loin, section 1, chiffres clés 2025 (Rançongiciels, Souches) ; L'essentiel, point 3"
 },
 {
  "id": "apl-m1-08",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Quel lien l'ENISA établit-elle entre les incidents qu'elle a analysés et la directive NIS2 ?",
  "options": [
   "Aucun : l'ENISA n'analyse que des incidents hors du périmètre de NIS2",
   "Environ 31,8 % des incidents touchent des entités régulées par NIS2",
   "NIS2 n'est citée que pour les incidents d'origine étatique",
   "Environ 73 % des incidents touchent des entités essentielles ou importantes au sens de NIS2"
  ],
  "answers": [
   3
  ],
  "explanation": "L'ENISA indique qu'environ 73 % des incidents recensés touchent des entités essentielles ou importantes au sens de NIS2. Elle mentionne aussi 1 954 événements déclarés au titre de NIS2 par les États membres entre 2025 et juillet 2026.",
  "options_explanations": [
   "Faux : au contraire, la grande majorité des incidents concerne des entités relevant de NIS2.",
   "Faux : 31,8 % est la part du secteur de l'administration publique, pas la part des entités NIS2.",
   "Faux : la fiche ne fait pas ce lien ; le lien NIS2 porte sur l'ensemble des incidents.",
   "Juste : c'est le chiffre donné dans la fiche (point Lien NIS2 et point 6 de L'essentiel)."
  ],
  "source": "Fiche Module 1 aller plus loin, section 2 « ENISA Threat Landscape 2026 », point Lien NIS2 ; L'essentiel, point 6"
 },
 {
  "id": "apl-m2-01",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "En combien de piliers l'ANSSI range-t-elle les mesures de sécurité dans sa page « Structurer ses mesures de sécurité », et lesquels ?",
  "options": [
   "3 piliers : identifier, protéger, réagir",
   "6 piliers : gouverner, identifier, protéger, détecter, répondre, récupérer",
   "4 piliers : gouvernance, protection, défense, résilience",
   "4 piliers : prévention, détection, réponse, audit"
  ],
  "answers": [
   2
  ],
  "explanation": "L'ANSSI structure les mesures de sécurité en 4 piliers : gouvernance, protection, défense et résilience. Ils sont décrits dans la PSSI et suivis dans le PACS.",
  "options_explanations": [
   "Faux : l'ANSSI ne propose pas 3 piliers, et ces termes ne sont pas les siens.",
   "Faux : ce sont les 6 fonctions du NIST CSF 2.0, un autre référentiel. Confusion classique entre les deux cadres.",
   "Juste : ce sont les 4 piliers de l'ANSSI repris dans la fiche.",
   "Faux : le nombre est bon mais les noms sont faux ; l'audit n'est pas un pilier, il figure parmi les thèmes du pilier gouvernance."
  ],
  "source": "Fiche Module 2 aller plus loin, section « ANSSI : structurer ses mesures de sécurité »"
 },
 {
  "id": "apl-m2-02",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Dans le cadre ANSSI, quelle est la différence entre la PSSI et le PACS ?",
  "options": [
   "La PSSI décrit les mesures de sécurité, le PACS en assure le suivi dans un plan d'amélioration continue",
   "La PSSI est obligatoire pour tous, le PACS seulement pour les opérateurs régulés",
   "La PSSI concerne les fournisseurs, le PACS les équipes internes",
   "Ce sont deux noms du même document"
  ],
  "answers": [
   0
  ],
  "explanation": "Les mesures des 4 piliers sont décrites dans la PSSI (politique de sécurité) et suivies dans le PACS (plan d'amélioration continue de la sécurité). L'une fixe le contenu, l'autre organise le suivi dans le temps.",
  "options_explanations": [
   "Juste : c'est la répartition indiquée dans la fiche.",
   "Faux : ce cadre est recommandé à tous et obligatoire pour les opérateurs régulés par la LPM et NIS, sans distinction de ce type entre PSSI et PACS.",
   "Faux : la fiche ne fait pas cette répartition ; les fournisseurs relèvent du pilier gouvernance.",
   "Faux : la fiche distingue clairement les deux, la politique et le plan de suivi."
  ],
  "source": "Fiche Module 2 aller plus loin, section « ANSSI : structurer ses mesures de sécurité »"
 },
 {
  "id": "apl-m2-03",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Quelle est la grande nouveauté de la version 2.0 du NIST Cybersecurity Framework ?",
  "options": [
   "La fonction Detect, qui remplace l'ancienne fonction Respond",
   "La transformation du CSF en réglementation obligatoire",
   "La suppression des sous-catégories au profit des seules fonctions",
   "La fonction Govern, qui reprend et élargit l'ancienne catégorie ID.GV de la version 1.1"
  ],
  "answers": [
   3
  ],
  "explanation": "La version 2.0 ajoute la fonction Govern (GV), qui reprend et élargit l'ancienne catégorie ID.GV. Le CSF compte ainsi 6 fonctions : Govern, Identify, Protect, Detect, Respond, Recover.",
  "options_explanations": [
   "Faux : Detect et Respond coexistent toutes les deux dans les 6 fonctions de la version 2.0.",
   "Faux : le CSF reste un cadre volontaire, pas une réglementation.",
   "Faux : le CSF garde ses 3 niveaux (fonctions, catégories, sous-catégories).",
   "Juste : c'est la nouveauté décrite dans la fiche."
  ],
  "source": "Fiche Module 2 aller plus loin, section « NIST Cybersecurity Framework 2.0 »"
 },
 {
  "id": "apl-m2-04",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Quelle catégorie de la fonction Govern du NIST CSF 2.0 compte le plus de sous-catégories ?",
  "options": [
   "GV.RM Risk Management Strategy",
   "GV.SC Supply Chain Risk Management",
   "GV.OC Organizational Context",
   "GV.OV Oversight"
  ],
  "answers": [
   1
  ],
  "explanation": "La chaîne d'approvisionnement (GV.SC) est la catégorie la plus fournie, avec 10 sous-catégories sur les 31 de la fonction Govern. C'est aussi un thème central de NIS2 et de DORA.",
  "options_explanations": [
   "Faux : GV.RM est la deuxième catégorie la plus fournie avec 7 sous-catégories.",
   "Juste : GV.SC compte 10 sous-catégories sur les 31 de la fonction Govern.",
   "Faux : GV.OC n'en compte que 5.",
   "Faux : GV.OV, catégorie nouvelle, n'en compte que 3."
  ],
  "source": "Fiche Module 2 aller plus loin, section « NIST Cybersecurity Framework 2.0 », tableau des catégories GV"
 },
 {
  "id": "apl-m2-05",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Dans le modèle des trois lignes de l'IIA (2020), à qui la 3e ligne (audit interne) est-elle directement rattachée ?",
  "options": [
   "À la direction opérationnelle",
   "Aux fonctions risques et conformité",
   "À l'organe de gouvernance, dont elle est les « yeux et oreilles »",
   "Aux prestataires externes d'assurance"
  ],
  "answers": [
   2
  ],
  "explanation": "L'audit interne fournit une assurance et des conseils indépendants et rend compte directement à l'organe de gouvernance, qui l'institue. Ce rattachement garantit son indépendance vis-à-vis de la direction.",
  "options_explanations": [
   "Faux : la direction opérationnelle correspond à la 1re ligne ; l'audit doit rester indépendant d'elle.",
   "Faux : les fonctions risques, conformité et sécurité forment la 2e ligne.",
   "Juste : c'est le rattachement décrit par l'IIA et repris dans la fiche.",
   "Faux : les prestataires externes apportent une assurance complémentaire, ils ne sont pas la hiérarchie de l'audit interne."
  ],
  "source": "Fiche Module 2 aller plus loin, section « IIA : le modèle des trois lignes (2020) »"
 },
 {
  "id": "apl-m2-06",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Plusieurs réponses possibles. Qu'est-ce qui change dans le modèle des trois lignes de 2020 par rapport aux « trois lignes de défense » ?",
  "options": [
   "Les lignes ne sont plus vues comme une séquence.",
   "L'audit interne est fusionné avec la 2e ligne pour gagner en efficacité.",
   "La gouvernance devient un acteur à part entière.",
   "L'objectif est la création de valeur, pas seulement la défense."
  ],
  "answers": [
   0,
   2,
   3
  ],
  "explanation": "Le modèle 2020 décrit des rôles et non plus une séquence, fait de la gouvernance un acteur à part entière et vise la création de valeur. Il conserve en revanche une 3e ligne indépendante, rattachée à l'organe de gouvernance, avec la formule « indépendance ne signifie pas isolement ».",
  "options_explanations": [
   "Juste : la fiche indique que les lignes ne sont pas une séquence.",
   "Faux : l'audit interne reste une 3e ligne indépendante, rattachée à l'organe de gouvernance.",
   "Juste : la gouvernance devient un acteur à part entière.",
   "Juste : l'objectif affiché est la création de valeur, pas seulement la défense."
  ],
  "source": "Fiche Module 2 aller plus loin, section « IIA : le modèle des trois lignes (2020) », paragraphe « Ce qui change »"
 },
 {
  "id": "apl-m2-07",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Dans quel atelier d'EBIOS Risk Manager étudie-t-on les chemins d'attaque passant par l'écosystème (fournisseurs, partenaires) ?",
  "options": [
   "Atelier 1 : cadrage et socle de sécurité",
   "Atelier 2 : sources de risque",
   "Atelier 4 : scénarios opérationnels",
   "Atelier 3 : scénarios stratégiques"
  ],
  "answers": [
   3
  ],
  "explanation": "L'atelier 3, scénarios stratégiques, étudie les chemins d'attaque via l'écosystème et leur gravité. La fiche le relie à GV.SC du NIST et aux exigences de NIS2 et DORA sur la chaîne d'approvisionnement.",
  "options_explanations": [
   "Faux : l'atelier 1 fixe le périmètre, les événements redoutés et la conformité au socle.",
   "Faux : l'atelier 2 identifie qui attaque et pour quel objectif (couples SR/OV).",
   "Faux : l'atelier 4 détaille les modes opératoires techniques et leur vraisemblance, pas l'écosystème.",
   "Juste : ce sont les scénarios stratégiques qui passent par l'écosystème."
  ],
  "source": "Fiche Module 2 aller plus loin, section « ANSSI : la méthode EBIOS Risk Manager » et « Faire le lien avec le cours »"
 },
 {
  "id": "apl-m2-08",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : référentiels et 3 lignes",
  "question": "Quel est le statut du NIST Cybersecurity Framework ?",
  "options": [
   "Un cadre volontaire, né de l'Executive Order 13636 (2013) et du Cybersecurity Enhancement Act (2014), qui vise toute organisation",
   "Un règlement européen directement applicable aux entités essentielles",
   "Un cadre obligatoire pour les opérateurs régulés par la LPM",
   "Une norme certifiable publiée par l'ISO"
  ],
  "answers": [
   0
  ],
  "explanation": "Le CSF est un cadre volontaire et non une réglementation. Il est né de l'Executive Order 13636 et du Cybersecurity Enhancement Act pour les infrastructures critiques américaines, mais il vise toute organisation.",
  "options_explanations": [
   "Juste : c'est le statut et l'origine décrits dans la fiche.",
   "Faux : le CSF est américain (NIST) et volontaire, ce n'est pas un texte européen.",
   "Faux : c'est le cadre ANSSI des 4 piliers qui est obligatoire pour les opérateurs régulés par la LPM et NIS, pas le CSF.",
   "Faux : le CSF est publié par le NIST, pas par l'ISO, et la fiche ne le présente pas comme certifiable."
  ],
  "source": "Fiche Module 2 aller plus loin, section « NIST Cybersecurity Framework 2.0 »"
 },
 {
  "id": "apl-m3-01",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : LPM",
  "question": "Quel texte a créé les obligations de cybersécurité des opérateurs d'importance vitale (OIV) sur leurs systèmes d'information d'importance vitale (SIIV) ?",
  "options": [
   "L'article 64 de la loi n° 2023-703 du 1er août 2023 (LPM 2024-2030)",
   "L'arrêté du 2 juin 2006 fixant la liste des secteurs d'activité d'importance vitale",
   "L'article 22 de la loi n° 2013-1168 du 18 décembre 2013 (LPM 2013), codifié aux articles L. 1332-6-1 et suivants du code de la défense",
   "Le décret n° 2015-350 du 27 mars 2015"
  ],
  "answers": [
   2
  ],
  "explanation": "C'est l'article 22 de la LPM 2013 qui a ajouté au dispositif SAIV l'obligation de sécuriser les SIIV. Ses dispositions sont codifiées aux articles L. 1332-6-1 et suivants du code de la défense, et le décret n° 2015-351 en précise l'application.",
  "options_explanations": [
   "Faux : l'article 64 de la LPM 2024-2030 porte sur le filtrage et le blocage de noms de domaine par l'ANSSI, pas sur les obligations des OIV.",
   "Faux : l'arrêté de 2006 fixe la liste des secteurs du dispositif SAIV, qui existait avant l'obligation cyber. Il ne crée pas les obligations sur les SIIV.",
   "Juste : c'est l'apport de l'article 22 de la LPM 2013, codifié dans la partie législative du code de la défense.",
   "Faux : le décret n° 2015-350 porte sur la qualification des produits de sécurité et des prestataires de confiance. Le décret d'application sur la sécurité des SI des OIV est le n° 2015-351."
  ],
  "source": "fiches-aller-plus-loin/01-LPM.md, section B (LPM 2013, article 22)"
 },
 {
  "id": "apl-m3-02",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : LPM",
  "question": "Selon la FAQ de l'ANSSI, quel délai minimal d'exécution s'applique à une demande de blocage ou de redirection d'un nom de domaine fondée sur l'article 64 de la LPM 2024-2030 (art. L. 2321-2-3 du code de la défense) ?",
  "options": [
   "Au moins 2 jours ouvrés, hors temps de propagation DNS",
   "24 heures au maximum, propagation DNS comprise",
   "Au moins 48 heures, comme pour la qualification d'une vulnérabilité signalée par l'ANSSI",
   "Au moins 10 jours ouvrables, sauf urgence"
  ],
  "answers": [
   0
  ],
  "explanation": "La FAQ ANSSI indique un délai d'exécution d'au moins 2 jours ouvrés pour les résolveurs DNS et les registres et bureaux d'enregistrement, hors propagation DNS qui peut prendre jusqu'à 24 h. Les demandes passent par des canaux sécurisés convenus à l'avance.",
  "options_explanations": [
   "Juste : c'est le délai minimal prévu pour l'article 64.",
   "Faux : les 24 heures correspondent à la durée possible de la propagation DNS, qui s'ajoute au délai d'exécution et n'en fait pas partie.",
   "Faux : le délai d'au moins 48 h concerne l'article 66, quand l'ANSSI a elle-même signalé une faille à un éditeur et fixe le délai de qualification.",
   "Faux : le délai d'au moins 10 jours ouvrables concerne l'information des utilisateurs que l'ANSSI peut imposer à un éditeur (article 66)."
  ],
  "source": "fiches-aller-plus-loin/01-LPM.md, section C (tableau, article 64)"
 },
 {
  "id": "apl-m3-03",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : LPM",
  "question": "L'article 65 de la LPM 2024-2030 permet à l'ANSSI d'obtenir des fournisseurs de résolveurs DNS les enregistrements DNS en cache. Quelles données sont exclues de cette communication ?",
  "options": [
   "Les noms de domaine résolus",
   "Les journaux complémentaires et les données qui identifient la source de la connexion, comme l'adresse IP",
   "Les copies horodatées des enregistrements",
   "Les enregistrements postérieurs à la notification de la mesure"
  ],
  "answers": [
   1
  ],
  "explanation": "La FAQ ANSSI précise que l'article 65 exclut les journaux complémentaires et les données qui identifient la source de la connexion (adresse IP). La mesure n'est pas rétroactive : elle court à partir de la notification, et les copies sont horodatées.",
  "options_explanations": [
   "Faux : les noms de domaine résolus sont précisément le contenu des enregistrements DNS en cache visés par la mesure.",
   "Juste : ces données sont exclues, ce qui limite l'atteinte à la vie privée des utilisateurs.",
   "Faux : les copies horodatées ne sont pas exclues, elles sont au contraire la forme prévue de la communication.",
   "Faux : c'est l'inverse. La mesure court à partir de la notification, donc ce sont les données antérieures qui ne sont pas couvertes, faute d'effet rétroactif."
  ],
  "source": "fiches-aller-plus-loin/01-LPM.md, section C (tableau, article 65)"
 },
 {
  "id": "apl-m3-04",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : LPM",
  "question": "Plusieurs réponses possibles. Quels garde-fous encadrent les marqueurs techniques et le recueil de données que l'ANSSI peut déployer chez les opérateurs au titre de l'article 67 de la LPM 2024-2030 ?",
  "options": [
   "L'avis conforme de l'ARCEP est requis pour le recueil de données",
   "Les données utiles sont conservées 2 ans au maximum",
   "Les données non utiles sont détruites sous 1 jour ouvré",
   "Chaque mesure doit être autorisée au préalable par un juge des libertés et de la détention"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "La FAQ ANSSI décrit un contrôle par l'ARCEP (décision communiquée sans délai, demande de suspension possible, saisine du Conseil d'État, avis conforme pour le recueil), un contrôle de la CNIL, une conservation de 2 ans au maximum pour les données utiles et la destruction des autres sous 1 jour ouvré. Aucune autorisation judiciaire préalable n'est mentionnée.",
  "options_explanations": [
   "Juste : l'avis conforme de l'ARCEP est exigé pour le recueil de données.",
   "Juste : la durée maximale de conservation des données utiles est de 2 ans.",
   "Juste : les données qui ne sont pas utiles sont détruites sous 1 jour ouvré.",
   "Faux : le contrôle est confié à une autorité administrative indépendante, l'ARCEP, avec possibilité de saisir le Conseil d'État. La fiche ne mentionne pas d'autorisation par un juge judiciaire."
  ],
  "source": "fiches-aller-plus-loin/01-LPM.md, section C (tableau, article 67)"
 },
 {
  "id": "apl-m3-05",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : LPM",
  "question": "L'article 66 de la LPM 2024-2030 (art. L. 2321-4-1 du code de la défense) impose un signalement à l'ANSSI. Qui est visé et que peut ensuite exiger l'ANSSI ?",
  "options": [
   "Les opérateurs de centres de données, qui doivent ensuite héberger des marqueurs techniques de l'ANSSI",
   "Les OIV, qui doivent notifier sans délai les incidents sur leurs SIIV",
   "Les fournisseurs de services SaaS en tant que tels, qui doivent informer leurs clients sous 72 heures",
   "Les éditeurs de logiciels, y compris pour leurs produits fournis en SaaS ; l'ANSSI peut leur imposer d'informer les utilisateurs dans un délai d'au moins 10 jours ouvrables, sauf urgence"
  ],
  "answers": [
   3
  ],
  "explanation": "L'article 66 oblige les éditeurs de logiciels à signaler les vulnérabilités et incidents significatifs, y compris pour les produits en SaaS et les incidents sur leurs environnements de développement. L'ANSSI peut ensuite imposer l'information des utilisateurs dans un délai d'au moins 10 jours ouvrables, sauf urgence.",
  "options_explanations": [
   "Faux : les marqueurs techniques chez les hébergeurs et centres de données relèvent de l'article 67.",
   "Faux : la notification des incidents des OIV sur leurs SIIV vient de la LPM 2013 (article 22), pas de l'article 66 de la LPM 2024.",
   "Faux : la FAQ précise que les services eux-mêmes ne sont pas visés, seuls les produits logiciels le sont, même fournis en SaaS. Le délai de 72 heures n'est pas celui de l'article 66.",
   "Juste : ce sont les destinataires et le délai d'information prévus par l'article 66."
  ],
  "source": "fiches-aller-plus-loin/01-LPM.md, section C (tableau, article 66)"
 },
 {
  "id": "apl-m3-06",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : NIS2",
  "question": "Selon l'article 23 §4 de NIS2, quand l'entité doit-elle remettre le rapport final sur un incident important ?",
  "options": [
   "1 mois après la prise de connaissance de l'incident",
   "14 jours après la mise à disposition d'une mesure corrective",
   "72 heures après la prise de connaissance de l'incident",
   "1 mois après la notification d'incident (celle des 72 heures)"
  ],
  "answers": [
   3
  ],
  "explanation": "Le calendrier de l'article 23 §4 est : alerte précoce sous 24 h, notification d'incident sous 72 h, puis rapport final 1 mois après cette notification. Si l'incident est encore en cours, un rapport d'avancement est remis à cette échéance, puis un rapport final dans le mois qui suit la fin du traitement.",
  "options_explanations": [
   "Faux : le point de départ du mois est la notification d'incident, pas la prise de connaissance.",
   "Faux : ce délai est celui du rapport final du CRA pour une vulnérabilité activement exploitée, pas celui de NIS2.",
   "Faux : 72 heures est le délai de la notification d'incident, deuxième étape.",
   "Juste : le rapport final est dû 1 mois après la notification prévue au point b)."
  ],
  "source": "fiches-aller-plus-loin/02-NIS2.md, section 4 (Notification des incidents, art. 23)"
 },
 {
  "id": "apl-m3-07",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : NIS2",
  "question": "Quelles entités doivent notifier sous 24 heures, et non sous 72 heures, les incidents importants qui touchent leurs services, selon l'article 23 de NIS2 ?",
  "options": [
   "Les registres de noms de domaine de premier niveau (TLD)",
   "Les prestataires de services de confiance, pour les incidents touchant leurs services de confiance",
   "Les fournisseurs de services d'informatique en nuage",
   "Les administrations publiques centrales"
  ],
  "answers": [
   1
  ],
  "explanation": "La fiche relève une seule exception de délai : les prestataires de services de confiance notifient sous 24 h, au lieu de 72 h, les incidents qui touchent leurs services de confiance. Les autres entités suivent le calendrier 24 h, 72 h, 1 mois.",
  "options_explanations": [
   "Faux : les registres de TLD sont couverts quelle que soit leur taille et sont des entités essentielles, mais ils suivent le calendrier général.",
   "Juste : c'est l'exception prévue par l'article 23.",
   "Faux : les fournisseurs de cloud ont des seuils propres dans le règlement 2024/2690 (indisponibilité de plus de 30 minutes), mais pas de délai de notification raccourci.",
   "Faux : les administrations centrales sont couvertes quelle que soit leur taille, sans délai raccourci."
  ],
  "source": "fiches-aller-plus-loin/02-NIS2.md, section 4 (Notification des incidents, art. 23) et questions d'auto-évaluation n° 2"
 },
 {
  "id": "apl-m3-08",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : NIS2",
  "question": "Une entité essentielle réalise 800 M€ de chiffre d'affaires annuel mondial. Quel est, selon l'article 34 de NIS2, le plafond minimal de l'amende pour un manquement à l'article 21 ?",
  "options": [
   "10 M€, montant fixe applicable à toutes les entités essentielles",
   "11,2 M€, soit 1,4 % du chiffre d'affaires",
   "16 M€, soit 2 % du chiffre d'affaires, car ce montant dépasse 10 M€",
   "20 M€, soit 2,5 % du chiffre d'affaires"
  ],
  "answers": [
   2
  ],
  "explanation": "Pour une entité essentielle, le plafond est d'au moins 10 M€ ou 2 % du CA annuel mondial de l'exercice précédent, le montant le plus élevé étant retenu. 2 % de 800 M€ font 16 M€, ce qui dépasse 10 M€.",
  "options_explanations": [
   "Faux : 10 M€ n'est que l'un des deux termes. On retient le plus élevé, ici les 2 % du CA.",
   "Faux : 1,4 % est le taux des entités importantes (avec 7 M€), pas celui des entités essentielles.",
   "Juste : 16 M€ est supérieur à 10 M€, c'est donc le plafond minimal applicable.",
   "Faux : 2,5 % est le taux du Cyber Resilience Act pour les exigences essentielles et les articles 13 et 14, pas celui de NIS2."
  ],
  "source": "fiches-aller-plus-loin/02-NIS2.md, section 6 (Sanctions, art. 34) et questions d'auto-évaluation n° 4"
 },
 {
  "id": "apl-m3-09",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : NIS2",
  "question": "Plusieurs réponses possibles. Quelles mesures d'exécution l'article 32 de NIS2 prévoit-il pour les entités essentielles mais que l'article 33 n'ouvre pas pour les entités importantes ?",
  "options": [
   "La désignation d'un responsable du contrôle",
   "La suspension temporaire d'une certification ou d'une autorisation",
   "L'interdiction temporaire pour le dirigeant d'exercer des fonctions de direction",
   "Les amendes administratives"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "L'article 33 reprend la liste des mesures d'exécution de l'article 32, sauf la désignation d'un responsable du contrôle, la suspension de certification et l'interdiction de diriger. Les entités importantes relèvent d'un régime ex post, déclenché par des éléments de preuve ou indications de manquement.",
  "options_explanations": [
   "Juste : cette mesure de l'article 32 §4 n'est pas reprise pour les entités importantes.",
   "Juste : c'est une mesure d'escalade de l'article 32 §5, réservée aux entités essentielles.",
   "Juste : l'interdiction temporaire de diriger (article 32 §5) est réservée aux entités essentielles.",
   "Faux : les entités importantes encourent aussi des amendes, jusqu'à au moins 7 M€ ou 1,4 % du CA mondial (article 34)."
  ],
  "source": "fiches-aller-plus-loin/02-NIS2.md, section 5 (Supervision et exécution, art. 32 et 33)"
 },
 {
  "id": "apl-m3-10",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : NIS2",
  "question": "Un fournisseur de cloud subit une perte financière directe de 300 000 € pour un chiffre d'affaires annuel de 4 M€. Selon l'article 3 du règlement d'exécution 2024/2690, cet incident est-il important ?",
  "options": [
   "Non, car le seuil est de 500 000 € dans tous les cas",
   "Non, car seule une indisponibilité totale de plus de 30 minutes rend un incident important pour un fournisseur de cloud",
   "Oui, mais seulement si l'incident se répète au moins deux fois en 6 mois",
   "Oui, car le seuil est le plus faible de 500 000 € et de 5 % du chiffre d'affaires, soit 200 000 €"
  ],
  "answers": [
   3
  ],
  "explanation": "L'article 3 retient une perte financière directe supérieure à 500 000 € ou à 5 % du CA annuel total, en prenant le montant le plus faible. Ici 5 % de 4 M€ font 200 000 €, seuil dépassé par la perte de 300 000 €. Un seul critère suffit.",
  "options_explanations": [
   "Faux : on retient le plus faible des deux montants, donc 200 000 € pour cette entreprise.",
   "Faux : l'indisponibilité totale de plus de 30 minutes (article 7) est un critère supplémentaire propre au cloud, qui ne remplace pas les critères communs de l'article 3.",
   "Faux : la règle de récurrence de l'article 4 sert à agréger des incidents qui, seuls, n'atteignent pas le seuil. Elle n'est pas nécessaire ici.",
   "Juste : la perte dépasse le seuil le plus faible des deux, l'incident est donc important."
  ],
  "source": "fiches-aller-plus-loin/02-NIS2.md, section 7 (Règlement d'exécution 2024/2690, art. 3, 4 et 7) et questions d'auto-évaluation n° 5"
 },
 {
  "id": "apl-m3-11",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : ENISA et ReCyF",
  "question": "Dans le guide technique de l'ENISA (juin 2025), quelles rubriques accompagnent chaque exigence reprise du règlement d'exécution 2024/2690 ?",
  "options": [
   "Exigence, contrôle ISO 27002 équivalent, niveau de maturité",
   "Guidance (conseils), Examples of evidence (exemples de preuves) et Tips (astuces)",
   "Objectif, moyens acceptables de conformité (MAC), applicabilité EE ou EI",
   "Risque, mesure, indicateur de performance"
  ],
  "answers": [
   1
  ],
  "explanation": "Le guide reprend l'exigence du règlement dans un encadré, puis la complète par trois rubriques : Guidance, Examples of evidence et Tips. Ces rubriques sont indicatives : les remplir ne vaut pas conformité.",
  "options_explanations": [
   "Faux : la correspondance avec ISO 27002 figure dans une table Excel séparée, et elle n'indique pas d'équivalence. Le guide ne donne pas de niveau de maturité.",
   "Juste : ce sont les trois rubriques de présentation de chaque exigence.",
   "Faux : objectifs, MAC et applicabilité EE ou EI sont la structure de ReCyF, le référentiel de l'ANSSI, pas celle du guide ENISA.",
   "Faux : cette structure n'est pas celle décrite pour le guide ENISA."
  ],
  "source": "fiches-aller-plus-loin/03-ENISA-ReCyF.md, section 1.3 (Présentation de chaque exigence)"
 },
 {
  "id": "apl-m3-12",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : ENISA et ReCyF",
  "question": "Une entreprise certifiée ISO/IEC 27001 affirme que la table de correspondance de l'ENISA prouve sa conformité NIS2. Que faut-il lui répondre ?",
  "options": [
   "Elle a raison, car la table établit une équivalence entre les contrôles ISO et les exigences du règlement 2024/2690",
   "Elle a raison, car la certification ISO 27001 vaut présomption de conformité à NIS2",
   "Elle a tort : la table indique seulement qu'une exigence et un contrôle portent sur le même sujet, sans équivalence ni couverture complète ; il faut analyser les écarts",
   "Elle a tort, car la table ne couvre que le NIST CSF 2.0 et pas ISO 27001"
  ],
  "answers": [
   2
  ],
  "explanation": "Le guide ENISA précise qu'une correspondance signifie que l'exigence et le contrôle portent sur le même sujet, pas qu'ils sont équivalents ni que la norme couvre tout le règlement. Une certification ISO 27001 ne vaut donc pas automatiquement conformité NIS2 ; ReCyF l'admet comme un moyen possible de démontrer sa conformité, sans automatisme.",
  "options_explanations": [
   "Faux : c'est précisément ce que le guide exclut, la correspondance n'est pas une équivalence.",
   "Faux : la fiche NIS2 rapporte que l'ISO 27001 peut servir d'outil, mais sans présomption de conformité.",
   "Juste : c'est la limite expressément posée par l'ENISA.",
   "Faux : la table couvre ISO/IEC 27001:2022 et 27002:2022, le NIST CSF 2.0, l'ETSI EN 319 401 et le CEN/TS 18026:2024."
  ],
  "source": "fiches-aller-plus-loin/03-ENISA-ReCyF.md, section 1.8 (Correspondances avec les normes)"
 },
 {
  "id": "apl-m3-13",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : ENISA et ReCyF",
  "question": "Comment les 20 objectifs de sécurité de ReCyF (Référentiel Cyber France de l'ANSSI) se répartissent-ils entre entités essentielles (EE) et entités importantes (EI) ?",
  "options": [
   "Les objectifs 1 à 15 s'appliquent aux EI et aux EE ; les objectifs 16 à 20 s'appliquent aux EE seulement",
   "Les objectifs 1 à 10 s'appliquent aux EI, les objectifs 11 à 20 aux EE",
   "Tous les objectifs s'appliquent de la même façon aux EE et aux EI ; seule l'intensité des contrôles diffère",
   "Les objectifs 1 à 15 s'appliquent aux EE seulement ; les objectifs 16 à 20 sont facultatifs pour tous"
  ],
  "answers": [
   0
  ],
  "explanation": "ReCyF compte 20 objectifs. Les objectifs 1 à 15 (gouvernance, maîtrise des SI, protection, défense) valent pour les EI et les EE. Les objectifs 16 à 20 (approche par les risques, audit, configuration, administration depuis des ressources dédiées, supervision) sont réservés aux EE, par proportionnalité.",
  "options_explanations": [
   "Juste : c'est la répartition indiquée dans le document de suivi des modifications de ReCyF.",
   "Faux : le découpage n'est pas 10/10, et les EE sont soumises aussi aux objectifs communs.",
   "Faux : la différence ne tient pas qu'aux contrôles. Cinq objectifs sont réservés aux EE, et de nombreux MAC des objectifs communs le sont aussi.",
   "Faux : c'est inversé. Les objectifs 1 à 15 sont communs, et les objectifs 16 à 20 sont obligatoires pour les EE."
  ],
  "source": "fiches-aller-plus-loin/03-ENISA-ReCyF.md, sections 2.2 et 2.3 (Structure de ReCyF ; EE et EI)"
 },
 {
  "id": "apl-m3-14",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : ENISA et ReCyF",
  "question": "Dans ReCyF, qu'est-ce qui est obligatoire pour une entité ?",
  "options": [
   "Les moyens acceptables de conformité (MAC), sans possibilité de démontrer la conformité autrement",
   "Uniquement la certification ISO/IEC 27001:2022",
   "Rien, car ReCyF n'est qu'un guide européen non contraignant",
   "Les objectifs, alors que les MAC ne le sont pas, sauf exceptions ; l'entité peut démontrer sa conformité autrement, par exemple par une certification ISO 27001 ou une prestation qualifiée ANSSI"
  ],
  "answers": [
   3
  ],
  "explanation": "Dans ReCyF, les objectifs sont obligatoires et les MAC ne le sont pas, sauf exceptions. Une entité peut atteindre les objectifs par d'autres moyens, par exemple une certification ISO/IEC 27001:2022 ou le recours à une prestation qualifiée par l'ANSSI (PASSI, PACS).",
  "options_explanations": [
   "Faux : les MAC sont des moyens recommandés, pas des obligations générales, et d'autres moyens de démonstration sont admis.",
   "Faux : l'ISO 27001 est une option parmi d'autres pour démontrer la conformité, pas une obligation.",
   "Faux : ReCyF est un référentiel français de l'ANSSI, pas un guide européen. C'est le guide de l'ENISA qui est non contraignant. ReCyF reste certes un document de travail tant que la transposition n'est pas achevée.",
   "Juste : c'est la logique objectifs obligatoires et MAC recommandés décrite dans la fiche."
  ],
  "source": "fiches-aller-plus-loin/03-ENISA-ReCyF.md, section 2.3 (Entités essentielles et entités importantes)"
 },
 {
  "id": "apl-m3-15",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : ENISA et ReCyF",
  "question": "Quel exemple de seuil d'alerte le guide ENISA donne-t-il pour la surveillance et la journalisation (exigence 3.2.4) ?",
  "options": [
   "3 verrouillages de compte ou plus en 15 minutes",
   "Une indisponibilité totale du service de plus de 30 minutes",
   "Une perte financière directe supérieure à 500 000 €",
   "10 tentatives de connexion échouées en 24 heures"
  ],
  "answers": [
   0
  ],
  "explanation": "Le guide ENISA illustre l'exigence 3.2.4 par des seuils chiffrés : 3 verrouillages de compte ou plus en 15 minutes, ou un pic de trafic de plus de 50 % au-dessus de la normale sur 10 minutes. Ce sont des exemples indicatifs.",
  "options_explanations": [
   "Juste : c'est l'un des deux exemples cités par le guide.",
   "Faux : c'est un critère d'incident important pour les fournisseurs de cloud dans le règlement 2024/2690 (article 7), pas un seuil d'alerte de surveillance.",
   "Faux : c'est un critère d'incident important de l'article 3 du règlement 2024/2690.",
   "Faux : ce n'est pas l'exemple retenu par le guide. Pour les verrouillages de compte, il donne un seuil de 3 verrouillages ou plus en 15 minutes, sur une fenêtre bien plus courte que 24 heures."
  ],
  "source": "fiches-aller-plus-loin/03-ENISA-ReCyF.md, section 1.6 (Zoom : preuve opérationnelle, seuils d'alerte 3.2.4)"
 },
 {
  "id": "apl-m3-16",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : CRA",
  "question": "Un fabricant a connaissance d'une vulnérabilité activement exploitée dans son produit un lundi. Le correctif est publié dix jours plus tard. Selon l'article 14 du CRA, quand doit-il remettre le rapport final ?",
  "options": [
   "1 mois après la notification de 72 heures",
   "Au plus tard 14 jours après la mise à disposition du correctif, soit environ 24 jours après la prise de connaissance",
   "14 jours après la prise de connaissance, soit avant même la publication du correctif",
   "72 heures après la publication du correctif"
  ],
  "answers": [
   1
  ],
  "explanation": "Pour une vulnérabilité activement exploitée, l'article 14(2) prévoit une alerte précoce sous 24 h, une notification sous 72 h, puis un rapport final au plus tard 14 jours après la mise à disposition d'une mesure corrective ou d'atténuation. Les signalements vont au CSIRT coordinateur et à l'ENISA via la plateforme unique.",
  "options_explanations": [
   "Faux : le délai d'un mois après la notification concerne les incidents graves dans le CRA (et les incidents importants dans NIS2), pas les vulnérabilités activement exploitées.",
   "Juste : les 14 jours courent à partir de la disponibilité du correctif.",
   "Faux : le point de départ n'est pas la découverte mais la mise à disposition du correctif.",
   "Faux : 72 heures est le délai de la notification, calculé depuis la prise de connaissance."
  ],
  "source": "fiches-aller-plus-loin/04-CRA.md, section 4 (Signalement, art. 14) et questions d'auto-évaluation Q1"
 },
 {
  "id": "apl-m3-17",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : CRA",
  "question": "Plusieurs réponses possibles. Quelles affirmations sur les obligations du fabricant (article 13 du CRA) sont exactes ?",
  "options": [
   "La période de support dure au moins 5 ans, sauf si la durée d'utilisation prévue du produit est plus courte",
   "Chaque mise à jour de sécurité reste disponible 10 ans après sa publication, ou pendant le reste de la période de support si celle-ci est plus longue",
   "Le fabricant doit rendre public le SBOM (nomenclature logicielle) de chaque produit",
   "La date de fin du support, au moins le mois et l'année, est indiquée clairement au moment de l'achat"
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "L'article 13 fixe une période de support d'au moins 5 ans (13(8)), la disponibilité de chaque mise à jour de sécurité pendant 10 ans ou le reste du support (13(9)) et l'indication de la date de fin de support au moment de l'achat (13(19)). Le SBOM peut être demandé par les autorités mais n'a pas à être rendu public.",
  "options_explanations": [
   "Juste : c'est la règle de l'article 13(8).",
   "Juste : c'est la règle de l'article 13(9).",
   "Faux : selon le considérant 77, le SBOM n'a pas à être rendu public ; les autorités peuvent le demander (13(24)-(25)).",
   "Juste : c'est l'obligation de l'article 13(19)."
  ],
  "source": "fiches-aller-plus-loin/04-CRA.md, section 3 (Obligations du fabricant, art. 13)"
 },
 {
  "id": "apl-m3-18",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : CRA",
  "question": "Lequel de ces produits relève des produits critiques de l'annexe IV du CRA, selon le règlement d'exécution 2025/2392 ?",
  "options": [
   "Un pare-feu applicatif",
   "Un gestionnaire de mots de passe",
   "Un terminal de paiement",
   "Un hyperviseur de type 1"
  ],
  "answers": [
   2
  ],
  "explanation": "L'annexe IV (produits critiques) compte trois catégories : dispositifs matériels avec boîtier de sécurité (terminaux de paiement, HSM, tachygraphes), passerelles de compteurs intelligents et autres dispositifs de sécurité avancée, cartes à puce et éléments sécurisés. La Commission peut leur imposer une certification européenne de niveau au moins substantiel.",
  "options_explanations": [
   "Faux : les pare-feu, y compris applicatifs, sont des produits importants de classe II.",
   "Faux : les gestionnaires de mots de passe sont des produits importants de classe I (point 3).",
   "Juste : le terminal de paiement est cité comme dispositif matériel avec boîtier de sécurité, première catégorie de l'annexe IV.",
   "Faux : les hyperviseurs et moteurs de conteneurs sont des produits importants de classe II."
  ],
  "source": "fiches-aller-plus-loin/04-CRA.md, section 5 (Produits importants et critiques, classes et exemples du RE 2025/2392)"
 },
 {
  "id": "apl-m3-19",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : CRA",
  "question": "Quel est le plafond d'amende prévu par l'article 64 du CRA pour un manquement aux obligations de signalement de l'article 14 ?",
  "options": [
   "10 000 000 € ou 2 % du chiffre d'affaires annuel mondial",
   "5 000 000 € ou 1 % du chiffre d'affaires annuel mondial",
   "7 000 000 € ou 1,4 % du chiffre d'affaires annuel mondial",
   "15 000 000 € ou 2,5 % du chiffre d'affaires annuel mondial, le montant le plus élevé s'appliquant"
  ],
  "answers": [
   3
  ],
  "explanation": "L'article 64(2) fixe le plafond le plus haut, 15 M€ ou 2,5 % du CA annuel mondial, pour les exigences essentielles et les obligations des articles 13 et 14. L'article 64(10) exempte toutefois les micro et petites entreprises qui manquent seulement l'alerte de 24 h, ainsi que les stewards de logiciels libres.",
  "options_explanations": [
   "Faux : ce plafond (64(3)) vise les autres obligations, notamment celles des mandataires, importateurs et distributeurs. C'est aussi le montant de NIS2 pour les entités essentielles, d'où la confusion.",
   "Faux : ce plafond (64(4)) vise les informations inexactes, incomplètes ou trompeuses fournies aux organismes notifiés ou aux autorités.",
   "Faux : ce sont les montants de NIS2 pour les entités importantes, pas ceux du CRA.",
   "Juste : c'est le plafond de l'article 64(2), qui couvre l'article 14."
  ],
  "source": "fiches-aller-plus-loin/04-CRA.md, section 7 (Sanctions, art. 64)"
 },
 {
  "id": "apl-m3-20",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : CRA",
  "question": "Depuis quelle date les obligations de signalement de l'article 14 du CRA s'appliquent-elles ?",
  "options": [
   "Le 10 décembre 2024, date d'entrée en vigueur du règlement",
   "Le 11 juin 2026",
   "Le 11 septembre 2026",
   "Le 11 décembre 2027"
  ],
  "answers": [
   2
  ],
  "explanation": "L'article 71(2) fixe l'application de l'article 14 au 11 septembre 2026. Ces obligations visent aussi les produits mis sur le marché avant le 11 décembre 2027 (article 69(3)), alors que le reste du CRA ne vise ces produits qu'en cas de modification substantielle.",
  "options_explanations": [
   "Faux : le 10 décembre 2024 est la date d'entrée en vigueur, pas celle d'application des obligations.",
   "Faux : le 11 juin 2026 est la date d'application du chapitre IV sur la notification des organismes d'évaluation de la conformité.",
   "Juste : c'est la date d'application de l'article 14.",
   "Faux : le 11 décembre 2027 est la date d'application générale du règlement."
  ],
  "source": "fiches-aller-plus-loin/04-CRA.md, section 8 (Calendrier, art. 71 et 69)"
 },
 {
  "id": "m1-01",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Selon la frise d'évolution du paysage réglementaire, combien d'entreprises sont concernées directement par NIS2 en Europe ?",
  "options": [
   "Environ 40 000 entreprises",
   "Près de 1,8 million d'entreprises",
   "Plus de 400 000 entreprises",
   "Uniquement les opérateurs d'importance vitale, soit quelques centaines d'entités"
  ],
  "answers": [
   2
  ],
  "explanation": "La diapo indique que plus de 400 000 entreprises sont concernées directement par NIS2 en Europe. Elle ajoute que près de 1,8 million d'entreprises le sont de manière indirecte, en tant que fournisseurs. Ce chiffre illustre l'élargissement considérable du périmètre par rapport à la première directive NIS.",
  "options_explanations": [
   "Faux : ce chiffre est dix fois inférieur à celui de la diapo (plus de 400 000).",
   "Faux, mais piège classique : 1,8 million correspond aux entreprises concernées de manière indirecte (fournisseurs), pas directement.",
   "Juste : la diapo indique « +400 000 entreprises concernées directement par NIS2 en Europe ».",
   "Faux : NIS2 dépasse très largement le cercle des seuls opérateurs d'importance vitale, comme le montrent les volumes cités."
  ],
  "source": "Module 1, diapo 8"
 },
 {
  "id": "m1-02",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Sur la frise d'évolution du paysage réglementaire présentée en cours, quelle association texte et année est correcte ?",
  "options": [
   "Loi « Godfrain » : 1993",
   "RGPD : 2016",
   "Cybersecurity Act : 2022",
   "Directive NIS : 2018"
  ],
  "answers": [
   3
  ],
  "explanation": "La frise place la directive NIS en 2018, la même année que le RGPD et l'Appel de Paris (novembre 2018). La loi Godfrain y est datée de 1988, la loi Sapin 2 de 2016 et le Cybersecurity Act de 2019. La diapo souligne aussi que plus de 4 nouvelles réglementations européennes sont apparues en seulement 2 années.",
  "options_explanations": [
   "Faux : la loi Godfrain est datée de 1988 ; 1993 est l'année de la loi Sapin (la première).",
   "Faux : la frise situe le RGPD en 2018 ; c'est la loi Sapin 2 qui y figure en 2016.",
   "Faux : la frise date le Cybersecurity Act de 2019 ; 2022 correspond à NIS 2, DORA et la directive REC.",
   "Juste : la frise indique « NIS Directive – 2018 »."
  ],
  "source": "Module 1, diapo 8"
 },
 {
  "id": "m1-03",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "D'après les observations de l'ANSSI pour 2025, quelle affirmation sur les attaques DDoS est correcte ?",
  "options": [
   "Elles restent l'action malveillante la plus fréquente à des fins de déstabilisation, et sont de plus en plus menées par des cybercriminels.",
   "Elles ont fortement augmenté en 2025 par rapport à 2024 et restent l'apanage exclusif des hacktivistes.",
   "Elles consistent à chiffrer les données d'une victime pour exiger une rançon.",
   "Elles se déroulent désormais sur des temps longs, ce qui facilite leur qualification et leur limitation."
  ],
  "answers": [
   0
  ],
  "explanation": "L'ANSSI décrit le DDoS comme l'action malveillante la plus fréquente à des fins de déstabilisation en 2025, malgré une baisse notable par rapport à 2024. Traditionnellement le fait d'hacktivistes, ces attaques sont de plus en plus menées par des cybercriminels. Elles sont d'envergure croissante et réalisées sur des temps courts, ce qui complique leur qualification.",
  "options_explanations": [
   "Juste : c'est exactement le constat de la diapo, qui cite l'exemple de NoName057 contre des sites danois en novembre 2025.",
   "Faux : la diapo parle d'une baisse notable par rapport à 2024, et précise qu'elles ne sont plus le seul fait des hacktivistes.",
   "Faux : cette définition est celle du rançongiciel ; le DDoS vise à saturer les machines de requêtes superflues.",
   "Faux : c'est l'inverse, les attaques sont réalisées sur des temps courts, ce qui rend complexes leur qualification et leur limitation."
  ],
  "source": "Module 1, diapos 9 et 10"
 },
 {
  "id": "m1-04",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Selon le Panorama de la cybermenace 2025 de l'ANSSI, quelle souche de rançongiciel est la plus représentée parmi les compromissions portées à sa connaissance ?",
  "options": [
   "LockBit 3.0",
   "Akira",
   "Pegasus",
   "Qilin"
  ],
  "answers": [
   3
  ],
  "explanation": "La diapo classe les souches les plus représentées : Qilin (21 %), Akira (9 %) et LockBit 3.0 (5 %). L'ANSSI a eu connaissance de 128 compromissions par rançongiciel en 2025, en légère baisse par rapport à 2024. Plus d'une dizaine de souches ont été observées pour la première fois.",
  "options_explanations": [
   "Faux : LockBit 3.0 figure dans le classement, mais en troisième position avec 5 %.",
   "Faux : Akira est deuxième avec 9 %.",
   "Faux : Pegasus est un logiciel espion ciblant les mobiles, cité dans la partie smart device, pas un rançongiciel.",
   "Juste : Qilin arrive en tête avec 21 % ; la diapo note même qu'un acteur étatique (Moonstone Sleet) l'a utilisée."
  ],
  "source": "Module 1, diapo 12"
 },
 {
  "id": "m1-05",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Parmi ces constats de l'ANSSI sur les vulnérabilités en 2025, lesquels figurent dans le cours ? Plusieurs réponses possibles.",
  "options": [
   "La publication de vulnérabilités est en hausse de 18 % par an depuis 2020.",
   "Seules 6 % des vulnérabilités publiées sont exploitées.",
   "Environ 29 % des vulnérabilités exploitées en 2025 l'auraient été le jour même ou avant leur publication.",
   "Plus de 6 200 interfaces d'administration étaient exposées en France fin 2025."
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "La diapo cite une hausse de 18 % par an des publications depuis 2020, dont seules 6 % sont exploitées, et environ 29 % de vulnérabilités exploitées le jour même ou avant leur publication. Elle mentionne aussi plus de 6 200 actifs encore vulnérables aux principales failles de 2023-2024, et plus de 3 700 interfaces d'administration exposées. La dernière proposition mélange ces deux chiffres.",
  "options_explanations": [
   "Juste : chiffre donné tel quel sur la diapo.",
   "Juste : la diapo précise « seules 6 % sont exploitées ».",
   "Juste : ce chiffre de 29 % est repris dans la synthèse « une menace qui n'épargne personne ».",
   "Faux : 6 200 correspond aux actifs encore vulnérables ; les interfaces d'administration exposées sont plus de 3 700."
  ],
  "source": "Module 1, diapos 14 et 20"
 },
 {
  "id": "m1-06",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Comment le cours définit-il une attaque « 0 day » ?",
  "options": [
   "Une attaque qui teste l'une après l'autre chaque combinaison possible d'un mot de passe pour un identifiant donné.",
   "Une attaque qui exploite une faille de sécurité inconnue ou fraîchement découverte, donc non encore corrigée par les développeurs.",
   "Une attaque qui inonde de requêtes superflues les machines ciblées pour empêcher le traitement des requêtes légitimes.",
   "Une attaque lancée le jour même de la mise en production d'un nouveau système, avant sa recette sécurité."
  ],
  "answers": [
   1
  ],
  "explanation": "Le cours définit le 0 day comme l'exploitation d'une faille inconnue ou « fraîchement découverte » (0 jour depuis sa découverte) pour accéder à un système ou à des données sensibles. Ces failles étant inconnues des développeurs, elles ne sont pas corrigées. L'ANSSI cite comme exemple SharePoint (« ToolShell »), exploité en jour-zéro dès fin juin 2025.",
  "options_explanations": [
   "Faux : c'est la définition de l'attaque par force brute.",
   "Juste : c'est la définition donnée sur la diapo.",
   "Faux : c'est la définition du DDoS.",
   "Faux : le « 0 » renvoie au nombre de jours écoulés depuis la découverte de la faille, pas à la date de mise en production."
  ],
  "source": "Module 1, diapos 13 et 14"
 },
 {
  "id": "m1-07",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "En quoi consiste la technique d'ingénierie sociale « ClickFix » observée par l'ANSSI en 2025 ?",
  "options": [
   "L'attaquant obtient le transfert de la ligne téléphonique de la victime vers une carte SIM qu'il contrôle.",
   "L'attaquant envoie des demandes d'authentification MFA répétées jusqu'à ce que la victime finisse par accepter.",
   "La victime exécute elle-même une commande malveillante, souvent présentée comme un faux captcha.",
   "Un faux support informatique incite l'employé à installer un outil d'accès à distance (RMM)."
  ],
  "answers": [
   2
  ],
  "explanation": "Avec ClickFix, la victime exécute elle-même une commande malveillante, par exemple via un faux captcha. Cette technique est en hausse en 2025 et utilisée aussi bien par des cybercriminels que par des acteurs étatiques comme APT28 ou Callisto. Les autres propositions décrivent d'autres techniques d'ingénierie sociale citées sur la même diapo.",
  "options_explanations": [
   "Faux : c'est le SIM-swapping, cité parmi les techniques avancées de 2025.",
   "Faux : c'est la « MFA fatigue », également citée, mais distincte de ClickFix.",
   "Juste : c'est la définition donnée sur la diapo.",
   "Faux : le faux support incitant à télécharger un outil RMM est un autre vecteur initial de compromission cité sur la diapo."
  ],
  "source": "Module 1, diapo 16"
 },
 {
  "id": "m1-08",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Combien d'incidents l'ANSSI a-t-elle traités en 2025, et quel secteur en concentre la plus grande part ?",
  "options": [
   "3 586 incidents, dont 34 % dans la santé",
   "1 366 incidents, dont 34 % dans l'éducation et la recherche",
   "1 366 incidents, dont 48 % dans les PME, TPE et ETI",
   "1 112 incidents, dont 24 % dans les ministères et collectivités territoriales"
  ],
  "answers": [
   1
  ],
  "explanation": "L'ANSSI a traité 1 366 incidents en 2025 (contre 1 361 en 2024). 76 % d'entre eux se concentrent dans quatre secteurs : éducation et recherche (34 %), ministères et collectivités territoriales (24 %), santé (10 %) et télécommunications (9 %). Les 3 586 correspondent aux événements de sécurité, pas aux incidents.",
  "options_explanations": [
   "Faux : 3 586 est le nombre d'événements de sécurité traités (en baisse de 18 %), et la santé ne représente que 10 % des incidents.",
   "Juste : 1 366 incidents, dont 34 % dans l'éducation et la recherche.",
   "Faux : le chiffre de 48 % concerne la part des PME, TPE et ETI parmi les victimes de rançongiciel, pas la répartition des incidents.",
   "Faux : 1 112 est le chiffre de 2023 ; les ministères et collectivités représentent bien 24 %, mais arrivent en deuxième position."
  ],
  "source": "Module 1, diapos 18, 19 et 20"
 },
 {
  "id": "m1-09",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Parmi ces usages de l'intelligence artificielle, lequel le cours classe-t-il comme un levier pour les attaquants ?",
  "options": [
   "La détection d'anomalies en continu",
   "La sensibilisation sur mesure",
   "La remédiation accélérée",
   "Les deepfakes voix et vidéo"
  ],
  "answers": [
   3
  ],
  "explanation": "Le cours oppose les atouts de l'IA pour la défense (détection d'anomalies, réponse automatisée, analyse rapide de la menace, remédiation accélérée, sensibilisation sur mesure) aux leviers pour les attaquants (phishing hyper-personnalisé, deepfakes, malwares générés par l'IA, attaques automatisées, fuites de données via l'IA). L'IA générative a abaissé la barrière d'entrée et accéléré la vitesse et l'échelle des attaques.",
  "options_explanations": [
   "Faux : c'est un atout pour la défense.",
   "Faux : la sensibilisation sur mesure figure parmi les atouts pour la défense, même si le phishing hyper-personnalisé en est le pendant offensif.",
   "Faux : c'est un atout pour la défense.",
   "Juste : les deepfakes voix et vidéo sont listés parmi les leviers pour les attaquants."
  ],
  "source": "Module 1, diapo 29"
 },
 {
  "id": "m1-10",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Quel profil de hacker le cours décrit-il comme se situant entre les deux camps, sans intention nécessairement malveillante mais pouvant franchir la ligne de l'illégalité par ses techniques ?",
  "options": [
   "Le Grey Hat",
   "Le White Hat",
   "Le Script Kiddie",
   "L'hacktiviste"
  ],
  "answers": [
   0
  ],
  "explanation": "Le Grey Hat se trouve entre le White Hat (expert bienveillant qui alerte l'entité concernée) et le Black Hat (cybercriminel qui exploite les failles). Sans avoir nécessairement de mauvaises intentions, il peut franchir la ligne de l'illégalité, notamment par les techniques qu'il emploie.",
  "options_explanations": [
   "Juste : c'est la définition du Grey Hat donnée en cours.",
   "Faux : le White Hat, ou hacker éthique, alerte l'entité et l'aide à colmater la faille, sans franchir la ligne de l'illégalité.",
   "Faux : le Script Kiddie est un néophyte opportuniste qui utilise des outils développés par d'autres.",
   "Faux : l'hacktiviste agit à des fins politiques ; ses pratiques peuvent être légales ou non, mais il est défini par sa cause, pas par sa position entre deux camps."
  ],
  "source": "Module 1, diapos 22 et 23"
 },
 {
  "id": "m1-11",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Un salarié transmet par négligence un fichier client à une adresse externe. Dans quelle catégorie d'acteurs de la menace le cours range-t-il ce type de cas ?",
  "options": [
   "Les acteurs opportunistes",
   "Les acteurs spécialisés",
   "Les menaces internes",
   "Les hacktivistes"
  ],
  "answers": [
   2
  ],
  "explanation": "Le cours décrit les menaces internes comme motivées par le profit, la vengeance, la coercition ou la négligence, avec pour modes d'action le vol de données, l'abus de privilèges, le sabotage ou la divulgation. Une divulgation par négligence relève donc de cette catégorie, même sans intention malveillante.",
  "options_explanations": [
   "Faux : les acteurs opportunistes sont motivés par la curiosité, le défi ou la reconnaissance et mènent des attaques non ciblées avec des outils publics.",
   "Faux : les acteurs spécialisés (courtiers en accès, développeurs de malwares, affiliés, blanchisseurs) monétisent un service cybercriminel.",
   "Juste : la négligence et la divulgation figurent explicitement parmi les motivations et modes d'action des menaces internes.",
   "Faux : les hacktivistes agissent pour une cause politique ou idéologique."
  ],
  "source": "Module 1, diapo 26"
 },
 {
  "id": "m1-12",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Dans la chaîne d'acteurs d'une cyberattaque présentée en cours, quel est le rôle du courtier en accès initial ?",
  "options": [
   "Il compromet un compte, un poste ou un équipement par phishing ou exploitation de vulnérabilité.",
   "Il qualifie l'accès obtenu puis le revend à d'autres cybercriminels.",
   "Il fournit le malware et l'infrastructure utilisés par l'affilié pour déployer le rançongiciel.",
   "Il copie les informations sensibles et les prépare pour l'extorsion."
  ],
  "answers": [
   1
  ],
  "explanation": "La chaîne comporte six étapes : obtenir un accès, revendre l'accès, étendre l'intrusion, exfiltrer les données, déployer le rançongiciel et monétiser l'attaque. Le courtier en accès initial intervient à l'étape 2 : l'accès est qualifié puis revendu à d'autres cybercriminels. Cette spécialisation illustre la professionnalisation de l'écosystème.",
  "options_explanations": [
   "Faux : c'est l'étape 1, la compromission initiale, qui précède l'intervention du courtier.",
   "Juste : c'est la description de l'étape 2 sur la diapo.",
   "Faux : cela correspond à l'opérateur de Ransomware-as-a-Service, dont l'affilié utilise les outils à l'étape 5.",
   "Faux : c'est l'étape 4, assurée par un spécialiste du vol de données."
  ],
  "source": "Module 1, diapo 27"
 },
 {
  "id": "m1-13",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Autour de quelles trois motivations l'ANSSI structure-t-elle son Panorama de la cybermenace 2025 ?",
  "options": [
   "Appât du gain, notoriété et idéologie",
   "Phishing, rançongiciel et DDoS",
   "Espionnage, sabotage et prépositionnement",
   "Extorsion de fonds, espionnage et déstabilisation"
  ],
  "answers": [
   3
  ],
  "explanation": "La diapo indique que l'ANSSI structure son Panorama 2025 autour de trois motivations : extorsion de fonds, espionnage et déstabilisation, dans un contexte où les frontières entre acteurs s'érodent. Le cours présente par ailleurs quatre grandes motivations générales : l'appât du gain, l'idéologie, l'espionnage économique et industriel, et la notoriété.",
  "options_explanations": [
   "Faux : ce sont trois des quatre motivations générales présentées par le cours, pas la grille de lecture de l'ANSSI.",
   "Faux : ce sont des techniques d'attaque, pas des motivations.",
   "Faux : ce sont des modes d'action attribués aux acteurs étatiques (APT), pas les trois axes du Panorama.",
   "Juste : c'est la structure du Panorama 2025 rappelée sur la diapo."
  ],
  "source": "Module 1, diapos 25 et 26"
 },
 {
  "id": "m1-14",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Parmi ces chiffres illustrant le risque cyber géopolitique, lesquels sont présentés dans le cours ? Plusieurs réponses possibles.",
  "options": [
   "86 % des dirigeants d'entreprise estiment que l'instabilité géostratégique provoquera probablement un cyberévénement catastrophique dans les deux prochaines années.",
   "Un conflit Chine/Taïwan aurait un impact d'environ 1,3 % sur le PIB mondial.",
   "Les pertes des entreprises étrangères ayant quitté la Russie après les sanctions sont estimées à 107 Md$.",
   "Le Forum économique mondial identifie les conflits armés entre États comme le risque mondial n° 1 en 2025."
  ],
  "answers": [
   0,
   2,
   3
  ],
  "explanation": "La diapo cite 86 % de dirigeants anticipant un cyberévénement catastrophique dans les deux ans, 107 Md$ de pertes pour les entreprises étrangères ayant quitté la Russie, et les conflits armés entre États comme risque n° 1 selon le Forum économique mondial. L'impact d'un conflit Chine/Taïwan est estimé à 6 à 9 % du PIB mondial ; 1,3 % est l'impact du conflit Russie/Ukraine.",
  "options_explanations": [
   "Juste : chiffre présenté tel quel sur la diapo.",
   "Faux : la diapo estime l'impact d'un conflit Chine/Taïwan à 6 à 9 % du PIB mondial ; 1,3 % correspond au conflit Russie/Ukraine.",
   "Juste : pertes estimées suite aux sanctions consécutives à l'invasion de l'Ukraine en février 2022.",
   "Juste : la diapo indique « N° 1, risque mondial en 2025 » pour les conflits armés entre États."
  ],
  "source": "Module 1, diapo 21"
 },
 {
  "id": "m1-15",
  "category": "slides",
  "theme": "Module 1 : introduction",
  "question": "Parmi les mesures présentées pour accroître le niveau de cybersécurité des organisations, à quoi correspond la mesure « Sécuriser les connexions » ?",
  "options": [
   "Déployer l'authentification à double facteur pour accéder aux systèmes ou données sensibles, par exemple avec la mise en place d'un VPN.",
   "Mettre à jour régulièrement les appareils avec les derniers correctifs.",
   "S'assurer que le réseau Wi-Fi domestique des employés est protégé par un mot de passe fort.",
   "Disposer d'une licence de logiciels antivirus et anti-programmes malveillants sur les ordinateurs personnels."
  ],
  "answers": [
   0
  ],
  "explanation": "Le cours présente six mesures : politiques de sécurité, sensibilisation des employés, mise à jour des appareils, sécurisation des connexions, protections antivirus et sécurisation du réseau domestique. « Sécuriser les connexions » consiste à déployer l'authentification à double facteur, par exemple via un VPN, pour ajouter une couche de sécurité. L'ANSSI rappelle d'ailleurs que les comptes VPN sans authentification forte sont un vecteur d'intrusion privilégié.",
  "options_explanations": [
   "Juste : c'est la description de la mesure « Sécuriser les connexions ».",
   "Faux : c'est la mesure « Mettre à jour les appareils ».",
   "Faux : c'est la mesure « Sécuriser le réseau domestique », proche mais distincte puisqu'elle vise le Wi-Fi des employés en télétravail.",
   "Faux : c'est la mesure « Installer des protections antivirus »."
  ],
  "source": "Module 1, diapos 14, 30 et 31"
 },
 {
  "id": "m2-01",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Selon le cours, quelle affirmation décrit correctement la relation entre gouvernance IT et cybergouvernance ?",
  "options": [
   "La cybergouvernance englobe la gouvernance IT, car la sécurité concerne l'ensemble des activités de l'organisation.",
   "Gouvernance IT et cybergouvernance sont deux termes synonymes qui désignent la gestion globale des systèmes d'information.",
   "La cybergouvernance est un aspect spécifique de la gouvernance IT : la gouvernance IT couvre un périmètre plus large, la cybergouvernance se concentre sur la sécurité numérique et la résilience face aux cybermenaces.",
   "La gouvernance IT est orientée vers la gestion des incidents de cybersécurité, alors que la cybergouvernance pilote les projets et la performance des services."
  ],
  "answers": [
   2
  ],
  "explanation": "La diapo présente la cybergouvernance comme « un aspect spécifique de la Gouvernance IT ». La gouvernance IT vise l'alignement des SI, des infrastructures et des processus IT sur les objectifs stratégiques, et inclut la gestion des ressources, des projets et de la performance des services. La cybergouvernance est orientée vers la gestion des risques, des menaces et des incidents de cybersécurité.",
  "options_explanations": [
   "Faux : c'est l'inverse, la gouvernance IT englobe un périmètre plus large que la cybergouvernance.",
   "Faux : la diapo distingue clairement les deux notions, la cybergouvernance n'étant qu'une partie de la gouvernance IT.",
   "Juste : c'est la conclusion explicite de la diapo, la cybergouvernance garantissant la sécurité informatique et la résilience face aux attaques.",
   "Faux : les rôles sont inversés. La gestion des projets et de la performance des services relève de la gouvernance IT, la gestion des incidents de cybersécurité relève de la cybergouvernance."
  ],
  "source": "Module 2, diapo 5"
 },
 {
  "id": "m2-02",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Parmi les propositions suivantes, laquelle ne fait pas partie des dix attributs d'une cybergouvernance efficace présentés dans le cours ?",
  "options": [
   "Gestion des identités et des accès",
   "Collaboration externe et partenariats",
   "Externalisation complète de la sécurité auprès d'un prestataire",
   "Culture de la cybersécurité et sensibilisation"
  ],
  "answers": [
   2
  ],
  "explanation": "Les dix attributs listés sont : management de la cybersécurité, gestion des risques numériques, conformité et régulation, gestion des données et de la confidentialité, gestion des identités et des accès, sécurité des infrastructures et des systèmes, culture de la cybersécurité et sensibilisation, collaboration externe et partenariats, gestion de la résilience et de la continuité des activités, évaluation et amélioration continue. L'externalisation complète de la sécurité n'en fait pas partie.",
  "options_explanations": [
   "Fait partie des attributs : c'est l'attribut n°5.",
   "Fait partie des attributs : c'est l'attribut n°8. On pourrait la confondre avec de l'externalisation, mais il s'agit de coopérer avec l'écosystème, pas de déléguer sa sécurité.",
   "Ne fait pas partie des attributs : c'est la bonne réponse. Le cours insiste au contraire sur l'implication de nombreux acteurs internes.",
   "Fait partie des attributs : c'est l'attribut n°7."
  ],
  "source": "Module 2, diapo 6"
 },
 {
  "id": "m2-03",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Dans l'exemple d'exigences réglementaires présenté, que prévoit l'article 20.1 de NIS 2 concernant les organes de direction des entités essentielles et importantes ?",
  "options": [
   "Ils délèguent au RSSI l'approbation des mesures de gestion des risques et en sont ainsi déchargés.",
   "Ils approuvent les mesures de gestion des risques en matière de cybersécurité prévues à l'article 21, supervisent leur mise en œuvre et peuvent être tenus responsables en cas de violation.",
   "Ils doivent obtenir une certification ISO 27001 dans un délai de trois ans.",
   "Ils sont uniquement informés a posteriori des incidents de cybersécurité significatifs."
  ],
  "answers": [
   1
  ],
  "explanation": "L'article 20.1 (thème « Gouvernance », sujet « Implication des organes de direction ») impose que les organes de direction approuvent les mesures de gestion des risques prises pour se conformer à l'article 21, supervisent leur mise en œuvre et puissent être tenus responsables de la violation de cet article. Cela illustre que la cybergouvernance engage la direction.",
  "options_explanations": [
   "Faux : la responsabilité reste aux organes de direction, qui doivent eux-mêmes approuver et superviser.",
   "Juste : c'est le contenu de l'article 20.1 reproduit sur la diapo.",
   "Faux : l'article 20 reproduit sur la diapo ne mentionne aucune certification ; la durée de 3 ans correspond à la validité d'une certification ISO 27001 (diapo 14), sans lien avec l'article 20.",
   "Faux : l'article exige une implication active (approbation et supervision), pas une simple information."
  ],
  "source": "Module 2, diapo 7"
 },
 {
  "id": "m2-04",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Que prévoit l'article 20.2 de NIS 2 en matière de formation ? Plusieurs réponses possibles.",
  "options": [
   "Les membres des organes de direction des entités essentielles et importantes sont tenus de suivre une formation.",
   "Les entités sont encouragées à offrir régulièrement une formation similaire aux membres de leur personnel.",
   "Seul le RSSI est tenu de suivre une formation, les dirigeants en étant dispensés.",
   "La formation doit permettre d'acquérir des connaissances et compétences suffisantes pour déterminer les risques et évaluer les pratiques de gestion des risques et leur impact sur les services."
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "L'article 20.2 (« Formation des organes de direction ») oblige les membres des organes de direction à suivre une formation, et encourage les entités à proposer régulièrement une formation similaire au personnel. L'objectif est que chacun sache déterminer les risques et évaluer les pratiques de gestion des risques de cybersécurité ainsi que leur impact sur les services fournis.",
  "options_explanations": [
   "Juste : c'est l'obligation principale de l'article 20.2.",
   "Juste : pour le personnel, la formulation est une incitation (« ils encouragent ») et non une obligation, mais elle figure bien dans l'article.",
   "Faux : l'article vise précisément les membres des organes de direction ; le RSSI n'est pas mentionné.",
   "Juste : c'est la finalité de la formation telle que décrite sur la diapo."
  ],
  "source": "Module 2, diapo 7"
 },
 {
  "id": "m2-05",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Une organisation analyse la probabilité et l'impact des menaces potentielles, puis décide de segmenter ses réseaux et de durcir ses politiques de contrôle d'accès. Elle souhaite pouvoir s'adapter rapidement aux évolutions du cyberespace. Quelle approche de cybergouvernance applique-t-elle ?",
  "options": [
   "La cybergouvernance basée sur la conformité",
   "La cybergouvernance collaborative",
   "La cybergouvernance basée sur l'audit et le reporting",
   "La cybergouvernance basée sur les risques"
  ],
  "answers": [
   3
  ],
  "explanation": "Le cours décrit la cybergouvernance basée sur les risques par l'évaluation proactive des risques (probabilité et impact), la planification de mesures de réduction (segmentation des réseaux, gestion des vulnérabilités, contrôle d'accès strict) et sa flexibilité face aux évolutions rapides du cyberespace. Le scénario reprend ces trois éléments.",
  "options_explanations": [
   "Faux : l'approche par la conformité est centrée sur le respect des lois et régulations (par exemple le RGPD), les audits et la responsabilité légale, pas sur l'analyse probabilité et impact.",
   "Faux : l'approche collaborative repose sur le partage d'information et les partenariats entre acteurs de l'écosystème, absents du scénario.",
   "Faux : l'audit et le reporting sont une caractéristique de l'approche par la conformité, ce n'est pas l'un des trois types d'approche du cours.",
   "Juste : évaluation proactive, mesures de réduction et flexibilité sont les trois marqueurs de l'approche par les risques."
  ],
  "source": "Module 2, diapo 9"
 },
 {
  "id": "m2-06",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Quelles caractéristiques relèvent de la cybergouvernance collaborative selon le cours ? Plusieurs réponses possibles.",
  "options": [
   "Le partage d'information entre gouvernements, entreprises et organisations de sécurité.",
   "L'engagement des parties prenantes, qui permet une gestion des menaces plus efficace et une prise de décision plus rapide en cas de crise.",
   "Des initiatives à l'échelle nationale ou internationale impliquant des partenariats public-privé.",
   "La réalisation d'audits réguliers et de rapports détaillés sur le respect des normes de sécurité."
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "La diapo attribue trois traits à l'approche collaborative : partage de l'information, engagement des parties prenantes et approche collective de la cybersécurité via des partenariats public-privé. Les audits et rapports réguliers relèvent de l'approche basée sur la conformité. Le cours précise que chaque approche peut être utilisée selon les objectifs, les risques et le contexte législatif.",
  "options_explanations": [
   "Juste : c'est le premier point de l'approche collaborative.",
   "Juste : c'est le deuxième point de l'approche collaborative.",
   "Juste : c'est l'« approche collective de la cybersécurité » décrite sur la diapo.",
   "Faux : audit et reporting caractérisent la cybergouvernance basée sur la conformité."
  ],
  "source": "Module 2, diapo 9"
 },
 {
  "id": "m2-07",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Que signifie l'acronyme COBIT et quelle organisation l'a créé à l'origine ?",
  "options": [
   "Cybersecurity Objectives for Business and IT, créé par le NIST",
   "Control Objectives for Information and Technology, créé par l'ISACA",
   "Control Objectives for Information and Technology, créé par l'ISO",
   "Common Baseline for IT, créé par l'ANSSI"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapo indique que COBIT signifie Control Objectives for Information and Technology et qu'il a été créé à l'origine par l'ISACA (Information Systems Audit and Control Association). Il aide surtout les responsables informatiques à mettre en œuvre des pratiques de gestion des risques liés à leurs processus informatiques, et reste le cadre de référence pour la gouvernance informatique.",
  "options_explanations": [
   "Faux : le développé est inventé, et le NIST est à l'origine du Cybersecurity Framework, pas de COBIT.",
   "Juste : développé et organisation conformes à la diapo.",
   "Faux : le développé est correct, mais l'ISO publie la norme ISO 27001, pas COBIT.",
   "Faux : développé inventé ; l'ANSSI publie notamment la méthode EBIOS Risk Manager, pas COBIT."
  ],
  "source": "Module 2, diapo 12"
 },
 {
  "id": "m2-08",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Parmi ces propositions, laquelle ne fait pas partie des cinq piliers de COBIT présentés dans le cours ?",
  "options": [
   "Fusionner la gouvernance et la gestion en une seule fonction",
   "Couvrir l'entreprise de bout en bout",
   "Appliquer un référentiel unique et intégré",
   "Répondre aux besoins des parties prenantes"
  ],
  "answers": [
   0
  ],
  "explanation": "Les cinq piliers de COBIT sont : répondre aux besoins des parties prenantes, couvrir l'entreprise de bout en bout, appliquer un référentiel unique et intégré, faciliter une approche globale et distinguer la gouvernance de la gestion. Fusionner gouvernance et gestion contredit directement le cinquième pilier.",
  "options_explanations": [
   "Ne fait pas partie des piliers : c'est la bonne réponse, COBIT demande au contraire de distinguer la gouvernance de la gestion.",
   "Pilier de COBIT : il figure dans la liste de la diapo.",
   "Pilier de COBIT : il figure dans la liste de la diapo.",
   "Pilier de COBIT : la diapo précise qu'il s'agit de n'oublier aucun acteur de la chaîne."
  ],
  "source": "Module 2, diapo 12"
 },
 {
  "id": "m2-09",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Sur quelles fonctions repose le NIST Cybersecurity Framework (CSF) 2.0 ?",
  "options": [
   "Cinq fonctions : Identifier, Protéger, Détecter, Répondre, Récupérer",
   "Six fonctions : Planifier, Identifier, Protéger, Détecter, Répondre, Auditer",
   "Quatre fonctions : Planifier, Déployer, Contrôler, Améliorer",
   "Six fonctions : Gouverner, Identifier, Protéger, Détecter, Répondre, Récupérer"
  ],
  "answers": [
   3
  ],
  "explanation": "La diapo indique que le NIST CSF 2.0 repose sur six fonctions : Gouverner, Identifier, Protéger, Détecter, Répondre et Récupérer. Le cadre est destiné aux organisations de toutes tailles et de tous secteurs, et il ne prescrit pas comment atteindre les objectifs : il fournit des ressources en ligne pour choisir outils et pratiques.",
  "options_explanations": [
   "Faux : il manque la fonction Gouverner, qui porte le total à six dans la version 2.0 présentée.",
   "Faux : le nombre est correct, mais Planifier et Auditer ne sont pas des fonctions du CSF ; il manque Gouverner et Récupérer.",
   "Faux : cette liste évoque une roue d'amélioration continue de type PDCA, pas les fonctions du CSF.",
   "Juste : ce sont les six fonctions citées sur la diapo."
  ],
  "source": "Module 2, diapo 13"
 },
 {
  "id": "m2-10",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Selon le cours, quelle est la durée de validité d'une certification ISO 27001 et comment est-elle suivie ?",
  "options": [
   "1 an, renouvelée par un audit complet chaque année",
   "5 ans, sans contrôle intermédiaire",
   "3 ans, avec un audit de contrôle effectué tous les ans",
   "Elle est permanente une fois obtenue, sauf incident majeur"
  ],
  "answers": [
   2
  ],
  "explanation": "La diapo précise qu'une certification ISO 27001, délivrée après audit par un organisme certificateur accrédité, est valable 3 ans et qu'un audit de contrôle est effectué tous les ans. Elle peut être exigée pour accéder à certains contrats, par exemple pour un organisme payeur d'aides agricoles européennes.",
  "options_explanations": [
   "Faux : l'audit est bien annuel, mais il s'agit d'un audit de contrôle et la certification vaut 3 ans.",
   "Faux : la durée est de 3 ans et il existe un audit de contrôle annuel.",
   "Juste : conforme à la diapo.",
   "Faux : la certification a une durée limitée et fait l'objet d'audits de contrôle."
  ],
  "source": "Module 2, diapo 14"
 },
 {
  "id": "m2-11",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Dans le cycle de mise en œuvre d'un SMSI ISO 27001:2022 présenté dans le cours, sur quelle norme s'appuie la première étape, l'évaluation des risques ?",
  "options": [
   "La méthode EBIOS Risk Manager de l'ANSSI",
   "La norme ISO 27005:2022",
   "Le NIST CSF 2.0",
   "Le référentiel COBIT"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapo intitule la première étape « Évaluation des risques via l'ISO 27005:2022 » : identification des actifs critiques, analyse des menaces et vulnérabilités, évaluation de l'impact potentiel. Suivent la définition des politiques et procédures, la mise en œuvre des contrôles, le suivi et la surveillance, l'audit et l'évaluation, puis l'amélioration continue.",
  "options_explanations": [
   "Faux ici : EBIOS RM est une méthode d'analyse de risques de l'ANSSI citée dans « Pour aller plus loin », mais ce n'est pas celle mentionnée dans le cycle du SMSI.",
   "Juste : c'est la norme citée sur la diapo pour l'évaluation des risques.",
   "Faux : le NIST CSF est un autre référentiel présenté séparément, il n'est pas cité dans le cycle du SMSI.",
   "Faux : COBIT est un référentiel de gouvernance informatique, pas l'outil d'évaluation des risques du SMSI."
  ],
  "source": "Module 2, diapo 15 (et diapo 26 pour EBIOS RM)"
 },
 {
  "id": "m2-12",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Parmi ces listes, laquelle ne contient que des acteurs de la cybergouvernance présentés dans le cours ?",
  "options": [
   "Les Dirigeants, les Achats, la Direction Juridique, les Responsables de la Sûreté",
   "Les RSSI, la DSI, les agences de notation financière, les Métiers",
   "La DSI, les Équipes Techniques, les actionnaires minoritaires, les Achats",
   "Les Responsables de la conformité, les fournisseurs de cloud, les Dirigeants, les RSSI"
  ],
  "answers": [
   0
  ],
  "explanation": "La diapo liste neuf acteurs : les Dirigeants, les RSSI, les Responsables de la conformité, la DSI, la Direction Juridique, les Métiers, les Achats, les Responsables de la Sûreté et les Équipes Techniques. Le cours souligne que la gouvernance mobilise un nombre inédit d'acteurs autour de la cybersécurité et actionne des leviers jusque-là souvent inaccessibles.",
  "options_explanations": [
   "Juste : les quatre acteurs figurent sur la diapo. Les Achats et la Sûreté peuvent surprendre, mais ils sont bien cités.",
   "Faux : les agences de notation financière ne sont pas citées.",
   "Faux : les actionnaires minoritaires ne sont pas cités.",
   "Faux : les fournisseurs de cloud ne figurent pas parmi les acteurs listés."
  ],
  "source": "Module 2, diapo 19"
 },
 {
  "id": "m2-13",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Dans le modèle des 3 lignes de défense présenté, à quelle ligne appartient la fonction « Gestion de la conformité » ?",
  "options": [
   "À la 1re ligne, avec la cyberdéfense, l'IAM et la protection des données",
   "À la 3e ligne, avec l'audit de cybersécurité",
   "À aucune ligne : elle est rattachée directement au comité exécutif",
   "À la 2e ligne, avec le Management Cyber et la gestion des risques"
  ],
  "answers": [
   3
  ],
  "explanation": "La 2e ligne regroupe les fonctions de supervision et de gestion des risques liés à la cybersécurité : Management Cyber, Gestion de la conformité, Gestion des risques. La 1re ligne réunit les fonctions opérationnelles (cyberdéfense, sécurité applicative, sécurité des infras, IAM, protection des données), et la 3e ligne assure l'indépendance avec l'audit de cybersécurité. Sur le schéma, les trois lignes remontent vers les cadres supérieurs / dirigeants, et les 2e et 3e lignes remontent aussi directement au comité exécutif.",
  "options_explanations": [
   "Faux : la 1re ligne regroupe les fonctions de maîtrise et de gestion des opérations, la conformité n'en fait pas partie.",
   "Faux : la 3e ligne ne contient que l'audit de cybersécurité, qui assure l'indépendance ; la gestion de la conformité figure dans la 2e ligne.",
   "Faux : le comité exécutif est au sommet du modèle, mais la conformité est bien positionnée dans une ligne.",
   "Juste : c'est la composition de la 2e ligne sur la diapo."
  ],
  "source": "Module 2, diapo 20"
 },
 {
  "id": "m2-14",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Dans l'exemple de répartition des responsabilités présenté, quelle fonction « possède et gère la politique et les normes de cybersécurité » ?",
  "options": [
   "Le RSSI / CISO",
   "Le Directeur ou la Directrice des opérations",
   "L'Auditeur ou l'Auditrice",
   "L'Architecte Sécurité"
  ],
  "answers": [
   1
  ],
  "explanation": "Selon la diapo, le Directeur ou la Directrice des opérations développe la stratégie, le budget et les besoins en ressources à présenter au RSSI, possède et gère la politique et les normes de cybersécurité et approuve les normes et procédures. Le RSSI / CISO, lui, approuve la politique de cybersécurité et présente la stratégie au comité de pilotage ou au conseil d'administration.",
  "options_explanations": [
   "Faux, mais piège classique : le RSSI approuve la politique de cybersécurité, il n'en est pas le propriétaire dans cet exemple.",
   "Juste : c'est la responsabilité attribuée au Directeur ou à la Directrice des opérations.",
   "Faux : l'auditeur maintient la méthodologie d'audit et apporte un point de vue indépendant sur la conformité et l'efficacité des contrôles.",
   "Faux : l'architecte sécurité possède le plan directeur de l'architecture de sécurité, pas la politique de cybersécurité."
  ],
  "source": "Module 2, diapo 21"
 },
 {
  "id": "m2-15",
  "category": "slides",
  "theme": "Module 2 : définitions et mise en œuvre",
  "question": "Dans une matrice RACI, que signifie la lettre A, et qui la porte pour l'activité « Gouvernance de la cybersécurité » dans l'exemple de RACI d'un SMSI ?",
  "options": [
   "A = Approbateur (Accountable), « qui valide ? » ; elle est portée par la DG.",
   "A = Acteur, « qui exécute ? » ; elle est portée par le RSSI.",
   "A = Approbateur (Accountable), « qui valide ? » ; elle est portée par le RSSI.",
   "A = Assistant, « qui conseille ? » ; elle est portée par le DPO."
  ],
  "answers": [
   0
  ],
  "explanation": "Le RACI distingue R (Réalisateur, « qui exécute ? »), A (Approbateur, « qui valide ? »), C (Consulté, « qui conseille ? ») et I (Informé, « qui doit être tenu au courant ? »). Dans l'exemple SMSI, pour la gouvernance de la cybersécurité, la DG est A, le RSSI est R, et la DSI, le DPO et les RH sont C et I. Le cours rappelle que le RACI se construit en trois étapes : identifier les parties prenantes, définir les activités, tâches et livrables, puis définir les rôles et responsabilités.",
  "options_explanations": [
   "Juste : signification et attribution conformes aux diapos 23 et 25.",
   "Faux : « qui exécute ? » correspond à R (Réalisateur) ; le RSSI est bien R pour cette activité, mais pas A.",
   "Faux : la signification est correcte, mais pour cette activité le RSSI est Réalisateur (R) et c'est la DG qui valide (A).",
   "Faux : « qui conseille ? » correspond à C (Consulté), et le DPO est C et I pour cette activité."
  ],
  "source": "Module 2, diapos 23 et 25"
 },
 {
  "id": "m3-01",
  "category": "slides",
  "theme": "Module 3 : LPM",
  "question": "Selon la frise de contexte de la LPM, en quelle année les mesures de cybersécurité de la loi de programmation militaire sont-elles entrées en vigueur ?",
  "options": [
   "2013",
   "2014",
   "2016",
   "2017"
  ],
  "answers": [
   3
  ],
  "explanation": "La frise « LPM - Contexte » distingue quatre étapes : adoption de la loi en 2013, définition des modalités d'application en 2014, lancement des groupes de travail en 2016 et entrée en vigueur des mesures de cybersécurité en 2017. Le texte est ensuite révisé périodiquement, la période en cours couvrant 2024 à 2030.",
  "options_explanations": [
   "Faux : 2013 correspond à l'adoption de la loi, pas à l'entrée en vigueur de ses mesures cyber.",
   "Faux : 2014 correspond à la définition des modalités d'application de la LPM.",
   "Faux : 2016 correspond au lancement des groupes de travail, étape préparatoire.",
   "Juste : la frise indique 2017 pour l'entrée en vigueur des mesures de cybersécurité."
  ],
  "source": "Module 3, diapo 5 (LPM - Contexte)"
 },
 {
  "id": "m3-02",
  "category": "slides",
  "theme": "Module 3 : LPM",
  "question": "Plusieurs réponses possibles. Quelles affirmations sur les opérateurs d'importance vitale (OIV) en France sont exactes d'après le cours ?",
  "options": [
   "On compte plus de 200 OIV, publics ou privés, dont les activités sont indispensables au bon fonctionnement de la Nation.",
   "La liste des OIV est gardée confidentielle pour des questions de sécurité nationale.",
   "Les activités d'importance vitale relèvent de 12 secteurs, chacun rattaché à un ministère coordonnateur et à une directive nationale de sécurité.",
   "La liste des OIV est publiée chaque année afin que les clients puissent vérifier le statut de leurs fournisseurs."
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "La diapo sur la protection des OIV indique plus de 200 opérateurs publics ou privés, 12 secteurs d'activité rattachés à un ministère coordonnateur et à une directive nationale de sécurité, et une liste gardée confidentielle. Une publication de la liste contredirait directement ce caractère confidentiel.",
  "options_explanations": [
   "Juste : c'est la définition chiffrée donnée sur la diapo.",
   "Juste : la diapo précise que la liste est confidentielle pour des raisons de sécurité nationale.",
   "Juste : le dispositif SAIV s'appuie sur 12 secteurs, chacun avec un ministère coordonnateur et une directive nationale de sécurité.",
   "Faux : la liste n'est pas publique, elle est justement tenue confidentielle."
  ],
  "source": "Module 3, diapo 6 (Protection des OIV en France)"
 },
 {
  "id": "m3-03",
  "category": "slides",
  "theme": "Module 3 : LPM",
  "question": "Parmi ces secteurs d'OIV, lequel appartient à la famille des « secteurs étatiques » ?",
  "options": [
   "Santé",
   "Finances",
   "Recherche spatiale",
   "Gestion de l'eau"
  ],
  "answers": [
   2
  ],
  "explanation": "La diapo répartit les secteurs en trois familles. Les secteurs étatiques regroupent les activités judiciaires, la recherche spatiale, les activités civiles de l'État et les activités militaires de l'État. La santé et la gestion de l'eau relèvent de la protection des citoyens, les finances de la vie économique et sociale de la Nation.",
  "options_explanations": [
   "Faux : la santé est classée dans les secteurs de protection des citoyens.",
   "Faux : les finances relèvent des secteurs de la vie économique et sociale de la Nation, avec les transports, les communications, l'énergie et les industries.",
   "Juste : la recherche spatiale figure dans les secteurs étatiques.",
   "Faux : la gestion de l'eau est un secteur de protection des citoyens, avec la santé et l'alimentation."
  ],
  "source": "Module 3, diapo 7 (Les secteurs des OIV en France)"
 },
 {
  "id": "m3-04",
  "category": "slides",
  "theme": "Module 3 : LPM",
  "question": "Dans les 20 règles applicables aux OIV, à quel domaine se rattachent la journalisation, la détection, les sondes qualifiées et la réaction (PRIS) ?",
  "options": [
   "Gouvernance",
   "Maîtrise des systèmes d'information",
   "Protection des systèmes",
   "Gestion des incidents de sécurité"
  ],
  "answers": [
   3
  ],
  "explanation": "Les 20 règles sont regroupées en cinq domaines. Le domaine « Gestion des incidents de sécurité » (règles 5 à 10) couvre la journalisation, la détection, les sondes qualifiées, la réaction (PRIS), l'archivage, la permanence SSI et la cyber-résilience.",
  "options_explanations": [
   "Faux : la gouvernance couvre la PSSI, la sensibilisation, les procédures, le rapport annuel et les indicateurs de sécurité.",
   "Faux : la maîtrise des SI (règles 3 et 4) couvre la cartographie, la veille SSI, le patch management et les mesures palliatives.",
   "Faux : la protection des systèmes (règles 11 à 19) couvre l'identification, l'authentification, les droits d'accès, le cloisonnement, le filtrage ou le durcissement.",
   "Juste : ces éléments sont listés sous la gestion des incidents de sécurité, règles 5 à 10."
  ],
  "source": "Module 3, diapo 8 (Les obligations des OIV en France)"
 },
 {
  "id": "m3-05",
  "category": "slides",
  "theme": "Module 3 : LPM",
  "question": "Lequel de ces documents ne fait pas partie du dossier d'homologation d'un OIV présenté dans le cours ?",
  "options": [
   "La PSSI et la stratégie d'homologation",
   "La déclaration UE de conformité et le marquage CE",
   "La liste des risques résiduels et la cartographie des SIIV",
   "Le rapport de l'audit PASSI"
  ],
  "answers": [
   1
  ],
  "explanation": "Le dossier d'homologation comprend la PSSI, la stratégie et la procédure d'homologation, le rapport d'analyse de risque, le rapport de l'audit PASSI, le plan d'actions, la liste des risques résiduels, la cartographie des SIIV et l'avis de la commission d'homologation. La déclaration UE de conformité et le marquage CE relèvent du CRA et concernent des produits, pas l'homologation des SIIV.",
  "options_explanations": [
   "Faux : la PSSI et la stratégie d'homologation figurent bien dans le dossier.",
   "Juste : ces éléments appartiennent aux obligations du fabricant au titre du CRA, ce qui en fait l'intrus.",
   "Faux : la liste des risques résiduels et la cartographie des SIIV sont toutes deux listées.",
   "Faux : le rapport de l'audit PASSI (configuration, architecture, organisationnel et physique) fait partie du dossier."
  ],
  "source": "Module 3, diapo 9 (Cycle d'homologation des OIV) ; diapo 31 pour le CRA"
 },
 {
  "id": "m3-06",
  "category": "slides",
  "theme": "Module 3 : réglementations",
  "question": "Selon le tableau des réglementations européennes, quels textes ont été adoptés le même jour, le 14/12/2022 ?",
  "options": [
   "NIS2, REC et DORA",
   "NIS2, DSA et DMA",
   "RGPD, DSP2 et NIS2",
   "DORA, Data Act et CRA"
  ],
  "answers": [
   0
  ],
  "explanation": "Le tableau indique la même date d'adoption, le 14/12/2022, pour NIS2, REC et DORA, regroupés sous l'enjeu « renforcement global de la cybersécurité et harmonisation des niveaux de sécurité au niveau européen ». NIS2 et REC entrent en application le 18/10/2024, DORA le 17/01/2025.",
  "options_explanations": [
   "Juste : ces trois textes partagent la date d'adoption du 14/12/2022.",
   "Faux : le DSA est adopté le 19/10/2022 et le DMA le 14/09/2022.",
   "Faux : le RGPD date du 27/04/2016 et la DSP2 du 25/11/2015.",
   "Faux : le Data Act est adopté le 13/12/2023 et le CRA le 23/10/2024 ; seul DORA date du 14/12/2022."
  ],
  "source": "Module 3, diapo 10 (Tour d'horizon des réglementations européennes)"
 },
 {
  "id": "m3-07",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Quel événement concernant la transposition de NIS2 en France est daté du 9 juillet 2026 dans le cours ?",
  "options": [
   "Le dépôt du projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité",
   "La saisine de la CJUE par la Commission européenne contre la France pour défaut de transposition, avec demande de sanctions financières",
   "La publication par l'ANSSI du référentiel ReCyF en version document de travail",
   "Le vote solennel du projet de loi à l'Assemblée nationale"
  ],
  "answers": [
   1
  ],
  "explanation": "La frise « NIS2 en France » place au 9 juillet 2026 la saisine de la CJUE par la Commission européenne contre la France pour défaut de transposition de NIS2, avec demande de sanctions financières. La date limite de transposition pour tous les États membres était le 17 octobre 2024.",
  "options_explanations": [
   "Faux : le projet de loi a été déposé le 15 octobre 2024.",
   "Juste : c'est l'événement daté du 9 juillet 2026 sur la frise.",
   "Faux : la publication du ReCyF par l'ANSSI est datée du 17 mars 2026.",
   "Faux : le vote solennel à l'Assemblée nationale est daté du 17 novembre 2026."
  ],
  "source": "Module 3, diapo 15 (NIS2 en France)"
 },
 {
  "id": "m3-08",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Quelles directives européennes le projet de loi français relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité vise-t-il à transposer ?",
  "options": [
   "NIS2 uniquement",
   "Trois directives du 14 décembre 2022 : la directive accompagnant DORA, NIS2 et REC",
   "NIS2 et la directive accompagnant le RGPD",
   "NIS2, le CRA et l'AI Act"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapo précise que l'objet du projet de loi est de transposer trois directives européennes du 14 décembre 2022 : la directive accompagnant le règlement DORA (directive (UE) 2022/2556), la directive NIS2 et la directive REC. Le CRA et l'AI Act sont des règlements, donc directement applicables et non transposés.",
  "options_explanations": [
   "Faux : le projet de loi ne se limite pas à NIS2, il couvre trois directives.",
   "Juste : c'est la formulation de la diapo ; il s'agit bien de trois directives distinctes adoptées le même jour.",
   "Faux : le RGPD n'est pas concerné par ce projet de loi.",
   "Faux : le CRA est un règlement directement applicable dans toute l'UE ; il n'a pas à être transposé, pas plus que l'AI Act."
  ],
  "source": "Module 3, diapo 15 (NIS2 en France) ; diapo 25 pour la nature de règlement du CRA"
 },
 {
  "id": "m3-09",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Dans la gestion des incidents imposée par NIS2, quand le rapport final doit-il être remis au plus tard ?",
  "options": [
   "24 heures après la détection de l'incident",
   "72 heures après la notification initiale",
   "Un mois après la présentation de la notification initiale",
   "Six mois après la clôture de l'incident"
  ],
  "answers": [
   2
  ],
  "explanation": "La diapo sur les obligations des entités décrit trois temps : la notification initiale de l'incident, un rapport intermédiaire avec les mises à jour pertinentes, puis un rapport final au plus tard un mois après la présentation de la notification initiale.",
  "options_explanations": [
   "Faux : la diapo ne fixe pas 24 heures pour le rapport final ; dans le texte de NIS2, le délai de 24 heures correspond à l'alerte précoce, première étape du signalement.",
   "Faux : 72 heures ne correspond pas au rapport final dans le cours.",
   "Juste : le rapport final est dû au plus tard un mois après la notification initiale.",
   "Faux : aucun délai de six mois n'est mentionné."
  ],
  "source": "Module 3, diapo 18 (Quelles sont les obligations des entités ?)"
 },
 {
  "id": "m3-10",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Comment la directive NIS2 est-elle composée selon la diapo « Composants de la directive » ?",
  "options": [
   "1 directive, 9 chapitres, 46 articles, 3 annexes, 20 objectifs de sécurité",
   "1 directive, 12 chapitres, 46 articles, 2 annexes, 23 objectifs de sécurité",
   "1 règlement, 9 chapitres, 64 articles, 3 annexes, 20 objectifs de sécurité",
   "1 directive, 9 chapitres, 46 articles, 3 annexes, 10 objectifs de sécurité"
  ],
  "answers": [
   0
  ],
  "explanation": "La diapo présente une directive commune comprenant 9 chapitres, 46 articles et 3 annexes, 20 objectifs de sécurité et 27 États membres, au service d'un seul objectif : un niveau commun élevé de cybersécurité à travers l'Union européenne.",
  "options_explanations": [
   "Juste : ce sont exactement les chiffres de la diapo.",
   "Faux : le nombre de chapitres, d'annexes et d'objectifs est erroné.",
   "Faux : NIS2 est une directive, pas un règlement, et elle compte 46 articles.",
   "Faux : la diapo et le ReCyF comptent 20 objectifs de sécurité, pas 10."
  ],
  "source": "Module 3, diapo 17 (Présentation NIS2 : composants de la directive)"
 },
 {
  "id": "m3-11",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Parmi ces objectifs de sécurité du ReCyF, lequel s'applique aux seules entités essentielles (EE) ?",
  "options": [
   "Audit de la sécurité des systèmes d'information",
   "Exercices, tests et entraînements",
   "Continuité et reprise d'activité",
   "Gestion des identités et des accès des utilisateurs aux systèmes d'information"
  ],
  "answers": [
   0
  ],
  "explanation": "Dans la liste des 20 objectifs issus du ReCyF, les objectifs 16 à 20 sont marqués « EE uniquement » : approche par les risques, audit de la sécurité des SI, sécurisation de la configuration, administration depuis des ressources dédiées et supervision de la sécurité. Les objectifs 1 à 15 s'appliquent aux entités essentielles comme aux entités importantes.",
  "options_explanations": [
   "Juste : l'audit de la sécurité des SI (objectif 17) est marqué EE uniquement.",
   "Faux : les exercices, tests et entraînements (objectif 15) ne sont pas réservés aux EE.",
   "Faux : la continuité et reprise d'activité (objectif 13) concerne toutes les entités.",
   "Faux : la gestion des identités et des accès (objectif 10) s'applique à toutes les entités."
  ],
  "source": "Module 3, diapo 22 (Liste des objectifs de sécurité NIS2 issus de ReCyF)"
 },
 {
  "id": "m3-12",
  "category": "slides",
  "theme": "Module 3 : NIS2",
  "question": "Parmi les parties prenantes de NIS2, laquelle soutient les États membres dans l'élaboration d'une stratégie nationale et d'indicateurs clés de performance pour l'évaluer ?",
  "options": [
   "Le Groupe de Coopération",
   "Le CSIRT",
   "Les entités essentielles",
   "L'ENISA"
  ],
  "answers": [
   3
  ],
  "explanation": "Le tableau des parties prenantes attribue à l'ENISA le soutien aux États membres pour élaborer une stratégie nationale et des indicateurs clés de performance. Le Groupe de Coopération fournit des lignes directrices et facilite l'échange d'expériences, le CSIRT est informé des incidents importants.",
  "options_explanations": [
   "Faux : le Groupe de Coopération aide à fournir des lignes directrices et facilite le partage de recommandations ; il ne porte pas ce rôle d'appui à la stratégie et aux KPI.",
   "Faux : le CSIRT est l'autorité informée en cas d'incident de cybersécurité important.",
   "Faux : les entités essentielles sont responsables de la mise en œuvre des mesures de sécurité, pas du soutien aux États.",
   "Juste : c'est le rôle attribué à l'ENISA sur la diapo."
  ],
  "source": "Module 3, diapo 20 (Les parties-prenantes NIS2)"
 },
 {
  "id": "m3-13",
  "category": "slides",
  "theme": "Module 3 : comparaison NIS2 / CRA",
  "question": "Plusieurs réponses possibles. Quelles affirmations comparant NIS2 et le CRA sont exactes ?",
  "options": [
   "NIS2 est une directive qui doit être transposée, alors que le CRA est un règlement directement applicable dans toute l'UE.",
   "NIS2 concerne plus de 400 000 entreprises en Europe couvrant 18 secteurs.",
   "Pour un fabricant soumis aux deux textes, les obligations du CRA remplacent celles de NIS2.",
   "Le CRA s'appuie sur la surveillance du marché, les organismes notifiés et l'ENISA, tandis que NIS2 s'appuie sur les autorités nationales compétentes et les CSIRT."
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "La diapo résume : NIS2 régit l'entité, le CRA régit le produit. Les deux textes partagent des objectifs (gestion des risques, gestion des vulnérabilités, signalement, chaîne d'approvisionnement), mais leurs obligations se cumulent sans s'annuler. Les instruments et les autorités diffèrent.",
  "options_explanations": [
   "Juste : c'est la ligne « Instrument » de la comparaison.",
   "Juste : c'est la ligne « Qui ? » côté NIS2.",
   "Faux : la diapo insiste sur le fait que les obligations se cumulent sans s'annuler.",
   "Juste : c'est la ligne « Autorité » pour chacun des deux textes."
  ],
  "source": "Module 3, diapo 25 (NIS 2 régit l'entité, le CRA régit le produit)"
 },
 {
  "id": "m3-14",
  "category": "slides",
  "theme": "Module 3 : CRA",
  "question": "Selon le calendrier du CRA, à partir de quelle date s'appliquent les obligations de signalement des vulnérabilités activement exploitées et des incidents graves ?",
  "options": [
   "10 décembre 2024",
   "11 juin 2026",
   "11 septembre 2026",
   "11 décembre 2027"
  ],
  "answers": [
   2
  ],
  "explanation": "La frise du CRA place les obligations de signalement au 11 septembre 2026, avant la date limite générale de mise en conformité fixée au 11 décembre 2027. Le règlement est entré en vigueur le 10 décembre 2024 et la notification des organismes d'évaluation de la conformité intervient le 11 juin 2026.",
  "options_explanations": [
   "Faux : le 10 décembre 2024 est la date d'entrée en vigueur du règlement, pas celle des obligations de signalement.",
   "Faux : le 11 juin 2026 correspond à la notification des organismes d'évaluation de la conformité.",
   "Juste : c'est la date des obligations de signalement sur la frise.",
   "Faux : le 11 décembre 2027 est la date limite de mise en conformité pour l'ensemble des autres exigences."
  ],
  "source": "Module 3, diapo 27 (Synthèse CRA : historique et futures échéances)"
 },
 {
  "id": "m3-15",
  "category": "slides",
  "theme": "Module 3 : CRA",
  "question": "Au titre du CRA, pendant combien de temps le fabricant doit-il gérer les vulnérabilités d'un produit et maintenir disponible chaque mise à jour de sécurité ?",
  "options": [
   "Gérer les vulnérabilités pendant au moins 2 ans et maintenir les mises à jour 5 ans",
   "Gérer les vulnérabilités pendant au moins 5 ans, sauf durée d'utilisation prévue plus courte, et maintenir chaque mise à jour au moins 10 ans",
   "Gérer les vulnérabilités pendant au moins 10 ans et maintenir les mises à jour 5 ans",
   "Gérer les vulnérabilités pendant toute la durée de commercialisation, sans durée minimale"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapo sur le fabricant (art. 13, § 8 et 9) indique une gestion des vulnérabilités pendant au moins 5 ans, sauf durée d'utilisation prévue plus courte, et le maintien de chaque mise à jour de sécurité pendant au moins 10 ans. La date de fin de période d'assistance doit être communiquée au moment de l'achat.",
  "options_explanations": [
   "Faux : les deux durées sont sous-estimées.",
   "Juste : 5 ans minimum pour la période d'assistance et 10 ans pour la disponibilité des mises à jour.",
   "Faux : les durées sont inversées.",
   "Faux : le CRA fixe bien une durée minimale de 5 ans, avec une exception si la durée d'utilisation prévue est plus courte."
  ],
  "source": "Module 3, diapo 31 (Fabricant : le rôle central)"
 },
 {
  "id": "m3-16",
  "category": "slides",
  "theme": "Module 3 : CRA",
  "question": "À qui le fabricant doit-il notifier les vulnérabilités activement exploitées et les incidents graves au titre de l'article 14 du CRA ?",
  "options": [
   "Au CSIRT désigné comme coordinateur et à l'ENISA, en informant les utilisateurs concernés",
   "Uniquement à l'organisme notifié qui a évalué la conformité du produit",
   "Au distributeur, qui se charge d'alerter les autorités",
   "À la CNIL et au délégué à la protection des données"
  ],
  "answers": [
   0
  ],
  "explanation": "La diapo sur le fabricant précise, pour le signalement (art. 14), une notification au CSIRT désigné comme coordinateur et à l'ENISA, ainsi que l'information des utilisateurs concernés. Le cours mentionne aussi une capacité de signalement 24 h / 72 h à prévoir côté PSIRT.",
  "options_explanations": [
   "Juste : c'est la formulation de la diapo pour l'article 14.",
   "Faux : l'organisme notifié intervient dans l'évaluation de la conformité, pas comme destinataire des signalements.",
   "Faux : c'est l'inverse, le distributeur informe le fabricant des vulnérabilités ; le fabricant reste responsable de la notification.",
   "Faux : la CNIL et le DPO relèvent de la protection des données personnelles (RGPD), pas du signalement CRA."
  ],
  "source": "Module 3, diapo 31 (Fabricant : le rôle central) ; diapo 35 pour le 24 h / 72 h"
 },
 {
  "id": "m3-17",
  "category": "slides",
  "theme": "Module 3 : CRA",
  "question": "Quel est le plafond des amendes administratives prévues par le CRA en cas de non-respect des exigences essentielles (art. 13 et 14) ?",
  "options": [
   "Jusqu'à 10 M EUR ou 2 % du chiffre d'affaires annuel mondial",
   "Jusqu'à 15 M EUR ou 2,5 % du chiffre d'affaires annuel mondial",
   "Jusqu'à 20 M EUR ou 4 % du chiffre d'affaires annuel mondial",
   "Jusqu'à 5 M EUR ou 1 % du chiffre d'affaires annuel mondial"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapo des sanctions distingue trois cas. Le non-respect des exigences essentielles (art. 13 et 14) peut entraîner jusqu'à 15 M EUR ou 2,5 % du chiffre d'affaires annuel mondial. Les manquements aux obligations liées au cycle de vie du produit et aux demandes des autorités sont plafonnés, selon la diapo, à 10 M EUR ou 2 %. Écart avec le texte officiel : l'article 64 du CRA plafonne la fourniture d'informations inexactes, incomplètes ou trompeuses aux autorités et organismes notifiés à 5 M EUR ou 1 %, et non 10 M EUR ou 2 %. Ce point ne change pas la réponse à la question, qui porte sur les exigences essentielles.",
  "options_explanations": [
   "Faux : selon la diapo, ce plafond vise les obligations de cycle de vie du produit et les réponses aux demandes des autorités, pas les exigences essentielles.",
   "Juste : c'est le plafond indiqué pour les exigences essentielles.",
   "Faux : ces montants ne figurent pas dans la diapo du CRA ; c'est une confusion classique avec d'autres textes.",
   "Faux : ce plafond ne concerne pas les exigences essentielles. La diapo ne le mentionne pas, mais l'article 64 du CRA l'applique à la fourniture d'informations inexactes ou trompeuses aux autorités."
  ],
  "source": "Module 3, diapo 34 (Obligations et sanctions en cas de non-conformité)"
 },
 {
  "id": "m3-18",
  "category": "slides",
  "theme": "Module 3 : CRA",
  "question": "Une entreprise française achète des caméras connectées à un fabricant européen et les revend sur le marché de l'Union sous sa propre marque, sans autre modification. Quel rôle le CRA lui attribue-t-il pour ce produit ?",
  "options": [
   "Distributeur, car elle n'altère pas les propriétés du produit",
   "Mandataire, car elle agit pour le compte du fabricant",
   "Fabricant, car elle met le produit sur le marché sous son propre nom ou sa propre marque",
   "Intendant de logiciels ouverts"
  ],
  "answers": [
   2
  ],
  "explanation": "Selon la diapo « Quel est mon rôle ? », un importateur ou un distributeur qui met un produit sur le marché sous son propre nom ou sa propre marque, ou qui y apporte une modification substantielle, est considéré comme un fabricant (art. 21). Le rôle s'apprécie produit par produit, et le fabricant supporte les obligations les plus étendues.",
  "options_explanations": [
   "Faux : sans le changement de marque elle serait distributeur, mais la commercialisation sous sa propre marque la requalifie en fabricant.",
   "Faux : le mandataire agit sur mandat écrit du fabricant pour des tâches déterminées ; ce n'est pas le cas ici.",
   "Juste : c'est la règle de requalification en fabricant de l'article 21.",
   "Faux : l'intendant de logiciels ouverts est une personne morale qui soutient le développement de logiciels libres destinés à des activités commerciales, ce qui ne correspond pas à la situation."
  ],
  "source": "Module 3, diapo 33 (Quel est mon rôle ?) ; diapo 30 (Opérateurs économiques définis par le CRA)"
 },
 {
  "id": "dora-01",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Quel est l'objectif principal du règlement DORA tel que présenté dans la vidéo ?",
  "options": [
   "Protéger les données personnelles des clients des banques et des assurances",
   "Établir des règles harmonisées au niveau européen pour garantir la résilience opérationnelle du secteur financier face aux cyberattaques",
   "Imposer une certification de cybersécurité à tous les produits numériques vendus dans l'Union européenne",
   "Remplacer la directive NIS pour l'ensemble des opérateurs de services essentiels"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapositive de présentation générale place au centre l'objectif de DORA : établir des réglementations harmonisées au niveau européen afin d'assurer la résilience opérationnelle face aux cyberattaques. Le texte vise à traiter de manière cohérente les risques numériques de toutes les entités financières.",
  "options_explanations": [
   "Faux : la protection des données personnelles relève du RGPD, pas de DORA, même si les entités financières traitent des données clients.",
   "Juste : c'est le message central de la diapositive « DORA regulation overview » (harmonisation européenne et résilience opérationnelle face aux cyberattaques).",
   "Faux : DORA ne certifie pas des produits, il encadre la gestion des risques TIC des entités financières et de leurs prestataires.",
   "Faux : DORA est un texte sectoriel propre à la finance ; il ne remplace pas NIS pour tous les secteurs."
  ],
  "source": "Vidéo DORA, vers 03:00"
 },
 {
  "id": "dora-02",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Quelle est la nature juridique de DORA et quelle est sa référence ?",
  "options": [
   "Une directive (UE) 2022/2554 qui doit être transposée en droit français",
   "Une recommandation de l'ENISA sans valeur contraignante",
   "Un règlement (UE) 2016/679 applicable à tous les secteurs",
   "Un règlement (UE) 2022/2554, applicable en droit français sans transposition"
  ],
  "answers": [
   3
  ],
  "explanation": "La diapositive de présentation indique « Digital Operational Resilience Act (Regulation (EU) 2022/2554) ». La frise chronologique précise que le texte s'applique en droit français sans transposition, ce qui est le propre d'un règlement européen, d'application directe.",
  "options_explanations": [
   "Faux : le numéro est le bon, mais DORA est un règlement et non une directive ; il ne nécessite donc pas de transposition.",
   "Faux : DORA est un texte législatif contraignant de l'Union, assorti de sanctions possibles, pas une simple recommandation.",
   "Faux : 2016/679 est la référence du RGPD ; DORA vise le secteur financier, pas tous les secteurs.",
   "Juste : la vidéo cite le règlement (UE) 2022/2554 et précise une entrée en vigueur en droit français sans transposition."
  ],
  "source": "Vidéo DORA, vers 00:45 (frise) et vers 03:00 (présentation générale)"
 },
 {
  "id": "dora-03",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Qui entre dans le périmètre de DORA d'après la vidéo ? Plusieurs réponses possibles.",
  "options": [
   "Tous les opérateurs du secteur financier",
   "Uniquement les banques d'importance systémique supervisées par la BCE",
   "Les prestataires tiers de services TIC de ces opérateurs, comme les fournisseurs de cloud, de logiciels, d'analyse de données et de centres de données",
   "Tous les opérateurs d'importance vitale, quel que soit leur secteur d'activité"
  ],
  "answers": [
   0,
   2
  ],
  "explanation": "La diapositive de présentation liste deux populations concernées : tous les opérateurs du secteur financier et leurs prestataires tiers de services (cloud, logiciels, analyse de données, data centers). DORA est donc large dans la finance, mais il reste sectoriel.",
  "options_explanations": [
   "Juste : la diapositive mentionne « All operators in the financial sector ».",
   "Faux : DORA ne se limite pas aux grandes banques systémiques ; il couvre toutes les entités financières.",
   "Juste : les prestataires tiers de services TIC (cloud, logiciels, analyse de données, data centers) sont explicitement cités.",
   "Faux : la notion d'opérateur d'importance vitale relève de la LPM et du dispositif français SAIV, pas du périmètre de DORA, qui reste centré sur la finance."
  ],
  "source": "Vidéo DORA, vers 03:00"
 },
 {
  "id": "dora-04",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Quels sont les quatre piliers de DORA présentés dans la vidéo ?",
  "options": [
   "Gestion des risques TIC, gestion des incidents liés aux TIC, tests de résilience opérationnelle numérique, gestion des risques liés aux prestataires tiers TIC",
   "Gestion des risques TIC, protection des données personnelles, certification des produits, gestion des risques liés aux tiers",
   "Gouvernance, stratégie, gestion des risques, paramètres et cibles",
   "Identification, protection, détection, réponse"
  ],
  "answers": [
   0
  ],
  "explanation": "Les diapositives « DORA structure and governance model » et « DORA main pillars » présentent quatre piliers : ICT Risk Management, ICT Incident Management, Operational Resilience Testing et Third Party Risk Management. Ce sont aussi les quatre domaines d'harmonisation cités sur la diapositive de présentation.",
  "options_explanations": [
   "Juste : ce sont les quatre piliers, posés sous le toit du modèle de gouvernance.",
   "Faux : la protection des données personnelles et la certification des produits ne sont pas des piliers de DORA.",
   "Faux : ce sont les quatre volets de la cybersécurité de la diapositive sur la valorisation de la gouvernance, pas les piliers de DORA.",
   "Faux : ces fonctions rappellent le NIST CSF ; dans DORA, identification, protection, détection et réponse sont des articles du seul pilier de gestion des risques TIC (articles 7 à 10 sur la diapositive)."
  ],
  "source": "Vidéo DORA, vers 05:15 et vers 06:15"
 },
 {
  "id": "dora-05",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Sur la diapositive des articles, les articles 15 à 20 (processus de gestion des incidents, classification, notification des incidents majeurs, retour des autorités) relèvent de quel pilier ?",
  "options": [
   "Gestion des risques TIC",
   "Tests de résilience opérationnelle numérique",
   "Gestion des incidents liés aux TIC",
   "Gestion des risques liés aux prestataires tiers TIC"
  ],
  "answers": [
   2
  ],
  "explanation": "Sur la diapositive des articles, la colonne « ICT Incident Mgmt » regroupe les articles 15 à 20 : processus de gestion des incidents, classification (16), notification des incidents majeurs (17), harmonisation des contenus et modèles (18), centralisation de la notification (19) et retour des autorités de supervision (20). Attention : la diapositive reprend la numérotation de la proposition de 2020 ; dans le texte final du règlement (UE) 2022/2554, ces dispositions sont les articles 17 à 23.",
  "options_explanations": [
   "Faux : sur la diapositive, la gestion des risques TIC couvre les articles 4 à 14 (gouvernance, cadre, identification, protection, détection, réponse, sauvegarde, etc.).",
   "Faux : sur la diapositive, les tests de résilience couvrent les articles 21 à 24.",
   "Juste : sur la diapositive, les articles 15 à 20 forment le pilier gestion des incidents liés aux TIC.",
   "Faux : sur la diapositive, le risque lié aux tiers couvre les articles 25 à 39."
  ],
  "source": "Vidéo DORA, vers 06:15"
 },
 {
  "id": "dora-06",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Selon la diapositive des articles, que prévoit l'article 23 de DORA ?",
  "options": [
   "Des tests avancés des outils, systèmes et processus TIC fondés sur des tests de pénétration guidés par la menace (TLPT)",
   "La désignation des prestataires tiers de services TIC critiques",
   "Les exigences applicables aux testeurs",
   "La notification des incidents majeurs liés aux TIC"
  ],
  "answers": [
   0
  ],
  "explanation": "Dans le pilier « Operational Resilience Testing » (articles 21 à 24), l'article 23 porte sur les tests avancés fondés sur des tests de pénétration guidés par la menace (threat led penetration testing). L'article 21 fixe les exigences générales, l'article 22 les tests des outils et systèmes, l'article 24 les exigences pour les testeurs. Attention : la diapositive reprend la numérotation de la proposition de 2020 ; dans le texte final du règlement (UE) 2022/2554, les tests de pénétration fondés sur la menace (TLPT) figurent à l'article 26.",
  "options_explanations": [
   "Juste : c'est l'intitulé de l'article 23 sur la diapositive.",
   "Faux : sur la diapositive, la désignation des prestataires TIC critiques relève de l'article 28, dans le pilier risque lié aux tiers.",
   "Faux : proche, mais sur la diapositive c'est l'article 24, qui suit l'article 23 dans le même pilier.",
   "Faux : sur la diapositive, la notification des incidents majeurs est l'article 17, dans le pilier gestion des incidents."
  ],
  "source": "Vidéo DORA, vers 06:15"
 },
 {
  "id": "dora-07",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Sur la diapositive des articles, quelle série d'articles est la plus longue et à quel pilier correspond-elle ?",
  "options": [
   "Articles 4 à 14, gestion des risques TIC",
   "Articles 25 à 39, gestion des risques liés aux prestataires tiers TIC, incluant le cadre de supervision et le superviseur principal (Lead Overseer)",
   "Articles 21 à 24, tests de résilience opérationnelle numérique",
   "Articles 15 à 20, gestion des incidents liés aux TIC"
  ],
  "answers": [
   1
  ],
  "explanation": "Le pilier risque lié aux tiers regroupe 15 articles (25 à 39) : principes généraux, risque de concentration, clauses contractuelles clés, désignation des prestataires critiques, cadre de supervision, tâches et pouvoirs du superviseur principal, inspections sur place, frais de supervision et coopération internationale. Attention : la diapositive reprend la numérotation de la proposition de 2020 ; dans le texte final du règlement (UE) 2022/2554, ce pilier couvre les articles 28 à 44 et reste le plus long.",
  "options_explanations": [
   "Faux : le pilier gestion des risques TIC est important mais ne compte que 11 articles (4 à 14).",
   "Juste : avec 15 articles, c'est le pilier le plus développé, notamment pour la supervision des prestataires TIC critiques.",
   "Faux : le pilier tests ne compte que 4 articles.",
   "Faux : le pilier incidents compte 6 articles."
  ],
  "source": "Vidéo DORA, vers 06:15"
 },
 {
  "id": "dora-08",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Dans le modèle de gouvernance DORA présenté, quel est le niveau d'implication du CEO et du Board ?",
  "options": [
   "Accountable (redevable)",
   "Contributor (contributeur)",
   "Responsable opérationnel de chaque pilier",
   "Informed / Consulted (informé, consulté)"
  ],
  "answers": [
   3
  ],
  "explanation": "La ligne « Implication » du modèle associe le CEO et le Board à « Informed/Consulted ». Le CRO, le CISO-COO et les achats (Procurement) sont « Accountable », tandis que les opérations et les métiers (Business) sont « Contributor ».",
  "options_explanations": [
   "Faux : « Accountable » est associé au CRO, au CISO-COO et aux achats sur la diapositive.",
   "Faux : « Contributor » concerne les opérations et les métiers.",
   "Faux : la diapositive n'attribue pas au CEO un rôle d'exécution des piliers ; il est informé et consulté.",
   "Juste : le CEO et le Board sont « Informed/Consulted » dans le modèle présenté."
  ],
  "source": "Vidéo DORA, vers 05:15"
 },
 {
  "id": "dora-09",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Dans la structure du modèle DORA présentée sous forme de temple, que trouve-t-on en « facilitateur » (le toit) et en « output » (le socle) ?",
  "options": [
   "Le toit est la gestion des risques liés aux tiers, le socle est la gestion des incidents",
   "Le toit est le modèle de gouvernance, le socle est le pilotage et le reporting (monitoring et reporting)",
   "Le toit est l'audit interne, le socle est la certification",
   "Le toit est le pilotage et le reporting, le socle est le modèle de gouvernance"
  ],
  "answers": [
   1
  ],
  "explanation": "La diapositive place le modèle de gouvernance (numéro 1) en facilitateur, au-dessus des quatre piliers (2 à 5), et le monitoring et reporting (numéro 6) en output. La diversité des exigences de DORA impose une gouvernance adaptée, avec des mécanismes d'alerte et de retour d'information.",
  "options_explanations": [
   "Faux : la gestion des risques liés aux tiers et la gestion des incidents sont deux des quatre piliers, pas le toit ni le socle.",
   "Juste : c'est la disposition exacte de la diapositive « DORA structure and governance model ».",
   "Faux : ni l'audit interne ni la certification n'apparaissent dans cette structure.",
   "Faux : c'est l'inversion des deux éléments ; le reporting est le résultat (output), la gouvernance est le facilitateur."
  ],
  "source": "Vidéo DORA, vers 05:15"
 },
 {
  "id": "dora-10",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Parmi les propositions suivantes, lesquelles figurent dans les avantages de l'obligation de mise en oeuvre de la gouvernance présentés dans la vidéo ? Plusieurs réponses possibles.",
  "options": [
   "Améliorer la surveillance des tiers",
   "Assurer l'indépendance du responsable de la sécurité de l'information",
   "Supprimer le besoin de tests d'intrusion grâce aux contrôles réglementaires",
   "Bénéficier d'avantages financiers et améliorer la réputation de l'entreprise"
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "La diapositive « Valorisation de l'obligation de mise en oeuvre de la gouvernance » liste notamment : meilleure connaissance des actifs et des menaces, définition d'un état cible budgété, surveillance des tiers, indépendance du RSSI, comité de cybersécurité multidisciplinaire, tests d'intrusion et audit indépendant, réputation et avantages financiers.",
  "options_explanations": [
   "Juste : « Améliorer la surveillance des tiers » est cité.",
   "Juste : « Assurer l'indépendance du responsable de la sécurité de l'information » est cité.",
   "Faux : c'est l'inverse, la diapositive cite « Mener des tests d'intrusion et audit indépendant » comme un avantage.",
   "Juste : la réputation et les avantages financiers figurent tous deux dans la liste."
  ],
  "source": "Vidéo DORA, vers 10:45"
 },
 {
  "id": "dora-11",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "Qui contrôle la conformité à DORA et quelles sanctions la vidéo mentionne-t-elle ?",
  "options": [
   "L'ENISA contrôle directement chaque entité et inflige des amendes fixées à 4 % du chiffre d'affaires mondial",
   "Aucune sanction n'est prévue, DORA étant un cadre volontaire de bonnes pratiques",
   "L'autorité compétente de l'entité contrôle la conformité, et les États membres peuvent imposer des sanctions pénales en cas de manquement",
   "La Commission européenne contrôle seule la conformité et ne peut prononcer que des avertissements"
  ],
  "answers": [
   2
  ],
  "explanation": "La diapositive de présentation indique que la conformité est assurée par l'autorité compétente de l'entité et que les États membres de l'UE auront le droit d'imposer des sanctions pénales pour manquement aux obligations.",
  "options_explanations": [
   "Faux : l'ENISA n'est pas citée comme contrôleur, et le plafond de 4 % du chiffre d'affaires mondial est une confusion avec le RGPD.",
   "Faux : DORA est un règlement contraignant, assorti de sanctions possibles.",
   "Juste : c'est exactement ce que dit la diapositive (autorité compétente et sanctions pénales possibles décidées par les États membres).",
   "Faux : la vidéo désigne l'autorité compétente de l'entité, et les sanctions peuvent aller jusqu'au pénal."
  ],
  "source": "Vidéo DORA, vers 03:00"
 },
 {
  "id": "dora-12",
  "category": "slides",
  "theme": "Vidéo : DORA",
  "question": "La version finale de DORA a été publiée au Journal officiel de l'UE le 27 décembre 2022. Depuis quand le règlement s'applique-t-il aux entités concernées ?",
  "options": [
   "Depuis septembre 2020, date de présentation du texte au Parlement européen",
   "Depuis novembre 2021, date d'adoption du mandat de négociation par le Conseil",
   "Depuis le 17 janvier 2024",
   "Depuis le 17 janvier 2025"
  ],
  "answers": [
   3
  ],
  "explanation": "DORA s'applique depuis le 17 janvier 2025, comme l'annonce la diapositive de présentation (« approved in Dec. 2022 [...] expected to be enforced by early 2025 (24 months) ») ; en toute rigueur, ce délai de 24 mois court à partir de l'entrée en vigueur du règlement, le 16 janvier 2023. La frise chronologique de la vidéo indique « Janv 2024 » pour l'entrée en vigueur en droit français : c'est une erreur, la date d'application correcte est le 17 janvier 2025.",
  "options_explanations": [
   "Faux : septembre 2020 est la présentation du texte, le début du processus législatif.",
   "Faux : novembre 2021 correspond à l'adoption du mandat de négociation, avant les négociations entre colégislateurs de janvier 2022.",
   "Faux : la frise de la vidéo affiche janvier 2024, mais c'est une erreur ; la diapositive suivante parle elle-même d'une application début 2025.",
   "Juste : le règlement s'applique depuis le 17 janvier 2025, 24 mois après son entrée en vigueur (16 janvier 2023), soit le « early 2025 » annoncé par la diapositive."
  ],
  "source": "Vidéo DORA, vers 00:45 (frise) et vers 03:00 (présentation générale)"
 }
];
