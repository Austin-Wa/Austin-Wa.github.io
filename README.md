# Mettre le site en ligne
1. Sur github.com, créez un dépôt public nommé VOTRE-NOM-UTILISATEUR.github.io
2. "Add file" > "Upload files" : déposez index.html, data.js et README.md à la racine, puis "Commit changes".
3. Settings > Pages : source "Deploy from a branch", branche main, dossier / (root).
4. Après quelques minutes : https://VOTRE-NOM-UTILISATEUR.github.io

# Ajouter un article ou un mémoire
Ouvrez data.js sur GitHub, cliquez sur le crayon, ajoutez une ligne, puis "Commit changes".

    { year: 2027, status: "Submitted", title: "Titre", authors: "Auteurs", venue: "Revue", link: "" },

Pour joindre un PDF, créez un dossier papers/ et mettez link: "papers/nom.pdf".

# Déposer des données
Sur GitHub, "Add file" > "Upload files", puis glissez le dossier datasets/mon-article (25 Mo maximum par fichier par le navigateur).
Dans data.js, mettez data: "datasets/mon-article".
Tout ce qui est dans un dépôt public est visible par tous, même sans lien sur le site.
Ne déposez jamais de données personnelles ou confidentielles, ni d'articles sous embargo.
Gros jeux de données : utilisez Zenodo (qui donne un DOI) et mettez ce DOI dans link.
