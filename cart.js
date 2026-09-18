function getCart() {
  const stored = localStorage.getItem("cart");
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  render(); // redraw everything after removing
}

function groupByCategory(cart) {
  const groups = {};
  cart.forEach((item) => {
    if (!groups[item.category]) groups[item.category] = [];
    groups[item.category].push(item);
  });
  return groups;
}

function directionsUrl(item) {
  return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`;
}

function setupAddMoreLink() {
  const link = document.getElementById("add-more-link");
  const stored = localStorage.getItem("lastVisited");

  if (stored) {
    const { city, state, region } = JSON.parse(stored);
    link.href = `city.html?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&region=${region}`;
    link.textContent = `+ Add more from ${city}`;
  } else {
    link.href = "places.html";
    link.textContent = "+ Browse places";
  }
}

function render() {
  const cart = getCart();
  const groupsContainer = document.getElementById("cart-groups");
  const budgetCount = document.getElementById("budget-count");
  const budgetTotal = document.getElementById("budget-total");
  const fullDirectionsBtn = document.getElementById("full-directions-btn");

  groupsContainer.innerHTML = "";

  if (cart.length === 0) {
    groupsContainer.innerHTML = `<p style="color:#3D2C52AA;">Nothing added yet. Browse places and tap + to build your trail.</p>`;
    budgetCount.textContent = "";
    budgetTotal.textContent = "";
    fullDirectionsBtn.style.display = "none";
    return;
  }

  const groups = groupByCategory(cart);

  for (const category in groups) {
    const section = document.createElement("div");
    section.className = "cart-group";

    const label = document.createElement("p");
    label.className = "cart-group-label";
    label.textContent = category;
    section.appendChild(label);

    groups[category].forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div>
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-area">${item.area}</p>
        </div>
        <div class="cart-row-actions">
          <span class="cart-item-price">${item.price === 0 ? "Free" : "₹" + item.price}</span>
          <a href="${directionsUrl(item)}" target="_blank" class="cart-directions-btn">Directions</a>
          <button class="cart-remove-btn" data-id="${item.id}">Remove</button>
        </div>
      `;
      section.appendChild(row);
    });

    groupsContainer.appendChild(section);
  }

  // attach remove-button listeners after the HTML is built
  document.querySelectorAll(".cart-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.getAttribute("data-id"));
    });
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  budgetCount.textContent = `Stops added: ${cart.length}`;
  budgetTotal.textContent = `Estimated total: ₹${total.toLocaleString("en-IN")}`;

  // build one Google Maps link with every stop as a waypoint
  const waypoints = cart.map((item) => `${item.lat},${item.lng}`).join("/");
  fullDirectionsBtn.href = `https://www.google.com/maps/dir/${waypoints}`;
  fullDirectionsBtn.style.display = "inline-block";
}

render();
renderStepper("cart");
setupAddMoreLink();