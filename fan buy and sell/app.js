// FAN BUY AND SELL - Ecommerce Marketplace JavaScript

// Sample Product Data with Sellers
const products = [
  {
    id: 1,
    title: "iPhone 14 Pro Max 256GB",
    price: 1200000,
    description: "Brand new iPhone 14 Pro Max with 256GB storage. Deep Purple color. Includes original box, charger, and warranty. Excellent condition with no scratches. Battery health 100%.",
    category: "Electronics",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800",
    seller: {
      id: 1,
      name: "John Mobile",
      phone: "+256 701 234567",
      email: "john@mobile.com",
      rating: 4.8
    }
  },
  {
    id: 2,
    title: "Toyota Land Cruiser Prado 2022",
    price: 85000000,
    description: "Well maintained Toyota Land Cruiser Prado 2022 model. White color, automatic transmission, 4x4. Mileage: 35,000 km. Full service history available.",
    category: "Vehicles",
    location: "Entebbe",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
    seller: {
      id: 2,
      name: "Auto Deals Uganda",
      phone: "+256 702 345678",
      email: "info@autodeals.ug",
      rating: 4.9
    }
  },
  {
    id: 3,
    title: "Designer Leather Handbag",
    price: 450000,
    description: "Authentic designer leather handbag. Brown color with gold hardware. Perfect condition, used only twice. Comes with dust bag and authenticity card.",
    category: "Fashion",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    seller: {
      id: 3,
      name: "Fashion Hub",
      phone: "+256 703 456789",
      email: "sales@fashionhub.ug",
      rating: 4.7
    }
  },
  {
    id: 4,
    title: "Professional DSLR Camera Kit",
    price: 3500000,
    description: "Canon EOS 90D with 18-135mm lens. Includes camera bag, extra battery, memory cards, and lens filters. Perfect for photography enthusiasts.",
    category: "Electronics",
    location: "Jinja",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    seller: {
      id: 4,
      name: "Photo Studio Uganda",
      phone: "+256 704 567890",
      email: "studio@photo.ug",
      rating: 4.6
    }
  },
  {
    id: 5,
    title: "Modern Sofa Set",
    price: 2800000,
    description: "3-piece modern sofa set in gray fabric. Includes 3-seater, 2-seater, and 1-seater. Comfortable cushions, sturdy frame. Free delivery in Kampala.",
    category: "Home & Furniture",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    seller: {
      id: 5,
      name: "Home Comfort",
      phone: "+256 705 678901",
      email: "sales@homecomfort.ug",
      rating: 4.5
    }
  },
  {
    id: 6,
    title: "MacBook Pro M2 14-inch",
    price: 6500000,
    description: "Apple MacBook Pro with M2 chip, 14-inch display, 16GB RAM, 512GB SSD. Space Gray. Used for 6 months, excellent condition. Includes original charger and box.",
    category: "Electronics",
    location: "Mbale",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    seller: {
      id: 6,
      name: "Tech World Uganda",
      phone: "+256 706 789012",
      email: "info@techworld.ug",
      rating: 4.9
    }
  },
  {
    id: 7,
    title: "Nike Air Jordan Sneakers",
    price: 650000,
    description: "Authentic Nike Air Jordan 1 Retro High OG. Size 42. Never worn, deadstock condition. Comes with original box and receipt.",
    category: "Fashion",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    seller: {
      id: 7,
      name: "Sneaker Palace",
      phone: "+256 707 890123",
      email: "orders@sneakerpalace.ug",
      rating: 4.8
    }
  },
  {
    id: 8,
    title: "Gaming Console Bundle",
    price: 1800000,
    description: "PlayStation 5 with 2 controllers, 5 games, and gaming headset. Like new condition. Still under warranty until December 2024.",
    category: "Electronics",
    location: "Gulu",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
    seller: {
      id: 8,
      name: "Game Zone Uganda",
      phone: "+256 708 901234",
      email: "games@gamezone.ug",
      rating: 4.7
    }
  },
  {
    id: 9,
    title: "Office Desk with Chair",
    price: 1200000,
    description: "Executive office desk with ergonomic chair. Wooden desk with drawers, leather chair with adjustable height. Perfect for home office.",
    category: "Home & Furniture",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800",
    seller: {
      id: 9,
      name: "Office Solutions",
      phone: "+256 709 012345",
      email: "info@officesolutions.ug",
      rating: 4.4
    }
  },
  {
    id: 10,
    title: "Mountain Bike",
    price: 1500000,
    description: "Professional mountain bike, 27-speed, dual suspension. Aluminum frame, disc brakes. Used for light trail riding, excellent condition.",
    category: "Sports",
    location: "Mbarara",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
    seller: {
      id: 10,
      name: "Bike World",
      phone: "+256 710 123456",
      email: "sales@bikeworld.ug",
      rating: 4.6
    }
  },
  {
    id: 11,
    title: "Smart Watch Pro",
    price: 850000,
    description: "Advanced smartwatch with health tracking, GPS, water resistance. Compatible with both iOS and Android. Includes extra bands and charger.",
    category: "Electronics",
    location: "Arua",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    seller: {
      id: 11,
      name: "Gadget Shop",
      phone: "+256 711 234567",
      email: "info@gadgetshop.ug",
      rating: 4.5
    }
  },
  {
    id: 12,
    title: "Luxury Watch Collection",
    price: 5000000,
    description: "Premium Swiss watch, stainless steel, automatic movement. Water resistant to 100m. Original box and papers included.",
    category: "Fashion",
    location: "Kampala",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
    seller: {
      id: 12,
      name: "Luxury Timepieces",
      phone: "+256 712 345678",
      email: "contact@luxurytime.ug",
      rating: 4.9
    }
  }
];

