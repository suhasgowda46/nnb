// ===== NNB Products - Shared Application Code =====

// ===== Product Data =====
const products = [
  { id: '1', name: 'Pure Cow Ghee', slug: 'pure-cow-ghee', category: 'Ghee', price: 899, discountPrice: 699, discount: 22, image: '\u{1F9C8}', rating: 4.8, reviews: 124, weightOptions: ['500ml', '1L'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '2', name: 'Fresh Paneer', slug: 'fresh-paneer', category: 'Paneer', price: 349, discountPrice: 299, discount: 14, image: '\u{1F9C0}', rating: 4.7, reviews: 98, weightOptions: ['250g', '500g'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '3', name: 'Fresh Cream', slug: 'fresh-cream', category: 'Fresh Cream', price: 179, discountPrice: 149, discount: 17, image: '\u{1F95B}', rating: 4.6, reviews: 76, weightOptions: ['200ml', '500ml'], isFeatured: true, isBestSeller: true, inStock: true },
  { id: '4', name: 'Full Cream Milk', slug: 'full-cream-milk', category: 'Milk', price: 84, discountPrice: 74, discount: 12, image: '\u{1F95B}', rating: 4.9, reviews: 256, weightOptions: ['500ml', '1L'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '5', name: 'Salted Butter', slug: 'salted-butter', category: 'Butter', price: 299, discountPrice: 249, discount: 17, image: '\u{1F9C8}', rating: 4.5, reviews: 62, weightOptions: ['100g', '250g', '500g'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '6', name: 'Natural Curd', slug: 'natural-curd', category: 'Curd', price: 99, discountPrice: 79, discount: 20, image: '\u{1FAD7}', rating: 4.7, reviews: 134, weightOptions: ['500g', '1kg'], isFeatured: true, isBestSeller: false, inStock: true },
  { id: '7', name: 'Mozzarella Cheese', slug: 'mozzarella-cheese', category: 'Cheese', price: 399, discountPrice: 349, discount: 13, image: '\u{1F9C0}', rating: 4.6, reviews: 45, weightOptions: ['200g', '400g'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '8', name: 'Strawberry Yogurt', slug: 'strawberry-yogurt', category: 'Yogurt', price: 59, discountPrice: 49, discount: 17, image: '\u{1F376}', rating: 4.4, reviews: 88, weightOptions: ['100g', '200g'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '9', name: 'Badam Flavoured Milk', slug: 'badam-flavoured-milk', category: 'Flavoured Milk', price: 69, discountPrice: 59, discount: 14, image: '\u{1F964}', rating: 4.5, reviews: 56, weightOptions: ['200ml', '500ml'], isFeatured: false, isBestSeller: false, inStock: true },
  { id: '10', name: 'Masala Buttermilk', slug: 'masala-buttermilk', category: 'Buttermilk', price: 49, discountPrice: 39, discount: 20, image: '\u{1F964}', rating: 4.6, reviews: 72, weightOptions: ['200ml', '500ml'], isFeatured: false, isBestSeller: false, inStock: true },
];

// ===== Cart Management (localStorage) =====
function getCart() {
  try { return JSON.parse(localStorage.getItem('nnb_cart')) || []; } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('nnb_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity, weight) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.weight === weight);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity, weight });
  }
  saveCart(cart);
  showToast('Added to cart!');
}

function removeFromCart(productId, weight) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === productId && item.weight === weight));
  saveCart(cart);
}

function updateCartQuantity(productId, weight, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.weight === weight);
  if (item) {
    item.quantity = Math.max(1, item.quantity + delta);
    saveCart(cart);
  }
}

function getCartItemCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count-badge, .cart-badge');
  const count = getCartItemCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ===== Wishlist Management (localStorage) =====
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('nnb_wishlist')) || []; } catch { return []; }
}

function saveWishlist(w) {
  localStorage.setItem('nnb_wishlist', JSON.stringify(w));
}

