# Portfolio — Stany Biaya

Portfolio personnel moderne, responsive et rapide, conçu pour être publié gratuitement sur **GitHub Pages**.
Il est écrit en HTML5, CSS3 et JavaScript pur : aucun backend, aucune étape de compilation.

**Sections :** Accueil · À propos · Compétences · Projets · Parcours · Services · Contact

## Fonctionnalités

- Mode sombre et mode clair (préférence mémorisée dans le navigateur)
- Texte animé dans l'accueil, animations d'apparition au défilement, écran de chargement
- Menu fixe avec lien actif, menu mobile hamburger, bouton de retour en haut
- Cartes de compétences avec icônes (barres de niveau optionnelles)
- Projets avec filtres (Tous / Gestion / Web / Mobile)
- Timeline de parcours
- Formulaire de contact avec validation JavaScript (envoi par `mailto` ou via Formspree)
- SEO : balises `description`, Open Graph, Twitter Card et données structurées (JSON-LD)
- Accessibilité : lien d'évitement, navigation clavier, `aria-*`, respect de `prefers-reduced-motion`

## Structure du projet

```
portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/script.js
    ├── images/profile.jpg        ← photo provisoire à remplacer
    └── documents/CV.pdf          ← CV provisoire à remplacer
```

Seules deux ressources viennent d'Internet : les polices Google Fonts (Inter, Sora) et les icônes Font Awesome (CDN cdnjs).

## Lancer le projet en local

**Option 1 — la plus simple :** double-cliquez sur `index.html`.

**Option 2 — avec un petit serveur local** (comportement identique à GitHub Pages) :

```bash
cd portfolio
python -m http.server 8000
```

Puis ouvrez <http://localhost:8000>. (Sous VS Code, l'extension *Live Server* fait la même chose.)

## Personnaliser le portfolio

### 1. Coordonnées et réseaux sociaux

Ouvrez `assets/js/script.js` et complétez l'objet `CONFIG` en haut du fichier :

```js
const CONFIG = {
  email: 'prenom.nom@gmail.com',
  whatsapp: '243XXXXXXXXX',                       // chiffres uniquement, sans « + »
  github: 'https://github.com/votre-utilisateur',
  linkedin: 'https://www.linkedin.com/in/votre-profil',
  facebook: 'https://www.facebook.com/votre.profil',
  formEndpoint: ''                                // voir « Formulaire de contact »
};
```

Tant qu'une valeur est vide, le bouton correspondant reste grisé et affiche « À compléter » : aucun faux lien n'est publié. Les mises à jour s'appliquent automatiquement à l'accueil, à la section Contact et au pied de page.

### 2. Photo de profil

Remplacez `assets/images/profile.jpg` par votre photo en conservant le nom du fichier.
Format conseillé : portrait 4:5 (par exemple 800 × 1000 px), moins de 300 Ko.

### 3. CV

Remplacez `assets/documents/CV.pdf` par votre CV en PDF (même nom). Le bouton « Télécharger mon CV » le téléchargera sous le nom `CV-Stany-Biaya.pdf`.

### 4. Textes (À propos, Parcours, Services)

Tout se trouve dans `index.html`, repéré par des commentaires. Dans la section **Parcours**, remplacez les textes entre crochets (`[Période à compléter]`, `[Établissement à compléter]`…) par vos dates et établissements.

### 5. Compétences et niveaux

Les compétences sont des éléments `<li class="skill">`. Aucun niveau n'est affiché par défaut. Pour en afficher un, ajoutez `data-level` (0 à 100) :

```html
<li class="skill" data-level="70"> … </li>
```

Pour ajouter une compétence, copiez un `<li class="skill">` existant et changez l'icône (classes Font Awesome) et le nom.

### 6. Projets : modifier et ajouter

Chaque projet est une balise `<article class="card project-card">`. Pour en ajouter un, copiez-en une entière et modifiez :

