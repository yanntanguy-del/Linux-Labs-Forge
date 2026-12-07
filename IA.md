Reconstitution du cours fait par Chatgpt :

# Linux Labs Forge — Cahier de formation complet

**Formation pratique : de l'installation des outils à la mise en ligne de la plateforme**

Objectif : construire toi-même une plateforme d'apprentissage Linux interactive, comprendre chaque technologie utilisée et être capable d'expliquer le fonctionnement de ton application.

---

# Sommaire

1. Préparer l'environnement de développement
2. Comprendre Linux et utiliser le terminal
3. Construire la structure HTML
4. Mettre en forme le projet avec CSS
5. Ajouter les interactions avec JavaScript
6. Apprendre TypeScript
7. Construire l'interface avec React
8. Organiser le design avec Tailwind CSS
9. Créer le serveur avec Node.js et Express
10. Isoler les environnements Linux avec Docker
11. Connecter le terminal avec WebSocket
12. Construire le Lab Builder
13. Tester et sécuriser l'application
14. Déployer le projet et préparer le portfolio

# 1. Mission 1 — Préparer l'environnement de développement

## 1.1 Objectif

Avant de développer une application, il faut préparer l'ordinateur et comprendre les outils qui vont permettre de créer, exécuter, tester et sauvegarder le projet.

Ton environnement de travail repose sur :

- Windows 11 : système d'exploitation.
- Visual Studio Code : éditeur de code.
- Un navigateur : affichage et test du site.
- Git : suivi des modifications du projet.
- GitHub : hébergement du dépôt Git.
- Node.js : environnement d'exécution JavaScript.
- npm : gestionnaire de paquets JavaScript.
- Docker Desktop : exécution d'environnements Linux isolés.

Tu connais déjà Linux et Git/GitHub. Nous allons nous appuyer sur ces connaissances.

## 1.2 Comprendre les outils

### Visual Studio Code

Visual Studio Code, souvent abrégé en VS Code, est un éditeur de code.

Il permet notamment de :

- créer et modifier des fichiers ;
- organiser les dossiers du projet ;
- rechercher du texte dans plusieurs fichiers ;
- ouvrir un terminal intégré ;
- détecter certaines erreurs ;
- installer des extensions.

Quelques notions de son interface :

| Élément | Rôle |
|---|---|
| Explorer | Affiche les dossiers et fichiers |
| Search | Recherche du texte dans le projet |
| Source Control | Affiche les modifications suivies par Git |
| Terminal | Permet d'exécuter des commandes |
| Extensions | Permet d'ajouter des fonctionnalités |

Une extension est un complément qui ajoute des fonctions à VS Code. Elle n'est pas nécessairement indispensable au fonctionnement de ton application.

### Le terminal

Le terminal permet de communiquer avec le système en écrivant des commandes.

Sous Windows, tu peux utiliser notamment :

- PowerShell ;
- l'invite de commandes ;
- le terminal intégré de VS Code.

Une commande peut servir à naviguer dans les dossiers, créer des fichiers, lancer un programme ou vérifier une installation.

Il faut distinguer le terminal de l'éditeur : VS Code sert à écrire le code, tandis que le terminal sert à exécuter des commandes.

### Git

Git est un système de gestion de versions.

Il permet de conserver l'historique des modifications d'un projet.

Quelques notions essentielles :

- **Dépôt** : dossier dont les modifications sont suivies par Git.
- **Commit** : sauvegarde d'un ensemble de modifications dans l'historique.
- **Branche** : ligne de développement indépendante.
- **Merge** : opération qui rassemble des modifications de plusieurs branches.
- **Remote** : dépôt distant associé au dépôt local.
- **Push** : envoi des commits vers le dépôt distant.
- **Pull** : récupération et intégration des changements distants.

Git fonctionne localement sur ton ordinateur. GitHub héberge des dépôts Git à distance. Les deux outils sont complémentaires, mais différents.

### Node.js

JavaScript est un langage de programmation initialement conçu pour être exécuté dans les navigateurs.

Node.js permet d'exécuter JavaScript en dehors du navigateur, par exemple dans un terminal ou sur un serveur.

Il sera notamment utilisé plus tard pour le backend de Linux Labs Forge.

### npm

npm est le gestionnaire de paquets fourni avec Node.js.

Un paquet est du code réutilisable que tu peux ajouter à ton projet.

npm permet notamment de :

- installer des dépendances ;
- mettre à jour des paquets ;
- supprimer des paquets ;
- exécuter des scripts définis dans `package.json`.

Il ne faut pas confondre Node.js et npm : Node.js exécute JavaScript, npm gère les paquets et les scripts du projet.

### Docker Desktop

Docker permet d'exécuter des applications dans des conteneurs.

Un conteneur est un environnement isolé qui contient une application et ce dont elle a besoin pour fonctionner.

Pour Linux Labs Forge, Docker servira plus tard à fournir un environnement Linux distinct à chaque session de laboratoire.

Docker Desktop permet d'utiliser Docker sur Windows. Sous Windows, son fonctionnement s'appuie généralement sur WSL 2.

## 1.3 Installation des logiciels

Télécharge les logiciels depuis leurs sites officiels :

- Visual Studio Code : https://code.visualstudio.com/
- Node.js : https://nodejs.org/
- Git : https://git-scm.com/
- Docker Desktop : https://www.docker.com/products/docker-desktop/

Pour Node.js, privilégie la version LTS (Long Term Support), conçue pour bénéficier d'une période de maintenance prolongée.

Pendant l'installation :

1. Suis l'assistant d'installation.
2. Conserve les options recommandées si tu ne sais pas à quoi sert une option particulière.
3. Vérifie que les commandes sont accessibles depuis le terminal.
4. Redémarre le terminal après une installation si une commande n'est pas reconnue.

Docker Desktop nécessite une configuration compatible avec la virtualisation et WSL 2. Si Docker ne démarre pas, il faudra vérifier ces prérequis plutôt que réinstaller tous les logiciels.

## 1.4 Vérifier les installations

Ouvre le terminal intégré de VS Code.

Exécute séparément les commandes suivantes :

| Commande | Fonction |
|---|---|
| `git --version` | Affiche la version de Git |
| `node -v` | Affiche la version de Node.js |
| `npm -v` | Affiche la version de npm |
| `docker --version` | Affiche la version du client Docker |

Une version affichée signifie que le terminal trouve la commande. Cela ne garantit pas à lui seul que tous les composants fonctionnent.

