const selectedLanguage = localStorage.getItem("selectedLanguage") || "English";

const searchInput = document.getElementById("state-search");
const searchResults = document.getElementById("search-results");
const regionGrid = document.getElementById("region-grid");
const regionCards = document.querySelectorAll(".region-card");

// find which region a state belongs to
function findRegionForState(state) {
  for (const region in REGIONS) {
    if (REGIONS[region].includes(state)) {
      return region;
    }
  }
  return null;
}

// get every state across all regions, no duplicates
function getAllStates() {
  const all = [];
  for (const region in REGIONS) {
    REGIONS[region].forEach((state) => {
      if (!all.includes(state)) all.push(state);
    });
  }
  return all;
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  if (query === "") {
    searchResults.innerHTML = "";
    regionGrid.style.display = "grid";
    return;
  }

  regionGrid.style.display = "none";

  const matches = getAllStates().filter((state) =>
    state.toLowerCase().includes(query)
  );

  searchResults.innerHTML = "";
  matches.forEach((state) => {
    const btn = document.createElement("button");
    btn.className = "state-result";
    btn.textContent = state;
    btn.addEventListener("click", () => {
      const region = findRegionForState(state);
      window.location.href = `region.html?region=${region}&state=${state}`;
    });
    searchResults.appendChild(btn);
  });
});

regionCards.forEach((card) => {
  card.addEventListener("click", () => {
    const region = card.getAttribute("data-region");
    window.location.href = `region.html?region=${region}`;
  });
});
renderStepper("places");