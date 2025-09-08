// ===== AUTOELITE MOTORS - MAIN APPLICATION JS =====

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
  initializeApp();
});

function initializeApp() {
  loadThemePreference();
  updateWishlistCount();
  initializeTypewriter();
  initializePageSpecificFunctions();
}

// === THEME TOGGLE FUNCTIONALITY ===
function loadThemePreference() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-bs-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-bs-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-bs-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
  
  // Add theme transition animation
  document.body.style.opacity = '0';
  setTimeout(() => {
      document.body.style.opacity = '1';
      document.body.style.transition = 'opacity 0.3s ease';
  }, 50);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  if (icon) {
      icon.className = theme === 'light' ? 'bi bi-moon-stars' : 'bi bi-sun';
  }
}

// === WISHLIST FUNCTIONALITY (USING LOCALSTORAGE) ===
function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveToWishlist(vehicle) {
  const wishlist = getWishlist();
  if (!wishlist.find(item => item.id === vehicle.id)) {
      wishlist.push(vehicle);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      updateWishlistCount();
      showToast(`${vehicle.name} added to wishlist!`, 'success');
      return true;
  } else {
      showToast(`${vehicle.name} is already in your wishlist.`, 'info');
      return false;
  }
}

function removeFromWishlist(vehicleId) {
  let wishlist = getWishlist();
  wishlist = wishlist.filter(item => item.id !== vehicleId);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  showToast('Vehicle removed from wishlist.', 'info');
  return wishlist;
}

function updateWishlistCount() {
  const countElements = document.querySelectorAll('#wishlistCount');
  const count = getWishlist().length;
  countElements.forEach(el => {
      el.textContent = count;
  });
}

function isInWishlist(vehicleId) {
  return getWishlist().some(item => item.id === vehicleId);
}

// === COMPARE FUNCTIONALITY ===
function getCompareList() {
  return JSON.parse(localStorage.getItem('compare')) || [];
}

function addToCompare(vehicle) {
  const compareList = getCompareList();
  if (compareList.length >= 3) {
      showToast('Maximum 3 vehicles can be compared at once.', 'warning');
      return false;
  }
  if (!compareList.find(item => item.id === vehicle.id)) {
      compareList.push(vehicle);
      localStorage.setItem('compare', JSON.stringify(compareList));
      showToast(`${vehicle.name} added to compare!`, 'success');
      return true;
  } else {
      showToast(`${vehicle.name} is already in comparison.`, 'info');
      return false;
  }
}

function removeFromCompare(vehicleId) {
  let compareList = getCompareList();
  compareList = compareList.filter(item => item.id !== vehicleId);
  localStorage.setItem('compare', JSON.stringify(compareList));
  showToast('Vehicle removed from comparison.', 'info');
  return compareList;
}

// === TOAST NOTIFICATIONS ===
function showToast(message, type = 'info') {
  // Create toast container if it doesn't exist
  if (!document.getElementById('toastContainer')) {
      const container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container position-fixed top-0 end-0 p-3';
      document.body.appendChild(container);
  }

  const toastId = 'toast-' + Date.now();
  const toast = document.createElement('div');
  toast.id = toastId;
  toast.className = `toast align-items-center text-bg-${type} border-0`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.setAttribute('aria-atomic', 'true');
  toast.innerHTML = `
      <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
  `;
  
  document.getElementById('toastContainer').appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 3000 });
  bsToast.show();
  
  // Remove toast from DOM after it's hidden
  toast.addEventListener('hidden.bs.toast', () => {
      toast.remove();
  });
}

// === VEHICLE FILTERING AND SORTING ===
function filterVehicles(vehicles, filters) {
  const { search, type, brand, maxPrice, sortBy } = filters;
  let filtered = vehicles.filter(vehicle => {
      const matchesSearch = !search || 
          vehicle.name.toLowerCase().includes(search.toLowerCase()) || 
          vehicle.brand.toLowerCase().includes(search.toLowerCase()) ||
          vehicle.description.toLowerCase().includes(search.toLowerCase());
      const matchesType = !type || vehicle.type === type;
      const matchesBrand = !brand || vehicle.brand === brand;
      const matchesPrice = !maxPrice || vehicle.price <= maxPrice;
      return matchesSearch && matchesType && matchesBrand && matchesPrice;
  });

  // Sorting
  switch (sortBy) {
      case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
      case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
      case 'year-new':
          filtered.sort((a, b) => b.year - a.year);
          break;
      case 'year-old':
          filtered.sort((a, b) => a.year - b.year);
          break;
      case 'name':
      default:
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
  }

  return filtered;
}

// === FORM VALIDATION ===
function validateContactForm(formData) {
  const errors = {};
  if (!formData.name.trim()) errors.name = 'Name is required';
  if (!formData.email.trim()) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Email is invalid';
  if (!formData.message.trim()) errors.message = 'Message is required';
  return errors;
}