function toggleWishlist(productId) {
  const w = getWishlist();
  const idx = w.indexOf(productId);
  if (idx > -1) { w.splice(idx, 1); showToast('Removed from wishlist'); }
  else { w.push(productId); showToast('Added to wishlist!'); }
  saveWishlist(w);
  return w.indexOf(productId) > -1;
}

function isWishlisted(productId) {
  return getWishlist().indexOf(productId) > -1;
}

// ===== Toast =====
function showToast(message) {
  const existing = document.querySelector('.toast-msg');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
    background: '#2E7D32', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '0.75rem',
    fontSize: '0.875rem', fontWeight: '600', zIndex: '9999',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)',
    opacity: '0', transition: 'opacity 0.3s',
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ===== Navbar =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }
  });

  // Mobile menu toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // Cart badge
  updateCartBadge();
}

// ===== Search Modal =====
function initSearchModal() {
  const searchTriggers = document.querySelectorAll('.search-trigger');
  searchTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchModal();
    });
  });
}

function openSearchModal() {
  const existing = document.querySelector('.search-overlay');
  if (existing) return;

  const overlay = document.createElement('div');
  overlay.className = 'search-overlay';
  overlay.innerHTML = `
    <div class="search-modal">
      <div class="search-modal-header">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#9ca3af;flex-shrink:0"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="text" id="search-input" placeholder="Search for dairy products..." autofocus>
        <button class="search-close" style="background:none;border:none;color:#9ca3af;padding:0.25rem;cursor:pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="search-modal-body">
        <p class="label">Popular Suggestions</p>
        <div class="suggestion-chips">
          ${['Fresh Milk', 'Cow Ghee', 'Malai Paneer', 'Salted Butter', 'Fresh Curd', 'Mozzarella Cheese'].map(s =>
            `<button class="suggestion-chip" data-search="${s}">${s}</button>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const input = overlay.querySelector('#search-input');
  setTimeout(() => input?.focus(), 100);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearchModal();
  });

  overlay.querySelector('.search-close')?.addEventListener('click', closeSearchModal);

  document.addEventListener('keydown', handleSearchKey);

  overlay.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.search;
      window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  });

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
    }
  });
}

function handleSearchKey(e) {
  if (e.key === 'Escape') {
    closeSearchModal();
  }
}

