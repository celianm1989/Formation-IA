M.push({id:'m6',titre:`Agents et outils`,court:`Agents et outils`,
intro:`Jusqu'ici, le modèle se contentait de répondre. Dans ce module, il agit : il consulte des systèmes, lance des recherches, enchaîne des étapes. C'est le monde des outils et des agents.`,
lecons:[
{t:`Qu'est-ce qu'un outil ?`,b:`
<p>Un LLM seul ne peut que produire du texte. Il ne peut ni consulter un planning, ni envoyer un mail, ni faire un calcul fiable. Pour cela, on lui donne des <b>outils</b>.</p>
${N(`Outil (tool)`,`Une fonction de votre programme que le modèle peut demander d'utiliser : consulter les disponibilités, chercher dans une base, calculer un prix. On parle aussi de <i>tool use</i> ou de <i>function calling</i>.`)}
<p>Point essentiel : <b>le modèle n'exécute jamais l'outil lui-même</b>. Il demande à votre programme de le faire, avec des paramètres précis. C'est votre programme qui exécute et lui renvoie le résultat.</p>
${A(`Un directeur d'hôtel au téléphone avec un client. Il ne quitte pas son bureau. Il dit à son assistant : « Vérifie s'il reste une chambre double le 14 mars. » L'assistant consulte le planning et lui répond. Le directeur, c'est le modèle. L'assistant qui exécute, c'est votre programme.`)}
${E(`<p>Un client demande : « Avez-vous une chambre double libre le 14 mars ? »</p><ol><li>Le modèle comprend qu'il n'a pas l'information et qu'un outil « verifier_disponibilite » existe.</li><li>Il répond, non pas par du texte, mais par une demande : utiliser verifier_disponibilite avec date = 2027-03-14 et type = double.</li><li>Votre programme interroge le système de réservation : 3 chambres libres.</li><li>Il renvoie ce résultat au modèle.</li><li>Le modèle rédige : « Oui, il nous reste des chambres doubles le 14 mars. Souhaitez-vous réserver ? »</li></ol>`)}
${K(`Un outil est une fonction de votre programme que le modèle peut demander d'utiliser. Le modèle choisit l'outil et ses paramètres ; votre programme l'exécute et renvoie le résultat.`)}`},

{t:`Le fonctionnement technique des outils`,b:`
<p>Pour qu'un modèle puisse utiliser un outil, on le lui <b>décrit</b> dans la requête : son nom, ce qu'il fait, et les paramètres attendus.</p>
${C(`outils = [{
  "name": "verifier_disponibilite",
  "description": "Vérifie le nombre de chambres libres pour une date
                  et un type de chambre. À utiliser dès qu'un client
                  demande si une chambre est disponible.",
  "input_schema": {
    "type": "object",
    "properties": {
      "date": {"type": "string", "description": "Date au format AAAA-MM-JJ"},
      "type_chambre": {"type": "string", "enum": ["simple", "double", "suite"]}
    },
    "required": ["date", "type_chambre"]
  }
}]`)}
${D([[`name`,`Le nom de l'outil.`],[`description`,`Ce que fait l'outil et quand l'utiliser. C'est l'élément le plus important : le modèle décide grâce à elle.`],[`input_schema`,`La liste des paramètres, leur type et lesquels sont obligatoires. On parle de schéma JSON.`],[`enum`,`Une liste fermée de valeurs autorisées.`]],[`Champ`,`Rôle`])}
<h3>L'échange complet</h3>
${F([`1. Requête|question + description des outils`,`2. Le modèle répond|« utilise cet outil »`,`3. Votre programme|exécute l'outil`,`4. Nouvelle requête|+ résultat de l'outil`,`5. Réponse finale`])}
<p>À l'étape 2, la réponse du modèle ressemble à ceci :</p>
${C(`{
  "stop_reason": "tool_use",
  "content": [{
    "type": "tool_use",
    "id": "toolu_01A",
    "name": "verifier_disponibilite",
    "input": {"date": "2027-03-14", "type_chambre": "double"}
  }]
}`)}
<p>Le champ <b>stop_reason</b> vaut « tool_use » : le modèle s'est arrêté pour demander un outil. À l'étape 4, votre programme ajoute à la conversation un message contenant le résultat, relié à la demande par son identifiant :</p>
${C(`{"role": "user", "content": [{
  "type": "tool_result",
  "tool_use_id": "toolu_01A",
  "content": "3 chambres doubles disponibles"
}]}`)}
${K(`Un outil est décrit par un nom, une description et un schéma de paramètres. Le modèle répond par une demande d'outil ; le programme l'exécute et renvoie un résultat relié par un identifiant.`)}`},

{t:`Qu'est-ce qu'un agent ?`,b:`
<p>Un <b>agent</b> est un système où le modèle utilise des outils <b>en boucle</b>, en décidant lui-même des étapes, jusqu'à ce que la tâche soit terminée.</p>
${F([`Réfléchir|que faire ensuite ?`,`Agir|utiliser un outil`,`Observer|lire le résultat`],`La boucle d'un agent, répétée jusqu'au but`,1)}
${A(`Un stagiaire à qui l'on confie une mission : « Organise le séminaire de 20 personnes. » On ne lui donne pas toutes les étapes. Il cherche des salles, compare, vérifie les dates, pose une question si besoin, et revient avec une proposition. Il décide seul de l'ordre des actions.`)}
${E(`<p>Mission : « Trouve une date en mars où l'on peut loger un groupe de 15 personnes pendant 2 nuits, et prépare un devis. »</p>
<ol><li><b>Réfléchir</b> : je dois vérifier les disponibilités de mars.<br><b>Agir</b> : verifier_disponibilite(mars).<br><b>Observer</b> : du 10 au 12, 8 chambres libres ; du 17 au 19, 16 chambres libres.</li>
<li><b>Réfléchir</b> : seul le 17-19 convient. Je calcule le prix.<br><b>Agir</b> : calculer_tarif(15 personnes, 17-19 mars).<br><b>Observer</b> : 2 850 €.</li>
<li><b>Réfléchir</b> : j'ai tout. Je prépare le devis.<br><b>Agir</b> : creer_devis(…).<br><b>Observer</b> : devis n° 482 créé.</li>
<li><b>Fin</b> : « Le séjour est possible du 17 au 19 mars. Le devis n° 482 de 2 850 € est prêt. »</li></ol>
<p>Personne n'a programmé cet enchaînement : l'agent l'a décidé en fonction des résultats observés.</p>`)}
<h3>Agent ou workflow ?</h3>
${D([[`Workflow`,`Les étapes sont fixées à l'avance par le développeur. Le modèle exécute chaque étape.`,`Prévisible, facile à tester, moins cher.`],[`Agent`,`Le modèle décide lui-même des étapes.`,`Flexible face à l'imprévu, mais moins prévisible, plus coûteux, plus difficile à tester.`]],[`Type`,`Principe`,`Conséquences`])}
<p>Conseil important : <b>commencez par le plus simple</b>. Un appel unique bien conçu, ou un workflow, suffit souvent. Passez à un agent seulement quand les étapes ne peuvent pas être prévues.</p>
${K(`Un agent est un modèle qui utilise des outils en boucle (réfléchir, agir, observer) et choisit lui-même ses étapes. Préférez un workflow quand les étapes sont prévisibles.`)}`},

{t:`Les schémas de workflows`,b:`
<p>Entre l'appel unique et l'agent autonome, il existe des schémas éprouvés. Les connaître permet de choisir la bonne architecture.</p>
<h3>1. Le chaînage</h3>
${F([`Étape 1`,`Vérification`,`Étape 2`,`Étape 3`])}
<p>Chaque étape traite le résultat de la précédente. Une vérification automatique peut s'intercaler. Exemple : rédiger une annonce, vérifier sa longueur, la traduire.</p>
<h3>2. Le routage</h3>
${FORK(`Demande`,[`Réservation`,`Réclamation`,`Question pratique`],`Tri`)}
<p>Un premier appel classe la demande et l'envoie vers un traitement spécialisé. Exemple : chaque type de demande client a son propre prompt, voire son propre modèle.</p>
<h3>3. La parallélisation</h3>
${FORK(`Avis client`,[`Analyse du ton`,`Détection d'urgence`,`Extraction des sujets`],`Fusion`)}
<p>Plusieurs appels indépendants tournent en même temps, puis on combine les résultats. Plus rapide, et chaque appel reste simple.</p>
<h3>4. Orchestrateur et exécutants</h3>
<p>Un modèle « chef » découpe une tâche en sous-tâches qu'il ne connaît pas à l'avance, les confie à d'autres appels, puis assemble. Exemple : rédiger un rapport sur 12 hôtels ; le chef crée une sous-tâche par hôtel.</p>
<h3>5. Évaluateur et optimiseur</h3>
${F([`Générer`,`Évaluer|critères précis`,`Corriger`],`Boucle jusqu'à ce que l'évaluation soit satisfaisante`,1)}
<p>Un appel produit, un autre critique, le premier corrige. Exemple : une traduction marketing relue et améliorée en deux ou trois tours.</p>
${A(`Ce sont les organisations d'une cuisine de restaurant : la chaîne (entrée, plat, dessert), le tri des commandes, plusieurs cuisiniers en parallèle, le chef qui distribue le travail, et le chef qui goûte avant d'envoyer.`)}
${K(`Cinq schémas couvrent la plupart des besoins : chaînage, routage, parallélisation, orchestrateur-exécutants, évaluateur-optimiseur. Combinez-les avant d'envisager un agent autonome.`)}`},

{t:`MCP : brancher des outils facilement`,b:`
<p>Connecter chaque application IA à chaque outil (agenda, base clients, messagerie, outil de tickets) demande beaucoup de code sur mesure. <b>MCP</b> résout ce problème.</p>
${N(`MCP (Model Context Protocol)`,`Un standard ouvert, lancé par Anthropic fin 2024 et adopté depuis par de nombreux acteurs. Il définit une façon commune de connecter des applications IA à des outils et à des sources de données.`)}
${A(`Avant l'USB, chaque appareil avait son câble. Avec un port standard, n'importe quel appareil se branche sur n'importe quel ordinateur. MCP est ce port standard pour l'IA : un outil développé une fois au format MCP se branche sur toutes les applications compatibles.`)}
${MCPD}
<h3>Les deux rôles</h3>
${D([[`Serveur MCP`,`Un petit programme qui expose les capacités d'un système. Exemple : un serveur MCP pour votre outil de tickets.`],[`Client MCP`,`L'application IA qui se connecte aux serveurs : un assistant de discussion, un éditeur de code, votre propre agent.`]],[`Rôle`,`Description`])}
<h3>Ce qu'un serveur MCP peut proposer</h3>
${D([[`Outils (<i>tools</i>)`,`Des actions : créer un ticket, chercher un client.`],[`Ressources (<i>resources</i>)`,`Des données à lire : un fichier, un enregistrement.`],[`Prompts`,`Des modèles de prompts prêts à l'emploi.`]],[`Élément`,`Exemple`])}
${E(`<p>Votre équipe crée un serveur MCP pour le système de réservation, avec trois outils : verifier_disponibilite, consulter_reservation, calculer_tarif.</p><p>Ce même serveur peut ensuite être utilisé par l'assistant de discussion des employés, par l'agent du service client et par les développeurs dans leur éditeur de code, sans réécrire l'intégration.</p>`)}
<p>Attention : brancher un serveur MCP, c'est donner des pouvoirs au modèle. N'installez que des serveurs de confiance, et accordez-leur le minimum de droits (module 8).</p>
${K(`MCP est un standard ouvert pour connecter des outils et des données aux applications IA. Un serveur MCP expose des outils, des ressources et des prompts ; tout client compatible peut l'utiliser.`)}`},

{t:`Bien concevoir ses outils`,b:`
<p>Un agent n'est pas meilleur que ses outils. Un outil mal décrit sera mal utilisé, ou pas utilisé du tout.</p>
${D([[`Une description complète`,`Dire ce que fait l'outil, quand l'utiliser, quand ne pas l'utiliser, et ce qu'il renvoie. Écrivez-la comme pour un nouveau collègue.`],[`Des paramètres sans ambiguïté`,`« date_arrivee au format AAAA-MM-JJ » plutôt que « date ».`],[`Peu d'outils, bien distincts`,`Dix outils qui se ressemblent font hésiter le modèle. Regroupez ou supprimez les doublons.`],[`Des résultats utiles`,`Renvoyer des informations lisibles et pertinentes (un nom de client plutôt qu'un identifiant interne), sans noyer le modèle sous les données.`],[`Des erreurs explicites`,`« Date invalide : utilisez le format AAAA-MM-JJ » permet au modèle de se corriger. « Erreur 500 » ne l'aide pas.`]],[`Principe`,`Explication`])}
${E(`<p><b>Mauvais :</b> « recherche : cherche des choses. »</p><p><b>Bon :</b> « rechercher_client : trouve un client par nom, e-mail ou numéro de réservation. Renvoie au maximum 5 résultats avec nom, e-mail et dernière réservation. À utiliser avant toute modification d'une réservation pour identifier le client. »</p>`,`Avant / après`)}
<h3>La sécurité des outils</h3>
<ul><li><b>Moindre privilège</b> : donner seulement les droits nécessaires. Un agent qui répond aux questions n'a pas besoin de supprimer des réservations.</li><li><b>Lecture avant écriture</b> : séparer les outils qui consultent de ceux qui modifient.</li><li><b>Validation humaine</b> pour les actions irréversibles ou coûteuses : rembourser, annuler, envoyer un mail à un client.</li><li><b>Limites</b> : nombre maximal d'étapes, de dépenses, de temps, pour éviter qu'un agent tourne en boucle.</li></ul>
${K(`Des outils peu nombreux, bien décrits, avec des erreurs explicites rendent un agent fiable. Limitez leurs droits et gardez une validation humaine pour les actions sensibles.`)}`},

{t:`Gérer le contexte et la mémoire d'un agent`,b:`
<p>Un agent qui travaille longtemps accumule beaucoup d'informations : résultats d'outils, fichiers lus, étapes passées. Sa fenêtre de contexte se remplit. La gestion du contexte devient alors une compétence centrale.</p>
${A(`Un enquêteur sur une longue affaire ne garde pas tous les documents sur son bureau. Il prend des notes, archive ce qui est traité, et ne sort que les pièces utiles au moment présent.`)}
${D([[`Compaction (résumé)`,`Quand le contexte approche de sa limite, on résume les échanges anciens et on remplace l'historique par ce résumé.`],[`Mémoire externe`,`L'agent écrit des notes dans des fichiers ou une base (plan de travail, décisions prises, points ouverts) et les relit quand il en a besoin.`],[`Sous-agents`,`L'agent principal délègue une sous-tâche à un autre agent, qui travaille dans son propre contexte et ne renvoie qu'un résumé du résultat.`],[`Chargement à la demande`,`Plutôt que tout charger au départ, l'agent récupère l'information au moment où il en a besoin (par une recherche ou un outil).`],[`Résultats d'outils allégés`,`Tronquer ou résumer les résultats volumineux avant de les remettre dans le contexte.`]],[`Technique`,`Principe`])}
${E(`<p>Un agent analyse 200 avis clients pour produire un rapport.</p><ul><li>Sans gestion : il lit tous les avis dans son contexte, qui sature vers le 120e avis.</li><li>Avec sous-agents : 10 sous-agents analysent chacun 20 avis et renvoient un résumé de 10 lignes. L'agent principal ne lit que 10 résumés et rédige le rapport.</li></ul>`)}
${N(`Ingénierie du contexte`,`L'art de choisir ce qui entre dans la fenêtre de contexte, à chaque étape : ni trop (bruit, coût), ni trop peu (erreurs). C'est le prolongement naturel du prompt engineering pour les agents.`)}
${K(`Un agent doit gérer son contexte : résumer, prendre des notes externes, déléguer à des sous-agents et charger l'information à la demande.`)}`}
],
memo:[[`Outil (tool use)`,`Fonction que le modèle demande d'exécuter ; le programme l'exécute.`],[`input_schema`,`Schéma JSON qui décrit les paramètres d'un outil.`],[`tool_use / tool_result`,`Demande d'outil par le modèle / résultat renvoyé par le programme.`],[`Agent`,`Modèle qui utilise des outils en boucle et choisit ses étapes.`],[`Boucle d'agent`,`Réfléchir, agir, observer, jusqu'au but.`],[`Workflow`,`Enchaînement d'étapes fixé à l'avance.`],[`Routage`,`Classer une demande puis l'envoyer au bon traitement.`],[`Parallélisation`,`Appels indépendants simultanés, puis fusion.`],[`Orchestrateur`,`Modèle qui découpe et distribue les sous-tâches.`],[`Évaluateur-optimiseur`,`Boucle générer, critiquer, corriger.`],[`MCP`,`Standard ouvert pour brancher outils et données sur les applications IA.`],[`Serveur / client MCP`,`Celui qui expose les outils / l'application qui les utilise.`],[`Moindre privilège`,`Donner seulement les droits nécessaires.`],[`Compaction`,`Résumer l'historique pour libérer le contexte.`],[`Sous-agent`,`Agent délégué qui travaille dans son propre contexte.`],[`Ingénierie du contexte`,`Choisir ce qui entre dans le contexte à chaque étape.`]]
});