// Sample Users Data
const users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@fanbuyandsell.com",
    password: "admin123",
    role: "admin"
  },
  {
    id: 2,
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "user"
  }
];

// Current logged in user
let currentUser = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  loadPage();
  setupNavigation();
  setupSearch();
  checkAuth();
});

// Page routing
function loadPage() {
  const path = window.location.hash || '#home';
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
  });

  // Show the requested page
  if (path === '#home') {
    showHomePage();
  } else if (path === '#product') {
    showProductDetail();
  } else if (path === '#login') {
    showLoginPage();
  } else if (path === '#signup') {
    showSignupPage();
  } else if (path === '#admin') {
    showAdminDashboard();
  } else if (path === '#post-product') {
    showPostProductPage();
  } else {
    showHomePage();
  }
}

// Setup navigation
function setupNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = this.getAttribute('href');
      window.location.hash = target;
      loadPage();
    });
  });
}

// Setup search functionality
function setupSearch() {
  const searchForm = document.querySelector('.search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const searchTerm = document.querySelector('.search-input').value.toLowerCase();
      filterProducts(searchTerm);
    });
  }
}

// Filter products based on search
function filterProducts(searchTerm) {
  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.location.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );
  displayProducts(filteredProducts);
}

// Show home page
function showHomePage() {
  const homePage = document.getElementById('home-page');
  if (homePage) {
    homePage.style.display = 'block';
    displayProducts(products);
  }
}