function closeSearchModal() {
  const overlay = document.querySelector('.search-overlay');
  if (overlay) {
    document.removeEventListener('keydown', handleSearchKey);
    overlay.remove();
  }
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// ===== Stagger Children =====
function initStaggerAnimations() {
  const staggerEls = document.querySelectorAll('.stagger-children');
  if (staggerEls.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  staggerEls.forEach(el => observer.observe(el));
}

// ===== Format Price =====
function formatPrice(price) {
  return '\u20B9' + price;
}

// ===== Star Rating HTML =====
function starRating(rating, size) {
  const s = size === 'sm' ? '12' : '16';
  return Array.from({ length: 5 }).map((_, i) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${i < Math.floor(rating) ? '#D4AF37' : '#e5e7eb'}" stroke="${i < Math.floor(rating) ? '#D4AF37' : '#e5e7eb'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  ).join('');
}

// ===== Product Card HTML =====
function productCardHTML(p) {
  const discounted = p.discountPrice && p.discountPrice < p.price;
  return `
    <a href="product.html?slug=${p.slug}" class="product-card">
      <div class="product-card-image">
        ${p.discount ? `<span class="product-card-discount">${p.discount}% OFF</span>` : ''}
        <span class="emoji">${p.image}</span>
      </div>
      <div class="product-card-body">
        <h3>${p.name}</h3>
        <div class="stars">${starRating(p.rating, 'sm')}<span class="rating-text">(${p.rating})</span></div>
        <div class="product-price-area">
          <span class="current">${formatPrice(discounted ? p.discountPrice : p.price)}</span>
          ${discounted ? `<span class="original">${formatPrice(p.price)}</span>` : ''}
        </div>
        <select onchange="this.dataset.weight=this.value" data-weight="${p.weightOptions[0]}">
          ${p.weightOptions.map(w => `<option value="${w}">${w}</option>`).join('')}
        </select>
        <button class="add-to-cart-btn" onclick="event.preventDefault();event.stopPropagation();addToCartFromCard('${p.id}','${p.slug}',this)">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          Add to Cart
        </button>
      </div>
    </a>
  `;
}

function addToCartFromCard(id, slug, btn) {
  const card = btn.closest('.product-card');
  const select = card?.querySelector('select');
  const weight = select ? select.value : '500ml';
  addToCart(id, 1, weight);
}

// ===== Navbar HTML Builder =====
function renderNavbar() {
  const navLinks = [
    { label: 'Home', href: 'index.html' },
    { label: 'Shop', href: 'shop.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' },
  ];

  const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');

  const navbarHTML = `
    <nav class="navbar">
      <div class="container">
        <div class="navbar-inner">
          <a href="index.html" class="navbar-logo">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C9.5 2 7 4 7 7c0 2.5 2 5 5 8 3-3 5-5.5 5-8 0-3-2.5-5-5-5z" fill="currentColor"/><path d="M12 17c-2-3-5-5-5-8 0-1.5.5-2.8 1.5-3.8" stroke="currentColor" stroke-width="1.5"/></svg>
            <span>NNB Products</span>
          </a>

          <div class="navbar-links">
            ${navLinks.map(link =>
              `<a href="${link.href}">${link.label}</a>`
            ).join('')}
          </div>

          <div class="navbar-actions">
            <button class="search-trigger" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
            <a href="dashboard.html" aria-label="Account">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </a>
            <a href="cart.html" class="cart-icon-wrap" aria-label="Cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <span class="cart-count-badge">0</span>
            </a>
          </div>

          <button class="mobile-menu-btn" aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div class="mobile-menu">
        <div class="container">
          <div class="mobile-menu-inner">
            ${navLinks.map(link =>
              `<a href="${link.href}">${link.label}</a>`
            ).join('')}
            <div class="mobile-menu-icons">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <div class="mobile-cart-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                <span class="cart-count-badge">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `;

  const navContainer = document.getElementById('navbar-placeholder');
  if (navContainer) {
    navContainer.innerHTML = navbarHTML;
    initNavbar();
    initSearchModal();
  }
}

// ===== Footer HTML Builder =====
function renderFooter() {
  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C9.5 2 7 4 7 7c0 2.5 2 5 5 8 3-3 5-5.5 5-8 0-3-2.5-5-5-5z" fill="currentColor"/><path d="M12 17c-2-3-5-5-5-8 0-1.5.5-2.8 1.5-3.8" stroke="currentColor" stroke-width="1.5"/></svg>
              <span>NNB Products</span>
            </div>
            <p class="footer-desc">Farm-fresh dairy products delivered to your doorstep. Premium quality milk, ghee, paneer, butter, and more. Freshness you can trust, quality you can taste.</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="shop.html">Shop</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3>Categories</h3>
            <ul>
              <li><a href="shop.html?category=Milk">Milk</a></li>
              <li><a href="shop.html?category=Ghee">Ghee</a></li>
              <li><a href="shop.html?category=Paneer">Paneer</a></li>
              <li><a href="shop.html?category=Butter">Butter</a></li>
              <li><a href="shop.html?category=Fresh Cream">Fresh Cream</a></li>
              <li><a href="shop.html?category=Curd">Curd</a></li>
              <li><a href="shop.html?category=Cheese">Cheese</a></li>
              <li><a href="shop.html?category=Yogurt">Yogurt</a></li>
            </ul>
          </div>
          <div>
            <h3>Follow Us</h3>
            <div class="social-links">
              <a href="#" class="social-link" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Youtube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
              </a>
            </div>
            <p class="footer-desc">Stay connected for updates and offers.</p>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; 2026 NNB Products. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;

  const footerContainer = document.getElementById('footer-placeholder');
  if (footerContainer) {
    footerContainer.innerHTML = footerHTML;
  }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
  initScrollReveal();
  initStaggerAnimations();
});