Pour Docker, il faut également vérifier que Docker Desktop est démarré et que le moteur Docker répond.

## 1.5 Créer le dossier du projet

Le projet doit être organisé dans un dossier principal nommé :

`Linux-Labs-Forge`

Ce dossier contiendra les différentes parties de l'application.

Pour l'instant, tu vas créer le dossier principal et l'ouvrir dans VS Code.

Dans VS Code :

1. Ouvre le menu **File**.
2. Choisis **Open Folder**.
3. Crée ou sélectionne le dossier `Linux-Labs-Forge`.
4. Ouvre-le.
5. Vérifie qu'il apparaît dans l'explorateur de fichiers de VS Code.

Le dossier ouvert est la racine du projet. Les chemins relatifs que tu utiliseras dans le terminal seront généralement interprétés à partir de cette racine.

## 1.6 Comprendre les chemins

Un chemin permet de désigner l'emplacement d'un fichier ou d'un dossier.

Exemple de chemin Windows :

`C:\Users\Utilisateur\Documents\Linux-Labs-Forge`

Un chemin absolu décrit l'emplacement complet depuis la racine du système.

Un chemin relatif décrit un emplacement par rapport au dossier courant.

Exemples :

- `frontend` : dossier frontend situé dans le dossier courant.
- `frontend/index.html` : fichier index.html situé dans frontend.
- `../` : dossier parent du dossier courant.

Cette distinction sera importante pour les imports, les liens entre fichiers et les commandes du terminal.

## 1.7 Comprendre la structure du projet

Nous allons séparer progressivement les différentes responsabilités de l'application.

| Partie | Responsabilité |
|---|---|
| Frontend | Interface visible par l'utilisateur |
| Backend | Traitement des demandes et logique serveur |
| Environnement Linux | Exécution isolée des laboratoires |

Le frontend et le backend ne doivent pas être confondus : le frontend affiche l'interface, le backend traite les demandes et communique avec les autres services.

## 1.8 Travail pratique

À réaliser :

1. Vérifie que VS Code est installé.
2. Vérifie Git, Node.js, npm et Docker.
3. Crée le dossier `Linux-Labs-Forge`.
4. Ouvre ce dossier dans VS Code.
5. Ouvre le terminal intégré.
6. Vérifie que le terminal se trouve bien dans le dossier du projet.

**Validation :** tu dois pouvoir expliquer le rôle de VS Code, Git, GitHub, Node.js, npm et Docker. Tu dois également pouvoir montrer ton dossier de projet ouvert dans VS Code.

---

# 2. Mission 2 — Comprendre Linux et utiliser le terminal

## 2.1 Objectif

Linux Labs Forge est une plateforme destinée à apprendre Linux. Il faut donc comprendre les commandes que les futurs laboratoires vont enseigner.

Un terminal permet d'interagir avec le système à l'aide de commandes.

Une commande est généralement composée d'un nom, d'options et éventuellement d'arguments.

Exemple conceptuel :

`commande option argument`

- La commande indique l'action.
- L'option modifie le comportement.
- L'argument désigne généralement la cible de l'action.

## 2.2 Les commandes fondamentales

| Commande | Fonction |
|---|---|
| `pwd` | Affiche le répertoire courant |
| `ls` | Liste les fichiers et dossiers |
| `cd` | Change de répertoire |
| `mkdir` | Crée un dossier |
| `touch` | Crée un fichier vide sur les systèmes qui proposent cette commande |
| `cat` | Affiche le contenu d'un fichier |
| `cp` | Copie un fichier ou un dossier |
| `mv` | Déplace ou renomme un élément |
| `rm` | Supprime un élément |
| `chmod` | Modifie les permissions |
| `grep` | Recherche du texte dans un contenu |

Certaines commandes et options peuvent différer selon le shell ou le système utilisé. Les laboratoires Linux utiliseront un environnement Linux, pas PowerShell.

## 2.3 Chemins et navigation

Un répertoire est un autre nom pour un dossier.

Le répertoire courant est le dossier dans lequel le terminal travaille actuellement.

Il faut savoir distinguer :

- `.` : répertoire courant ;
- `..` : répertoire parent ;
- `/` : racine du système Linux ;
- `~` : répertoire personnel de l'utilisateur.

## 2.4 Permissions Linux

Linux associe des permissions aux fichiers et dossiers.

Les trois permissions fondamentales sont :

| Permission | Signification |
|---|---|
| `r` | Read : lire |
| `w` | Write : écrire |
| `x` | Execute : exécuter ou traverser un dossier |

Les permissions sont définies pour trois catégories :

- propriétaire ;
- groupe ;
- autres utilisateurs.

`chmod` permet de modifier les permissions.

Les permissions peuvent être exprimées avec des lettres ou une notation numérique. Par exemple, la notation numérique repose sur l'addition de valeurs associées aux permissions.

Il faudra comprendre la différence entre les droits de lecture, d'écriture et d'exécution avant de créer les laboratoires consacrés aux permissions.

## 2.5 Recherche avec grep

`grep` recherche une expression dans un texte.

Il peut être utilisé pour :

- retrouver un mot dans un fichier ;
- rechercher une expression dans plusieurs fichiers ;
- afficher les lignes qui correspondent à un motif.

Les expressions régulières permettent ensuite de rechercher des motifs plus complexes.

## 2.6 Travail pratique

Dans un environnement Linux :

1. Crée un dossier `linux-training`.
2. Crée trois sous-dossiers.
3. Crée un fichier dans chacun.
4. Écris du texte dans un fichier.
5. Copie un fichier.
6. Déplace ou renomme un fichier.
7. Modifie les permissions d'un fichier.
8. Recherche un mot dans son contenu avec `grep`.

**Validation :** tu dois pouvoir expliquer chaque commande et retrouver le résultat de tes manipulations sans suivre une procédure copiée.

---

# 3. Mission 3 — Construire la structure HTML

## 3.1 Comprendre HTML

HTML signifie HyperText Markup Language.

HTML est un langage de balisage. Il sert à structurer le contenu d'une page web.

Il permet de définir :

- les titres ;
- les paragraphes ;
- les liens ;
- les boutons ;
- les images ;
- les listes ;
- les différentes parties d'une page.

HTML ne sert pas à définir le design complet de la page. Cette responsabilité revient principalement au CSS.

## 3.2 Comprendre une balise

Une balise HTML est généralement composée :

