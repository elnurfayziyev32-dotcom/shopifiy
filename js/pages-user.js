// ============================================
// BOZOR - USER PAGES
// Cart, Checkout, Wishlist, Profile, Orders
// ============================================

// ========== CART PAGE ==========
function renderCartPage() {
  const app = document.getElementById('app');
  const cart = store.getState().cart;

  if (cart.length === 0) {
    app.innerHTML = `
      <div class="page-content">
        <div class="container">
          ${renderBreadcrumbs([{ name: 'Xarid Savati' }])}
          <div style="text-align:center;padding:100px 40px;" class="reveal">
            <div style="width:120px;height:120px;background:var(--gray-50);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 28px;;border:2px solid var(--gray-100);">
              <svg width="56" height="56" style="color:var(--gray-300);"><use href="#icon-shopping-basket"/></svg>
            </div>
            <h2 style="font-size:28px;font-weight:900;color:var(--gray-900);margin-bottom:12px;">Savat sizda bo'sh</h2>
            <p style="color:var(--gray-500);font-size:15px;margin-bottom:32px;max-width:360px;margin-left:auto;margin-right:auto;line-height:1.6;">Ko'rinishga ko'ra siz hali savtga hech narsa qo'shmadingiz. Minglab mahsulotlarni ko'rish!</p>
            <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
              <a href="/products" data-link class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);">
                <svg width="18" height="18"><use href="#icon-grid"/></svg>
                Mahsulotlarga Ko'ring
              </a>
              <a href="/" data-link class="btn btn-secondary btn-lg ripple" style="border-radius:var(--radius-xl);">Asosiy Sahifaga</a>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const subtotal = cartActions.getCartTotal();
  const delivery = subtotal >= 50 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + delivery + tax;
  const savedAmount = cart.reduce((s, item) => s + (item.product.oldPrice ? (item.product.oldPrice - item.product.price) * item.qty : 0), 0);

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Xarid Savati' }])}
        <h1 style="font-size:28px;font-weight:900;margin-bottom:8px;" class="reveal">
          Xarid Savati
          <span style="font-weight:400;color:var(--gray-400);font-size:16px;margin-left:8px;">(${cart.length} mahsulot${cart.length !== 1 ? 'lar' : ''})</span>
        </h1>
        ${savedAmount > 0 ? `<div style="display:inline-flex;align-items:center;gap:8px;background:var(--success-50);color:var(--success-700);padding:8px 16px;border-radius:var(--radius-full);font-size:13px;font-weight:700;margin-bottom:24px;">
          <svg width="16" height="16"><use href="#icon-tag"/></svg>
          Siz ${formatPrice(savedAmount)} tejab olayapsiz bu buyurtmada!
        </div>` : '<div style="margin-bottom:24px;"></div>'}

        <div class="cart-page reveal">
          <!-- Cart Items -->
          <div class="cart-items">
            <!-- Coupon Bar -->
            <div style="background:var(--primary-50);border:1.5px dashed var(--primary-200);border-radius:var(--radius-xl);padding:16px 20px;display:flex;gap:12px;align-items:center;">
              <svg width="20" height="20" style="color:var(--primary-500);flex-shrink:0;"><use href="#icon-tag"/></svg>
              <input type="text" placeholder="Kupon kodini kiriting (masalan WELCOME10)" id="couponInput" style="flex:1;border:none;background:transparent;font-size:14px;color:var(--gray-700);outline:none;font-family:var(--font-primary);">
              <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-lg);flex-shrink:0;" onclick="applyCoupon()">Qo'llash</button>
            </div>

            ${cart.map(item => `
              <div class="cart-item-card glass-card">
                <a href="/product/${item.product.slug}" data-link class="cart-item-image">
                  <img src="${item.product.images[0]}" alt="${item.product.name}" onerror="this.src='https://via.placeholder.com/100/f3f4f6/9ca3af?text=Image'">
                </a>
                <div class="cart-item-details">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                    <div style="flex:1;min-width:0;">
                      <a href="/product/${item.product.slug}" data-link class="cart-item-title">${item.product.name}</a>
                      <div style="font-size:12px;color:var(--gray-400);margin-top:4px;display:flex;gap:12px;flex-wrap:wrap;">
                        ${item.color ? `<span>Rang: <strong style="color:var(--gray-700);">${item.color}</strong></span>` : ''}
                        ${item.size ? `<span>Razmer: <strong style="color:var(--gray-700);">${item.size}</strong></span>` : ''}
                        ${item.product.seller ? `<span>Sotuvchi: <strong style="color:var(--primary-500);">${item.product.seller.name}</strong></span>` : ''}
                      </div>
                      ${item.product.inStock
                        ? '<div style="margin-top:6px;font-size:12px;color:var(--success-500);font-weight:600;">● Mavjud</div>'
                        : '<div style="margin-top:6px;font-size:12px;color:var(--danger-500);font-weight:600;">● Sotib bo\'lingan</div>'}
                    </div>
                    <button onclick="removeCartItem(${item.product.id}, '${item.color}', '${item.size}')" style="color:var(--gray-300);padding:6px;border-radius:var(--radius-md);transition:all var(--transition-fast);flex-shrink:0;" onmouseover="this.style.color='var(--danger-500)';this.style.background='var(--danger-50)'" onmouseout="this.style.color='var(--gray-300)';this.style.background='transparent'">
                      <svg width="18" height="18"><use href="#icon-trash"/></svg>
                    </button>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px;flex-wrap:wrap;gap:12px;">
                    <div class="qty-selector">
                      <button class="qty-btn" onclick="updateCartQty(${item.product.id}, '${item.color}', '${item.size}', ${item.qty - 1})">−</button>
                      <span class="qty-value" style="display:flex;align-items:center;justify-content:center;">${item.qty}</span>
                      <button class="qty-btn" onclick="updateCartQty(${item.product.id}, '${item.color}', '${item.size}', ${item.qty + 1})">+</button>
                    </div>
                    <div style="text-align:right;">
                      <div style="font-size:20px;font-weight:900;color:var(--primary-600);">${formatPrice(item.product.price * item.qty)}</div>
                      ${item.product.oldPrice ? `<div style="font-size:12px;text-decoration:line-through;color:var(--gray-400);">${formatPrice(item.product.oldPrice * item.qty)}</div>` : ''}
                      ${item.product.oldPrice ? `<div style="font-size:11px;color:var(--success-500);font-weight:700;">Save ${formatPrice((item.product.oldPrice - item.product.price) * item.qty)}</div>` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}

            <!-- Recommended Products -->
            <div style="margin-top:32px;">
              <h3 style="font-size:16px;font-weight:700;margin-bottom:16px;color:var(--gray-800);">Sizga Boshqa Mahsulotlar Yoqishi Mumkin</h3>
              <div class="product-grid product-grid-4" style="gap:14px;">
                ${[...MOCK_DATA.products].sort(()=>Math.random()-0.5).slice(0,4).map(p => renderProductCard(p)).join('')}
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <aside class="cart-summary">
            <h3 style="font-size:18px;font-weight:800;margin-bottom:24px;display:flex;align-items:center;gap:8px;">
              <svg width="20" height="20" style="color:var(--primary-500);"><use href="#icon-shopping-bag"/></svg>
              Buyurtma xulosasi
            </h3>

            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
              <div class="summary-row">
                <span style="color:var(--gray-500);">(${cart.length} mahsulot) narxi</span>
                <span style="font-weight:700;">${formatPrice(subtotal)}</span>
              </div>
              <div class="summary-row">
                <span style="color:var(--gray-500);">Yuk yetkazish</span>
                <span style="color:${delivery === 0 ? 'var(--success-500)' : 'var(--gray-700)'};font-weight:700;">${delivery === 0 ? 'BEPUL' : formatPrice(delivery)}</span>
              </div>
              <div class="summary-row">
                <span style="color:var(--gray-500);">Soliq (8%)</span>
                <span style="font-weight:700;">${formatPrice(tax)}</span>
              </div>
              ${savedAmount > 0 ? `
                <div class="summary-row" style="color:var(--success-600);">
                  <span style="font-weight:600;">Jami tejashlar</span>
                  <span style="font-weight:700;">−${formatPrice(savedAmount)}</span>
                </div>
              ` : ''}
            </div>

            ${delivery > 0 ? `
              <div style="background:var(--primary-50);border-radius:var(--radius-lg);padding:12px 16px;margin-bottom:16px;font-size:12px;color:var(--primary-700);font-weight:600;">
                🚚 Bepul yuk yetkazish uchun yana ${formatPrice(50 - subtotal)} lik mahsulot qo'shing!
              </div>
            ` : `
              <div style="background:var(--success-50);border-radius:var(--radius-lg);padding:12px 16px;margin-bottom:16px;font-size:12px;color:var(--success-700);font-weight:600;">
                ✓ Sizga yetkazib berish bepul!
              </div>
            `}

            <div style="border-top:2px solid var(--gray-100);padding-top:16px;margin-bottom:24px;">
              <div class="summary-row" style="font-size:20px;font-weight:900;">
                <span>Jami</span>
                <span class="gradient-text">${formatPrice(total)}</span>
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-full ripple" style="border-radius:var(--radius-xl);font-size:15px;margin-bottom:12px;" onclick="router.navigate('/checkout')">
              <svg width="18" height="18"><use href="#icon-shield-check"/></svg>
              Rasmiylashtirishga o'tish
            </button>
            <a href="/products" data-link class="btn btn-secondary btn-full" style="border-radius:var(--radius-xl);font-size:14px;margin-bottom:20px;">
              Xaridni davom ettirish
            </a>

            <div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--gray-100);padding-top:16px;">
              ${[
                ['shield-check', 'Xavfsiz 256-bitli SSL to\'lov'],
                ['truck-fast', '$50 dan yuqori xaridlar bepul yetkaziladi'],
                ['refresh-cw', '30 kun ichida muammosiz qaytarish'],
              ].map(([icon, text]) => `
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--gray-500);">
                  <svg width="14" height="14" style="color:var(--success-500);flex-shrink:0;"><use href="#icon-${icon}"/></svg>
                  ${text}
                </div>
              `).join('')}
            </div>

            <!-- Payment Icons -->
            <div style="margin-top:20px;border-top:1px solid var(--gray-100);padding-top:16px;">
              <p style="font-size:11px;color:var(--gray-400);margin-bottom:10px;text-align:center;">Biz qabul qilamiz</p>
              <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
                ${['Visa','MC','Amex','PayPal','Apple Pay','Google Pay'].map(p => `
                  <span style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:var(--radius-md);border:1px solid var(--gray-200);color:var(--gray-600);background:var(--gray-50);">${p}</span>
                `).join('')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

function applyCoupon() {
  const code = document.getElementById('couponInput')?.value?.trim().toUpperCase();
  if (!code) { showToast('Empty Code', 'Please enter a coupon code', 'warning'); return; }
  const coupon = MOCK_DATA.coupons.find(c => c.code === code);
  if (coupon) {
    showToast('Coupon Applied! 🎉', `${coupon.code}: ${coupon.type === 'percent' ? coupon.discount + '% off' : coupon.type === 'freeship' ? 'Free shipping' : '$' + coupon.discount + ' off'} applied`, 'success');
  } else {
    showToast('Noto\'g\'ri Kupon', `"${code}" to\'g\'ri kupon kodi emas`, 'error');
  }
}

// ========== CHECKOUT PAGE ==========
function renderCheckoutPage() {
  const app = document.getElementById('app');
  const cart = store.getState().cart;
  if (!cart.length) { router.navigate('/cart'); return; }
  const user = store.getState().user;

  const subtotal = cartActions.getCartTotal();
  const delivery = subtotal >= 50 ? 0 : 9.99;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + delivery + tax;

  app.innerHTML = `
    <div style="min-height:100vh;background:var(--gray-50);">
      <!-- Checkout Header -->
      <div style="background:white;border-bottom:1px solid var(--gray-100);padding:16px 0;margin-bottom:0;">
        <div class="container" style="display:flex;align-items:center;justify-content:space-between;">
          <a href="/" data-link class="logo">
            <div class="logo-icon">B</div>
            <span class="logo-text">Bozo<span>r</span></span>
          </a>
          <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--gray-500);">
            <svg width="16" height="16" style="color:var(--success-500);"><use href="#icon-shield-check"/></svg>
            Xavfsiz to'lov · SSL bilan shifrlangan
          </div>
          <a href="/cart" data-link style="font-size:13px;color:var(--primary-500);font-weight:600;display:flex;align-items:center;gap:4px;">
            ${ICONS.chevronLeft} Savatga qaytish
          </a>
        </div>
      </div>

      <!-- Progress Steps -->
      <div style="background:white;border-bottom:1px solid var(--gray-100);padding:16px 0;margin-bottom:0;">
        <div class="container" style="display:flex;align-items:center;justify-content:center;gap:0;">
          ${[['1','Manzil'],['2','To\'lov'],['3','Ko\'rib chiqish']].map(([n,label],i) => `
            <div style="display:flex;align-items:center;gap:0;">
              <div style="display:flex;align-items:center;gap:10px;padding:0 20px;">
                <div style="width:32px;height:32px;border-radius:50%;background:${i === 0 ? 'var(--primary-500)' : i === 1 ? 'var(--gray-200)' : 'var(--gray-200)'};color:${i === 0 ? 'white' : 'var(--gray-500)'};display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;">${n}</div>
                <span style="font-size:13px;font-weight:${i === 0 ? '700' : '500'};color:${i === 0 ? 'var(--gray-900)' : 'var(--gray-400)'};">${label}</span>
              </div>
              ${i < 2 ? '<div style="width:60px;height:2px;background:var(--gray-200);"></div>' : ''}
            </div>
          `).join('')}
        </div>
      </div>

      <div class="container" style="padding-top:32px;padding-bottom:60px;">
        <div class="checkout-page">
          <!-- Left Column -->
          <div style="display:flex;flex-direction:column;gap:20px;">
            <!-- Contact Info (if not logged in) -->
            ${!user ? `
              <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:32px;box-shadow:var(--shadow-sm);">
                <h3 style="font-size:18px;font-weight:800;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
                  <span style="width:32px;height:32px;background:var(--primary-500);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;">1</span>
                  Aloqa ma'lumotlari
                </h3>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                  <div class="input-group"><label class="input-label">Ism<span class="required">*</span></label><input class="input" placeholder="Abdulla" type="text"></div>
                  <div class="input-group"><label class="input-label">Familiya<span class="required">*</span></label><input class="input" placeholder="Abdullayev" type="text"></div>
                </div>
                <div class="input-group"><label class="input-label">Elektron pochta<span class="required">*</span></label><input class="input" placeholder="abdulla@example.com" type="email"></div>
                <div class="input-group"><label class="input-label">Telefon<span class="required">*</span></label><input class="input" placeholder="+998 (90) 123-45-67" type="tel"></div>
                <p style="font-size:12px;color:var(--gray-400);margin-top:4px;">
                  Allaqachon hisobingiz bormi? <a href="/login" data-link style="color:var(--primary-500);font-weight:600;">Kirish</a>
                </p>
              </div>
            ` : ''}

            <!-- Delivery Address -->
            <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:32px;box-shadow:var(--shadow-sm);">
              <h3 style="font-size:18px;font-weight:800;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
                <span style="width:32px;height:32px;background:var(--primary-500);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;">${user ? '1' : '2'}</span>
                Yetkazish Manzili
              </h3>
              ${user ? `
                <div class="address-cards">
                  ${MOCK_DATA.addresses.filter(a => a.userId === user.id).map(addr => `
                    <div class="address-card ${addr.isDefault ? 'selected' : ''} ripple" onclick="selectAddress(this)">
                      <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                        <svg width="14" height="14" style="color:var(--primary-500);"><use href="#icon-map-pin"/></svg>
                        <span style="font-size:14px;font-weight:700;">${addr.name}</span>
                        ${addr.isDefault ? '<span style="font-size:11px;background:var(--primary-100);color:var(--primary-600);padding:2px 8px;border-radius:var(--radius-full);font-weight:700;">Default</span>' : ''}
                      </div>
                      <div style="font-size:13px;color:var(--gray-600);line-height:1.6;">${addr.street}<br>${addr.city}, ${addr.zip}<br>${addr.country}</div>
                      <div style="margin-top:8px;font-size:12px;color:var(--gray-500);">${addr.phone}</div>
                    </div>
                  `).join('')}
                  <div class="address-card" onclick="showToast('Coming Soon','Add new address feature coming soon','info')" style="border-style:dashed;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--gray-400);min-height:120px;cursor:pointer;">
                    <svg width="24" height="24"><use href="#icon-plus"/></svg>
                    <span style="font-size:13px;font-weight:600;">Yangi Manzil Qo'shish</span>
                  </div>
                </div>
              ` : `
                <div style="display:grid;gap:14px;">
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                    <div class="input-group"><label class="input-label">Ko'cha Manzili<span class="required">*</span></label><input class="input" placeholder="Yunusobod 4-mavze, 12-uy" type="text" id="streetAddr"></div>
                    <div class="input-group"><label class="input-label">Xonadon / Ofis</label><input class="input" placeholder="24-xonadon" type="text" id="aptSuite"></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;">
                    <div class="input-group">
                      <label class="input-label">Region (Viloyat)<span class="required">*</span></label>
                      <select class="select" id="regionSelect">
                        <option value="tashkent">Toshkent shahri</option>
                        <option value="tashkent_v">Toshkent viloyati</option>
                        <option value="samarkand">Samarqand</option>
                        <option value="bukhara">Buxoro</option>
                        <option value="andijan">Andijon</option>
                        <option value="fergana">Farg'ona</option>
                        <option value="namangan">Namangan</option>
                        <option value="jizzakh">Jizzax</option>
                        <option value="navoi">Navoiy</option>
                        <option value="qashqadaryo">Qashqadaryo</option>
                        <option value="surxondaryo">Surxondaryo</option>
                        <option value="sirdaryo">Sirdaryo</option>
                        <option value="khorezm">Xorazm</option>
                        <option value="karakalpakstan">Qoraqalpog'iston</option>
                      </select>
                    </div>
                    <div class="input-group"><label class="input-label">Shahar / Qishloq<span class="required">*</span></label><input class="input" placeholder="Toshkent" type="text" id="cityInput"></div>
                    <div class="input-group"><label class="input-label">Pochtali Kodi</label><input class="input" placeholder="100000" type="text" id="zipCode"></div>
                  </div>
                  <div class="input-group"><label class="input-label">Davlat</label>
                    <select class="select"><option>O'zbekiston</option></select>
                  </div>
                </div>
              `}
            </div>

            <!-- Payment Method -->
            <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:32px;box-shadow:var(--shadow-sm);">
              <h3 style="font-size:18px;font-weight:800;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
                <span style="width:32px;height:32px;background:var(--primary-500);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;">${user ? '2' : '3'}</span>
                To'lov usuli
              </h3>
              <div class="payment-methods">
                ${[
                  ['card', 'Kredit / Debet Karta', 'Visa, Mastercard, Amex, UnionPay'],
                  ['paypal', 'PayPal', 'PayPal orqali xavfsiz to\'lov'],
                  ['apple', 'Apple Pay', 'Touch ID yoki Face ID tasdiqlash'],
                  ['play-store', 'Google Pay', 'Tez va xavfsiz to\'lov'],
                ].map(([icon, name, desc], i) => `
                  <div class="payment-method ${i === 0 ? 'selected' : ''} ripple" onclick="selectPayment(this)">
                    <div style="width:22px;height:22px;border:2px solid ${i === 0 ? 'var(--primary-500)' : 'var(--gray-200)'};border-radius:50%;position:relative;flex-shrink:0;">
                      ${i === 0 ? '<div style="position:absolute;inset:3px;background:var(--primary-500);border-radius:50%;"></div>' : ''}
                    </div>
                    <svg width="22" height="22" style="color:var(--gray-400);flex-shrink:0;"><use href="#icon-${icon === 'card' ? 'credit-card' : icon === 'paypal' ? 'credit-card' : icon}"/></svg>
                    <div style="flex:1;">
                      <div style="font-weight:700;font-size:14px;">${name}</div>
                      <div style="font-size:12px;color:var(--gray-400);margin-top:2px;">${desc}</div>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- Card Fields (shown for card selection) -->
              <div style="margin-top:20px;display:grid;gap:14px;padding:20px;background:var(--gray-50);border-radius:var(--radius-xl);">
                <div class="input-group" style="margin-bottom:0;">
                  <label class="input-label">Karta raqami</label>
                  <input class="input" placeholder="1234 5678 9012 3456" type="text" maxlength="19" oninput="this.value=this.value.replace(/[^\\d]/g,'').replace(/(\\d{4})/g,'$1 ').trim()">
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                  <div class="input-group" style="margin-bottom:0;"><label class="input-label">Muddati</label><input class="input" placeholder="MM / YY" type="text" maxlength="7"></div>
                  <div class="input-group" style="margin-bottom:0;"><label class="input-label">CVV</label><input class="input" placeholder="•••" type="password" maxlength="4"></div>
                </div>
                <div class="input-group" style="margin-bottom:0;"><label class="input-label">Kartadagi ism</label><input class="input" placeholder="Abdulla Abdullayev" type="text"></div>
              </div>
            </div>
          </div>

          <!-- Right: Order Review -->
          <aside class="cart-summary reveal">
            <h3 style="font-size:18px;font-weight:800;margin-bottom:20px;">Buyurtmani ko'rib chiqish</h3>

            <!-- Items List -->
            <div style="max-height:320px;overflow-y:auto;margin-bottom:24px;display:flex;flex-direction:column;gap:14px;padding-right:4px;">
              ${cart.map(item => `
                <div style="display:flex;gap:12px;align-items:center;">
                  <div style="position:relative;flex-shrink:0;">
                    <img src="${item.product.images[0]}" style="width:56px;height:56px;border-radius:var(--radius-lg);object-fit:contain;background:var(--gray-50);padding:4px;border:1px solid var(--gray-100);" onerror="this.src='https://via.placeholder.com/56/f3f4f6/9ca3af?text=?'">
                    <span style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;background:var(--primary-500);color:white;border-radius:50%;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;">${item.qty}</span>
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.product.name}</div>
                    ${item.color || item.size ? `<div style="font-size:11px;color:var(--gray-400);">${[item.color, item.size].filter(Boolean).join(' · ')}</div>` : ''}
                  </div>
                  <div style="font-size:14px;font-weight:800;color:var(--primary-600);flex-shrink:0;">${formatPrice(item.product.price * item.qty)}</div>
                </div>
              `).join('')}
            </div>

            <!-- Coupon -->
            <div style="display:flex;gap:8px;margin-bottom:20px;">
              <input type="text" placeholder="Promo kod" id="checkoutCoupon" style="flex:1;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:var(--radius-lg);font-size:13px;outline:none;font-family:var(--font-primary);" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'">
              <button class="btn btn-ghost btn-sm" style="border:1.5px solid var(--gray-200);border-radius:var(--radius-lg);flex-shrink:0;" onclick="applyCoupon()">Qo'llash</button>
            </div>

            <!-- Price Breakdown -->
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
              <div class="summary-row"><span style="color:var(--gray-500);">Narxi</span><span style="font-weight:700;">${formatPrice(subtotal)}</span></div>
              <div class="summary-row"><span style="color:var(--gray-500);">Yuk yetkazish</span><span style="color:${delivery === 0 ? 'var(--success-500)' : 'var(--gray-700)'};font-weight:700;">${delivery === 0 ? 'BEPUL' : formatPrice(delivery)}</span></div>
              <div class="summary-row"><span style="color:var(--gray-500);">Soliq</span><span style="font-weight:700;">${formatPrice(tax)}</span></div>
            </div>

            <div style="border-top:2px solid var(--gray-100);padding-top:16px;margin-bottom:24px;">
              <div class="summary-row" style="font-size:20px;font-weight:900;">
                <span>Jami</span>
                <span class="gradient-text">${formatPrice(total)}</span>
              </div>
            </div>

            <button class="btn btn-primary btn-lg btn-full ripple" style="border-radius:var(--radius-xl);font-size:15px;margin-bottom:12px;" onclick="placeOrder()">
              <svg width="18" height="18"><use href="#icon-shield-check"/></svg>
              Buyurtma berish · ${formatPrice(total)}
            </button>

            <p style="font-size:11px;color:var(--gray-400);text-align:center;line-height:1.6;">
              Buyurtma berish orqali siz bizning <a href="#" style="color:var(--primary-500);">Xizmat ko'rsatish shartlari</a> va <a href="#" style="color:var(--primary-500);">Maxfiylik siyosatimizga</a> rozilik bildirasiz.
            </p>

            <!-- Security Badge -->
            <div style="margin-top:16px;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--gray-400);font-size:12px;border-top:1px solid var(--gray-100);padding-top:16px;">
              <svg width="14" height="14" style="color:var(--success-500);"><use href="#icon-shield-check"/></svg>
              256-bitli SSL xavfsiz to'lov
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}

// ========== WISHLIST PAGE ==========
function renderWishlistPage() {
  const app = document.getElementById('app');
  const wishlist = store.getState().wishlist;

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Mening Yoqtirilganlarim' }])}  
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;" class="reveal">
          <div>
            <h1 style="font-size:28px;font-weight:900;">
              Mening Yoqtirilganlarim
              <span style="font-weight:400;color:var(--gray-400);font-size:16px;margin-left:8px;">(${wishlist.length} mahsulot)</span>
            </h1>
            <p style="color:var(--gray-500);font-size:14px;margin-top:4px;">Yoqqan mahsulotlarni saqlang va do'stlarga ulashing</p>
          </div>
          ${wishlist.length > 0 ? `
            <button class="btn btn-primary ripple" style="border-radius:var(--radius-xl);" onclick="addAllToCart()">
              <svg width="16" height="16"><use href="#icon-cart"/></svg>
              Barchasini Savat'ga Qo'shish
            </button>
          ` : ''}
        </div>

        ${wishlist.length === 0
          ? renderEmptyState(
              '<svg width="80" height="80"><use href="#icon-heart"/></svg>',
              'Yoqtirilganlar Sizda Bo\'sh',
              'Istalgan mahsulotdagi yurak belgisini bosib yoqqan mahsulotlarni saqlang',
              'Mahsulotlarni Ko\'rish',
              '/products'
            )
          : `
          <div class="wishlist-grid reveal">
            ${wishlist.map(product => renderProductCard(product)).join('')}
          </div>
        `}
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

function addAllToCart() {
  const wishlist = store.getState().wishlist;
  wishlist.forEach(p => cartActions.addToCart(p, 1));
  router.updateBadges();
  showToast('Savat\'ga Qo\'shildi! 🛒', `${wishlist.length} mahsulot savat\'ga qo'shildi`, 'success');
}

// ========== ORDERS PAGE ==========
function renderOrdersPage() {
  const app = document.getElementById('app');
  const user = store.getState().user;

  if (!user) {
    app.innerHTML = `<div class="page-content"><div class="container" style="padding:60px 0;text-align:center;">${renderEmptyState('<svg width="64" height="64"><use href="#icon-user"/></svg>', 'Login Required', 'Please login to view your orders', 'Login', '/login')}</div></div>`;
    return;
  }

  const statusColors = {
    delivered: { bg:'var(--success-50)', color:'var(--success-600)' },
    shipping: { bg:'var(--info-50)', color:'var(--info-600)' },
    processing: { bg:'var(--accent-100)', color:'var(--accent-700)' },
    cancelled: { bg:'var(--danger-50)', color:'var(--danger-600)' },
  };

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Mening Buyurtmalarim' }])}
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;" class="reveal">
          <div>
            <h1 style="font-size:28px;font-weight:900;">Mening Buyurtmalarim</h1>
            <p style="color:var(--gray-500);font-size:14px;margin-top:4px;">${MOCK_DATA.orders.length} buyurtma topildi</p>
          </div>
          <select class="select" style="width:auto;" onchange="">
            <option>Barcha Buyurtmalar</option>
            <option>Qayta Ishlash</option>
            <option>Jo'natildi</option>
            <option>Yetkazildi</option>
            <option>Bekor Qilindi</option>
          </select>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;" class="reveal">
          ${MOCK_DATA.orders.map(order => {
            const sc = statusColors[order.status] || statusColors.processing;
            const currentStep = order.timeline.findIndex(t => t.current) + 1 || order.timeline.filter(t => t.completed).length;
            return `
              <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);overflow:hidden;box-shadow:var(--shadow-sm);transition:box-shadow var(--transition-fast);" onmouseover="this.style.boxShadow='var(--shadow-md)'" onmouseout="this.style.boxShadow='var(--shadow-sm)'">
                <!-- Order Header -->
                <div style="padding:20px 28px;border-bottom:1px solid var(--gray-100);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;background:var(--gray-50);">
                  <div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
                    <div>
                      <div style="font-size:11px;color:var(--gray-400);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;">Buyurtma ID</div>
                      <div style="font-size:15px;font-weight:800;color:var(--primary-600);font-family:var(--font-display);">${order.id}</div>
                    </div>
                    <div>
                      <div style="font-size:11px;color:var(--gray-400);font-weight:600;text-transform:uppercase;">Yaratilgan</div>
                      <div style="font-size:13px;font-weight:600;">${new Date(order.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</div>
                    </div>
                    <div>
                      <div style="font-size:11px;color:var(--gray-400);font-weight:600;text-transform:uppercase;">To'lov</div>
                      <div style="font-size:13px;font-weight:600;">${order.payment}</div>
                    </div>
                    <div>
                      <div style="font-size:11px;color:var(--gray-400);font-weight:600;text-transform:uppercase;">Jami</div>
                      <div style="font-size:15px;font-weight:800;color:var(--gray-900);">${formatPrice(order.total)}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span style="background:${sc.bg};color:${sc.color};padding:6px 14px;border-radius:var(--radius-full);font-size:12px;font-weight:800;text-transform:capitalize;">
                      ${order.status === 'delivered' ? '✓' : order.status === 'shipping' ? '🚚' : order.status === 'processing' ? '⏳' : '✗'} ${order.status}
                    </span>
                    ${order.tracking ? `<button onclick="showToast('Kuzatish','Kuzatish raqami: ${order.tracking}','info')" class="btn btn-ghost btn-sm" style="font-size:12px;border:1px solid var(--gray-200);border-radius:var(--radius-lg);">Paketni Kuzatish</button>` : ''}
                  </div>
                </div>

                <!-- Order Items -->
                <div style="padding:20px 28px;">
                  <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:20px;">
                    ${order.items.map(item => `
                      <div style="display:flex;gap:14px;align-items:center;flex:1;min-width:240px;">
                        <img src="${item.product.images[0]}" style="width:64px;height:64px;border-radius:var(--radius-lg);object-fit:contain;background:var(--gray-50);padding:6px;border:1px solid var(--gray-100);" onerror="this.src='https://via.placeholder.com/64/f3f4f6/9ca3af?text=?'">
                        <div style="flex:1;min-width:0;">
                          <div style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.product.name}</div>
                          <div style="font-size:12px;color:var(--gray-400);margin-top:2px;">Qty: ${item.qty} · ${formatPrice(item.price)}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>

                  <!-- Mini Timeline -->
                  <div style="display:flex;gap:0;margin-bottom:20px;overflow-x:auto;padding-bottom:4px;">
                    ${order.timeline.map((step, i) => `
                      <div style="display:flex;flex-direction:column;align-items:center;flex:1;min-width:90px;">
                        <div style="display:flex;align-items:center;width:100%;">
                          ${i > 0 ? `<div style="flex:1;height:3px;background:${step.completed ? 'var(--success-400)' : 'var(--gray-200)'};"></div>` : ''}
                          <div style="width:28px;height:28px;border-radius:50%;background:${step.current ? 'var(--primary-500)' : step.completed ? 'var(--success-500)' : 'var(--gray-200)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:11px;color:white;font-weight:700;box-shadow:${step.current ? '0 0 0 4px var(--primary-100)' : 'none'};">${step.completed ? '✓' : i + 1}</div>
                          ${i < order.timeline.length - 1 ? `<div style="flex:1;height:3px;background:${order.timeline[i+1]?.completed ? 'var(--success-400)' : 'var(--gray-200)'};"></div>` : ''}
                        </div>
                        <div style="font-size:10px;color:${step.current ? 'var(--primary-600)' : step.completed ? 'var(--success-600)' : 'var(--gray-400)'};font-weight:${step.current || step.completed ? '700' : '400'};margin-top:6px;text-align:center;line-height:1.3;">${step.status}</div>
                        <div style="font-size:9px;color:var(--gray-400);text-align:center;margin-top:2px;">${step.time}</div>
                      </div>
                    `).join('')}
                  </div>

                  <!-- Actions -->
                  <div style="display:flex;gap:10px;flex-wrap:wrap;border-top:1px solid var(--gray-100);padding-top:16px;">
                    ${order.status === 'delivered' ? `
                      <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-lg);" onclick="showToast('Qayta Buyurtma','Mahsulotlar savat'ga qo'shildi','success')">Qayta Buyurtma</button>
                      <button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);" onclick="showToast('Sharh','Sharh xususiyati tez orada bo'ladi','info')">Sharh Yozish</button>
                    ` : ''}
                    ${order.status !== 'delivered' && order.status !== 'cancelled' ? `
                      <button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);" onclick="showToast('Qollab-quvvatlash','Qollab-quvvatlovga ulanmoqda...','info')">Yordam Olish</button>
                    ` : ''}
                    <button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);" onclick="showToast('Hisob','Hisob yuklash xususiyati tez orada bo'ladi','info')">
                      <svg width="14" height="14"><use href="#icon-download"/></svg>
                      Hisob
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

// ========== PROFILE PAGE ==========
function renderProfilePage() {
  const app = document.getElementById('app');
  const user = store.getState().user;

  if (!user) { router.navigate('/login'); return; }

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'My Account' }])}
        <div class="profile-layout reveal">
          <!-- Sidebar -->
          <div class="profile-sidebar">
            <div class="profile-sidebar-header">
              <div class="profile-avatar">${user.name.charAt(0).toUpperCase()}</div>
              <div style="font-size:18px;font-weight:800;">${user.name}</div>
              <div style="font-size:13px;opacity:0.8;margin-top:4px;">${user.email}</div>
              <div style="margin-top:12px;">
                <span style="background:rgba(255,255,255,0.2);font-size:11px;padding:4px 12px;border-radius:var(--radius-full);font-weight:600;text-transform:capitalize;">${user.role} Account</span>
              </div>
            </div>
            <nav class="profile-nav">
              ${[
                ['user', 'Profile Info', 'profile'],
                ['shopping-bag', 'My Orders', 'orders'],
                ['heart', 'Wishlist', 'wishlist'],
                ['map-pin', 'Addresses', 'addresses'],
                ['bell', 'Notifications', 'notifications'],
                ...(user.role === 'seller' ? [['store', 'Seller Dashboard', 'seller']] : []),
                ...(user.role === 'admin' ? [['settings', 'Admin Panel', 'admin']] : []),
              ].map(([icon, label, route]) => `
                <div class="profile-nav-item" onclick="router.navigate('/${route === 'profile' ? 'profile' : route}')">
                  <svg width="18" height="18"><use href="#icon-${icon}"/></svg>
                  ${label}
                  ${ICONS.chevronRight}
                </div>
              `).join('')}
              <div class="profile-nav-item" onclick="authActions.logout()" style="color:var(--danger-500);border-top:1px solid var(--gray-100);margin-top:8px;">
                <svg width="18" height="18"><use href="#icon-logout"/></svg>
                Sign Out
                ${ICONS.chevronRight}
              </div>
            </nav>
          </div>

          <!-- Main Content -->
          <div style="display:flex;flex-direction:column;gap:24px;">
            <!-- Stats Cards -->
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
              ${[
                ['12', 'Total Orders', '#10b981', 'shopping-bag'],
                ['3', 'In Progress', '#3b82f6', 'truck-fast'],
                [String((store.getState().wishlist.length || 5)), 'Wishlist Items', '#ec4899', 'heart'],
              ].map(([val, label, color, icon]) => `
                <div style="background:white;border-radius:var(--radius-xl);padding:20px 24px;border:1.5px solid var(--gray-100);display:flex;align-items:center;gap:16px;box-shadow:var(--shadow-sm);">
                  <div style="width:48px;height:48px;background:${color}15;border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    <svg width="22" height="22" style="color:${color};"><use href="#icon-${icon}"/></svg>
                  </div>
                  <div>
                    <div style="font-size:28px;font-weight:900;font-family:var(--font-display);color:var(--gray-900);">${val}</div>
                    <div style="font-size:12px;color:var(--gray-500);margin-top:2px;">${label}</div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Profile Form -->
            <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:32px;box-shadow:var(--shadow-sm);">
              <h3 style="font-size:18px;font-weight:800;margin-bottom:24px;display:flex;align-items:center;gap:10px;">
                <svg width="20" height="20" style="color:var(--primary-500);"><use href="#icon-user"/></svg>
                Personal Information
              </h3>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
                <div class="input-group"><label class="input-label">Full Name</label><input class="input" value="${user.name}" type="text"></div>
                <div class="input-group"><label class="input-label">Display Name</label><input class="input" value="${user.name.split(' ')[0]}" type="text"></div>
                <div class="input-group"><label class="input-label">Elektron Pochta</label><input class="input" value="${user.email}" type="email"></div>
                <div class="input-group"><label class="input-label">Phone Number</label><input class="input" value="${user.phone || ''}" type="tel"></div>
              </div>
              <div class="input-group"><label class="input-label">Bio (Optional)</label><textarea class="textarea" placeholder="Tell us a little about yourself..." style="min-height:80px;font-family:var(--font-primary);font-size:14px;padding:12px;"></textarea></div>
              <button class="btn btn-primary ripple" style="margin-top:8px;border-radius:var(--radius-xl);" onclick="showToast('Saved!','Your profile has been updated','success')">
                Save Changes
              </button>
            </div>

            <!-- Password -->
            <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:32px;box-shadow:var(--shadow-sm);">
              <h3 style="font-size:18px;font-weight:800;margin-bottom:24px;display:flex;align-items:center;gap:10px;">
                <svg width="20" height="20" style="color:var(--primary-500);"><use href="#icon-shield-check"/></svg>
                Security Settings
              </h3>
              <div style="display:grid;gap:14px;max-width:440px;">
                <div class="input-group"><label class="input-label">Joriy Parol</label><input class="input" type="password" placeholder="Joriy parolni kiriting"></div>
                <div class="input-group"><label class="input-label">Yangi Parol</label><input class="input" type="password" placeholder="Kamida 8 belgi"></div>
                <div class="input-group"><label class="input-label">Yangi Parolni Tasdiqlang</label><input class="input" type="password" placeholder="Yangi parolni qayta kiriting"></div>
              </div>
              <button class="btn btn-outline-primary ripple" style="margin-top:16px;border-radius:var(--radius-xl);" onclick="showToast('Yangilandi!','Parol muvaffaqiyatli o\'zgartirildi','success')">
                Parolni Yangilash
              </button>
            </div>

            <!-- Danger Zone -->
            <div style="background:var(--danger-50);border-radius:var(--radius-2xl);border:1.5px solid var(--danger-100);padding:24px;">
              <h3 style="font-size:16px;font-weight:800;color:var(--danger-700);margin-bottom:8px;">Danger Zone</h3>
              <p style="font-size:13px;color:var(--danger-600);margin-bottom:16px;">Once you delete your account, there is no going back. All your data will be permanently removed.</p>
              <button class="btn btn-sm" style="background:transparent;border:1.5px solid var(--danger-400);color:var(--danger-600);border-radius:var(--radius-lg);font-size:13px;" onclick="showToast('Harakat Talab Qilinadi','Akkauntingizni o\'chirish uchun qollab-quvvatlash bilan bog\'laning','warning')">  
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

// ========== ADDRESSES PAGE ==========
function renderAddressesPage() {
  const app = document.getElementById('app');
  const user = store.getState().user;
  if (!user) { router.navigate('/login'); return; }

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Mening Manzillarim' }])}
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;" class="reveal">
          <h1 style="font-size:24px;font-weight:900;">Saqlangan Manzillar</h1>
          <button class="btn btn-primary ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Tez Orada','Manzilni qo\'shish shakli tez orada','info')">
            + Yangi Manzil Qo'shish
          </button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px;max-width:800px;" class="reveal">
          ${MOCK_DATA.addresses.filter(a => a.userId === (user?.id || 1)).map(addr => `
            <div style="background:white;border-radius:var(--radius-xl);border:${addr.isDefault ? '2px solid var(--primary-400)' : '1.5px solid var(--gray-100)'};padding:24px;position:relative;box-shadow:var(--shadow-sm);">
              ${addr.isDefault ? '<span style="position:absolute;top:14px;right:14px;background:var(--primary-500);color:white;font-size:11px;font-weight:700;padding:3px 10px;border-radius:var(--radius-full);">Standart</span>' : ''}
              <div style="font-size:16px;font-weight:800;margin-bottom:10px;">${addr.name}</div>
              <div style="font-size:14px;color:var(--gray-600);line-height:1.8;">${addr.street}<br>${addr.city}, ${addr.zip}<br>${addr.country}</div>
              <div style="font-size:13px;color:var(--gray-500);margin-top:10px;">${addr.phone}</div>
              <div style="display:flex;gap:10px;margin-top:16px;border-top:1px solid var(--gray-100);padding-top:14px;">
                <button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);font-size:12px;border-radius:var(--radius-lg);" onclick="showToast('Tahrirlash','Manzilni tahrirlash xususiyati tez orada','info')">Tahrirlash</button>
                ${!addr.isDefault ? `<button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);font-size:12px;border-radius:var(--radius-lg);" onclick="showToast('Standart','Manzil standart sifatida o\'rnatildi','success')">Standart Qo'yish</button>` : ''}
                <button class="btn btn-ghost btn-sm" style="border:1px solid var(--danger-200);color:var(--danger-500);font-size:12px;border-radius:var(--radius-lg);" onclick="showToast('O\'chirildi','Manzil o\'chirildi','info')">O'chirish</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

// ========== NOTIFICATIONS PAGE ==========
function renderNotificationsPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Bildirishnomalar' }])}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;" class="reveal">
          <h1 style="font-size:24px;font-weight:900;">Bildirishnomalar</h1>
          <button class="btn btn-ghost btn-sm" style="font-size:13px;color:var(--primary-500);" onclick="showToast('Amalga Oshirildi','Barcha bildirishnomalar o\'qilgan deb belgilandi','success')">Barchasini O'qilgan Deb Belgilash</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;max-width:700px;" class="reveal">
          ${MOCK_DATA.notifications.map(n => `
            <div style="background:${!n.read ? 'var(--primary-50)' : 'white'};border:1.5px solid ${!n.read ? 'var(--primary-100)' : 'var(--gray-100)'};border-radius:var(--radius-xl);padding:18px 24px;display:flex;gap:16px;align-items:flex-start;cursor:pointer;transition:all var(--transition-fast);" onmouseover="this.style.borderColor='var(--primary-200)'" onmouseout="this.style.borderColor='${!n.read ? 'var(--primary-100)' : 'var(--gray-100)'}'">
              <div style="width:44px;height:44px;border-radius:var(--radius-xl);background:${n.type === 'order' ? 'var(--primary-100)' : n.type === 'promo' ? 'var(--accent-100)' : 'var(--success-50)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <svg width="20" height="20" style="color:${n.type === 'order' ? 'var(--primary-500)' : n.type === 'promo' ? 'var(--accent-500)' : 'var(--success-500)'};"><use href="#icon-${n.icon || 'bell'}"/></svg>
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:14px;font-weight:${!n.read ? '800' : '600'};color:var(--gray-900);margin-bottom:4px;">${n.title}</div>
                <div style="font-size:13px;color:var(--gray-500);line-height:1.5;">${n.message}</div>
                <div style="font-size:11px;color:var(--gray-400);margin-top:6px;">${n.time}</div>
              </div>
              ${!n.read ? '<div style="width:8px;height:8px;background:var(--primary-500);border-radius:50%;margin-top:6px;flex-shrink:0;box-shadow:0 0 0 3px var(--primary-100);"></div>' : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

// ========== LOGIN PAGE ==========
function renderLoginPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="auth-page">
      <!-- Left Panel -->
      <div class="auth-left">
        <div style="position:relative;z-index:1;">
          <a href="/" data-link class="logo" style="margin-bottom:40px;display:inline-flex;">
            <div class="logo-icon" style="background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.3);">S</div>
            <span class="logo-text" style="color:white;">Nex<span style="color:var(--accent-300);">Mart</span></span>
          </a>
          <h2 style="font-size:36px;font-weight:900;line-height:1.2;margin-bottom:16px;">Dunyo bozoriga xush kelibsiz</h2>
          <p style="font-size:16px;opacity:0.8;line-height:1.7;margin-bottom:40px;">Buyurtmalaringiz, yoqtirilganlaringiz va faqat sizga mos takliflarni ko'rish uchun kiring.</p>
          <div style="display:flex;flex-direction:column;gap:16px;">
            ${[
              ['shield-check','100% Xavfsiz va Shifrlangan'],
              ['truck-fast','$50+ Buyurtmalarda Bepul Yetkazish'],
              ['refresh-cw','30 Kunlik Bepul Qaytarish'],
              ['headphones','24/7 Xaridor Qollab-quvvatlashi'],
            ].map(([icon, text]) => `
              <div style="display:flex;align-items:center;gap:12px;font-size:14px;opacity:0.9;">
                <div style="width:32px;height:32px;background:rgba(255,255,255,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  <svg width="16" height="16" style="color:var(--accent-300);"><use href="#icon-${icon}"/></svg>
                </div>
                ${text}
              </div>
            `).join('')}
          </div>
        </div>
        <div style="position:relative;z-index:1;">
          <p style="font-size:13px;opacity:0.6;">© 2024 SavdoUz Onlayn Bozori. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>

      <!-- Right Panel -->
      <div class="auth-right">
        <div class="auth-form-wrapper">
          <div style="margin-bottom:36px;text-align:center;">
            <h1 style="font-size:28px;font-weight:900;margin-bottom:8px;">Kirish</h1>
            <p style="color:var(--gray-500);font-size:14px;">Akkauntingiz yo'qmi? <a href="/register" data-link style="color:var(--primary-500);font-weight:700;">Bepul yaratish →</a></p>
          </div>

          <!-- Social Login -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;">
            <button class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);font-size:13px;" onclick="showToast('Google','Google sign-in coming soon','info')">
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);font-size:13px;" onclick="showToast('Apple','Apple sign-in coming soon','info')">
              ${ICONS.apple}
              Apple
            </button>
          </div>

          <div class="auth-divider">Yoki elektron pochta bilan kiring</div>

          <div style="display:flex;flex-direction:column;gap:0;">
            <div class="input-group">
              <label class="input-label">Elektron Pochta</label>
              <div class="input-with-icon">
                <svg width="16" height="16" class="input-icon"><use href="#icon-mail"/></svg>
                <input class="input" id="loginEmail" type="email" placeholder="your@email.com" value="customer@bozor.uz">
              </div>
            </div>
            <div class="input-group">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <label class="input-label" style="margin-bottom:0;">Parol</label>
                <a href="#" style="font-size:12px;color:var(--primary-500);font-weight:600;">Parolni unutdingizmi?</a>
              </div>
              <div class="input-with-icon">
                <svg width="16" height="16" class="input-icon"><use href="#icon-shield-check"/></svg>
                <input class="input" id="loginPassword" type="password" placeholder="••••••••" value="password123">
                <button class="input-toggle" onclick="togglePasswordVisibility('loginPassword')">
                  <svg width="16" height="16"><use href="#icon-eye"/></svg>
                </button>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--gray-600);cursor:pointer;margin:4px 0 20px;">
              <input type="checkbox" style="accent-color:var(--primary-500);width:16px;height:16px;">
              Meni 30 kun kirilgan holatda saqlang
            </label>
          </div>

          <button class="btn btn-primary btn-lg btn-full ripple" style="border-radius:var(--radius-xl);font-size:15px;" onclick="handleLogin()">
            <svg width="18" height="18"><use href="#icon-zap"/></svg>
            Kirish
          </button>

          <div style="margin-top:24px;padding:16px;background:var(--primary-50);border-radius:var(--radius-xl);border:1px solid var(--primary-100);">
            <p style="font-size:12px;color:var(--primary-700);font-weight:600;margin-bottom:8px;">🔑 Test Akkauntlari:</p>
            <div style="display:flex;flex-direction:column;gap:4px;">
              ${MOCK_DATA.users.map(u => `<p style="font-size:11px;color:var(--primary-600);">• ${u.role}: <strong>${u.email}</strong> / any password</p>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function handleLogin() {
  const email = document.getElementById('loginEmail')?.value;
  if (authActions.login(email, 'any')) {
    const user = store.getState().user;
    if (user.role === 'admin') router.navigate('/admin');
    else if (user.role === 'seller') router.navigate('/seller/dashboard');
    else router.navigate('/');
  }
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  if (input) input.type = input.type === 'password' ? 'text' : 'password';
}

// ========== REGISTER PAGE ==========
function renderRegisterPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-left">
        <div style="position:relative;z-index:1;">
          <a href="/" data-link class="logo" style="margin-bottom:40px;display:inline-flex;">
            <div class="logo-icon" style="background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.3);">S</div>
            <span class="logo-text" style="color:white;">Nex<span style="color:var(--accent-300);">Mart</span></span>
          </a>
          <h2 style="font-size:36px;font-weight:900;line-height:1.2;margin-bottom:16px;">Dunyo bo'ylab 2.4 million xaridorga qo'shiling</h2>
          <p style="font-size:15px;opacity:0.8;line-height:1.7;margin-bottom:40px;">Bepul akkaunt yarating va eksklyuziv takliflar, erta sotuvlar va shaxsiy xaridga kirish huquqini oling.</p>
          <div style="background:rgba(255,255,255,0.1);border-radius:var(--radius-xl);padding:20px;border:1px solid rgba(255,255,255,0.15);">
            <div style="font-size:14px;font-weight:700;margin-bottom:12px;display:flex;align-items:center;gap:8px;">
              <svg width="16" height="16" style="color:var(--accent-400);"><use href="#icon-sparkles"/></svg>
              Yangi a'zoning Xush Kelibsiz Sovg'asi
            </div>
            <p style="font-size:13px;opacity:0.8;line-height:1.6;">Birinchi buyurtmada 10% chegirma uchun <strong>WELCOME10</strong> dan foydalaning!</p>
          </div>
        </div>
        <div style="position:relative;z-index:1;"><p style="font-size:13px;opacity:0.6;">© 2024 SavdoUz Onlayn Bozori. Barcha huquqlar himoyalangan.</p></div>
      </div>

      <div class="auth-right">
        <div class="auth-form-wrapper">
          <div style="margin-bottom:32px;text-align:center;">
            <h1 style="font-size:28px;font-weight:900;margin-bottom:8px;">Akkaunt Yaratish</h1>
            <p style="color:var(--gray-500);font-size:14px;">Allaqachon akkauntingiz bormi? <a href="/login" data-link style="color:var(--primary-500);font-weight:700;">Kiring →</a></p>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
            <button class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);font-size:13px;" onclick="showToast('Google','Google sign-up coming soon','info')">
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);font-size:13px;" onclick="showToast('Apple','Apple sign-up coming soon','info')">
              ${ICONS.apple} Apple
            </button>
          </div>

          <div class="auth-divider">Yoki elektron pochta bilan ro'yxatdan o'ting</div>

          <div class="input-group">
            <label class="input-label">To'liq Ism <span class="required" style="color:var(--danger-500);">*</span></label>
            <div class="input-with-icon">
              <svg width="16" height="16" class="input-icon"><use href="#icon-user"/></svg>
              <input class="input" id="regName" type="text" placeholder="John Doe">
            </div>
          </div>
          <div class="input-group">
            <label class="input-label">Elektron Pochta <span class="required" style="color:var(--danger-500);">*</span></label>
            <div class="input-with-icon">
              <svg width="16" height="16" class="input-icon"><use href="#icon-mail"/></svg>
              <input class="input" id="regEmail" type="email" placeholder="your@email.com">
            </div>
          </div>
          <div class="input-group">
            <label class="input-label">Telefon Raqami</label>
            <div class="input-with-icon">
              <svg width="16" height="16" class="input-icon"><use href="#icon-phone"/></svg>
              <input class="input" id="regPhone" type="tel" placeholder="+1 (555) 000-0000">
            </div>
          </div>
          <div class="input-group">
            <label class="input-label">Parol <span class="required" style="color:var(--danger-500);">*</span></label>
            <div class="input-with-icon">
              <svg width="16" height="16" class="input-icon"><use href="#icon-shield-check"/></svg>
              <input class="input" id="regPassword" type="password" placeholder="Kamida 8 belgi">
              <button class="input-toggle" onclick="togglePasswordVisibility('regPassword')"><svg width="16" height="16"><use href="#icon-eye"/></svg></button>
            </div>
          </div>
          <label style="display:flex;align-items:flex-start;gap:10px;font-size:13px;color:var(--gray-600);cursor:pointer;margin:8px 0 20px;">
            <input type="checkbox" id="agreeTerms" style="accent-color:var(--primary-500);width:16px;height:16px;margin-top:1px;flex-shrink:0;">
            <span>Men <a href="#" style="color:var(--primary-500);font-weight:600;">Xizmat Shartlari</a> va <a href="#" style="color:var(--primary-500);font-weight:600;">Maxfiylik Siyosatiga</a> roziman</span>
          </label>

          <button class="btn btn-primary btn-lg btn-full ripple" style="border-radius:var(--radius-xl);font-size:15px;" onclick="handleRegister()">
            Bepul Akkaunt Yaratish
          </button>
        </div>
      </div>
    </div>
  `;
}

function handleRegister() {
  const name = document.getElementById('regName')?.value?.trim();
  const email = document.getElementById('regEmail')?.value?.trim();
  const phone = document.getElementById('regPhone')?.value?.trim();
  const agreed = document.getElementById('agreeTerms')?.checked;

  if (!name) { showToast("Talab", "Iltimos, to'liq ismingizni kiriting", "error"); return; }
  if (!email || !email.includes("@")) { showToast("Noto'g'ri Elektron Pochta", "Iltimos, to'g'ri elektron pochta manzilini kiriting", "error"); return; }
  if (!agreed) { showToast("Talab", "Iltimos, Xizmat Shartlariga rozilashingligi", "warning"); return; }

  authActions.register({ name, email, phone });
  router.navigate('/');
}

// ========== SELLER REGISTER PAGE ==========
function renderSellerRegisterPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div style="min-height:100vh;background:var(--gray-50);padding:60px 0;">
      <div class="container" style="max-width:700px;">
        <div style="text-align:center;margin-bottom:48px;">
          <a href="/" data-link class="logo" style="justify-content:center;margin-bottom:24px;display:flex;">
            <div class="logo-icon">S</div>
            <span class="logo-text">Nex<span>Mart</span></span>
          </a>
          <h1 style="font-size:32px;font-weight:900;margin-bottom:12px;">Bozorga Sotuvchi Sifatida Qo'shiling</h1>
          <p style="color:var(--gray-500);font-size:16px;line-height:1.6;">12,000+ sotuvchiga qo'shiling va dunyo bo'ylab milyonlab xaridorlarga yetib boring. Daqiqalar ichida do'koningizni o'rnatib oling.</p>
        </div>

        <!-- Benefits -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:40px;">
          ${[
            ["🏪", "Shaxsiy Do'kon", "Brending va mahsulotlaringiz ustidan to'liq nazorat"],
            ["💰", "Past Komissiya", "Sohaning eng kam 3-5% komissiya stavkalari"],
            ["🌍", "Global Miqyos", "Dunyo bo'ylab 2.4M+ faol xaridorga kirish"],
          ].map(([e,t,d]) => `
            <div style="background:white;border-radius:var(--radius-xl);padding:20px;border:1.5px solid var(--gray-100);text-align:center;">
              <div style="font-size:28px;margin-bottom:8px;">${e}</div>
              <div style="font-size:14px;font-weight:700;margin-bottom:4px;">${t}</div>
              <div style="font-size:12px;color:var(--gray-500);line-height:1.5;">${d}</div>
            </div>
          `).join('')}
        </div>

        <!-- Form -->
        <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:40px;box-shadow:var(--shadow-md);">
          <h2 style="font-size:20px;font-weight:800;margin-bottom:28px;">Do'kon Ma'lumotlari</h2>
          <div style="display:grid;gap:16px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
              <div class="input-group"><label class="input-label">Do'kon Nomi *</label><input class="input" placeholder="e.g. TechWorld Store"></div>
              <div class="input-group"><label class="input-label">Biznes Kategoriyasi *</label>
                <select class="select"><option>Electronics</option><option>Fashion</option><option>Home & Garden</option><option>Beauty</option><option>Sports</option><option>Other</option></select>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
              <div class="input-group"><label class="input-label">Sizning Ismingiz *</label><input class="input" placeholder="Full name"></div>
              <div class="input-group"><label class="input-label">Biznes Elektron Pochtasi *</label><input class="input" type="email" placeholder="store@example.com"></div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
              <div class="input-group"><label class="input-label">Telefon Raqami *</label><input class="input" type="tel" placeholder="+1 (555) 000-0000"></div>
              <div class="input-group"><label class="input-label">Davlat *</label>
                <select class="select"><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option><option>Germany</option></select>
              </div>
            </div>
            <div class="input-group"><label class="input-label">Do'kon Tavsifi</label><textarea class="textarea" placeholder="Xaridorlarga do'koningizni nima maxsus ekanini ayting..." style="min-height:100px;font-family:var(--font-primary);font-size:14px;padding:12px;width:100%;box-sizing:border-box;"></textarea></div>
          </div>
          <div style="margin-top:24px;display:flex;gap:14px;align-items:center;">
            <button class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Ariza Topshirildi!','Bizning jamoa sizning arizani 24-48 soat ichida ko'rib chiqadi. Yangilanishlar uchun elektron pochtangizni tekshiring.','success');router.navigate('/');">Ariza Topshirish</button>
            <a href="/" data-link class="btn btn-secondary btn-lg" style="border-radius:var(--radius-xl);">Keyinroq</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ========== ABOUT PAGE ==========
function renderAboutPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-content">
      <div class="about-hero">
        <div class="container">
          <h1 style="font-size:52px;font-weight:900;margin-bottom:16px;">SavdoUz Haqida</h1>
          <p style="font-size:20px;opacity:0.85;max-width:600px;margin:0 auto;line-height:1.6;">Dunyo bo'ylab 150+ davlatda xaridor va sotuvchilarni bog'lovchi eng ishonchli global bozor.</p>
        </div>
      </div>

      <div class="container" style="padding:80px 0;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;margin-bottom:80px;">
          <div>
            <div style="font-size:13px;font-weight:700;color:var(--primary-500);text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">Bizning hikoyamiz</div>
            <h2 style="font-size:36px;font-weight:900;margin-bottom:20px;line-height:1.2;">Tijorat kelajagini qurish</h2>
            <p style="color:var(--gray-600);font-size:15px;line-height:1.9;margin-bottom:16px;">2020 yilida asos solingan SavdoUz oddiy e'tiqodga asoslanadi: har kim dunyo mahsulotlariga adolatli narxada erkin kirish huquqiga ega bo'ladi, hech qanday geografik chegarasiz.</p>
            <p style="color:var(--gray-600);font-size:15px;line-height:1.9;">Bugungi kunda biz 150 dan ortiq mamlakatlarda 2.4 milliondan ortiq xaridorlarga xizmat ko'rsatmoqdamiz va 12,000 dan ortiq tasdiqlangan sotuvchilar bilan hamkorlikda eng zamonaviy kiyimlardan tortib kundalik ehtiyojlargacha hamma narsani taklif etamiz.</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            ${[['2.4M+','Faol xaridorlar'],['12K+','Tasdiqlangan sotuvchilar'],['150+','Davlatlar'],['98%','Qoniqish darajasi']].map(([v,l]) => `
              <div style="background:var(--gray-50);border-radius:var(--radius-xl);padding:28px;text-align:center;border:1.5px solid var(--gray-100);">
                <div style="font-size:36px;font-weight:900;color:var(--primary-500);font-family:var(--font-display);">${v}</div>
                <div style="font-size:13px;color:var(--gray-500);margin-top:4px;">${l}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="text-align:center;">
          <h2 style="font-size:32px;font-weight:900;margin-bottom:48px;">Bizning Asosiy Qadriyatlarimiz</h2>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;">
            ${[
              ['shield-check','Ishonch va Xavfsizlik','Biz har bir tranzaksiyani bank darajasidagi xavfsizlik va tekshirilgan sotuvchi dasturlari bilan himoyalaymiz.'],
              ['sparkles','Innovatsiya','Eng yaxshi xarid tajribasini berish uchun platformamizni doimiy ravishda takomillashtirmoqdamiz.'],
              ['headphones','Xaridor Birinchi','Sizning qoniqishingiz bizning missiyamiz — har bir bosqichda 24/7 maxsus qollab-quvvatlash.'],
              ['truck-fast','Tezlik va Ishonchlilik','Chaqmoq tezligi bilan yetkazish va 99.9% platform ishchi vaqti kafolatlangan.'],
            ].map(([icon, title, desc]) => `
              <div style="padding:28px;background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);box-shadow:var(--shadow-sm);transition:all var(--transition-slow);" onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='var(--shadow-md)'" onmouseout="this.style.transform='none';this.style.boxShadow='var(--shadow-sm)'">
                <div style="width:56px;height:56px;background:var(--primary-50);border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
                  <svg width="28" height="28" style="color:var(--primary-500);"><use href="#icon-${icon}"/></svg>
                </div>
                <h3 style="font-size:16px;font-weight:800;margin-bottom:10px;">${title}</h3>
                <p style="font-size:13px;color:var(--gray-500);line-height:1.7;">${desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ========== CONTACT PAGE ==========
function renderContactPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-content">
      <div class="container" style="padding:60px 0;">
        ${renderBreadcrumbs([{ name: 'Biz bilan Aloqa' }])}
        <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:60px;align-items:start;margin-top:20px;">
          <div>
            <h1 style="font-size:36px;font-weight:900;margin-bottom:16px;">Biz bilan Aloqa Qiling</h1>
            <p style="color:var(--gray-500);font-size:15px;line-height:1.7;margin-bottom:40px;">Savol, muammo yoki fikr-mulohaza bormi? Bizning expert qollab-quvvatlash jamoasi sizga 24/7 yordam berish uchun tayyor.</p>
            <div style="display:flex;flex-direction:column;gap:20px;">
              ${[
                ["mail", "Email Qo'llab-quvvatlash", "support@bozor.uz", "Reaksiya vaqti: 2 soat"],
                ["phone", "Telefon Qo'llab-quvvatlash", "+998 90 123 45 67", "Dushanbadan Yakshanba: 7:00 - 23:00"],
                ["headphones", "Jonli Chat", "Bu sahifada mavjud", "Ish vaqtida darhol javob"],
                ["map-pin", "Asosiy Ofis", "Tashkent, O'zbekiston", "Faqat shu murojaat qilib kelinadi"],
              ].map(([icon, title, info, sub]) => `
                <div style="display:flex;gap:16px;align-items:flex-start;">
                  <div style="width:48px;height:48px;background:var(--primary-50);border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    <svg width="22" height="22" style="color:var(--primary-500);"><use href="#icon-${icon}"/></svg>
                  </div>
                  <div>
                    <div style="font-size:13px;font-weight:700;color:var(--gray-800);">${title}</div>
                    <div style="font-size:14px;color:var(--primary-600);font-weight:600;margin-top:2px;">${info}</div>
                    <div style="font-size:12px;color:var(--gray-400);margin-top:2px;">${sub}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div style="background:white;border-radius:var(--radius-2xl);border:1.5px solid var(--gray-100);padding:40px;box-shadow:var(--shadow-md);">
            <h2 style="font-size:20px;font-weight:800;margin-bottom:28px;">Bizga Xabar Yuborish</h2>
            <div style="display:grid;gap:16px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                <div class="input-group"><label class="input-label">Birinchi Ism</label><input class="input" placeholder="John"></div>
                <div class="input-group"><label class="input-label">Oxirgi Ism</label><input class="input" placeholder="Doe"></div>
              </div>
              <div class="input-group"><label class="input-label">Elektron Pochta</label><input class="input" type="email" placeholder="john@example.com"></div>
              <div class="input-group"><label class="input-label">Mavzusu</label>
                <select class="select">
                  <option>Buyurtma Muammosi</option>
                  <option>To'lov Muammosi</option>
                  <option>Mahsulot Savoli</option>
                  <option>Qaytarish va Qaytarma</option>
                  <option>Sotuvchi So'rovi</option>
                  <option>Texnik Qollab-quvvatlash</option>
                  <option>Boshqa</option>
                </select>
              </div>
              <div class="input-group"><label class="input-label">Message</label><textarea class="textarea" placeholder="Please describe your issue or question in detail..." style="min-height:130px;font-family:var(--font-primary);font-size:14px;padding:12px;width:100%;box-sizing:border-box;"></textarea></div>
              <button class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Message Sent!','We\\'ll respond to your inquiry within 2 hours.','success')">
                <svg width="18" height="18"><use href="#icon-mail"/></svg>
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ========== FAQ PAGE ==========
function renderFaqPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-content">
      <div style="background:linear-gradient(135deg,var(--primary-600),var(--primary-800));padding:60px 0;text-align:center;color:white;margin-bottom:0;">
        <h1 style="font-size:40px;font-weight:900;margin-bottom:12px;">Sizga Qanday Yordam Berishimiz Mumkin?</h1>
        <p style="font-size:16px;opacity:0.8;max-width:500px;margin:0 auto 28px;line-height:1.6;">Xarid, sotish va boshqa savollar haqida javoblarni topish</p>
        <div style="max-width:480px;margin:0 auto;position:relative;">
          <input type="text" placeholder="FAQ-da qidirish..." style="width:100%;padding:14px 20px;border-radius:var(--radius-xl);border:none;font-size:15px;font-family:var(--font-primary);outline:none;box-sizing:border-box;" oninput="filterFaq(this.value)">
          <svg width="20" height="20" style="position:absolute;right:16px;top:50%;transform:translateY(-50%);color:var(--gray-400);"><use href="#icon-search"/></svg>
        </div>
      </div>

      <div class="container" style="padding:60px 0;max-width:800px;">
        <div id="faqList">
          ${MOCK_DATA.faqs.map((faq, i) => `
            <div class="faq-item" id="faq-${i}">
              <div class="faq-question" onclick="toggleFaq(${i})">
                <span>${faq.q}</span>
                <svg width="20" height="20" style="flex-shrink:0;transition:transform 0.3s;"><use href="#icon-chevron-right"/></svg>
              </div>
              <div class="faq-answer">${faq.a}</div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:60px;background:var(--primary-50);border-radius:var(--radius-2xl);padding:40px;text-align:center;border:1.5px solid var(--primary-100);">
          <h3 style="font-size:20px;font-weight:800;margin-bottom:10px;">Hali Savollaringiz Bormi?</h3>
          <p style="color:var(--gray-500);margin-bottom:24px;font-size:14px;">Bizning qollab-quvvatlash jamoasi sizga 24/7 yordam berish uchun tayyor</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a href="/contact" data-link class="btn btn-primary ripple" style="border-radius:var(--radius-xl);">Qollab-quvvatlash bilan Aloqa</a>
            <button class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Jonli Chat','Jonli chatni ishga tushiryapman...','info')">Jonli Chat</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleFaq(i) {
  const item = document.getElementById(`faq-${i}`);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

function filterFaq(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.faq-item').forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(q) ? '' : 'none';
  });
}

// ========== SUCCESS PAGE ==========
function renderSuccessPage(orderId) {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        <div style="text-align:center;padding:80px 40px;" class="reveal">
          <div style="width:100px;height:100px;background:var(--success-50);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 32px;border:2px solid var(--success-100);color:var(--success-500);">
            <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h1 style="font-size:36px;font-weight:900;margin-bottom:12px;">Buyurtma muvaffaqiyatli rasmiylashtirildi!</h1>
          <p style="color:var(--gray-500);font-size:16px;margin-bottom:16px;">Buyurtma IDsi: <strong style="color:var(--gray-900);">#${orderId}</strong></p>
          <p style="color:var(--gray-500);font-size:16px;margin-bottom:40px;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.6;">
            Xaridingiz uchun rahmat! Biz buyurtmangizni qabul qildik va jamoamiz uni yetkazib berishga tayyorlamoqda. Tez orada tasdiqlovchi xat olasiz.
          </p>
          <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
            <a href="/orders" data-link class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);">
              <svg width="18" height="18"><use href="#icon-shopping-bag"/></svg>
              Buyurtmani kuzatish
            </a>
            <a href="/products" data-link class="btn btn-secondary btn-lg ripple" style="border-radius:var(--radius-xl);">Xaridni davom ettirish</a>
          </div>
        </div>
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

function placeOrder() {
  const cart = store.getState().cart;
  if (cart.length === 0) return;

  const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const subtotal = cartActions.getCartTotal();
  const delivery = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal + delivery + (subtotal * 0.08);

  const newOrder = {
    id: orderId,
    userId: store.getState().user?.id || 1,
    status: 'processing',
    items: [...cart],
    total: total,
    createdAt: new Date().toISOString(),
    timeline: [
        { status: 'Buyurtma rasmiylashtirildi', time: new Date().toLocaleTimeString(), completed: true }
    ]
  };

  // Add to global state
  const oldOrders = MOCK_DATA.orders || [];
  MOCK_DATA.orders = [newOrder, ...oldOrders];
  
  cartActions.clearCart();
  renderSuccessPage(orderId);
  showToast('Muvaffaqiyatli!', 'Buyurtmangiz qabul qilindi.', 'success');
}

// ========== ORDERS PAGE ==========
function renderOrdersPage() {
  const app = document.getElementById('app');
  const user = store.getState().user;
  const orders = (MOCK_DATA.orders || []).filter(o => o.userId === (user?.id || 1));

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([{ name: 'Mening buyurtmalarim' }])}
        <div style="margin-bottom:32px;">
          <h1 style="font-size:28px;font-weight:900;">Mening buyurtmalarim</h1>
          <p style="color:var(--gray-500);margin-top:4px;">Yaqinda qilingan xaridlaringizni boshqaring va kuzatib boring</p>
        </div>

        ${orders.length === 0 ? `
          <div style="text-align:center;padding:100px 40px;" class="reveal">
            <div style="width:80px;height:80px;background:var(--gray-50);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;color:var(--gray-300);">
               <svg width="40" height="40"><use href="#icon-shopping-bag"/></svg>
            </div>
            <h2 style="font-size:24px;font-weight:800;color:var(--gray-900);margin-bottom:12px;">Buyurtmalar topilmadi</h2>
            <p style="color:var(--gray-500);margin-bottom:32px;">Siz hali birorta ham buyurtma bermagansiz. Mahsulotlarimizni kashf qilishni boshlang!</p>
            <a href="/products" data-link class="btn btn-primary ripple" style="border-radius:var(--radius-xl);">Xaridni boshlash</a>
          </div>
        ` : `
          <div style="display:grid;gap:20px;">
            ${orders.map(order => `
              <div class="glass-card reveal" style="padding:24px;border:1px solid var(--gray-100);border-radius:var(--radius-2xl);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:16px;">
                   <div>
                     <div style="font-size:13px;color:var(--gray-400);margin-bottom:4px;font-weight:600;">Buyurtma #${order.id}</div>
                     <div style="font-size:14px;color:var(--gray-700);font-weight:700;">${new Date(order.createdAt).toLocaleDateString('uz-UZ')}</div>
                   </div>
                   <div style="text-align:right;">
                     <div style="font-size:20px;font-weight:900;color:var(--primary-600);">${formatPrice(order.total)}</div>
                     <div style="margin-top:6px;">
                       <span style="padding:4px 12px;border-radius:var(--radius-full);font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;background:var(--primary-50);color:var(--primary-600); border:1px solid var(--primary-100);">
                         ${order.status === 'processing' ? 'Jarayonda' : order.status === 'delivered' ? 'Yetkazilgan' : order.status}
                       </span>
                     </div>
                   </div>
                </div>
                <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;margin-bottom:20px;border-bottom:1px solid var(--gray-100);">
                  ${order.items.map(item => `
                    <div style="flex-shrink:0;text-align:center;">
                      <img src="${item.product.images[0]}" style="width:70px;height:70px;border-radius:var(--radius-xl);border:1.5px solid var(--gray-50);object-fit:contain;background:white;padding:4px;">
                      <div style="font-size:11px;color:var(--gray-400);margin-top:4px;">Miqdori: ${item.qty}</div>
                    </div>
                  `).join('')}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                   <div style="font-size:13px;color:var(--gray-500);">
                     Taxminiy yetkazib berish: <strong style="color:var(--gray-800);">3-4 kun ichida</strong>
                   </div>
                   <button class="btn btn-ghost btn-sm" style="color:var(--primary-600);font-weight:700;" onclick="showToast('Buyurtma tafsilotlari','Buyurtmani to\\'liq kuzatish xususiyati tez orada qo\\'shiladi!','info')">Batafsil ko'rish →</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>
  `;
  setTimeout(initReveal, 100);
}

