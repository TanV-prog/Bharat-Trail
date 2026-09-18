const params = new URLSearchParams(window.location.search);
const state = params.get("state");
const region = params.get("region");

const heading = document.getElementById("state-heading");
const cityGrid = document.getElementById("city-grid");
const backLink = document.getElementById("back-link");

heading.textContent = state || "State not found";
backLink.href = `region.html?region=${region}`;
backLink.textContent = `← Back to ${region} India`;

const cities = STATE_CITIES[state] || [];

if (cities.length === 0) {
  cityGrid.innerHTML = `<p style="color:#F3E8D8AA;">City guides for ${state} are being written — check back soon.</p>`;
} else {
  cities.forEach((city) => {
    const btn = document.createElement("button");
    btn.className = "region-card";
    btn.textContent = city;

    if (city === "Chennai") {
      btn.addEventListener("click", () => {
        window.location.href = `city.html?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&region=${region}`;
      });
    } else {
      btn.disabled = true;
      btn.style.opacity = "0.4";
      btn.style.cursor = "not-allowed";
      btn.textContent += " (coming soon)";
    }

    cityGrid.appendChild(btn);
  });
}

renderStepper("state");