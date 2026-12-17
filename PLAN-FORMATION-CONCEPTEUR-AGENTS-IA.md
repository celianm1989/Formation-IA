# De zéro à concepteur d’agents IA

Plan proposé le 17 décembre 2026 après réexamen des sources du site. Ce document devient la proposition de référence pour le nouvel objectif ; le précédent plan AI Engineer correspond à un autre périmètre. Le site lui-même n’a pas été modifié.

## 1. Positionnement et résultat attendu

**Titre : De zéro à concepteur d’agents IA**

**Sous-titre : Concevoir des prompts fiables, créer des skills réutilisables et construire des agents utiles.**

Public : débutants, professionnels métier, indépendants et personnes souhaitant concevoir des assistants ou automatiser une partie de leur activité. Prérequis : utiliser un navigateur, manipuler des fichiers et installer une application si nécessaire. Markdown, YAML, JSON et lecture d’une trace s’apprennent dans le parcours.

À la sortie, l’apprenant doit pouvoir transformer un besoin en consignes testées, créer une skill adaptée à un environnement compatible, connecter des outils autorisés, construire un agent à autonomie limitée et expliquer ses résultats comme ses échecs.

Le tronc commun privilégie les interfaces et la configuration. Les petits scripts, appels API et serveurs MCP personnalisés constituent un prolongement technique. Savoir quand demander une intervention technique fait partie de la compétence.

## 2. Diagnostic du site actuel

Les huit modules et 57 leçons contiennent déjà une base pertinente. Les analogies, schémas, aide-mémoires, glossaire et exemples commentés doivent être conservés. Le principal changement est de passer d’une formation de compréhension à une formation de conception par la pratique.

| Module existant | Décision | Transformation |
| --- | --- | --- |
| M1 — Bases de l’IA | Raccourcir | Garder les capacités et limites utiles ; placer les détails sur l’entraînement et les réseaux de neurones en approfondissement. Introduire prompt, skill, outil, workflow et agent. |
| M2 — Fonctionnement d’un LLM | Conserver et recentrer | Contexte, tokens, hallucinations, variabilité et choix de modèle ; appliquer immédiatement ces notions à une tâche. |
| M3 — Prompt engineering | Développer | Ajouter cadrage du besoin, questions de clarification, critères de réussite, gestion des informations manquantes, variantes testées et versionnement. Nuancer les recettes générales. |
| M4 — Utiliser une API | Répartir | Garder coûts, erreurs et choix de modèle dans le tronc commun. Déplacer le SDK Python et les appels programmatiques dans une option technique. |
| M5 — RAG | Simplifier le socle | Enseigner d’abord la préparation des connaissances, les sources et les citations ; garder embeddings, bases vectorielles et optimisation pour approfondir. |
| M6 — Agents et outils | Scinder et développer | Séparer outils/connecteurs, conception d’agents et workflows. Ajouter des constructions guidées, tests de panne et exercices autonomes. |
| M7 — Évaluer et tester | Introduire plus tôt | Faire comparer deux prompts dès le début, puis tester le déclenchement des skills et les décisions de l’agent. Approfondir les traces et les régressions ensuite. |
| M8 — Harness et entreprise | Réécrire pour la cible | Présenter permissions, autonomie, coûts, supervision, partage et maintenance à travers un agent concret. Garder l’architecture de plateforme d’entreprise en option. |

Lacune centrale : aucun module n’enseigne la création d’une skill de bout en bout. L’accueil annonce explicitement qu’il n’y a aucun exercice à faire seul. La progression valide une lecture par un clic et le certificat dépend du QCM à 80 %. Ces mécanismes peuvent rester pour suivre les connaissances, mais ne permettent pas d’établir la maîtrise pratique.

## 3. Clarifier les objets que l’on construit

| Objet | Question à laquelle il répond | Exemple |
| --- | --- | --- |
| Prompt | Que demander au modèle et sous quelle forme ? | Extraire les décisions d’un compte rendu avec leurs responsables et échéances. |
| Skill | Quelle méthode réutilisable appliquer à cette famille de tâches ? | Une procédure de synthèse avec règles métier, exemples et modèle de livrable. |
| Outil ou connecteur | À quelle donnée ou action le système a-t-il accès ? | Lire un dossier, rechercher un ticket ou créer un brouillon. |
| Base de connaissances | Sur quelles informations doit-il s’appuyer ? | FAQ, catalogue et procédures datées. |
| Workflow | Quelles étapes sont fixées à l’avance ? | Recevoir une demande, la classer, préparer une réponse et demander une validation. |
| Agent | Quelles décisions et étapes peut-il choisir pour atteindre son objectif ? | Chercher les éléments utiles, choisir une méthode et préparer une réponse sourcée. |

