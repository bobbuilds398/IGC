# Post-quantique et intelligence artificielle agentique

**Deux ruptures technologiques changent la menace : l'ordinateur quantique pourrait casser le chiffrement actuel vers 2030-2035, et l'intelligence artificielle agentique permet déjà d'automatiser une attaque de bout en bout.** Dans les deux cas, il faut anticiper plutôt qu'attendre.

## L'ère post-quantique

- **Le problème** : la plupart des usages numériques (signature électronique, paiements, communications sécurisées) reposent sur des algorithmes « classiques » comme le RSA (Rivest, Shamir, Adleman) ou les courbes elliptiques. Les casser prendrait des milliers d'années avec les ordinateurs actuels. Un ordinateur quantique, grâce au qubit (quantum bit) qui peut prendre à la fois les valeurs 0 et 1, pourrait réduire ce temps de façon drastique.
- **Trois scénarios de risque** :
  - le « jour quantique » (Q-day), à partir duquel les algorithmes de chiffrement actuels deviendraient vulnérables ;
  - « collecter aujourd'hui pour déchiffrer demain » (store now, decrypt later) : exfiltrer dès maintenant des données chiffrées pour les lire plus tard ;
  - la concentration des capacités quantiques chez quelques États ou acteurs privés, source de déséquilibres stratégiques (espionnage industriel, fuite de documents classifiés).
- **Secteurs les plus exposés** : la finance, les infrastructures critiques, les technologies blockchain, et toutes les données qui gardent leur valeur longtemps.
- **Calendrier** : aucun consensus, mais les estimations vont généralement de 2030 à 2035. L'ANSSI (Agence Nationale de la Sécurité des Systèmes d'Information) a annoncé qu'à partir de 2027, elle ne qualifiera plus de nouveaux produits reposant uniquement sur des algorithmes cryptographiques classiques.
- **Nouveaux algorithmes** : développés et évalués au niveau international, notamment sous l'égide du NIST (National Institute of Standards and Technology). La Banque de France mène des expérimentations post-quantiques depuis 2022.
- **Recommandations** : identifier les données et usages les plus sensibles, planifier le renouvellement des équipements et logiciels, intégrer progressivement des solutions hybrides (algorithmes classiques et post-quantiques), rendre les systèmes capables d'évoluer vite (agilité cryptographique).

## L'intelligence artificielle agentique

- **Définition** : une intelligence artificielle qui ne se contente plus de produire du texte, des images ou du code à la demande, mais qui poursuit un objectif : elle planifie, agit, évalue ses résultats et s'adapte, sans intervention humaine directe.
- **Ce qu'un agent malveillant peut faire** : analyser une cible et cartographier son environnement numérique, repérer des vulnérabilités exploitables, choisir et tester des techniques d'intrusion, ajuster sa stratégie face aux défenses, poursuivre ses actions sans supervision humaine directe.
- **Architectures multi-agents** : plusieurs agents se répartissent les tâches, ce qui rend les attaques plus rapides, plus persistantes et plus difficiles à anticiper. Premiers effets : logiciels malveillants adaptatifs qui changent de comportement ou de signature, hameçonnage ajusté au profil de la victime.
- **Cas documenté** : Anthropic a révélé avoir détecté à la mi-septembre 2025, puis stoppé, une campagne d'un groupe présumé lié à un État, qui utilisait une version détournée de son outil Claude Code contre plusieurs dizaines de cibles (entreprises technologiques, institutions financières, entités gouvernementales). L'intelligence artificielle aurait mené seule la majorité des phases (reconnaissance, exploitation, collecte d'identifiants, exfiltration), l'humain se limitant à superviser.
- **Défense** : les règles statiques et les signatures ne suffisent plus. Il faut de l'analyse comportementale, de la détection d'anomalies, des intelligences artificielles défensives et des leurres dynamiques (honeypots évolutifs). L'écart se creuse avec les organisations les moins dotées.
- **Enjeux** : risque d'escalade incontrôlée, dommages collatéraux, chaînes de responsabilité brouillées. Il faut encadrer le développement et l'utilisation des agents autonomes et coopérer entre États.

## Sources

- Ministère de l'Intérieur, [Rapport annuel sur la cybercriminalité 2026](https://www.vie-publique.fr/rapport/302981-rapport-annuel-sur-la-cybercriminalite-2026), chapitre 4, parties 1 et 2
- ANSSI (Agence Nationale de la Sécurité des Systèmes d'Information), [Cryptographie post-quantique](https://cyber.gouv.fr/enjeux-technologiques/cryptographie-post-quantique/)
- Anthropic, [Disrupting the first reported AI-orchestrated cyber espionage campaign](https://www.anthropic.com/news/disrupting-AI-espionage)