// Display products
function displayProducts(productsToShow) {
  const productsGrid = document.querySelector('.products-grid');
  if (!productsGrid) return;

  if (productsToShow.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i>🔍</i>
        <h3>No products found</h3>
        <p>Try adjusting your search criteria</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = productsToShow.map(product => `
    <div class="product-card fade-in" onclick="viewProduct(${product.id})">
      <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='https://via.placeholder.com/400x300?text=Product+Image'">
      <div class="product-info">
        <h3 class="product-title">${product.title}</h3>
        <div class="product-price">UGX ${product.price.toLocaleString()}</div>
        <div class="product-location">📍 ${product.location}</div>
        <span class="product-category">${product.category}</span>
        <div class="seller-info">
          <div class="seller-avatar">${product.seller.name.charAt(0)}</div>
          <div class="seller-name">${product.seller.name}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// View product detail
function viewProduct(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  localStorage.setItem('currentProduct', JSON.stringify(product));
  window.location.hash = '#product';
  loadPage();
}

// Show product detail page
function showProductDetail() {
  const productDetailPage = document.getElementById('product-detail-page');
  if (!productDetailPage) return;

  const productData = localStorage.getItem('currentProduct');
  if (!productData) {
    window.location.hash = '#home';
    return;
  }

  const product = JSON.parse(productData);
  productDetailPage.style.display = 'block';

  const container = document.querySelector('.product-detail-container');
  if (container) {
    container.innerHTML = `
      <div class="product-detail-image-container">
        <img src="${product.image}" alt="${product.title}" class="product-detail-image" onerror="this.src='https://via.placeholder.com/600x500?text=Product+Image'">
      </div>
      <div class="product-detail-info">
        <a href="#home" class="back-btn">← Back to Products</a>
        <h1>${product.title}</h1>
        <div class="product-detail-price">UGX ${product.price.toLocaleString()}</div>
        <p class="product-detail-description">${product.description}</p>
        
        <div class="product-meta">
          <div class="meta-item">
            <div class="meta-label">Category</div>
            <div class="meta-value">${product.category}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Location</div>
            <div class="meta-value">${product.location}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Seller Rating</div>
            <div class="meta-value">⭐ ${product.seller.rating}/5.0</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Product ID</div>
            <div class="meta-value">#${product.id}</div>
          </div>
        </div>

        <div class="seller-detail">
          <h3>Seller Information</h3>
          <p><strong>Name:</strong> ${product.seller.name}</p>
          <p><strong>Phone:</strong> ${product.seller.phone}</p>
          <p><strong>Email:</strong> ${product.seller.email}</p>
          <div style="margin-top: 15px;">
            <a href="tel:${product.seller.phone}" class="seller-contact-btn">📞 Call Seller</a>
            <a href="mailto:${product.seller.email}" class="seller-contact-btn">✉️ Email Seller</a>
          </div>
        </div>
      </div>
    `;
  }
}

// Show login page
function showLoginPage() {
  const loginPage = document.getElementById('login-page');
  if (loginPage) {
    loginPage.style.display = 'block';
  }
}

// Show signup page
function showSignupPage() {
  const signupPage = document.getElementById('signup-page');
  if (signupPage) {
    signupPage.style.display = 'block';
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    alert('Login successful! Welcome ' + user.name);
    updateAuthUI();
    
    if (user.role === 'admin') {
      window.location.hash = '#admin';
    } else {
      window.location.hash = '#home';
    }
    loadPage();
  } else {
    alert('Invalid email or password. Please try again.');
  }
}

// Handle signup
function handleSignup(event) {
  event.preventDefault();
  
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('signup-confirm-password').value;

  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  if (users.find(u => u.email === email)) {
    alert('Email already registered!');
    return;
  }

  const newUser = {
    id: users.length + 1,
    name: name,
    email: email,
    password: password,
    role: 'user'
  };

  users.push(newUser);
  alert('Account created successfully! Please login.');
  window.location.hash = '#login';
  loadPage();
}

// Handle logout
function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  alert('Logged out successfully!');
  updateAuthUI();
  window.location.hash = '#home';
  loadPage();
}

// Check authentication status
function checkAuth() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    updateAuthUI();
  }
}

// Update auth UI
function updateAuthUI() {
  const authLinks = document.getElementById('auth-links');
  if (!authLinks) return;

  if (currentUser) {
    authLinks.innerHTML = `
      <span style="color: white; margin-right: 10px;">Hello, ${currentUser.name}</span>
      <a href="#post-product" class="nav-link">📦 Post Product</a>
      <a href="#admin" class="nav-link ${currentUser.role === 'admin' ? '' : 'hidden'}">Admin Dashboard</a>
      <a href="#" onclick="handleLogout(); return false;" class="nav-link">Logout</a>
    `;
  } else {
    authLinks.innerHTML = `
      <a href="#login" class="nav-link">Login</a>
      <a href="#signup" class="nav-link">Sign Up</a>
    `;
  }
}

// Show admin dashboard
function showAdminDashboard() {
  if (!currentUser || currentUser.role !== 'admin') {
    alert('Access denied. Admin privileges required.');
    window.location.hash = '#home';
    loadPage();
    return;
  }

  const adminPage = document.getElementById('admin-page');
  if (!adminPage) return;

  adminPage.style.display = 'block';
  displayAdminStats();
  displayAdminProducts();
  displayAdminUsers();
}

// Display admin statistics
function displayAdminStats() {
  const statsContainer = document.getElementById('admin-stats');
  if (!statsContainer) return;

  const totalProducts = products.length;
  const totalUsers = users.length;
  const totalCategories = [...new Set(products.map(p => p.category))].length;
  const avgPrice = Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length);

  statsContainer.innerHTML = `
    <div class="stat-card">
      <div class="stat-number">${totalProducts}</div>
      <div class="stat-label">Total Products</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${totalUsers}</div>
      <div class="stat-label">Total Users</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${totalCategories}</div>
      <div class="stat-label">Categories</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">UGX ${avgPrice.toLocaleString()}</div>
      <div class="stat-label">Avg. Price</div>
    </div>
  `;
}

// Display admin products table
function displayAdminProducts() {
  const productsTableBody = document.getElementById('products-table-body');
  if (!productsTableBody) return;

  productsTableBody.innerHTML = products.map(product => `
    <tr>
      <td>${product.id}</td>
      <td>${product.title.substring(0, 30)}...</td>
      <td>${product.category}</td>
      <td>UGX ${product.price.toLocaleString()}</td>
      <td>${product.location}</td>
      <td>${product.seller.name}</td>
      <td>
        <button class="action-btn view-btn" onclick="viewProduct(${product.id})">View</button>
        <button class="action-btn edit-btn" onclick="editProduct(${product.id})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Display admin users table
function displayAdminUsers() {
  const usersTableBody = document.getElementById('users-table-body');
  if (!usersTableBody) return;

  usersTableBody.innerHTML = users.map(user => `
    <tr>
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><span class="${user.role === 'admin' ? 'text-danger' : 'text-success'}">${user.role.toUpperCase()}</span></td>
      <td>
        <button class="action-btn edit-btn" onclick="editUser(${user.id})">Edit</button>
        ${user.role !== 'admin' ? `<button class="action-btn delete-btn" onclick="deleteUser(${user.id})">Delete</button>` : ''}
      </td>
    </tr>
  `).join('');
}

// Delete product
function deleteProduct(productId) {
  if (confirm('Are you sure you want to delete this product?')) {
    const index = products.findIndex(p => p.id === productId);
    if (index > -1) {
      products.splice(index, 1);
      displayAdminProducts();
      displayAdminStats();
      alert('Product deleted successfully!');
    }
  }
}

// Edit product (placeholder)
function editProduct(productId) {
  alert('Edit functionality for product #' + productId + ' - Feature coming soon!');
}

// Delete user
function deleteUser(userId) {
  if (confirm('Are you sure you want to delete this user?')) {
    const index = users.findIndex(u => u.id === userId);
    if (index > -1) {
      users.splice(index, 1);
      displayAdminUsers();
      displayAdminStats();
      alert('User deleted successfully!');
    }
  }
}

// Edit user (placeholder)
function editUser(userId) {
  alert('Edit functionality for user #' + userId + ' - Feature coming soon!');
}

// Show post product page
function showPostProductPage() {
  const postProductPage = document.getElementById('post-product-page');
  if (!postProductPage) return;

  if (!currentUser) {
    alert('Please login to post a product');
    window.location.hash = '#login';
    loadPage();
    return;
  }

  postProductPage.style.display = 'block';
  
  // Pre-fill seller phone if available
  const sellerPhone = document.getElementById('seller-phone');
  if (sellerPhone && currentUser.phone) {
    sellerPhone.value = currentUser.phone;
  }
}

// Handle post product
function handlePostProduct(event) {
  event.preventDefault();
  
  if (!currentUser) {
    alert('Please login to post a product');
    window.location.hash = '#login';
    loadPage();
    return;
  }

  const title = document.getElementById('product-title').value.trim();
  const price = parseFloat(document.getElementById('product-price').value);
  const category = document.getElementById('product-category').value;
  const location = document.getElementById('product-location').value;
  const description = document.getElementById('product-description').value.trim();
  const imageUrl = document.getElementById('product-image').value.trim();
  const phone = document.getElementById('seller-phone').value.trim();

  // Validation
  if (!title || !price || !category || !location || !description || !phone) {
    alert('Please fill in all required fields');
    return;
  }

  if (price <= 0) {
    alert('Price must be greater than 0');
    return;
  }

  // Create new product
  const newProduct = {
    id: products.length + 1,
    title: title,
    price: price,
    description: description,
    category: category,
    location: location,
    image: imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    seller: {
      id: currentUser.id,
      name: currentUser.name,
      phone: phone,
      email: currentUser.email,
      rating: 5.0 // New sellers start with 5.0 rating
    }
  };

  // Add to products array
  products.unshift(newProduct); // Add to beginning of array

  // Clear form
  document.querySelector('.post-product-form').reset();

  // Show success message
  alert('Product posted successfully! 🎉\n\nYour product "' + title + '" is now live on FAN BUY AND SELL!');

  // Redirect to home page to see the new product
  window.location.hash = '#home';
  loadPage();
}

// Format price
function formatPrice(price) {
  return 'UGX ' + price.toLocaleString();
}

// Handle window hash change
window.addEventListener('hashchange', loadPage);

// Prevent form submission on page reload
window.addEventListener('beforeunload', function() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => form.reset());
});