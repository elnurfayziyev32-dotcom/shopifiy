// ============================================
// SavdoUz Onlayn Bozori - SHARED COMPONENTS
// Header, Footer, Product Card – ALL SVG ICONS
// ============================================

// ========== HELPERS ==========
function getCatIcon(cat, size=16) {
  return `<svg width="${size}" height="${size}" style="color:${cat.color||'currentColor'};"><use href="#icon-${cat.iconId||'tag'}"/></svg>`;
}

function render404() {
  return renderEmptyState(
    '<svg width="64" height="64" style="color:var(--gray-400)"><use href="#icon-info"/></svg>',
    'Sahifa Topilmadi',
    'Siz qidirayotgan sahifa mavjud emas yoki ko\'chirilgan.',
    'Asosiy Sahifaga O\'tish',
    '/'
  );
}

// ========== HEADER COMPONENT ==========
function renderHeader() {
  const cartCount = cartActions.getCartCount();
  const wishCount = store.getState().wishlist.length;
  const user = store.getState().user;

  return `
    <!-- Main Header -->
    <header class="main-header" id="mainHeader">
      <div class="container">
        <div class="header-top">
          <button class="hamburger" onclick="toggleMobileMenu()">
            <span></span><span></span><span></span>
          </button>

          <a href="/" data-link class="logo">
            <div class="logo-icon">S</div>
            <span class="logo-text">Savdo<span>Uz</span></span>
          </a>

          <button class="catalog-btn ripple" onclick="toggleMegaMenu()">
            ${ICONS.menu}
            <span>Katalog</span>
          </button>

          <div class="search-bar" id="searchBar">
            <input type="text" placeholder="Mahsulot, brand va boshqalarni qidiring..." id="searchInput"
              oninput="handleSearchInput(this.value)"
              onfocus="showSearchSuggestions()"
              onkeydown="if(event.key==='Enter') performSearch()">
            <button class="search-bar-btn" onclick="performSearch()">
              ${ICONS.search}
            </button>
            <div class="search-suggestions" id="searchSuggestions"></div>
          </div>

          <div class="header-actions">
            <a href="${user ? '/profile' : '/login'}" data-link class="header-action-btn">
              ${ICONS.user}
              <span>${user ? user.name.split(' ')[0] : 'Kirish'}</span>
            </a>
            <a href="/wishlist" data-link class="header-action-btn">
              ${ICONS.heart}
              <span>Yoqtirilganlar</span>
              <div class="action-badge wish-count-badge" style="display:${wishCount > 0 ? 'flex' : 'none'}">${wishCount}</div>
            </a>
            <a href="/cart" data-link class="header-action-btn">
              ${ICONS.cart}
              <span>Savat</span>
              <div class="action-badge cart-count-badge" style="display:${cartCount > 0 ? 'flex' : 'none'}">${cartCount}</div>
            </a>
          </div>
        </div>

        <!-- Category Navigation -->
        <nav class="category-nav" id="categoryNav">
          <ul class="category-nav-list">
            ${MOCK_DATA.categories.map(cat => `
              <li class="category-nav-item" onclick="router.navigate('/category/${cat.slug}')">
                ${getCatIcon(cat, 16)} ${cat.name}
              </li>
            `).join('')}
            <li class="category-nav-item highlight" onclick="router.navigate('/products?sale=true')">
              <svg width="16" height="16" style="color:#ef4444;"><use href="#icon-zap"/></svg> Sotuv
            </li>
          </ul>
        </nav>
      </div>

      <!-- Mega Menu -->
      <div class="mega-menu" id="megaMenu">
        <div class="container">
          <div class="mega-menu-inner">
            <div class="mega-menu-sidebar">
              ${MOCK_DATA.categories.map((cat, i) => `
                <div class="mega-menu-cat ${i === 0 ? 'active' : ''}" onmouseenter="showMegaMenuContent(${cat.id})">
                  ${getCatIcon(cat, 20)}
                  <span>${cat.name}</span>
                  ${ICONS.chevronRight}
                </div>
              `).join('')}
            </div>
            <div class="mega-menu-content" id="megaMenuContent">
              ${renderMegaMenuCategory(MOCK_DATA.categories[0])}
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Bottom Navigation -->
    <nav class="mobile-bottom-nav">
      <ul class="mobile-bottom-nav-list">
        <li class="mobile-bottom-nav-item active" onclick="router.navigate('/')">
          ${ICONS.home}
          <span>Bosh Sahifa</span>
        </li>
        <li class="mobile-bottom-nav-item" onclick="router.navigate('/products')">
          ${ICONS.grid}
          <span>Katalog</span>
        </li>
        <li class="mobile-bottom-nav-item" onclick="router.navigate('/cart')">
          ${ICONS.cart}
          <span>Savat</span>
          ${cartCount > 0 ? `<span class="nav-badge cart-count-badge">${cartCount}</span>` : ''}
        </li>
        <li class="mobile-bottom-nav-item" onclick="router.navigate('/wishlist')">
          ${ICONS.heart}
          <span>Yoqtirilgan</span>
        </li>
        <li class="mobile-bottom-nav-item" onclick="router.navigate('${user ? '/profile' : '/login'}')">
          ${ICONS.user}
          <span>Profil</span>
        </li>
      </ul>
    </nav>
  `;
}

