# Faire évoluer Formation IA vers un parcours AI Engineer

Audit du 17 décembre 2026. Périmètre : contenu et fonctionnement examinés dans les sources locales du site ; comparaison qualitative avec huit offres consultées sur le Web. Marché de référence : France, avec une offre internationale en complément. Il ne s'agit pas d'une étude statistique représentative. Une annonce accessible ne garantit pas que le recrutement soit encore ouvert au moment d'une candidature.

## 1. Diagnostic

Le site comporte huit modules et 57 leçons. Il fournit une introduction structurée aux applications d'IA générative : bases de l'IA, LLM, prompts, API, RAG, agents, évaluation et déploiement en entreprise.

Ses points forts sont la progressivité, les analogies, les schémas, le glossaire et les aide-mémoires. Le contenu dépasse déjà le simple prompt engineering : recherche hybride, reranking, métadonnées et droits d'accès, MCP, mémoire des agents, calibration des juges LLM, régression, observabilité et sécurité sont présents.

Le principal manque est le passage de la compréhension à la réalisation autonome. L'accueil précise : « Aucun exercice à faire seul ». Une leçon est validée par le bouton « J'ai compris, suivant ». Le certificat dépend d'un QCM réussi à 80 %. Ces mécanismes mesurent surtout la lecture et les connaissances déclaratives ; ils n'apportent pas de preuve de capacité à développer une application.

Recommandation : conserver ce socle et le transformer en premier niveau d'un parcours **AI Engineer — applications LLM et agents**. Ajouter un socle logiciel, des TP exécutables, des projets évalués et une pratique du déploiement. Proposer ensuite une spécialisation ML engineering pour les métiers qui demandent entraînement, PyTorch et MLOps.

## 2. Ce que montrent les offres

Les attentes ci-dessous proviennent des annonces. Les choix pédagogiques et les volumes horaires des sections suivantes sont mes recommandations.