- `data-category` : `gestion`, `web` ou `mobile` (utilisé par les filtres) ;
- le titre, la description et les technologies (`<li>` dans `.tags`) ;
- les liens : remplacez `href="#"` par l'adresse réelle du projet (bouton « Voir le projet ») et de son dépôt GitHub. Un `href="#"` est affiché comme « à compléter » ;
- la capture d'écran : placez l'image dans `assets/images/` (ex. `projet-1.jpg`), puis remplacez la ligne `<div class="project-placeholder">…</div>` par :

```html
<img src="assets/images/projet-1.jpg" alt="Capture d'écran du projet" loading="lazy">
```

- le badge « Exemple modifiable » : supprimez la ligne `<span class="badge">…</span>` lorsque le projet est réel.

Pour ajouter un nouveau filtre, ajoutez un bouton `data-filter="votre-categorie"` dans le bloc `.filters`.

### 7. Couleurs

Les couleurs sont regroupées en haut de `assets/css/style.css`, dans `:root` (thème sombre) et `[data-theme="light"]` (thème clair). Changez `--accent` et `--btn` pour modifier le bleu principal.

### 8. SEO et partage sur les réseaux sociaux

Dans le `<head>` de `index.html`, après publication, remplacez `VOTRE-UTILISATEUR` dans les balises `og:url` et `og:image` par votre nom d'utilisateur GitHub (ces deux adresses doivent être **absolues** pour que l'aperçu fonctionne). Vous pouvez remplacer l'image de partage par une image dédiée de 1200 × 630 px.

## Formulaire de contact

GitHub Pages ne traite pas les formulaires : deux options sont prévues.

- **Par défaut (aucune configuration en plus de `email`)** : le formulaire est validé, puis ouvre l'application e-mail de l'utilisateur avec le message pré-rempli (`mailto`).
- **Avec un service externe (Formspree, gratuit)** : créez un formulaire sur <https://formspree.io>, copiez son adresse (du type `https://formspree.io/f/xxxxxxx`) et collez-la dans `CONFIG.formEndpoint`. Les messages arrivent alors dans votre boîte e-mail sans ouvrir d'application.

## Publier sur GitHub Pages

### Étape 1 — Créer le dépôt

1. Créez un compte sur <https://github.com> si nécessaire.
2. Cliquez sur **New repository**.
3. Nom du dépôt : `portfolio` (ou `VOTRE-UTILISATEUR.github.io` pour obtenir l'adresse racine `https://VOTRE-UTILISATEUR.github.io/`).
4. Choisissez **Public**, ne cochez aucune option d'initialisation (pas de README, ni de .gitignore), puis **Create repository**.

### Étape 2 — Envoyer les fichiers

Installez [Git](https://git-scm.com), puis, dans le dossier du portfolio :

```bash
git init
git add .
git commit -m "Premier commit : portfolio"
git branch -M main
git remote add origin https://github.com/VOTRE-UTILISATEUR/portfolio.git
git push -u origin main
```

Remplacez `VOTRE-UTILISATEUR` (et `portfolio` si vous avez choisi un autre nom de dépôt). Au premier envoi, GitHub demande de vous authentifier (navigateur ou jeton d'accès personnel).

### Étape 3 — Activer GitHub Pages

1. Dans le dépôt : **Settings → Pages**.
2. Sous **Build and deployment**, choisissez **Source : Deploy from a branch**.
3. Branche : **main**, dossier : **/ (root)**, puis **Save**.
4. Après une à deux minutes, le site est disponible à l'adresse :
   `https://VOTRE-UTILISATEUR.github.io/portfolio/`

### Mettre à jour le site

```bash
git add .
git commit -m "Mise à jour du portfolio"
git push
```

## Liste de contrôle avant publication

- [ ] `CONFIG` renseigné (e-mail, WhatsApp, GitHub, LinkedIn, Facebook)
- [ ] Photo `profile.jpg` et CV `CV.pdf` remplacés
- [ ] Textes du Parcours complétés
- [ ] Projets réels : liens, captures, badge « Exemple modifiable » retiré
- [ ] `og:url` et `og:image` mis à jour avec votre adresse GitHub Pages
- [ ] Test sur smartphone et en mode clair / sombre

## Licence

Code libre d'utilisation pour votre portfolio personnel. Les polices (Google Fonts) et icônes (Font Awesome Free) restent soumises à leurs licences respectives.
