/* ============================
   JS PAGE CONTACT
============================ */

/* Année automatique */
document.getElementById("year").textContent = new Date().getFullYear();

/* Lien actif */
document.querySelectorAll(".main-nav a").forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});

/* Validation simple du formulaire */
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault(); // empêche envoi réel

    // Vérifications très simples
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || telephone === "" || message === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    // Afficher le message de succès
    successMessage.style.display = "block";

    // Réinitialiser
    form.reset();
});
