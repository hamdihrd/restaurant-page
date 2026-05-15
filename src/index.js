// src/index.js
import "./styles/main.css";
import loadHome from "./modules/home.js";
import loadMenu from "./modules/menu.js";
import loadContact from "./modules/contact.js";

// Fonction pour effacer le contenu du div#content
function clearContent() {
  const content = document.getElementById("content");
  content.innerHTML = "";
}

// Fonction pour changer d'onglet
function switchTab(tabFunction) {
  clearContent();
  tabFunction();
}

// Sélectionner les boutons
const homeBtn = document.getElementById("home_btn");
const menuBtn = document.getElementById("menu_btn");
const contactBtn = document.getElementById("contact_btn");

// Ajouter les event listeners
homeBtn.addEventListener("click", () => switchTab(loadHome));
menuBtn.addEventListener("click", () => switchTab(loadMenu));
contactBtn.addEventListener("click", () => switchTab(loadContact));

// Charger la page d'accueil par défaut
loadHome();

// Changer d'onglet au chargement de la page
switchTab(loadHome);
