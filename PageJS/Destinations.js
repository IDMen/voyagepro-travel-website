/* =====================================================
   JS DE LA PAGE DESTINATIONS - destinations.js
   Mini projet Agence de Voyage - Code simple et clair
===================================================== */

/* ------------------------------------------
   1) Mettre l'année automatiquement dans le footer
------------------------------------------- */
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ------------------------------------------
   2) Mise en surbrillance du lien actif dans le menu
------------------------------------------- */
const navLinks = document.querySelectorAll(".main-nav a");

navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

/* ------------------------------------------
   3) Effet d'animation au survol des cartes
      (agrandissement léger)
------------------------------------------- */
const cards = document.querySelectorAll(".destination-card");

cards.forEach(card => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "scale(1.03)";
    card.style.transition = "0.3s ease";
  });

  card.addEventListener("mouseout", () => {
    card.style.transform = "scale(1)";
  });
});

/* ------------------------------------------
   4) Scroll doux vers le haut quand on clique
      sur un bouton 'Réserver' (optionnel)
------------------------------------------- */
const reserveButtons = document.querySelectorAll(".btn");

reserveButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
