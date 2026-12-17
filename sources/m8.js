M.push({id:'m8',titre:`Harness et déploiement en entreprise`,court:`Harness et entreprise`,
intro:`Un bon modèle ne suffit pas. En entreprise, il faut tout un dispositif autour : sécurité, suivi, coûts, règles, qualité. Ce dispositif s'appelle le harness. Ce module explique comment le concevoir et le mettre en place.`,
lecons:[
{t:`Qu'est-ce qu'un harness ?`,b:`
<p>En anglais, <i>harness</i> signifie « harnais » : l'équipement qui permet de diriger et d'exploiter la force d'un cheval. En IA, le <b>harness</b> est <b>tout ce qui entoure le modèle</b> pour le rendre utile, sûr et maîtrisé.</p>
${A(`Le modèle est un moteur puissant. Seul, il ne sert à rien et peut être dangereux. Le harness, c'est le reste de la voiture : volant, freins, tableau de bord, ceintures, GPS. C'est lui qui transforme le moteur en véhicule utilisable.`)}
${HARN}
<h3>Les deux sens du mot</h3>
${D([[`Harness d'agent`,`L'environnement d'exécution d'un modèle : message système, outils, gestion du contexte, boucle d'agent, permissions, garde-fous. Exemple : les assistants de code sont des harness construits autour d'un modèle.`],[`Harness d'évaluation`,`L'infrastructure qui lance automatiquement les evals : jeux de tests, notation, rapports, comparaison des versions (module 7). On parle aussi de <i>test harness</i>.`]],[`Sens`,`Description`])}
<p>Dans une entreprise, « mettre en place un harness » désigne souvent l'ensemble : une <b>plateforme IA commune</b> qui donne accès aux modèles de façon encadrée, et les outils pour mesurer et améliorer la qualité.</p>
${E(`<p>Deux équipes utilisent le même modèle.</p><ul><li><b>Équipe A</b> : chaque développeur appelle l'API avec sa propre clé, sans journal, sans test. Personne ne sait combien cela coûte, ni quelles données partent chez le fournisseur.</li><li><b>Équipe B</b> : tous les appels passent par une plateforme commune qui enregistre les coûts, filtre les données personnelles, applique des quotas et lance les evals avant chaque mise en production.</li></ul><p>À modèle identique, seule l'équipe B peut déployer à grande échelle en confiance.</p>`)}
${K(`Le harness est tout ce qui entoure le modèle : instructions, outils, contexte, garde-fous, suivi et évaluation. C'est lui qui rend un modèle exploitable en entreprise.`)}`},

{t:`L'architecture type`,b:`
<p>Voici l'architecture typique d'une plateforme IA d'entreprise. Chaque bloc correspond à une leçon de cette formation.</p>
${ARCH}
${D([[`Applications`,`Assistant interne, chatbot client, outil d'analyse. Elles n'appellent jamais les modèles directement.`],[`Passerelle IA (<i>AI gateway</i>)`,`Point d'entrée unique vers les modèles. Elle gère les clés, l'authentification, les quotas, le routage entre modèles et fournisseurs, le cache, et enregistre chaque appel.`],[`Garde-fous`,`Contrôles sur ce qui entre et ce qui sort (leçon suivante).`],[`Modèles`,`Un ou plusieurs fournisseurs, éventuellement un modèle installé en interne.`],[`Connaissances et outils`,`Bases RAG, serveurs MCP, API internes.`],[`Observabilité`,`Journaux, traces, tableaux de bord, alertes.`],[`Evals`,`Jeux de tests et notation, lancés automatiquement.`]],[`Bloc`,`Rôle`])}
${A(`La passerelle IA, c'est l'accueil d'un immeuble de bureaux. Tout le monde passe par là : on vérifie les badges, on note les entrées, on oriente vers le bon étage. Personne n'entre par la fenêtre.`)}
<h3>Pourquoi une passerelle unique ?</h3>
<ul><li><b>Sécurité</b> : les clés des fournisseurs sont stockées à un seul endroit, jamais dans les applications.</li><li><b>Visibilité</b> : on sait qui consomme quoi, et combien.</li><li><b>Indépendance</b> : changer de fournisseur ou de modèle se fait à un seul endroit.</li><li><b>Cohérence</b> : les mêmes règles s'appliquent à toutes les applications.</li></ul>
${K(`Une plateforme IA fait passer toutes les applications par une passerelle unique, entourée de garde-fous, de sources de connaissances, d'outils, d'observabilité et d'evals.`)}`},

{t:`Les garde-fous`,b:`
<p>Les <b>garde-fous</b> (<i>guardrails</i>) sont des contrôles automatiques placés avant et après le modèle pour bloquer ou corriger les situations indésirables.</p>
${F([`Entrée utilisateur`,`Garde-fous d'entrée`,`Modèle`,`Garde-fous de sortie`,`Réponse`])}
${A(`Dans un aéroport, il y a un contrôle à l'embarquement (ce qui entre dans l'avion) et un contrôle à l'arrivée (ce qui sort). Les garde-fous font de même autour du modèle.`)}
${D([[`Entrée`,`Détection des données personnelles (nom, téléphone, numéro de carte) et masquage avant envoi au modèle.`],[`Entrée`,`Détection des tentatives d'injection de prompt.`],[`Entrée`,`Vérification que la demande entre dans le périmètre de l'application.`],[`Sortie`,`Validation du format (JSON valide, champs obligatoires présents).`],[`Sortie`,`Vérification de fidélité : la réponse s'appuie-t-elle sur les sources ?`],[`Sortie`,`Filtrage des contenus interdits : promesses commerciales, propos inappropriés, informations confidentielles.`],[`Action`,`Validation humaine obligatoire avant une action sensible (remboursement, envoi au client).`]],[`Moment`,`Exemple de garde-fou`])}
${N(`Données personnelles (PII)`,`Toute information qui identifie une personne : nom, adresse, téléphone, e-mail, numéro de document. En anglais : <i>Personally Identifiable Information</i>.`)}
${E(`<p>Un client écrit : « Je suis Jeanne Dupuis, ma carte 1234 5678 9012 3456 a été débitée deux fois. »</p><ol><li><b>Garde-fou d'entrée</b> : le numéro de carte est détecté et remplacé par [CARTE_MASQUÉE] avant l'envoi au modèle.</li><li><b>Modèle</b> : rédige une réponse d'excuse et propose une vérification.</li><li><b>Garde-fou de sortie</b> : détecte la phrase « nous vous remboursons immédiatement », interdite sans validation. La réponse est bloquée et transmise à un conseiller humain.</li></ol><p class="note">Nom et numéro fictifs.</p>`)}
<h3>Humain dans la boucle</h3>
<p>Le principe du <b>human-in-the-loop</b> (humain dans la boucle) : pour les décisions à fort enjeu, l'IA prépare et un humain valide. C'est souvent la meilleure façon de démarrer, avant d'automatiser progressivement les cas les plus sûrs.</p>
${K(`Les garde-fous contrôlent l'entrée (données personnelles, injection, périmètre), la sortie (format, fidélité, contenus interdits) et les actions (validation humaine).`)}`},

{t:`Sécurité et confidentialité`,b:`
<p>Déployer l'IA, c'est faire circuler des données de l'entreprise et de ses clients vers des modèles. Cela demande une approche rigoureuse.</p>
<h3>Les questions à poser à un fournisseur</h3>
<ul><li>Mes données sont-elles utilisées pour entraîner ses modèles ?</li><li>Combien de temps sont-elles conservées ?</li><li>Où sont-elles traitées (dans quel pays, quelle région) ?</li><li>Quelles certifications de sécurité le fournisseur possède-t-il ?</li></ul>
<p>Les offres pour entreprises proposent en général des garanties contractuelles sur ces points. Lisez-les avec votre service juridique et votre responsable sécurité.</p>
<h3>Le cadre réglementaire</h3>
<p>En Europe, le <b>RGPD</b> (Règlement général sur la protection des données) s'applique dès que des données personnelles sont traitées par l'IA : base légale, minimisation, information des personnes, sécurité.</p>
<p>Le <b>règlement européen sur l'IA</b> (<i>AI Act</i>), entré en vigueur en 2024, s'applique progressivement. Il classe les usages selon leur niveau de risque et impose des obligations croissantes, notamment de transparence. Vérifiez avec votre service juridique les obligations qui s'appliquent à vos cas d'usage.</p>
<h3>Les risques techniques et leurs parades</h3>
${D([[`Fuite de clé API`,`Clés stockées dans un coffre-fort de secrets, accès par la passerelle uniquement, rotation régulière.`],[`Fuite de données dans les prompts`,`Masquage des données personnelles, classification des données autorisées par application.`],[`Injection de prompt indirecte`,`Séparation données / instructions, outils aux droits minimaux, validation humaine des actions.`],[`Accès non autorisé via le RAG`,`Filtrer les documents selon les droits de l'utilisateur avant la recherche.`],[`Agent trop puissant`,`Moindre privilège, limites d'actions, environnement isolé pour l'exécution de code.`]],[`Risque`,`Parade`])}
${E(`<p>Un assistant RAG interne indexe tous les documents de l'entreprise, y compris les fiches de paie. Un employé demande « Quel est le salaire de mon manager ? », et l'assistant trouve la réponse.</p><p>Parade : chaque chunk porte en métadonnée les droits d'accès du document d'origine, et la recherche ne porte que sur les documents que l'utilisateur a le droit de lire.</p>`,`Le piège classique`)}
${K(`Vérifiez les engagements des fournisseurs sur vos données, respectez le RGPD et suivez l'AI Act avec votre service juridique. Protégez les clés, masquez les données personnelles, respectez les droits d'accès et limitez les pouvoirs des agents.`)}`},

{t:`Observabilité et suivi`,b:`
<p>L'<b>observabilité</b> est la capacité à comprendre ce qui se passe dans une application en production : qui l'utilise, ce qu'elle fait, ce que cela coûte, où elle échoue.</p>
${N(`Journal (log)`,`L'enregistrement d'un événement : un appel au modèle, avec son prompt, sa réponse, sa durée, ses tokens.`)}
${N(`Trace`,`Le parcours complet d'une demande à travers toutes ses étapes : recherche RAG, appels au modèle, outils utilisés. Indispensable pour comprendre un agent.`)}
${A(`La boîte noire d'un avion enregistre tout le vol. Après un incident, on peut reconstituer exactement ce qui s'est passé. Les traces sont la boîte noire de votre application IA.`)}
${E(`<p>Trace d'une demande client :</p>
${TRACE}
<p>On voit immédiatement que l'essentiel du temps vient de la génération, et qu'un outil a échoué puis réussi.</p>`)}
<h3>Le tableau de bord essentiel</h3>
${D([[`Usage`,`Nombre de requêtes, utilisateurs actifs, par application.`],[`Coût`,`Par jour, par application, par équipe, par requête.`],[`Performance`,`Latence médiane et des cas les plus lents, taux d'erreurs.`],[`Qualité`,`Score des evals en production, retours « utile / pas utile », taux d'escalade vers un humain.`],[`Sécurité`,`Garde-fous déclenchés, tentatives d'injection détectées.`]],[`Famille`,`Indicateurs`])}
<h3>Les alertes</h3>
<p>On définit des seuils qui déclenchent une alerte : coût journalier en hausse de 50 %, taux d'erreurs au-dessus de 5 %, chute des retours positifs.</p>
<p>Attention : les journaux contiennent des prompts, donc potentiellement des données personnelles. Ils doivent être protégés, avec une durée de conservation limitée.</p>
${K(`L'observabilité repose sur des journaux, des traces et un tableau de bord (usage, coût, performance, qualité, sécurité), avec des alertes sur seuils. Les journaux doivent eux-mêmes être protégés.`)}`},

{t:`Maîtriser les coûts à l'échelle`,b:`
<p>Un prototype coûte quelques euros. Le même usage étendu à des milliers d'utilisateurs peut coûter des dizaines de milliers d'euros par mois. Le harness doit rendre les coûts visibles et maîtrisés.</p>
${D([[`Attribution`,`Chaque appel est rattaché à une application et une équipe. On sait qui dépense quoi.`],[`Budgets et quotas`,`Plafond de dépense par équipe ou par application, avec alerte à 80 %.`],[`Routage de modèles`,`Petit modèle pour les tâches simples, grand modèle pour les tâches complexes (module 4).`],[`Cache`,`Mise en cache des prompts répétitifs ; éventuellement des réponses à des questions identiques.`],[`Traitement par lots`,`Les traitements non urgents sont regroupés et envoyés à prix réduit.`],[`Optimisation des prompts`,`Supprimer le superflu, limiter les documents envoyés, limiter la longueur des réponses.`]],[`Levier`,`Principe`])}
${E(`<p>Un groupe hôtelier analyse chaque nuit 30 000 avis clients avec un grand modèle.</p><ol><li><b>Routage</b> : un petit modèle traite 80 % des avis (simples). Le grand modèle ne traite que les 20 % complexes.</li><li><b>Lots</b> : le traitement étant nocturne, il passe en mode batch à prix réduit.</li><li><b>Prompt</b> : les consignes passent de 2 000 à 800 tokens, sans perte de qualité aux evals.</li></ol><p>Chaque levier réduit la facture ; combinés, ils peuvent la diviser plusieurs fois. Les evals vérifient à chaque étape que la qualité tient.</p>`)}
${N(`Coût par tâche réussie`,`Le bon indicateur : non pas le coût par appel, mais le coût total divisé par le nombre de tâches réellement réussies. Un modèle moins cher qui échoue souvent peut revenir plus cher.`)}
${K(`Attribuez chaque coût à une équipe, fixez des budgets, routez vers le bon modèle, utilisez cache et lots, et suivez le coût par tâche réussie.`)}`},

{t:`Gouvernance et adoption`,b:`
<p>La technique ne suffit pas. Pour que l'IA crée de la valeur, l'entreprise doit organiser son usage : c'est la <b>gouvernance</b>.</p>
<h3>Les éléments d'une gouvernance IA</h3>
${D([[`Politique d'usage`,`Règles claires : outils autorisés, données interdites, vérification humaine obligatoire pour certains contenus.`],[`Catalogue des cas d'usage`,`Inventaire des projets IA : objectif, responsable, données utilisées, niveau de risque, statut. Il évite les doublons.`],[`Processus de validation`,`Avant production : revue sécurité, juridique et qualité, proportionnée au risque.`],[`Responsables`,`Pour chaque application, un responsable métier et un responsable technique.`],[`Formation`,`Former chaque profil : utilisateurs, développeurs, managers.`]],[`Élément`,`Contenu`])}
<h3>Choisir les premiers cas d'usage</h3>
${MATRIX}
${E(`<ul><li><b>Résumer les tickets internes</b> : valeur moyenne, risque faible → bon premier projet.</li><li><b>Pré-rédiger les réponses aux avis clients, avec validation humaine</b> : valeur élevée, risque modéré → priorité.</li><li><b>Modifier automatiquement les tarifs</b> : valeur élevée, risque élevé → plus tard, après expérience.</li></ul>`,`Exemples de positionnement`)}
<h3>Mesurer la valeur</h3>
<p>Définissez avant le projet un indicateur métier : temps de traitement d'une demande, satisfaction client, taux de résolution au premier contact. Mesurez-le avant et après. Sans cela, impossible de savoir si le projet en valait la peine.</p>
${A(`Introduire l'IA dans une entreprise, c'est comme introduire un nouvel outil dans un atelier : il faut des règles de sécurité, une formation, choisir les premiers chantiers, et vérifier que le travail est meilleur qu'avant.`)}
${K(`La gouvernance repose sur une politique d'usage, un catalogue de cas d'usage, une validation proportionnée au risque, des responsables et la formation. Commencez par des cas à forte valeur et faible risque, et mesurez la valeur.`)}`},

{t:`Feuille de route : de l'idée à la production`,b:`
<p>Cette dernière leçon assemble tout ce que vous avez appris en une démarche complète, illustrée par un exemple suivi de bout en bout.</p>
<p><b>Le projet :</b> un groupe de 50 hôtels veut un assistant qui pré-rédige les réponses aux mails des clients. <span class="note">Exemple fictif.</span></p>
${ROAD}
<h3>Étape 1 : cadrer</h3>
<p>Objectif : réduire le temps de réponse aux mails de 24 h à 4 h. Indicateur : délai moyen de réponse. Périmètre : questions pratiques et réservations ; les réclamations restent traitées par un humain.</p>
<h3>Étape 2 : prototyper</h3>
<p>Un prompt système (module 3) et un RAG sur les conditions générales et les fiches hôtels (module 5). Test « au ressenti » sur 10 mails pour vérifier la faisabilité.</p>
<h3>Étape 3 : évaluer</h3>
<p>Un jeu de 150 mails réels anonymisés, avec des critères : fidélité, complétude, ton, absence de promesse (module 7). Premier score : 78 %. Après trois cycles d'amélioration du prompt et du découpage : 93 %.</p>
<h3>Étape 4 : sécuriser</h3>
<p>Passage par la passerelle IA, masquage des données de paiement, filtre de sortie contre les promesses de remboursement, droits du RAG limités à l'hôtel concerné (module 8).</p>
<h3>Étape 5 : piloter</h3>
<p>Déploiement dans 3 hôtels. L'assistant <b>pré-rédige</b>, le réceptionniste relit, corrige et envoie (humain dans la boucle). Chaque correction est enregistrée.</p>
<h3>Étape 6 : déployer</h3>
<p>Le délai moyen passe de 24 h à 3 h dans les hôtels pilotes. Les corrections humaines ont enrichi le jeu de tests de 60 cas. Extension aux 50 hôtels, avec tableau de bord et alertes.</p>
<h3>Étape 7 : améliorer en continu</h3>
<p>Chaque mois : analyse des corrections, ajout des cas au jeu de tests, amélioration, evals, mise en production si les seuils sont respectés. Quand un nouveau modèle sort, il est testé sur le jeu complet avant toute décision.</p>
${K(`Une démarche en sept étapes : cadrer, prototyper, évaluer, sécuriser, piloter avec un humain dans la boucle, déployer, améliorer en continu. Les evals et le suivi relient toutes les étapes.`)}`}
],
memo:[[`Harness`,`Tout ce qui entoure le modèle pour le rendre utile, sûr et maîtrisé.`],[`Harness d'agent`,`Environnement d'exécution : consignes, outils, contexte, permissions.`],[`Harness d'évaluation`,`Infrastructure qui lance les evals automatiquement.`],[`Passerelle IA`,`Point d'entrée unique vers les modèles : clés, quotas, routage, journaux.`],[`Garde-fous`,`Contrôles automatiques avant et après le modèle.`],[`PII`,`Données personnelles identifiantes.`],[`Human-in-the-loop`,`Un humain valide les décisions à fort enjeu.`],[`RGPD`,`Règlement européen sur la protection des données personnelles.`],[`AI Act`,`Règlement européen sur l'IA, appliqué progressivement selon le niveau de risque.`],[`Observabilité`,`Capacité à comprendre ce que fait l'application en production.`],[`Trace`,`Parcours complet d'une demande à travers ses étapes.`],[`Quota`,`Plafond d'usage ou de dépense.`],[`Coût par tâche réussie`,`Coût total / nombre de tâches réussies.`],[`Gouvernance`,`Règles, rôles et processus qui encadrent l'usage de l'IA.`],[`Catalogue de cas d'usage`,`Inventaire des projets IA de l'entreprise.`]]
});
