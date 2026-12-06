### Plant Digital Nursery

Site web statique qui explique, étape par étape, comment réaliser une pépinière de laitue et préparer la mise en place d'une culture vivrière.

### Pourquoi ce projet ?

La pépinière est la première étape d'une production maraîchère : elle donne des plants sains et vigoureux, qui reprennent mieux au champ, et elle évite de gaspiller des semences coûteuses. Pourtant, ses règles sont dispersées dans des fiches techniques longues et peu visuelles.

Ce site les rassemble de façon courte et illustrée, pour des visiteurs d'un salon de vulgarisation agricole qui découvrent la pépinière sans connaissances préalables.

### Quel intérêt ?

Pédagogique : 6 étapes claires, avec des images, des capsules vidéo de 40 secondes maximum et de petits textes (environ 80 % d'images, 20 % de texte).
Fiable : le contenu agronomique s'appuie sur des sources citées (CIRAD/WorldVeg, fiches techniques de chambres d'agriculture, projet INTEGRE, MAPAQ).
Agritech : le projet s'inscrit dans une démarche numérique : capteurs de suivi de la pépinière, panneaux d'identification découpés au laser et repérage par drone de la parcelle de repiquage. [À adapter à ce que vous avez réellement réalisé.]
Accessible : navigation simple, images avec descriptions, lecture possible sur téléphone.

### Les 6 étapes présentées:

1. Choix et aménagement du site;
2. Installation des infrastructures (ombrage);
3. Préparation du substrat;
4. Semis;
5. Entretien et suivi phytosanitaire;
6. Endurcissement.

### Comment le site est construit ?

| Exigence du brief | Réalisation |
|---|---|
|HTML5 et balises sémantiques |	header, nav, main, section, figure, figcaption, footer|
| CSS3 | Fichier CSS  unique, mise en page avec Flexbox, adaptation aux petits écrans avec une règle @media |
| Animation CSS	| [Décrire : transitions au survol, @keyframes, etc.] |
| Manipulation du DOM avec JavaScript | [Décrire : par exemple affichage ou masquage d'un contenu, menu, etc.]
|Aucun framework ni bibliothèque	| HTML, CSS et JavaScript natifs uniquement |
|Header de navigation |	Menu fixe en haut de page, avec un lien de retour au menu sur chaque étape |
| Menu vers les étapes	| Images ou liens cliquables qui ouvrent la page de l'étape, vers un id précis |
| Liens externes	| Articles et vidéos de référence [à lister] |
| Convention de nommage	| Fichiers, classes et id en minuscules, sans accent, séparés par des tirets |

## Fichiers fournis
```
Brief-projet-2-Plant-Digital-Nursery/
├── images/
├── videos/          
├── contact.html   
├── etapes.html
├── index.html
├── menu.html
├── ressources.html
├── script.js
└── style.css              
```


### Sources agronomiques
1. Yarou B. B. et al., Comment réussir sa pépinière en maraîchage, CIRAD/WorldVeg, 2023.
2. CRA Niamey et FCMN, Fiche technique pour la culture de la laitue, 2023.
3. Chambres d'agriculture, Culture biologique des laitues, 2013.
4. Projet INTEGRE, Fiche technique en agriculture biologique : la pépinière.
5. Leblanc M., L'endurcissement des transplants de légumes, MAPAQ.