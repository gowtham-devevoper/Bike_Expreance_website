// ================= LOGIN =================
const isLoggedIn = localStorage.getItem("isLoggedIn");
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const menuBefore = document.getElementById("menuBeforeLogin");
const menuAfter = document.getElementById("menuAfterLogin");
const username = document.getElementById("username");

if (menuBefore && menuAfter) {
  if (isLoggedIn === "true" && currentUser) {
    menuAfter.style.display = "flex";
    menuBefore.style.display = "none";

    if (username) {
      username.textContent = "Hi, " + currentUser.name;
    }
  } else {
    menuAfter.style.display = "none";
    menuBefore.style.display = "flex";
  }
}

// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  window.location.href = "/auth/login.html";
}


// ================= NAVBAR SCROLL =================
const navbar = document.querySelector(".custom-navbar");

if (navbar) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}


// ================= SLIDER =================
const slider = document.getElementById("bikeSlider");

function scrollLeft() {
  if (slider) {
    slider.scrollBy({ left: -300, behavior: "smooth" });
  }
}

function scrollRight() {
  if (slider) {
    slider.scrollBy({ left: 300, behavior: "smooth" });
  }
}


// ================= SHOW MORE =================
function toggleContent() {
  const content = document.getElementById("extraContent");
  const btn = document.getElementById("toggleBtn");

  if (!content || !btn) return;

  if (content.style.display === "block") {
    content.style.display = "none";
    btn.textContent = "Learn More";
  } else {
    content.style.display = "block";
    btn.textContent = "Show Less";
  }
}


// ================= SEARCH + FILTER + SORT =================

// Elements
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const sortPrice = document.getElementById("sortPrice");
const bikeList = document.getElementById("bikeList");
const noResult = document.getElementById("noResult");

// ONE bikes variable only
let bikes = Array.from(document.querySelectorAll(".bike-card"));


// ===== MAIN FUNCTION (SEARCH + FILTER) =====
function updateBikes() {
  const searchValue = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const filterValue = priceFilter ? priceFilter.value : "all";

  let found = false;

  bikes.forEach(bike => {
    const brand = bike.dataset.brand.toLowerCase();
    const model = bike.dataset.model.toLowerCase();
    const price = parseInt(bike.dataset.price);

    const fullData = brand + " " + model + " " + price;

    const matchSearch = fullData.includes(searchValue);
    const matchFilter = filterValue === "all" || price <= filterValue;

    if (matchSearch && matchFilter) {
      bike.style.display = "";
      found = true;
    } else {
      bike.style.display = "none";
    }
  });

  if (noResult) {
    noResult.style.display = found ? "none" : "block";
  }
}


// ===== SORT =====
function sortBikes() {
  if (!sortPrice || !bikeList) return;

  const value = sortPrice.value;
  let sorted = [...bikes];

  if (value === "low") {
    sorted.sort((a, b) => a.dataset.price - b.dataset.price);
  } else if (value === "high") {
    sorted.sort((a, b) => b.dataset.price - a.dataset.price);
  }

  sorted.forEach(bike => bikeList.appendChild(bike));
}


// ===== EVENTS =====
if (searchInput) searchInput.addEventListener("keyup", updateBikes);
if (priceFilter) priceFilter.addEventListener("change", updateBikes);
if (sortPrice) sortPrice.addEventListener("change", sortBikes);


// ===== ADD TO CART =====

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(btn => {
  btn.addEventListener("click", function () {

    const name = this.dataset.name;
    const price = this.dataset.price;
    const img = this.dataset.img;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // check already exists
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, img, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Added to Cart ✅");
  });
});

// =======

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = total;
  }
}

// load on page
updateCartCount();

// ===== DISPLAY CART =====
// ===== LOAD CART =====
function loadCart() {
  const cartItemsDiv = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (!cartItemsDiv) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>No items in cart 😢</p>";
    if (totalEl) totalEl.textContent = 0;
    return;
  }

  let total = 0;

  cartItemsDiv.innerHTML = cart.map((item, index) => {
    total += item.price * item.qty;

    return `
      <div class="card mb-3 p-3 bg-dark text-white">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">

          <!-- LEFT -->
          <div class="d-flex align-items-center gap-3">
            <img src="${item.img}" width="80" style="border-radius:8px;">
            <div>
              <h5>${item.name}</h5>
              <p>₹ ${item.price}</p>
            </div>
          </div>

          <!-- RIGHT -->
          <div class="d-flex align-items-center gap-2">

            <button class="btn btn-warning btn-sm" onclick="changeQty(${index}, -1)">-</button>

            <span>${item.qty}</span>

            <button class="btn btn-success btn-sm" onclick="changeQty(${index}, 1)">+</button>

            <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>

          </div>

        </div>
      </div>
    `;
  }).join("");

  if (totalEl) totalEl.textContent = total;

  updateCartCount();
}

// ===== LOAD CART =====
function loadCart() {
  const cartItemsDiv = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (!cartItemsDiv) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>No items in cart 😢</p>";
    if (totalEl) totalEl.textContent = 0;
    return;
  }

  let total = 0;

  cartItemsDiv.innerHTML = cart.map((item, index) => {
    total += item.price * item.qty;

    return `
      <div class="card mb-3 p-3 bg-dark text-white">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">

          <!-- LEFT -->
          <div class="d-flex align-items-center gap-3">
            <img src="${item.img}" width="80" style="border-radius:8px;">
            <div>
              <h5>${item.name}</h5>
              <p>₹ ${item.price}</p>
            </div>
          </div>

          <!-- RIGHT -->
          <div class="d-flex align-items-center gap-2">

            <button class="btn btn-warning btn-sm" onclick="changeQty(${index}, -1)">-</button>

            <span>${item.qty}</span>

            <button class="btn btn-success btn-sm" onclick="changeQty(${index}, 1)">+</button>

            <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>

          </div>

        </div>
      </div>
    `;
  }).join("");

  if (totalEl) totalEl.textContent = total;

  updateCartCount();
}

function changeQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].qty += change;

  // remove if qty 0
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
}

document.addEventListener("DOMContentLoaded", function () {
  loadCart();
});