// === LOAD VEHICLES FROM JSON ===
async function loadVehiclesData() {
  try {
      const response = await fetch('data/cars.json');
      if (!response.ok) throw new Error('Failed to load vehicles data');
      return await response.json();
  } catch (error) {
      console.error('Error loading vehicles:', error);
      showToast('Error loading vehicles. Please try again later.', 'danger');
      return [];
  }
}

// === FORMAT PRICE ===
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
  }).format(price);
}

// === TYPEWRITER EFFECT ===
function initializeTypewriter() {
  const typewriterText = document.getElementById('typewriter-text');
  if (typewriterText) {
      const texts = [
          "Premium Automotive Excellence",
          "Luxury Redefined",
          "Your Dream Car Awaits",
          "Elite Driving Experience"
      ];
      
      let currentText = 0;
      let currentChar = 0;
      let isDeleting = false;
      let typeSpeed = 100;
      
      function type() {
          const fullText = texts[currentText];
          
          if (isDeleting) {
              typewriterText.textContent = fullText.substring(0, currentChar - 1);
              currentChar--;
              typeSpeed = 50;
          } else {
              typewriterText.textContent = fullText.substring(0, currentChar + 1);
              currentChar++;
              typeSpeed = 100;
          }
          
          if (!isDeleting && currentChar === fullText.length) {
              typeSpeed = 2000;
              isDeleting = true;
          } else if (isDeleting && currentChar === 0) {
              isDeleting = false;
              currentText = (currentText + 1) % texts.length;
              typeSpeed = 500;
          }
          
          setTimeout(type, typeSpeed);
      }
      
      type();
  }
}

// === PAGE SPECIFIC INITIALIZATION ===
function initializePageSpecificFunctions() {
  const currentPage = document.body.getAttribute('data-page');
  
  switch(currentPage) {
      case 'home':
          initializeHomePage();
          break;
      case 'vehicles':
          initializeVehiclesPage();
          break;
      case 'services':
          initializeServicesPage();
          break;
      case 'contact':
          initializeContactPage();
          break;
      case 'wishlist':
          initializeWishlistPage();
          break;
      case 'compare':
          initializeComparePage();
          break;
  }
}
// Initialize vehicles page when on vehicles page
if (document.body.getAttribute('data-page') === 'vehicles') {
  document.addEventListener('DOMContentLoaded', function() {
      window.vehiclesPage = new VehiclesPage();
  });
}

function initializeHomePage() {
  // Home page specific initialization
  console.log('Initializing home page...');
}

function initializeVehiclesPage() {
  // Vehicles page specific initialization
  if (typeof VehiclesPage !== 'undefined') {
      window.vehiclesPage = new VehiclesPage();
  }
}

function initializeServicesPage() {
  // Services page specific initialization
  initializeServiceAccordions();
  initializeServiceCounters();
}

function initializeContactPage() {
  // Contact page specific initialization
  initializeContactForm();
}

function initializeWishlistPage() {
  // Wishlist page specific initialization
  loadWishlistItems();
}

function initializeComparePage() {
  // Compare page specific initialization
  loadComparisonItems();
}

// === SERVICE PAGE FUNCTIONS ===
function initializeServiceAccordions() {
  const accordions = document.querySelectorAll('.accordion-button');
  accordions.forEach(accordion => {
      accordion.addEventListener('click', function() {
          this.classList.toggle('active');
      });
  });
}

function initializeServiceCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      animateCounter(counter, target);
  });
}

function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const updateCount = () => {
      start += increment;
      if (start < target) {
          element.textContent = Math.ceil(start);
          requestAnimationFrame(updateCount);
      } else {
          element.textContent = target;
      }
  };
  
  updateCount();
}

// === CONTACT PAGE FUNCTIONS ===
function initializeContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          
          const formData = {
              name: document.getElementById('name').value,
              email: document.getElementById('email').value,
              message: document.getElementById('message').value
          };
          
          const errors = validateContactForm(formData);
          
          if (Object.keys(errors).length === 0) {
              // Form is valid, show success message
              showToast('Message sent successfully! We will contact you soon.', 'success');
              contactForm.reset();
          } else {
              // Show validation errors
              Object.keys(errors).forEach(field => {
                  showToast(errors[field], 'warning');
              });
          }
      });
  }
}