- d'une balise ouvrante ;
- d'un contenu ;
- d'une balise fermante.

Une balise ouvrante indique le début d'un élément. Une balise fermante indique sa fin.

Certaines balises sont dites vides : elles ne contiennent pas de contenu et n'ont pas de balise fermante classique. C'est notamment le cas de `img`, `meta` et `link`.

## 3.3 Structure du document

Les éléments fondamentaux sont :

| Élément | Rôle |
|---|---|
| `<!DOCTYPE html>` | Indique l'utilisation de HTML5 |
| `html` | Élément racine du document |
| `head` | Contient les métadonnées |
| `meta` | Définit des métadonnées |
| `title` | Définit le titre de l'onglet |
| `body` | Contient le contenu de la page |

### Attributs importants

Un attribut apporte une information supplémentaire à un élément HTML.

Exemples :

- `charset` : définit l'encodage du document ;
- `name` : indique le nom d'une métadonnée ;
- `content` : définit sa valeur ;
- `href` : indique une destination ou une ressource ;
- `src` : indique la source d'une ressource ;
- `alt` : fournit une alternative textuelle à une image ;
- `id` : donne un identifiant unique dans le document ;
- `class` : associe un élément à une ou plusieurs classes.

Les attributs sont placés dans la balise ouvrante.

## 3.4 Les titres et paragraphes

Les titres vont de `h1` à `h6`.

Ils représentent une hiérarchie de titres, et non simplement des tailles de texte.

- `h1` : titre principal de la page ou de son contenu principal ;
- `h2` : titre de niveau inférieur ;
- `h3` : sous-partie d'un `h2` ;
- les niveaux suivants permettent d'approfondir la hiérarchie.

`p` représente un paragraphe.

Il faut organiser les titres selon le sens du contenu, et non choisir une balise uniquement pour obtenir une taille visuelle.

## 3.5 Les éléments sémantiques

Les balises sémantiques donnent un sens à la structure de la page.

| Balise | Rôle |
|---|---|
| `header` | En-tête d'une page ou d'une section |
| `nav` | Zone de navigation |
| `main` | Contenu principal |
| `section` | Regroupement thématique |
| `article` | Contenu autonome |
| `footer` | Pied de page |

### Différence entre section, article et div

`section` regroupe du contenu autour d'un même thème.

`article` représente un contenu qui peut être compris indépendamment du reste de la page.

`div` est un conteneur générique sans signification sémantique particulière.

Il ne faut pas utiliser `div` partout si une balise sémantique décrit mieux le contenu.

## 3.6 Les liens

La balise `a` crée un lien.

Son attribut `href` indique la destination.

Deux grandes situations :

- lien externe : mène vers une autre adresse web ;
- lien interne : mène vers une partie du document ou une ressource locale.

Un identifiant `id` peut servir de destination à un lien interne.

Un identifiant doit être unique dans le document.

## 3.7 Les listes

`ul` crée une liste non ordonnée.

`ol` crée une liste ordonnée.

`li` représente un élément de liste.

Utilise une liste lorsque plusieurs éléments appartiennent à un même ensemble.

## 3.8 Les boutons

`button` représente un bouton interactif.

Son attribut `type` peut notamment prendre les valeurs suivantes :

- `button` : bouton d'action classique ;
- `submit` : soumission d'un formulaire ;
- `reset` : réinitialisation des champs d'un formulaire.

Il est préférable de préciser le type du bouton pour éviter les comportements involontaires lorsqu'il se trouve dans un formulaire.

## 3.9 Images

La balise `img` permet d'intégrer une image.

Attributs principaux :

- `src` : chemin de l'image ;
- `alt` : description alternative ;
- `width` : largeur ;
- `height` : hauteur.

Le texte `alt` est important pour l'accessibilité et lorsque l'image ne peut pas être affichée.

## 3.10 Construire la page de Linux Labs Forge

Le fichier concerné est :

`frontend/index.html`

La page doit progressivement contenir :

- un en-tête avec le nom du projet ;
- une navigation ;
- une section d'accueil ;
- une section présentant les laboratoires ;
- une section À propos ;
- un pied de page avec le lien vers GitHub.

La navigation doit utiliser des liens internes cohérents avec les identifiants des sections.

**Travail pratique :** construis et organise toi-même la page en utilisant les balises étudiées. Ne cherche pas encore à reproduire le design final.

**Validation :** le document doit avoir une structure correcte, des titres hiérarchisés, une navigation fonctionnelle et des sections identifiables.

---

# 4. Mission 4 — Mettre en forme avec CSS

## 4.1 Comprendre CSS

CSS signifie Cascading Style Sheets.

Il permet de définir l'apparence des éléments HTML.

Il contrôle notamment :

- les couleurs ;
- les polices ;
- les dimensions ;
- les espacements ;
- les bordures ;
- la disposition ;
- les animations ;
- l'adaptation aux écrans.

Le fichier du projet est :

`frontend/style.css`

Il doit être relié au document HTML avec un élément `link`.

## 4.2 Comprendre une règle CSS

Une règle CSS comprend :

- un sélecteur ;
- une déclaration ;
- une propriété ;
- une valeur.

Le sélecteur désigne les éléments ciblés.

La propriété indique ce qui doit être modifié.

La valeur définit le résultat souhaité.

## 4.3 Les sélecteurs

| Sélecteur | Fonction |
|---|---|
| `h1` | Cible les éléments h1 |
| `p` | Cible les paragraphes |
| `button` | Cible les boutons |
| `.container` | Cible les éléments de classe container |
| `#header` | Cible l'élément dont l'identifiant est header |
| `a:hover` | Cible un lien lorsque la souris le survole |
| `.container article` | Cible les articles descendants de container |

Un espace entre deux sélecteurs indique une relation de descendant.

## 4.4 Les propriétés fondamentales

| Propriété | Fonction |
|---|---|
| `color` | Couleur du texte |
| `background-color` | Couleur du fond |
| `font-family` | Famille de police |
| `font-size` | Taille du texte |
| `font-weight` | Épaisseur du texte |
| `width` | Largeur |
| `height` | Hauteur |
| `min-width` | Largeur minimale |
| `max-width` | Largeur maximale |
| `margin` | Espacement extérieur |
| `padding` | Espacement intérieur |
| `border` | Bordure |
| `border-radius` | Arrondi des coins |
| `box-shadow` | Ombre |
| `display` | Mode d'affichage |

