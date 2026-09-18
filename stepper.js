function renderStepper(current) {
  const params = new URLSearchParams(window.location.search);
  let region = params.get("region");
  let state = params.get("state");
  let city = params.get("city");

  
  if (!region && !state && !city) {
    const stored = localStorage.getItem("lastVisited");
    if (stored) {
      const last = JSON.parse(stored);
      region = last.region;
      state = last.state;
      city = last.city;
    }
  }

  const steps = [
    { key: "home", label: "Home", href: "home.html" },
    { key: "places", label: "Places", href: "places.html" },
    { key: "region", label: region || "Region", href: region ? `region.html?region=${region}` : null },
    { key: "state", label: state || "State", href: state ? `state.html?state=${encodeURIComponent(state)}&region=${region}` : null },
    { key: "city", label: city || "City", href: city ? `city.html?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&region=${region}` : null },
    { key: "cart", label: "My Trail", href: "cart.html" }
  ];

  const order = ["home", "places", "region", "state", "city", "cart"];
  const currentIndex = order.indexOf(current);

  const container = document.getElementById("page-stepper");
  if (!container) return;
  const visibleSteps = steps.slice(0, currentIndex + 1);

  let html = '<div class="stepper">';

  visibleSteps.forEach((step, i) => {
    const isActive = i === currentIndex;
    const isDone = i < currentIndex;
    const canClick = step.href && i <= currentIndex && !isActive;

    let bubbleClass = "stepper-bubble";
    if (isActive) bubbleClass += " active";
    else if (isDone) bubbleClass += " done";

    const delay = `style="animation-delay:${i * 0.08}s"`;
    const inner = `<div class="${bubbleClass}" ${delay}>${i + 1}</div><span class="stepper-label" ${delay}>${step.label}</span>`;

    if (canClick) {
      html += `<a href="${step.href}" class="stepper-step">${inner}</a>`;
    } else {
      html += `<div class="stepper-step">${inner}</div>`;
    }

    if (i < visibleSteps.length - 1) {
      html += `<div class="stepper-line${isDone ? " done" : ""}" ${delay}></div>`;
    }
  });

  html += "</div>";
  container.innerHTML = html;
}