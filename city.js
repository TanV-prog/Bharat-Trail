const params = new URLSearchParams(window.location.search);
const city = params.get("city");
const state = params.get("state");
const region = params.get("region");

if (city) {
  localStorage.setItem("lastVisited", JSON.stringify({ city, state, region }));
}

const heading = document.getElementById("city-heading");
const backLink = document.getElementById("back-link");
const tabsContainer = document.getElementById("category-tabs");
const itemList = document.getElementById("item-list");

heading.textContent = city || "City not found";
backLink.href = `state.html?state=${encodeURIComponent(state)}&region=${region}`;
backLink.textContent = `← Back to ${state}`;

const categories = ["Temples", "Caves", "Beaches", "Food", "Hotels"];
let activeCategory = "Temples";

function getCart() {
  const stored = localStorage.getItem("cart");
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function isInCart(id) {
  return getCart().some((item) => item.id === id);
}

function addToCart(item) {
  const cart = getCart();
  if (!cart.some((i) => i.id === item.id)) {
    cart.push(item);
    saveCart(cart);
  }
  renderItems();
}

function removeFromCartHere(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderItems();
}

function isCategoryFullyAdded() {
  const items = CHENNAI_DATA[activeCategory] || [];
  const cart = getCart();
  return items.length > 0 && items.every((item) => cart.some((i) => i.id === item.id));
}

function addAllInCategory() {
  const items = CHENNAI_DATA[activeCategory] || [];
  const cart = getCart();

  items.forEach((item) => {
    if (!cart.some((i) => i.id === item.id)) {
      cart.push({ ...item, category: activeCategory });
    }
  });

  saveCart(cart);
  renderItems();
}

function removeAllInCategory() {
  const items = CHENNAI_DATA[activeCategory] || [];
  const idsToRemove = items.map((item) => item.id);
  const cart = getCart().filter((item) => !idsToRemove.includes(item.id));
  saveCart(cart);
  renderItems();
}

function renderTabs() {
  tabsContainer.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "category-tab" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderTabs();
      renderItems();
    });
    tabsContainer.appendChild(btn);
  });
}

function updateAddAllButton() {
  const btn = document.getElementById("add-all-btn");
  const allAdded = isCategoryFullyAdded();
  btn.textContent = allAdded ? "Remove all in this category" : "Add all in this category";
  btn.onclick = allAdded ? removeAllInCategory : addAllInCategory;
}

function renderItems() {
  itemList.innerHTML = "";
  const items = CHENNAI_DATA[activeCategory] || [];

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "item-card";

    const added = isInCart(item.id);

    card.innerHTML = `
      <div class="item-info">
        <h3 data-id="${item.id}">${item.name}</h3>
        <p class="item-area">${item.area}</p>
        <p class="item-note">${item.note}</p>
        <p class="item-price">${item.price === 0 ? "Free entry" : "₹" + item.price}</p>
      </div>
    `;

    const addBtn = document.createElement("button");
    addBtn.className = "add-btn" + (added ? " added" : "");
    addBtn.textContent = added ? "✕" : "+";
    addBtn.addEventListener("click", () => {
      if (added) {
        removeFromCartHere(item.id);
      } else {
        addToCart({ ...item, category: activeCategory });
      }
    });

    card.appendChild(addBtn);
    itemList.appendChild(card);

    const nameEl = card.querySelector("h3");
    nameEl.addEventListener("click", () => openModal(item));
  });

  updateAddAllButton();
}

const modal = document.getElementById("detail-modal");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");

const detailLabels = {
  deity: "Deity",
  tradition: "Tradition",
  age: "Age",
  significance: "Significance",
  unique: "What Makes It Unique",
  otherDeities: "Other Deities",
  timings: "Timings",
  specialRituals: "Special Rituals",
  festivals: "Major Festivals",
  sacredTree: "Sacred Tree",
  tank: "Temple Tank",
  dressCode: "Dress Code",
  bestTime: "Best Time to Visit",
  rating: "Rating",
  facts: "Interesting Facts",
  style: "Architecture",
  legend: "Legend",
  fullName: "Full Name",
  built: "Built",
  history: "History"
};

function openModal(item) {
  let html = "";

  if (item.image) {
    html += `<img src="${item.image}" alt="${item.name}" class="modal-image">`;
  }

  html += `<h2>${item.name}</h2>`;

  if (!item.details) {
    html += `<p>More details coming soon.</p>`;
  } else {
    const d = item.details;
    for (const key in d) {
      const label = detailLabels[key] || key;
      html += `
        <div class="detail-row">
          <p class="detail-label">${label}</p>
          <p class="detail-value">${d[key]}</p>
        </div>
      `;
    }
  }

  modalContent.innerHTML = html;
  modal.classList.remove("hidden");
}

modalClose.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

renderTabs();
renderItems();
renderStepper("city");