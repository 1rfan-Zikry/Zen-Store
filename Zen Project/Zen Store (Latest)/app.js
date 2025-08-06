// =====================
// Search functionality
// =====================
const searchInput = document.querySelector('.search-bar input');
const searchIcon = document.querySelector('.search-bar i');

function handleSearch() {
  const query = searchInput.value.trim();
  if (query) {
    console.log("Searching for:", query);
    // Future: redirect or filter products
  }
}

if (searchInput && searchIcon) {
  searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') handleSearch();
  });

  searchIcon.addEventListener('click', handleSearch);
}

// ===============================
// Navigation active class toggle
// ===============================
const navLinks = document.querySelectorAll('.nav-links a');

if (navLinks.length) {
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// =======================
// Showcase hover effects
// =======================
const showcaseItems = document.querySelectorAll('.showcase .items img');

if (showcaseItems.length) {
  showcaseItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'scale(1.05)';
      item.style.transition = 'transform 0.3s ease';
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'scale(1)';
    });
  });
}

// ====================
// Icons: User & Cart
// ====================
const userIcon = document.querySelector('.fa-user');
const cartIcon = document.querySelector('.fa-shopping-cart');

if (userIcon) {
  userIcon.addEventListener('click', () => {
    window.location.href = 'profile.html';
  });
}

if (cartIcon) {
  cartIcon.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });
}

// =======================
// Mobile nav (placeholder)
// =======================
function toggleMobileNav() {
  console.log('Mobile nav toggled');
}
