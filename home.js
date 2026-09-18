const selectedLanguage = localStorage.getItem("selectedLanguage") || "English";
const t = translations[selectedLanguage].homePage;

document.getElementById("nav-places").textContent = t.navPlaces;
document.getElementById("nav-blogs").textContent = t.navBlogs;
document.getElementById("nav-about").textContent = t.navAbout;
document.getElementById("nav-plans").textContent = t.navPlans;
document.getElementById("hero-tag").textContent = t.heroTag;
document.getElementById("hero-heading").textContent = t.heroHeading;
document.getElementById("explore-btn").textContent = t.exploreBtn;

document.getElementById("explore-btn").addEventListener("click", () => {
  window.location.href = "places.html";
});

const famousGrid = document.getElementById("famous-grid");

FAMOUS_PLACES.forEach((place) => {
  const card = document.createElement("div");
  card.className = "famous-card";
  card.innerHTML = `
    <img src="${place.image}" alt="${place.name}">
    <div class="famous-card-info">
      <h3>${place.name}</h3>
      <p>${place.location}</p>
    </div>
  `;
  famousGrid.appendChild(card);
});