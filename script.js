const buttons = document.querySelectorAll(".lang-btn");
const heading = document.getElementById("main-heading");
const subtitle = document.getElementById("subtitle");
const continueBtn = document.getElementById("continue-btn");

let selectedLanguage = localStorage.getItem("selectedLanguage") || "English";

function applyLanguage(lang) {
  const t = translations[lang].languagePage;
  heading.textContent = t.heading;
  subtitle.textContent = t.subtitle;
  continueBtn.textContent = t.continueBtn;
}

applyLanguage(selectedLanguage);

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedLanguage = btn.getAttribute("data-lang");
    applyLanguage(selectedLanguage);
  });
});

continueBtn.addEventListener("click", () => {
  localStorage.setItem("selectedLanguage", selectedLanguage);
  window.location.href = "login.html";
});