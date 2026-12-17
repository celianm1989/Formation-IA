M.push({id:'m4',titre:`Utiliser un LLM par API`,court:`Utiliser une API`,
intro:`Pour intégrer un LLM dans une application, on ne passe pas par une interface de discussion : on l'appelle par programme, via une API. Ce module explique comment, avec des exemples de code commentés ligne par ligne.`,
lecons:[
{t:`Qu'est-ce qu'une API ?`,b:`
<p>Une <b>API</b> (<i>Application Programming Interface</i>, interface de programmation) est une porte d'entrée qui permet à un programme de demander un service à un autre programme.</p>
${A(`Au restaurant, vous ne cuisinez pas vous-même et vous n'entrez pas en cuisine. Vous passez commande au serveur, qui transmet à la cuisine et vous rapporte le plat. Le serveur, c'est l'API. Le menu, c'est la documentation de l'API.`)}
${F([`Votre programme`,`Requête|la commande`,`Serveur du fournisseur|le modèle travaille`,`Réponse|le plat`])}
${N(`Requête`,`Le message envoyé par votre programme : quel modèle utiliser, quelles instructions, quelle question.`)}
${N(`Réponse`,`Le message renvoyé : le texte généré, et des informations comme le nombre de tokens utilisés.`)}
${N(`HTTP`,`Le protocole de communication du web. Les appels aux API de LLM passent par lui, comme quand votre navigateur charge une page.`)}
${N(`Clé API`,`Un mot de passe secret qui identifie votre compte. Chaque appel l'inclut. Le fournisseur facture les appels sur ce compte.`)}
${E(`<p>Une clé API ressemble à une longue suite de caractères. Si elle est publiée par erreur (dans du code partagé, un message, une capture d'écran), n'importe qui peut l'utiliser à vos frais.</p><p>Règles : ne jamais l'écrire dans le code, la stocker dans une <b>variable d'environnement</b> (un réglage du système, hors du code) ou un coffre-fort de secrets, et la révoquer immédiatement en cas de fuite.</p>`,`Attention à la clé API`)}
${K(`Une API permet à votre programme d'envoyer une requête au modèle et de recevoir une réponse. La clé API est un secret qui ne doit jamais apparaître dans le code.`)}`},

{t:`Anatomie d'un appel`,b:`
<p>Voici un appel complet en Python, avec le kit officiel d'Anthropic. Les autres fournisseurs fonctionnent de manière très proche.</p>
${N(`SDK`,`<i>Software Development Kit</i> : une bibliothèque de code fournie par le fournisseur pour simplifier les appels à son API.`)}
${C(`import anthropic

client = anthropic.Anthropic()

reponse = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=500,
    system="Tu es l'assistant du service client de l'hôtel Les Lilas. "
           "Réponds en trois phrases maximum.",
    messages=[
        {"role": "user", "content": "Acceptez-vous les animaux ?"}
    ],
)

print(reponse.content[0].text)
print(reponse.usage.input_tokens, reponse.usage.output_tokens)`)}
<h3>Explication ligne par ligne</h3>
${D([[`import anthropic`,`Charge le kit d'Anthropic.`],[`anthropic.Anthropic()`,`Crée un « client », l'objet qui envoie les requêtes. Il lit automatiquement la clé API dans la variable d'environnement ANTHROPIC_API_KEY.`],[`model`,`Le nom du modèle choisi.`],[`max_tokens`,`La longueur maximale de la réponse : 500 tokens.`],[`system`,`Le message système : rôle et règles.`],[`messages`,`La conversation. Chaque message a un rôle (user ou assistant) et un contenu.`],[`reponse.content[0].text`,`Le texte généré par le modèle.`],[`reponse.usage`,`Le nombre de tokens envoyés (input) et générés (output), utile pour suivre les coûts.`]],[`Élément`,`Rôle`])}
<h3>Ce que contient la réponse</h3>
${C(`{
  "content": [{"type": "text", "text": "Oui, nos chambres accueillent..."}],
  "stop_reason": "end_turn",
  "usage": {"input_tokens": 42, "output_tokens": 38}
}`)}
${N(`stop_reason`,`La raison de l'arrêt. « end_turn » : le modèle a terminé normalement. « max_tokens » : la réponse a été coupée car la limite est atteinte. Un programme fiable vérifie toujours ce champ.`)}
${K(`Un appel précise le modèle, la longueur maximale, le message système et les messages. La réponse contient le texte, la raison de l'arrêt et le nombre de tokens consommés.`)}`},

{t:`Gérer une conversation`,b:`
<p>Le module 2 l'a montré : le modèle est sans état. Pour une conversation, c'est votre programme qui <b>conserve l'historique</b> et le renvoie entièrement à chaque appel.</p>
${C(`historique = []

def discuter(question):
    historique.append({"role": "user", "content": question})
    reponse = client.messages.create(
        model="claude-sonnet-5-5",
        max_tokens=500,
        system="Tu es l'assistant de l'hôtel Les Lilas.",
        messages=historique,
    )
    texte = reponse.content[0].text
    historique.append({"role": "assistant", "content": texte})
    return texte

discuter("Avez-vous un parking ?")
discuter("Combien coûte-t-il ?")`)}
<h3>Ce qui se passe</h3>
<ol><li>Premier appel : l'historique contient une question. Le modèle répond sur le parking.</li><li>La réponse est ajoutée à l'historique.</li><li>Deuxième appel : l'historique contient question 1, réponse 1, question 2. Le modèle comprend que « il » désigne le parking.</li></ol>
${E(`<p>Si on oublie d'ajouter la première question et sa réponse, le modèle reçoit seulement « Combien coûte-t-il ? ». Il ne sait pas de quoi on parle et demandera une précision, ou devinera.</p>`,`Que se passe-t-il sans historique ?`)}
<h3>Limiter la taille de l'historique</h3>
<p>Chaque échange alourdit l'historique, donc le coût et le temps de réponse. Deux techniques courantes :</p>
<ul><li><b>La fenêtre glissante</b> : ne garder que les N derniers échanges.</li><li><b>Le résumé</b> : remplacer les anciens échanges par un résumé produit par le modèle.</li></ul>
${K(`Pour une conversation, le programme conserve l'historique et le renvoie en entier à chaque appel. On limite sa taille par une fenêtre glissante ou un résumé.`)}`},

{t:`Comprendre et maîtriser les coûts`,b:`
<p>Les fournisseurs facturent au <b>nombre de tokens</b>, avec deux tarifs différents :</p>
${D([[`Tokens d'entrée (input)`,`Tout ce que vous envoyez : message système, historique, documents, question.`],[`Tokens de sortie (output)`,`Tout ce que le modèle génère. Ils sont plusieurs fois plus chers que les tokens d'entrée.`]],[`Type`,`Ce qu'ils comprennent`])}
<p>Les prix sont généralement exprimés <b>par million de tokens</b>.</p>
${E(`<p>Prix fictifs pour l'exemple : 3 € par million de tokens d'entrée, 15 € par million de tokens de sortie.</p>
<p>Un assistant de service client reçoit 2 000 questions par jour. Chaque appel envoie 1 500 tokens (consignes + documents + question) et reçoit 200 tokens de réponse.</p>
${D([[`Entrée par jour`,`2 000 × 1 500 = 3 000 000 tokens → 3 × 3 € = 9 €`],[`Sortie par jour`,`2 000 × 200 = 400 000 tokens → 0,4 × 15 € = 6 €`],[`Total par jour`,`15 €, soit environ 450 € par mois`]],[`Calcul`,`Résultat`])}
<p>On remarque que l'entrée pèse lourd ici : le message système et les documents sont renvoyés à chaque appel.</p>`,`Exemple de calcul`)}
<h3>Les leviers pour réduire les coûts</h3>
${D([[`Choisir le bon modèle`,`Un petit modèle peut suffire pour classer ou extraire. Il coûte beaucoup moins cher.`],[`La mise en cache du prompt (<i>prompt caching</i>)`,`Quand le début du prompt est identique d'un appel à l'autre (consignes, documents), le fournisseur peut le garder en mémoire. Les appels suivants paient ce début à prix réduit et répondent plus vite.`],[`Le traitement par lots (<i>batch</i>)`,`Pour les tâches non urgentes (analyser 10 000 avis cette nuit), on envoie tout en un lot, traité en quelques heures à prix réduit.`],[`Raccourcir`,`Supprimer les consignes inutiles, limiter max_tokens, demander des réponses concises.`]],[`Levier`,`Principe`])}
${A(`Le cache, c'est comme un professeur qui distribue le même polycopié à chaque cours. Plutôt que de le réimprimer à chaque fois, il l'imprime une fois et le réutilise.`)}
${K(`On paie les tokens d'entrée et, plus cher, les tokens de sortie. Le choix du modèle, le cache, le traitement par lots et des prompts concis réduisent fortement la facture.`)}`},

{t:`Le streaming`,b:`
<p>Par défaut, l'API attend que toute la réponse soit générée avant de la renvoyer. Pour une réponse longue, l'utilisateur attend plusieurs secondes devant un écran vide.</p>
<p>Le <b>streaming</b> (diffusion en continu) envoie la réponse <b>au fur et à mesure</b>, token par token, comme dans les interfaces de discussion.</p>
${A(`Sans streaming, c'est recevoir une lettre : rien, puis tout d'un coup. Avec streaming, c'est une conversation téléphonique : on entend les mots dès qu'ils sont prononcés.`)}
${C(`with client.messages.stream(
    model="claude-sonnet-5-5",
    max_tokens=800,
    messages=[{"role": "user", "content": "Décris notre spa en 5 lignes."}],
) as flux:
    for morceau in flux.text_stream:
        print(morceau, end="", flush=True)`)}
<h3>Explication</h3>
<ul><li><b>client.messages.stream(…)</b> ouvre un flux au lieu d'attendre la réponse complète.</li><li><b>for morceau in flux.text_stream</b> : à chaque nouveau morceau de texte reçu, la boucle s'exécute.</li><li><b>print(…, end="", flush=True)</b> affiche le morceau immédiatement, sans retour à la ligne.</li></ul>
${N(`Latence`,`Le temps d'attente. On distingue le temps avant le premier token (ce que l'utilisateur ressent) et le temps total de génération.`)}
<h3>Quand l'utiliser ?</h3>
${D([[`Interface de discussion`,`Oui : l'utilisateur voit la réponse arriver.`],[`Traitement automatique (extraction JSON, classement)`,`Généralement non : le programme a besoin de la réponse complète pour la valider.`]],[`Cas`,`Streaming ?`])}
${K(`Le streaming affiche la réponse au fur et à mesure. Il réduit l'attente ressentie dans les interfaces, mais n'est pas utile pour les traitements automatiques.`)}`},

{t:`Gérer les erreurs`,b:`
<p>En production, des appels échoueront. Un programme robuste le prévoit.</p>
${D([[`429 – Trop de requêtes`,`Vous dépassez la limite d'appels autorisés par minute (<i>rate limit</i>). Il faut attendre.`],[`Surcharge / 5xx`,`Le service du fournisseur est temporairement surchargé ou en panne.`],[`Délai dépassé (<i>timeout</i>)`,`La réponse met trop de temps à arriver.`],[`400 – Requête invalide`,`Votre requête est mal formée (paramètre manquant, prompt trop long). Réessayer ne sert à rien : il faut corriger.`],[`401 – Non autorisé`,`Clé API absente ou invalide.`]],[`Erreur`,`Signification`])}
${N(`Code HTTP`,`Un nombre renvoyé avec chaque réponse. 200 = succès, 4xx = erreur de votre côté, 5xx = erreur du côté du serveur.`)}
<h3>La stratégie : réessayer intelligemment</h3>
<p>Pour les erreurs temporaires (429, surcharge, délai), on réessaie en attendant de plus en plus longtemps entre chaque tentative. On appelle cela le <b>backoff exponentiel</b>.</p>
${F([`Échec`,`Attendre 1 s`,`Échec`,`Attendre 2 s`,`Échec`,`Attendre 4 s`,`Succès`],`Backoff exponentiel`)}
${A(`Si une ligne téléphonique est occupée, vous ne rappelez pas toutes les secondes. Vous attendez un peu, puis un peu plus. Vous évitez ainsi d'encombrer encore plus la ligne.`)}
<p>Les SDK officiels réessaient automatiquement quelques fois. On peut régler ce comportement :</p>
${C(`client = anthropic.Anthropic(max_retries=4, timeout=60.0)

try:
    reponse = client.messages.create(...)
except anthropic.RateLimitError:
    # limite atteinte malgré les tentatives : mettre en file d'attente
    ...
except anthropic.APIStatusError as erreur:
    # autre erreur : enregistrer le code pour analyse
    print(erreur.status_code)`)}
<h3>Prévoir un plan B</h3>
<p>Pour un service critique, on prévoit une solution de secours : un autre modèle, un autre fournisseur, ou un message clair à l'utilisateur (« Le service est momentanément indisponible »).</p>
${K(`Réessayez les erreurs temporaires avec un délai croissant (backoff exponentiel). Corrigez les erreurs de requête au lieu de les réessayer. Prévoyez un plan de secours.`)}`},

{t:`Choisir un modèle`,b:`
<p>Il n'existe pas de « meilleur modèle » dans l'absolu. Il existe le meilleur modèle <b>pour une tâche</b>, compte tenu de trois critères qui s'opposent :</p>
${TRI}
${D([[`Grand modèle`,`Meilleure qualité sur les tâches complexes (raisonnement, rédaction fine, code difficile).`,`Plus cher, plus lent.`],[`Modèle moyen`,`Bon équilibre pour la plupart des usages.`,`Moins performant sur les cas très difficiles.`],[`Petit modèle`,`Très rapide et économique. Idéal pour classer, extraire, router.`,`Se trompe plus souvent sur les tâches subtiles.`]],[`Taille`,`Forces`,`Limites`])}
${E(`<p>Un assistant hôtelier reçoit des messages variés.</p><ul><li>Un <b>petit modèle</b> lit chaque message et le classe : question simple, réclamation, demande de groupe.</li><li>Les questions simples sont traitées par le petit modèle.</li><li>Les réclamations et demandes de groupe sont envoyées à un <b>grand modèle</b>.</li></ul><p>Résultat : la qualité est préservée là où elle compte, et le coût global baisse. Cette technique s'appelle le <b>routage de modèles</b>.</p>`)}
<h3>La bonne méthode de choix</h3>
<ol><li>Commencez par un modèle performant pour vérifier que la tâche est faisable.</li><li>Construisez un jeu de tests (module 7).</li><li>Essayez des modèles plus petits sur ce jeu de tests.</li><li>Gardez le plus petit modèle qui atteint votre niveau de qualité.</li></ol>
${K(`Le choix d'un modèle est un compromis entre qualité, coût et rapidité. Mesurez sur vos propres tests et gardez le plus petit modèle suffisant.`)}`}
],
memo:[[`API`,`Interface qui permet à un programme d'appeler un service.`],[`Clé API`,`Secret qui identifie le compte ; jamais dans le code.`],[`SDK`,`Bibliothèque fournie pour simplifier les appels.`],[`messages`,`Liste des échanges envoyés à chaque appel, avec leur rôle.`],[`stop_reason`,`Raison de l'arrêt de la génération (fin normale ou limite atteinte).`],[`Tokens d'entrée / de sortie`,`Ce qu'on envoie / ce que le modèle génère ; la sortie coûte plus cher.`],[`Prompt caching`,`Réutilisation d'un début de prompt identique, à prix réduit.`],[`Batch`,`Envoi groupé de requêtes non urgentes, à prix réduit.`],[`Streaming`,`Réception de la réponse au fur et à mesure.`],[`Latence`,`Temps d'attente avant ou pendant la réponse.`],[`Rate limit (429)`,`Limite d'appels dépassée.`],[`Backoff exponentiel`,`Réessayer en doublant le délai d'attente.`],[`Routage de modèles`,`Envoyer chaque demande au modèle le plus adapté.`]]
});
