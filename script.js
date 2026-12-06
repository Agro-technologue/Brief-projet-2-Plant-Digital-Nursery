let produit= "Pépinière de Laitue";
const idBinôme="B25";

const messageAcceuil = `Bienvenue à la ${produit}, realisée par le binôme ${idBinôme} !`
document.querySelector("#message-acceuil").textContent = messageAcceuil;


/* Bouton de resumé des 6 étapes de la pépinière de laitue*/

const bouton = document.getElementById("monBouton");

const resultat = document.getElementById("resultat");

const etapes = [
    "1. Choix et aménagement du site.",
    "2. Installation des infrastructures.",
    "3. Préparation du substrat.",
    "4. Semis.",
    "5. Entretien et traitement phytosanitaire.",
    "6. Endurcissement (ou sevrage)."
];

let compteur = 0;

bouton.addEventListener("click", function() {
    if(compteur < etapes.length){
        resultat.textContent = etapes[compteur];
        compteur++;
    }else{
        resultat.textContent = "Toutes les étapes sont terminées !";

        compteur = 0;
    }
});