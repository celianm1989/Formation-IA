# Formation IA : de zéro à concepteur d’agents IA

La formation contient huit modules, des exemples corrigés et des fiches mémoire. Le cours sur les prompts utilise les balises pour séparer données, consignes et format attendu.

- `index.html` : le site complet, autonome. Ouvrez-le dans un navigateur.
- `sources/` : les fichiers séparés pour modifier le contenu.
  - `m1.js` à `m8.js` : contenu des 8 modules (leçons et aide-mémoires).
  - `cert.js` : questions de la certification.
  - `helpers.js` : schémas et encadrés (analogie, exemple, nouveau terme, à retenir).
  - `app.js` : navigation, progression, certification.
  - `head.html`, `views.css` : en-tête et styles.
  - `build.py` : régénère `index.html` (`python3 sources/build.py`).

Hors de Claude, la progression est enregistrée dans le navigateur (localStorage).
La synchronisation des cours par compte ne fonctionne que sur la page hébergée dans Claude.
Le QCM porte sur les cours de référence et délivre une attestation de connaissances.

## Vérifications locales

- Reconstruire : `python sources/build.py`.
- Tester le parcours complet dans Chrome : `node tests/browser.test.cjs`.
  Par défaut, le script utilise l’installation Windows de Chrome ; la variable
  `CHROME_PATH` permet de choisir un autre exécutable. Le serveur HTTP écoute
  uniquement sur l’interface locale, avec un profil de navigateur temporaire isolé.
