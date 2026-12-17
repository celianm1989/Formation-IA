M.push({id:'m5',titre:`Le RAG : donner vos documents à l'IA`,court:`RAG`,
intro:`Un modèle ne connaît pas les documents de votre entreprise. Le RAG lui permet de les consulter au moment de répondre. C'est la technique la plus utilisée en entreprise.`,
lecons:[
{t:`Le problème et la solution`,b:`
<p>Un LLM a deux limites importantes pour une entreprise :</p>
<ul><li>il ne connaît pas vos documents internes (procédures, contrats, catalogue) ;</li><li>sa fenêtre de contexte ne peut pas contenir toute votre documentation.</li></ul>
<p>La solution s'appelle le <b>RAG</b> : <i>Retrieval-Augmented Generation</i>, en français <b>génération augmentée par la recherche</b>. Le principe : avant de répondre, on <b>cherche</b> les passages utiles dans vos documents, puis on les <b>donne</b> au modèle avec la question.</p>
${F([`Question`,`Recherche|dans vos documents`,`Passages pertinents`,`Modèle|question + passages`,`Réponse sourcée`])}
${A(`C'est un examen à livre ouvert. L'étudiant ne connaît pas tout par cœur, mais il sait trouver la bonne page dans le manuel, la lire, puis répondre.`)}
${E(`<p>Question d'un client : « Puis-je annuler ma réservation sans frais ? »</p><ol><li>Le système cherche dans les conditions générales et trouve l'article sur l'annulation.</li><li>Il envoie au modèle : la question + cet article.</li><li>Le modèle répond : « Oui, jusqu'à 48 h avant l'arrivée, selon l'article 6 de nos conditions. »</li></ol><p>Sans RAG, le modèle aurait donné une réponse générique, ou inventé une règle.</p>`)}
<h3>Pourquoi le RAG est-il si utilisé ?</h3>
<ul><li><b>Réponses à jour</b> : il suffit de mettre à jour les documents, sans réentraîner le modèle.</li><li><b>Moins d'hallucinations</b> : le modèle s'appuie sur des sources.</li><li><b>Traçabilité</b> : on peut citer le document utilisé.</li><li><b>Contrôle d'accès</b> : on ne cherche que dans les documents autorisés pour l'utilisateur.</li></ul>
${K(`Le RAG cherche les passages utiles dans vos documents, puis les donne au modèle avec la question. Les réponses sont à jour, sourcées et moins sujettes aux hallucinations.`)}`},

{t:`Les embeddings : représenter le sens`,b:`
<p>Pour trouver les passages pertinents, une recherche par mots-clés ne suffit pas. Un client peut demander « Puis-je venir avec mon chien ? » alors que le document parle d'« animaux de compagnie ». Il faut chercher par <b>sens</b>.</p>
<p>C'est le rôle des <b>embeddings</b>.</p>
${N(`Embedding (plongement)`,`Une liste de nombres qui représente le sens d'un texte. Des textes au sens proche ont des listes de nombres proches. On parle aussi de vecteur.`)}
${N(`Vecteur`,`Une liste de nombres, qui peut se lire comme une position dans un espace. Un embedding contient souvent plusieurs centaines ou milliers de nombres.`)}
${A(`Imaginez que chaque phrase reçoive des coordonnées GPS sur une « carte du sens ». Les phrases qui parlent de la même chose sont placées dans le même quartier, même si elles n'utilisent pas les mêmes mots.`)}
${SVG_EMB}
${E(`<p>Un <b>modèle d'embedding</b> (un modèle spécialisé, différent du LLM) transforme chaque texte en vecteur :</p>
${D([[`« Puis-je venir avec mon chien ? »`,`[0,82 ; 0,11 ; −0,45 ; …]`],[`« Les animaux de compagnie sont acceptés. »`,`[0,79 ; 0,14 ; −0,41 ; …]`],[`« Le petit-déjeuner est servi à 7 h. »`,`[−0,30 ; 0,66 ; 0,20 ; …]`]],[`Texte`,`Embedding (simplifié)`])}
<p>Les deux premiers vecteurs sont très proches : leurs sens se ressemblent. Le troisième est loin. <span class="note">Valeurs illustratives.</span></p>`)}
${K(`Un embedding est une liste de nombres qui représente le sens d'un texte. Deux textes de sens proche ont des embeddings proches, même avec des mots différents.`)}`},

{t:`Le découpage des documents`,b:`
<p>On ne transforme pas un document de 80 pages en un seul embedding : le sens serait trop dilué. On le découpe d'abord en morceaux appelés <b>chunks</b>. C'est le <b>chunking</b>.</p>
${A(`Pour réviser un gros manuel, on fait des fiches. Une fiche par notion. Pour retrouver une information, on cherche la bonne fiche, pas le manuel entier.`)}
${F([`Document de 80 pages`,`Découpage`,`300 chunks|de ~1 paragraphe`,`300 embeddings`])}
<h3>Les choix à faire</h3>
${D([[`Taille`,`Trop petit : le chunk perd son contexte (« Il est fermé le lundi » : qui est « il » ?). Trop grand : le sens est dilué et on gaspille des tokens. Une taille courante : quelques centaines de tokens.`],[`Chevauchement`,`On répète la fin d'un chunk au début du suivant (par exemple 10 à 20 %) pour ne pas couper une idée en deux.`],[`Frontières naturelles`,`Couper selon la structure du document (titres, paragraphes, articles) plutôt qu'à un nombre fixe de caractères.`]],[`Choix`,`Explication`])}
${E(`<p>Un règlement intérieur d'hôtel contient : « Article 7 – Piscine. Elle est ouverte de 9 h à 20 h. Elle est fermée le lundi pour entretien. »</p>
<ul><li><b>Mauvais découpage</b> (au caractère) : le chunk 1 finit par « Elle est ouverte de 9 h », le chunk 2 commence par « à 20 h. Elle est fermée le lundi ». Le chunk 2 ne dit plus qu'il s'agit de la piscine.</li><li><b>Bon découpage</b> (par article) : tout l'article 7 forme un chunk complet et compréhensible seul.</li></ul>`)}
<h3>Ajouter du contexte à chaque chunk</h3>
<p>Une bonne pratique consiste à ajouter au début de chaque chunk une courte phrase de contexte : « Extrait du règlement intérieur de l'hôtel Les Lilas, article 7, piscine. » Le chunk devient compréhensible seul, et la recherche est plus précise.</p>
${K(`On découpe les documents en chunks avant de calculer leurs embeddings. Il faut choisir une taille adaptée, prévoir un chevauchement, respecter la structure du document et ajouter du contexte.`)}`},

{t:`La base vectorielle et la recherche`,b:`
<p>Les embeddings de tous les chunks sont stockés dans une <b>base de données vectorielle</b>, conçue pour retrouver très vite les vecteurs les plus proches d'un vecteur donné.</p>
${N(`Base vectorielle`,`Une base de données spécialisée qui stocke des vecteurs et trouve les plus proches. Elle stocke aussi le texte du chunk et des informations sur lui (les métadonnées).`)}
${N(`Métadonnées`,`Des informations sur le chunk : document d'origine, date, langue, service concerné, droits d'accès.`)}
<h3>Comment se passe une recherche</h3>
${F([`Question de l'utilisateur`,`Calcul de son embedding`,`Comparaison avec tous les chunks`,`Les k plus proches`])}
${N(`Similarité`,`Une mesure de proximité entre deux vecteurs. La plus courante est la similarité cosinus : proche de 1 = sens très proche, proche de 0 = sans rapport.`)}
${N(`Top-k`,`Le nombre de chunks retenus, les plus similaires. Par exemple k = 5.`)}
${E(`<p>Question : « Jusqu'à quelle heure puis-je nager ? »</p>
${BARS([[`Art. 7 – Piscine (horaires)`,91],[`Art. 8 – Spa et sauna`,74],[`Art. 3 – Horaires du restaurant`,58],[`Art. 12 – Parking`,21]],`similarité ×100`)}
<p>Le chunk sur la piscine arrive en tête, alors que la question ne contient pas le mot « piscine ». C'est la force de la recherche par le sens. <span class="note">Scores illustratifs.</span></p>`)}
${A(`Dans une bibliothèque, au lieu de ranger les livres par ordre alphabétique, on les range par sujet. Pour trouver des livres sur votre question, vous allez au bon rayon et prenez les plus proches.`)}
${K(`La base vectorielle stocke les embeddings des chunks. Pour une question, on calcule son embedding et on récupère les k chunks les plus similaires.`)}`},

{t:`Le pipeline RAG complet`,b:`
<p>Un système RAG se compose de deux phases bien distinctes.</p>
<h3>Phase 1 : l'indexation (préparée à l'avance)</h3>
${F([`Collecter les documents`,`Nettoyer|retirer menus, pieds de page`,`Découper en chunks`,`Calculer les embeddings`,`Stocker dans la base`])}
<p>Cette phase est refaite quand les documents changent.</p>
<h3>Phase 2 : la requête (à chaque question)</h3>
${F([`Question`,`Embedding de la question`,`Recherche top-k`,`Construction du prompt`,`Génération de la réponse`])}
${E(`<p>Voici le prompt envoyé au modèle à l'étape « construction du prompt » :</p>
${C(`Tu réponds aux questions des clients de l'hôtel Les Lilas.
Utilise uniquement les extraits ci-dessous.
Si la réponse n'y figure pas, dis que tu ne sais pas
et propose de contacter la réception au 04 00 00 00 00.
Cite le numéro de l'extrait utilisé entre crochets.

<extraits>
[1] Règlement, art. 7 – Piscine : ouverte de 9 h à 20 h,
fermée le lundi pour entretien.
[2] Règlement, art. 8 – Spa : ouvert de 10 h à 21 h,
sur réservation.
</extraits>

<question>Jusqu'à quelle heure puis-je nager ?</question>`)}
<p>Réponse du modèle : « Vous pouvez nager jusqu'à 20 h. Attention, la piscine est fermée le lundi [1]. »</p>
<p>Chaque élément du prompt a un rôle : limiter aux extraits (contre les hallucinations), autoriser « je ne sais pas », exiger une citation (traçabilité). <span class="note">Hôtel et numéro fictifs.</span></p>`,`Le prompt final`)}
${K(`Un RAG comprend une phase d'indexation (préparer les documents) et une phase de requête (chercher puis générer). Le prompt final limite le modèle aux extraits et exige des citations.`)}`},

{t:`Améliorer un système RAG`,b:`
<p>Un premier RAG fonctionne souvent « à peu près ». Voici les techniques qui font la différence. La règle d'or : <b>si la recherche rate le bon passage, le modèle ne peut pas bien répondre</b>. La qualité de la recherche est donc prioritaire.</p>
${D([[`Recherche hybride`,`Combiner la recherche par le sens (embeddings) et la recherche par mots-clés. Les mots-clés sont meilleurs pour les termes exacts : numéros de chambre, références, noms propres, codes produits.`],[`Reranking (reclassement)`,`Récupérer d'abord beaucoup de candidats (par exemple 50), puis utiliser un modèle spécialisé, plus précis, pour les reclasser et garder les 5 meilleurs.`],[`Filtres sur les métadonnées`,`Ne chercher que dans les documents pertinents : la bonne langue, le bon hôtel, la version en vigueur, les documents que l'utilisateur a le droit de voir.`],[`Contexte des chunks`,`Ajouter à chaque chunk une phrase qui le situe dans son document (leçon précédente).`],[`Reformulation de la question`,`Demander au modèle de réécrire une question floue ou dépendante de la conversation avant la recherche (« Et le dimanche ? » devient « Horaires de la piscine le dimanche »).`]],[`Technique`,`Principe`])}
${F([`Question`,`Recherche hybride|50 candidats`,`Reranking|5 meilleurs`,`Génération`],`Un pipeline amélioré`)}
${A(`Le reranking, c'est un recrutement en deux temps : un premier tri rapide des CV, puis des entretiens approfondis pour les meilleurs candidats seulement.`)}
<h3>Diagnostiquer un mauvais résultat</h3>
<p>Quand une réponse est mauvaise, posez-vous deux questions dans l'ordre :</p>
<ol><li><b>Le bon passage a-t-il été trouvé ?</b> Sinon, c'est un problème de recherche (découpage, embeddings, filtres).</li><li><b>Si oui, le modèle l'a-t-il bien utilisé ?</b> Sinon, c'est un problème de prompt ou de modèle.</li></ol>
${K(`La qualité d'un RAG dépend d'abord de la recherche. La recherche hybride, le reranking, les filtres et la reformulation l'améliorent. Pour diagnostiquer, séparez toujours recherche et génération.`)}`},

{t:`RAG, fine-tuning ou long contexte ?`,b:`
<p>Trois approches permettent d'adapter un modèle à votre entreprise. Elles ne répondent pas au même besoin.</p>
${D([[`Long contexte`,`Mettre directement tous les documents dans le prompt.`,`Peu de documents (qui tiennent dans la fenêtre), mise en place immédiate.`],[`RAG`,`Chercher les passages utiles, puis les donner au modèle.`,`Beaucoup de documents, qui changent souvent, avec besoin de sources.`],[`Fine-tuning`,`Réentraîner le modèle sur vos exemples.`,`Apprendre un style, un format ou une tâche très spécifique et répétitive. Pas pour ajouter des connaissances qui changent.`]],[`Approche`,`Principe`,`Quand l'utiliser`])}
${A(`Pour qu'un employé connaisse les procédures : le long contexte, c'est lui donner le classeur complet à chaque question. Le RAG, c'est lui apprendre à chercher dans l'intranet. Le fine-tuning, c'est une formation intensive qui change ses réflexes, mais ne le tient pas au courant des nouveautés.`)}
${E(`<ul><li>Un hôtel avec une FAQ de 5 pages : <b>long contexte</b>, avec mise en cache (module 4). Simple et efficace.</li><li>Un groupe de 300 hôtels, avec des milliers de pages de procédures mises à jour chaque semaine : <b>RAG</b>.</li><li>Une équipe qui veut que toutes les descriptions de chambres suivent exactement le même style maison, sur des milliers de textes : <b>fine-tuning</b> envisageable, après avoir essayé le prompt engineering avec des exemples.</li></ul>`)}
<h3>L'ordre recommandé</h3>
${F([`Prompt engineering`,`Long contexte`,`RAG`,`Fine-tuning`],`Du plus simple au plus coûteux : passez à l'étape suivante seulement si nécessaire`)}
${K(`Long contexte pour peu de documents, RAG pour beaucoup de documents évolutifs, fine-tuning pour un comportement très spécifique. Commencez toujours par la solution la plus simple.`)}`}
],
memo:[[`RAG`,`Chercher des passages dans ses documents puis les donner au modèle avec la question.`],[`Embedding`,`Liste de nombres qui représente le sens d'un texte.`],[`Vecteur`,`Liste de nombres ; position dans un espace de sens.`],[`Modèle d'embedding`,`Modèle spécialisé qui transforme un texte en vecteur.`],[`Chunk`,`Morceau de document indexé séparément.`],[`Chevauchement`,`Texte répété entre deux chunks pour ne pas couper une idée.`],[`Base vectorielle`,`Base qui stocke les vecteurs et trouve les plus proches.`],[`Métadonnées`,`Informations sur un chunk : source, date, droits.`],[`Similarité cosinus`,`Mesure de proximité de sens entre deux vecteurs.`],[`Top-k`,`Nombre de chunks retenus après la recherche.`],[`Indexation`,`Préparation des documents : découper, vectoriser, stocker.`],[`Recherche hybride`,`Recherche par le sens + par mots-clés.`],[`Reranking`,`Reclassement précis des meilleurs candidats.`],[`Fine-tuning`,`Réentraînement sur ses propres exemples.`]]
});