| Offre consultée | Niveau ou positionnement | Attentes utiles pour le parcours |
| --- | --- | --- |
| [Dataiku — Associate GenAI Engineer](https://job-boards.greenhouse.io/dataiku/jobs/6271322004) | Début de carrière ; Paris/Londres | Python, SQL, bases HTML/CSS/JavaScript, préparation des données, composants IA testés, outils d'agents, documentation et revues de code. PyTorch/TensorFlow constituent un plus, pas une obligation. |
| [ASI — AI Engineer, IA générative](https://www.welcometothejungle.com/fr/companies/asi/jobs/ai-engineer-ia-generative_lyon) | Expérience en développement logiciel | Python maintenable et testé, API LLM, RAG, agents, GitLab CI/CD, Docker, cloud, SQL/NoSQL, coûts et confidentialité. |
| [Pyl.tech — AI Engineer, Google Cloud](https://www.welcometothejungle.com/fr/companies/pyl-tech/jobs/ingenieur-ia-generative-vertex-ai_paris) | Au moins trois ans de développement | Agents et RAG intégrés au SI, déploiement cloud, Terraform, IAM, CI/CD, évaluations et observabilité ; français et anglais technique. |
| [SII — Ingénieur IA Python LLM RAG](https://www.welcometothejungle.com/fr/companies/sii/jobs/ingenieur-ia-python-llm-rag-f-h_lille) | Expérience significative en Python | Préparation des données, embeddings, bases vectorielles, intégration applicative, déploiement et exploitation sur site ; Kubernetes est un atout. |
| [Wivoo — Data Scientist / AI Engineer](https://www.welcometothejungle.com/en/companies/wivoo/jobs/data-scientist-ai-engineer_paris) | Profil confirmé à senior | FastAPI, programmation asynchrone, Git, Docker, CI/CD, SQL, cloud, arbitrage qualité/coût/latence, système utilisé en production et compréhension métier. |
| [OpenAI — Applied AI Engineer, Digital Natives, Paris](https://openai.com/careers/applied-ai-engineer-digital-natives-paris-france/) | Expérience démontrée de systèmes en entreprise | Python, architecture, évaluations, intégrations, diagnostic des échecs, sécurité, fiabilité et résultats métier mesurables. |
| [Novartis — AI Engineer, REQ-10093342](https://jobapi.novartis.com.cn/node/708596/printable/pdf) | Senior, Hyderabad ; annonce datée du 24 novembre 2026 | RAG complet, agents avec état, clients/serveurs MCP, REST et autorisations, AWS, évaluations, observabilité et génie logiciel. Complément international, pas référence de niveau junior. |
| [eXalt — Machine Learning Engineer, ML, Python & MLOps](https://www.welcometothejungle.com/fr/companies/exalt/jobs/machine-learning-engineer-ml-python-mlops_bordeaux_EXALT_GdwPY1J) | Au moins trois ans d'expérience | Entraînement, scikit-learn/PyTorch/TensorFlow, pipelines, Linux, tests et production ; MLflow, Docker, Kubernetes et infrastructure as code parmi les compétences appréciées. |

Lecture de cet échantillon : l'ingénierie logicielle et la livraison de systèmes utilisables constituent le fil conducteur. Les frameworks et les fournisseurs varient. Il faut distinguer les attentes junior de la maîtrise opérationnelle demandée aux profils expérimentés.

## 3. Écarts et priorités

P0 : nécessaire pour que la promesse professionnelle soit crédible. P1 : consolide l'autonomie. P2 : spécialisation.

| Compétence | État observé dans le site | Évolution proposée | Priorité |
| --- | --- | --- | --- |
| Python et environnement de développement | Extraits commentés, sans parcours de programmation | Installation, terminal, environnements, dépendances, fonctions, types, exceptions, modules, async et débogage | P0 |
| Qualité logicielle | Évaluations IA expliquées ; pas de parcours complet de développement testé | Git, branches, pull requests, tests unitaires et d'intégration, mocks d'API, lint et CI | P0 |
| Backend et bases de données | Appeler une API LLM est expliqué | Construire sa propre API avec FastAPI, validation Pydantic, PostgreSQL, authentification et migrations | P0 |
| Données | Chunking et métadonnées expliqués | Ingestion de fichiers réels, nettoyage, doublons, encodages, OCR, mise à jour et suppression d'index | P0 |
| RAG | Bonne couverture conceptuelle, dont hybride et reranking | TP complet avec base persistante, citations, contrôles d'accès et comparaison des stratégies | P0 |
| Agents et MCP | Outils, workflows et MCP expliqués | Agent exécutable, état persistant, reprise, idempotence, validation humaine ; serveur MCP testé | P1 |
| Évaluations | Un module dédié existe déjà | Dataset versionné, benchmark exécutable, séparation développement/test, calibration humaine et seuils en CI | P0 |
| Cloud et déploiement | Architecture et principes d'exploitation | Docker, pipeline de livraison, déploiement sur un cloud, secrets, quotas, retour arrière | P0 |
| Sécurité et observabilité | Concepts présents | TP d'isolation entre utilisateurs, permissions serveur, injection indirecte, traces expurgées et alertes | P0 |
| Fondamentaux ML et statistiques | Introduction générale | Baseline scikit-learn, séparation train/validation/test, fuite de données, précision/rappel/F1 et analyse d'erreurs | P1 |
| Interface et expérience utilisateur | Pas de parcours de construction d'une application utilisateur | Interface simple, streaming, erreurs, citations et feedback ; TypeScript en prolongement | P1 |
| Emploi et communication | Pas de parcours dédié identifié | Portfolio, README, démonstration, entretien technique, architecture et explication métier en français/anglais | P1 |
| Modèles ouverts et entraînement | Fine-tuning expliqué comme option | Inférence locale, mémoire GPU, quantification, LoRA et évaluation comparative | P2 |

## 4. Parcours pédagogique proposé

Base indicative : **500 heures**, avec une réserve pouvant porter l'ensemble vers 700 heures pour une personne sans expérience de programmation. Estimation de conception à valider avec des apprenants pilotes. À 12 h/semaine, 500 heures représentent environ 42 semaines, hors pauses. Le passage entre blocs dépend des livrables validés.

| Bloc | Volume indicatif | Contenu et réemploi | Preuve attendue |
| --- | ---: | --- | --- |
| 1. Python, terminal et Git | 60 h | Socle neuf : environnement, scripts, fonctions, fichiers, types, erreurs, débogage, Git | Un outil en ligne de commande qui nettoie et classe des fichiers, avec tests et README |
| 2. Backend, SQL et qualité | 60 h | FastAPI, Pydantic, PostgreSQL, HTTP, auth, async, pytest et CI | Une API métier persistante, testée et documentée |
| 3. Données et ML utile | 40 h | pandas, qualité des données, statistiques essentielles, baseline scikit-learn, métriques et fuites | Un classificateur de tickets comparé à une règle simple sur un jeu de test séparé |
| 4. LLM, prompts et API | 40 h | Réemploi des modules 1 à 4 ; sorties structurées, streaming, erreurs, coût, changement de fournisseur | Un extracteur structuré avec validation, gestion des erreurs et mesure du coût |
| 5. RAG complet | 60 h | Module 5 enrichi : ingestion, stockage, recherche hybride, reranking, mises à jour et droits | Un assistant documentaire avec citations et rapport d'évaluation de la recherche |
| 6. Agents et intégrations | 50 h | Module 6 enrichi : boucle simple puis framework, état, reprise, budgets, outils et MCP | Un agent de support qui consulte une base et prépare une action soumise à validation |
| 7. Évaluation et sécurité appliquées | 50 h | Module 7 et sécurité du module 8 ; datasets, juges, régression, tests adversariaux et permissions | Un benchmark reproductible ; une régression ou une fuite entre utilisateurs bloque la CI |
| 8. Déploiement et exploitation | 60 h | Module 8 enrichi : Docker, un cloud, secrets, livraison, traces, charge, quotas, incidents et rollback | Une application déployée avec tableau de bord, budget et procédure de retour arrière |
| 9. Projet autonome et recrutement | 80 h | Besoin métier, interface simple, architecture, documentation, démonstration et entretien | Un dépôt reproductible, une démo et une soutenance sur les choix, mesures et limites |

La sécurité et les tests commencent dès les premiers blocs ; le bloc 7 les approfondit. Prévoir environ deux tiers du temps pour coder, diagnostiquer et améliorer.

Choix de stack pédagogique proposé : Python, FastAPI, Pydantic, pytest, PostgreSQL avec pgvector, Docker et GitHub Actions. Un seul cloud pour commencer, choisi selon la cible d'emploi ; Azure ou GCP sont deux possibilités visibles dans les offres étudiées. Apprendre d'abord les mécanismes avec les SDK, puis un framework d'agents tel que LangGraph. Ces choix simplifient l'enseignement ; les annonces n'imposent pas cette combinaison exacte.

## 5. Trois projets de portfolio

### Projet A — Extraction documentaire

Transformer des courriels et pièces jointes de démonstration en données structurées. Fournir un schéma validé, des tests, une gestion des erreurs et une comparaison de modèles sur qualité/coût/latence. Produire un README permettant de lancer le projet depuis un nouveau poste.

### Projet B — Assistant documentaire avec droits d'accès

Indexer un corpus comportant doublons, versions et documents réservés. Comparer recherche lexicale, vectorielle et hybride, puis l'apport du reranking. Mesurer rappel de recherche, exactitude des citations et qualité des réponses. Tester le refus en l'absence de source et l'absence de fuite entre utilisateurs.

### Projet C — Agent métier déployé

Consulter une base métier via des outils, préparer une modification et demander une validation humaine avant son exécution. Ajouter persistance, reprise après échec, budget d'exécution, traces et déploiement. Justifier ce que l'agent apporte par rapport à un workflow déterministe.

Les projets A et B peuvent être guidés. Le projet final doit modifier le domaine ou les contraintes pour vérifier le transfert des acquis. Chaque projet comprend dépôt, démonstration et analyse des échecs ; une capture d'écran seule ne suffit pas.

## 6. Évolutions du site

1. **Diagnostic d'entrée.** Tester les bases de programmation et proposer une entrée débutant ou développeur. Afficher prérequis, durée estimée et livrable de chaque bloc.
2. **Progression par compétences.** Distinguer « lu », « entraîné » et « validé ». Conserver la progression de lecture existante, mais conditionner la validation professionnelle à des preuves pratiques.
3. **TP à trois niveaux.** Exemple résolu, exercice avec indices, défi autonome. Fournir fichiers de départ, données de démonstration, commandes Windows/macOS/Linux, critères de réussite et correction expliquée.
4. **Dépôts exécutables.** Proposer un dépôt ou une archive par projet, dépendances fixées, `.env.example`, faux clients API pour travailler sans frais et tests de bon fonctionnement des exemples.
5. **Certification en deux étapes.** Garder le QCM comme attestation de connaissances. Ajouter une évaluation pratique distincte : projet, revue du code et soutenance. Publier les critères sans suggérer une reconnaissance externe non obtenue.
6. **Portfolio et recrutement.** Checklist de dépôt, modèle de README, compte rendu de benchmark, exercice de débogage, étude d'architecture et présentation métier de cinq minutes, dont une partie en anglais.
7. **Fonctionnement autonome.** Le README et le code montrent que la synchronisation par compte et le téléchargement actuel du certificat dépendent de Claude. Ajouter un export/import de progression et un téléchargement standard ; proposer la synchronisation par compte selon le mode d'hébergement retenu.
8. **Maintenance des contenus.** Dater les chapitres, lier les documentations officielles, préciser les versions testées, rendre les identifiants de modèles configurables et retester les projets lors des changements de SDK.

Une plateforme d'exécution dans le navigateur pourra venir ensuite. Des dépôts locaux fiables suffisent pour lancer les TP. Si du code utilisateur est exécuté sur serveur, il faudra concevoir son isolation et ses limites de ressources.

Grille proposée pour le projet final : fonctionnement et besoin métier 25 %, qualité logicielle 20 %, évaluation et analyse d'erreurs 20 %, sécurité et robustesse 15 %, déploiement et exploitation 10 %, documentation et explication 10 %. Les contrôles critiques de secrets et d'isolation des données sont obligatoires, indépendamment de la moyenne.

## 7. Ordre de réalisation du site

| Lot | À livrer | Condition de passage |
| --- | --- | --- |
| P0-A — Clarifier et instrumenter | Positionnement du parcours, diagnostic, fiches de compétences, distinction lecture/pratique, premier dépôt de TP | Un apprenant comprend la cible et lance le premier exercice depuis un environnement neuf |
| P0-B — Construire le socle | Python, Git, tests, SQL, FastAPI et projet A ; réemploi des cours existants | L'apprenant produit une API testée sans suivre un copier-coller intégral |
| P0-C — Livrer une application IA | TP RAG, benchmark, sécurité, Docker et déploiement ; projet B | L'application est reproductible et ses résultats sont mesurés |
| P1 — Consolider le métier | Agent/MCP, reprise, observabilité, projet C, revue et préparation aux entretiens | L'apprenant diagnostique un incident et défend ses choix techniques |
| P2 — Étendre les débouchés | Parcours ML approfondi, modèles ouverts, fine-tuning, GPU, MLOps avancé | La demande des apprenants et des offres cibles justifie chaque spécialisation |

Le planning de développement de ces lots reste à chiffrer selon l'équipe, le niveau de rédaction attendu et la disponibilité des relecteurs. Les volumes du parcours mesurent le travail apprenant, pas le temps de création du site.

## 8. Cible et limites de la promesse

La cible initiale proposée est un poste junior de développement d'applications IA/GenAI, ou une montée en compétences pour un développeur. Les offres confirmées et senior servent à identifier la direction professionnelle, sans transformer leurs attentes en prérequis de sortie junior.

Le site ne peut pas remplacer les années d'expérience demandées par plusieurs annonces. Il peut fournir des bases solides et des preuves de réalisation pertinentes pour candidater. Évaluer sa réussite sur la capacité des apprenants à construire, expliquer et maintenir leurs projets, puis sur les retours des recruteurs et les résultats des candidatures.

Les spécialisations computer vision, entraînement distribué, CUDA, Kubernetes avancé et maîtrise simultanée de trois clouds ne sont pas prioritaires pour cette première cible. Un socle ML reste inclus pour apprendre à choisir entre règles, ML classique et LLM.
