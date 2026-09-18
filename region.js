// read values out of the URL, e.g. region.html?region=South
const params = new URLSearchParams(window.location.search);
const region = params.get("region");

const heading = document.getElementById("region-heading");
const stateGrid = document.getElementById("state-grid");

heading.textContent = region ? `${region} India` : "Region not found";

const states = REGIONS[region] || [];

states.forEach((state) => {
  const btn = document.createElement("button");
  btn.className = "region-card";
  btn.textContent = state;
  btn.addEventListener("click", () => {
    window.location.href = `state.html?state=${encodeURIComponent(state)}&region=${region}`;
  });
  stateGrid.appendChild(btn);
});

renderStepper("region");