// src/modules/contact.js
function loadContact() {
  const content = document.getElementById("content");

  // Créer le conteneur de contact
  const contactDiv = document.createElement("div");
  contactDiv.classList.add("contact-container");

  // Titre
  const title = document.createElement("h2");
  title.textContent = "Contact Us";

  // Informations de contact
  const contactInfo = document.createElement("div");
  contactInfo.classList.add("contact-info");
  contactInfo.innerHTML = `
        <p>📍 <strong> Address:</strong> 123 Street resto, TOP Projet, hrd</p>
        <p>📞 <strong> Phone:</strong> + 52 5521 669</p>
        <p>✉️ <strong> Email:</strong> info@mlawiresto.com</p>
        <p>⏰ <strong> Hours:</strong> Mon - Sun: 11:00 AM - 11:00 PM</p>
    `;

  contactDiv.appendChild(title);
  contactDiv.appendChild(contactInfo);

  content.appendChild(contactDiv);
}

export default loadContact;