function renderMegaMenuCategory(cat) {
  if (!cat.children || cat.children.length === 0) {
    return `<div style="padding:20px;color:var(--gray-400);">Barcha ${cat.name} mahsulotlarni ko'rish</div>`;
  }
  return cat.children.map(child => `
    <div class="mega-menu-group">
      <h4><a href="/category/${child.slug}" data-link>${child.name}</a></h4>
      <ul>
        <li><a href="/category/${child.slug}" data-link>Barchasini Ko'rish</a></li>
        <li><a href="/category/${child.slug}?sort=newest" data-link>Yangi kelganlar</a></li>
        <li><a href="/category/${child.slug}?sort=popular" data-link>Eng ko'p sotilganlar</a></li>
      </ul>
    </div>
  `).join('');
}

function toggleMegaMenu() {
  document.getElementById('megaMenu').classList.toggle('active');
}

function showMegaMenuContent(catId) {
  const cat = MOCK_DATA.categories.find(c => c.id === catId);
  if (cat) {
    document.getElementById('megaMenuContent').innerHTML = renderMegaMenuCategory(cat);
    document.querySelectorAll('.mega-menu-cat').forEach(el => el.classList.remove('active'));
    event.target.closest('.mega-menu-cat').classList.add('active');
  }
}

function toggleMobileMenu() {
  document.getElementById('megaMenu').classList.toggle('active');
}

// Search
function handleSearchInput(value) {
  store.setState({ searchQuery: value });
  if (value.length > 1) showSearchSuggestions();
  else hideSearchSuggestions();
}

function showSearchSuggestions() {
  const value = document.getElementById('searchInput')?.value || '';
  if (value.length < 2) return;
  const suggestions = MOCK_DATA.products.filter(p => p.name.toLowerCase().includes(value.toLowerCase())).slice(0, 6);
  const container = document.getElementById('searchSuggestions');
  if (!container) return;
  if (suggestions.length === 0) {
    container.innerHTML = '<div style="padding:16px;text-align:center;color:var(--gray-400);font-size:14px;">Mahsulot topilmadi</div>';
  } else {
    container.innerHTML = suggestions.map(p => `
      <div class="search-suggestion-item" onclick="router.navigate('/product/${p.slug}')">
        <img src="${p.images[0]}" alt="" style="width:36px;height:36px;border-radius:8px;object-fit:cover;" onerror="this.style.display='none'">
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:500;">${p.name}</div>
          <div style="font-size:12px;color:var(--primary-500);font-weight:600;">${formatPrice(p.price)}</div>
        </div>
      </div>
    `).join('') + `
      <div class="search-suggestion-item" onclick="performSearch()" style="justify-content:center;color:var(--primary-500);font-weight:600;">
        Barcha natijalarni ko'rish "${value}" →
      </div>`;
  }
  container.classList.add('active');
}

function hideSearchSuggestions() {
  const el = document.getElementById('searchSuggestions');
  if (el) el.classList.remove('active');
}

function performSearch() {
  const query = document.getElementById('searchInput')?.value || '';
  hideSearchSuggestions();
  if (query.trim()) router.navigate(`/search?q=${encodeURIComponent(query.trim())}`);
}

// Global event listeners
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-bar')) hideSearchSuggestions();
  if (!e.target.closest('.mega-menu') && !e.target.closest('.catalog-btn')) {
    const menu = document.getElementById('megaMenu');
    if (menu) menu.classList.remove('active');
  }
});

window.addEventListener('scroll', () => {
  const header = document.getElementById('mainHeader');
  if (header) header.classList.toggle('scrolled', window.scrollY > 10);
});

