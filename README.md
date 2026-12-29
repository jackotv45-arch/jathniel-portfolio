# Portfolio JATHNIEL

Portfolio interactif avec bureau, fenêtres et animations. Les projets ouvrent leurs sites Vercel.

## Démarrage

Installe Node.js 20.19 ou 22.12 ou une version plus récente.

    npm install
    npm run dev

Ouvre l’adresse affichée, puis clique sur l’écran d’accueil.

## Modifier le contenu

Le fichier src/portfolio.config.js regroupe le profil, les coordonnées et les huit projets. Chaque projet accepte un titre, une catégorie, une description, une image de couverture et une adresse de site.

Les images se trouvent dans public/assets. Le fond et l’avatar sont des visuels 3D originaux. Les couvertures proviennent de captures des sites indiqués.

## Production

    npm run build
    npm run preview

Pour Vercel, importe le dossier du projet et utilise le preset Vite avec dist comme dossier de sortie. La configuration vercel.json est fournie.