Les propriétés dimensionnelles utilisent souvent des unités :

- `px` : pixels CSS ;
- `%` : pourcentage de la dimension de référence ;
- `rem` : unité relative à la taille de police racine ;
- `em` : unité relative à la taille de police de référence de l'élément ;
- `vw` : pourcentage de la largeur de la fenêtre ;
- `vh` : pourcentage de la hauteur de la fenêtre.

## 4.5 Le modèle de boîte

Chaque élément HTML peut être représenté comme une boîte composée de quatre parties :

1. Content : contenu ;
2. Padding : espace intérieur ;
3. Border : bordure ;
4. Margin : espace extérieur.

La propriété `box-sizing` permet de modifier la façon dont les dimensions sont calculées.

Avec `content-box`, la largeur définie concerne le contenu.

Avec `border-box`, la largeur inclut le contenu, le padding et la bordure.

Cette différence est importante pour maîtriser les dimensions des cartes et des conteneurs.

## 4.6 Flexbox

Flexbox est un système de mise en page unidimensionnel.

Il permet d'organiser des éléments sur une ligne ou une colonne.

Propriétés principales du conteneur :

| Propriété | Fonction |
|---|---|
| `display: flex` | Active Flexbox |
| `flex-direction` | Définit l'axe principal |
| `justify-content` | Répartit les éléments sur l'axe principal |
| `align-items` | Aligne les éléments sur l'axe secondaire |
| `flex-wrap` | Autorise le retour à la ligne |
| `gap` | Définit l'espace entre les éléments |

Valeurs de `flex-direction` :

- `row` : ligne ;
- `row-reverse` : ligne inversée ;
- `column` : colonne ;
- `column-reverse` : colonne inversée.

Valeurs courantes de `justify-content` :

- `flex-start` ;
- `flex-end` ;
- `center` ;
- `space-between` ;
- `space-around` ;
- `space-evenly`.

Valeurs courantes de `align-items` :

- `stretch` ;
- `flex-start` ;
- `flex-end` ;
- `center` ;
- `baseline`.

Propriétés des éléments enfants :

- `flex-grow` : capacité à grandir ;
- `flex-shrink` : capacité à rétrécir ;
- `flex-basis` : dimension de base ;
- `flex` : raccourci pour plusieurs propriétés flexibles.

`flex-grow` est un nombre sans unité. Il ne représente pas une largeur en pixels.

## 4.7 Survol et curseurs

La pseudo-classe `:hover` permet de modifier l'apparence d'un élément lorsque le pointeur le survole.

La propriété `cursor` définit l'apparence du curseur.

Quelques valeurs :

| Valeur | Apparence ou fonction |
|---|---|
| `auto` | Laisse le navigateur choisir |
| `default` | Curseur standard |
| `pointer` | Indique un élément cliquable |
| `text` | Indique une zone de texte |
| `wait` | Indique une attente |
| `help` | Indique une aide |
| `not-allowed` | Indique une action interdite |
| `move` | Indique un déplacement |
| `grab` | Indique une possibilité de saisie |
| `grabbing` | Indique une saisie en cours |
| `crosshair` | Curseur en croix |
| `e-resize` | Redimensionnement vers l'est |

Une valeur incorrecte n'est pas interprétée comme un curseur valide.

## 4.8 Transitions

Une transition permet de faire évoluer progressivement une propriété CSS.

Propriétés :

- `transition-property` : propriété à animer ;
- `transition-duration` : durée ;
- `transition-timing-function` : évolution de la vitesse ;
- `transition-delay` : délai avant le début.

Valeurs courantes de `transition-timing-function` :

- `ease` : démarrage et fin progressifs ;
- `linear` : vitesse constante ;
- `ease-in` : démarrage lent ;
- `ease-out` : fin lente ;
- `ease-in-out` : début et fin lents.

Les durées utilisent généralement `s` ou `ms`.

La transition doit généralement être définie dans l'état normal de l'élément pour fonctionner aussi bien à l'arrivée du pointeur qu'à son départ.

## 4.9 Ombres et transformations

`box-shadow` ajoute une ombre à un élément.

Ses paramètres permettent de définir notamment :

- le décalage horizontal ;
- le décalage vertical ;
- le flou ;
- l'étalement ;
- la couleur.

`transform` permet de transformer visuellement un élément.

Exemples de fonctions :

- `translate()` : déplacement ;
- `translateX()` : déplacement horizontal ;
- `translateY()` : déplacement vertical ;
- `scale()` : changement d'échelle ;
- `rotate()` : rotation.

## 4.10 Responsive design

Le responsive design adapte l'interface à différentes tailles d'écran.

Les media queries permettent d'appliquer des règles CSS selon certaines conditions.

Exemple de principe :

- écran large : plusieurs cartes sur une ligne ;
- écran étroit : cartes empilées verticalement.

`max-width` permet de définir une condition basée sur une largeur maximale.

`min-width` permet de définir une condition basée sur une largeur minimale.

## 4.11 Travail pratique

Dans `frontend/style.css`, construis progressivement :

1. Le style général de la page.
2. La présentation de l'en-tête.
3. La disposition de la navigation.
4. L'apparence des sections.
5. La disposition des cartes.
6. Le style des boutons.
7. Les effets de survol.
8. Le comportement sur petit écran.

Teste régulièrement avec les outils de développement du navigateur et le mode responsive.

**Validation :** la page doit rester lisible, les cartes doivent s'organiser correctement et les boutons doivent avoir des états visuels cohérents.

---

# 5. Mission 5 — Ajouter les interactions avec JavaScript

## 5.1 Comprendre JavaScript

JavaScript est un langage de programmation qui permet d'ajouter de la logique et des interactions à une page web.

Dans Linux Labs Forge, il sert notamment à :

- détecter les clics ;
- sélectionner un laboratoire ;
- afficher du contenu dynamiquement ;
- gérer les données des laboratoires ;
- vérifier les actions de l'utilisateur ;
- mettre à jour l'interface.

Le fichier concerné est :

`frontend/script.js`

## 5.2 Variables

Une variable permet de conserver une valeur.

`const` déclare une variable dont la référence ne sera pas réaffectée.

`let` déclare une variable qui pourra être réaffectée.

`var` est une ancienne manière de déclarer des variables, avec des règles de portée différentes. Pour ce projet, privilégie `const` et `let`.

Types de valeurs courants :

