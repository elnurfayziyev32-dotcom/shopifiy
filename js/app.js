// ============================================
// BOZOR MARKETPLACE - CORE APPLICATION
// Router, State Management, Toast, Utilities
// ============================================

// ========== STATE MANAGEMENT (Zustand-like) ==========
class Store {
  constructor(initialState) {
    this.state = { ...initialState };
    this.listeners = new Set();
  }
  getState() { return this.state; }
  setState(updater) {
    const newState = typeof updater === 'function' ? updater(this.state) : updater;
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(fn => fn(this.state));
    this.persist();
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  persist() {
    try {
      localStorage.setItem('savdo_state', JSON.stringify({
        cart: this.state.cart,
        wishlist: this.state.wishlist,
        compare: this.state.compare,
        recentlyViewed: this.state.recentlyViewed,
        user: this.state.user,
      }));
    } catch (e) { }
  }
  hydrate() {
    try {
      const saved = JSON.parse(localStorage.getItem('savdo_state'));
      if (saved) {
        this.state = { ...this.state, ...saved };
      }
    } catch (e) { }
  }
}

const store = new Store({
  user: null,
  cart: [],
  wishlist: [],
  compare: [],
  recentlyViewed: [],
  notifications: MOCK_DATA.notifications,
  searchQuery: '',
  filters: { category: null, brand: null, priceMin: null, priceMax: null, rating: null, inStock: false, discount: false },
  sortBy: 'popular',
  viewMode: 'grid',
});

store.hydrate();

// ========== CART ACTIONS ==========
const cartActions = {
  addToCart(product, qty = 1, color = null, size = null) {
    const cart = [...store.getState().cart];
    const existing = cart.find(item =>
      item.product.id === product.id && item.color === color && item.size === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ product, qty, color, size });
    }
    store.setState({ cart });
    showToast('Savat\'ga Qo\'shildi', `${product.name} savat\'ga qo\'shildi`, 'success');
  },
  removeFromCart(productId, color, size) {
    const cart = store.getState().cart.filter(item =>
      !(item.product.id === productId && item.color === color && item.size === size)
    );
    store.setState({ cart });
  },
  updateQty(productId, color, size, qty) {
    const cart = store.getState().cart.map(item => {
      if (item.product.id === productId && item.color === color && item.size === size) {
        return { ...item, qty: Math.max(1, qty) };
      }
      return item;
    });
    store.setState({ cart });
  },
  clearCart() {
    store.setState({ cart: [] });
  },
  getCartTotal() {
    return store.getState().cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  },
  getCartCount() {
    return store.getState().cart.reduce((sum, item) => sum + item.qty, 0);
  }
};

// ========== WISHLIST ACTIONS ==========
const wishlistActions = {
  toggleWishlist(product) {
    const wishlist = [...store.getState().wishlist];
    const idx = wishlist.findIndex(p => p.id === product.id);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      showToast('O\'chirildi', `${product.name} yoqtirilganlardan o'chirildi`, 'info');
    } else {
      wishlist.push(product);
      showToast('Yoqtirilganlarga Qo\'shildi', `${product.name} yoqtirilganlarga qo\'shildi`, 'success');
    }
    store.setState({ wishlist });
  },
  isWishlisted(productId) {
    return store.getState().wishlist.some(p => p.id === productId);
  }
};

// ========== COMPARE ACTIONS ==========
const compareActions = {
  toggleCompare(product) {
    const compare = [...store.getState().compare];
    const idx = compare.findIndex(p => p.id === product.id);
    if (idx > -1) {
      compare.splice(idx, 1);
    } else {
      if (compare.length >= 4) {
        showToast('Limit Tugallandi', 'Siz maksimum 4 ta mahsulot taqqoslay olasiz', 'warning');
        return;
      }
      compare.push(product);
    }
    store.setState({ compare });
  }
};

// ========== RECENTLY VIEWED ==========
const recentViewActions = {
  addViewed(product) {
    let recent = [...store.getState().recentlyViewed];
    recent = recent.filter(p => p.id !== product.id);
    recent.unshift(product);
    if (recent.length > 20) recent = recent.slice(0, 20);
    store.setState({ recentlyViewed: recent });
  }
};

// ========== AUTH ACTIONS ==========
const authActions = {
  login(email, password) {
    const user = MOCK_DATA.users.find(u => u.email === email);
    if (user) {
      store.setState({ user });
      showToast('Xush Kelibsiz!', `${user.name} sifatida kirildingiz`, 'success');
      return true;
    }
    showToast('Xatolik', 'Noto\'g\'ri login ma\'lumotlari', 'error');
    return false;
  },
  logout() {
    store.setState({ user: null });
    showToast('Chiqish', 'Siz tizimdan chiqdingiz', 'info');
    router.navigate('/');
  },
  register(data) {
    const newUser = {
      id: MOCK_DATA.users.length + 1,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: 'customer',
      avatar: null,
    };
    MOCK_DATA.users.push(newUser);
    store.setState({ user: newUser });
    showToast('Xush Kelibsiz!', 'Akkaunt muvaffaqiyatli yaratildi', 'success');
    return true;
  }
};

