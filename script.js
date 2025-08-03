let drinks = [];
let group = [];

const drinkContainer = document.getElementById("drinkContainer");
const groupList = document.getElementById("groupList");
const count = document.getElementById("count");
const modal = document.getElementById("modal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

window.onload = () => {
  loadDefaultDrinks();
};

async function loadDefaultDrinks() {
  const res = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a");
  const data = await res.json();
  drinks = data.drinks.slice(0, 8);
  displayDrinks(drinks);
}

function displayDrinks(drinkList) {
  drinkContainer.innerHTML = "";

  if (!drinkList || drinkList.length === 0) {
    drinkContainer.innerHTML = "<p>No drinks found.</p>";
    return;
  }

  drinkList.forEach(drink => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${drink.strDrink}</h3>
      <p><strong>Category:</strong> ${drink.strCategory}</p>
      <p><strong>Instructions:</strong> ${drink.strInstructions.slice(0, 15)}...</p>
      <button onclick="addToGroup('${drink.strDrink}')">Add to Group</button>
      <button onclick='showDetails(${JSON.stringify(drink)})'>Details</button>
    `;
    drinkContainer.appendChild(card);
  });
}

function addToGroup(name) {
  if (group.length >= 7) {
    alert("You can't add more than 7 drinks!");
    return;
  }

  if (!group.includes(name)) {
    group.push(name);
    const li = document.createElement("li");
    li.innerText = name;
    groupList.appendChild(li);
    count.innerText = group.length;
  }
}

async function searchDrink() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  const res = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`);
  const data = await res.json();
  drinks = data.drinks || [];
  displayDrinks(drinks);
}

function showDetails(drink) {
  modalDetails.innerHTML = `
    <h2>${drink.strDrink}</h2>
    <p><strong>Category:</strong> ${drink.strCategory}</p>
    <p><strong>Glass:</strong> ${drink.strGlass}</p>
    <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
    <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
    <p><strong>Ingredient 1:</strong> ${drink.strIngredient1 || 'N/A'}</p>
  `;
  modal.style.display = "block";
}

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