// === WISHLIST PAGE FUNCTIONS ===
function loadWishlistItems() {
  const wishlist = getWishlist();
  const container = document.getElementById('wishlistContainer');
  
  if (wishlist.length === 0) {
      container.innerHTML = `
          <div class="text-center py-5">
              <i class="bi bi-heart display-1 text-muted"></i>
              <h3>Your wishlist is empty</h3>
              <p class="text-muted">Start adding vehicles to your wishlist!</p>
              <a href="vehicles.html" class="btn btn-primary">Browse Vehicles</a>
          </div>
      `;
      return;
  }
  
  container.innerHTML = wishlist.map(vehicle => `
      <div class="col-md-6 col-lg-4 mb-4">
          <div class="vehicle-card">
              <div class="vehicle-gallery">
                  <img src="${vehicle.image}" alt="${vehicle.name}">
                  <div class="vehicle-badge">WISHLIST</div>
              </div>
              <div class="card-body">
                  <h5>${vehicle.name}</h5>
                  <h6 class="text-muted">${vehicle.brand}</h6>
                  <h4 class="text-primary">${formatPrice(vehicle.price)}</h4>
                  <button class="btn btn-danger btn-sm mt-2" onclick="removeFromWishlist(${vehicle.id})">
                      <i class="bi bi-trash"></i> Remove
                  </button>
              </div>
          </div>
      </div>
  `).join('');
}

// === COMPARE PAGE FUNCTIONS ===
function loadComparisonItems() {
  const compareList = getCompareList();
  const container = document.getElementById('compareContainer');
  
  if (compareList.length === 0) {
      container.innerHTML = `
          <div class="text-center py-5">
              <i class="bi bi-clipboard2-data display-1 text-muted"></i>
              <h3>No vehicles to compare</h3>
              <p class="text-muted">Add vehicles to compare from the inventory page.</p>
              <a href="vehicles.html" class="btn btn-primary">Browse Vehicles</a>
          </div>
      `;
      return;
  }
  
  // Create comparison table
  container.innerHTML = `
      <div class="table-responsive">
          <table class="table table-bordered">
              <thead>
                  <tr>
                      <th>Specification</th>
                      ${compareList.map(vehicle => `<th>${vehicle.name}</th>`).join('')}
                  </tr>
              </thead>
              <tbody>
                  <tr><td>Brand</td>${compareList.map(v => `<td>${v.brand}</td>`).join('')}</tr>
                  <tr><td>Price</td>${compareList.map(v => `<td>${formatPrice(v.price)}</td>`).join('')}</tr>
                  <tr><td>Year</td>${compareList.map(v => `<td>${v.year}</td>`).join('')}</tr>
                  <tr><td>Engine</td>${compareList.map(v => `<td>${v.engine}</td>`).join('')}</tr>
                  <tr><td>Horsepower</td>${compareList.map(v => `<td>${v.horsepower} HP</td>`).join('')}</tr>
              </tbody>
          </table>
      </div>
  `;
}

// === GLOBAL EVENT LISTENERS ===
document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Initialize tooltips
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});

// === EXPORT FUNCTIONS FOR GLOBAL USE ===
window.App = {
  toggleTheme,
  getWishlist,
  saveToWishlist,
  removeFromWishlist,
  isInWishlist,
  addToCompare,
  getCompareList,
  removeFromCompare,
  showToast,
  filterVehicles,
  validateContactForm,
  loadVehiclesData,
  formatPrice,
  initializeTypewriter
};

// === VEHICLES PAGE CLASS ===
class VehiclesPage {
  constructor() {
      this.vehicles = [];
      this.filteredVehicles = [];
      this.currentFilters = {
          search: '',
          price: 200000,
          types: [],
          brands: [],
          year: ''
      };
      this.currentView = 'grid';
      this.init();
  }

  async init() {
      await this.loadVehicles();
      this.setupEventListeners();
      this.renderVehicles();
      this.updateResultsCount();
  }

  async loadVehicles() {
      try {
          this.vehicles = await loadVehiclesData();
          this.filteredVehicles = [...this.vehicles];
      } catch (error) {
          console.error('Error loading vehicles:', error);
      }
  }