// ========== TOAST NOTIFICATIONS ==========
function showToast(title, message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || icons.info}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ========== SPA ROUTER ==========
const _isFile = true; // Always use hash routing for better compatibility

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    // file:// can't use history API — use hashchange instead
    if (_isFile) {
      window.addEventListener('hashchange', () => this.resolve());
    } else {
      window.addEventListener('popstate', () => this.resolve());
    }
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-link]');
      if (link) {
        e.preventDefault();
        this.navigate(link.getAttribute('href'));
      }
    });
  }

  addRoute(path, handler) {
    this.routes[path] = handler;
    return this;
  }

  navigate(path) {
    if (!path || path === '#') return;
    if (path.startsWith('#/')) path = path.slice(1);
    if (_isFile) {
      // Hash routing: set location.hash, hashchange fires resolve
      window.location.hash = path === '/' ? '#/' : '#' + path;
    } else {
      try { history.pushState(null, null, path); } catch (e) { }
      this.resolve();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resolve() {
    let path;

    if (_isFile) {
      // Under file:// use hash: #/products, #/cart, etc.
      const hash = window.location.hash;
      if (!hash || hash === '#' || hash === '#/') {
        path = '/';
      } else if (hash.startsWith('#/')) {
        path = hash.slice(1);   // strip leading #
      } else if (hash.startsWith('#')) {
        path = '/' + hash.slice(1);
      } else {
        path = '/';
      }
    } else {
      path = window.location.pathname || '/';
      if (path.endsWith('/index.html')) path = '/';
      // hash fallback on server too
      if ((path === '/' || path === '') && window.location.hash && window.location.hash.startsWith('#/')) {
        path = window.location.hash.slice(1);
      }
    }

    // Normalize trailing slash (keep root as-is)
    if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);
    if (!path) path = '/';

    // Strip query string for routing
    const cleanPath = path.split('?')[0];

    let handler = null;
    let params = {};

    // Exact match first
    if (this.routes[cleanPath]) {
      handler = this.routes[cleanPath];
    } else {
      // Pattern matching (e.g. /product/:slug)
      for (const [pattern, h] of Object.entries(this.routes)) {
        const regex = new RegExp('^' + pattern.replace(/:\w+/g, '([^/]+)') + '$');
        const match = cleanPath.match(regex);
        if (match) {
          handler = h;
          const paramNames = (pattern.match(/:(\w+)/g) || []).map(p => p.slice(1));
          paramNames.forEach((name, i) => {
            params[name] = decodeURIComponent(match[i + 1] || '');
          });
          break;
        }
      }
    }

    const app = document.getElementById('app');
    if (!app) return;

    if (handler) {
      this.currentRoute = cleanPath;
      app.innerHTML = '';
      try { handler(params); } catch (err) {
        console.error('[Router] Handler error:', err);
        app.innerHTML = render404();
      }
      this.updateActiveNav();
      this.updateBadges();
    } else {
      app.innerHTML = render404();
    }
  }

  updateActiveNav() {
    document.querySelectorAll('.category-nav-item').forEach(item => {
      item.classList.remove('active');
    });
    document.querySelectorAll('.mobile-bottom-nav-item').forEach(item => {
      item.classList.remove('active');
    });
  }

  updateBadges() {
    const cartCount = cartActions.getCartCount();
    document.querySelectorAll('.cart-count-badge').forEach(el => {
      el.textContent = cartCount;
      el.style.display = cartCount > 0 ? 'flex' : 'none';
    });
    const wishCount = store.getState().wishlist.length;
    document.querySelectorAll('.wish-count-badge').forEach(el => {
      el.textContent = wishCount;
      el.style.display = wishCount > 0 ? 'flex' : 'none';
    });
  }
}

const router = new Router();