- string : texte ;
- number : nombre ;
- boolean : vrai ou faux ;
- undefined : valeur non définie ;
- null : absence volontaire de valeur ;
- object : objet ;
- array : tableau.

## 5.3 Opérateurs

Opérateurs arithmétiques :

- `+` ;
- `-` ;
- `*` ;
- `/` ;
- `%` ;
- `**`.

Opérateurs de comparaison :

- `===` : égalité stricte ;
- `!==` : différence stricte ;
- `>` ;
- `<` ;
- `>=` ;
- `<=`.

Opérateurs logiques :

- `&&` : ET ;
- `||` : OU ;
- `!` : NON.

Privilégie `===` et `!==` afin d'éviter les conversions implicites de types.

## 5.4 Conditions

Les conditions permettent d'exécuter du code selon une situation.

- `if` : si une condition est vraie ;
- `else if` : autre condition à vérifier ;
- `else` : cas restant.

Une condition doit produire une valeur booléenne ou être évaluée selon les règles de vérité de JavaScript.

## 5.5 Fonctions

Une fonction regroupe des instructions réutilisables.

Une fonction peut recevoir des paramètres et renvoyer une valeur.

Il faut distinguer :

- paramètre : variable déclarée dans la définition de la fonction ;
- argument : valeur fournie lors de l'appel ;
- `return` : renvoie une valeur et termine l'exécution de la fonction.

Une fonction peut ne rien renvoyer explicitement.

## 5.6 Tableaux et objets

Un tableau stocke une collection ordonnée de valeurs.

Un objet stocke des données sous forme de propriétés associées à des valeurs.

Dans le projet, un laboratoire peut être représenté par un objet comprenant :

- un identifiant ;
- un nom ;
- une description ;
- une difficulté ;
- une catégorie ;
- des consignes.

Un tableau peut contenir plusieurs objets de laboratoire.

## 5.7 Méthodes de tableau

`forEach()` exécute une fonction pour chaque élément d'un tableau.

`find()` recherche le premier élément correspondant à une condition et le renvoie. Si aucun élément ne correspond, le résultat est `undefined`.

D'autres méthodes utiles à apprendre :

- `map()` : transforme les éléments d'un tableau ;
- `filter()` : conserve les éléments correspondant à une condition ;
- `some()` : vérifie si au moins un élément correspond ;
- `every()` : vérifie si tous les éléments correspondent ;
- `includes()` : vérifie la présence d'une valeur ;
- `reduce()` : accumule les éléments pour produire une valeur.

## 5.8 Le DOM

DOM signifie Document Object Model.

Le navigateur représente le document HTML sous forme d'une structure d'objets manipulable par JavaScript.

Méthodes de sélection :

- `document.querySelector()` : sélectionne le premier élément correspondant ;
- `document.querySelectorAll()` : sélectionne tous les éléments correspondants ;
- `document.getElementById()` : sélectionne un élément par son identifiant.

Manipulation :

- `textContent` : modifie le texte ;
- `innerHTML` : lit ou remplace le contenu HTML ;
- `classList.add()` : ajoute une classe ;
- `classList.remove()` : retire une classe ;
- `classList.toggle()` : alterne une classe ;
- `createElement()` : crée un élément ;
- `appendChild()` : ajoute un élément enfant.

Pour du contenu utilisateur, préfère `textContent` plutôt que d'insérer directement du HTML non fiable avec `innerHTML`.

## 5.9 Événements

Un événement représente une action ou un changement détecté par le navigateur.

Exemples :

- `click` ;
- `input` ;
- `change` ;
- `submit` ;
- `keydown` ;
- `keyup`.

`addEventListener()` associe une fonction à un événement.

Ses paramètres principaux :

1. le nom de l'événement ;
2. la fonction appelée lorsque l'événement survient ;
3. éventuellement des options.

La fonction appelée reçoit un objet événement qui contient des informations sur l'action.

## 5.10 Attributs data

Les attributs `data-*` permettent d'associer des informations personnalisées à un élément HTML.

Par exemple, un bouton de laboratoire peut porter un identifiant de laboratoire.

JavaScript peut récupérer cette information avec `dataset`.

Il faut distinguer l'attribut HTML et sa représentation dans `dataset`.

## 5.11 Délégation d'événements

La délégation consiste à écouter un événement sur un élément parent plutôt que d'ajouter un écouteur à chaque enfant.

Cela est particulièrement utile lorsque les cartes sont créées dynamiquement.

`closest()` recherche l'élément correspondant le plus proche en remontant dans les ancêtres.

`contains()` permet de vérifier si un élément contient un autre élément.

## 5.12 Gestion des erreurs

Une erreur peut être :

- une erreur de syntaxe ;
- une erreur d'exécution ;
- une erreur logique ;
- une erreur liée à une donnée absente.

`try...catch` permet de gérer certaines erreurs d'exécution.

`console.log()` permet d'afficher des informations dans la console.

`console.error()` permet de signaler une erreur.

## 5.13 Stockage local

`localStorage` permet de conserver des données dans le navigateur entre plusieurs visites.

Méthodes importantes :

- `setItem()` : enregistre une valeur ;
- `getItem()` : récupère une valeur ;
- `removeItem()` : supprime une valeur ;
- `clear()` : supprime toutes les valeurs du stockage concerné.

Les valeurs stockées sont des chaînes de caractères. `JSON.stringify()` permet de convertir certaines données JavaScript en JSON et `JSON.parse()` de reconstruire les données.

Ne stocke pas de secrets ou de données sensibles dans `localStorage`.

## 5.14 Asynchronisme

Certaines opérations prennent du temps et ne doivent pas bloquer toute l'exécution.

Notions à maîtriser :

- callback ;
- Promise ;
- `async` ;
- `await` ;
- gestion des erreurs asynchrones ;
- `fetch()` pour les requêtes HTTP.

Ces notions seront essentielles lorsque le frontend communiquera avec le backend.

## 5.15 Travail pratique

Dans le projet :

1. Organise les données des laboratoires.
2. Sélectionne les boutons associés aux laboratoires.
3. Détecte les clics.
4. Récupère l'identifiant du laboratoire sélectionné.
5. Recherche le laboratoire correspondant.
6. Affiche les informations dans la page.
7. Prépare l'affichage dynamique des cartes.
8. Gère le cas où un laboratoire n'existe pas.

Les cartes affichées dynamiquement doivent être générées à partir des données. Le conteneur HTML prévu à cet effet peut donc rester vide au départ.

