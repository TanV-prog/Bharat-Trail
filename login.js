const selectedLanguage = localStorage.getItem("selectedLanguage") || "English";
const t = translations[selectedLanguage].loginPage;

const heading = document.getElementById("login-heading");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");
const loginBtn = document.getElementById("login-btn");
const toggleText = document.getElementById("toggle-text");
const errorMsg = document.getElementById("error-msg");

heading.textContent = t.heading;
emailInput.placeholder = t.emailPlaceholder;
passwordInput.placeholder = t.passwordPlaceholder;
loginBtn.textContent = t.loginBtn;
toggleText.textContent = t.toggleText;

function getUsers() {
  const stored = localStorage.getItem("users");
  return stored ? JSON.parse(stored) : [];
}

loginBtn.addEventListener("click", () => {
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  if (email === "" || password === "") {
    errorMsg.textContent = t.errorEmpty;
    return;
  }

  const users = getUsers();
  const match = users.find((u) => u.email === email && u.password === password);

  if (!match) {
    errorMsg.textContent = "No account found with that email and password. Please sign up first.";
    return;
  }

  errorMsg.textContent = "";
  localStorage.setItem("currentUser", JSON.stringify(match));
  window.location.href = "home.html";
});

toggleText.addEventListener("click", () => {
  window.location.href = "signup.html";
});