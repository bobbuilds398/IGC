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
  "explanation": "OIV signifie Opérateur d'Importance Vitale. C'est une notion française du Code de la défense, dont les obligations cyber ont été renforcées par la LPM (Loi de Programmation Militaire) 2014-2019, à rapprocher des AIV (Activités d'Importance Vitale) et des SIIV (Systèmes d'Information d'Importance Vitale).",
  "options_explanations": [
   "Faux : le « O » désigne un opérateur, pas un organisme, et on parle d'importance vitale, pas d'intérêt vital.",
   "Faux : la formule ressemble mais le « I » signifie Importance, pas Infrastructure.",
   "Juste : Opérateur d'Importance Vitale, notion du Code de la défense renforcée par la LPM.",
   "Faux : cette expression ne correspond à aucun acronyme du domaine ; le « O » désigne un opérateur."
  ],
  "source": "Code de la défense, art. L1332-1"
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
  "source": "Directive (UE) 2016/1148 (NIS)"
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
  "source": ""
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
  "source": "Règlement (UE) 2024/2847 (CRA)"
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
  "source": "Directive (UE) 2022/2555 (NIS2), art. 3"
 },
 {
  "id": "acro-06",
  "category": "acronymes",
  "theme": "Acronymes : NIS",
  "question": "Que désignent respectivement DSP et DSP2 ?",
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
  "source": "Directive (UE) 2016/1148 (NIS) ; Directive (UE) 2015/2366 (DSP2)"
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
  "source": "Règlement (UE) 2022/2554 (DORA)"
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
  "source": "Règlement (UE) 2022/2554 (DORA), art. 26"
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
  "source": "Règlement (UE) 2024/2847 (CRA)"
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
  "source": "Règlement (UE) 2024/2847 (CRA)"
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
  "explanation": "PSSI signifie Politique de Sécurité des Systèmes d'Information, et non Plan. Les trois autres couples sont exacts et relèvent du dispositif de sécurité des activités d'importance vitale (Code de la défense, LPM).",
  "options_explanations": [
   "Couple exact : AIV signifie Activité d'Importance Vitale (LPM), il n'est donc pas la réponse.",
   "Couple exact : SIIV signifie Système d'Information d'Importance Vitale (LPM).",
   "Couple faux, donc bonne réponse : le « P » de PSSI signifie Politique.",
   "Couple exact : SAIV signifie Sécurité des Activités d'Importance Vitale (LPM)."
  ],
  "source": ""
 },
 {
  "id": "acro-12",
  "category": "acronymes",
  "theme": "Acronymes : DORA",
  "question": "Parmi ces acronymes, lesquels relèvent de DORA ? Plusieurs réponses possibles.",
  "options": [
   "RTS",
   "SBOM",
   "TLPT",
   "CVD"
  ],
  "answers": [
   0,
   2
  ],
  "explanation": "RTS (Regulatory Technical Standards, normes techniques de réglementation) et TLPT (Threat-Led Penetration Testing, tests d'intrusion fondés sur la menace) relèvent de DORA. SBOM (Software Bill of Materials) et CVD (Coordinated Vulnerability Disclosure) relèvent du CRA.",
  "options_explanations": [
   "Juste : les RTS sont les normes techniques de réglementation de DORA.",
   "Faux : la SBOM (Software Bill of Materials) est une notion du CRA, pas de DORA.",
   "Juste : les TLPT sont les tests d'intrusion fondés sur la menace prévus par DORA.",
   "Faux : la CVD (Coordinated Vulnerability Disclosure, divulgation coordonnée des vulnérabilités) est une notion du CRA, pas de DORA."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA)"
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
  "source": "Règlement (UE) 2024/2847 (CRA)"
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
  "source": ""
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
  "source": "Directive (UE) 2022/2555 (NIS2), art. 16"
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
  "source": ""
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
  "source": "Directive (UE) 2022/2557 (REC)"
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
  "source": ""
 },
 {
  "id": "acro-19",
  "category": "acronymes",
  "theme": "Acronymes : CRA",
  "question": "Que désigne l'acronyme BSI, souvent cité à propos du CRA ?",
  "options": [
   "Le Bundesamt für Sicherheit in der Informationstechnik, agence cyber allemande",
   "Le Bureau de Sécurité Informatique, service de l'ANSSI",
   "La Baseline Security Indicator du NIST",
   "Le Business Security Index de l'ENISA"
  ],
  "answers": [
   0
  ],
  "explanation": "BSI signifie Bundesamt für Sicherheit in der Informationstechnik : c'est l'agence cyber allemande, homologue de l'ANSSI. Elle est régulièrement citée dans le contexte de la mise en œuvre du CRA.",
  "options_explanations": [
   "Juste : le BSI est l'agence cyber allemande.",
   "Faux : le BSI n'est pas un service de l'ANSSI, mais son homologue allemand.",
   "Faux : le BSI n'est pas un indicateur du NIST, qui est un institut américain.",
   "Faux : cette signification est inventée ; l'ENISA est l'agence de l'UE, distincte du BSI."
  ],
  "source": ""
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
  "source": "ISO/IEC 27001"
 },
 {
  "id": "acro-21",
  "category": "acronymes",
  "theme": "Acronymes : Référentiels",
  "question": "Que signifie l'acronyme COBIT ?",
  "options": [
   "Control OBjectives for Information and related Technologies",
   "Corporate Objectives for Business and Information Technology",
   "Compliance Of Business Information Technologies",
   "COntrol Baseline for IT"
  ],
  "answers": [
   0
  ],
  "explanation": "COBIT signifie Control OBjectives for Information and related Technologies. C'est le référentiel de gouvernance et de gestion des systèmes d'information publié par l'ISACA ; sa version actuelle est COBIT 2019.",
  "options_explanations": [
   "Juste : Control OBjectives for Information and related Technologies, référentiel de l'ISACA.",
   "Faux : le « C » vient de Control, pas de Corporate, et COBIT ne parle pas d'objectifs « business ».",
   "Faux : le sigle ne commence pas par Compliance ; COBIT est un référentiel de gouvernance, pas de conformité seule.",
   "Faux : il ne s'agit pas d'une « baseline » ; le « OB » vient d'OBjectives."
  ],
  "source": "ISACA, COBIT 2019 Framework"
 },
 {
  "id": "acro-22",
  "category": "acronymes",
  "theme": "Acronymes : Gouvernance",
  "question": "Que signifie l'acronyme GRC ?",
  "options": [
   "Gestion des Risques Cyber",
   "Gouvernance, Risques et Conformité",
   "Groupe de Réponse aux Crises",
   "Garantie de Résilience Continue"
  ],
  "answers": [
   1
  ],
  "explanation": "GRC signifie Gouvernance, Risques et Conformité (en anglais Governance, Risk and Compliance). Il désigne l'approche intégrée qui relie le pilotage par la direction, la gestion des risques et le respect des exigences légales et normatives. Dans le modèle des trois lignes, les fonctions GRC relèvent de la deuxième ligne.",
  "options_explanations": [
   "Faux : le « G » désigne la gouvernance, et le « C » la conformité, pas le cyber.",
   "Juste : Gouvernance, Risques et Conformité (Governance, Risk and Compliance).",
   "Faux : cette expression ne correspond pas au sigle GRC ; la réponse aux crises relève plutôt d'un CERT ou d'une cellule de crise.",
   "Faux : expression inventée ; le « R » désigne les risques et le « C » la conformité."
  ],
  "source": "OCEG, GRC Capability Model"
 },
 {
  "id": "acro-23",
  "category": "acronymes",
  "theme": "Acronymes : Acteurs",
  "question": "Que signifie l'acronyme ANSSI ?",
  "options": [
   "Autorité Nationale de Sécurité des Systèmes Informatiques",
   "Agence Nationale de la Sécurité des Systèmes d'Information",
   "Agence Nationale de Surveillance et de Sécurité Informatique",
   "Administration Nationale de la Sécurité des Services Internet"
  ],
  "answers": [
   1
  ],
  "explanation": "ANSSI signifie Agence Nationale de la Sécurité des Systèmes d'Information. Créée en 2009, elle est l'autorité nationale en matière de sécurité des systèmes d'information et est rattachée au SGDSN (Secrétariat Général de la Défense et de la Sécurité Nationale).",
  "options_explanations": [
   "Faux : le « A » désigne une agence (même si l'ANSSI joue le rôle d'autorité nationale), et le dernier « SI » les systèmes d'information, pas les systèmes informatiques.",
   "Juste : Agence Nationale de la Sécurité des Systèmes d'Information, créée par le décret du 7 juillet 2009.",
   "Faux : l'ANSSI n'est pas une agence de surveillance ; le dernier « SI » désigne les systèmes d'information.",
   "Faux : ni administration ni services internet ; le sigle désigne une agence chargée de la sécurité des systèmes d'information."
  ],
  "source": "Décret n° 2009-834 du 7 juillet 2009"
 },
 {
  "id": "acro-24",
  "category": "acronymes",
  "theme": "Acronymes : Acteurs",
  "question": "Que signifie l'acronyme ENISA ?",
  "options": [
   "European Network and Information Security Agency",
   "European National Information Security Authority",
   "European Network Infrastructure Security Association",
   "Euro-NATO Information Security Alliance"
  ],
  "answers": [
   0
  ],
  "explanation": "ENISA signifie European Network and Information Security Agency, nom d'origine de l'agence créée en 2004. Depuis le Cybersecurity Act de 2019, elle s'appelle Agence de l'Union européenne pour la cybersécurité, mais garde le sigle ENISA.",
  "options_explanations": [
   "Juste : European Network and Information Security Agency ; l'agence a gardé ce sigle en devenant l'Agence de l'Union européenne pour la cybersécurité.",
   "Faux : le « N » désigne Network, pas National, et c'est une agence, pas une autorité.",
   "Faux : le « I » désigne Information, pas Infrastructure, et le « A » une agence, pas une association.",
   "Faux : l'ENISA est une agence de l'Union européenne, sans lien avec l'OTAN."
  ],
  "source": "Règlement (CE) n° 460/2004 ; règlement (UE) 2019/881 (Cybersecurity Act)"
 },
 {
  "id": "acro-25",
  "category": "acronymes",
  "theme": "Acronymes : NIS2",
  "question": "Que signifie l'acronyme NIS dans la directive NIS2 ?",
  "options": [
   "National Infrastructure Security",
   "Network and Information Security",
   "Network Integrity Standard",
   "New Information Systems"
  ],
  "answers": [
   1
  ],
  "explanation": "NIS signifie Network and Information Security : la directive NIS de 2016 (directive (UE) 2016/1148) portait sur la sécurité des réseaux et des systèmes d'information ; NIS2 (directive (UE) 2022/2555) la remplace et garde ce sigle.",
  "options_explanations": [
   "Faux : le « N » désigne Network, pas National, et le « I » Information, pas Infrastructure.",
   "Juste : Network and Information Security, sécurité des réseaux et des systèmes d'information.",
   "Faux : il ne s'agit pas d'une norme d'intégrité ; le « S » désigne Security.",
   "Faux : le « N » ne signifie pas New ; NIS2 est la deuxième version de la directive NIS."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2)"
 },
 {
  "id": "acro-26",
  "category": "acronymes",
  "theme": "Acronymes : DORA",
  "question": "Que signifie l'acronyme DORA ?",
  "options": [
   "Data and Operational Risk Assessment",
   "Digital Operational Resilience Act",
   "Directive on Operational Risk Assurance",
   "Digital Oversight and Regulation Act"
  ],
  "answers": [
   1
  ],
  "explanation": "DORA signifie Digital Operational Resilience Act. C'est le règlement (UE) 2022/2554 sur la résilience opérationnelle numérique du secteur financier, applicable depuis le 17 janvier 2025.",
  "options_explanations": [
   "Faux : DORA n'est pas une méthode d'évaluation ; le « D » désigne Digital et le « A » Act.",
   "Juste : Digital Operational Resilience Act, règlement (UE) 2022/2554.",
   "Faux : DORA est un règlement, pas une directive, et le « R » désigne la résilience.",
   "Faux : le « R » désigne Resilience, pas Regulation, et le « O » Operational."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA)"
 },
 {
  "id": "acro-27",
  "category": "acronymes",
  "theme": "Acronymes : Acteurs",
  "question": "Que signifie l'acronyme RSSI ?",
  "options": [
   "Responsable de la Sécurité des Systèmes d'Information",
   "Référent Sécurité des Services Informatiques",
   "Responsable des Services et Systèmes Informatiques",
   "Régulateur de la Sécurité des Systèmes d'Information"
  ],
  "answers": [
   0
  ],
  "explanation": "RSSI signifie Responsable de la Sécurité des Systèmes d'Information. Son équivalent anglais est le CISO (Chief Information Security Officer). Il définit et pilote la politique de sécurité et conseille la direction.",
  "options_explanations": [
   "Juste : Responsable de la Sécurité des Systèmes d'Information, équivalent du CISO (Chief Information Security Officer).",
   "Faux : on parle de responsable, pas de référent, et de systèmes d'information, pas de services informatiques.",
   "Faux : cette expression décrit plutôt un DSI (Directeur des Systèmes d'Information) ; le premier « S » désigne la sécurité.",
   "Faux : le RSSI n'est pas un régulateur ; c'est un responsable interne à l'organisation."
  ],
  "source": ""
 },
 {
  "id": "acro-28",
  "category": "acronymes",
  "theme": "Acronymes : Référentiels",
  "question": "Que signifie l'acronyme EBIOS, dans la méthode EBIOS RM de l'ANSSI ?",
  "options": [
   "Évaluation des Biens, Impacts et Objectifs de Sécurité",
   "Expression des Besoins et Identification des Objectifs de Sécurité",
   "Étude des Besoins Informatiques et de l'Organisation de la Sécurité",
   "Évaluation Basée sur l'Identification des Opérations Sensibles"
  ],
  "answers": [
   1
  ],
  "explanation": "EBIOS signifie Expression des Besoins et Identification des Objectifs de Sécurité. EBIOS RM (Risk Manager), publiée par l'ANSSI en 2018, est la méthode française d'appréciation et de traitement des risques numériques, organisée en 5 ateliers.",
  "options_explanations": [
   "Faux : le « E » désigne l'expression des besoins, pas une évaluation des biens.",
   "Juste : Expression des Besoins et Identification des Objectifs de Sécurité ; RM signifie Risk Manager.",
   "Faux : le « I » désigne l'identification, pas l'informatique, et le « O » les objectifs.",
   "Faux : expression inventée ; le « B » désigne les besoins et le « S » la sécurité."
  ],
  "source": "ANSSI, guide EBIOS Risk Manager (2018)"
 },
 {
  "id": "acro-29",
  "category": "acronymes",
  "theme": "Acronymes : LPM",
  "question": "Que signifie l'acronyme SIIV ?",
  "options": [
   "Service d'Information des Infrastructures Vitales",
   "Système d'Information d'Importance Vitale",
   "Sécurité des Installations d'Intérêt Vital",
   "Système Intégré d'Information Vitale"
  ],
  "answers": [
   1
  ],
  "explanation": "SIIV signifie Système d'Information d'Importance Vitale. Ce sont les systèmes d'information des OIV (Opérateurs d'Importance Vitale) dont l'atteinte affecterait gravement leurs activités vitales ; la LPM (Loi de Programmation Militaire) leur impose des règles de sécurité, une homologation et la déclaration des incidents à l'ANSSI.",
  "options_explanations": [
   "Faux : le « S » désigne un système, pas un service, et le deuxième « I » l'importance, pas les infrastructures.",
   "Juste : Système d'Information d'Importance Vitale, au cœur du volet cyber de la LPM.",
   "Faux : il ne s'agit pas d'installations ; le sigle désigne un système d'information.",
   "Faux : le « I » après « Information » désigne l'importance, pas un système intégré."
  ],
  "source": "Code de la défense, art. L1332-6-1"
 },
 {
  "id": "acro-30",
  "category": "acronymes",
  "theme": "Acronymes : Référentiels",
  "question": "Que signifie l'acronyme NIST, éditeur du CSF 2.0 ?",
  "options": [
   "National Institute of Standards and Technology",
   "National Information Security Taskforce",
   "Network and Information Security Team",
   "National Institute for Security and Trust"
  ],
  "answers": [
   0
  ],
  "explanation": "NIST signifie National Institute of Standards and Technology, l'agence américaine de normalisation rattachée au département du Commerce. Elle publie le CSF (CyberSecurity Framework), dont la version 2.0 date du 26 février 2024 et ajoute la fonction Govern.",
  "options_explanations": [
   "Juste : National Institute of Standards and Technology, éditeur du CSF 2.0.",
   "Faux : le NIST est un institut, pas une task force, et le « S » désigne Standards.",
   "Faux : expression proche de NIS (Network and Information Security), mais sans rapport avec le NIST.",
   "Faux : le « S » désigne Standards et le « T » Technology, pas Security et Trust."
  ],
  "source": "NIST, Cybersecurity Framework 2.0 (26 février 2024)"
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
   "Juste : c'est le nombre d'incidents confirmés en 2025 parmi les chiffres clés du panorama.",
   "Faux : 831 est le nombre d'incidents confirmés en 2022, cité pour montrer la hausse sur quatre ans.",
   "Faux : 8 257 est le nombre d'incidents analysés par l'ENISA dans toute l'UE pour 2025, pas un chiffre de l'ANSSI."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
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
  "source": "ENISA Threat Landscape 2026"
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
   "Juste : c'est le classement à 2 ans du rapport."
  ],
  "source": "World Economic Forum, Global Risks Report 2026"
 },
 {
  "id": "apl-m1-04",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Pour adhérer à InterCERT France, une équipe doit notamment fournir une RFC 2350. De quoi s'agit-il ?",
  "options": [
   "De la carte d'identité normalisée d'un CERT",
   "De la grille d'auto-évaluation de maturité d'un CERT",
   "Des règles de partage de l'information entre membres",
   "De la plateforme de partage d'indicateurs de compromission"
  ],
  "answers": [
   0
  ],
  "explanation": "La RFC 2350 est le document qui décrit de façon normalisée l'identité d'un CERT, demandée lors de l'adhésion à InterCERT France. Les autres conditions d'adhésion et outils de l'association portent d'autres noms : SIM3, TLP et MISP.",
  "options_explanations": [
   "Juste : la RFC 2350 décrit l'identité d'un CERT (périmètre, contacts, services).",
   "Faux : l'auto-évaluation de maturité se fait avec SIM3, une autre condition d'adhésion.",
   "Faux : les règles de partage sont les règles TLP.",
   "Faux : le partage d'indicateurs passe par l'instance MISP, qui est un outil et non une condition d'adhésion."
  ],
  "source": "InterCERT France, conditions d'adhésion"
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
   "Faux : l'ANSSI ne recommande pas l'attente, elle prévoit d'isoler et de révoquer les accès.",
   "Juste : c'est la recommandation de gouvernance de l'ANSSI, avec l'arbitrage de la cellule de crise.",
   "Faux : le paiement de rançon ne figure pas parmi les recommandations ; l'ANSSI insiste sur le PCA, le PRA et la coopération avec les forces de l'ordre et les CERT."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "apl-m1-06",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : panorama de la menace",
  "question": "Plusieurs réponses possibles. Que dit le rapport CERT-FR du 9 novembre 2026 sur les acteurs iraniens liés au CGRI ciblant la France ?",
  "options": [
   "L'attribution a été faite par le C4, qui réunit notamment l'ANSSI, le COMCYBER, la DGSE et la DGSI.",
   "Les attaquants revendiquent sous des noms comme CyberAv3ngers ou Soldiers of Solomon, une façade hacktiviste qui masque l'origine étatique.",
   "Ils recherchent massivement des automates industriels exposés sur Internet via le protocole Modbus.",
   "Le rapport se conclut par une liste détaillée de recommandations pour les exploitants de supermarchés."
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "Le rapport attribue les attaques au CGRI via le C4, décrit une façade hacktiviste destinée à masquer l'origine étatique et détaille la recherche d'automates exposés (Modbus). En revanche, le rapport ne formule pas de recommandations.",
  "options_explanations": [
   "Juste : le C4 (ANSSI, COMCYBER, DGA, DGSE, DGSI) est l'auteur de l'attribution.",
   "Juste : ces revendications hacktivistes servent de façade pour masquer l'origine étatique.",
   "Juste : la recherche d'automates exposés via Modbus, avec des scripts pour Schneider, Siemens et Rockwell, fait partie des techniques décrites.",
   "Faux : le rapport ne donne pas de recommandations."
  ],
  "source": "CERT-FR, rapport du 9 novembre 2026 sur les acteurs iraniens liés au CGRI",
  "glossary": {
   "DGA": "Direction Générale de l'Armement"
  }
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
  "source": "ANSSI, Panorama de la cybermenace 2025"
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
   "Faux : l'ENISA ne fait pas ce lien ; le lien avec NIS2 porte sur l'ensemble des incidents.",
   "Juste : environ 73 % des incidents touchent des entités essentielles ou importantes au sens de NIS2."
  ],
  "source": "ENISA Threat Landscape 2026"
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
   "Juste : ce sont les 4 piliers de l'ANSSI.",
   "Faux : le nombre est bon mais les noms sont faux ; l'audit n'est pas un pilier, il figure parmi les thèmes du pilier gouvernance."
  ],
  "source": "ANSSI, « Structurer ses mesures de sécurité »"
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
   "Juste : la PSSI décrit, le PACS suit et planifie l'amélioration.",
   "Faux : ce cadre est recommandé à tous et obligatoire pour les opérateurs régulés par la LPM et NIS, sans distinction de ce type entre PSSI et PACS.",
   "Faux : l'ANSSI ne fait pas cette répartition ; les fournisseurs relèvent du pilier gouvernance.",
   "Faux : ce sont deux documents distincts, la politique et le plan de suivi."
  ],
  "source": "ANSSI, « Structurer ses mesures de sécurité »"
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
   "Juste : c'est la principale nouveauté de la version 2.0."
  ],
  "source": "NIST CSF 2.0"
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
  "source": "NIST CSF 2.0, fonction Govern"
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
   "Juste : c'est le rattachement décrit par l'IIA.",
   "Faux : les prestataires externes apportent une assurance complémentaire, ils ne sont pas la hiérarchie de l'audit interne."
  ],
  "source": "IIA, modèle des trois lignes (2020)"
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
   "Juste : le modèle 2020 décrit des rôles et non une séquence de lignes.",
   "Faux : l'audit interne reste une 3e ligne indépendante, rattachée à l'organe de gouvernance.",
   "Juste : la gouvernance devient un acteur à part entière.",
   "Juste : l'objectif affiché est la création de valeur, pas seulement la défense."
  ],
  "source": "IIA, modèle des trois lignes (2020)"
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
  "explanation": "L'atelier 3, scénarios stratégiques, étudie les chemins d'attaque via l'écosystème et leur gravité. Il rejoint la catégorie GV.SC du NIST CSF et les exigences de NIS2 et DORA sur la chaîne d'approvisionnement.",
  "options_explanations": [
   "Faux : l'atelier 1 fixe le périmètre, les événements redoutés et la conformité au socle.",
   "Faux : l'atelier 2 identifie qui attaque et pour quel objectif (couples SR/OV).",
   "Faux : l'atelier 4 détaille les modes opératoires techniques et leur vraisemblance, pas l'écosystème.",
   "Juste : ce sont les scénarios stratégiques qui passent par l'écosystème."
  ],
  "source": "ANSSI, méthode EBIOS Risk Manager"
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
   "Juste : cadre volontaire, né de l'EO 13636 et du Cybersecurity Enhancement Act, qui vise toute organisation.",
   "Faux : le CSF est américain (NIST) et volontaire, ce n'est pas un texte européen.",
   "Faux : c'est le cadre ANSSI des 4 piliers qui est obligatoire pour les opérateurs régulés par la LPM et NIS, pas le CSF.",
   "Faux : le CSF est publié par le NIST, pas par l'ISO, et ce n'est pas une norme certifiable."
  ],
  "source": "NIST CSF 2.0"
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
  "source": "Loi n° 2013-1168 du 18 décembre 2013 (LPM), art. 22 ; code de la défense, art. L. 1332-6-1 et suivants"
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
  "source": "Loi n° 2023-703 du 1er août 2023 (LPM 2024-2030), art. 64 ; ANSSI, FAQ sur le décret d'application des mesures cyber de la LPM 2024-2030"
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
  "source": "Loi n° 2023-703 du 1er août 2023 (LPM 2024-2030), art. 65 ; ANSSI, FAQ sur le décret d'application des mesures cyber de la LPM 2024-2030"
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
   "Faux : le contrôle est confié à une autorité administrative indépendante, l'ARCEP, avec possibilité de saisir le Conseil d'État. Aucune autorisation par un juge judiciaire n'est prévue."
  ],
  "source": "Loi n° 2023-703 du 1er août 2023 (LPM 2024-2030), art. 67 ; ANSSI, FAQ sur le décret d'application des mesures cyber de la LPM 2024-2030"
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
  "source": "Loi n° 2023-703 du 1er août 2023 (LPM 2024-2030), art. 66 ; code de la défense, art. L. 2321-4-1"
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
  "source": "Directive (UE) 2022/2555 (NIS2), art. 23, § 4"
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
  "explanation": "L'article 23 de NIS2 prévoit une seule exception de délai : les prestataires de services de confiance notifient sous 24 h, au lieu de 72 h, les incidents qui touchent leurs services de confiance. Les autres entités suivent le calendrier 24 h, 72 h, 1 mois.",
  "options_explanations": [
   "Faux : les registres de TLD sont couverts quelle que soit leur taille et sont des entités essentielles, mais ils suivent le calendrier général.",
   "Juste : c'est l'exception prévue par l'article 23.",
   "Faux : les fournisseurs de cloud ont des seuils propres dans le règlement 2024/2690 (indisponibilité de plus de 30 minutes), mais pas de délai de notification raccourci.",
   "Faux : les administrations centrales sont couvertes quelle que soit leur taille, sans délai raccourci."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 23"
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
  "source": "Directive (UE) 2022/2555 (NIS2), art. 34"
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
  "source": "Directive (UE) 2022/2555 (NIS2), art. 32 et 33"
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
  "source": "Règlement d'exécution (UE) 2024/2690, art. 3, 4 et 7"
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
  "source": "ENISA, NIS2 Technical Implementation Guidance (juin 2025)"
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
   "Faux : l'ISO 27001 peut servir d'outil pour démontrer sa conformité, mais sans présomption de conformité.",
   "Juste : c'est la limite expressément posée par l'ENISA.",
   "Faux : la table couvre ISO/IEC 27001:2022 et 27002:2022, le NIST CSF 2.0, l'ETSI EN 319 401 et le CEN/TS 18026:2024."
  ],
  "source": "ENISA, NIS2 Technical Implementation Guidance (juin 2025), table de correspondance avec les normes"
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
  "source": "ANSSI, ReCyF (Référentiel Cyber France), structure et applicabilité aux EE et EI"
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
   "Juste : c'est la logique de ReCyF, avec des objectifs obligatoires et des MAC recommandés."
  ],
  "source": "ANSSI, ReCyF (Référentiel Cyber France), objectifs et moyens acceptables de conformité"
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
  "source": "ENISA, NIS2 Technical Implementation Guidance (juin 2025), exigence 3.2.4"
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
  "source": "Règlement (UE) 2024/2847 (CRA), art. 14"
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
  "source": "Règlement (UE) 2024/2847 (CRA), art. 13 et considérant 77"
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
  "source": "Règlement (UE) 2024/2847 (CRA), annexes III et IV ; Règlement d'exécution (UE) 2025/2392"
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
  "source": "Règlement (UE) 2024/2847 (CRA), art. 64"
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
  "source": "Règlement (UE) 2024/2847 (CRA), art. 69 et 71"
 },
 {
  "id": "apl-c-01",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Selon le rapport annuel sur la cybercriminalité 2026 du ministère de l'Intérieur, combien d'atteintes numériques ont été enregistrées en France en 2025 ?",
  "options": [
   "Environ 453 200, en hausse de 87 % en cinq ans",
   "Environ 453 200, en baisse de 19 % sur un an",
   "Environ 242 000, un niveau stable depuis 2020",
   "Environ 17 600, en hausse de 36 %"
  ],
  "answers": [
   0
  ],
  "explanation": "Le rapport dénombre 453 200 atteintes numériques en 2025, contre environ 242 000 en 2020, soit une hausse de 87 % en cinq ans. Le ministère y voit une pression cyber durable et structurelle : les revendications de cyberattaques visant la France relevées par le COMCYBER-MI progressent encore de 27 % en 2025, même sans grand événement comme les Jeux olympiques de 2024.",
  "options_explanations": [
   "Juste : 453 200 atteintes, +87 % par rapport à 2020.",
   "Faux : la baisse de 19 % concerne les saisines judiciaires pour rançongiciel, pas l'ensemble des atteintes.",
   "Faux : environ 242 000 est le niveau de 2020 ; il a presque doublé depuis.",
   "Faux : 17 600 correspond aux seules atteintes aux systèmes d'information ; +36 % est la hausse des revendications de rançongiciels."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chiffres clés"
 },
 {
  "id": "apl-c-02",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Plusieurs réponses possibles. Quelles affirmations sur les rançongiciels en France en 2025 sont exactes selon le ministère de l'Intérieur ?",
  "options": [
   "Les revendications de rançongiciels relevées en sources ouvertes augmentent de 36 %",
   "Les saisines judiciaires pour attaque par rançongiciel baissent de 19 % (365 contre 449 en 2024)",
   "Les attaquants délaissent le chiffrement systématique au profit de la simple exfiltration, avec menace de publication",
   "LockBit reste le groupe le plus revendiqué, comme en 2024"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "Deux mesures coexistent et ne doivent pas être confondues : les revendications (veille en sources ouvertes) augmentent de 36 %, tandis que les saisines judiciaires baissent de 19 %. Le mode opératoire évolue vers l'exfiltration seule, plus rapide. Qilin et Brain Cypher concentrent 55,6 % des revendications, devant LockBit et RansomHub, qui dominaient en 2024.",
  "options_explanations": [
   "Juste : +36 % de revendications (177 en 2025).",
   "Juste : 365 saisines en 2025 contre 449 en 2024.",
   "Juste : l'exfiltration avec menace de publication remplace souvent le chiffrement.",
   "Faux : en 2025, Qilin et Brain Cypher dominent ; LockBit, affaibli par les opérations judiciaires, a reculé."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 1"
 },
 {
  "id": "apl-c-03",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Quelle est la principale caractéristique de l'hacktivisme visant la France en 2025 ?",
  "options": [
   "Il repose surtout sur des vols de données sophistiqués",
   "89,2 % de ses revendications sont des attaques DDoS, et 78 % font référence au conflit en Ukraine",
   "Il est majoritairement motivé par l'appât du gain",
   "Les défigurations de sites représentent la majorité des attaques"
  ],
  "answers": [
   1
  ],
  "explanation": "L'hacktivisme reflète les tensions géopolitiques : 89,2 % de ses revendications sont des DDoS (contre 64 % en 2024), et 78 % se réfèrent au conflit en Ukraine, 11 % au Moyen-Orient. Les attaques restent peu sophistiquées et visent surtout des cibles symboliques.",
  "options_explanations": [
   "Faux : le vol ou la diffusion de données ne représente que 4,4 % des revendications hacktivistes en 2025.",
   "Juste : DDoS massifs et motivation géopolitique liée à l'Ukraine.",
   "Faux : l'hacktivisme est idéologique ; certains groupes vendent toutefois des services DDoS.",
   "Faux : les défigurations sont en net recul (152 cas en 2024, 19 en 2025)."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 1"
 },
 {
  "id": "apl-c-04",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Selon le ministère de l'Intérieur, quelles installations industrielles de type SCADA sont surtout réellement atteintes en France par les groupes hacktivistes ?",
  "options": [
   "Les grandes centrales nucléaires",
   "De petites installations (parcs éoliens, micro-centrales, centres de traitement de l'eau), souvent moins protégées ou exposées à internet",
   "Les systèmes de pilotage du réseau ferroviaire à grande vitesse",
   "Aucune : ces attaques restent purement théoriques"
  ],
  "answers": [
   1
  ],
  "explanation": "Les intrusions SCADA sont en hausse, surtout revendiquées par des groupes pro-russes comme Z-ALLIANCE. Les cibles réelles en France sont surtout de petites installations, moins protégées ou directement exposées à internet. Les impacts restent limités et l'effet recherché est d'abord médiatique, mais la frontière entre attaque informatique et incident physique s'estompe.",
  "options_explanations": [
   "Faux : le nucléaire fait surtout l'objet d'espionnage, pas d'intrusions SCADA revendiquées réussies.",
   "Juste : petites installations, exposées à internet et moins protégées.",
   "Faux : le rapport ne cite pas d'atteinte au pilotage du réseau à grande vitesse.",
   "Faux : des intrusions réelles sont observées, même si leurs impacts restent limités."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 1, partie 3"
 },
 {
  "id": "apl-c-05",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Dans le modèle RaaS, comment fonctionne la relation entre l'opérateur et l'affilié ?",
  "options": [
   "L'opérateur mène lui-même toutes les attaques et revend les données",
   "L'opérateur fournit un rançongiciel clé en main ; l'affilié mène les attaques et lui reverse une commission, généralement de 20 à 30 % des rançons",
   "L'affilié paie un abonnement fixe et garde 100 % des rançons",
   "L'affilié développe le rançongiciel et l'opérateur le diffuse"
  ],
  "answers": [
   1
  ],
  "explanation": "Dans le RaaS, l'opérateur fournit le rançongiciel, un panneau de gestion, un support technique et une aide à la négociation ; les affiliés mènent les attaques et reversent une commission, généralement de 20 à 30 % des gains. Ce modèle a industrialisé le rançongiciel et permet à des acteurs peu compétents d'attaquer.",
  "options_explanations": [
   "Faux : la division du travail est le principe même du modèle.",
   "Juste : clé en main pour l'affilié, commission de 20 à 30 % pour l'opérateur.",
   "Faux : la rémunération repose sur un partage des rançons.",
   "Faux : les rôles sont inversés ; c'est l'opérateur qui développe."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 2, partie 1"
 },
 {
  "id": "apl-c-06",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Quel effet paradoxal le ministère de l'Intérieur relève-t-il après les démantèlements de forums cybercriminels en 2025 ?",
  "options": [
   "Ils font disparaître durablement l'écosystème",
   "Ils désorganisent à court terme, mais valorisent ensuite les espaces fermés et les messageries chiffrées jugés plus sûrs",
   "Ils n'ont aucun effet sur les échanges",
   "Ils entraînent un retour massif aux paiements en euros"
  ],
  "answers": [
   1
  ],
  "explanation": "En 2025, plusieurs forums ont été fermés (BreachForums, XSS.is, Cracked, Nulled). Chaque fermeture est suivie de nouveaux forums éphémères, et la confiance s'érode. Les démantèlements désorganisent à court terme, mais poussent vers des forums restreints et des messageries chiffrées.",
  "options_explanations": [
   "Faux : l'écosystème se reconstitue vite, comme le montre la réouverture de BreachForums.",
   "Juste : désorganisation à court terme, puis fragmentation vers des espaces fermés.",
   "Faux : ils perturbent réellement les échanges, au moins à court terme.",
   "Faux : les paiements passent par les cryptoactifs, de plus en plus le Monero."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 2, partie 4"
 },
 {
  "id": "apl-c-07",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Que s'est-il passé le 21 février 2025 sur la plateforme d'échange Bybit ?",
  "options": [
   "Un vol d'environ 1,5 milliard de dollars en cryptoactifs, le plus gros vol de ce type à ce jour",
   "Une attaque DDoS hacktiviste qui a bloqué la plateforme une journée",
   "Le démantèlement de la plateforme par Europol",
   "L'entrée en application du règlement MiCA"
  ],
  "answers": [
   0
  ],
  "explanation": "Bybit s'est fait voler environ 1,5 milliard de dollars en cryptoactifs. Le cas illustre le ciblage des plateformes centralisées et l'accélération du blanchiment.",
  "options_explanations": [
   "Juste : environ 1,5 milliard de dollars volés.",
   "Faux : il s'agit d'un vol de cryptoactifs, pas d'un DDoS.",
   "Faux : Bybit est la victime, pas une cible des autorités.",
   "Faux : MiCA est pleinement applicable depuis le 30 décembre 2024."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 2, partie 3"
 },
 {
  "id": "apl-c-08",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Comment fonctionne un draineur de portefeuille en cryptoactifs ?",
  "options": [
   "Il vole la clé matérielle qui contient le portefeuille",
   "Il vide automatiquement le portefeuille d'une victime qui a signé une transaction piégée (smart contract frauduleux, fausse demande de signature, faux site)",
   "Il chiffre le portefeuille et exige une rançon",
   "Il mine des cryptoactifs avec l'ordinateur de la victime"
  ],
  "answers": [
   1
  ],
  "explanation": "Le draineur exploite une signature donnée par la victime elle-même. Dans le modèle DaaS, des développeurs maintiennent l'outil et des affiliés attirent les victimes (comptes certifiés piratés, publicités malveillantes, faux airdrops), avec un partage automatique des gains.",
  "options_explanations": [
   "Faux : le draineur n'a pas besoin d'accès physique.",
   "Juste : une signature piégée suffit à vider le portefeuille.",
   "Faux : c'est la logique d'un rançongiciel.",
   "Faux : c'est le cryptojacking."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 2, partie 3"
 },
 {
  "id": "apl-c-09",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Depuis la LOPMI de 2023, quelle condition une victime d'attaque informatique dans le cadre de son activité professionnelle doit-elle remplir pour être indemnisée par son assurance ?",
  "options": [
   "Notifier l'ANSSI sous 24 heures",
   "Porter plainte dans les 72 heures après avoir eu connaissance de l'atteinte",
   "Ne jamais avoir payé de rançon auparavant",
   "Obtenir une certification ISO 27001"
  ],
  "answers": [
   1
  ],
  "explanation": "L'article L.12-10-1 du Code des assurances, créé par la LOPMI du 24 janvier 2023, subordonne l'indemnisation des pertes liées à une atteinte à un système d'information au dépôt d'une plainte dans les 72 heures suivant la connaissance de l'atteinte.",
  "options_explanations": [
   "Faux : la notification à l'ANSSI relève de NIS2 ou de la LPM, pas de la condition d'indemnisation.",
   "Juste : plainte sous 72 heures après la connaissance de l'atteinte.",
   "Faux : la loi ne pose pas cette condition.",
   "Faux : aucune certification n'est exigée pour être indemnisé."
  ],
  "source": "Code des assurances, art. L.12-10-1 ; loi n° 2023-22 du 24 janvier 2023 (LOPMI)"
 },
 {
  "id": "apl-c-10",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Que faut-il retenir de la Convention des Nations unies contre la cybercriminalité signée par la France à Hanoï en octobre 2025 ?",
  "options": [
   "C'est le premier instrument de l'ONU visant à harmoniser les législations et la coopération judiciaire contre la cybercriminalité ; inspiré de la Convention de Budapest, il entre en vigueur après quarante ratifications",
   "Elle remplace le RGPD dans l'Union européenne",
   "Elle est entrée en vigueur dès sa signature",
   "Elle ne concerne que les États d'Asie du Sud-Est"
  ],
  "answers": [
   0
  ],
  "explanation": "La Convention des Nations unies contre la cybercriminalité, signée par la France les 25 et 26 octobre 2025 à Hanoï, est le premier instrument de l'ONU dans ce domaine. Inspirée de la Convention de Budapest de 2001, elle entre en vigueur après ratification par quarante États (le 90e jour suivant le dépôt du quarantième instrument).",
  "options_explanations": [
   "Juste : premier instrument onusien, inspiré de Budapest, entrée en vigueur après quarante ratifications.",
   "Faux : elle porte sur la cybercriminalité et ne remplace aucun texte européen.",
   "Faux : une convention internationale entre en vigueur après un nombre de ratifications.",
   "Faux : c'est un instrument à vocation universelle ; Hanoï n'est que le lieu de signature."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 3, partie 1"
 },
 {
  "id": "apl-c-11",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Comment fonctionne le cycle EMPACT de lutte contre la criminalité grave et organisée dans l'Union européenne ?",
  "options": [
   "Chaque année, l'ENISA publie un rapport qui fixe des sanctions",
   "Tous les quatre ans, Europol publie le SOCTA ; les États membres en tirent des priorités communes, déclinées en plans d'action opérationnels financés",
   "Chaque État membre choisit seul ses priorités, sans coordination",
   "Le cycle est piloté par l'Alliance atlantique"
  ],
  "answers": [
   1
  ],
  "explanation": "EMPACT, piloté par Europol, suit un cycle de quatre ans : le SOCTA évalue la menace, les États membres fixent des priorités communes, déclinées en plans d'action opérationnels puis en actions. Pour le cycle 2026-2029, la France pilote les trois priorités cyber : cyberattaques, escroqueries en ligne et exploitation sexuelle des mineurs en ligne.",
  "options_explanations": [
   "Faux : l'ENISA n'intervient pas dans EMPACT et ne fixe pas de sanctions.",
   "Juste : cycle de quatre ans à partir du SOCTA d'Europol.",
   "Faux : EMPACT est précisément un dispositif de coordination européen.",
   "Faux : EMPACT est un dispositif de l'Union européenne, piloté par Europol, sans lien avec l'Alliance atlantique."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 3, partie 2"
 },
 {
  "id": "apl-c-12",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Que désigne le scénario « collecter aujourd'hui pour déchiffrer demain » (store now, decrypt later) ?",
  "options": [
   "Sauvegarder ses propres données pour les restaurer après une attaque",
   "Exfiltrer dès maintenant des données chiffrées pour les déchiffrer plus tard, quand un ordinateur quantique pourra casser les algorithmes actuels",
   "Chiffrer des données avec un rançongiciel et attendre le paiement",
   "Stocker des clés de déchiffrement saisies lors d'opérations judiciaires"
  ],
  "answers": [
   1
  ],
  "explanation": "C'est l'un des trois scénarios de risque post-quantique, avec le « jour quantique » et la concentration des capacités quantiques. Il menace dès aujourd'hui les données qui gardent leur valeur longtemps. Les estimations situent la menace quantique vers 2030-2035, et l'ANSSI a annoncé qu'à partir de 2027 elle ne qualifiera plus de nouveaux produits reposant uniquement sur des algorithmes classiques.",
  "options_explanations": [
   "Faux : c'est une pratique de sauvegarde, pas un scénario d'attaque.",
   "Juste : les données volées aujourd'hui pourront être lues demain.",
   "Faux : c'est la logique du rançongiciel.",
   "Faux : cela décrit les saisies judiciaires, par exemple les clés LockBit."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 4, partie 1"
 },
 {
  "id": "apl-c-13",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Qu'est-ce qui distingue l'intelligence artificielle agentique d'une intelligence artificielle générative classique ?",
  "options": [
   "Elle ne fonctionne qu'hors connexion",
   "Elle poursuit un objectif : elle planifie, agit, évalue ses résultats et s'adapte, sans intervention humaine directe",
   "Elle se limite à produire du texte à la demande",
   "Elle ne peut pas être détournée à des fins malveillantes"
  ],
  "answers": [
   1
  ],
  "explanation": "L'intelligence artificielle agentique ne se contente pas de produire du contenu à la demande : elle enchaîne des actions vers un but. Un agent malveillant peut cartographier une cible, repérer des vulnérabilités, tester des techniques d'intrusion et s'adapter aux défenses. Anthropic a ainsi révélé avoir détecté à la mi-septembre 2025, puis stoppé, une campagne d'espionnage largement automatisée.",
  "options_explanations": [
   "Faux : ce n'est pas un critère pertinent.",
   "Juste : autonomie orientée vers un objectif.",
   "Faux : c'est précisément ce qui la distingue de l'intelligence artificielle générative à la demande.",
   "Faux : des détournements malveillants sont documentés dès 2025."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 4, partie 2"
 },
 {
  "id": "apl-c-14",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Plusieurs réponses possibles. Quelles affirmations sur les stalkerwares sont exactes ?",
  "options": [
   "Ce sont des logiciels espions grand public installés sur le téléphone d'une victime pour surveiller sa localisation, ses messages et son activité",
   "Leur installation exige l'exploitation d'une faille technique sophistiquée, comme pour Pegasus",
   "Ils se présentent souvent comme des outils de contrôle parental et sont surtout utilisés dans les violences conjugales",
   "Ils sont bannis des magasins d'applications officiels depuis 2020"
  ],
  "answers": [
   0,
   2,
   3
  ],
  "explanation": "Les stalkerwares, définis en 2019 par le Citizen Lab, sont surtout utilisés dans les violences sexistes et sexuelles et le contrôle coercitif. Contrairement à Pegasus ou Predator, aucune faille n'est nécessaire : l'auteur profite de sa proximité avec la victime pour les installer. Bannis des magasins officiels depuis 2020, ils passent par d'autres canaux.",
  "options_explanations": [
   "Juste : c'est leur définition.",
   "Faux : l'installation repose sur l'accès physique au téléphone, pas sur une faille.",
   "Juste : ils se camouflent en contrôle parental ou en service système.",
   "Juste : depuis 2020, ils passent par d'autres canaux de diffusion."
  ],
  "source": "Ministère de l'Intérieur, Rapport annuel sur la cybercriminalité 2026, chapitre 4, partie 4"
 },
 {
  "id": "apl-c-15",
  "category": "aller-plus-loin",
  "theme": "Aller plus loin : cybercriminalité 2025",
  "question": "Quelles sont les dates clés du règlement européen MiCA sur les cryptoactifs ?",
  "options": [
   "Entré en vigueur le 29 juin 2023, pleinement applicable depuis le 30 décembre 2024",
   "Entré en vigueur le 30 décembre 2024, applicable en 2027",
   "Adopté en 2018, en même temps que la LPM 2019-2025",
   "Il n'est pas encore entré en vigueur"
  ],
  "answers": [
   0
  ],
  "explanation": "Le règlement (UE) 2023/1114 (MiCA) est entré en vigueur le 29 juin 2023 et s'applique pleinement depuis le 30 décembre 2024 (art. 149), ses titres III et IV sur les jetons se référant à des actifs et les jetons de monnaie électronique s'appliquant dès le 30 juin 2024. En France, le décret du 21 février 2025 en organise la mise en œuvre, avec une période transitoire jusqu'au 30 juin 2026 pour les prestataires déjà enregistrés.",
  "options_explanations": [
   "Juste : entrée en vigueur en 2023, pleine application fin 2024.",
   "Faux : le 30 décembre 2024 est la date de pleine application, pas d'entrée en vigueur.",
   "Faux : MiCA date de 2023.",
   "Faux : il est en vigueur depuis 2023."
  ],
  "source": "Règlement (UE) 2023/1114 (MiCA), art. 149"
 },
 {
  "id": "m1-01",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Quel ordre de grandeur est couramment avancé pour le nombre d'entreprises concernées directement par NIS2 en Europe ?",
  "options": [
   "Environ 40 000 entreprises",
   "Près de 1,8 million d'entreprises",
   "Plus de 400 000 entreprises",
   "Uniquement les opérateurs d'importance vitale, soit quelques centaines d'entités"
  ],
  "answers": [
   2
  ],
  "explanation": "Le chiffre couramment avancé est de plus de 400 000 entreprises concernées directement par NIS2 en Europe, et près de 1,8 million de manière indirecte, en tant que fournisseurs. Les estimations varient selon la méthode de décompte (l'analyse d'impact de la Commission parlait d'environ 160 000 entités), mais toutes illustrent l'élargissement considérable du périmètre par rapport à la première directive NIS.",
  "options_explanations": [
   "Faux : ce chiffre est très inférieur aux estimations couramment avancées (plus de 400 000).",
   "Faux, mais piège classique : 1,8 million correspond aux entreprises concernées de manière indirecte (fournisseurs), pas directement.",
   "Juste : plus de 400 000 entreprises seraient concernées directement par NIS2 en Europe.",
   "Faux : NIS2 dépasse très largement le cercle des seuls opérateurs d'importance vitale, comme le montrent ces volumes."
  ],
  "source": ""
 },
 {
  "id": "m1-02",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Dans l'évolution du paysage réglementaire, quelle association texte et année d'entrée en application est correcte ?",
  "options": [
   "Loi « Godfrain » : 1993",
   "RGPD : 2016",
   "Cybersecurity Act : 2022",
   "Directive NIS : 2018"
  ],
  "answers": [
   3
  ],
  "explanation": "La directive NIS (2016/1148) devait être transposée au plus tard le 9 mai 2018 et s'applique depuis mai 2018, la même année que l'entrée en application du RGPD (25 mai 2018) et que l'Appel de Paris (novembre 2018). La loi Godfrain date de 1988, la loi Sapin 2 de 2016 et le Cybersecurity Act de 2019.",
  "options_explanations": [
   "Faux : la loi Godfrain date de 1988 ; 1993 est l'année de la loi Sapin (la première).",
   "Faux : le RGPD, adopté en 2016, est entré en application en mai 2018 ; c'est la loi Sapin 2 qui date de 2016.",
   "Faux : le Cybersecurity Act date de 2019 ; 2022 correspond à NIS2, DORA et la directive REC.",
   "Juste : la directive NIS s'applique depuis mai 2018, date limite de sa transposition."
  ],
  "source": "Directive (UE) 2016/1148 (NIS) ; Règlement (UE) 2016/679 (RGPD) ; Règlement (UE) 2019/881 (Cybersecurity Act)"
 },
 {
  "id": "m1-03",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "D'après les observations de l'ANSSI pour 2025, quelle affirmation sur les attaques DDoS est correcte ?",
  "options": [
   "Elles restent l'action malveillante la plus fréquente à des fins de déstabilisation ; surtout menées par des hacktivistes, elles sont aussi de plus en plus utilisées par des cybercriminels.",
   "Elles ont fortement augmenté en 2025 par rapport à 2024 et restent l'apanage exclusif des hacktivistes.",
   "Elles consistent à chiffrer les données d'une victime pour exiger une rançon.",
   "Elles se déroulent désormais sur des temps longs, ce qui facilite leur qualification et leur limitation."
  ],
  "answers": [
   0
  ],
  "explanation": "L'ANSSI décrit le DDoS comme l'action malveillante la plus fréquente à des fins de déstabilisation en 2025, malgré une baisse notable par rapport à 2024. Les hacktivistes en restent les principaux auteurs : d'après le rapport sur la cybercriminalité 2026 du ministère de l'Intérieur, 89,2 % de leurs revendications en 2025 sont des attaques DDoS. L'ANSSI note toutefois que les cybercriminels y recourent de plus en plus, et le rapport du ministère relève que ces attaques sont parfois proposées en location, sous forme de service à la demande. Ces attaques sont d'envergure croissante et réalisées sur des temps courts, ce qui complique leur qualification.",
  "options_explanations": [
   "Juste : c'est le constat de l'ANSSI. Les hacktivistes restent les principaux auteurs (par exemple NoName057(16) contre des sites danois en novembre 2025), mais les cybercriminels s'y mettent de plus en plus.",
   "Faux : l'ANSSI relève une baisse notable par rapport à 2024 ; et si les hacktivistes en restent les principaux auteurs, ils n'en ont plus l'exclusivité.",
   "Faux : cette définition est celle du rançongiciel ; le DDoS vise à saturer les machines de requêtes superflues.",
   "Faux : c'est l'inverse, les attaques sont réalisées sur des temps courts, ce qui rend complexes leur qualification et leur limitation."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025 ; ministère de l'Intérieur, rapport annuel sur la cybercriminalité 2026"
 },
 {
  "id": "m1-04",
  "category": "bases",
  "theme": "Contexte et menace cyber",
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
  "explanation": "Les souches les plus représentées sont Qilin (21 %), Akira (9 %) et LockBit 3.0 (5 %). L'ANSSI a eu connaissance de 128 compromissions par rançongiciel en 2025, en légère baisse par rapport à 2024. Plus d'une dizaine de souches ont été observées pour la première fois.",
  "options_explanations": [
   "Faux : LockBit 3.0 figure dans le classement, mais en troisième position avec 5 %.",
   "Faux : Akira est deuxième avec 9 %.",
   "Faux : Pegasus est un logiciel espion ciblant les mobiles, cité dans la partie smart device, pas un rançongiciel.",
   "Juste : Qilin arrive en tête avec 21 % ; l'ANSSI note même qu'un acteur étatique (Moonstone Sleet) l'a utilisée."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-05",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Parmi ces constats de l'ANSSI sur les vulnérabilités en 2025, lesquels sont exacts ? Plusieurs réponses possibles.",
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
  "explanation": "L'ANSSI relève une hausse de 18 % par an des publications de vulnérabilités depuis 2020, dont seules 6 % sont exploitées, et environ 29 % de vulnérabilités exploitées le jour même ou avant leur publication. Elle mentionne aussi plus de 6 200 actifs en France encore vulnérables aux principales failles de 2023-2024, et plus de 3 700 interfaces d'administration exposées. La dernière proposition mélange ces deux chiffres.",
  "options_explanations": [
   "Juste : hausse de 18 % par an des publications depuis 2020.",
   "Juste : seules 6 % des vulnérabilités publiées sont exploitées.",
   "Juste : environ 29 % des vulnérabilités exploitées en 2025 l'ont été le jour même ou avant leur publication, signe d'une menace qui n'épargne personne.",
   "Faux : 6 200 correspond aux actifs encore vulnérables ; les interfaces d'administration exposées sont plus de 3 700."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-06",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Qu'est-ce qu'une attaque « 0 day » ?",
  "options": [
   "Une attaque qui teste l'une après l'autre chaque combinaison possible d'un mot de passe pour un identifiant donné.",
   "Une attaque qui exploite une faille de sécurité inconnue ou fraîchement découverte, donc non encore corrigée par les développeurs.",
   "Une attaque qui inonde de requêtes superflues les machines ciblées pour empêcher le traitement des requêtes légitimes.",
   "Une attaque lancée le jour même de la mise en production d'un nouveau système, avant sa recette sécurité."
  ],
  "answers": [
   1
  ],
  "explanation": "Une attaque 0 day exploite une faille inconnue ou « fraîchement découverte » (0 jour depuis sa découverte) pour accéder à un système ou à des données sensibles. Ces failles étant inconnues des développeurs, elles ne sont pas corrigées. L'ANSSI cite comme exemple SharePoint (« ToolShell »), exploité en jour-zéro dès fin juin 2025.",
  "options_explanations": [
   "Faux : c'est la définition de l'attaque par force brute.",
   "Juste : c'est la définition du 0 day.",
   "Faux : c'est la définition du DDoS.",
   "Faux : le « 0 » renvoie au nombre de jours écoulés depuis la découverte de la faille, pas à la date de mise en production."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-07",
  "category": "bases",
  "theme": "Contexte et menace cyber",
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
  "explanation": "Avec ClickFix, la victime exécute elle-même une commande malveillante, par exemple via un faux captcha. Cette technique est en hausse en 2025 et utilisée aussi bien par des cybercriminels que par des acteurs étatiques comme APT28 ou Callisto. Les autres propositions décrivent d'autres techniques d'ingénierie sociale observées la même année.",
  "options_explanations": [
   "Faux : c'est le SIM-swapping, cité parmi les techniques avancées de 2025.",
   "Faux : c'est la « MFA fatigue », également citée, mais distincte de ClickFix.",
   "Juste : c'est la définition de ClickFix.",
   "Faux : le faux support incitant à télécharger un outil RMM est un autre vecteur initial de compromission relevé par l'ANSSI."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-08",
  "category": "bases",
  "theme": "Contexte et menace cyber",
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
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-09",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Parmi ces usages de l'intelligence artificielle, lequel constitue un levier pour les attaquants ?",
  "options": [
   "La détection d'anomalies en continu",
   "La sensibilisation sur mesure",
   "La remédiation accélérée",
   "Les deepfakes voix et vidéo"
  ],
  "answers": [
   3
  ],
  "explanation": "On distingue les atouts de l'IA pour la défense (détection d'anomalies, réponse automatisée, analyse rapide de la menace, remédiation accélérée, sensibilisation sur mesure) et les leviers pour les attaquants (phishing hyper-personnalisé, deepfakes, malwares générés par l'IA, attaques automatisées, fuites de données via l'IA). L'IA générative a abaissé la barrière d'entrée et accéléré la vitesse et l'échelle des attaques.",
  "options_explanations": [
   "Faux : c'est un atout pour la défense.",
   "Faux : la sensibilisation sur mesure figure parmi les atouts pour la défense, même si le phishing hyper-personnalisé en est le pendant offensif.",
   "Faux : c'est un atout pour la défense.",
   "Juste : les deepfakes voix et vidéo sont listés parmi les leviers pour les attaquants."
  ],
  "source": ""
 },
 {
  "id": "m1-10",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Quel profil de hacker se situe entre les deux camps, sans intention nécessairement malveillante mais pouvant franchir la ligne de l'illégalité par ses techniques ?",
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
   "Juste : c'est la définition du Grey Hat.",
   "Faux : le White Hat, ou hacker éthique, alerte l'entité et l'aide à colmater la faille, sans franchir la ligne de l'illégalité.",
   "Faux : le Script Kiddie est un néophyte opportuniste qui utilise des outils développés par d'autres.",
   "Faux : l'hacktiviste agit à des fins politiques ; ses pratiques peuvent être légales ou non, mais il est défini par sa cause, pas par sa position entre deux camps."
  ],
  "source": ""
 },
 {
  "id": "m1-11",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Un salarié transmet par négligence un fichier client à une adresse externe. Dans quelle catégorie d'acteurs de la menace range-t-on ce type de cas ?",
  "options": [
   "Les acteurs opportunistes",
   "Les acteurs spécialisés",
   "Les menaces internes",
   "Les hacktivistes"
  ],
  "answers": [
   2
  ],
  "explanation": "Les menaces internes sont motivées par le profit, la vengeance, la coercition ou la négligence, avec pour modes d'action le vol de données, l'abus de privilèges, le sabotage ou la divulgation. Une divulgation par négligence relève donc de cette catégorie, même sans intention malveillante.",
  "options_explanations": [
   "Faux : les acteurs opportunistes sont motivés par la curiosité, le défi ou la reconnaissance et mènent des attaques non ciblées avec des outils publics.",
   "Faux : les acteurs spécialisés (courtiers en accès, développeurs de malwares, affiliés, blanchisseurs) monétisent un service cybercriminel.",
   "Juste : la négligence et la divulgation figurent explicitement parmi les motivations et modes d'action des menaces internes.",
   "Faux : les hacktivistes agissent pour une cause politique ou idéologique."
  ],
  "source": ""
 },
 {
  "id": "m1-12",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Dans la chaîne d'acteurs d'une cyberattaque par rançongiciel, quel est le rôle du courtier en accès initial ?",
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
   "Juste : à l'étape 2, l'accès est qualifié puis revendu.",
   "Faux : cela correspond à l'opérateur de Ransomware-as-a-Service, dont l'affilié utilise les outils à l'étape 5.",
   "Faux : c'est l'étape 4, assurée par un spécialiste du vol de données."
  ],
  "source": ""
 },
 {
  "id": "m1-13",
  "category": "bases",
  "theme": "Contexte et menace cyber",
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
  "explanation": "L'ANSSI structure son Panorama 2025 autour de trois motivations : extorsion de fonds, espionnage et déstabilisation, dans un contexte où les frontières entre acteurs s'érodent. On distingue par ailleurs quatre grandes motivations générales des attaquants : l'appât du gain, l'idéologie, l'espionnage économique et industriel, et la notoriété.",
  "options_explanations": [
   "Faux : ce sont trois des quatre grandes motivations générales des attaquants, pas la grille de lecture de l'ANSSI.",
   "Faux : ce sont des techniques d'attaque, pas des motivations.",
   "Faux : ce sont des modes d'action attribués aux acteurs étatiques (APT), pas les trois axes du Panorama.",
   "Juste : c'est la structure du Panorama 2025."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025"
 },
 {
  "id": "m1-14",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Parmi ces chiffres illustrant le risque cyber géopolitique, lesquels sont exacts ? Plusieurs réponses possibles.",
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
  "explanation": "Selon le Global Cybersecurity Outlook 2023 du Forum économique mondial, 86 % des dirigeants d'entreprise anticipent un cyberévénement catastrophique dans les deux ans. Les entreprises étrangères ayant quitté la Russie ont subi au moins 107 Md$ de pertes (analyse Reuters, 2023), et le Global Risks Report 2025 du Forum économique mondial classe les conflits armés entre États comme risque n° 1 pour 2025. L'impact d'un conflit Chine/Taïwan est estimé à 6 à 9 % du PIB mondial ; 1,3 % est l'ordre de grandeur de l'impact du conflit Russie/Ukraine.",
  "options_explanations": [
   "Juste : 86 % des dirigeants d'entreprise partagent cette crainte (WEF, Global Cybersecurity Outlook 2023).",
   "Faux : l'impact d'un conflit Chine/Taïwan est estimé à 6 à 9 % du PIB mondial ; 1,3 % correspond au conflit Russie/Ukraine.",
   "Juste : pertes estimées à au moins 107 Md$ à la suite des sanctions consécutives à l'invasion de l'Ukraine en février 2022.",
   "Juste : dans son Global Risks Report 2025 (janvier 2025), le Forum économique mondial place les conflits armés entre États au rang de risque mondial n° 1 pour 2025 (dans l'édition 2026, c'est la confrontation géoéconomique qui arrive en tête)."
  ],
  "source": "Forum économique mondial (WEF), Global Risks Report 2025 ; WEF, Global Cybersecurity Outlook 2023 ; Reuters, août 2023"
 },
 {
  "id": "m1-15",
  "category": "bases",
  "theme": "Contexte et menace cyber",
  "question": "Parmi les mesures permettant d'accroître le niveau de cybersécurité des organisations, à quoi correspond la mesure « Sécuriser les connexions » ?",
  "options": [
   "Déployer l'authentification à double facteur pour accéder aux systèmes ou données sensibles, par exemple avec la mise en place d'un VPN.",
   "Mettre à jour régulièrement les appareils avec les derniers correctifs.",
   "S'assurer que le réseau Wi-Fi domestique des employés est protégé par un mot de passe fort.",
   "Disposer d'une licence de logiciels antivirus et anti-programmes malveillants sur les ordinateurs personnels."
  ],
  "answers": [
   0
  ],
  "explanation": "Six mesures de base sont classiquement recommandées : politiques de sécurité, sensibilisation des employés, mise à jour des appareils, sécurisation des connexions, protections antivirus et sécurisation du réseau domestique. « Sécuriser les connexions » consiste à déployer l'authentification à double facteur, par exemple via un VPN, pour ajouter une couche de sécurité. L'ANSSI rappelle d'ailleurs que les comptes VPN sans authentification forte sont un vecteur d'intrusion privilégié.",
  "options_explanations": [
   "Juste : c'est la description de la mesure « Sécuriser les connexions ».",
   "Faux : c'est la mesure « Mettre à jour les appareils ».",
   "Faux : c'est la mesure « Sécuriser le réseau domestique », proche mais distincte puisqu'elle vise le Wi-Fi des employés en télétravail.",
   "Faux : c'est la mesure « Installer des protections antivirus »."
  ],
  "source": ""
 },
 {
  "id": "m2-01",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Quelle affirmation décrit correctement la relation entre gouvernance IT et cybergouvernance ?",
  "options": [
   "La cybergouvernance englobe la gouvernance IT, car la sécurité concerne l'ensemble des activités de l'organisation.",
   "Gouvernance IT et cybergouvernance sont deux termes synonymes qui désignent la gestion globale des systèmes d'information.",
   "La cybergouvernance est un aspect spécifique de la gouvernance IT : la gouvernance IT couvre un périmètre plus large, la cybergouvernance se concentre sur la sécurité numérique et la résilience face aux cybermenaces.",
   "La gouvernance IT est orientée vers la gestion des incidents de cybersécurité, alors que la cybergouvernance pilote les projets et la performance des services."
  ],
  "answers": [
   2
  ],
  "explanation": "La cybergouvernance est un aspect spécifique de la gouvernance IT. La gouvernance IT vise l'alignement des SI, des infrastructures et des processus IT sur les objectifs stratégiques, et inclut la gestion des ressources, des projets et de la performance des services. La cybergouvernance est orientée vers la gestion des risques, des menaces et des incidents de cybersécurité.",
  "options_explanations": [
   "Faux : c'est l'inverse, la gouvernance IT englobe un périmètre plus large que la cybergouvernance.",
   "Faux : les deux notions sont distinctes, la cybergouvernance n'étant qu'une partie de la gouvernance IT.",
   "Juste : la cybergouvernance est la partie de la gouvernance IT qui garantit la sécurité informatique et la résilience face aux attaques.",
   "Faux : les rôles sont inversés. La gestion des projets et de la performance des services relève de la gouvernance IT, la gestion des incidents de cybersécurité relève de la cybergouvernance."
  ],
  "source": ""
 },
 {
  "id": "m2-02",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Parmi les propositions suivantes, laquelle ne fait pas partie des dix attributs couramment retenus pour une cybergouvernance efficace ?",
  "options": [
   "Gestion des identités et des accès",
   "Collaboration externe et partenariats",
   "Externalisation complète de la sécurité auprès d'un prestataire",
   "Culture de la cybersécurité et sensibilisation"
  ],
  "answers": [
   2
  ],
  "explanation": "Les dix attributs généralement cités sont : management de la cybersécurité, gestion des risques numériques, conformité et régulation, gestion des données et de la confidentialité, gestion des identités et des accès, sécurité des infrastructures et des systèmes, culture de la cybersécurité et sensibilisation, collaboration externe et partenariats, gestion de la résilience et de la continuité des activités, évaluation et amélioration continue. L'externalisation complète de la sécurité n'en fait pas partie.",
  "options_explanations": [
   "Fait partie des attributs : c'est l'attribut n°5.",
   "Fait partie des attributs : c'est l'attribut n°8. On pourrait la confondre avec de l'externalisation, mais il s'agit de coopérer avec l'écosystème, pas de déléguer sa sécurité.",
   "Ne fait pas partie des attributs : c'est la bonne réponse. Une cybergouvernance efficace implique au contraire de nombreux acteurs internes, la responsabilité ne se délègue pas en bloc.",
   "Fait partie des attributs : c'est l'attribut n°7."
  ],
  "source": ""
 },
 {
  "id": "m2-03",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Que prévoit l'article 20.1 de NIS2 concernant les organes de direction des entités essentielles et importantes ?",
  "options": [
   "Ils délèguent au RSSI l'approbation des mesures de gestion des risques et en sont ainsi déchargés.",
   "Ils approuvent les mesures de gestion des risques en matière de cybersécurité prévues à l'article 21, supervisent leur mise en œuvre et peuvent être tenus responsables en cas de violation.",
   "Ils doivent obtenir une certification ISO 27001 dans un délai de trois ans.",
   "Ils sont uniquement informés a posteriori des incidents de cybersécurité significatifs."
  ],
  "answers": [
   1
  ],
  "explanation": "L'article 20.1 de NIS2, consacré à la gouvernance et à l'implication des organes de direction, impose que les organes de direction approuvent les mesures de gestion des risques prises pour se conformer à l'article 21, supervisent leur mise en œuvre et puissent être tenus responsables de la violation de cet article. Cela illustre que la cybergouvernance engage la direction.",
  "options_explanations": [
   "Faux : la responsabilité reste aux organes de direction, qui doivent eux-mêmes approuver et superviser.",
   "Juste : c'est le contenu de l'article 20.1 de NIS2.",
   "Faux : l'article 20 ne mentionne aucune certification ; la durée de 3 ans correspond à la validité d'une certification ISO 27001, sans lien avec l'article 20.",
   "Faux : l'article exige une implication active (approbation et supervision), pas une simple information."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 20.1"
 },
 {
  "id": "m2-04",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Que prévoit l'article 20.2 de NIS2 en matière de formation ? Plusieurs réponses possibles.",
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
  "explanation": "L'article 20.2 de NIS2 impose aux membres des organes de direction des entités essentielles et importantes de suivre une formation, et prévoit que les entités soient encouragées à proposer régulièrement une formation similaire à leur personnel. L'objectif est que chacun acquière des connaissances et compétences suffisantes pour déterminer les risques et évaluer les pratiques de gestion des risques de cybersécurité ainsi que leur impact sur les services fournis.",
  "options_explanations": [
   "Juste : c'est l'obligation principale de l'article 20.2.",
   "Juste : pour le personnel, la formulation est une incitation (les États membres encouragent les entités à offrir cette formation) et non une obligation, mais elle figure bien dans l'article.",
   "Faux : l'article vise précisément les membres des organes de direction ; le RSSI n'est pas mentionné.",
   "Juste : c'est la finalité de la formation telle que l'article 20.2 la décrit."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 20.2"
 },
 {
  "id": "m2-05",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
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
  "explanation": "La cybergouvernance basée sur les risques se caractérise par l'évaluation proactive des risques (probabilité et impact), la planification de mesures de réduction (segmentation des réseaux, gestion des vulnérabilités, contrôle d'accès strict) et sa flexibilité face aux évolutions rapides du cyberespace. Le scénario reprend ces trois éléments.",
  "options_explanations": [
   "Faux : l'approche par la conformité est centrée sur le respect des lois et régulations (par exemple le RGPD), les audits et la responsabilité légale, pas sur l'analyse probabilité et impact.",
   "Faux : l'approche collaborative repose sur le partage d'information et les partenariats entre acteurs de l'écosystème, absents du scénario.",
   "Faux : l'audit et le reporting sont une caractéristique de l'approche par la conformité, ce n'est pas l'un des trois grands types d'approche (risques, conformité, collaborative).",
   "Juste : évaluation proactive, mesures de réduction et flexibilité sont les trois marqueurs de l'approche par les risques."
  ],
  "source": ""
 },
 {
  "id": "m2-06",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Quelles caractéristiques relèvent de la cybergouvernance collaborative ? Plusieurs réponses possibles.",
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
  "explanation": "L'approche collaborative repose sur trois traits : partage de l'information, engagement des parties prenantes et approche collective de la cybersécurité via des partenariats public-privé. Les audits et rapports réguliers relèvent de l'approche basée sur la conformité. Chaque approche peut être utilisée selon les objectifs, les risques et le contexte législatif de l'organisation.",
  "options_explanations": [
   "Juste : c'est le premier point de l'approche collaborative.",
   "Juste : c'est le deuxième point de l'approche collaborative.",
   "Juste : c'est l'approche collective de la cybersécurité, à l'échelle nationale ou internationale.",
   "Faux : audit et reporting caractérisent la cybergouvernance basée sur la conformité."
  ],
  "source": ""
 },
 {
  "id": "m2-07",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Que signifie l'acronyme COBIT et quelle organisation l'a créé à l'origine ?",
  "options": [
   "Cybersecurity Objectives for Business and IT, créé par le NIST",
   "Control Objectives for Information and Related Technologies, créé par l'ISACA",
   "Control Objectives for Information and Related Technologies, créé par l'ISO",
   "Common Baseline for IT, créé par l'ANSSI"
  ],
  "answers": [
   1
  ],
  "explanation": "COBIT signifie Control Objectives for Information and Related Technologies (le développé est parfois abrégé en « Control Objectives for Information and Technology ») et a été créé à l'origine par l'ISACA (Information Systems Audit and Control Association). Il aide surtout les responsables informatiques à mettre en œuvre des pratiques de gestion des risques liés à leurs processus informatiques, et reste un cadre de référence pour la gouvernance informatique.",
  "options_explanations": [
   "Faux : le développé est inventé, et le NIST est à l'origine du Cybersecurity Framework, pas de COBIT.",
   "Juste : développé et organisation exacts.",
   "Faux : le développé est correct, mais l'ISO publie la norme ISO 27001, pas COBIT.",
   "Faux : développé inventé ; l'ANSSI publie notamment la méthode EBIOS Risk Manager, pas COBIT."
  ],
  "source": "ISACA, COBIT",
  "no_expand": [
   "COBIT",
   "ISACA",
   "ISO",
   "NIST",
   "ANSSI"
  ]
 },
 {
  "id": "m2-08",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Parmi ces propositions, laquelle ne fait pas partie des cinq principes de COBIT 5 ?",
  "options": [
   "Fusionner la gouvernance et la gestion en une seule fonction",
   "Couvrir l'entreprise de bout en bout",
   "Appliquer un référentiel unique et intégré",
   "Répondre aux besoins des parties prenantes"
  ],
  "answers": [
   0
  ],
  "explanation": "Les cinq principes de COBIT 5 sont : répondre aux besoins des parties prenantes, couvrir l'entreprise de bout en bout, appliquer un référentiel unique et intégré, faciliter une approche globale et distinguer la gouvernance de la gestion. Fusionner gouvernance et gestion contredit directement le cinquième principe.",
  "options_explanations": [
   "Ne fait pas partie des principes : c'est la bonne réponse, COBIT demande au contraire de distinguer la gouvernance de la gestion.",
   "Principe de COBIT 5 : il s'agit de couvrir l'ensemble de l'entreprise, pas seulement la fonction informatique.",
   "Principe de COBIT 5 : un référentiel unique qui intègre les autres normes et cadres.",
   "Principe de COBIT 5 : il s'agit de n'oublier aucun acteur de la chaîne."
  ],
  "source": "ISACA, COBIT 5, principes"
 },
 {
  "id": "m2-09",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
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
  "explanation": "Le NIST CSF 2.0 repose sur six fonctions : Gouverner, Identifier, Protéger, Détecter, Répondre et Récupérer. Le cadre est destiné aux organisations de toutes tailles et de tous secteurs, et il ne prescrit pas comment atteindre les objectifs : il fournit des ressources en ligne pour choisir outils et pratiques.",
  "options_explanations": [
   "Faux : il manque la fonction Gouverner, ajoutée dans la version 2.0, qui porte le total à six.",
   "Faux : le nombre est correct, mais Planifier et Auditer ne sont pas des fonctions du CSF ; il manque Gouverner et Récupérer.",
   "Faux : cette liste évoque une roue d'amélioration continue de type PDCA, pas les fonctions du CSF.",
   "Juste : ce sont les six fonctions du CSF 2.0."
  ],
  "source": "NIST CSF 2.0"
 },
 {
  "id": "m2-10",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Quelle est la durée de validité d'une certification ISO 27001 et comment est-elle suivie ?",
  "options": [
   "1 an, renouvelée par un audit complet chaque année",
   "5 ans, sans contrôle intermédiaire",
   "3 ans, avec un audit de contrôle effectué tous les ans",
   "Elle est permanente une fois obtenue, sauf incident majeur"
  ],
  "answers": [
   2
  ],
  "explanation": "Une certification ISO 27001, délivrée après audit par un organisme certificateur accrédité, est valable 3 ans, avec un audit de contrôle (surveillance) chaque année. Elle peut être exigée pour accéder à certains contrats, par exemple pour un organisme payeur d'aides agricoles européennes.",
  "options_explanations": [
   "Faux : l'audit est bien annuel, mais il s'agit d'un audit de contrôle et la certification vaut 3 ans.",
   "Faux : la durée est de 3 ans et il existe un audit de contrôle annuel.",
   "Juste : 3 ans de validité avec un audit de contrôle annuel.",
   "Faux : la certification a une durée limitée et fait l'objet d'audits de contrôle."
  ],
  "source": "ISO/IEC 27001"
 },
 {
  "id": "m2-11",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Dans le cycle de mise en œuvre d'un SMSI ISO 27001:2022, sur quelle norme s'appuie classiquement la première étape, l'évaluation des risques ?",
  "options": [
   "La méthode EBIOS Risk Manager de l'ANSSI",
   "La norme ISO 27005:2022",
   "Le NIST CSF 2.0",
   "Le référentiel COBIT"
  ],
  "answers": [
   1
  ],
  "explanation": "La première étape est l'évaluation des risques via l'ISO 27005:2022 : identification des actifs critiques, analyse des menaces et vulnérabilités, évaluation de l'impact potentiel. Suivent la définition des politiques et procédures, la mise en œuvre des contrôles, le suivi et la surveillance, l'audit et l'évaluation, puis l'amélioration continue.",
  "options_explanations": [
   "Faux ici : EBIOS RM est une méthode d'analyse de risques de l'ANSSI qui peut être utilisée, mais la norme de la famille ISO 27000 dédiée à la gestion des risques du SMSI est l'ISO 27005.",
   "Juste : l'ISO 27005 est la norme de gestion des risques associée à l'ISO 27001.",
   "Faux : le NIST CSF est un autre référentiel, distinct de la famille ISO 27000.",
   "Faux : COBIT est un référentiel de gouvernance informatique, pas l'outil d'évaluation des risques du SMSI."
  ],
  "source": "ISO/IEC 27001:2022 et ISO/IEC 27005:2022"
 },
 {
  "id": "m2-12",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Parmi ces listes, laquelle ne contient que des acteurs internes de la cybergouvernance ?",
  "options": [
   "Les Dirigeants, les Achats, la Direction Juridique, les Responsables de la Sûreté",
   "Les RSSI, la DSI, les agences de notation financière, les Métiers",
   "La DSI, les Équipes Techniques, les actionnaires minoritaires, les Achats",
   "Les Responsables de la conformité, les fournisseurs de cloud, les Dirigeants, les RSSI"
  ],
  "answers": [
   0
  ],
  "explanation": "Les acteurs de la cybergouvernance sont : les Dirigeants, les RSSI, les Responsables de la conformité, la DSI, la Direction Juridique, les Métiers, les Achats, les Responsables de la Sûreté et les Équipes Techniques. La gouvernance mobilise un nombre inédit d'acteurs autour de la cybersécurité et actionne des leviers jusque-là souvent inaccessibles.",
  "options_explanations": [
   "Juste : les quatre sont des acteurs de la cybergouvernance. Les Achats et la Sûreté peuvent surprendre, mais ils en font bien partie.",
   "Faux : les agences de notation financière sont externes et ne sont pas des acteurs de la cybergouvernance de l'organisation.",
   "Faux : les actionnaires minoritaires ne sont pas des acteurs de la cybergouvernance.",
   "Faux : les fournisseurs de cloud sont des tiers, pas des acteurs internes de la cybergouvernance."
  ],
  "source": ""
 },
 {
  "id": "m2-13",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Dans le modèle des 3 lignes de défense appliqué à la cybersécurité, à quelle ligne appartient la fonction « Gestion de la conformité » ?",
  "options": [
   "À la 1re ligne, avec la cyberdéfense, l'IAM et la protection des données",
   "À la 3e ligne, avec l'audit de cybersécurité",
   "À aucune ligne : elle est rattachée directement au comité exécutif",
   "À la 2e ligne, avec le Management Cyber et la gestion des risques"
  ],
  "answers": [
   3
  ],
  "explanation": "La 2e ligne regroupe les fonctions de supervision et de gestion des risques liés à la cybersécurité : Management Cyber, Gestion de la conformité, Gestion des risques. La 1re ligne réunit les fonctions opérationnelles (cyberdéfense, sécurité applicative, sécurité des infras, IAM, protection des données), et la 3e ligne assure l'indépendance avec l'audit de cybersécurité. Les trois lignes rendent compte aux cadres supérieurs et dirigeants, et les 2e et 3e lignes remontent aussi directement au comité exécutif.",
  "options_explanations": [
   "Faux : la 1re ligne regroupe les fonctions de maîtrise et de gestion des opérations, la conformité n'en fait pas partie.",
   "Faux : la 3e ligne ne contient que l'audit de cybersécurité, qui assure l'indépendance ; la gestion de la conformité figure dans la 2e ligne.",
   "Faux : le comité exécutif est au sommet du modèle, mais la conformité est bien positionnée dans une ligne.",
   "Juste : la conformité fait partie de la 2e ligne, avec le Management Cyber et la gestion des risques."
  ],
  "source": ""
 },
 {
  "id": "m2-14",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Dans une organisation de la cybersécurité, quelle fonction apporte un point de vue indépendant sur la conformité et l'efficacité des contrôles internes, et présente les non-conformités à la direction générale ?",
  "options": [
   "Le RSSI / CISO",
   "Le Directeur ou la Directrice des opérations",
   "L'Auditeur ou l'Auditrice",
   "L'Architecte Sécurité"
  ],
  "answers": [
   2
  ],
  "explanation": "L'auditeur ou l'auditrice maintient la méthodologie d'audit de la cybersécurité, apporte un regard indépendant sur la conformité et l'efficacité des contrôles internes et présente les non-conformités à la direction générale et au comité de pilotage. Cette indépendance correspond au rôle de la 3e ligne (audit) dans le modèle des trois lignes.",
  "options_explanations": [
   "Faux : le RSSI approuve la politique de cybersécurité et présente la stratégie au comité de pilotage ou au conseil ; il pilote la sécurité et ne peut donc pas en être l'évaluateur indépendant.",
   "Faux : la direction des opérations développe la stratégie et le budget cyber et gère la politique et les normes ; elle est partie prenante des contrôles qu'il s'agit d'évaluer.",
   "Juste : l'indépendance de jugement sur la conformité et l'efficacité des contrôles est la mission propre de l'audit.",
   "Faux : l'architecte sécurité possède et maintient le plan directeur de l'architecture de sécurité et conseille sur la conception, il n'évalue pas les contrôles de façon indépendante."
  ],
  "source": "IIA, modèle des trois lignes (2020)"
 },
 {
  "id": "m2-15",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Dans une matrice RACI, que signifie la lettre A, et qui la porte pour l'activité « Gouvernance de la cybersécurité » dans un RACI type de SMSI ?",
  "options": [
   "A = Approbateur (Accountable), « qui valide ? » ; elle est portée par la DG.",
   "A = Acteur, « qui exécute ? » ; elle est portée par le RSSI.",
   "A = Approbateur (Accountable), « qui valide ? » ; elle est portée par le RSSI.",
   "A = Assistant, « qui conseille ? » ; elle est portée par le DPO."
  ],
  "answers": [
   0
  ],
  "explanation": "Le RACI distingue R (Réalisateur, « qui exécute ? »), A (Approbateur, « qui valide ? »), C (Consulté, « qui conseille ? ») et I (Informé, « qui doit être tenu au courant ? »). Dans un RACI type de SMSI, pour la gouvernance de la cybersécurité, la DG est A, le RSSI est R, et la DSI, le DPO et les RH sont C et I. Un RACI se construit en trois étapes : identifier les parties prenantes, définir les activités, tâches et livrables, puis définir les rôles et responsabilités.",
  "options_explanations": [
   "Juste : la DG valide (A), le RSSI réalise (R).",
   "Faux : « qui exécute ? » correspond à R (Réalisateur) ; le RSSI est bien R pour cette activité, mais pas A.",
   "Faux : la signification est correcte, mais pour cette activité le RSSI est Réalisateur (R) et c'est la DG qui valide (A).",
   "Faux : « qui conseille ? » correspond à C (Consulté), et le DPO est C et I pour cette activité."
  ],
  "source": "",
  "no_expand": [
   "RACI"
  ]
 },
 {
  "id": "m3-01",
  "category": "bases",
  "theme": "LPM",
  "question": "En quelle année a été adoptée la loi de programmation militaire qui a imposé des obligations de cybersécurité aux opérateurs d'importance vitale (OIV) ?",
  "options": [
   "2006",
   "2013",
   "2015",
   "2016"
  ],
  "answers": [
   1
  ],
  "explanation": "C'est l'article 22 de la loi n° 2013-1168 du 18 décembre 2013 (LPM 2013) qui a créé les obligations de cybersécurité des OIV sur leurs systèmes d'information d'importance vitale. Le décret n° 2015-351 en a précisé l'application, puis des arrêtés sectoriels sont entrés en vigueur progressivement à partir de 2016. La LPM est ensuite révisée périodiquement, la période en cours couvrant 2024 à 2030.",
  "options_explanations": [
   "Faux : 2006 correspond à l'arrêté fixant la liste des secteurs d'activité d'importance vitale, avant toute obligation cyber.",
   "Juste : la LPM du 18 décembre 2013, par son article 22, a imposé ces obligations aux OIV.",
   "Faux : 2015 est l'année du décret d'application n° 2015-351 sur la sécurité des SI des OIV, pas celle de la loi.",
   "Faux : 2016 marque l'entrée en vigueur des premiers arrêtés sectoriels (santé, eau, alimentation, énergie, transports), pas l'adoption de la loi."
  ],
  "source": "Loi n° 2013-1168 du 18 décembre 2013 (LPM), art. 22 ; code de la défense, art. L. 1332-6-1 et suivants"
 },
 {
  "id": "m3-02",
  "category": "bases",
  "theme": "LPM",
  "question": "Plusieurs réponses possibles. Quelles affirmations sur les opérateurs d'importance vitale (OIV) en France sont exactes ?",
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
  "explanation": "On compte plus de 200 OIV, publics ou privés, répartis dans 12 secteurs d'activité d'importance vitale, chacun rattaché à un ministère coordonnateur et à une directive nationale de sécurité. La liste des OIV est gardée confidentielle ; une publication contredirait directement ce caractère confidentiel.",
  "options_explanations": [
   "Juste : c'est la définition chiffrée des OIV dans le dispositif de sécurité des activités d'importance vitale (SAIV).",
   "Juste : la liste est confidentielle pour des raisons de sécurité nationale.",
   "Juste : le dispositif SAIV s'appuie sur 12 secteurs, chacun avec un ministère coordonnateur et une directive nationale de sécurité.",
   "Faux : la liste n'est pas publique, elle est justement tenue confidentielle."
  ],
  "source": "Code de la défense, art. L. 1332-1 et suivants (dispositif SAIV) ; SGDSN"
 },
 {
  "id": "m3-03",
  "category": "bases",
  "theme": "LPM",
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
  "explanation": "Les 12 secteurs d'importance vitale se répartissent en trois familles. Les secteurs étatiques regroupent les activités judiciaires, la recherche spatiale, les activités civiles de l'État et les activités militaires de l'État. La santé et la gestion de l'eau relèvent de la protection des citoyens, les finances de la vie économique et sociale de la Nation.",
  "options_explanations": [
   "Faux : la santé est classée dans les secteurs de protection des citoyens.",
   "Faux : les finances relèvent des secteurs de la vie économique et sociale de la Nation, avec les transports, les communications, l'énergie et les industries.",
   "Juste : la recherche spatiale figure dans les secteurs étatiques.",
   "Faux : la gestion de l'eau est un secteur de protection des citoyens, avec la santé et l'alimentation."
  ],
  "source": "Arrêté du 2 juin 2006 fixant la liste des secteurs d'activités d'importance vitale ; SGDSN"
 },
 {
  "id": "m3-04",
  "category": "bases",
  "theme": "LPM",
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
  "source": "Arrêtés sectoriels pris en application de l'art. L. 1332-6-1 du code de la défense (règles de sécurité des OIV)"
 },
 {
  "id": "m3-05",
  "category": "bases",
  "theme": "LPM",
  "question": "Lequel de ces documents ne fait pas partie du dossier d'homologation des systèmes d'information d'importance vitale (SIIV) d'un OIV ?",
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
  "source": "Arrêtés sectoriels OIV (règle relative à l'homologation des SIIV) ; Règlement (UE) 2024/2847 (CRA), art. 13 et 28"
 },
 {
  "id": "m3-06",
  "category": "bases",
  "theme": "Réglementations",
  "question": "Quels textes européens ont été adoptés le même jour, le 14/12/2022 ?",
  "options": [
   "NIS2, REC et DORA",
   "NIS2, DSA et DMA",
   "RGPD, DSP2 et NIS2",
   "DORA, Data Act et CRA"
  ],
  "answers": [
   0
  ],
  "explanation": "NIS2, REC et DORA partagent la même date d'adoption, le 14/12/2022, et poursuivent un même enjeu : le renforcement global de la cybersécurité et l'harmonisation des niveaux de sécurité au niveau européen. NIS2 et REC entrent en application le 18/10/2024, DORA le 17/01/2025.",
  "options_explanations": [
   "Juste : ces trois textes partagent la date d'adoption du 14/12/2022.",
   "Faux : le DSA est adopté le 19/10/2022 et le DMA le 14/09/2022.",
   "Faux : le RGPD date du 27/04/2016 et la DSP2 du 25/11/2015.",
   "Faux : le Data Act est adopté le 13/12/2023 et le CRA le 23/10/2024 ; seul DORA date du 14/12/2022."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2) ; Directive (UE) 2022/2557 (REC) ; Règlement (UE) 2022/2554 (DORA)"
 },
 {
  "id": "m3-07",
  "category": "bases",
  "theme": "NIS2",
  "question": "Quel événement concernant la transposition de NIS2 en France est daté du 9 juillet 2026 ?",
  "options": [
   "Le dépôt du projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité",
   "La saisine de la CJUE par la Commission européenne contre la France pour défaut de transposition, avec demande de sanctions financières",
   "La publication par l'ANSSI du référentiel ReCyF en version document de travail",
   "Le vote solennel du projet de loi à l'Assemblée nationale"
  ],
  "answers": [
   1
  ],
  "explanation": "Le 9 juillet 2026, la Commission européenne a saisi la CJUE contre la France pour défaut de transposition de NIS2, avec demande de sanctions financières. La date limite de transposition pour tous les États membres était le 17 octobre 2024.",
  "options_explanations": [
   "Faux : le projet de loi a été déposé le 15 octobre 2024.",
   "Juste : c'est l'événement daté du 9 juillet 2026.",
   "Faux : la publication du ReCyF par l'ANSSI est datée du 17 mars 2026.",
   "Faux : le vote solennel à l'Assemblée nationale est daté du 17 novembre 2026."
  ],
  "source": "Projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité ; Directive (UE) 2022/2555 (NIS2), art. 41"
 },
 {
  "id": "m3-08",
  "category": "bases",
  "theme": "NIS2",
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
  "explanation": "Le projet de loi a pour objet de transposer trois directives européennes du 14 décembre 2022 : la directive accompagnant le règlement DORA (directive (UE) 2022/2556), la directive NIS2 et la directive REC. Le CRA et l'AI Act sont des règlements, donc directement applicables et non transposés.",
  "options_explanations": [
   "Faux : le projet de loi ne se limite pas à NIS2, il couvre trois directives.",
   "Juste : il s'agit bien de trois directives distinctes adoptées le même jour.",
   "Faux : le RGPD n'est pas concerné par ce projet de loi.",
   "Faux : le CRA est un règlement directement applicable dans toute l'UE ; il n'a pas à être transposé, pas plus que l'AI Act."
  ],
  "source": "Projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité ; Directives (UE) 2022/2555, 2022/2556 et 2022/2557"
 },
 {
  "id": "m3-09",
  "category": "bases",
  "theme": "NIS2",
  "question": "Dans la gestion des incidents imposée par NIS2, quand le rapport final doit-il être remis au plus tard ?",
  "options": [
   "24 heures après la détection de l'incident",
   "72 heures après la prise de connaissance de l'incident",
   "Un mois après la notification d'incident (celle des 72 heures)",
   "Six mois après la clôture de l'incident"
  ],
  "answers": [
   2
  ],
  "explanation": "L'article 23 §4 de NIS2 prévoit une alerte précoce sous 24 heures, une notification d'incident sous 72 heures, un rapport intermédiaire à la demande du CSIRT ou de l'autorité, puis un rapport final au plus tard un mois après la notification d'incident. Si l'incident est encore en cours à cette échéance, un rapport d'avancement est remis, puis le rapport final dans le mois qui suit la fin du traitement.",
  "options_explanations": [
   "Faux : le délai de 24 heures correspond à l'alerte précoce, première étape du signalement.",
   "Faux : 72 heures est le délai de la notification d'incident, deuxième étape, pas celui du rapport final.",
   "Juste : le rapport final est dû au plus tard un mois après la notification d'incident.",
   "Faux : aucun délai de six mois n'est prévu par NIS2."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 23"
 },
 {
  "id": "m3-10",
  "category": "bases",
  "theme": "NIS2",
  "question": "Comment la directive NIS2 (directive (UE) 2022/2555) est-elle structurée ?",
  "options": [
   "Une directive de 9 chapitres, 46 articles et 3 annexes",
   "Une directive de 12 chapitres, 46 articles et 2 annexes",
   "Un règlement de 9 chapitres, 64 articles et 3 annexes",
   "Une directive de 9 chapitres, 46 articles et 1 annexe"
  ],
  "answers": [
   0
  ],
  "explanation": "NIS2 est une directive de 9 chapitres, 46 articles et 3 annexes, qui s'adresse aux 27 États membres avec un seul objectif : un niveau commun élevé de cybersécurité dans l'Union. Les 20 objectifs de sécurité souvent associés à NIS2 en France ne figurent pas dans la directive : ils viennent du ReCyF, le référentiel de l'ANSSI.",
  "options_explanations": [
   "Juste : c'est la structure du texte.",
   "Faux : le nombre de chapitres et d'annexes est erroné.",
   "Faux : NIS2 est une directive, pas un règlement, et elle compte 46 articles.",
   "Faux : la directive compte 3 annexes : l'annexe I (secteurs hautement critiques), l'annexe II (autres secteurs critiques) et l'annexe III (tableau de correspondance)."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2)"
 },
 {
  "id": "m3-11",
  "category": "bases",
  "theme": "NIS2",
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
  "source": "ANSSI, ReCyF (Référentiel Cyber France), objectifs de sécurité"
 },
 {
  "id": "m3-12",
  "category": "bases",
  "theme": "NIS2",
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
  "explanation": "L'ENISA soutient les États membres pour élaborer une stratégie nationale de cybersécurité et des indicateurs clés de performance pour l'évaluer. Le Groupe de Coopération fournit des lignes directrices et facilite l'échange d'expériences, le CSIRT est informé des incidents importants.",
  "options_explanations": [
   "Faux : le Groupe de Coopération aide à fournir des lignes directrices et facilite le partage de recommandations ; il ne porte pas ce rôle d'appui à la stratégie et aux KPI.",
   "Faux : le CSIRT est l'autorité informée en cas d'incident de cybersécurité important.",
   "Faux : les entités essentielles sont responsables de la mise en œuvre des mesures de sécurité, pas du soutien aux États.",
   "Juste : c'est le rôle attribué à l'ENISA."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2)"
 },
 {
  "id": "m3-13",
  "category": "bases",
  "theme": "Réglementations",
  "question": "Plusieurs réponses possibles. Quelles affirmations comparant NIS2 et le CRA sont exactes ?",
  "options": [
   "NIS2 est une directive qui doit être transposée, alors que le CRA est un règlement directement applicable dans toute l'UE.",
   "NIS2 couvre 18 secteurs d'activité : 11 secteurs hautement critiques (annexe I) et 7 autres secteurs critiques (annexe II).",
   "Pour un fabricant soumis aux deux textes, les obligations du CRA remplacent celles de NIS2.",
   "Le CRA s'appuie sur la surveillance du marché, les organismes notifiés et l'ENISA, tandis que NIS2 s'appuie sur les autorités nationales compétentes et les CSIRT."
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "NIS2 régit l'entité, le CRA régit le produit. Les deux textes partagent des objectifs (gestion des risques, gestion des vulnérabilités, signalement, chaîne d'approvisionnement), mais leurs obligations se cumulent sans s'annuler. Les instruments et les autorités diffèrent.",
  "options_explanations": [
   "Juste : NIS2 est une directive à transposer, le CRA un règlement d'application directe.",
   "Juste : les annexes I et II de NIS2 listent 11 et 7 secteurs, soit 18 au total.",
   "Faux : les obligations des deux textes se cumulent sans s'annuler.",
   "Juste : ce sont les autorités respectives de chacun des deux textes."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), annexes I et II ; Règlement (UE) 2024/2847 (CRA)"
 },
 {
  "id": "m3-14",
  "category": "bases",
  "theme": "CRA",
  "question": "À partir de quelle date s'appliquent les obligations du CRA relatives au signalement des vulnérabilités activement exploitées et des incidents graves ?",
  "options": [
   "10 décembre 2024",
   "11 juin 2026",
   "11 septembre 2026",
   "11 décembre 2027"
  ],
  "answers": [
   2
  ],
  "explanation": "L'article 71 du CRA fixe l'application des obligations de signalement (art. 14) au 11 septembre 2026, avant la date d'application générale du 11 décembre 2027. Le règlement est entré en vigueur le 10 décembre 2024 et les dispositions sur la notification des organismes d'évaluation de la conformité s'appliquent depuis le 11 juin 2026.",
  "options_explanations": [
   "Faux : le 10 décembre 2024 est la date d'entrée en vigueur du règlement, pas celle des obligations de signalement.",
   "Faux : le 11 juin 2026 correspond à la notification des organismes d'évaluation de la conformité.",
   "Juste : c'est la date d'application de l'article 14.",
   "Faux : le 11 décembre 2027 est la date limite de mise en conformité pour l'ensemble des autres exigences."
  ],
  "source": "Règlement (UE) 2024/2847 (CRA), art. 71"
 },
 {
  "id": "m3-15",
  "category": "bases",
  "theme": "CRA",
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
  "explanation": "L'article 13 du CRA (§ 8 et 9) impose une gestion des vulnérabilités pendant au moins 5 ans, sauf durée d'utilisation prévue plus courte, et le maintien de chaque mise à jour de sécurité pendant au moins 10 ans ou pendant le reste de la période d'assistance si elle est plus longue. La date de fin de période d'assistance doit être communiquée au moment de l'achat.",
  "options_explanations": [
   "Faux : les deux durées sont sous-estimées.",
   "Juste : 5 ans minimum pour la période d'assistance et 10 ans pour la disponibilité des mises à jour.",
   "Faux : les durées sont inversées.",
   "Faux : le CRA fixe bien une durée minimale de 5 ans, avec une exception si la durée d'utilisation prévue est plus courte."
  ],
  "source": "Règlement (UE) 2024/2847 (CRA), art. 13, § 8, 9 et 19"
 },
 {
  "id": "m3-16",
  "category": "bases",
  "theme": "CRA",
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
  "explanation": "L'article 14 du CRA prévoit une notification au CSIRT désigné comme coordinateur et à l'ENISA, via la plateforme unique de signalement, ainsi que l'information des utilisateurs concernés. Le fabricant doit donc disposer d'une capacité de signalement rapide : alerte précoce sous 24 heures, puis notification sous 72 heures.",
  "options_explanations": [
   "Juste : ce sont les destinataires prévus par l'article 14.",
   "Faux : l'organisme notifié intervient dans l'évaluation de la conformité, pas comme destinataire des signalements.",
   "Faux : c'est l'inverse, le distributeur informe le fabricant des vulnérabilités ; le fabricant reste responsable de la notification.",
   "Faux : la CNIL et le DPO relèvent de la protection des données personnelles (RGPD), pas du signalement CRA."
  ],
  "source": "Règlement (UE) 2024/2847 (CRA), art. 14"
 },
 {
  "id": "m3-17",
  "category": "bases",
  "theme": "CRA",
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
  "explanation": "L'article 64 du CRA distingue trois plafonds. Le non-respect des exigences essentielles et des obligations des articles 13 et 14 peut entraîner jusqu'à 15 M EUR ou 2,5 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu. Les autres obligations du règlement sont plafonnées à 10 M EUR ou 2 %, et la fourniture d'informations inexactes, incomplètes ou trompeuses aux organismes notifiés ou aux autorités à 5 M EUR ou 1 %.",
  "options_explanations": [
   "Faux : ce plafond (art. 64, § 3) vise les autres obligations du règlement, notamment celles des importateurs et distributeurs, pas les exigences essentielles.",
   "Juste : c'est le plafond de l'article 64, § 2 pour les exigences essentielles et les articles 13 et 14.",
   "Faux : ces montants ne figurent pas dans le CRA ; c'est une confusion classique avec le RGPD.",
   "Faux : ce plafond (art. 64, § 4) vise la fourniture d'informations inexactes, incomplètes ou trompeuses aux organismes notifiés ou aux autorités."
  ],
  "source": "Règlement (UE) 2024/2847 (CRA), art. 64"
 },
 {
  "id": "m3-18",
  "category": "bases",
  "theme": "CRA",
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
  "explanation": "Un importateur ou un distributeur qui met un produit sur le marché sous son propre nom ou sa propre marque, ou qui y apporte une modification substantielle, est considéré comme un fabricant (art. 21 du CRA). Le rôle s'apprécie produit par produit, et le fabricant supporte les obligations les plus étendues.",
  "options_explanations": [
   "Faux : sans le changement de marque elle serait distributeur, mais la commercialisation sous sa propre marque la requalifie en fabricant.",
   "Faux : le mandataire agit sur mandat écrit du fabricant pour des tâches déterminées ; ce n'est pas le cas ici.",
   "Juste : c'est la règle de requalification en fabricant de l'article 21.",
   "Faux : l'intendant de logiciels ouverts est une personne morale qui soutient le développement de logiciels libres destinés à des activités commerciales, ce qui ne correspond pas à la situation."
  ],
  "source": "Règlement (UE) 2024/2847 (CRA), art. 3 et 21"
 },
 {
  "id": "dora-01",
  "category": "bases",
  "theme": "DORA",
  "question": "Quel est l'objectif principal du règlement DORA ?",
  "options": [
   "Protéger les données personnelles des clients des banques et des assurances",
   "Établir des règles harmonisées au niveau européen pour garantir la résilience opérationnelle numérique du secteur financier face aux cyberattaques et aux perturbations liées aux TIC",
   "Imposer une certification de cybersécurité à tous les produits numériques vendus dans l'Union européenne",
   "Remplacer la directive NIS pour l'ensemble des opérateurs de services essentiels"
  ],
  "answers": [
   1
  ],
  "explanation": "DORA (Digital Operational Resilience Act) établit des exigences uniformes au niveau européen afin d'assurer la résilience opérationnelle numérique des entités financières face aux cyberattaques et aux perturbations liées aux TIC. Le texte traite de manière cohérente les risques numériques de toutes les entités financières et de leurs prestataires TIC.",
  "options_explanations": [
   "Faux : la protection des données personnelles relève du RGPD, pas de DORA, même si les entités financières traitent des données clients.",
   "Juste : c'est l'objet même du règlement (harmonisation européenne et résilience opérationnelle numérique du secteur financier).",
   "Faux : DORA ne certifie pas des produits, il encadre la gestion des risques TIC des entités financières et de leurs prestataires.",
   "Faux : DORA est un texte sectoriel propre à la finance ; il ne remplace pas NIS pour tous les secteurs, il constitue pour les entités financières un acte sectoriel spécifique au sens de NIS2."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 1"
 },
 {
  "id": "dora-02",
  "category": "bases",
  "theme": "DORA",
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
  "explanation": "Le Digital Operational Resilience Act est le règlement (UE) 2022/2554. Comme tout règlement européen, il est obligatoire dans tous ses éléments et directement applicable dans chaque État membre, donc en droit français sans transposition.",
  "options_explanations": [
   "Faux : le numéro est le bon, mais DORA est un règlement et non une directive ; il ne nécessite donc pas de transposition. Il est accompagné d'une directive (UE) 2022/2556 qui modifie des directives sectorielles existantes.",
   "Faux : DORA est un texte législatif contraignant de l'Union, assorti de sanctions possibles, pas une simple recommandation.",
   "Faux : 2016/679 est la référence du RGPD ; DORA vise le secteur financier, pas tous les secteurs.",
   "Juste : DORA est le règlement (UE) 2022/2554, d'application directe sans transposition."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA)"
 },
 {
  "id": "dora-03",
  "category": "bases",
  "theme": "DORA",
  "question": "Qui entre dans le périmètre de DORA ? Plusieurs réponses possibles.",
  "options": [
   "Les entités financières : établissements de crédit, entreprises d'assurance, entreprises d'investissement, établissements de paiement, etc.",
   "Uniquement les banques d'importance systémique supervisées par la BCE",
   "Les prestataires tiers de services TIC de ces entités, comme les fournisseurs de cloud, de logiciels, d'analyse de données et de centres de données",
   "Tous les opérateurs d'importance vitale, quel que soit leur secteur d'activité"
  ],
  "answers": [
   0,
   2
  ],
  "explanation": "L'article 2 de DORA vise deux populations : une vingtaine de catégories d'entités financières (banques, assurances, entreprises d'investissement, prestataires de paiement, prestataires de crypto-actifs, etc.) et les prestataires tiers de services TIC (cloud, logiciels, analyse de données, centres de données). DORA est donc large dans la finance, mais il reste sectoriel.",
  "options_explanations": [
   "Juste : les entités financières listées à l'article 2 constituent le cœur du périmètre.",
   "Faux : DORA ne se limite pas aux grandes banques systémiques ; il couvre l'ensemble des catégories d'entités financières, avec un principe de proportionnalité.",
   "Juste : les prestataires tiers de services TIC sont dans le champ, et les plus critiques font l'objet d'une supervision directe par les autorités européennes de surveillance.",
   "Faux : la notion d'opérateur d'importance vitale relève de la LPM et du dispositif français SAIV, pas du périmètre de DORA, qui reste centré sur la finance."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 2"
 },
 {
  "id": "dora-04",
  "category": "bases",
  "theme": "DORA",
  "question": "Quels sont les quatre grands domaines d'exigences de DORA applicables aux entités financières (hors partage d'informations) ?",
  "options": [
   "Gestion des risques TIC, gestion des incidents liés aux TIC, tests de résilience opérationnelle numérique, gestion des risques liés aux prestataires tiers TIC",
   "Gestion des risques TIC, protection des données personnelles, certification des produits, gestion des risques liés aux tiers",
   "Gouvernance, stratégie, gestion des risques, paramètres et cibles",
   "Identification, protection, détection, réponse"
  ],
  "answers": [
   0
  ],
  "explanation": "DORA s'organise autour de quatre grands piliers : gestion des risques TIC (chapitre II), gestion, classification et notification des incidents liés aux TIC (chapitre III), tests de résilience opérationnelle numérique (chapitre IV) et gestion des risques liés aux prestataires tiers de services TIC (chapitre V). Le partage d'informations sur les cybermenaces (chapitre VI, art. 45), facultatif, est souvent présenté comme un cinquième pilier.",
  "options_explanations": [
   "Juste : ce sont les quatre piliers d'exigences, encadrés par la gouvernance de l'entité.",
   "Faux : la protection des données personnelles et la certification des produits ne sont pas des piliers de DORA.",
   "Faux : ce sont les quatre volets des recommandations de la TCFD sur l'information climatique, pas les piliers de DORA.",
   "Faux : ces fonctions rappellent le NIST CSF ; dans DORA, identification, protection et prévention, détection, réponse et rétablissement sont des articles du seul pilier de gestion des risques TIC (articles 8 à 11)."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), chapitres II à VI"
 },
 {
  "id": "dora-05",
  "category": "bases",
  "theme": "DORA",
  "question": "Dans le règlement (UE) 2022/2554, les articles 17 à 23 (processus de gestion des incidents, classification, notification des incidents majeurs, retour d'information des autorités) relèvent de quel pilier ?",
  "options": [
   "Gestion des risques TIC",
   "Tests de résilience opérationnelle numérique",
   "Gestion des incidents liés aux TIC",
   "Gestion des risques liés aux prestataires tiers TIC"
  ],
  "answers": [
   2
  ],
  "explanation": "Le chapitre III de DORA regroupe les articles 17 à 23 : processus de gestion des incidents liés aux TIC (17), classification des incidents et des cybermenaces (18), notification des incidents majeurs (19), harmonisation des contenus et modèles de notification (20), centralisation de la notification (21), retour d'information des autorités de surveillance (22) et incidents opérationnels ou de sécurité liés aux paiements (23).",
  "options_explanations": [
   "Faux : la gestion des risques TIC couvre les articles 5 à 16 (gouvernance, cadre, identification, protection, détection, réponse, sauvegarde, etc.).",
   "Faux : les tests de résilience opérationnelle numérique couvrent les articles 24 à 27.",
   "Juste : les articles 17 à 23 forment le pilier gestion des incidents liés aux TIC.",
   "Faux : le risque lié aux prestataires tiers TIC couvre les articles 28 à 44."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 17 à 23"
 },
 {
  "id": "dora-06",
  "category": "bases",
  "theme": "DORA",
  "question": "Que prévoit l'article 26 du règlement DORA ?",
  "options": [
   "Des tests avancés des outils, systèmes et processus TIC au moyen de tests de pénétration fondés sur la menace (TLPT)",
   "La désignation des prestataires tiers de services TIC critiques",
   "Les exigences applicables aux testeurs",
   "La notification des incidents majeurs liés aux TIC"
  ],
  "answers": [
   0
  ],
  "explanation": "Dans le pilier tests de résilience opérationnelle numérique (articles 24 à 27), l'article 26 porte sur les tests avancés au moyen de tests de pénétration fondés sur la menace (threat led penetration testing, TLPT), au moins tous les trois ans pour les entités concernées. L'article 24 fixe les exigences générales, l'article 25 les tests des outils et systèmes TIC, l'article 27 les exigences applicables aux testeurs.",
  "options_explanations": [
   "Juste : c'est l'objet de l'article 26.",
   "Faux : la désignation des prestataires TIC critiques relève de l'article 31, dans le pilier risque lié aux tiers.",
   "Faux : proche, mais c'est l'article 27, qui suit l'article 26 dans le même pilier.",
   "Faux : la notification des incidents majeurs est l'article 19, dans le pilier gestion des incidents."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 24 à 27"
 },
 {
  "id": "dora-07",
  "category": "bases",
  "theme": "DORA",
  "question": "Dans le règlement (UE) 2022/2554, quelle série d'articles est la plus longue et à quel pilier correspond-elle ?",
  "options": [
   "Articles 5 à 16, gestion des risques TIC",
   "Articles 28 à 44, gestion des risques liés aux prestataires tiers TIC, incluant le cadre de supervision et le superviseur principal (Lead Overseer)",
   "Articles 24 à 27, tests de résilience opérationnelle numérique",
   "Articles 17 à 23, gestion des incidents liés aux TIC"
  ],
  "answers": [
   1
  ],
  "explanation": "Le pilier risque lié aux tiers regroupe 17 articles (28 à 44) : principes généraux, risque de concentration, dispositions contractuelles clés, désignation des prestataires critiques, structure du cadre de supervision, tâches et pouvoirs du superviseur principal, enquêtes et inspections sur place, redevances de supervision et coopération internationale.",
  "options_explanations": [
   "Faux : le pilier gestion des risques TIC est important mais compte 12 articles (5 à 16).",
   "Juste : avec 17 articles, c'est le pilier le plus développé, notamment pour la supervision des prestataires TIC critiques.",
   "Faux : le pilier tests ne compte que 4 articles.",
   "Faux : le pilier incidents compte 7 articles."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 28 à 44"
 },
 {
  "id": "dora-08",
  "category": "bases",
  "theme": "DORA",
  "question": "Selon DORA, quel rôle revient à l'organe de direction d'une entité financière dans la gestion des risques TIC ?",
  "options": [
   "Il définit, approuve et supervise le cadre de gestion des risques TIC et en porte la responsabilité ultime",
   "Il est seulement informé et consulté, la responsabilité étant entièrement portée par le RSSI",
   "Il n'a aucun rôle, la gestion des risques TIC relevant exclusivement de la DSI",
   "Il transfère la responsabilité finale au prestataire tiers de services TIC lorsqu'une fonction est externalisée"
  ],
  "answers": [
   0
  ],
  "explanation": "L'article 5 de DORA dispose que l'organe de direction définit, approuve, supervise et est responsable de la mise en œuvre du cadre de gestion des risques TIC, et qu'il porte la responsabilité ultime de la gestion de ces risques. Ses membres doivent entretenir des connaissances et compétences suffisantes, notamment par des formations régulières.",
  "options_explanations": [
   "Juste : c'est la responsabilité ultime de l'organe de direction posée par l'article 5.",
   "Faux : un simple rôle d'information et de consultation contredit l'article 5 ; le RSSI ou la fonction de contrôle des risques TIC agit sous la responsabilité de l'organe de direction.",
   "Faux : DORA fait de la gestion des risques TIC un sujet de gouvernance au plus haut niveau, pas une affaire purement technique.",
   "Faux : l'article 28 précise que l'entité financière reste pleinement responsable du respect de ses obligations, même en recourant à des prestataires TIC."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 5 et 28"
 },
 {
  "id": "dora-09",
  "category": "bases",
  "theme": "DORA",
  "question": "Dans DORA, quelle place occupe la gouvernance par rapport aux quatre piliers d'exigences (risques TIC, incidents, tests, prestataires tiers) ?",
  "options": [
   "Elle constitue un pilier facultatif, au même titre que le partage d'informations sur les cybermenaces",
   "Elle est transverse : l'organe de direction encadre l'ensemble des piliers et dispose de canaux de remontée d'information pour piloter le dispositif",
   "Elle ne concerne que le pilier des prestataires tiers, à travers la politique d'externalisation",
   "Elle n'est pas traitée par DORA et relève entièrement du droit des sociétés de chaque État membre"
  ],
  "answers": [
   1
  ],
  "explanation": "L'article 5 de DORA place la gouvernance au-dessus des piliers : l'organe de direction porte la responsabilité ultime du risque TIC, approuve la stratégie de résilience opérationnelle numérique, la politique de continuité et les plans de réponse et de rétablissement, la politique relative aux prestataires tiers et le budget. Il met aussi en place des canaux de remontée d'information (accords avec les prestataires TIC, incidents majeurs et mesures de réponse), ce qui fait du pilotage et du reporting le résultat de ce dispositif.",
  "options_explanations": [
   "Faux : seul le partage d'informations (art. 45) est facultatif ; les obligations de gouvernance de l'article 5 sont impératives.",
   "Juste : la gouvernance encadre les quatre piliers, et le reporting vers l'organe de direction permet de piloter l'ensemble (art. 5).",
   "Faux : l'organe de direction approuve bien la politique relative aux prestataires tiers TIC, mais son rôle couvre aussi la stratégie, la continuité, l'audit et le budget.",
   "Faux : DORA fixe lui-même des exigences de gouvernance (art. 5), directement applicables sans transposition."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 5"
 },
 {
  "id": "dora-10",
  "category": "bases",
  "theme": "DORA",
  "question": "Parmi les propositions suivantes, lesquelles sont des bénéfices attendus de la mise en œuvre obligatoire d'une gouvernance de la cybersécurité ? Plusieurs réponses possibles.",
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
  "explanation": "Bien exploitée, une obligation de gouvernance apporte notamment une meilleure connaissance des actifs et des menaces, un état cible budgété, une meilleure surveillance des tiers (DORA impose un suivi des prestataires TIC et un registre d'informations, art. 28), l'indépendance de la fonction de contrôle des risques TIC (art. 6), des tests d'intrusion et un audit indépendant, ainsi qu'un gain de réputation et des avantages financiers.",
  "options_explanations": [
   "Juste : la surveillance des tiers est un bénéfice direct, au cœur du pilier tiers de DORA.",
   "Juste : la gouvernance clarifie les rôles et favorise l'indépendance du RSSI ; DORA exige d'ailleurs une séparation et une indépendance appropriées de la fonction de contrôle des risques TIC (art. 6).",
   "Faux : c'est l'inverse, mener des tests d'intrusion et un audit indépendant fait partie des bénéfices ; DORA impose d'ailleurs des tests de résilience.",
   "Juste : la réputation et les avantages financiers (moindres pertes, meilleure confiance des clients et des partenaires) figurent parmi les bénéfices."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 6 et 28"
 },
 {
  "id": "dora-11",
  "category": "bases",
  "theme": "DORA",
  "question": "Qui contrôle la conformité à DORA et quelles sanctions sont prévues ?",
  "options": [
   "L'ENISA contrôle directement chaque entité et inflige des amendes fixées à 4 % du chiffre d'affaires mondial",
   "Aucune sanction n'est prévue, DORA étant un cadre volontaire de bonnes pratiques",
   "L'autorité compétente de l'entité contrôle la conformité ; les États membres prévoient des sanctions administratives et des mesures correctrices, et peuvent aussi prévoir des sanctions pénales",
   "La Commission européenne contrôle seule la conformité et ne peut prononcer que des avertissements"
  ],
  "answers": [
   2
  ],
  "explanation": "Le respect de DORA est contrôlé par l'autorité compétente de chaque entité financière (art. 46, en France notamment l'ACPR et l'AMF). Les États membres fixent les sanctions administratives et mesures correctrices (art. 50) et peuvent prévoir des sanctions pénales pour certains manquements (art. 52).",
  "options_explanations": [
   "Faux : l'ENISA n'est pas l'autorité de contrôle de DORA, et le plafond de 4 % du chiffre d'affaires mondial est une confusion avec le RGPD.",
   "Faux : DORA est un règlement contraignant, assorti de sanctions.",
   "Juste : contrôle par l'autorité compétente, sanctions administratives fixées par les États membres et sanctions pénales possibles.",
   "Faux : le contrôle est assuré par les autorités compétentes, et les prestataires TIC critiques par un superviseur principal issu des autorités européennes de surveillance ; les sanctions vont bien au-delà de simples avertissements."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 46, 50 et 52"
 },
 {
  "id": "dora-12",
  "category": "bases",
  "theme": "DORA",
  "question": "La version finale de DORA a été publiée au Journal officiel de l'UE le 27 décembre 2022. Depuis quand le règlement s'applique-t-il aux entités concernées ?",
  "options": [
   "Depuis septembre 2020, date de la proposition du texte par la Commission européenne",
   "Depuis novembre 2021, date d'adoption du mandat de négociation par le Conseil",
   "Depuis le 17 janvier 2024",
   "Depuis le 17 janvier 2025"
  ],
  "answers": [
   3
  ],
  "explanation": "DORA est entré en vigueur le 16 janvier 2023, vingt jours après sa publication, et s'applique depuis le 17 janvier 2025, à l'issue d'une période de mise en conformité de 24 mois (art. 64).",
  "options_explanations": [
   "Faux : septembre 2020 est la date de la proposition de la Commission, le début du processus législatif.",
   "Faux : novembre 2021 correspond à l'adoption du mandat de négociation, avant les négociations entre colégislateurs de 2022.",
   "Faux : janvier 2024 ne correspond à aucune date clé de DORA ; c'est une confusion fréquente, l'application intervenant un an plus tard.",
   "Juste : le règlement s'applique depuis le 17 janvier 2025, 24 mois après son entrée en vigueur (16 janvier 2023)."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 64"
 },
 {
  "id": "bases-c-01",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Plusieurs réponses possibles. Parmi ces propositions, lesquelles sont des raisons de mettre en place une cybergouvernance ?",
  "options": [
   "Aligner les objectifs de l'entreprise et les objectifs de sécurité",
   "Assurer la transparence et la surveillance de l'équipe dirigeante",
   "Transférer la responsabilité des risques cyber de la direction vers le prestataire informatique",
   "Mettre en place des organes de décision clés pour la sécurité"
  ],
  "answers": [
   0,
   1,
   3
  ],
  "explanation": "Une cybergouvernance sert à aligner les objectifs d'entreprise et de sécurité, à assurer la transparence et la surveillance de l'équipe dirigeante, à garantir la bonne prise en compte des mesures de sécurité et à mettre en place des organes de décision clés. Elle ne décharge jamais la direction de sa responsabilité : NIS2 (art. 20) et DORA (art. 5) la placent au contraire au sommet.",
  "options_explanations": [
   "Juste : l'alignement des objectifs métiers et sécurité est la raison d'être de la cybergouvernance.",
   "Juste : la cybergouvernance rend les décisions de la direction visibles et contrôlables.",
   "Faux : on peut externaliser des tâches, pas la responsabilité. NIS2 (art. 20) rend les organes de direction responsables des manquements.",
   "Juste : comités de sécurité, comité des risques et instances de pilotage sont des organes de décision clés."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 20"
 },
 {
  "id": "bases-c-02",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Plusieurs réponses possibles. En l'absence de cybergouvernance, quels types d'impacts une organisation risque-t-elle de subir après une cyberattaque ?",
  "options": [
   "Des impacts financiers",
   "Des impacts sur l'image et la réputation",
   "Des impacts juridiques et réglementaires",
   "Aucun impact organisationnel, car seule l'informatique est touchée"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "On distingue classiquement cinq types d'impacts : financiers, image et réputation, juridiques et réglementaires, organisationnels, et impacts sur les données. Une cyberattaque ne reste jamais confinée à l'informatique.",
  "options_explanations": [
   "Juste : rançon, arrêt d'activité, coûts de remédiation et amendes pèsent sur les finances.",
   "Juste : une fuite ou une paralysie publique entame la confiance des clients et partenaires.",
   "Juste : manquements au RGPD, à NIS2 ou à DORA, sanctions et contentieux.",
   "Faux : les impacts organisationnels (désorganisation, mode dégradé, gestion de crise) font partie des cinq types d'impacts."
  ],
  "source": ""
 },
 {
  "id": "bases-c-03",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Dans COBIT 2019, lequel des cinq domaines relève de la gouvernance, et non de la gestion ?",
  "options": [
   "Evaluate, Direct and Monitor",
   "Align, Plan and Organise",
   "Build, Acquire and Implement",
   "Monitor, Evaluate and Assess"
  ],
  "answers": [
   0
  ],
  "explanation": "COBIT 2019 compte 40 objectifs répartis en 5 domaines. Seul le domaine Evaluate, Direct and Monitor relève de la gouvernance, portée par le conseil d'administration : évaluer, orienter et surveiller. Les quatre autres (Align, Plan and Organise ; Build, Acquire and Implement ; Deliver, Service and Support ; Monitor, Evaluate and Assess) relèvent de la gestion.",
  "options_explanations": [
   "Juste : c'est le seul domaine de gouvernance, qui regroupe les objectifs portés par l'organe de direction.",
   "Faux : planifier et organiser relève de la gestion, exercée par la direction exécutive.",
   "Faux : construire, acquérir et mettre en œuvre relève de la gestion.",
   "Faux : malgré le mot « Monitor », ce domaine de suivi de la performance et de la conformité relève de la gestion."
  ],
  "source": "ISACA, COBIT 2019 Framework: Introduction and Methodology"
 },
 {
  "id": "bases-c-04",
  "category": "bases",
  "theme": "Définitions et mise en œuvre",
  "question": "Une entreprise annonce vouloir « se faire certifier COBIT ». Qu'en est-il ?",
  "options": [
   "C'est possible, sur le modèle de la certification ISO 27001, après audit par un organisme accrédité",
   "C'est impossible : COBIT est un cadre de bonnes pratiques, et seules des personnes peuvent obtenir une certification individuelle sur ce référentiel",
   "C'est obligatoire pour les entités soumises à DORA",
   "C'est possible uniquement pour les entreprises membres de l'ISACA"
  ],
  "answers": [
   1
  ],
  "explanation": "COBIT, publié par l'ISACA, est un cadre de bonnes pratiques de gouvernance et de gestion de l'information et des technologies. Il n'est pas certifiable pour une organisation, contrairement à ISO 27001. Des personnes peuvent en revanche passer des certifications individuelles (par exemple COBIT Foundation).",
  "options_explanations": [
   "Faux : c'est le cas d'ISO 27001, norme certifiable, pas de COBIT.",
   "Juste : COBIT n'est pas une norme certifiable pour une organisation ; les certifications portent sur des personnes.",
   "Faux : DORA n'impose aucun référentiel particulier, et encore moins une certification COBIT.",
   "Faux : l'adhésion à l'ISACA ne permet pas de certifier une entreprise COBIT."
  ],
  "source": "ISACA, COBIT 2019"
 },
 {
  "id": "bases-c-05",
  "category": "bases",
  "theme": "NIS2",
  "question": "En principe, à partir de quelle taille une entreprise d'un secteur couvert par NIS2 entre-t-elle dans le champ de la directive ?",
  "options": [
   "Dès 250 salariés, ou plus de 50 M€ de chiffre d'affaires",
   "Dès qu'elle est au moins une entreprise moyenne : 50 salariés ou plus, ou un chiffre d'affaires et un bilan annuels dépassant chacun 10 M€",
   "Dès 10 salariés",
   "Quelle que soit sa taille, dès lors qu'elle utilise internet"
  ],
  "answers": [
   1
  ],
  "explanation": "NIS2 s'applique aux entités des secteurs des annexes I et II qui sont au moins des entreprises moyennes au sens de la recommandation 2003/361/CE : 50 salariés ou plus, ou un chiffre d'affaires et un bilan annuels dépassant chacun 10 M€. Il existe des exceptions qui s'appliquent quelle que soit la taille (par exemple les fournisseurs de services DNS, les registres de noms de domaine de premier niveau ou les entités seules à fournir un service essentiel), prévues à l'article 2.",
  "options_explanations": [
   "Faux : 250 salariés correspond au seuil de la grande entreprise, qui sert à distinguer les entités essentielles, pas à entrer dans le champ.",
   "Juste : c'est le seuil de l'entreprise moyenne, qui déclenche l'application de NIS2.",
   "Faux : les petites et micro-entreprises sont en principe exclues, sauf exceptions de l'article 2.",
   "Faux : NIS2 vise des secteurs précis et une taille minimale, pas toutes les entreprises connectées."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 2 ; recommandation 2003/361/CE"
 },
 {
  "id": "bases-c-06",
  "category": "bases",
  "theme": "NIS2",
  "question": "Quel est le plafond de l'amende administrative prévu par NIS2 pour une entité importante (EI) ?",
  "options": [
   "10 M€ ou 2 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu",
   "7 M€ ou 1,4 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu",
   "20 M€ ou 4 % du chiffre d'affaires annuel mondial",
   "15 M€ ou 2,5 % du chiffre d'affaires annuel mondial"
  ],
  "answers": [
   1
  ],
  "explanation": "L'article 34 de NIS2 fixe pour les entités importantes un plafond d'au moins 7 M€ ou 1,4 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu. Pour les entités essentielles, il est de 10 M€ ou 2 %.",
  "options_explanations": [
   "Faux : c'est le plafond applicable aux entités essentielles (EE).",
   "Juste : 7 M€ ou 1,4 % du chiffre d'affaires annuel mondial pour les EI (art. 34 §5).",
   "Faux : c'est le plafond maximal du RGPD (art. 83).",
   "Faux : c'est le plafond du CRA pour les exigences essentielles (art. 64)."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 34"
 },
 {
  "id": "bases-c-07",
  "category": "bases",
  "theme": "DORA",
  "question": "Selon DORA et ses normes techniques, dans quel délai une entité financière doit-elle envoyer la notification initiale d'un incident majeur lié aux TIC ?",
  "options": [
   "Dans les 4 heures suivant la classification de l'incident comme majeur, et au plus tard 24 heures après en avoir eu connaissance",
   "Dans les 24 heures suivant la détection, puis une notification complète sous 72 heures, comme pour NIS2",
   "Dans les 72 heures suivant la détection, comme pour une violation de données personnelles",
   "Aucun délai n'est fixé : l'entité notifie quand elle a terminé son analyse"
  ],
  "answers": [
   0
  ],
  "explanation": "Pour les incidents majeurs liés aux TIC, DORA (art. 19) renvoie à des normes techniques. Le règlement délégué (UE) 2025/301 (art. 5) fixe la notification initiale dans les 4 heures suivant la classification comme majeur, et au plus tard 24 heures après que l'entité a eu connaissance de l'incident (si la classification intervient après ce délai, la notification est due dans les 4 heures suivant la classification) ; le rapport intermédiaire dans les 72 heures suivant la notification initiale ; le rapport final au plus tard un mois après le dernier rapport intermédiaire.",
  "options_explanations": [
   "Juste : 4 heures après la classification comme majeur, et au plus tard 24 heures après la prise de connaissance de l'incident.",
   "Faux : c'est le schéma de NIS2 (art. 23), avec alerte précoce sous 24 heures et notification sous 72 heures.",
   "Faux : 72 heures est le délai de notification d'une violation de données au titre du RGPD (art. 33).",
   "Faux : DORA fixe des délais précis et courts."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 19 ; règlement délégué (UE) 2025/301, art. 5"
 },
 {
  "id": "bases-c-08",
  "category": "bases",
  "theme": "DORA",
  "question": "Quelle mesure DORA permet-elle d'imposer à un prestataire tiers critique de services TIC qui ne se conforme pas aux demandes de son superviseur principal ?",
  "options": [
   "Une astreinte journalière pouvant atteindre 1 % du chiffre d'affaires mondial quotidien moyen de l'année d'activité précédente, pendant 6 mois au plus",
   "Une amende unique de 10 M€",
   "Une interdiction définitive d'exercer dans l'Union, prononcée par l'ENISA",
   "Aucune mesure : les prestataires tiers ne sont pas contrôlés par DORA"
  ],
  "answers": [
   0
  ],
  "explanation": "DORA crée un cadre de surveillance des prestataires tiers critiques de services TIC, confié à un superviseur principal (une des autorités européennes de surveillance). Il peut imposer une astreinte journalière d'au plus 1 % du chiffre d'affaires mondial quotidien moyen de l'année d'activité précédente, pendant 6 mois au plus (art. 35).",
  "options_explanations": [
   "Juste : astreinte de 1 % du chiffre d'affaires mondial quotidien moyen, pour 6 mois au maximum.",
   "Faux : DORA ne prévoit pas d'amende forfaitaire de 10 M€ pour les prestataires critiques ; 10 M€ évoque NIS2.",
   "Faux : l'ENISA n'est pas superviseur au titre de DORA ; ce rôle revient aux autorités européennes de surveillance : l'Autorité bancaire européenne, l'Autorité européenne des marchés financiers ou l'Autorité européenne des assurances et des pensions professionnelles.",
   "Faux : la surveillance des prestataires tiers critiques est l'une des nouveautés de DORA (art. 31 à 44)."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 35"
 },
 {
  "id": "bases-c-09",
  "category": "bases",
  "theme": "LPM",
  "question": "Quelles sanctions le Code de la défense prévoit-il lorsqu'un OIV ne respecte pas ses obligations de sécurité de ses systèmes d'information ?",
  "options": [
   "Une amende de 150 000 € pour les dirigeants, portée jusqu'à 750 000 € pour la personne morale",
   "10 M€ ou 2 % du chiffre d'affaires annuel mondial",
   "Une amende de 45 000 € et 3 ans d'emprisonnement pour le RSSI",
   "Aucune sanction : les règles de la LPM ne sont que des recommandations"
  ],
  "answers": [
   0
  ],
  "explanation": "L'article L.1332-7 du Code de la défense punit d'une amende de 150 000 € les dirigeants d'un OIV qui ne satisfont pas aux obligations de sécurité. Pour une personne morale, l'amende est quintuplée, soit jusqu'à 750 000 €.",
  "options_explanations": [
   "Juste : 150 000 € pour les dirigeants, 750 000 € pour la personne morale (quintuple).",
   "Faux : c'est le plafond NIS2 pour une entité essentielle.",
   "Faux : la sanction vise les dirigeants de l'opérateur, pas le RSSI, et ne prévoit pas ces montants.",
   "Faux : les règles de sécurité des OIV sont obligatoires et sanctionnées."
  ],
  "source": "Code de la défense, art. L.1332-7 ; Code pénal, art. 131-38"
 },
 {
  "id": "bases-c-10",
  "category": "bases",
  "theme": "LPM",
  "question": "Pour quelle durée les lois de programmation militaire (LPM) récentes fixent-elles les orientations et les budgets de la défense ?",
  "options": [
   "1 an, comme une loi de finances",
   "3 ans",
   "6 à 7 ans",
   "15 ans"
  ],
  "answers": [
   2
  ],
  "explanation": "Les dernières LPM couvrent 6 à 7 ans : 2003-2008, 2009-2014 et 2014-2019 (6 ans), puis 2019-2025 et 2024-2030 (7 ans). Une LPM peut être actualisée à mi-parcours, comme celle de 2014-2019 en 2015 ou celle de 2024-2030 par la loi n° 2026-791 du 16 août 2026, et une nouvelle peut remplacer la précédente avant son terme, comme la LPM 2024-2030.",
  "options_explanations": [
   "Faux : c'est la loi de finances qui est annuelle ; la LPM programme sur plusieurs années.",
   "Faux : 3 ans est trop court pour des programmes d'armement.",
   "Juste : 6 ans pour les cycles 2003-2008 à 2014-2019, 7 ans pour 2019-2025 et 2024-2030.",
   "Faux : aucune LPM récente ne couvre 15 ans."
  ],
  "source": "Loi n° 2023-703 du 1er août 2023 ; loi n° 2026-791 du 16 août 2026 ; loi n° 2018-607 du 13 juillet 2018 ; loi n° 2013-1168 du 18 décembre 2013"
 },
 {
  "id": "bases-c-11",
  "category": "bases",
  "theme": "LPM",
  "question": "Plusieurs réponses possibles. Quelles associations entre une LPM et la date de sa loi sont exactes ?",
  "options": [
   "LPM 2014-2019 : loi du 18 décembre 2013",
   "LPM 2019-2025 : loi du 13 juillet 2018",
   "LPM 2024-2030 : loi du 1er août 2023",
   "LPM 2009-2014 : loi du 27 janvier 2003"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "Les cinq derniers cycles sont : 2003-2008 (loi du 27 janvier 2003), 2009-2014 (loi du 29 juillet 2009), 2014-2019 (loi du 18 décembre 2013, qui crée le volet cyber des OIV à l'article 22, actualisée en 2015), 2019-2025 (loi du 13 juillet 2018) et 2024-2030 (loi du 1er août 2023, en vigueur, actualisée par la loi n° 2026-791 du 16 août 2026).",
  "options_explanations": [
   "Juste : loi n° 2013-1168 du 18 décembre 2013, qui crée le volet cyber des OIV.",
   "Juste : loi n° 2018-607 du 13 juillet 2018.",
   "Juste : loi n° 2023-703 du 1er août 2023, en vigueur et actualisée en 2026.",
   "Faux : la loi du 27 janvier 2003 porte la LPM 2003-2008 ; la LPM 2009-2014 date du 29 juillet 2009."
  ],
  "source": "Lois n° 2003-73, 2009-928, 2013-1168, 2018-607 et 2023-703"
 },
 {
  "id": "bases-c-12",
  "category": "bases",
  "theme": "Cybergouvernance de groupe",
  "question": "Un groupe de plusieurs entités veut bâtir une cybergouvernance commune. Par quelle étape commence la démarche ?",
  "options": [
   "Rédiger immédiatement une politique de sécurité de groupe et l'imposer aux entités",
   "Recenser l'existant (« As-Is ») : stratégies, risques et organisations de sécurité de chaque entité, complétés par un audit interne",
   "Définir les KPI de suivi",
   "Choisir un outil de GRC unique pour tout le groupe"
  ],
  "answers": [
   1
  ],
  "explanation": "La méthode part toujours de l'existant avant de définir la cible. Les huit étapes sont : recenser l'existant, analyser l'As-Is, analyser le contexte, analyser les écarts, identifier et consolider les risques, définir l'organisation globale, décliner en règles et mesures, contrôler l'efficacité.",
  "options_explanations": [
   "Faux : la politique de groupe vient après l'analyse de l'existant, du contexte et des écarts (étape 6).",
   "Juste : c'est la première étape, sans laquelle on ne peut mesurer aucun écart.",
   "Faux : le contrôle par les KPI est la dernière étape.",
   "Faux : l'outil est un moyen, pas un point de départ ; il suppose une organisation définie."
  ],
  "source": ""
 },
 {
  "id": "bases-c-13",
  "category": "bases",
  "theme": "Cybergouvernance de groupe",
  "question": "Lors de l'analyse des écarts entre l'existant et la cible, quelle question faut-il toujours se poser ?",
  "options": [
   "« Par rapport à quoi ? » : le référentiel de comparaison (réglementation, ISO 27001, NIST CSF, politique du groupe) doit être précisé",
   "« Combien cela coûte-t-il ? », car seul le budget compte",
   "« Qui est coupable ? », pour identifier les entités fautives",
   "Aucune : l'écart se mesure de façon intuitive"
  ],
  "answers": [
   0
  ],
  "explanation": "Un écart n'a de sens que par rapport à une référence. Il faut donc toujours préciser le référentiel de comparaison : une réglementation (NIS2, DORA, LPM, CRA), une norme (ISO 27001), un cadre (NIST CSF) ou la politique du groupe.",
  "options_explanations": [
   "Juste : sans référentiel explicite, l'analyse des écarts n'est ni reproductible ni défendable.",
   "Faux : le coût intervient dans la priorisation du plan d'actions, pas dans la mesure de l'écart.",
   "Faux : l'analyse des écarts n'est pas une recherche de responsables.",
   "Faux : une analyse des écarts doit être objectivée par un référentiel."
  ],
  "source": ""
 },
 {
  "id": "bases-c-14",
  "category": "bases",
  "theme": "Cybergouvernance de groupe",
  "question": "Dans un groupe, la direction est censée piloter les risques cyber, mais chaque entité les gère encore seule. Que faut-il mettre en place en priorité pour résoudre ce problème de gouvernance ?",
  "options": [
   "Une matrice RACI et une politique de groupe, avec un seul approbateur (A) par activité",
   "Un nouveau pare-feu commun",
   "Une décentralisation complète, chaque entité restant libre de ses choix",
   "Une externalisation de la sécurité à un prestataire, qui en devient responsable"
  ],
  "answers": [
   0
  ],
  "explanation": "L'écart entre l'organisation officielle et la réalité est le problème de gouvernance le plus fréquent dans un groupe, car il rend les rôles flous. Une matrice RACI, avec un seul approbateur (A) par activité, et une politique de groupe clarifient qui décide et qui fait. Selon l'article 20 de NIS2, la direction reste responsable.",
  "options_explanations": [
   "Juste : le RACI clarifie les rôles et la politique de groupe fixe le cadre commun.",
   "Faux : un outil technique ne règle pas un problème de rôles et de responsabilités.",
   "Faux : c'est la situation actuelle, celle qui pose problème.",
   "Faux : la responsabilité ne s'externalise pas ; NIS2 la place sur les organes de direction."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 20"
 },
 {
  "id": "bases-c-15",
  "category": "bases",
  "theme": "Convaincre la direction",
  "question": "Dans NIS2, quelle mesure l'autorité compétente peut-elle aller jusqu'à demander à l'égard d'un dirigeant d'une entité essentielle (EE) qui ne se conforme pas ?",
  "options": [
   "Lui infliger personnellement une peine de prison",
   "Lui interdire temporairement d'exercer des fonctions de direction dans l'entité",
   "Lui retirer définitivement le droit de diriger toute entreprise dans l'UE",
   "Aucune : NIS2 ne vise que l'entité, jamais ses dirigeants"
  ],
  "answers": [
   1
  ],
  "explanation": "L'article 32, paragraphe 5, de NIS2 permet, pour une EE qui ne remédie pas aux manquements constatés, de demander aux organes ou juridictions compétents d'interdire temporairement à toute personne exerçant des responsabilités dirigeantes au niveau de directeur général ou de représentant légal d'exercer des fonctions de direction dans cette entité. Avec l'article 20, qui rend les organes de direction responsables des manquements, et l'article 32, paragraphe 6, c'est un argument fort pour impliquer la direction.",
  "options_explanations": [
   "Faux : NIS2 prévoit des sanctions administratives, pas de peine de prison.",
   "Juste : l'article 32, paragraphe 5, prévoit une interdiction temporaire d'exercer des fonctions de direction dans l'entité, jusqu'à la mise en conformité.",
   "Faux : l'interdiction est temporaire et limitée à l'entité concernée.",
   "Faux : l'article 20 permet de tenir les organes de direction responsables, et l'article 32 (paragraphes 5 et 6) vise les dirigeants des EE."
  ],
  "source": "Directive (UE) 2022/2555 (NIS2), art. 20 et 32"
 },
 {
  "id": "bases-c-16",
  "category": "bases",
  "theme": "Convaincre la direction",
  "question": "Selon DORA, qui porte la responsabilité ultime de la gestion du risque lié aux TIC dans une entité financière ?",
  "options": [
   "Le RSSI",
   "Le DSI",
   "L'organe de direction",
   "Le prestataire tiers de services TIC"
  ],
  "answers": [
   2
  ],
  "explanation": "L'article 5 de DORA confie à l'organe de direction la responsabilité ultime de la gestion du risque lié aux TIC. Ses membres doivent maintenir des connaissances et des compétences suffisantes, notamment par une formation régulière.",
  "options_explanations": [
   "Faux : le RSSI pilote la sécurité au quotidien, mais la responsabilité ultime reste à l'organe de direction.",
   "Faux : le DSI gère le système d'information, mais ne porte pas la responsabilité ultime.",
   "Juste : article 5 de DORA, l'organe de direction porte la responsabilité ultime.",
   "Faux : l'entité financière reste pleinement responsable même quand elle externalise (article 28)."
  ],
  "source": "Règlement (UE) 2022/2554 (DORA), art. 5 et 28"
 },
 {
  "id": "bases-c-17",
  "category": "bases",
  "theme": "Convaincre la direction",
  "question": "Plusieurs réponses possibles. Quelles pratiques aident à convaincre un comité de direction d'investir dans la cybersécurité ?",
  "options": [
   "Partir des enjeux métiers et de quelques scénarios de risque concrets",
   "Chiffrer l'impact possible d'un incident et le comparer au coût des mesures proposées",
   "Présenter en détail les vulnérabilités techniques et les outils de sécurité",
   "Promettre qu'avec le budget demandé le risque sera ramené à zéro"
  ],
  "answers": [
   0,
   1
  ],
  "explanation": "Une direction décide sur des risques, des coûts et des obligations. On part des enjeux métiers et de scénarios concrets, on chiffre l'impact et le coût des mesures, on propose des options avec les décisions attendues. Le jargon technique et la promesse d'un risque nul desservent le message : le risque zéro n'existe pas, il faut décider du niveau de risque accepté.",
  "options_explanations": [
   "Juste : la direction raisonne en impact sur l'activité.",
   "Juste : comparer le coût d'un incident à celui des mesures parle le langage de la direction.",
   "Faux : le détail technique noie le message ; mieux vaut une cartographie des risques et peu de jargon.",
   "Faux : le risque zéro n'existe pas ; la direction doit décider du niveau de risque accepté."
  ],
  "source": ""
 },
 {
  "id": "bases-c-18",
  "category": "bases",
  "theme": "Convaincre la direction",
  "question": "Plusieurs réponses possibles. Quels plafonds d'amende sont exacts ?",
  "options": [
   "RGPD : 20 M€ ou 4 % du chiffre d'affaires annuel mondial",
   "CRA, non-respect des exigences essentielles : 15 M€ ou 2,5 % du chiffre d'affaires annuel mondial",
   "NIS2, entité essentielle : 10 M€ ou 2 % du chiffre d'affaires annuel mondial",
   "DORA : 10 M€ ou 2 % du chiffre d'affaires annuel mondial pour toute entité financière"
  ],
  "answers": [
   0,
   1,
   2
  ],
  "explanation": "Les plafonds sont fixés par chaque texte, le montant le plus élevé étant retenu : RGPD art. 83 (20 M€ ou 4 %), CRA art. 64 (15 M€ ou 2,5 % pour les exigences essentielles), NIS2 art. 34 (10 M€ ou 2 % pour une EE, 7 M€ ou 1,4 % pour une EI). DORA ne fixe pas de plafond chiffré pour les entités financières : il laisse aux États membres le soin de prévoir les sanctions (art. 50) ; seule l'astreinte des prestataires tiers critiques de services TIC est chiffrée (jusqu'à 1 % du chiffre d'affaires quotidien moyen mondial, art. 35).",
  "options_explanations": [
   "Juste : RGPD, article 83.",
   "Juste : CRA, article 64.",
   "Juste : NIS2, article 34, pour une entité essentielle.",
   "Faux : DORA laisse aux États membres le soin de fixer les sanctions des entités financières ; ce plafond est celui de NIS2 pour une EE."
  ],
  "source": "RGPD art. 83 ; règlement (UE) 2024/2847 (CRA) art. 64 ; directive (UE) 2022/2555 (NIS2) art. 34 ; règlement (UE) 2022/2554 (DORA) art. 35 et 50"
 },
 {
  "id": "bases-c-19",
  "category": "bases",
  "theme": "Menace cyber",
  "question": "Dans les chiffres annuels de l'ANSSI, quelle est la différence entre un événement de sécurité et un incident ?",
  "options": [
   "Un événement de sécurité regroupe les signalements et les incidents ; un incident suppose qu'un acteur malveillant a réellement agi sur le SI de la victime",
   "Un incident est une alerte remontée par un outil de détection ; un événement de sécurité est une compromission confirmée",
   "Les deux termes sont synonymes : l'ANSSI compte 3 586 incidents en 2025",
   "Un événement de sécurité ne concerne que les OIV, un incident concerne toutes les entités"
  ],
  "answers": [
   0
  ],
  "explanation": "L'ANSSI compte comme événements de sécurité tout ce qu'elle traite : les signalements (activité suspecte sans compromission prouvée, comme un scan, une vulnérabilité exposée ou une tentative bloquée) et les incidents (un acteur malveillant a réellement agi sur le SI de la victime). En 2025, elle a traité 3 586 événements de sécurité, en baisse de 18 % après une année 2024 gonflée par les signalements liés aux JOP, dont 1 366 incidents (1 361 en 2024), soit environ 38 %.",
  "options_explanations": [
   "Juste : l'événement de sécurité est la catégorie large (signalements et incidents), l'incident suppose une action malveillante réelle sur le SI.",
   "Faux : c'est l'inverse ; une alerte sans compromission prouvée est un signalement, et l'incident suppose une action réelle de l'attaquant.",
   "Faux : 3 586 est le nombre d'événements de sécurité ; les incidents sont 1 366 en 2025.",
   "Faux : la distinction ne dépend pas du statut de la victime ; l'ANSSI traite des événements concernant tous types d'entités."
  ],
  "source": "ANSSI, Panorama de la cybermenace 2025 (CERTFR-2026-CTI-002, mars 2026)"
 }
];