// ========== FOOTER COMPONENT ==========
function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <!-- Trust Strip -->
        <div class="trust-strip" style="border:none;margin-bottom:32px;padding:0;">
          <div class="trust-item">
            <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-shield-check"/></svg>
            <span>Xaridor Himoyasi</span>
          </div>
          <div class="trust-item">
            <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-truck-fast"/></svg>
            <span>Tez Yuk Yetkazish</span>
          </div>
          <div class="trust-item">
            <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-refresh-cw"/></svg>
            <span>Bepul Qaytarish</span>
          </div>
          <div class="trust-item">
            <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-headphones"/></svg>
            <span>24/7 Qollab-quvvatlash</span>
          </div>
          <div class="trust-item">
            <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-credit-card"/></svg>
            <span>Xavfsiz To'lov</span>
          </div>
        </div>

        <div class="footer-top">
          <div class="footer-brand">
            <div class="logo" style="margin-bottom:16px;">
            <div class="logo-icon">S</div>
            <span class="logo-text">Savdo<span style="color:var(--primary-400);">Uz</span></span>
            </div>
            <p>Barcha narsalar uchun global bozor. Tez yuk yetkazish va 150+ davlatga bo'lgan 12,000+ tasdiqlangan sotuvchisidan millions mahsulotlarni xarid qiling.</p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook">${ICONS.facebook}</a>
              <a href="#" aria-label="Instagram">${ICONS.instagram}</a>
              <a href="#" aria-label="Twitter">${ICONS.twitter}</a>
              <a href="#" aria-label="Telegram">${ICONS.telegram}</a>
              <a href="#" aria-label="YouTube" style="display:inline-flex;align-items:center;justify-content:center;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><use href="#icon-youtube"/></svg></a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Kompaniya</h4>
            <ul>
              <li><a href="/about" data-link>Biz Haqida</a></li>
              <li><a href="/contact" data-link>Aloqa</a></li>
              <li><a href="/faq" data-link>FAQ</a></li>
              <li><a href="#" data-link>Ish O'rinlari</a></li>
              <li><a href="#" data-link>Blog</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Xaridorlar Uchun</h4>
            <ul>
              <li><a href="/products" data-link>Barcha Mahsulotlar</a></li>
              <li><a href="#" data-link>Qanday Xarid Qilish</a></li>
              <li><a href="#" data-link>To'lov Usullari</a></li>
              <li><a href="#" data-link>Yuk Yetkazish Ma'lumoti</a></li>
              <li><a href="#" data-link>Qaytarish va Pulni Qaytarish</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Sotuvchilar Uchun</h4>
            <ul>
              <li><a href="/seller/register" data-link>SavdoUz-da Sotuvchi Bo'ling</a></li>
              <li><a href="#" data-link>Sotuvchi Qo'llanma</a></li>
              <li><a href="#" data-link>Sotuvchi Qollab-quvvatlash</a></li>
              <li><a href="#" data-link>Sotuvchi Akademiyasi</a></li>
            </ul>
          </div>

          <div class="footer-col footer-newsletter">
            <h4>Xabar Jadvali</h4>
            <p>Eksklyuziv takliflar va yangi mahsulotlar uchun obuna bo'ling.</p>
            <div class="footer-newsletter-form">
              <input type="email" placeholder="Pochta kiriting">
              <button class="btn btn-primary btn-sm" onclick="showToast('Obuna Bo\'ldi!','Siz xabar jadvalimizni olib borasiz','success')">Obuna Bo'lish</button>
            </div>
            <div class="footer-apps" style="margin-top:16px;">
              <h5>Ilovani Yuklash</h5>
              <div class="footer-app-links">
                <a href="#" class="footer-app-btn">
                  ${ICONS.apple}
                  <div><div style="font-size:9px;opacity:0.7;">App Store'dan</div><div style="font-weight:600;">Yuklash</div></div>
                </a>
                <a href="#" class="footer-app-btn">
                  ${ICONS.playStore}
                  <div><div style="font-size:9px;opacity:0.7;">Google Play'dan</div><div style="font-weight:600;">Olish</div></div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; 2024 SavdoUz Onlayn Bozori. Barcha huquqlar himoyalangan.</p>
          <div class="footer-payments">
            <span style="font-size:12px;color:var(--gray-500);margin-right:8px;">To'lov usullari:</span>
            <svg width="18" height="18" style="color:var(--gray-400);"><use href="#icon-credit-card"/></svg>
            <span style="font-size:12px;padding:4px 8px;border-radius:4px;color:var(--gray-300);background:var(--gray-700);">Visa</span>
            <span style="font-size:12px;padding:4px 8px;border-radius:4px;color:var(--gray-300);background:var(--gray-700);">Mastercard</span>
            <span style="font-size:12px;padding:4px 8px;border-radius:4px;color:var(--gray-300);background:var(--gray-700);">PayPal</span>
            <span style="font-size:12px;padding:4px 8px;border-radius:4px;color:var(--gray-300);background:var(--gray-700);">Apple Pay</span>
            <span style="font-size:12px;padding:4px 8px;border-radius:4px;color:var(--gray-300);background:var(--gray-700);">Google Pay</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ========== PRODUCT CARD COMPONENT ==========
