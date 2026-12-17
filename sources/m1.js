M.push({id:'m1',titre:`Les bases de l'IA`,court:`Bases de l'IA`,
intro:`Vous partez de zéro. Ce module explique ce qu'est l'intelligence artificielle, comment une machine « apprend », et ce qu'est un LLM, le type d'IA derrière ChatGPT ou Claude.`,
lecons:[
{t:`Qu'est-ce que l'intelligence artificielle ?`,b:`
<p>L'<b>intelligence artificielle</b> (IA) désigne des programmes informatiques capables de réaliser des tâches qui demandent habituellement l'intelligence humaine : comprendre une phrase, reconnaître une image, résumer un texte, prendre une décision.</p>
<p>Un programme classique suit des règles écrites à la main par un développeur. Une IA moderne, elle, <b>apprend ses propres règles</b> à partir d'exemples.</p>
${A(`Un programme classique, c'est une recette de cuisine : on suit les étapes à la lettre. Une IA, c'est un apprenti cuisinier qui goûte des centaines de plats et finit par comprendre seul ce qui rend un plat réussi.`)}
${E(`<p>Imaginons un filtre anti-spam (courriels indésirables).</p>
<ul><li><b>Version classique</b> : le développeur écrit « si le message contient “gagnez de l'argent”, c'est un spam ». Les spammeurs changent un mot, et la règle ne marche plus.</li>
<li><b>Version IA</b> : on montre au programme 100 000 courriels déjà triés (« spam » ou « pas spam »). Il repère seul les indices qui distinguent les deux. Il reconnaît ensuite des spams qu'il n'a jamais vus.</li></ul>`)}
${F([`Programme classique|règles écrites par un humain`,`Données + règles`,`Résultat`],`Approche classique`)}
${F([`Exemples|données + bonnes réponses`,`Apprentissage`,`Règles découvertes|le modèle`],`Approche IA`)}
<h3>Pourquoi est-ce important ?</h3>
<p>Parce que cette différence explique tout le reste : une IA est puissante quand les règles sont trop nombreuses ou trop floues pour être écrites à la main (le langage, les images). Mais elle peut aussi se tromper, car ses règles sont apprises, pas garanties.</p>
${K(`L'IA est un programme qui apprend ses règles à partir d'exemples, au lieu de suivre des règles écrites à la main.`)}`},

{t:`L'apprentissage automatique`,b:`
<p>La façon dont une IA apprend s'appelle l'<b>apprentissage automatique</b>, ou <i>machine learning</i> en anglais.</p>
${N(`Données`,`Les exemples que l'on donne à la machine pour apprendre : des textes, des images, des chiffres.`)}
${N(`Modèle`,`Le résultat de l'apprentissage. C'est un fichier qui contient les règles découvertes. On lui donne une entrée, il produit une sortie.`)}
${N(`Entraînement`,`La phase où le modèle apprend à partir des données. Elle peut durer des semaines et coûter très cher.`)}
${N(`Prédiction (ou inférence)`,`L'utilisation du modèle une fois entraîné : on lui pose une question, il répond.`)}
${F([`Données`,`Entraînement`,`Modèle`,`Prédiction`])}
${A(`Un enfant apprend à reconnaître un chat. On lui montre des chats et des chiens en disant « chat » ou « chien ». Au début, il se trompe. On le corrige. Après des dizaines d'exemples, il reconnaît un chat qu'il n'a jamais vu. L'enfant, c'est le modèle. Les images, ce sont les données. Les corrections, c'est l'entraînement.`)}
<h3>Comment le modèle se corrige</h3>
<p>Pendant l'entraînement, le modèle fait une prédiction, on la compare à la bonne réponse, et on mesure l'écart. Cet écart s'appelle l'<b>erreur</b> (ou <i>perte</i>, <i>loss</i> en anglais). Le modèle s'ajuste un tout petit peu pour réduire cette erreur. On répète l'opération des millions de fois.</p>
${F([`Prédire`,`Comparer à la bonne réponse`,`Mesurer l'erreur`,`S'ajuster`],`La boucle d'entraînement (répétée des millions de fois)`,1)}
<h3>Deux grandes familles</h3>
${D([[`Apprentissage supervisé`,`Les données contiennent la bonne réponse (« ce courriel est un spam »). Le modèle apprend à la retrouver.`],[`Apprentissage non supervisé`,`Les données n'ont pas de réponse. Le modèle cherche seul des regroupements ou des structures (par exemple, regrouper des clients qui se ressemblent).`]],[`Famille`,`Principe`])}
${K(`Un modèle apprend en faisant des prédictions, en mesurant ses erreurs et en s'ajustant, encore et encore, à partir de données.`)}`},

{t:`Les réseaux de neurones`,b:`
<p>Les IA modernes utilisent un type de modèle appelé <b>réseau de neurones</b>. Le nom vient d'une lointaine inspiration du cerveau, mais il s'agit simplement de calculs mathématiques.</p>
${N(`Neurone artificiel`,`Une petite unité de calcul. Elle reçoit des nombres, les multiplie par des coefficients, les additionne, et transmet le résultat.`)}
${N(`Poids (ou paramètres)`,`Les coefficients utilisés par chaque neurone. Ce sont eux que l'entraînement ajuste. Les connaissances du modèle sont stockées dans ces nombres.`)}
${N(`Couche`,`Un groupe de neurones qui travaillent au même niveau. Les couches sont empilées : la sortie de l'une devient l'entrée de la suivante.`)}
${A(`Pensez à une table de mixage avec des milliers de boutons. Au départ, le son est mauvais. À chaque essai, on tourne légèrement chaque bouton dans la bonne direction. Au bout de millions d'essais, le son est parfait. Les boutons, ce sont les poids.`)}
${SVG_NN}
<h3>Apprentissage profond</h3>
<p>Quand un réseau possède beaucoup de couches, on parle d'<b>apprentissage profond</b> (<i>deep learning</i>). Les premières couches repèrent des éléments simples, les suivantes combinent ces éléments en idées plus complexes.</p>
${E(`<p>Pour reconnaître un visage sur une photo :</p><ul><li>les premières couches repèrent des contours et des lignes ;</li><li>les couches du milieu repèrent des formes (un œil, un nez) ;</li><li>les dernières couches reconnaissent un visage entier.</li></ul>`)}
<h3>Une question d'échelle</h3>
<p>Les grands modèles de langage actuels contiennent des <b>milliards</b>, voire des milliers de milliards, de paramètres. C'est pour cela qu'ils demandent d'énormes ordinateurs pour être entraînés.</p>
${K(`Un réseau de neurones est une grande machine à calculs dont les réglages, appelés poids ou paramètres, sont ajustés pendant l'entraînement.`)}`},

{t:`Qu'est-ce qu'un LLM ?`,b:`
<p>LLM signifie <i>Large Language Model</i>, en français <b>grand modèle de langage</b>. C'est un réseau de neurones entraîné sur une immense quantité de textes : livres, sites web, code informatique, articles.</p>
<p>Sa tâche de base est étonnamment simple : <b>deviner le mot suivant</b> dans un texte.</p>
${A(`Sur votre téléphone, quand vous tapez un message, le clavier propose le mot suivant. Un LLM fait la même chose, mais avec une compréhension bien plus fine du sens, du contexte et du style.`)}
${E(`<p>On donne au modèle le début de phrase : « Le chat dort sur le… »</p>
${BARS([[`canapé`,38],[`lit`,27],[`toit`,12],[`tapis`,9],[`autres`,14]])}
<p>Le modèle calcule une probabilité pour chaque suite possible. Il choisit un mot (souvent l'un des plus probables), l'ajoute à la phrase, puis recommence pour le mot suivant.</p>
<p class="note">Chiffres illustratifs.</p>`)}
<h3>Comment deviner le mot suivant donne de l'intelligence</h3>
<p>Pour bien deviner le mot suivant dans des milliards de textes, le modèle doit capter la grammaire, les faits, le raisonnement, le ton. Prédire la fin de « La capitale de l'Italie est… » oblige à « savoir » que c'est Rome.</p>
<p>C'est ainsi qu'un simple objectif (prédire la suite) produit des capacités surprenantes : traduire, résumer, écrire du code, expliquer.</p>
${N(`IA générative`,`Une IA qui produit (génère) du contenu nouveau : texte, image, son, code. Les LLM en font partie.`)}
${N(`Transformer`,`L'architecture (le plan de construction) utilisée par presque tous les LLM depuis 2017. Sa force : chaque mot peut « regarder » tous les autres mots du texte pour comprendre leur relation. Ce mécanisme s'appelle l'attention.`)}
${E(`<p>Dans « Marie a posé le livre sur la table parce qu'<b>il</b> était lourd », le mécanisme d'attention permet au modèle de relier « il » à « livre » et non à « table ».</p>`,`Exemple d'attention`)}
${K(`Un LLM est un réseau de neurones entraîné sur d'énormes quantités de textes pour prédire la suite d'un texte. Cette tâche simple lui fait acquérir des capacités de langage très riches.`)}`},

{t:`Comment un LLM est fabriqué`,b:`
<p>Un assistant comme Claude n'est pas fabriqué en une seule fois. Il passe par plusieurs étapes.</p>
${F([`Pré-entraînement|lire des milliards de textes`,`Ajustement|apprendre à suivre des instructions`,`Alignement|apprendre des retours humains`,`Assistant prêt`])}
<h3>1. Le pré-entraînement</h3>
<p>Le modèle lit une gigantesque quantité de textes et apprend à prédire la suite. On obtient un <b>modèle de base</b>. Il connaît beaucoup de choses, mais il ne sait pas répondre poliment à une question : il continue simplement le texte.</p>
${E(`<p>Si on écrit à un modèle de base « Quelle est la capitale de la France ? », il peut répondre « Quelle est la capitale de l'Espagne ? », car dans ses textes d'entraînement, les questions de quiz se suivent souvent.</p>`)}
<h3>2. L'ajustement (<i>fine-tuning</i>)</h3>
<p>On poursuit l'entraînement avec des exemples de dialogues soignés : une question, une bonne réponse. Le modèle apprend à se comporter en assistant.</p>
<h3>3. L'alignement</h3>
<p>Des humains comparent plusieurs réponses du modèle et indiquent la meilleure. Le modèle apprend de ces préférences : être utile, honnête et éviter les contenus dangereux. La technique la plus connue s'appelle <b>RLHF</b> (<i>Reinforcement Learning from Human Feedback</i>, apprentissage par renforcement à partir de retours humains).</p>
${A(`Un étudiant lit d'abord toute une bibliothèque (pré-entraînement). Il fait ensuite un stage où on lui montre comment répondre aux clients (ajustement). Enfin, son responsable commente ses réponses : « celle-ci est meilleure que celle-là » (alignement).`)}
${N(`Date limite des connaissances`,`Le modèle ne connaît que les textes lus pendant son entraînement. Tout ce qui s'est passé après lui est inconnu, sauf si on le lui fournit (par une recherche web ou un document, par exemple).`)}
${K(`Un assistant IA naît d'un pré-entraînement sur des textes, puis d'un ajustement sur des dialogues, puis d'un alignement grâce à des retours humains. Ses connaissances s'arrêtent à une date donnée.`)}`},

{t:`Le paysage de l'IA et ses métiers`,b:`
<p>Avant d'entrer dans la technique, voici une carte du terrain.</p>
<h3>Les grands fournisseurs de modèles</h3>
<p>Plusieurs entreprises entraînent des LLM : Anthropic (Claude), OpenAI (GPT), Google (Gemini), Mistral AI, Meta (Llama), entre autres. Chaque fournisseur propose souvent plusieurs tailles de modèles : des grands, plus intelligents mais plus lents et plus chers, et des petits, rapides et économiques.</p>
${D([[`Modèle fermé`,`Accessible uniquement via le service du fournisseur. On ne peut pas le télécharger.`],[`Modèle ouvert (<i>open weights</i>)`,`Les poids sont publiés. On peut l'installer sur ses propres serveurs, ce qui aide pour la confidentialité, mais demande des compétences et du matériel.`]],[`Type`,`Ce que cela veut dire`])}
${N(`Multimodal`,`Un modèle capable de traiter plusieurs types d'informations : texte, images, documents PDF, parfois le son.`)}
<h3>Les métiers</h3>
${D([[`Prompt engineer`,`Rédige et améliore les instructions données aux modèles. Teste, mesure et documente ce qui fonctionne.`],[`AI engineer`,`Construit des applications qui utilisent des modèles : appels par API, recherche dans les documents (RAG), agents, outils, évaluations, mise en production.`],[`Machine learning engineer`,`Entraîne ou ajuste des modèles, prépare les données, optimise les performances.`],[`Responsable de plateforme IA`,`Met en place l'infrastructure commune de l'entreprise : accès aux modèles, sécurité, suivi des coûts, règles d'usage. C'est le domaine du « harness » (module 8).`]],[`Métier`,`Rôle`])}
<p>Cette formation couvre les compétences des trois profils visés : prompt engineer (module 3), AI engineer (modules 4 à 7) et mise en place en entreprise (module 8). Elle ne vous apprend pas à entraîner un modèle de zéro : ce n'est pas nécessaire pour ces métiers.</p>
${E(`<p>Une chaîne d'hôtels veut répondre plus vite aux questions de ses clients.</p><ul><li>Le <b>prompt engineer</b> écrit les instructions : ton, règles, format de réponse.</li><li>L'<b>AI engineer</b> connecte le modèle aux conditions de réservation et au système de réservation.</li><li>Le <b>responsable de plateforme</b> s'assure que les données clients sont protégées, que les coûts sont suivis et que la qualité est mesurée.</li></ul>`)}
${K(`Il existe des modèles fermés et ouverts, grands et petits. Les métiers de l'IA appliquée consistent surtout à bien utiliser ces modèles, pas à les fabriquer.`)}`}
],
memo:[[`Intelligence artificielle`,`Programme qui réalise des tâches demandant de l'intelligence, en apprenant à partir d'exemples.`],[`Apprentissage automatique`,`Méthode par laquelle un modèle apprend ses règles à partir de données.`],[`Données`,`Exemples utilisés pour entraîner un modèle.`],[`Modèle`,`Résultat de l'entraînement : reçoit une entrée, produit une sortie.`],[`Entraînement`,`Phase où le modèle ajuste ses paramètres pour réduire ses erreurs.`],[`Inférence`,`Utilisation d'un modèle déjà entraîné pour obtenir une réponse.`],[`Réseau de neurones`,`Modèle composé de couches d'unités de calcul reliées entre elles.`],[`Paramètres (poids)`,`Nombres réglés pendant l'entraînement ; ils stockent les connaissances.`],[`Apprentissage profond`,`Réseaux de neurones avec beaucoup de couches.`],[`LLM`,`Grand modèle de langage, entraîné à prédire la suite d'un texte.`],[`Transformer`,`Architecture des LLM, fondée sur le mécanisme d'attention.`],[`Pré-entraînement`,`Lecture massive de textes ; produit un modèle de base.`],[`Fine-tuning`,`Entraînement complémentaire sur des exemples ciblés.`],[`RLHF`,`Alignement du modèle grâce aux préférences exprimées par des humains.`],[`Date limite des connaissances`,`Date après laquelle le modèle ne sait rien sans aide extérieure.`],[`Modèle ouvert`,`Modèle dont les poids sont publiés et installables chez soi.`],[`Multimodal`,`Capable de traiter texte, images et autres formats.`]]
});
