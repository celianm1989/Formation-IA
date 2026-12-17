# Formation IA : de zéro à concepteur d’agents IA

Le premier parcours pratique est disponible depuis l’accueil : concevoir un prompt,
tester manuellement les réponses de deux versions, puis créer une skill réutilisable.
Les huit modules de cours existants restent accessibles dans la bibliothèque.

L’atelier ne lance aucun modèle : copiez les tests dans votre assistant habituel,
puis reportez les réponses et votre évaluation. Ses brouillons sont enregistrés
localement, séparément de la progression des cours et sans synchronisation par compte.
Utilisez des données fictives. Un export/import JSON permet de conserver le dossier.
La skill s’exporte en `SKILL.md`, accompagnée de `tests.json`, à placer dans un dossier
portant son nom technique et à installer selon les instructions d’un outil compatible
Agent Skills. L’export seul ne prouve pas la qualité ou le déclenchement de la skill.

- `index.html` : le site complet, autonome. Ouvrez-le dans un navigateur.
- `sources/` : les fichiers séparés pour modifier le contenu.
  - `m1.js` à `m8.js` : contenu des 8 modules (leçons et aide-mémoires).
  - `cert.js` : questions de la certification.
  - `helpers.js` : schémas et encadrés (analogie, exemple, nouveau terme, à retenir).
  - `app.js` : navigation, progression, certification.
  - `practice.js` : brief, prompts, carnet de tests, progression pratique et export de skills.
  - `head.html`, `views.css` : en-tête et styles.
  - `build.py` : régénère `index.html` (`python3 sources/build.py`).

Hors de Claude, la progression est enregistrée dans le navigateur (localStorage).
La synchronisation des cours par compte ne fonctionne que sur la page hébergée dans Claude.
Le QCM porte sur les cours de référence et délivre une attestation de connaissances,
distincte de la pratique de l’atelier. L’atelier indique une autoévaluation personnelle.

## Vérifications locales

- Reconstruire : `python sources/build.py`.
- Vérifier le suivi des versions, les évaluations et la restauration : `node tests/practice.test.cjs`.
- Tester le parcours complet dans Chrome : `node tests/browser.test.cjs`.
  Par défaut, le script utilise l’installation Windows de Chrome ; la variable
  `CHROME_PATH` permet de choisir un autre exécutable. Le serveur HTTP écoute
  uniquement sur l’interface locale, avec un profil de navigateur temporaire isolé.
