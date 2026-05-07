// ================= REGISTER =================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();

let users = JSON.parse(localStorage.getItem("users")) || [];

const userExists = users.find(user => user.email === email);

if (userExists) {
  alert("User already registered ❌");
  return;
}

const newUser = { name, email, password };
users.push(newUser);

localStorage.setItem("users", JSON.stringify(users));

alert("Registration Successful ✅");

window.location.href = "./auth/login.html";


  });
}

// ================= LOGIN =================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    
const email = document.getElementById("loginEmail").value.trim();
const password = document.getElementById("loginPassword").value.trim();

let users = JSON.parse(localStorage.getItem("users")) || [];

const validUser = users.find(
  user => user.email === email && user.password === password
);

if (validUser) {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(validUser));

  alert("Login Successful ✅");

  window.location.href = "../index.html";
} else {
  alert("Invalid Email or Password ❌");
}


  });
}

// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  window.location.href = "/ Bike_Expreance_website / auth / login.html";
}