Le format Agent Skills utilise un dossier comprenant un `SKILL.md`, avec des métadonnées et des instructions ; scripts, références et ressources peuvent être ajoutés selon le besoin. La découverte et le chargement progressif doivent être expliqués. Les produits peuvent différer par leurs outils, permissions, dépendances et modalités d’activation : la réutilisation se teste dans chaque environnement cible. [Documentation Agent Skills](https://agentskills.io/home), [spécification](https://agentskills.io/specification).

Une skill n’accorde pas à elle seule une autorisation technique. Elle ne modifie pas les poids du modèle et ne constitue pas un agent autonome. Un agent configuré dans une interface n’accepte pas nécessairement les dossiers de skills : le parcours doit faire vérifier la compatibilité au lieu de confondre ces objets.

## 4. Parcours proposé : dix modules, environ 150 heures

Les volumes comprennent lecture, exercices, essais et projets. Ils constituent une estimation pédagogique à ajuster après un pilote. À huit heures par semaine, compter environ dix-neuf semaines, soit quatre à cinq mois hors pauses. Aucun volume horaire ne garantit à lui seul un niveau professionnel.

### Module 1 — Comprendre les assistants et choisir un bon usage — 6 h

- Capacités, limites, hallucinations, contexte et coût.
- Prompt, assistant configuré, skill, outil, workflow et agent.
- Reconnaître un besoin répétitif et définir son résultat observable.
- Définir les données disponibles, le risque et le rôle de l’humain.
- Créer son environnement d’apprentissage avec des données fictives.

**Atelier :** choisir un cas d’usage et rédiger une fiche d’une page : utilisateur, tâche, entrées, sortie attendue, critères de réussite, limites et actions autorisées.

**Validation :** le besoin peut être testé sur des exemples concrets ; l’apprenant sait expliquer pourquoi un simple prompt peut suffire ou pourquoi un agent serait utile.

### Module 2 — Concevoir des prompts fiables — 18 h

- Définir objectif, contexte, contraintes et format.
- Demander les précisions utiles et traiter les informations manquantes.
- Construire des exemples représentatifs, dont les cas difficiles.
- Séparer instructions et contenus ; utiliser des modèles à variables.
- Obtenir des tableaux, du Markdown et du JSON simple.
- Décomposer une tâche quand cela aide et adapter le prompt au modèle.

**Atelier :** produire trois prompts métier : extraction, synthèse sourcée et rédaction sous contraintes. Pour chacun, comparer une version initiale et une version améliorée.

**Validation :** les sorties respectent des critères explicites et l’apprenant sait identifier la cause d’un échec.

### Module 3 — Tester et améliorer ses instructions — 10 h

- Construire un tableau entrée / attendu / obtenu / verdict.
- Séparer les exemples qui servent à améliorer le prompt des cas réservés à la validation.
- Tester cas courants, limites, ambigus, hors périmètre et sans réponse.
- Comparer les versions sur les mêmes cas ; répéter certains essais pour observer la variabilité.
- Utiliser une grille humaine et comprendre les limites d’un LLM évaluateur.
- Enregistrer version, environnement, modèle, résultats et coût quand il est disponible.

**Atelier :** constituer un premier jeu de vingt cas, avec un petit lot gardé à l’écart jusqu’à la validation finale. Ce volume sert à apprendre la méthode et n’est pas une preuve de fiabilité générale.

**Validation :** un mini-rapport explique ce qui a progressé, les régressions et les limites de l’échantillon.

### Module 4 — Créer sa première skill — 18 h

- Transformer une procédure répétée en capacité ciblée.
- Apprendre les bases utiles de Markdown et du frontmatter YAML.
- Écrire un nom et une description qui permettent de sélectionner la skill.
- Définir entrées, résultat, décisions utiles et critères de contrôle.
- Créer un dossier minimal et son `SKILL.md`.
- Installer ou importer la skill dans l’environnement choisi ; vérifier son activation.

**Atelier :** créer une skill de compte rendu ou de brief : fichier prêt à utiliser, exemple d’entrée, sortie attendue et cas de test. L’installation suit la documentation de l’outil retenu.

**Validation :** la skill s’active sur les demandes pertinentes, ne capte pas des demandes voisines hors sujet et améliore le résultat par rapport au prompt de référence.

### Module 5 — Rendre ses skills robustes et réutilisables — 14 h

- Concevoir des descriptions précises et résoudre les chevauchements entre skills.
- Distinguer consignes essentielles, préférences et choix laissés au modèle.
- Utiliser `references/` et `assets/` si une ressource apporte une valeur réelle.
- Charger les détails au moment utile ; réduire répétitions et contexte inutile.
- Gérer les fichiers absents, données incomplètes, prérequis et conditions d’arrêt.
- Tester l’usage explicite, le déclenchement automatique lorsqu’il existe, les combinaisons et les nouvelles versions.

**Atelier :** créer une bibliothèque de trois skills complémentaires et une fiche de compatibilité. Les scripts restent facultatifs.

**Validation :** chaque skill a un périmètre identifiable, des exemples positifs et négatifs, un historique de changements et des instructions suffisantes pour être réutilisée par un tiers.

### Module 6 — Préparer les connaissances et le contexte — 12 h

- Distinguer instructions, documents de référence, historique et mémoire persistante.
- Nettoyer, dater et organiser un petit corpus ; traiter les contradictions.
- Demander des citations et vérifier qu’elles appuient la réponse.
- Gérer l’absence d’information et le recours à une clarification.
- Comparer fichier fourni, recherche documentaire et RAG selon le besoin.
- Réduire les données partagées et vérifier les limites du produit utilisé.

**Atelier :** construire un assistant documentaire sur un corpus de démonstration comportant une version périmée et une question sans réponse.

**Validation :** l’assistant utilise la bonne source et signale les lacunes au lieu de compléter les faits sans preuve.

### Module 7 — Connecter des outils et maîtriser les permissions — 12 h

- Comprendre une API, un connecteur et MCP du point de vue du concepteur.
- Décrire la fonction d’un outil, ses paramètres, ses résultats et ses erreurs.
- Configurer un connecteur existant dans un environnement de test.
- Séparer consultation, brouillon et action externe.
- Comprendre autorisations, identifiants, secrets et limites d’accès.
- Tester outil indisponible, accès refusé et résultat incomplet.

**Atelier :** connecter une source en lecture et un outil qui prépare un brouillon dans un espace de test.

**Validation :** les droits correspondent au besoin et l’apprenant sait prouver ce qui a été exécuté. Si la connexion réelle n’est pas disponible, la simulation doit être clairement identifiée ; la compétence de connexion réelle reste à valider.

### Module 8 — Concevoir un agent métier — 20 h

- Écrire mission, périmètre, critères de réussite et consignes de fonctionnement.
- Sélectionner connaissances, skills et outils compatibles.
- Décider quand répondre, chercher, appeler un outil ou poser une question.
- Définir limites d’itérations, durée, budget et conditions d’arrêt selon les capacités de la plateforme.
- Prévoir erreurs, reprise et escalade humaine.
- Lire la trace des actions et distinguer affirmation du modèle et preuve d’exécution.

**Atelier :** créer un agent qui traite une demande de support : consulte les procédures, rassemble les éléments, prépare une réponse et soumet toute action externe à une validation prévue dans le scénario.

**Validation :** l’agent accomplit le cas nominal, gère une information manquante et s’arrête proprement en cas de panne ou de dépassement de périmètre.

### Module 9 — Construire des workflows et contrôler l’autonomie — 12 h

- Choisir entre prompt unique, workflow et agent selon la tâche.
- Construire un enchaînement déclencheur / traitement / contrôle / validation.
- Router les demandes et transmettre seulement les données utiles.
- Prévenir doubles exécutions et boucles ; prévoir une reprise manuelle.
- Tester une injection indirecte et vérifier les barrières d’action.
- Introduire les sous-agents en approfondissement, lorsque la division du travail apporte un gain mesuré.

**Atelier :** réaliser un workflow dans une seule plateforme choisie pour le cours, par exemple n8n ou un constructeur équivalent, avec données fictives et validation humaine.

**Validation :** l’apprenant explique les décisions fixées à l’avance, celles laissées au modèle et les contrôles effectivement imposés par la plateforme.

### Module 10 — Livrer, documenter et présenter son projet — 28 h

- Reprendre un besoin dans un domaine différent du tutoriel.
- Constituer un dossier de livraison : consignes, skills, ressources, tests et guide d’utilisation.
- Définir propriétaire, version, retours utilisateurs et procédure de mise à jour.
- Mesurer réussite, erreurs, coût disponible et valeur apportée à la tâche.
- Préparer démonstration, analyse d’échec et passation à un tiers.

**Projet final :** un agent de veille, de préparation de rendez-vous ou de traitement documentaire, utilisant une bibliothèque de skills ciblées et au moins un outil réellement testé. Un workflow d’accompagnement est ajouté s’il sert le besoin. Pas de nombre d’agents imposé.

**Validation :** une personne autre que l’auteur peut reprendre le livrable, lancer les scénarios prévus et comprendre les limites.

## 5. Portfolio et évaluation finale

Trois livrables structurent le parcours :

1. **Un dossier de prompts évalués.** Trois usages, versions avant/après, cas de validation et analyse des erreurs.
2. **Une bibliothèque de skills.** Trois capacités distinctes, ressources nécessaires, tests de déclenchement et guide de compatibilité.
3. **Un agent métier.** Consignes, connaissances, outils autorisés, démonstration, traces, tests de panne et notice d’utilisation.

Grille proposée : qualité des prompts et du cadrage 20 %, conception et sélection des skills 25 %, comportement de l’agent et usage des outils 25 %, tests et analyse des échecs 20 %, documentation et passation 10 %. Proposition de seuil : 80/100, avec réussite obligatoire des scénarios critiques définis pour le projet. Un QCM réussi et un projet validé doivent apparaître comme deux résultats distincts.

Ne pas qualifier une attestation interne de certification reconnue sans reconnaissance obtenue. Si la validation est automatique ou autodéclarée, l’indiquer. Une note calculée uniquement par un LLM ne remplace pas une revue humaine pour établir la maîtrise pratique.

## 6. Corrections pédagogiques à apporter

- **Raisonnement :** réviser « Faire réfléchir le modèle » dans `sources/m3.js`. Le conseil systématique de demander un raisonnement étape par étape est trop général. Enseigner objectif clair, résultat vérifiable, calcul délégué à un outil lorsque nécessaire et justification concise. Les techniques se comparent sur la tâche ; une explication visible n’est pas une preuve du raisonnement interne. [Recommandations OpenAI](https://developers.openai.com/api/docs/guides/reasoning-best-practices).
- **Few-shot :** l’exemple de classification du module 3 admet deux étiquettes possibles pour la même entrée. Définir d’abord une règle de décision pour rendre l’attendu évaluable.
- **Rôle :** préciser qu’un rôle oriente le comportement mais ne donne ni expertise garantie, ni accès aux données, ni autorisation d’action.
- **Instructions et permissions :** un texte demandant de ne pas envoyer un message ne remplace pas une restriction d’outil ou un contrôle de validation. Tester les deux niveaux.
- **Balises et injections :** les délimiteurs améliorent la lisibilité ; ils ne constituent pas une frontière de sécurité fiable.
- **Formats structurés :** distinguer JSON syntaxiquement valide, respect du schéma et exactitude des valeurs. Un format conforme peut contenir des informations fausses.
- **Contexte et mémoire :** distinguer absence d’état d’un appel modèle, historique renvoyé et fonctions de mémoire du produit. Leurs comportements ne sont pas interchangeables.
- **Interopérabilité :** expliquer MCP et les skills sans promettre que chaque client supporte toutes les capacités ni qu’une installation octroie les droits requis.
- **Exemples techniques :** identifier clairement schémas, pseudocode et exemples exécutables ; vérifier ces derniers dans l’environnement annoncé.
- **Choix d’architecture :** conserver la distinction workflow/agent et le principe de choisir la solution la plus simple adaptée au besoin. [Référence Anthropic](https://www.anthropic.com/research/building-effective-agents), dont les principes d’architecture restent utiles malgré l’évolution des outils.

## 7. Évolutions du site

### Priorité 0 — Faire correspondre la promesse et la pratique

- Mettre à jour titre, introduction, métadonnées et attestation avec le nouveau périmètre.
- Afficher pour chaque module objectif observable, prérequis, durée et livrable.
- Remplacer « Aucun exercice à faire seul » par une progression exemple expliqué, exercice guidé, défi autonome et correction.
- Ajouter les ateliers de skills et une rubrique projets.
- Distinguer états « consulté », « pratiqué » et « évalué », en précisant qui a validé chaque état.

### Priorité 1 — Faciliter la construction

- Proposer des fichiers téléchargeables : briefs, tableaux de tests, exemples de `SKILL.md`, corpus fictifs et modèles de livraison.
- Ajouter un atelier de prompt : variables, versions, sorties collées ou importées et grille de comparaison. L’appel au modèle n’a pas besoin d’être intégré au site au départ.
- Ajouter un assistant de création de skill : nom, description, périmètre, consignes et ressources, avec export et contrôles de structure. Préciser qu’un fichier structurellement valide reste à tester dans le produit cible.
- Proposer un canevas de conception d’agent : mission, sources, skills, outils, droits, arrêt et critères de réussite. Ce canevas est une fiche de conception ; un export générique ne constitue pas à lui seul un agent exécutable.
- Fournir un guide pas à pas pour une plateforme de référence compatible skills et un constructeur de workflows. Vérifier leurs fonctions, tarifs et conditions d’accès avant de figer les tutoriels ; proposer une alternative si une fonction exige un abonnement.

### Priorité 2 — Améliorer le suivi et la maintenance

- Prévoir export/import de progression et téléchargement standard de l’attestation ; les mécanismes actuels de compte et de téléchargement dépendent de Claude.
- Versionner les compétences et prévoir la migration de la progression : les identifiants actuels reposent sur les numéros de modules/leçons, qui changeraient avec le remaniement.
- Dater les tutoriels, indiquer l’environnement testé et maintenir des liens vers les documentations officielles.
- Si un accès direct aux modèles est ajouté, concevoir la protection des clés et les limites de dépenses ; ne pas intégrer une clé fournisseur partagée dans le HTML.

## 8. Ordre de réalisation recommandé

| Lot | Contenu | Critère de fin |
| --- | --- | --- |
| A — Repositionner | Nouvelle promesse, objectifs de sortie, cartographie des anciens contenus et corrections pédagogiques | Le programme décrit clairement les productions attendues |
| B — Prouver la méthode | Modules prompts/évaluations et premier atelier de skill, avec fichiers et correction | Un débutant peut créer et tester sa première skill |
| C — Construire le parcours | Skills avancées, connaissances, outils, agent et workflow guidés | L’ensemble du scénario se réalise dans les outils de référence |
| D — Valider l’autonomie | Projet final, grille de revue, portfolio et progression adaptée | L’apprenant réussit un cas nouveau et explique les échecs |
| E — Piloter et ajuster | Tester avec quelques débutants, observer blocages et temps réels | Les corrections reposent sur des usages constatés |

Ne pas commencer par développer un environnement complet d’exécution dans le site. Les premiers ateliers peuvent utiliser des fichiers exportables et les outils externes retenus, ce qui permet de tester le contenu pédagogique rapidement.

## 9. Options après le tronc commun

- **API et scripts utiles :** comprendre un appel, lire du JSON, utiliser un secret et adapter un petit script.
- **Skills techniques :** ajouter un script testé lorsqu’il améliore réellement la précision ou la répétabilité.
- **Connecteurs personnalisés :** construire un petit serveur MCP ou intégrer une API métier.
- **Agents avancés :** mémoire persistante, reprise, orchestration et comparaison mono-agent/multi-agent.
- **Mise en service en entreprise :** gouvernance, sécurité, supervision et transmission aux équipes techniques.

Le socle Python complet, l’entraînement de modèles, Kubernetes et les infrastructures cloud avancées ne sont pas des prérequis du parcours principal. Ils restent pertinents pour une évolution ultérieure vers le développement ou l’ingénierie des systèmes d’IA.

## Sources de conception

- Audit local : `sources/m1.js` à `sources/m8.js`, `sources/app.js`, `sources/build.py` et `LISEZMOI.md`.
- [Agent Skills — Présentation](https://agentskills.io/home) et [spécification](https://agentskills.io/specification) : définition, structure et chargement.
- [OpenAI — Reasoning best practices](https://developers.openai.com/api/docs/guides/reasoning-best-practices) : adaptation des consignes aux modèles de raisonnement.
- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents) : distinction workflows/agents et choix de complexité.
- Guide local de conception des skills : `C:/Users/ohsoc/.codex/skills/.system/skill-creator/SKILL.md`, consulté pour la précision du périmètre, les ressources et le chargement progressif.

Les durées, projets, critères de validation et priorités de réalisation sont des propositions pédagogiques ; ils ne sont pas des exigences normatives de ces sources.
