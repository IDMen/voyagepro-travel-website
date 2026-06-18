/* ===============================
   JS page À propos
=============================== */

/* Année automatique */
document.getElementById("year").textContent = new Date().getFullYear();

/* Lien actif dans le menu */
document.querySelectorAll(".main-nav a").forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});

/* Petite animation lors du scroll */
const cards = document.querySelectorAll(".value-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            card.style.transition = "0.6s";
        }
    });
});
