// src/modules/menu.js
function loadMenu() {
  const content = document.getElementById("content");

  // Créer le conteneur du menu
  const menuDiv = document.createElement("div");
  menuDiv.classList.add("menu-container");

  // Liste des plats
  const dishes = [
    {
      name: "Pizza tuna",
      description: "Fresh tomatoes, mozzarella, tuna, basil, olive oil",
      price: "$10.5",
    },
    {
      name: "Chappati ",
      description: "Eggs,cheese, onions, olives, red peppers",
      price: "$5.8",
    },
    {
      name: "Mlawi Salami",
      description:
        "Tasty salami, tomatoes, onions, olives, cheese,mayonnaise,potato grits",
      price: "$7.99",
    },
    {
      name: "Mlawi Escalope",
      description:
        "Tasty escalope, tomatoes, onions, olives, cheese,mayonnaise,potato grits",
      price: "$11.7",
    },
    {
      name: "Panini",
      description: "Bread, ham, cheese, lettuce, tomato, mayo",
      price: "$6.99",
    },
    {
      name: "Souflet",
      description: "Fresh tomatoes, mozzarella, tuna, basil, olive oil",
      price: "$5.99",
    },
  ];

  // Créer chaque élément du menu
  dishes.forEach((dish) => {
    const item = document.createElement("div");
    item.classList.add("menu-item");

    item.innerHTML = `
            <h3>${dish.name}</h3>
            <p>${dish.description}</p>
            <div class="price">${dish.price}</div>
        `;

    menuDiv.appendChild(item);
  });

  content.appendChild(menuDiv);
}

export default loadMenu;
