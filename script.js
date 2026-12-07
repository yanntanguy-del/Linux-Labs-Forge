
"use strict";

// 1. Catalogue des laboratoires
const laboratoires = [
    {
        id: "bases-linux",
        nom: "Les bases de Linux",
        difficulte: "Débutant",
        description: "Découvre les commandes essentielles du terminal Linux."
    },
    {
        id: "gestion-fichiers",
        nom: "Gestion des fichiers",
        difficulte: "Débutant",
        description: "Apprends à créer, déplacer et supprimer des fichiers sous Linux."
    }
];

// 2. Récupération des éléments HTML
const conteneurLaboratoires = document.querySelector(".laboratoires-container");
const resultat = document.querySelector("#resultat-laboratoire");

// 3. Recherche d'un laboratoire par son identifiant
function obtenirNomLaboratoire(identifiant) {
    const laboratoireTrouve = laboratoires.find(function(laboratoire) {
        return laboratoire.id === identifiant;
    });

    if (laboratoireTrouve) {
        return laboratoireTrouve.nom;
    } else {
        return "Laboratoire inconnu";
    }
}

// 4. Génération automatique des cartes
function afficherLaboratoires() {

    laboratoires.forEach(function(laboratoire) {

        // Création de la carte
        const carte = document.createElement("article");
        carte.classList.add("carte-laboratoire");

        // Création du titre
        const titre = document.createElement("h3");
        titre.textContent = laboratoire.nom;

        // Création de la description
        const description = document.createElement("p");
        description.textContent = laboratoire.description;

        // Création de la difficulté
        const difficulte = document.createElement("p");
        difficulte.textContent = "Difficulté : " + laboratoire.difficulte;

        // Création du bouton
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = "Commencer le laboratoire";
        bouton.dataset.lab = laboratoire.id;

        // Assemblage de la carte
        carte.appendChild(titre);
        carte.appendChild(description);
        carte.appendChild(difficulte);
        carte.appendChild(bouton);

        // Ajout de la carte dans le conteneur
        conteneurLaboratoires.appendChild(carte);
    });
}

// 5. Gestion des clics
function gererSelectionLaboratoire(event) {

    const bouton = event.target.closest("[data-lab]");

    if (!bouton || !conteneurLaboratoires.contains(bouton)) {
        return;
    }

    const identifiant = bouton.dataset.lab;
    const nomLaboratoire = obtenirNomLaboratoire(identifiant);

    resultat.textContent = "Tu as sélectionné : " + nomLaboratoire;
}

// 6. Initialisation de l'application
if (conteneurLaboratoires && resultat) {
    afficherLaboratoires();

    conteneurLaboratoires.addEventListener("click", gererSelectionLaboratoire);
} else {
    console.error("Impossible de trouver les éléments HTML nécessaires.");
}
