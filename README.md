# Presentation Quiz

Un quiz minimal en HTML/CSS/JS que vous pouvez personnaliser pour votre présentation.

Files:
- `index.html` — the main page
- `css/style.css` — styles
- `js/script.js` — quiz logic and questions array

Comment l'utiliser :
1. Ouvrez `index.html` dans un navigateur.
2. Modifiez `js/script.js`, remplacez le tableau `questions` par vos questions. Chaque objet question doit être `{ text: '...', choices: ['a','b','c'], correct: index }`.

Running a local server (recommended for some browsers):

```powershell
# From the project directory (Windows PowerShell):
python -m http.server 8000;
# Then open http://localhost:8000 in your browser
```

Tips:
- To add more questions, add objects to the array.
- To change correct answers, update `correct` to the index of the right choice (0-based).
- Change styles in `css/style.css` to fit your brand.

Exemples de questions (déjà incluses) :
1. Quel est l'objectif principal d'un CV selon la présentation ?
2. Quelle méthode est recommandée pour structurer une réponse en entretien ?
3. Quel est le rôle principal d'une lettre de motivation ?
4. Quel réseau social professionnel la présentation souligne-t-elle comme important ?
5. Quel conseil est donné pour le suivi après un entretien ?
6. Qu'est-ce que le 'personal branding' tel que décrit dans la présentation ?
7. Comment la présentation conseille-t-elle de repérer les offres pertinentes ?
8. Quel élément est recommandé d'inclure dans l'en-tête du CV ?
9. Quelle stratégie la présentation propose pour se préparer à l'entretien ?
10. Quel conseil la présentation donne-t-elle lors de la négociation du salaire ?
 
Exécuter un serveur local (recommandé) :
```powershell
# Depuis le dossier du projet (Windows PowerShell) :
python -m http.server 8000;
# Puis ouvrir http://localhost:8000 dans votre navigateur
```

License: Free to use and modify for the presentation.