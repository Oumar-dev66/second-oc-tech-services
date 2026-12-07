function afficherMessage() {
    alert("Bienvenue chez OC Tech Services ! Contactez-nous pour vos besoins informatiques.");
}

console.log("Site OC Tech Services chargé avec succès !");
const formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Merci ! Votre message a été pris en compte.");

    formulaire.reset();

});