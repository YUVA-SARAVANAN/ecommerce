const foods = [
  {
    id: 1,
    name: "Pizza",
    price: 250,
    cat: "veg",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg"
  },
  {
    id: 2,
    name: "Burger",
    price: 180,
    cat: "nonveg",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349"
  },
  {
    id: 3,
    name: "Pasta",
    price: 220,
    cat: "veg",
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
  },
 
];

let cartCount = 0;
const foodsDiv = document.getElementById("foods");
const viewCart = document.getElementById("viewCart");

function render(list) {
  foodsDiv.innerHTML = "";
  list.forEach(f => {
    foodsDiv.innerHTML += `
      <div class="card">
        <img src="${f.img}" alt="${f.name}">
        <h3>${f.name}</h3>
        <p>₹${f.price}</p>
        <div class="qty">
          <button onclick="add()">+</button>
          <button onclick="remove()">-</button>
        </div>
      </div>
    `;
  });
}

function add() {
  cartCount++;
  if (cartCount >= 2) viewCart.style.display = "block";
}

function remove() {
  if (cartCount > 0) cartCount--;
  if (cartCount < 2) viewCart.style.display = "none";
}

render(foods);