**Validation :** les laboratoires doivent être affichés à partir des données JavaScript, et les interactions doivent fonctionner sans recharger toute la page.

---

# 6. Mission 6 — Apprendre TypeScript

## 6.1 Objectif

TypeScript est un langage basé sur JavaScript qui ajoute un système de types.

Il aide à détecter certaines erreurs avant l'exécution du programme.

Il sera utilisé pour rendre les données et les composants de Linux Labs Forge plus fiables.

## 6.2 Types fondamentaux

À connaître :

- `string` ;
- `number` ;
- `boolean` ;
- `null` ;
- `undefined` ;
- `object` ;
- tableaux ;
- tuples ;
- unions ;
- littéraux.

Un type permet de décrire les valeurs acceptées par une variable ou une fonction.

## 6.3 Inférence et annotations

TypeScript peut parfois déduire le type d'une variable à partir de sa valeur initiale : c'est l'inférence.

Une annotation permet de préciser explicitement le type attendu.

Il faut comprendre quand laisser TypeScript inférer un type et quand écrire une annotation.

## 6.4 Interfaces et types

`interface` permet de décrire la forme d'un objet.

`type` permet de créer un alias de type et de composer des types plus complexes.

Notions à maîtriser :

- propriétés obligatoires ;
- propriétés optionnelles ;
- propriétés en lecture seule ;
- unions ;
- intersections ;
- types littéraux.

## 6.5 Fonctions et génériques

TypeScript permet de typer :

- les paramètres ;
- les valeurs de retour ;
- les fonctions anonymes ;
- les callbacks.

Les génériques permettent de créer des fonctions et des structures réutilisables avec différents types.

## 6.6 Travail pratique

Définis le type d'un laboratoire Linux Labs Forge.

Les données doivent permettre de représenter :

- un identifiant ;
- un titre ;
- une description ;
- une difficulté ;
- une catégorie ;
- une durée ;
- des consignes ;
- des indices.

**Validation :** TypeScript doit pouvoir signaler une donnée de laboratoire qui ne respecte pas la structure attendue.

---

# 7. Mission 7 — Construire l'interface avec React

## 7.1 Comprendre React

React est une bibliothèque JavaScript utilisée pour construire des interfaces.

Son principe central est de découper une interface en composants réutilisables.

Un composant représente une partie de l'interface.

Dans Linux Labs Forge, on pourra distinguer :

- l'en-tête ;
- la navigation ;
- la page d'accueil ;
- la liste des laboratoires ;
- une carte de laboratoire ;
- la page de détail ;
- la zone de terminal.

## 7.2 JSX

JSX est une syntaxe qui permet d'écrire une structure proche du HTML dans du code JavaScript.

Il possède ses propres règles :

- un composant retourne un élément racine ;
- les attributs suivent les conventions JSX ;
- les expressions JavaScript sont placées entre accolades ;
- les éléments doivent être correctement fermés.

JSX est transformé par les outils de compilation avant d'être exécuté par le navigateur.

## 7.3 Props

Les props sont les données transmises d'un composant parent à un composant enfant.

Elles permettent de rendre un composant réutilisable.

Exemple de principe : une carte reçoit les informations du laboratoire qu'elle doit afficher.

Les props sont traitées comme des données en lecture seule par le composant qui les reçoit.

## 7.4 State

Le state représente une donnée interne susceptible de changer au cours de l'utilisation.

Lorsque le state change, React peut recalculer l'affichage du composant.

À comprendre :

- état initial ;
- mise à jour ;
- rendu ;
- partage d'état entre composants ;
- différence entre props et state.

## 7.5 Hooks

Les hooks sont des fonctions React permettant d'utiliser certaines fonctionnalités dans les composants.

Les principaux à étudier :

- `useState` : état local ;
- `useEffect` : synchronisation avec des systèmes externes ;
- `useMemo` : mémorisation d'un calcul ;
- `useCallback` : mémorisation d'une fonction ;
- `useRef` : conservation d'une référence.

Il faut comprendre les règles d'utilisation des hooks et ne pas les appeler dans des conditions ou des boucles.

## 7.6 Listes et événements

React permet de générer des listes à partir de tableaux.

La propriété `key` aide React à identifier les éléments d'une liste entre les rendus.

Les événements permettent de réagir aux interactions : clics, saisies, soumissions de formulaires.

## 7.7 Travail pratique

Construis les composants de l'interface Linux Labs Forge.

Commence par les composants visuels, puis ajoute les interactions.

Utilise d'abord des données locales fictives et structurées. La connexion au backend viendra plus tard.

**Validation :** la navigation, la liste et le détail des laboratoires doivent être organisés en composants réutilisables.

---

# 8. Mission 8 — Organiser le design avec Tailwind CSS

## 8.1 Comprendre Tailwind

Tailwind CSS est un framework CSS basé sur des classes utilitaires.

Au lieu de créer systématiquement une classe CSS personnalisée, tu peux composer l'apparence d'un élément avec des classes représentant des propriétés.

Les utilitaires couvrent notamment :

- les couleurs ;
- les espacements ;
- les dimensions ;
- la typographie ;
- les bordures ;
- les ombres ;
- Flexbox ;
- Grid ;
- les états interactifs ;
- les media queries.

## 8.2 Classes utilitaires

Une classe utilitaire applique une règle précise.

Il faut apprendre à lire les noms des classes et comprendre la propriété CSS correspondante.

Les familles importantes :

- `p-*` : padding ;
- `m-*` : margin ;
- `w-*` : largeur ;
- `h-*` : hauteur ;
- `text-*` : typographie ;
- `bg-*` : arrière-plan ;
- `border-*` : bordures ;
- `rounded-*` : arrondis ;
- `shadow-*` : ombres ;
- `flex` : Flexbox ;
- `grid` : CSS Grid.

## 8.3 Responsive et états

Tailwind permet d'appliquer des classes selon des points de rupture et des états.

Notions à étudier :

- préfixes responsive ;
- `hover:` ;
- `focus:` ;
- `disabled:` ;
- variantes conditionnelles ;
- classes dynamiques avec React.

## 8.4 Travail pratique

Reprends progressivement le design de Linux Labs Forge avec Tailwind.

Conserve une cohérence visuelle entre :

- les cartes ;
- les boutons ;
- les titres ;
- les formulaires ;
- la navigation ;
- le terminal.

**Validation :** l'interface doit rester cohérente sur ordinateur et mobile.

