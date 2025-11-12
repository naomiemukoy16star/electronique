const titre = document.getElementById("titre");
const date = document.
const image = document.getElementById("image");
const qrCode = document.getElementById("qr-code");
const form = document.getElementById("rsvp-form");
const messageDiv = document.getElementById("message");

// Animation de texte
const texte = "Vous êtes invité à notre mariage religieux !";
let index = 0;
function animerTexte() {
  titre.innerHTML = texte.slice(0, index);
  index++;
  if (index <= texte.length) {
    setTimeout(animerTexte, 100);
  }
}
animerTexte();

// Génération du code QR
const qrCodeData = {
  nom: "",
  email: "",
  telephone: "",
  table: "",
};
const qrCodeOptions = {
  width: 200,
  height: 200,
  colorDark: "#000000",
  colorLight: "#ffffff",
};
const qrCodeGenerator = new QRCode(qrCode, qrCodeOptions);

// Envoi du formulaire
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const telephone = document.getElementById("telephone").value;
  const table = document.getElementById("table").value;

  qrCodeData.nom = nom;
  qrCodeData.email = email;
  qrCodeData.telephone = telephone;
  qrCodeData.table = table;

  qrCodeGenerator.makeCode(JSON.stringify(qrCodeData));

  // Envoi des données au serveur
  fetch("/rsvp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(qrCodeData),
  })
    .then((response) => response.json())
    .then((data) => {
      messageDiv.innerHTML = "RSVP enregistré avec succès !";
      messageDiv.style.animation = "fadeIn 1s";
    })
    .catch((error) => {
      messageDiv.innerHTML = "Erreur : " + error.message;
      messageDiv.style.animation = "shake 1s";
    });
});