  setupEventListeners() {
      // Search input
      document.getElementById('searchInput').addEventListener('input', (e) => {
          this.currentFilters.search = e.target.value.toLowerCase();
          this.filterVehicles();
      });

      // Price range
      const priceRange = document.getElementById('priceRange');
      const priceValue = document.getElementById('priceValue');
      
      priceRange.addEventListener('input', (e) => {
          this.currentFilters.price = parseInt(e.target.value);
          priceValue.textContent = `$${this.currentFilters.price.toLocaleString()}`;
          this.filterVehicles();
      });

      // Type and brand filters
      document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
          checkbox.addEventListener('change', (e) => {
              const value = e.target.value;
              const filterType = e.target.name;
              
              if (e.target.checked) {
                  this.currentFilters[filterType + 's'].push(value);
              } else {
                  this.currentFilters[filterType + 's'] = this.currentFilters[filterType + 's'].filter(item => item !== value);
              }
              
              this.filterVehicles();
          });
      });

      // Year filter
      document.getElementById('yearFilter').addEventListener('change', (e) => {
          this.currentFilters.year = e.target.value;
          this.filterVehicles();
      });

      // View toggle
      document.getElementById('gridViewBtn').addEventListener('click', () => this.setView('grid'));
      document.getElementById('listViewBtn').addEventListener('click', () => this.setView('list'));

      // Reset filters
      document.getElementById('resetFilters').addEventListener('click', () => this.resetFilters());
      document.getElementById('resetFiltersBtn').addEventListener('click', () => this.resetFilters());
  }

  filterVehicles() {
      this.filteredVehicles = this.vehicles.filter(vehicle => {
          const matchesSearch = !this.currentFilters.search || 
              vehicle.name.toLowerCase().includes(this.currentFilters.search) ||
              vehicle.brand.toLowerCase().includes(this.currentFilters.search);

          const matchesPrice = vehicle.price <= this.currentFilters.price;
          const matchesTypes = this.currentFilters.types.length === 0 || this.currentFilters.types.includes(vehicle.type);
          const matchesBrands = this.currentFilters.brands.length === 0 || this.currentFilters.brands.includes(vehicle.brand);
          const matchesYear = !this.currentFilters.year || vehicle.year.toString() === this.currentFilters.year;

          return matchesSearch && matchesPrice && matchesTypes && matchesBrands && matchesYear;
      });

      this.renderVehicles();
      this.updateResultsCount();
  }

  setView(view) {
      this.currentView = view;
      const container = document.getElementById('vehiclesContainer');
      container.className = `row ${view}-view`;
      this.renderVehicles();
  }

  renderVehicles() {
      const container = document.getElementById('vehiclesContainer');
      
      if (this.filteredVehicles.length === 0) {
          document.getElementById('noResults').classList.remove('d-none');
          container.innerHTML = '';
          return;
      }

      document.getElementById('noResults').classList.add('d-none');
      
      container.innerHTML = this.filteredVehicles.map(vehicle => `
          <div class="col-md-${this.currentView === 'grid' ? '6' : '12'} mb-4">
              <div class="vehicle-card">
                  <div class="vehicle-gallery">
                      <img src="${vehicle.image}" alt="${vehicle.name}">
                      <div class="vehicle-badge">${vehicle.year === 2024 ? 'NEW' : 'PRE-OWNED'}</div>
                  </div>
                  <div class="card-body">
                      <h5>${vehicle.name}</h5>
                      <h6 class="text-muted">${vehicle.brand}</h6>
                      <h4 class="text-primary">${formatPrice(vehicle.price)}</h4>
                      <div class="vehicle-actions">
                          <button class="btn btn-sm btn-primary me-2" onclick="vehiclesPage.showQuickView(${vehicle.id})">
                              <i class="bi bi-eye"></i> View Details
                          </button>
                          <button class="btn btn-sm btn-outline-secondary me-2" onclick="addToCompare(${vehicle})">
                              <i class="bi bi-clipboard2-plus"></i> Compare
                          </button>
                          <button class="btn btn-sm btn-outline-danger" onclick="${isInWishlist(vehicle.id) ? 
                              `removeFromWishlist(${vehicle.id})` : 
                              `saveToWishlist(${JSON.stringify(vehicle).replace(/"/g, '&quot;')})`}">
                              <i class="bi bi-heart${isInWishlist(vehicle.id) ? '-fill' : ''}"></i> 
                              ${isInWishlist(vehicle.id) ? 'Remove' : 'Wishlist'}
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      `).join('');
  }

  showQuickView(vehicleId) {
      const vehicle = this.vehicles.find(v => v.id === vehicleId);
      if (!vehicle) return;

      // Populate quick view modal
      const modal = new bootstrap.Modal(document.getElementById('quickViewModal'));
      modal.show();
  }

  updateResultsCount() {
      const count = this.filteredVehicles.length;
      const total = this.vehicles.length;
      document.getElementById('resultsCount').textContent = 
          `Showing ${count} of ${total} vehicle${total !== 1 ? 's' : ''}`;
  }

  resetFilters() {
      document.getElementById('searchInput').value = '';
      document.getElementById('priceRange').value = 200000;
      document.getElementById('priceValue').textContent = '$200,000';
      document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
      document.getElementById('yearFilter').value = '';
      
      this.currentFilters = {
          search: '',
          price: 200000,
          types: [],
          brands: [],
          year: ''
      };
      
      this.filterVehicles();
      showToast('Filters reset successfully', 'success');
  }
}

// Initialize vehicles page if on vehicles page
if (document.body.getAttribute('data-page') === 'vehicles') {
  document.addEventListener('DOMContentLoaded', function() {
      window.vehiclesPage = new VehiclesPage();
  });
}