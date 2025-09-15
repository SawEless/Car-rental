// ===== AUTOELITE MOTORS - MAIN.JS (Refined) =====

document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
  setupThemeToggle();
  enableBootstrapTooltips();
});

// === APP INITIALIZATION ===
function initializeApp() {
  loadThemePreference();
  updateWishlistCount();
  initializeTypewriter();
  initializePageFunctions();
}

// === THEME HANDLING ===
function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-bs-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-bs-theme", next);
    localStorage.setItem("theme", next);
    updateThemeIcon(next);
    document.body.style.opacity = 0;
    setTimeout(() => {
      document.body.style.opacity = 1;
      document.body.style.transition = "opacity 0.3s ease";
    }, 50);
  });
}

function loadThemePreference() {
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-bs-theme", saved);
  updateThemeIcon(saved);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#themeToggle i");
  if (!icon) return;
  icon.className = theme === "light" ? "bi bi-moon-stars" : "bi bi-sun";
}

function enableBootstrapTooltips() {
  document.querySelectorAll("[data-bs-toggle='tooltip']").forEach(el => {
    new bootstrap.Tooltip(el);
  });
}

// === VEHICLE DATA ===
async function loadVehiclesData() {
  return [
    {
      id: 1, name: "Tesla Model S", brand: "Tesla", price: 120000, year: 2024,
      type: "Electric", mileage: 5000, description: "Luxury electric sedan with autopilot features.",
      image: "assets/images/x.jpg", engine: "Dual Motor", transmission: "Automatic",
      fuelType: "Electric", horsepower: 670, features: ["Autopilot", "Premium Sound", "Panoramic Roof"]
    },
    {
      id: 2, name: "BMW X5", brand: "BMW", price: 95000, year: 2023, type: "SUV", mileage: 10000,
      description: "Spacious luxury SUV with cutting-edge technology.",
      image: "assets/images/x.jpg", engine: "3.0L Turbo", transmission: "Automatic",
      fuelType: "Petrol", horsepower: 456, features: ["All-Wheel Drive", "Leather Seats", "Navigation"]
    },
    {
      id: 3, name: "Mercedes C-Class", brand: "Mercedes-Benz", price: 80000, year: 2022, type: "Sedan", mileage: 15000,
      description: "Executive sedan combining comfort and performance.",
      image: "assets/images/me.jpg", engine: "2.0L Turbo", transmission: "Automatic",
      fuelType: "Petrol", horsepower: 255, features: ["Adaptive Cruise", "LED Lights", "Wireless Charging"]
    },
    
    
  {
    id: 4,
    name: "BMW X7",
    brand: "BMW",
    price: 98000,
    year: 2023,
    type: "SUV",
    mileage: 12000,
    description: "Premium full-size SUV with spacious interior and advanced tech.",
    image: "assets/images/bmw.jpg",
    engine: "4.4L V8 TwinTurbo",
    transmission: "Automatic",
    fuelType: "Petrol",
    horsepower: 523,
    features: ["All-Wheel Drive", "Leather Seats", "Navigation System"]
  },
  {
    id: 8,
    name: "Audi A6 Avant",
    brand: "Audi",
    price: 85000,
    year: 2023,
    type: "Wagon",
    mileage: 10000,
    description: "Luxury wagon offering sporty performance with extended cargo space.",
    image: "assets/images/aud.jpg",
    engine: "3.0L Turbo V6",
    transmission: "Automatic",
    fuelType: "Petrol",
    horsepower: 350,
    features: ["Panoramic Roof", "Adaptive Cruise", "Premium Audio"]
  },
  {
    id: 9,
    name: "Porsche 911 Carrera",
    brand: "Porsche",
    price: 150000,
    year: 2024,
    type: "Sports Car",
    mileage: 2000,
    description: "Iconic sports car with high performance and sleek design.",
    image: "assets/images/pp.jpg",
    engine: "3.0L Twin-Turbo Flat-6",
    transmission: "Automatic",
    fuelType: "Petrol",
    horsepower: 443,
    features: ["Sport Chrono Package", "Adaptive Suspension", "Bose Audio"]
  }
];

  ;
}
function loadFeaturedVehicles() {
    const featured = [
        {
            id: 1,
            name: "Tesla Model S",
            brand: "Tesla",
            price: 120000,
            image: "assets/images/x.jpg"
        },
        {
            id: 2,
            name: "BMW X7",
            brand: "BMW",
            price: 98000,
            image: "assets/images/bmw.jpg"
        },
        {
            id: 3,
            name: "Audi A6 Avant",
            brand: "Audi",
            price: 85000,
            image: "assets/images/aud.jpg"
        }
    ];

    const container = document.getElementById("featuredVehicles");
    if (!container) return;

    container.innerHTML = featured.map(v => `
        <div class="col-md-4">
            <div class="card shadow-sm h-100 hover-effect">
                <img src="${v.image}" class="card-img-top" alt="${v.name}">
                <div class="card-body text-center">
                    <h5 class="card-title">${v.name}</h5>
                    <p class="card-text text-muted">${v.brand}</p>
                    <p class="card-text fw-bold">$${v.price.toLocaleString()}</p>
                    <button class="btn btn-primary btn-sm me-2" onclick='addToCompare(${JSON.stringify(v).replace(/"/g,"&quot;")})'>
                        <i class="bi bi-clipboard2-plus"></i> Compare
                    </button>
                    <button class="btn btn-outline-danger btn-sm" onclick='saveToWishlist(${JSON.stringify(v).replace(/"/g,"&quot;")})'>
                        <i class="bi bi-heart"></i> Wishlist
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}


// === WISHLIST ===
function getWishlist() { return JSON.parse(localStorage.getItem("wishlist")) || []; }
function updateWishlistCount() { document.querySelectorAll("#wishlistCount").forEach(el => el.textContent = getWishlist().length); }
function isInWishlist(id) { return getWishlist().some(v => v.id === id); }

function saveToWishlist(vehicle) {
  const list = getWishlist();
  if (!list.find(v => v.id === vehicle.id)) {
    list.push(vehicle);
    localStorage.setItem("wishlist", JSON.stringify(list));
    updateWishlistCount();
    showToast(`${vehicle.name} added to wishlist!`, "success");
    if (window.vehiclesPage) window.vehiclesPage.render();
  } else removeFromWishlist(vehicle.id);
}

function removeFromWishlist(id) {
  const list = getWishlist().filter(v => v.id !== id);
  localStorage.setItem("wishlist", JSON.stringify(list));
  updateWishlistCount();
  showToast("Vehicle removed from wishlist.", "info");
  if (window.vehiclesPage) window.vehiclesPage.render();
  loadWishlistItems();
}

// === COMPARE ===
function getCompareList() { return JSON.parse(localStorage.getItem("compare")) || []; }

function addToCompare(vehicle) {
  const list = getCompareList();
  if (list.length >= 3) return showToast("Maximum 3 vehicles allowed.", "warning");
  if (!list.find(v => v.id === vehicle.id)) {
    list.push(vehicle);
    localStorage.setItem("compare", JSON.stringify(list));
    showToast(`${vehicle.name} added to compare!`, "success");
    setTimeout(() => window.location.href = "compare.html", 500);
  } else showToast(`${vehicle.name} already in comparison.`, "info");
}

function removeFromCompare(id) {
  const list = getCompareList().filter(v => v.id !== id);
  localStorage.setItem("compare", JSON.stringify(list));
  showToast("Vehicle removed from comparison.", "info");
  loadComparisonItems();
}

// === TOASTS ===
function showToast(message, type = "info") {
  if (!document.getElementById("toastContainer")) {
    const container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container position-fixed top-0 end-0 p-3";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast text-bg-${type} border-0`;
  toast.innerHTML = `<div class="d-flex">
    <div class="toast-body">${message}</div>
    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
  </div>`;
  
  document.getElementById("toastContainer").appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
  bsToast.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

// === PRICE FORMAT ===
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

// === TYPEWRITER ===
function initializeTypewriter() {
  const el = document.getElementById("typewriter-text");
  if (!el) return;
  const texts = ["Premium Automotive Excellence","Luxury Redefined","Your Dream Car Awaits","Elite Driving Experience"];
  let i = 0, j = 0, deleting = false;

  function type() {
    const full = texts[i];
    el.textContent = deleting ? full.substring(0,j--) : full.substring(0,j++);
    if (!deleting && j === full.length) { deleting = true; setTimeout(type, 2000); return; }
    if (deleting && j === 0) { deleting = false; i = (i + 1) % texts.length; }
    setTimeout(type, deleting ? 50 : 100);
  }

  type();
}

// === PAGE SPECIFIC FUNCTIONS ===
function initializePageFunctions() {
  const page = document.body.dataset.page;
  if (page === "vehicles") window.vehiclesPage = new VehiclesPage();
  if (page === "wishlist") loadWishlistItems();
  if (page === "compare") loadComparisonItems();
}

// === WISHLIST PAGE ===
function loadWishlistItems() {
  const list = getWishlist();
  const container = document.getElementById("wishlistContainer");
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<div class="text-center py-5">
      <i class="bi bi-heart display-1 text-muted"></i>
      <h3>Your wishlist is empty</h3>
      <a href="vehicles.html" class="btn btn-primary mt-3">Browse Vehicles</a>
    </div>`;
    return;
  }

  container.innerHTML = list.map(v => `
    <div class="col-md-6 col-lg-4 mb-4">
      <div class="vehicle-card">
        <div class="vehicle-gallery"><img src="${v.image}" alt="${v.name}">
          <div class="vehicle-badge">WISHLIST</div>
        </div>
        <div class="card-body">
          <h5>${v.name}</h5><h6>${v.brand}</h6><h4>${formatPrice(v.price)}</h4>
          <button class="btn btn-danger btn-sm mt-2" onclick="removeFromWishlist(${v.id})">
            <i class="bi bi-trash"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// === COMPARE PAGE ===
function loadComparisonItems() {
  const list = getCompareList();
  const container = document.getElementById("compareContainer");
  if (!container) return;

  if (!list.length) {
    container.innerHTML = `<div class="text-center py-5">
      <i class="bi bi-clipboard2-data display-1 text-muted"></i>
      <h3>No vehicles to compare</h3>
      <a href="vehicles.html" class="btn btn-primary mt-3">Browse Vehicles</a>
    </div>`;
    return;
  }

  const table = `
    <div class="table-responsive">
      <table class="table table-bordered text-center">
        <thead>
          <tr><th>Specification</th>${list.map(v => `<th>${v.name}</th>`).join("")}</tr>
        </thead>
        <tbody>
          <tr><td>Brand</td>${list.map(v => `<td>${v.brand}</td>`).join("")}</tr>
          <tr><td>Price</td>${list.map(v => `<td>${formatPrice(v.price)}</td>`).join("")}</tr>
          <tr><td>Year</td>${list.map(v => `<td>${v.year}</td>`).join("")}</tr>
          <tr><td>Engine</td>${list.map(v => `<td>${v.engine}</td>`).join("")}</tr>
          <tr><td>Horsepower</td>${list.map(v => `<td>${v.horsepower} HP</td>`).join("")}</tr>
        </tbody>
      </table>
    </div>
  `;

  container.innerHTML = table;
}

// === VEHICLES PAGE ===
class VehiclesPage {
  constructor() {
    this.vehicles = [];
    this.filtered = [];
    this.filters = { search: "", price: 200000, types: [], brands: [], year: "" };
    this.view = "grid";
    this.init();
  }

  async init() {
    this.vehicles = await loadVehiclesData();
    this.filtered = [...this.vehicles];
    this.setupListeners();
    this.render();
  }

  setupListeners() {
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", e => { this.filters.search = e.target.value.toLowerCase(); this.applyFilters(); });

    const priceRange = document.getElementById("priceRange");
    const priceVal = document.getElementById("priceValue");
    if (priceRange && priceVal) priceRange.addEventListener("input", e => {
      this.filters.price = +e.target.value;
      priceVal.textContent = `$${this.filters.price.toLocaleString()}`;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filtered = this.vehicles.filter(v => {
      const matchesSearch = v.name.toLowerCase().includes(this.filters.search) || v.brand.toLowerCase().includes(this.filters.search);
      const matchesPrice = v.price <= this.filters.price;
      return matchesSearch && matchesPrice;
    });
    this.render();
  }

  render() {
    const container = document.getElementById("vehiclesContainer");
    if (!container) return;

    if (!this.filtered.length) { container.innerHTML = "<p class='text-center py-5'>No vehicles found</p>"; return; }

    container.innerHTML = this.filtered.map(v => `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="vehicle-card">
          <div class="vehicle-gallery">
            <img src="${v.image}" alt="${v.name}">
            <div class="vehicle-badge">${v.year === 2024 ? "NEW" : "PRE-OWNED"}</div>
          </div>
          <div class="card-body">
            <h5>${v.name}</h5><h6>${v.brand}</h6>
            <h4 class="price">${formatPrice(v.price)}</h4>
            <div class="vehicle-actions">
              <button class="btn btn-sm btn-primary me-2" onclick="vehiclesPage.showQuickView(${v.id})">
                <i class="bi bi-eye"></i> View
              </button>
              <button class="btn btn-sm btn-outline-secondary me-2" onclick='addToCompare(${JSON.stringify(v).replace(/"/g,"&quot;")})'>
                <i class="bi bi-clipboard2-plus"></i> Compare
              </button>
              <button class="btn btn-sm btn-outline-danger" onclick='${isInWishlist(v.id) ? `removeFromWishlist(${v.id})` : `saveToWishlist(${JSON.stringify(v).replace(/"/g,"&quot;")})` }'>
                <i class="bi bi-heart${isInWishlist(v.id) ? "-fill" : ""}"></i> ${isInWishlist(v.id) ? "Remove" : "Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join("");
  }

  showQuickView(id) {
    const vehicle = this.vehicles.find(v => v.id === id);
    if (!vehicle) return;

    const modal = document.getElementById("quickViewModal");
    modal.querySelector(".modal-title").textContent = vehicle.name;
    modal.querySelector(".modal-body").innerHTML = `
      <img src="${vehicle.image}" class="img-fluid mb-3">
      <p>${vehicle.description}</p>
      <ul>
        <li>Brand: ${vehicle.brand}</li>
        <li>Year: ${vehicle.year}</li>
        <li>Price: ${formatPrice(vehicle.price)}</li>
        <li>Engine: ${vehicle.engine}</li>
        <li>Transmission: ${vehicle.transmission}</li>
        <li>Fuel: ${vehicle.fuelType}</li>
        <li>Horsepower: ${vehicle.horsepower} HP</li>
        <li>Features: ${vehicle.features.join(", ")}</li>
      </ul>
    `;
    new bootstrap.Modal(modal).show();
  }
}
