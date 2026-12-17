
const formulaire = document.getElementById("inscriptionForm");
const message = document.getElementById("formMessage");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    // Vérifier les champs obligatoires
    if (!formulaire.checkValidity()) {
        formulaire.reportValidity();
        return;
    }

    // Récupérer les informations saisies
    const prenom = document.getElementById("prenom").value.trim();
    const formation = document.getElementById("formation").value;

    // Afficher une confirmation de démonstration
    message.className = "alert alert-success mt-3";
    message.textContent =
        `Merci ${prenom} ! Votre demande pour la formation ${formation} est correctement remplie. Ceci est une démonstration : aucune donnée n'a encore été envoyée.`;

    // Revenir au formulaire
    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
