import restaurantImage from "../images/resto.jpg";
// src/modules/home.js
function loadHome() {
  const content = document.getElementById("content");

  // Créer le conteneur principal
  const homeDiv = document.createElement("div");
  homeDiv.classList.add("home-container");

  // Ajouter le titre
  const title = document.createElement("h1");
  title.textContent = "Welcome to MLAWI Resto";

  // Ajouter la description
  const description = document.createElement("p");
  description.textContent =
    "delicious food, great service, and a cozy atmosphere.";

  const description2 = document.createElement("p");
  description2.textContent =
    "We serve authentic dishes made with love and fresh ingredients.";

  // Ajouter une image (optionnelle - créez une image factice)
  const image = document.createElement("img");
  image.src = restaurantImage;
  image.alt = "Restaurant view";
  image.classList.add("restaurant-image");

  // Ajouter les heures d'ouverture
  const hours = document.createElement("div");
  hours.classList.add("restaurant-card");
  hours.innerHTML = `
        <h3>Opening Hours</h3>
        <p>Monday - Friday: 11:00 AM - 10:00 PM</p>
        <p>Saturday - Sunday: 12:00 PM - 11:00 PM</p>
    `;

  // Assembler le tout
  homeDiv.appendChild(title);
  homeDiv.appendChild(image);
  homeDiv.appendChild(description);
  homeDiv.appendChild(description2);
  homeDiv.appendChild(hours);

  content.appendChild(homeDiv);
}

export default loadHome;