// ========== ICONS (SVG) ==========
const ICONS = {
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  heart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  heartFilled: '<svg width="22" height="22" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  cart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
  grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  list: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  chevronDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
  chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>',
  chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>',
  star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFilled: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  minus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  package: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  mapPin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  barChart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  tag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  image: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  filter: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  compare: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  logout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  download: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
  facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  twitter: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>',
  telegram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  apple: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
  playStore: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/></svg>',
};
// ========== 404 PAGE ==========
function render404() {
  return `
    <div class="page-content" style="min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px;">
      <div>
        <div style="font-size:120px;font-weight:800;color:var(--gray-200);font-family:var(--font-display);line-height:1;">404</div>
        <h2 style="margin-bottom:8px;">Sahifa topilmadi</h2>
        <p style="margin-bottom:24px;">Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.</p>
        <a href="/" data-link class="btn btn-primary btn-lg">Asosiy sahifaga qaytish</a>
      </div>
    </div>
  `;
}

// ========== DEBOUNCE ==========
function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ========== GLOBAL UI HELPERS ==========

// Cart page actions
function removeCartItem(productId, color, size) {
  cartActions.removeFromCart(productId, color === 'null' ? null : color, size === 'null' ? null : size);
  router.updateBadges();
  renderCartPage();
}

function updateCartQty(productId, color, size, qty) {
  if (qty < 1) {
    removeCartItem(productId, color, size);
    return;
  }
  cartActions.updateQty(productId, color === 'null' ? null : color, size === 'null' ? null : size, qty);
  router.updateBadges();
  renderCartPage();
}

// Checkout helpers
function placeOrder() {
  const cart = store.getState().cart;
  if (!cart.length) { showToast('Savat bo\'sh', 'Sizning savatingiz bo\'sh', 'warning'); return; }
  cartActions.clearCart();
  router.updateBadges();
  showToast('Buyurtma Yaratildi! 🎉', 'Buyurtmangiz tasdiqlandi. Tez orada elektron xat olasiz.', 'success');
  setTimeout(() => router.navigate('/orders'), 1500);
}

function selectAddress(el) {
  document.querySelectorAll('.address-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-method').forEach(m => {
    m.classList.remove('selected');
    const dot = m.querySelector('div div');
    if (dot) dot.remove();
    const outerDot = m.querySelector('div:first-child');
    if (outerDot) outerDot.style.borderColor = 'var(--gray-200)';
  });
  el.classList.add('selected');
  const outerDot = el.querySelector('div:first-child');
  if (outerDot) {
    outerDot.style.borderColor = 'var(--primary-500)';
    const inner = document.createElement('div');
    inner.style.cssText = 'position:absolute;inset:3px;background:var(--primary-500);border-radius:50%;';
    outerDot.style.position = 'relative';
    outerDot.appendChild(inner);
  }
}

// Render empty state utility
function renderEmptyState(iconHtml, title, desc, btnText, btnLink) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${iconHtml}</div>
      <h3 class="empty-state-title">${title}</h3>
      <p class="empty-state-desc">${desc}</p>
      ${btnText ? `<a href="${btnLink}" data-link class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);">${btnText}</a>` : ''}
    </div>
  `;
}

// ========== FORMAT PRICE HELPER ==========
function formatPrice(price) {
  if (typeof price !== 'number') price = Number(price) || 0;
  return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}

// ========== MOBILE MENU ==========
function toggleMobileMenu() {
  showToast('Menyusi', 'Mobil navigatsiya tez orada', 'info');
}

function toggleMegaMenu() {
  const menu = document.getElementById('megaMenu');
  if (menu) menu.classList.toggle('active');
}

function showMegaMenuContent(catId) {
  // Handled inline in components
}

// ========== SEARCH ==========
function handleSearchInput(val) {
  const suggestions = document.getElementById('searchSuggestions');
  if (!suggestions) return;
  if (!val || val.length < 2) { suggestions.classList.remove('active'); return; }
  const results = MOCK_DATA.products
    .filter(p => p.name.toLowerCase().includes(val.toLowerCase()))
    .slice(0, 7);
  if (!results.length) { suggestions.classList.remove('active'); return; }
  suggestions.innerHTML = results.map(p => `
    <div class="search-suggestion-item" onclick="router.navigate('/product/${p.slug}')">
      <svg width="14" height="14"><use href="#icon-search"/></svg>
      <span>${p.name.replace(new RegExp(val, 'gi'), m => `<span class="highlight">${m}</span>`)}</span>
      <span style="font-size:11px;color:var(--primary-500);margin-left:auto;font-weight:700;">${formatPrice(p.price)}</span>
    </div>
  `).join('');
  suggestions.classList.add('active');
}

function showSearchSuggestions() {
  const val = document.getElementById('searchInput')?.value;
  if (val && val.length >= 2) handleSearchInput(val);
}

function performSearch() {
  const val = document.getElementById('searchInput')?.value?.trim();
  if (!val) return;
  const suggestions = document.getElementById('searchSuggestions');
  if (suggestions) suggestions.classList.remove('active');
  window._searchQuery = val;
  router.navigate('/search?q=' + encodeURIComponent(val));
}
