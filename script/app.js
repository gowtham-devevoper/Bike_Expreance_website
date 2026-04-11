// Check login status
const isLoggedIn = localStorage.getItem("isLoggedIn");
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const menuBefore = document.getElementById("menuBeforeLogin");
const menuAfter = document.getElementById("menuAfterLogin");
const username = document.getElementById("username");

if (isLoggedIn === "true" && currentUser) {
  // Show after login menu
  menuAfter.style.display = "flex";
  menuBefore.style.display = "none";

  // Show username
  username.textContent = "Hi, " + currentUser.name;

} else {
  // Show before login menu
  menuAfter.style.display = "none";
  menuBefore.style.display = "flex";
}

// Logout function
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  window.location.href = "/auth/login.html";
}


// DARK MOOD
// ================= THEME TOGGLE =================

function toggleTheme() {
  document.body.classList.toggle("light-mode");

  const mode = document.body.classList.contains("light-mode") ? "light" : "dark";
  localStorage.setItem("theme", mode);
}

// Load saved theme
document.addEventListener("DOMContentLoaded", function () {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
});




// ================= PROFILE PAGE =================
document.addEventListener("DOMContentLoaded", function () {

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // Check login
  if (!currentUser) {
    window.location.href = "/auth/login.html";
    return;
  }

  // Set Name
  const nameEl = document.getElementById("profileName");
  if (nameEl) {
    nameEl.textContent = currentUser.name;
  }

  // Set Email
  const emailEl = document.getElementById("profileEmail");
  if (emailEl) {
    emailEl.textContent = currentUser.email;
  }

});

// custom navbar scroll style

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