function renderProductCard(product, isFlashSale = false) {
  const wishlisted = wishlistActions.isWishlisted(product.id);
  const brandObj = MOCK_DATA.brands.find(b => b.id === product.brand);
  
  return `
    <div class="product-card reveal" data-product-id="${product.id}">
      <div class="product-card-top">
        <a href="/product/${product.slug}" data-link class="product-card-image-link">
          <div class="product-card-image">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy" 
                 onerror="this.src='https://picsum.photos/seed/${product.id}/400/400?grayscale'">
            <div class="product-card-badges">
              ${product.discount > 0 ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
              ${product.isNew ? '<span class="new-badge">YANGI</span>' : ''}
              ${product.category === 777 ? '<span class="price-guarantee-badge">ENG ARZON</span>' : ''}
            </div>
            <div class="product-card-overlay">
              <div class="product-overlay-actions">
                <button class="overlay-btn ${wishlisted ? 'active' : ''}" onclick="event.preventDefault();event.stopPropagation();wishlistActions.toggleWishlist(MOCK_DATA.products.find(p=>p.id===${product.id}));renderApp();" title="Sevimlilarga qo'shish">
                  ${wishlisted ? ICONS.heartFilled : ICONS.heart}
                </button>
                <button class="overlay-btn" onclick="event.preventDefault();event.stopPropagation();router.navigate('/product/${product.slug}')" title="Tezkor ko'rish">
                  ${ICONS.eye}
                </button>
              </div>
            </div>
          </div>
        </a>
      </div>
      <div class="product-card-body">
        <div class="product-meta-row">
          <span class="product-brand-tag">${brandObj ? brandObj.name : 'BRAND'}</span>
          <div class="product-rating-compact">
            ${ICONS.starFilled}
            <span>${product.rating}</span>
          </div>
        </div>
        <a href="/product/${product.slug}" data-link class="product-title-link">
          <h3 class="product-card-title">${product.name}</h3>
        </a>
        <div class="product-price-wrapper">
          <div class="price-main">
            <span class="current-price">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>
          ${product.installment ? `
            <div class="installment-badge">
              <svg width="12" height="12"><use href="#icon-clock"/></svg>
              <span>Muddatli to'lov</span>
            </div>
          ` : ''}
        </div>
        <div class="product-card-footer">
          <button class="add-to-cart-btn-premium" onclick="event.preventDefault();cartActions.addToCart(MOCK_DATA.products.find(p=>p.id===${product.id}));router.updateBadges();">
            ${ICONS.cart}
            <span>Savatga qo'shish</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

// ========== BREADCRUMBS ==========
function renderBreadcrumbs(items) {
  return `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/" data-link class="breadcrumb-item">${ICONS.home}</a>
      ${items.map((item, i) => `
        <span class="breadcrumb-sep">${ICONS.chevronRight}</span>
        ${i === items.length - 1
          ? `<span class="breadcrumb-item active">${item.name}</span>`
          : `<a href="${item.url}" data-link class="breadcrumb-item">${item.name}</a>`
        }
      `).join('')}
    </nav>
  `;
}

// ========== PAGINATION ==========
function renderPagination(currentPage, totalPages, onPageChange) {
  if (totalPages <= 1) return '';
  let html = '<div class="pagination">';
  html += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="${onPageChange}(${currentPage - 1})">${ICONS.chevronLeft}</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 2) {
      html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="${onPageChange}(${i})">${i}</button>`;
    } else if (Math.abs(i - currentPage) === 3) {
      html += '<span class="pagination-btn">...</span>';
    }
  }
  html += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="${onPageChange}(${currentPage + 1})">${ICONS.chevronRight}</button>`;
  html += '</div>';
  return html;
}

// ========== EMPTY STATE ==========
function renderEmptyState(iconSvg, title, desc, actionText, actionUrl) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${iconSvg}</div>
      <div class="empty-state-title">${title}</div>
      <div class="empty-state-desc">${desc}</div>
      ${actionText ? `<a href="${actionUrl}" data-link class="btn btn-primary">${actionText}</a>` : ''}
    </div>
  `;
}

// ========== SKELETON LOADER ==========
function renderProductSkeleton(count = 4) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `
      <div class="product-card skeleton-card">
        <div class="skeleton" style="aspect-ratio:1;border-radius:0;"></div>
        <div style="padding:12px 16px 16px;">
          <div class="skeleton" style="height:10px;width:60%;margin-bottom:8px;"></div>
          <div class="skeleton" style="height:14px;margin-bottom:4px;"></div>
          <div class="skeleton" style="height:14px;width:80%;margin-bottom:10px;"></div>
          <div class="skeleton" style="height:12px;width:40%;margin-bottom:8px;"></div>
          <div class="skeleton" style="height:20px;width:50%;margin-bottom:8px;"></div>
          <div class="skeleton" style="height:36px;border-radius:8px;"></div>
        </div>
      </div>
    `;
  }
  return html;
}
