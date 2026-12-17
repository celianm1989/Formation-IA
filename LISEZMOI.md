# Formation IA : de zéro à AI engineer

- `index.html` : le site complet, autonome. Ouvrez-le dans un navigateur.
- `sources/` : les fichiers séparés pour modifier le contenu.
  - `m1.js` à `m8.js` : contenu des 8 modules (leçons et aide-mémoires).
  - `cert.js` : questions de la certification.
  - `helpers.js` : schémas et encadrés (analogie, exemple, nouveau terme, à retenir).
  - `app.js` : navigation, progression, certification.
  - `head.html`, `views.css` : en-tête et styles.
  - `build.py` : régénère `index.html` (`python3 sources/build.py`).

Hors de Claude, la progression est enregistrée dans le navigateur (localStorage).
La synchronisation par compte et le téléchargement du certificat ne fonctionnent que sur la page hébergée dans Claude.
