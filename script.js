/* ============================================
   📝 TODO LIST — ORGANISATION DE LA SEMAINE
   ============================================
   Concepts : DOM, variables, fonctions,
   querySelector, textContent, insertAdjacentHTML,
   addEventListener, forEach
   ============================================ */


// ——————————————————————————————————————
// 📦 DONNÉES DE DÉPART
// ——————————————————————————————————————

// Sélectionnez et stocker dans des variables les éléments HTML dont vous aurez besoin :
// - Le champ de saisie (id : "task-input")
// - Le bouton d'ajout (id : "add-button")
// - La liste des tâches (id : "task-list")

// Votre code ici :



// ——————————————————————————————————————
// 🟡 EXERCICE 1 — Sélectionner et modifier le DOM
// ——————————————————————————————————————

// a) Sélectionnez le titre de votre page (id : "title").
// b) Modifiez son contenu avec textContent pour afficher :
//    "Ma Todo List pour apprendre à manipuler le DOM"
// c) Sélectionnez le paragraphe (id : "description").
// d) Modifiez son contenu pour afficher :
//    "Voici les tâches à accomplir cette semaine."

// Votre code ici :


// ——————————————————————————————————————
// 🟠 EXERCICE 2 — Créer une fonction
// ——————————————————————————————————————

// Créez une fonction ajouterTache() qui :
// a) Récupérez le texte saisi dans le champ input.
// b) Stockez ce texte dans une variable.
// c) Créez une balise <li class="task"></li> contenant le texte de la tâche.
// d) Injectez cette balise dans la liste avec insertAdjacentHTML.
// e) Videz le champ de saisie après l'ajout.

// Votre code ici :




// ——————————————————————————————————————
// 🟠 EXERCICE 3 — Déclencher la fonction
// ——————————————————————————————————————

// Au clic sur le bouton "Ajouter" 
// Votre code ici :


// ——————————————————————————————————————
// 🔴 EXERCICE 4 — Marquer une tâche comme terminée
// ——————————————————————————————————————

// Dans la fonction ajouterTache() :

// Sélectionnez toutes les tâches ayant la classe task avec querySelectorAll().
// Parcourez les tâches avec forEach().
// Pour chaque tâche, ajoutez un écouteur d'événement click.
// Au clic, ajoutez-lui la classe CSS .done avec classList.add().

// Attention : placez ce code au bon endroit dans votre fonction ajouterTache()
// pour que les nouvelles tâches puissent également être marquées comme terminées.






// ——————————————————————————————————————
// ⚫ BONUS — Les petites améliorations
// ——————————————————————————————————————

// 1. Empêchez l'ajout d'une tâche si le champ est vide.
//
// 2. Affichez un message "Aucune tâche pour le moment"
//    lorsque la liste est vide.
//
// 3. Affichez le nombre de tâches présentes dans la liste.
//
// 4. Ajoutez un bouton "Tout supprimer" qui supprime
//    toutes les tâches de la liste.
//
// 5. Faites en sorte qu'un deuxième clic sur une tâche
//    déjà terminée puisse annuler le barré.
//
// Votre code ici :