---

# 9. Mission 9 — Construire le backend avec Node.js et Express

## 9.1 Comprendre le backend

Le backend est la partie serveur de l'application.

Il reçoit des demandes, applique la logique métier et renvoie des réponses.

Node.js permet d'exécuter JavaScript côté serveur.

Express est un framework qui facilite la création d'applications serveur et d'API HTTP.

## 9.2 HTTP

HTTP est un protocole de communication entre clients et serveurs.

Une requête comprend notamment :

- une méthode ;
- une URL ;
- des en-têtes ;
- éventuellement un corps.

Méthodes courantes :

| Méthode | Usage général |
|---|---|
| `GET` | Lire une ressource |
| `POST` | Créer ou déclencher une opération |
| `PUT` | Remplacer une ressource |
| `PATCH` | Modifier partiellement une ressource |
| `DELETE` | Supprimer une ressource |

## 9.3 Routes Express

Une route associe une méthode HTTP et un chemin à une fonction de traitement.

Concepts à apprendre :

- route ;
- middleware ;
- paramètres d'URL ;
- query parameters ;
- body ;
- réponse HTTP ;
- codes de statut.

## 9.4 JSON

JSON est un format de représentation de données.

Il permet au frontend et au backend d'échanger des objets structurés.

Il faut savoir distinguer les types JSON des objets JavaScript, même s'ils se ressemblent.

## 9.5 Gestion des erreurs

Le serveur doit traiter les erreurs de manière prévisible.

À apprendre :

- validation des entrées ;
- codes HTTP ;
- middleware de gestion des erreurs ;
- messages d'erreur ;
- journalisation ;
- séparation entre erreurs internes et messages destinés à l'utilisateur.

## 9.6 Travail pratique

Crée une API qui permet :

1. De récupérer la liste des laboratoires.
2. De récupérer un laboratoire par son identifiant.
3. D'ajouter un laboratoire.
4. De modifier un laboratoire.
5. De supprimer un laboratoire.

Commence avec des données simples avant d'introduire une base de données.

**Validation :** le frontend doit pouvoir récupérer les données depuis le serveur et afficher les réponses correctement.

---

# 10. Mission 10 — Intégrer Docker

## 10.1 Comprendre les conteneurs

Docker permet de construire et d'exécuter des conteneurs.

Notions fondamentales :

- image : modèle utilisé pour créer un conteneur ;
- conteneur : instance exécutée à partir d'une image ;
- Dockerfile : instructions de construction d'une image ;
- volume : mécanisme de persistance des données ;
- réseau : communication entre conteneurs ;
- registre : stockage d'images.

## 10.2 Image et conteneur

Une image est un modèle construit à partir d'instructions.

Un conteneur est une instance de cette image.

Plusieurs conteneurs peuvent être créés à partir d'une même image.

Un conteneur peut être arrêté, supprimé ou recréé.

## 10.3 Dockerfile

Un Dockerfile décrit comment construire une image.

Instructions importantes à connaître :

- `FROM` : image de base ;
- `WORKDIR` : répertoire de travail ;
- `COPY` : copie des fichiers ;
- `RUN` : exécute une commande pendant la construction ;
- `CMD` : commande par défaut du conteneur ;
- `ENTRYPOINT` : programme principal du conteneur ;
- `EXPOSE` : documente un port utilisé par l'application.

Il faut distinguer une instruction exécutée pendant la construction et une commande exécutée au démarrage du conteneur.

## 10.4 Volumes et réseaux

Un volume permet de conserver des données indépendamment du cycle de vie d'un conteneur.

Un réseau Docker permet aux conteneurs de communiquer.

Ces mécanismes seront nécessaires pour organiser le serveur et les environnements Linux.

## 10.5 Sécurité

Le terminal Linux doit être isolé.

Il ne faut jamais exposer directement un shell privilégié de la machine hôte à un utilisateur.

Il faudra prévoir :

- des permissions minimales ;
- des limites de ressources ;
- une gestion des utilisateurs ;
- des restrictions réseau ;
- une séparation entre les sessions ;
- une politique de nettoyage des conteneurs.

## 10.6 Travail pratique

Commence par exécuter un conteneur Linux local.

Apprends à :

1. Télécharger une image.
2. Créer un conteneur.
3. Démarrer et arrêter un conteneur.
4. Entrer dans le conteneur.
5. Exécuter des commandes Linux.
6. Supprimer le conteneur.

**Validation :** tu dois comprendre le cycle de vie d'un conteneur et être capable d'expliquer comment Docker fournit un environnement isolé.

---

# 11. Mission 11 — Créer le terminal interactif avec WebSocket

## 11.1 Comprendre WebSocket

HTTP fonctionne généralement selon un modèle requête-réponse.

WebSocket permet d'établir une connexion persistante et bidirectionnelle entre un client et un serveur.

Cela permet aux deux côtés d'échanger des messages sans recréer une nouvelle connexion HTTP pour chaque message.

## 11.2 Les rôles dans Linux Labs Forge

Le fonctionnement prévu :

1. React affiche le terminal dans le navigateur.
2. Le navigateur établit une connexion WebSocket.
3. Le serveur Node.js reçoit les messages.
4. Le serveur transmet les entrées au processus Linux associé.
5. Le processus produit une sortie.
6. Le serveur transmet cette sortie au navigateur.
7. L'interface affiche le résultat.

Chaque partie a une responsabilité différente.

## 11.3 Notions à apprendre

- connexion ;
- ouverture ;
- message ;
- fermeture ;
- erreur ;
- client ;
- serveur ;
- événement ;
- reconnexion ;
- identifiant de session ;
- authentification ;
- autorisation.

Il faudra également comprendre la différence entre une connexion WebSocket et une requête HTTP classique.

## 11.4 Travail pratique

Construis d'abord une communication simple entre navigateur et serveur.

Ensuite, ajoute progressivement :

- la gestion de connexion ;
- l'envoi de messages ;
- la réception de messages ;
- les erreurs ;
- la fermeture ;
- la liaison avec un environnement Docker.

**Validation :** une commande envoyée depuis le navigateur doit parvenir au bon environnement Linux et le résultat doit revenir dans le terminal affiché.

---

# 12. Mission 12 — Construire le Lab Builder

## 12.1 Objectif

Le Lab Builder permettra aux utilisateurs de créer leurs propres laboratoires Linux.

Un laboratoire devra comporter plusieurs informations :

