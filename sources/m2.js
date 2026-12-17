M.push({id:'m2',titre:`Comment fonctionne un LLM`,court:`Fonctionnement d'un LLM`,
intro:`Ce module ouvre le capot. Vous allez comprendre les tokens, la façon dont un texte est généré, la mémoire du modèle, ses réglages et ses erreurs typiques.`,
lecons:[
{t:`Qu'est-ce qu'un token ?`,b:`
<p>Une intelligence artificielle ne lit pas les phrases comme nous. Elle découpe le texte en petits morceaux appelés <b>tokens</b>.</p>
<p>Par exemple, le mot « bonjour » peut être représenté par un seul token, tandis qu'un mot plus complexe peut être découpé en plusieurs tokens.</p>
${TOK([[`Bon`,`jour`],[` je`],[` voudrais`],[` réserver`],[` une`],[` chambre`],[`.`]])}
<p class="note">Découpage illustratif : chaque modèle a son propre découpage.</p>
${A(`Pensez à des briques de construction. Les mots courants sont des briques déjà assemblées (un seul token). Les mots rares ou longs sont construits avec plusieurs petites briques.`)}
${N(`Tokenizer`,`L'outil qui découpe le texte en tokens. Chaque token reçoit un numéro. Le modèle ne manipule que ces numéros, jamais les lettres elles-mêmes.`)}
${E(`<p>« anticonstitutionnellement » est un mot rare : il peut être découpé en 4 ou 5 tokens, par exemple « anti », « constitution », « nelle », « ment ».</p><p>En moyenne, en anglais, un token correspond à environ 4 caractères. Le français, moins représenté dans les données d'entraînement, consomme souvent un peu plus de tokens pour le même texte.</p>`)}
<h3>Pourquoi est-ce important ?</h3>
<p>Parce que le nombre de tokens influence :</p>
<ul><li><b>le coût</b> : les fournisseurs facturent au nombre de tokens ;</li><li><b>la quantité d'informations</b> que l'IA peut traiter en une fois ;</li><li><b>le temps de génération</b> : la réponse est produite token par token.</li></ul>
${E(`<p>Le découpage explique certaines erreurs étonnantes. Si on demande « combien de lettres r dans le mot fraise ? », le modèle peut se tromper : il ne voit pas les lettres, seulement les tokens « fr » et « aise », par exemple.</p>`,`Une conséquence surprenante`)}
${K(`Un token est une unité de texte utilisée par l'IA. Le nombre de tokens détermine le coût, la capacité et la vitesse.`)}`},

{t:`La génération, token par token`,b:`
<p>Un LLM n'écrit pas sa réponse d'un coup. Il produit <b>un token à la fois</b>, puis relit tout ce qui précède pour choisir le suivant.</p>
${F([`Texte de départ`,`Calcul des probabilités`,`Choix d'un token`,`Ajout au texte`],`Boucle répétée jusqu'à la fin de la réponse`,1)}
${E(`<p>Question : « Quelle est la couleur du ciel ? »</p>
<ol><li>Le modèle lit la question et choisit le premier token : « Le ».</li>
<li>Il relit « question + Le » et choisit « ciel ».</li>
<li>Il relit « question + Le ciel » et choisit « est ».</li>
<li>Puis « bleu », puis « . », puis un token spécial qui signifie « fin de la réponse ».</li></ol>`)}
${N(`Génération autorégressive`,`Le nom technique de ce fonctionnement : chaque nouveau token dépend de tous les tokens précédents.`)}
${A(`C'est comme écrire une histoire à plusieurs mains, mot par mot, où chacun relit toute l'histoire avant d'ajouter son mot.`)}
<h3>Conséquences pratiques</h3>
<ul>
<li><b>Une réponse longue prend du temps</b>, car chaque token demande un calcul complet.</li>
<li><b>Le modèle ne revient pas en arrière.</b> Une fois un token écrit, il reste. Si le début de la réponse part dans une mauvaise direction, la suite a tendance à le suivre.</li>
<li><b>Ce qui est écrit au début influence la suite.</b> C'est pourquoi demander au modèle de réfléchir avant de conclure améliore souvent ses réponses (module 3).</li>
</ul>
${K(`Un LLM produit sa réponse token par token, chaque token étant choisi en fonction de tout ce qui précède.`)}`},

{t:`La fenêtre de contexte`,b:`
<p>La <b>fenêtre de contexte</b> est la quantité maximale de texte que le modèle peut prendre en compte en même temps. Elle se mesure en tokens.</p>
<p>Elle contient <b>tout</b> ce que le modèle voit : les instructions, l'historique de la conversation, les documents fournis et la réponse en cours d'écriture.</p>
${CTX}
${A(`La fenêtre de contexte, c'est le plan de travail d'un cuisinier. Il ne peut utiliser que les ingrédients posés dessus. Si le plan est plein, il faut retirer quelque chose pour ajouter un nouvel ingrédient.`)}
${E(`<p>Si un modèle a une fenêtre de 200 000 tokens, cela représente environ un gros roman. On peut y mettre un contrat entier et poser des questions dessus. Mais on ne peut pas y mettre toute la documentation d'une entreprise : il faudra trier (c'est le rôle du RAG, module 5).</p>`)}
<h3>Le modèle n'a pas de mémoire propre</h3>
<p>C'est un point essentiel, souvent mal compris. Entre deux appels, le modèle <b>oublie tout</b>. On dit qu'il est <b>sans état</b> (<i>stateless</i>).</p>
<p>Quand vous discutez avec un assistant et qu'il « se souvient » de vos messages précédents, c'est l'application qui renvoie tout l'historique au modèle à chaque nouveau message.</p>
${F([`Message 1`,`Envoi : message 1`,`Message 2`,`Envoi : messages 1 + 2`,`Message 3`,`Envoi : messages 1 + 2 + 3`],`L'historique grandit à chaque échange`)}
<h3>Pourquoi est-ce important ?</h3>
<ul><li>Une longue conversation coûte de plus en plus cher, car tout l'historique est renvoyé à chaque fois.</li><li>Quand la fenêtre est pleine, il faut résumer ou supprimer des éléments.</li><li>Une information placée au milieu d'un très long contexte est parfois moins bien prise en compte qu'au début ou à la fin.</li></ul>
${K(`La fenêtre de contexte est tout ce que le modèle voit à un instant donné. Le modèle ne garde rien d'un appel à l'autre : l'application doit lui renvoyer ce dont il a besoin.`)}`},

{t:`Température et réglages de génération`,b:`
<p>À chaque étape, le modèle calcule une probabilité pour chaque token possible. Mais il ne choisit pas toujours le plus probable. Des <b>réglages</b> contrôlent la part de hasard.</p>
${N(`Température`,`Un réglage, généralement entre 0 et 1, qui contrôle la créativité. Basse : le modèle choisit presque toujours les tokens les plus probables. Haute : il ose des choix moins probables.`)}
${A(`Un chef cuisinier avec une température basse suit la recette à la lettre : le plat est prévisible. Avec une température haute, il improvise : le plat peut être original, ou raté.`)}
${E(`<p>Début de phrase : « Notre hôtel vous propose… »</p>
${D([[`Basse (0)`,`« …un séjour confortable au cœur de la ville. » À chaque essai, réponse identique ou presque.`],[`Haute (1)`,`« …une parenthèse enchantée entre ciel et toits de zinc. » Réponse différente à chaque essai.`]],[`Température`,`Résultat typique`])}`)}
<h3>Quel réglage choisir ?</h3>
${D([[`Extraire des données, classer, répondre à une question factuelle`,`Basse`],[`Rédiger, reformuler, trouver des idées`,`Moyenne à haute`]],[`Tâche`,`Température`])}
${N(`Top-p`,`Un autre réglage : le modèle ne choisit que parmi les tokens les plus probables dont les probabilités cumulées atteignent p (par exemple 90 %). On règle généralement soit la température, soit le top-p, pas les deux.`)}
${N(`Max tokens`,`La longueur maximale de la réponse, en tokens. Si la limite est atteinte, la réponse est coupée net.`)}
${N(`Non-déterminisme`,`Même avec la même question, un LLM peut donner des réponses différentes. Même à température 0, de petites variations restent possibles.`)}
${K(`La température règle la part de hasard. Basse pour la précision, plus haute pour la créativité. Un LLM n'est jamais parfaitement prévisible.`)}`},

{t:`Les hallucinations`,b:`
<p>Une <b>hallucination</b> est une réponse fausse donnée avec assurance par le modèle : une date inventée, une source qui n'existe pas, une fonction de programmation imaginaire.</p>
${A(`Un étudiant à l'oral qui ne connaît pas la réponse, mais qui a appris qu'il faut toujours répondre. Il produit une réponse plausible, sur un ton sûr, mais fausse.`)}
<h3>Pourquoi le modèle invente-t-il ?</h3>
<p>Rappelez-vous : un LLM prédit la suite <b>la plus plausible</b>, pas la suite <b>vraie</b>. La plupart du temps, plausible et vrai coïncident. Quand le modèle manque d'informations, il produit quand même un texte qui « sonne juste ».</p>
${E(`<p>Question : « Quel est le numéro de téléphone de l'Hôtel des Lilas à Annecy ? »</p><p>Si cet hôtel est peu connu, le modèle peut produire un numéro au bon format (04 50…) mais totalement inventé. Le format est plausible, le contenu est faux.</p>`)}
<h3>Les situations à risque</h3>
<ul><li>Les détails précis : chiffres, dates, citations, références, liens.</li><li>Les sujets récents ou très spécialisés.</li><li>Les questions qui supposent une chose fausse (« Pourquoi Victor Hugo a-t-il reçu le prix Nobel ? » : il ne l'a jamais reçu).</li></ul>
<h3>Comment les réduire</h3>
${D([[`Fournir les sources`,`Donner au modèle les documents pertinents (RAG, module 5) et lui demander de s'y limiter.`],[`Autoriser l'incertitude`,`Écrire explicitement : « Si l'information n'est pas dans le document, réponds que tu ne sais pas. »`],[`Demander des citations`,`Exiger que chaque affirmation cite le passage du document qui la justifie.`],[`Vérifier`,`Contrôler automatiquement ou humainement les réponses importantes (module 7).`]],[`Méthode`,`Comment`])}
${K(`Une hallucination est une réponse plausible mais fausse. Elle vient du fait que le modèle prédit ce qui est probable, pas ce qui est vrai. On la réduit en fournissant des sources et en autorisant le modèle à dire « je ne sais pas ».`)}`},

{t:`Forces et limites des LLM`,b:`
<p>Pour bien utiliser un LLM, il faut savoir où il excelle et où il faut l'aider.</p>
${D([[`Comprendre et reformuler un texte`,`Excellent`],[`Résumer, traduire, changer de ton`,`Excellent`],[`Écrire et expliquer du code`,`Très bon`],[`Extraire des informations d'un document`,`Très bon`],[`Raisonner en plusieurs étapes`,`Bon, meilleur si on le laisse réfléchir`],[`Calculs exacts sur de grands nombres`,`Fragile : mieux vaut lui donner un outil de calcul`],[`Faits récents`,`Inconnus sans source externe`],[`Compter des lettres, des mots`,`Fragile, à cause des tokens`]],[`Tâche`,`Niveau typique`])}
<h3>Les modèles qui « réfléchissent »</h3>
<p>Certains modèles récents peuvent produire un <b>raisonnement interne</b> avant leur réponse finale. On parle de <i>reasoning</i> ou de réflexion étendue (<i>extended thinking</i>). Ils sont plus lents et utilisent plus de tokens, mais ils réussissent mieux les problèmes complexes : mathématiques, planification, code difficile.</p>
${A(`Répondre directement, c'est répondre de tête. La réflexion étendue, c'est prendre un brouillon avant de répondre.`)}
<h3>La sensibilité à la formulation</h3>
<p>Deux questions qui veulent dire la même chose peuvent obtenir des réponses de qualité différente. C'est pourquoi la manière d'écrire les instructions compte autant : c'est l'objet du module suivant.</p>
<h3>Les biais</h3>
<p>Un modèle reproduit les tendances présentes dans ses données d'entraînement. Il peut donc refléter des stéréotypes ou des déséquilibres. Pour une application en entreprise, il faut tester ces cas (module 7).</p>
${K(`Un LLM excelle sur le langage, le code et l'extraction d'informations. Il est fragile sur les calculs, les faits récents et les détails précis. On compense ces limites avec des outils, des sources et des tests.`)}`}
],
memo:[[`Token`,`Unité de texte manipulée par le modèle ; base du coût et des limites.`],[`Tokenizer`,`Outil qui découpe le texte en tokens numérotés.`],[`Génération autorégressive`,`Production de la réponse token par token.`],[`Fenêtre de contexte`,`Quantité maximale de tokens que le modèle voit en même temps.`],[`Sans état (stateless)`,`Le modèle ne garde rien entre deux appels ; l'application renvoie l'historique.`],[`Température`,`Réglage du hasard : basse = précis, haute = créatif.`],[`Top-p`,`Limite le choix aux tokens les plus probables.`],[`Max tokens`,`Longueur maximale de la réponse.`],[`Non-déterminisme`,`Une même question peut donner des réponses différentes.`],[`Hallucination`,`Réponse fausse donnée avec assurance.`],[`Réflexion étendue`,`Raisonnement produit par le modèle avant sa réponse finale.`],[`Biais`,`Tendance héritée des données d'entraînement.`]]
});
