/* =====================================================
   JS DE LA PAGE RÉSERVATION - reservation.js
===================================================== */

/* ------------------------------------------
   1) Mise à jour automatique de l'année
------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ------------------------------------------
   2) Gestion du lien actif du menu
------------------------------------------- */
document.querySelectorAll(".main-nav a").forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

/* ------------------------------------------
   3) Validation du formulaire
------------------------------------------- */

const form = document.getElementById("reservationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // empêche l'envoi

  let isValid = true;

  // Effacer tous les anciens messages d'erreur
  document.querySelectorAll(".error-message").forEach(el => el.remove());

  // Fonction pour afficher une erreur
  function showError(input, message) {
    isValid = false;
    const error = document.createElement("div");
    error.className = "error-message";
    error.textContent = message;
    input.parentElement.appendChild(error);
  }

  // Récupération des champs
  const destination = document.getElementById("destination");
  const date = document.getElementById("date");
  const voyageurs = document.getElementById("voyageurs");
  const nom = document.getElementById("nom");
  const email = document.getElementById("email");
  const telephone = document.getElementById("telephone");

  // Vérifications simples
  if (destination.value === "") {
    showError(destination, "Veuillez sélectionner une destination.");
  }

  if (date.value === "") {
    showError(date, "Veuillez choisir une date.");
  }

  if (voyageurs.value === "" || voyageurs.value <= 0) {
    showError(voyageurs, "Nombre de voyageurs invalide.");
  }

  if (nom.value.trim().length < 3) {
    showError(nom, "Nom complet invalide.");
  }

  if (!email.value.includes("@")) {
    showError(email, "Adresse email invalide.");
  }

  if (telephone.value.trim().length < 8) {
    showError(telephone, "Numéro de téléphone invalide.");
  }

  // Si tout est OK → Afficher message de succès
  if (isValid) {
    const success = document.createElement("div");
    success.className = "success-message";
    success.textContent = "Votre réservation a été envoyée avec succès ! Nous vous contacterons bientôt.";
    form.appendChild(success);
    success.style.display = "block";

    form.reset(); // vider le formulaire
  }
});
