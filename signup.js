const selectedLanguage = localStorage.getItem("selectedLanguage") || "English";
const t = translations[selectedLanguage].signupPage;

const heading = document.getElementById("signup-heading");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const passwordInput = document.getElementById("password-input");
const signupBtn = document.getElementById("signup-btn");
const toggleText = document.getElementById("toggle-text");
const errorMsg = document.getElementById("error-msg");

heading.textContent = t.heading;
nameInput.placeholder = t.namePlaceholder;
emailInput.placeholder = t.emailPlaceholder;
passwordInput.placeholder = t.passwordPlaceholder;
signupBtn.textContent = t.signupBtn;
toggleText.textContent = t.toggleText;

function getUsers() {
  const stored = localStorage.getItem("users");
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

signupBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  if (name === "" || email === "" || password === "") {
    errorMsg.textContent = t.errorEmpty;
    return;
  }

  const users = getUsers();
  const alreadyExists = users.some((u) => u.email === email);

  if (alreadyExists) {
    errorMsg.textContent = "An account with this email already exists. Try logging in instead.";
    return;
  }

  users.push({ name, email, password });
  saveUsers(users);

  errorMsg.textContent = "";
  window.location.href = "login.html";
});

toggleText.addEventListener("click", () => {
  window.location.href = "login.html";
});