- identifiant ;
- titre ;
- description ;
- catégorie ;
- difficulté ;
- durée estimée ;
- consignes ;
- indices ;
- commandes attendues.

## 12.2 Formulaires

Un formulaire permet de recueillir des informations.

Éléments HTML courants :

- `form` ;
- `label` ;
- `input` ;
- `textarea` ;
- `select` ;
- `option` ;
- `button`.

Attributs importants :

- `type` ;
- `name` ;
- `value` ;
- `placeholder` ;
- `required` ;
- `min` ;
- `max` ;
- `maxlength` ;
- `disabled`.

Il faut comprendre la validation côté navigateur et la validation côté serveur. La validation du navigateur ne remplace jamais celle du backend.

## 12.3 Structure des données

Commence par réfléchir à la structure d'un laboratoire avant de construire le formulaire.

Chaque champ doit avoir un rôle clair et un type adapté.

Les commandes attendues ne doivent pas être exécutées sans validation et sans restrictions.

## 12.4 Sauvegarde

La première version peut enregistrer les définitions dans un fichier JSON.

Ensuite, une base de données pourra être envisagée lorsque les besoins seront mieux définis.

Il faudra notamment apprendre :

- lecture et écriture de fichiers ;
- validation des données ;
- identifiants uniques ;
- mise à jour ;
- suppression ;
- persistance ;
- gestion des conflits.

## 12.5 Travail pratique

Construis une interface permettant de :

1. Saisir un titre.
2. Ajouter une description.
3. Choisir une difficulté.
4. Ajouter des consignes.
5. Ajouter des indices.
6. Définir les commandes attendues.
7. Enregistrer le laboratoire.
8. Afficher le laboratoire créé.

**Validation :** un laboratoire créé doit pouvoir être retrouvé et affiché après son enregistrement.

---

# 13. Mission 13 — Tests et sécurité

## 13.1 Pourquoi tester ?

Un test permet de vérifier qu'une partie du programme se comporte comme prévu.

Les tests réduisent le risque de réintroduire des erreurs lors des modifications.

## 13.2 Types de tests

- Test unitaire : teste une fonction ou une unité isolée.
- Test d'intégration : vérifie la communication entre plusieurs parties.
- Test de bout en bout : vérifie un parcours complet comme le ferait un utilisateur.

## 13.3 Cas à tester

Pour Linux Labs Forge :

- affichage de la page d'accueil ;
- affichage de la liste des laboratoires ;
- sélection d'un laboratoire ;
- laboratoire inexistant ;
- formulaire incomplet ;
- création d'un laboratoire ;
- communication avec le serveur ;
- connexion WebSocket ;
- interruption de connexion ;
- démarrage d'un environnement Docker ;
- séparation des sessions.

## 13.4 Sécurité

Notions importantes :

- validation des entrées ;
- authentification ;
- autorisation ;
- gestion des sessions ;
- protection des secrets ;
- contrôle des accès ;
- limitation des ressources ;
- journalisation ;
- mises à jour des dépendances ;
- prévention des injections ;
- protection contre les accès non autorisés.

La sécurité est particulièrement importante pour une plateforme qui permet d'exécuter des commandes Linux.

Un utilisateur ne doit jamais pouvoir accéder librement à la machine hôte ou aux sessions d'autres utilisateurs.

**Validation :** les parcours principaux doivent être testés, les erreurs doivent être gérées et les environnements Linux doivent être correctement isolés.

---

# 14. Mission 14 — Déploiement et portfolio

## 14.1 Comprendre le déploiement

Le déploiement consiste à rendre l'application accessible dans un environnement autre que l'ordinateur de développement.

Il faut distinguer :

- développement local ;
- environnement de test ;
- environnement de production.

## 14.2 Préparer le projet

Avant la mise en ligne :

- vérifier les variables d'environnement ;
- retirer les secrets du code ;
- vérifier les dépendances ;
- construire le frontend ;
- configurer le serveur ;
- configurer Docker ;
- vérifier les communications ;
- prévoir les journaux ;
- prévoir les sauvegardes nécessaires.

## 14.3 Variables d'environnement

Une variable d'environnement permet de transmettre une configuration à une application sans inscrire directement la valeur dans le code source.

Elle peut servir à configurer :

- les ports ;
- les URL de services ;
- les modes d'exécution ;
- les paramètres de connexion.

Les secrets doivent être protégés et ne doivent jamais être publiés dans le dépôt Git.

## 14.4 Documentation

Le projet doit être accompagné d'une documentation expliquant :

- son objectif ;
- les technologies utilisées ;
- son architecture ;
- son installation ;
- son lancement ;
- son fonctionnement ;
- les fonctionnalités ;
- les limites connues ;
- les consignes de sécurité.

## 14.5 Portfolio

Pour présenter Linux Labs Forge :

- ajoute une description claire ;
- présente les fonctionnalités ;
- explique les choix techniques ;
- ajoute des captures d'écran ;
- documente les difficultés rencontrées ;
- explique ce que tu as appris ;
- indique comment lancer le projet.

**Validation finale :** une autre personne doit pouvoir comprendre le projet, installer ses dépendances et lancer l'application en suivant ta documentation.

---

# Méthode de travail pendant toute la formation

Pour chaque nouvelle notion :

1. Comprendre le concept.
2. Comprendre les propriétés, méthodes, paramètres et valeurs nécessaires.
3. Identifier le fichier concerné.
4. Réaliser la modification directement dans le projet.
5. Tester le résultat.
6. Expliquer ce qui a été fait.
7. Corriger les erreurs avant de continuer.

Tu dois écrire toi-même le code. Les exemples servent à expliquer une notion, pas à remplacer ton travail.

Les modifications doivent être conservées et faire évoluer Linux Labs Forge. Aucun exercice ne doit être ajouté uniquement pour être supprimé ensuite.

# Résultat attendu

À la fin de cette formation, Linux Labs Forge devra être une plateforme qui permet :

- de découvrir des laboratoires Linux ;
- de choisir un laboratoire selon son niveau ;
- de lire ses objectifs et ses consignes ;
- d'exécuter des commandes dans un environnement Linux isolé ;
- de suivre les résultats d'un exercice ;
- de créer ses propres laboratoires ;
- de conserver les données nécessaires ;
- de fonctionner de manière fiable et sécurisée.

Et surtout, tu dois être capable d'expliquer le rôle de chaque partie de ton application et les raisons de tes choix techniques.
