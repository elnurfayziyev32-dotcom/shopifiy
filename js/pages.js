// ============================================
// SavdoUz Onlayn Bozori - PAGE RENDERERS
// Homepage, Products, Product Detail, Auth Pages
// ============================================

let currentSlide = 0;

// ========== HOMEPAGE ==========
function renderHomePage() {
  const app = document.getElementById('app');

  const flashProducts = MOCK_DATA.products.filter(p => p.isFlashSale).slice(0, 8);
  const popularProducts = [...MOCK_DATA.products].sort((a,b) => b.soldCount - a.soldCount).slice(0, 10);
  const newArrivals = [...MOCK_DATA.products].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);
  const bestSellers = [...MOCK_DATA.products].filter(p => p.isBestSeller).sort((a,b) => b.soldCount - a.soldCount).slice(0, 10);
  const discounted = MOCK_DATA.products.filter(p => p.discount >= 15).sort((a,b) => b.discount - a.discount).slice(0, 10);
  const recommended = [...MOCK_DATA.products].sort(() => Math.random() - 0.5).slice(0, 20);
  const electronicsProducts = MOCK_DATA.products.filter(p => p.category >= 11 && p.category <= 19).slice(0, 5);
  const fashionProducts = MOCK_DATA.products.filter(p => p.category >= 21 && p.category <= 26).slice(0, 5);

  app.innerHTML = `
    <div class="page-content">
      <!-- Hero Banner Slider -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-slider" id="heroSlider">
            ${MOCK_DATA.banners.map((banner, i) => `
              <div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image: url('${banner.img}');">
                <div class="hero-slide-overlay" style="background:${banner.gradient};"></div>
                <div class="hero-slide-content">
                  <span class="badge badge-accent ripple" style="margin-bottom:20px;font-size:12px;padding:6px 16px;">
                    <svg width="12" height="12" style="margin-right:4px;"><use href="#icon-fire"/></svg>
                    Cheklangan Vaqt Taklifi
                  </span>
                  <h1 style="font-size:clamp(28px,4vw,56px);font-weight:900;line-height:1.1;margin-bottom:16px;">${banner.title}</h1>
                  <p style="font-size:clamp(14px,2vw,18px);opacity:0.9;margin-bottom:32px;line-height:1.6;max-width:500px;">${banner.subtitle}</p>
                  <div style="display:flex;gap:16px;flex-wrap:wrap;">
                    <a href="/category/${banner.category}" data-link class="btn btn-accent btn-lg ripple" style="font-size:15px;padding:14px 32px;border-radius:var(--radius-xl);">${banner.btn} →</a>
                    <a href="/products" data-link class="btn btn-ghost ripple" style="color:white;border:2px solid rgba(255,255,255,0.4);font-size:15px;padding:14px 32px;border-radius:var(--radius-xl);">Barchasini Ko'rish</a>
                  </div>
                  <div style="display:flex;gap:32px;margin-top:40px;flex-wrap:wrap;">
                    <div style="text-align:center;color:rgba(255,255,255,0.9)">
                      <div style="font-size:28px;font-weight:900;font-family:var(--font-display)">2.4M+</div>
                      <div style="font-size:12px;opacity:0.7;margin-top:2px">Mahsulotlar</div>
                    </div>
                    <div style="text-align:center;color:rgba(255,255,255,0.9)">
                      <div style="font-size:28px;font-weight:900;font-family:var(--font-display)">12K+</div>
                      <div style="font-size:12px;opacity:0.7;margin-top:2px">Sotuvchilar</div>
                    </div>
                    <div style="text-align:center;color:rgba(255,255,255,0.9)">
                      <div style="font-size:28px;font-weight:900;font-family:var(--font-display)">150+</div>
                      <div style="font-size:12px;opacity:0.7;margin-top:2px">Davlatlar</div>
                    </div>
                    <div style="text-align:center;color:rgba(255,255,255,0.9)">
                      <div style="font-size:28px;font-weight:900;font-family:var(--font-display)">4.9★</div>
                      <div style="font-size:12px;opacity:0.7;margin-top:2px">Reyting</div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
            <button class="hero-arrow hero-arrow-prev" onclick="slideHero(-1)">${ICONS.chevronLeft}</button>
            <button class="hero-arrow hero-arrow-next" onclick="slideHero(1)">${ICONS.chevronRight}</button>
            <div class="hero-dots">
              ${MOCK_DATA.banners.map((_, i) => `
                <button class="hero-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Trust Strip -->
      <div class="trust-strip reveal">
        <div class="trust-item">
          <svg width="24" height="24" style="color:var(--primary-500);"><use href="#icon-truck-fast"/></svg>
          <div><div style="font-weight:700;font-size:13px;">Bepul Yuk</div><div style="font-size:11px;color:var(--gray-400);">50$ dan ortiq buyurtmalar uchun</div></div>
        </div>
        <div class="trust-item">
          <svg width="24" height="24" style="color:var(--success-500);"><use href="#icon-shield-check"/></svg>
          <div><div style="font-weight:700;font-size:13px;">Xaridor Himoyasi</div><div style="font-size:11px;color:var(--gray-400);">100% xavfsiz xarid</div></div>
        </div>
        <div class="trust-item">
          <svg width="24" height="24" style="color:var(--info-500);"><use href="#icon-refresh-cw"/></svg>
          <div><div style="font-weight:700;font-size:13px;">30-Kunlik Qaytarish</div><div style="font-size:11px;color:var(--gray-400);">Muammosiz qaytarish</div></div>
        </div>
        <div class="trust-item">
          <svg width="24" height="24" style="color:var(--warning-500);"><use href="#icon-headphones"/></svg>
          <div><div style="font-weight:700;font-size:13px;">24/7 Qollab-quvvatlash</div><div style="font-size:11px;color:var(--gray-400);">Doim sizga yordam berish uchun</div></div>
        </div>
        <div class="trust-item">
          <svg width="24" height="24" style="color:var(--accent-500);"><use href="#icon-credit-card"/></svg>
          <div><div style="font-weight:700;font-size:13px;">Xavfsiz To'lov</div><div style="font-size:11px;color:var(--gray-400);">256-bit SSL shifrlash</div></div>
        </div>
      </div>

      <!-- Featured Categories -->
      <section class="section reveal">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Kategoriya Bo'yicha Xarid Qiling</h2>
              <p style="color:var(--gray-500);margin-top:4px;font-size:14px;">2.4 million dan ortiq mahsulotlarni barcha kategoriyalar bo'yicha ko'ring</p>
            </div>
            <div class="section-divider"></div>
            <a href="/products" data-link class="section-action">Barcha Kategoriyalar ${ICONS.chevronRight}</a>
          </div>
          <div class="featured-cats">
            ${MOCK_DATA.categories.map(cat => `
              <a href="/category/${cat.slug}" data-link class="featured-cat-card ripple">
                <div class="cat-icon-wrap" style="background:${cat.color}18; border: 2px solid ${cat.color}22;">
                  ${getCatIcon(cat, 32)}
                </div>
                <span class="featured-cat-name">${cat.name}</span>
                <span style="font-size:11px;color:var(--gray-400);margin-top:2px;">${cat.children?.length || 0} kichik kategoriyalar</span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Brands Marquee -->
      <section class="section reveal" style="padding-top:0;padding-bottom:0;">
        <div class="container">
          <div class="brands-marquee-section">
            <div class="marquee-wrap">
              <div class="marquee-inner" style="display:flex;align-items:center;gap:64px;">
                ${[...MOCK_DATA.brands, ...MOCK_DATA.brands].map(brand => `
                  <div class="brand-marquee-item" title="${brand.name}">
                    <img src="${brand.logo}" alt="${brand.name}" loading="lazy">
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Flash Sale -->
      <section class="section reveal">
        <div class="container">
          <div class="flash-sale-section gradient-border">
            <div class="flash-sale-header">
              <div class="flash-sale-title">
                <svg width="32" height="32" style="color:var(--accent-500);"><use href="#icon-zap"/></svg>
                <div>
                  <h3 style="font-size:24px;margin:0;">Tezkor Sotuv</h3>
                  <p style="font-size:13px;opacity:0.8;margin-top:2px;">Muddati tugagandan sonra takliflar bekor bo'ladi!</p>
                </div>
                <div class="flash-sale-timer">
                  <div class="countdown-block"><div class="cd-val" id="timerH">05</div><div class="cd-label">Soat</div></div>
                  <span class="timer-sep">:</span>
                  <div class="countdown-block"><div class="cd-val" id="timerM">32</div><div class="cd-label">Daqiqa</div></div>
                  <span class="timer-sep">:</span>
                  <div class="countdown-block"><div class="cd-val" id="timerS">48</div><div class="cd-label">Soniya</div></div>
                </div>
              </div>
              <a href="/products?sale=true" data-link class="btn btn-secondary btn-sm ripple">Barchasini Ko'rish ${ICONS.chevronRight}</a>
            </div>
            <div class="flash-sale-grid">
              ${flashProducts.map(p => renderProductCard(p, true)).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Promo Banner Grid -->
      <section class="section reveal" style="padding-top:0;">
        <div class="container">
          <div class="banner-grid">
            <div class="banner-card ripple" onclick="router.navigate('/category/electronics')" style="background: linear-gradient(135deg,#7c3aed,#5b21b6);">
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;z-index:1;">
                <svg width="48" height="48" style="color:rgba(255,255,255,0.4);margin-bottom:12px;position:absolute;top:20px;right:20px;"><use href="#icon-smartphone"/></svg>
                <span style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.7);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Elektronika</span>
                <h3 style="color:white;font-size:22px;font-weight:800;margin:0 0 6px;">Texnika Festivali</h3>
                <p style="color:rgba(255,255,255,0.8);font-size:13px;margin:0 0 16px;">Gadjetlarda 60% gacha chegirma</p>
                <span style="color:white;font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px;">Hozir Xarid Qil ${ICONS.chevronRight}</span>
              </div>
            </div>
            <div class="banner-card ripple" onclick="router.navigate('/category/fashion')" style="background: linear-gradient(135deg,#ec4899,#8b5cf6);">
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;z-index:1;">
                <svg width="48" height="48" style="color:rgba(255,255,255,0.4);margin-bottom:12px;position:absolute;top:20px;right:20px;"><use href="#icon-shirt"/></svg>
                <span style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.7);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Kiyim</span>
                <h3 style="color:white;font-size:22px;font-weight:800;margin:0 0 6px;">Stil Haftas</h3>
                <p style="color:rgba(255,255,255,0.8);font-size:13px;margin:0 0 16px;">Premium brendlar chegirtmali</p>
                <span style="color:white;font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px;">Ko'ring ${ICONS.chevronRight}</span>
              </div>
            </div>
            <div class="banner-card ripple" onclick="router.navigate('/category/home-garden')" style="background: linear-gradient(135deg,#10b981,#0891b2);">
              <div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;z-index:1;">
                <svg width="48" height="48" style="color:rgba(255,255,255,0.4);margin-bottom:12px;position:absolute;top:20px;right:20px;"><use href="#icon-sofa"/></svg>
                <span style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.7);text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Uy va Bog'</span>
                <h3 style="color:white;font-size:22px;font-weight:800;margin:0 0 6px;">Orzu Qilingan Uy</h3>
                <p style="color:rgba(255,255,255,0.8);font-size:13px;margin:0 0 16px;">Mebel va qurilmalar sotuvlari</p>
                <span style="color:white;font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px;">Kashf Etish ${ICONS.chevronRight}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Popular Products Tabs -->
      <section class="section reveal">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
              <svg width="24" height="24" style="color:#ef4444;vertical-align:middle;margin-right:8px;"><use href="#icon-fire"/></svg>
              Mashhur Mahsulotlar
            </h2>
            <div class="section-divider"></div>
            <a href="/products?sort=popular" data-link class="section-action">Barchasini Ko'rish ${ICONS.chevronRight}</a>
          </div>
          <div class="tabs" style="margin-bottom:28px;" id="homeProductTabs">
            <button class="tab active" onclick="switchHomeTab('popular', this)">
              <svg width="14" height="14" style="margin-right:4px;"><use href="#icon-fire"/></svg>Mashhur
            </button>
            <button class="tab" onclick="switchHomeTab('new', this)">
              <svg width="14" height="14" style="margin-right:4px;"><use href="#icon-sparkles"/></svg>Yangi Kelganlar
            </button>
            <button class="tab" onclick="switchHomeTab('bestseller', this)">
              <svg width="14" height="14" style="margin-right:4px;"><use href="#icon-trending-up"/></svg>Eng Ko'p Sotilganlar
            </button>
            <button class="tab" onclick="switchHomeTab('deals', this)">
              <svg width="14" height="14" style="margin-right:4px;"><use href="#icon-tag"/></svg>Eng Yaxshi Takliflar
            </button>
          </div>
          <div id="homeProductGrid">
            <div class="product-grid product-grid-5">
              ${popularProducts.map(p => renderProductCard(p)).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Electronics Shop Section -->
      <section class="section reveal" style="background:var(--gray-50);margin:0;padding:60px 0;">
        <div class="container">
          <div style="display:grid;grid-template-columns:300px 1fr;gap:28px;align-items:start;">
            <div class="cat-promo-panel" style="background:linear-gradient(135deg,#7c3aed,#4c1d95);border-radius:var(--radius-2xl);padding:32px;color:white;height:100%;min-height:400px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden;">
              <div style="position:absolute;top:-20px;right:-20px;width:150px;height:150px;background:rgba(255,255,255,0.05);border-radius:50%;"></div>
              <div style="position:absolute;top:30px;right:10px;width:80px;height:80px;background:rgba(255,255,255,0.05);border-radius:50%;"></div>
              <svg width="64" height="64" style="color:rgba(255,255,255,0.3);margin-bottom:20px;"><use href="#icon-smartphone"/></svg>
              <h3 style="font-size:28px;font-weight:900;margin:0 0 12px;">Electronics</h3>
              <p style="font-size:14px;opacity:0.8;margin:0 0 24px;line-height:1.6;">Eng so'nggi gadjetlar, smartfonlar, noutbuklar va ko'proq qurilmalarni eng yaxshi brendlardan qimmatbaho narxlarda xarid qiling.</p>
              <a href="/category/electronics" data-link class="btn" style="background:white;color:var(--primary-600);font-weight:700;border-radius:var(--radius-xl);padding:12px 24px;font-size:14px;">Elektronikani Xarid Qil →</a>
              <div style="display:flex;gap:16px;margin-top:20px;flex-wrap:wrap;">
                <span style="font-size:12px;opacity:0.7;background:rgba(255,255,255,0.1);padding:4px 12px;border-radius:var(--radius-full);">Smartfonlar</span>
                <span style="font-size:12px;opacity:0.7;background:rgba(255,255,255,0.1);padding:4px 12px;border-radius:var(--radius-full);">Noutbuklar</span>
                <span style="font-size:12px;opacity:0.7;background:rgba(255,255,255,0.1);padding:4px 12px;border-radius:var(--radius-full);">O'yinlar</span>
              </div>
            </div>
            <div class="product-grid product-grid-4">
              ${electronicsProducts.map(p => renderProductCard(p)).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Biggest Discounts -->
      <section class="section reveal">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
              <svg width="24" height="24" style="color:var(--success-500);vertical-align:middle;margin-right:8px;"><use href="#icon-tag"/></svg>
              Eng Katta Chegirmalar
            </h2>
            <div class="section-divider"></div>
            <a href="/products?sort=popular" data-link class="section-action">Barchasini Ko'rish ${ICONS.chevronRight}</a>
          </div>
          <div class="product-grid product-grid-5">
            ${discounted.map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- Fashion Section -->
      <section class="section reveal" style="background:var(--gray-50);margin:0;padding:60px 0;">
        <div class="container">
          <div style="display:grid;grid-template-columns:1fr 300px;gap:28px;align-items:start;">
            <div class="product-grid product-grid-4">
              ${fashionProducts.map(p => renderProductCard(p)).join('')}
            </div>
            <div class="cat-promo-panel" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);border-radius:var(--radius-2xl);padding:32px;color:white;height:100%;min-height:400px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden;">
              <div style="position:absolute;top:-20px;left:-20px;width:150px;height:150px;background:rgba(255,255,255,0.05);border-radius:50%;"></div>
              <svg width="64" height="64" style="color:rgba(255,255,255,0.3);margin-bottom:20px;"><use href="#icon-shirt"/></svg>
              <h3 style="font-size:28px;font-weight:900;margin:0 0 12px;">Fashion</h3>
              <p style="font-size:14px;opacity:0.8;margin:0 0 24px;line-height:1.6;">Dunyo bo'ylab mashhur brendlardan so'nggi trendlarni kashf etinng. Erkaklar, ayollar, bolalar — barcha uslublar yopilgan.</p>
              <a href="/category/fashion" data-link class="btn" style="background:white;color:#8b5cf6;font-weight:700;border-radius:var(--radius-xl);padding:12px 24px;font-size:14px;">Kiyimni Xarid Qil →</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Best Sellers -->
      <section class="section reveal">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
              <svg width="24" height="24" style="color:var(--accent-500);vertical-align:middle;margin-right:8px;"><use href="#icon-trending-up"/></svg>
              Eng Ko'p Sotilganlar
            </h2>
            <div class="section-divider"></div>
            <a href="/products?sort=popular" data-link class="section-action">Barchasini Ko'rish ${ICONS.chevronRight}</a>
          </div>
          <div class="product-grid product-grid-5">
            ${bestSellers.map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- Stats Banner -->
      <section class="section reveal" style="background:linear-gradient(135deg,var(--primary-600),var(--primary-900));margin:0;padding:64px 0;">
        <div class="container">
          <div style="text-align:center;margin-bottom:48px;">
            <h2 style="color:white;font-size:36px;font-weight:900;margin-bottom:12px;">Nima Uchun Milyonlar Bozorni Tanlaydi</h2>
            <p style="color:rgba(255,255,255,0.7);font-size:16px;">The world's most trusted global marketplace</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:32px;">
            ${[
              { val:'2.4M+', label:'Joylashtirilgan Mahsulotlar', icon:'shopping-bag', desc:'Barcha kategoriyalar bo\'ylab' },
              { val:'12,450', label:'Tekshirilgan Sotuvchilar', icon:'shield-check', desc:'Global ishonchli do\'konlar' },
              { val:'150+', label:'Xizmat Ko\'rsatilgan Davlatlar', icon:'truck-fast', desc:'Dunyo bo\'ylab yetkazish' },
              { val:'4.9/5', label:'O\'rtacha Reyting', icon:'star-filled', desc:'48M+ sharhdan' },
            ].map(s => `
              <div style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);border-radius:var(--radius-2xl);padding:32px;text-align:center;backdrop-filter:blur(8px);">
                <svg width="40" height="40" style="color:var(--accent-400);margin-bottom:16px;"><use href="#icon-${s.icon}"/></svg>
                <div style="font-size:40px;font-weight:900;color:white;font-family:var(--font-display);line-height:1;">${s.val}</div>
                <div style="font-size:16px;font-weight:700;color:rgba(255,255,255,0.9);margin-top:8px;">${s.label}</div>
                <div style="font-size:13px;color:rgba(255,255,255,0.5);margin-top:4px;">${s.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Recommended For You -->
      <section class="section reveal">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
              <svg width="24" height="24" style="color:var(--primary-500);vertical-align:middle;margin-right:8px;"><use href="#icon-sparkles"/></svg>
              Sizga Tavsiya Etilgan
            </h2>
            <div class="section-divider"></div>
          </div>
          <div class="product-grid product-grid-5">
            ${recommended.map(p => renderProductCard(p)).join('')}
          </div>
          <div style="text-align:center;margin-top:48px;">
            <button class="btn btn-outline-primary btn-lg ripple" style="min-width:220px;border-radius:var(--radius-xl);" onclick="router.navigate('/products')">
              <svg width="18" height="18" style="margin-right:8px;"><use href="#icon-grid"/></svg>
              Barcha Mahsulotlar
            </button>
          </div>
        </div>
      </section>

      <!-- Newsletter Section -->
      <section class="section reveal" style="background:var(--gray-50);margin:0;padding:80px 0;">
        <div class="container">
          <div style="max-width:600px;margin:0 auto;text-align:center;">
            <div style="width:64px;height:64px;background:var(--primary-100);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
              <svg width="32" height="32" style="color:var(--primary-500);"><use href="#icon-bell"/></svg>
            </div>
            <h2 style="font-size:32px;font-weight:900;margin-bottom:12px;">Eksklyuziv Takliflarni Birinchi Bilib Oling</h2>
            <p style="color:var(--gray-500);font-size:16px;margin-bottom:32px;line-height:1.6;">Xabar jadvali uchun obuna bo'ling va tezkor sotuvlar, yangi mahsulotlar va eksklyuziv takliflar haqida birinchi bo'lib bilib oling. Spam yo'q.</p>
            <div style="display:flex;gap:12px;max-width:480px;margin:0 auto;">
              <input type="email" placeholder="Elektron pochta manzilingizni kiriting" style="flex:1;padding:14px 20px;border:2px solid var(--gray-200);border-radius:var(--radius-xl);font-size:15px;outline:none;font-family:var(--font-primary);transition:border-color 0.2s;" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'" id="newsletterEmail">
              <button class="btn btn-primary ripple" style="padding:14px 24px;border-radius:var(--radius-xl);white-space:nowrap;" onclick="subscribeNewsletter()">Obuna Bo'lish</button>
            </div>
            <p style="font-size:12px;color:var(--gray-400);margin-top:16px;">🔒 Spam yo'q. Istalgan vaqtda obunani bekor qiling. Obuna bo'lish orqali siz bizning <a href="#" style="color:var(--primary-500);">Maxfiylik Siyosatiga</a> rozi bo'lasiz.</p>
          </div>
        </div>
      </section>
    </div>
  `;

  // Home product tab data
  window._homeTabData = {
    popular: [...MOCK_DATA.products].sort((a,b) => b.soldCount - a.soldCount).slice(0, 10),
    new: [...MOCK_DATA.products].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10),
    bestseller: [...MOCK_DATA.products].filter(p => p.isBestSeller).sort((a,b) => b.soldCount - a.soldCount).slice(0, 10),
    deals: MOCK_DATA.products.filter(p => p.discount >= 10).sort((a,b) => b.discount - a.discount).slice(0, 10),
  };

  startHeroSlider();
  startFlashTimer();
  setTimeout(initReveal, 100);
}

function switchHomeTab(tab, btn) {
  document.querySelectorAll('#homeProductTabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const grid = document.getElementById('homeProductGrid');
  const products = window._homeTabData[tab] || [];
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(8px)';
  setTimeout(() => {
    grid.innerHTML = `<div class="product-grid product-grid-5">${products.map(p => renderProductCard(p)).join('')}</div>`;
    grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
    setTimeout(initReveal, 50);
  }, 200);
}

function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail')?.value;
  if (!email || !email.includes('@')) {
    showToast('Noto\'g\'ri pochta', 'Iltimos haqiqiy pochta manzilingizni kiriting', 'error');
    return;
  }
  showToast('Obuna bo\'ldingiz! 🎉', 'Xush kelibsiz! Siz eksklyuziv takliflarni bevosita inbox\'ingizga olib borasiz.', 'success');
  document.getElementById('newsletterEmail').value = '';
}

// Slider logic
function slideHero(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide]?.classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide]?.classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

function startHeroSlider() {
  currentSlide = 0;
  clearInterval(window.heroSliderInterval);
  window.heroSliderInterval = setInterval(() => slideHero(1), 6000);
}

function startFlashTimer() {
  let totalSeconds = 5 * 3600 + 32 * 60 + 48;
  clearInterval(window.flashTimerInterval);
  window.flashTimerInterval = setInterval(() => {
    if (totalSeconds <= 0) { clearInterval(window.flashTimerInterval); return; }
    totalSeconds--;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const hEl = document.getElementById('timerH');
    const mEl = document.getElementById('timerM');
    const sEl = document.getElementById('timerS');
    if (hEl) hEl.textContent = String(h).padStart(2, '0');
    if (mEl) mEl.textContent = String(m).padStart(2, '0');
    if (sEl) sEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// ========== PRODUCT LISTING PAGE ==========
let listingPage = 1;
let activeFilters = { priceMin: null, priceMax: null, rating: null, brands: [], inStock: false, discount: false };

function renderProductsPage(params = {}) {
  const app = document.getElementById('app');
  listingPage = 1;
  let products = [...MOCK_DATA.products];
  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get('q') || '';
  const sortBy = urlParams.get('sort') || 'popular';
  const discountFilter = urlParams.get('discount') === 'true';
  const saleFilter = urlParams.get('sale') === 'true';

  if (searchQuery) products = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || Object.values(p.specs || {}).some(v => String(v).toLowerCase().includes(searchQuery.toLowerCase())));
  if (discountFilter) products = products.filter(p => p.discount > 0);
  if (saleFilter) products = products.filter(p => p.isFlashSale);

  let activeCat = null;
  let activeCatName = '';
  if (params.slug) {
    activeCat = null;
    // Check both parent and child categories
    for (const cat of MOCK_DATA.categories) {
      if (cat.slug === params.slug) {
        activeCat = cat;
        activeCatName = cat.name;
        const catIds = [cat.id, ...(cat.children || []).map(c => c.id)];
        products = products.filter(p => catIds.includes(p.category));
        break;
      }
      const child = cat.children?.find(c => c.slug === params.slug);
      if (child) {
        activeCat = child;
        activeCatName = child.name;
        products = products.filter(p => p.category === child.id);
        break;
      }
    }
    if (!activeCat) activeCatName = params.slug.replace(/-/g, ' ');
  }

  const title = searchQuery ? `Qidiruv: "${searchQuery}"` : (activeCatName || 'Barcha Mahsulotlar');

  // Get available brands for this category
  const availableBrands = [...new Set(products.filter(p => p.brand).map(p => p.brand.name))].sort();
  const priceRange = { min: Math.min(...products.map(p => p.price)), max: Math.max(...products.map(p => p.price)) };

  // Apply local filters
  let filteredProducts = [...products];
  if (activeFilters.priceMin !== null) filteredProducts = filteredProducts.filter(p => p.price >= activeFilters.priceMin);
  if (activeFilters.priceMax !== null) filteredProducts = filteredProducts.filter(p => p.price <= activeFilters.priceMax);
  if (activeFilters.rating) filteredProducts = filteredProducts.filter(p => p.rating >= activeFilters.rating);
  if (activeFilters.brands.length > 0) filteredProducts = filteredProducts.filter(p => p.brand && activeFilters.brands.includes(p.brand.name));
  if (activeFilters.discount) filteredProducts = filteredProducts.filter(p => p.discount > 0);
  if (activeFilters.inStock) filteredProducts = filteredProducts.filter(p => p.inStock);

  // Sort
  switch(sortBy) {
    case 'newest': filteredProducts.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
    case 'price-low': filteredProducts.sort((a,b) => a.price - b.price); break;
    case 'price-high': filteredProducts.sort((a,b) => b.price - a.price); break;
    case 'rating': filteredProducts.sort((a,b) => b.rating - a.rating); break;
    case 'discount': filteredProducts.sort((a,b) => b.discount - a.discount); break;
    default: filteredProducts.sort((a,b) => b.soldCount - a.soldCount);
  }

  const perPage = 20;
  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const pageProducts = filteredProducts.slice((listingPage - 1) * perPage, listingPage * perPage);

  // Store for re-renders
  window._currentProducts = filteredProducts;
  window._currentSort = sortBy;
  window._currentTitle = title;
  window._baseProducts = products;
  window._availableBrands = availableBrands;
  window._priceRange = priceRange;

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs(activeCatName ? [{ name: activeCatName }] : searchQuery ? [{ name: `Qidiruv: "${searchQuery}"` }] : [{ name: 'Barcha Mahsulotlar' }])}

        <!-- Active Filters Bar -->
        <div id="activeFiltersBar"></div>

        <div class="listing-page">
          <!-- Sidebar Filters -->
          <aside class="filters-panel" id="filtersPanel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
              <h3 style="font-size:16px;font-weight:700;">Filtrlar</h3>
              <button class="btn btn-ghost btn-sm" onclick="resetAllFilters()" style="font-size:12px;color:var(--primary-500);">Barchasini tozalash</button>
            </div>

            <!-- Category Filter -->
            <div class="filter-section">
              <div class="filter-title">Kategoriyalar</div>
              <div class="filter-options">
                <label class="filter-option">
                  <input type="radio" name="catFilter" class="checkbox" ${!params.slug ? 'checked' : ''} onchange="router.navigate('/products')">
                  <span>Barcha Kategoriyalar</span>
                  <span class="filter-count">${MOCK_DATA.products.length}</span>
                </label>
                ${MOCK_DATA.categories.map(cat => `
                  <label class="filter-option">
                    <input type="radio" name="catFilter" class="checkbox" ${params.slug === cat.slug ? 'checked' : ''} onchange="router.navigate('/category/${cat.slug}')">
                    <span>${cat.name}</span>
                    <span class="filter-count">${MOCK_DATA.products.filter(p => { const ids=[cat.id,...(cat.children||[]).map(c=>c.id)]; return ids.includes(p.category); }).length}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <!-- Price Range -->
            <div class="filter-section">
              <div class="filter-title">Narx diapazoni</div>
              <div class="price-range-inputs">
                <input type="number" placeholder="Min $" id="priceMin" value="${activeFilters.priceMin || ''}" min="${priceRange.min}" max="${priceRange.max}">
                <input type="number" placeholder="Max $" id="priceMax" value="${activeFilters.priceMax || ''}" min="${priceRange.min}" max="${priceRange.max}">
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                ${[['$50 dan kam','','50'],['$50-$200','50','200'],['$200-$500','200','500'],['$500+','500','']].map(([label,min,max]) => `
                  <button class="btn btn-sm" style="font-size:11px;padding:4px 10px;border-radius:var(--radius-full);border:1px solid var(--gray-200);background:${activeFilters.priceMin==min&&activeFilters.priceMax==max?'var(--primary-500)':'var(--white)'};color:${activeFilters.priceMin==min&&activeFilters.priceMax==max?'white':'var(--gray-600)'};" onclick="setQuickPrice('${min}','${max}')">${label}</button>
                `).join('')}
              </div>
              <button class="btn btn-outline-primary btn-sm btn-full" style="margin-top:12px;border-radius:var(--radius-lg)" onclick="applyFilters()">Narxni Qo'llash</button>
            </div>

            <!-- Rating Filter -->
            <div class="filter-section">
              <div class="filter-title">Minimal Reyting</div>
              <div class="filter-options">
                ${[null, 4.5, 4, 3.5, 3].map(r => `
                  <label class="filter-option" onclick="setRatingFilter(${r})">
                    <input type="radio" name="ratingFilter" class="checkbox" ${activeFilters.rating === r ? 'checked' : ''}>
                    <span>
                      ${r ? `${generateStars(r)} <span style="font-size:12px;margin-left:4px;">${r}+ Yulduzlar</span>` : 'Barcha Reytinglar'}
                    </span>
                  </label>
                `).join('')}
              </div>
            </div>

            <!-- Brand Filter -->
            ${availableBrands.length > 0 ? `
              <div class="filter-section">
                <div class="filter-title">Brend</div>
                <div class="filter-options" style="max-height:220px;overflow-y:auto;">
                  ${availableBrands.slice(0, 15).map(brand => `
                    <label class="filter-option">
                      <input type="checkbox" class="checkbox" ${activeFilters.brands.includes(brand) ? 'checked' : ''} onchange="toggleBrandFilter('${brand}', this.checked)">
                      <span>${brand}</span>
                      <span class="filter-count">${products.filter(p => p.brand?.name === brand).length}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Special Filters -->
            <div class="filter-section">
              <div class="filter-title">Alohida</div>
              <div class="filter-options">
                <label class="filter-option">
                  <input type="checkbox" class="checkbox" ${activeFilters.discount ? 'checked' : ''} onchange="toggleSpecialFilter('discount', this.checked)">
                  <span>Sotuvda / Chegirtmali</span>
                </label>
                <label class="filter-option">
                  <input type="checkbox" class="checkbox" ${activeFilters.inStock ? 'checked' : ''} onchange="toggleSpecialFilter('inStock', this.checked)">
                  <span>Faqat Mavjud</span>
                </label>
              </div>
            </div>
          </aside>

          <!-- Main Content -->
          <div>
            <div class="listing-header">
              <div>
                <h1 style="font-size:20px;font-weight:800;">${title}</h1>
                <p style="font-size:13px;color:var(--gray-400);margin-top:2px;">${filteredProducts.length.toLocaleString()} mahsulot topildi</p>
              </div>
              <div class="listing-sort">
                <select class="select ripple" onchange="handleSort(this.value)" id="sortSelect">
                  <option value="popular" ${sortBy==='popular'?'selected':''}>Eng Mashhur</option>
                  <option value="newest" ${sortBy==='newest'?'selected':''}>Yangi Kelganlar</option>
                  <option value="price-low" ${sortBy==='price-low'?'selected':''}>Narx: Past dan Baland</option>
                  <option value="price-high" ${sortBy==='price-high'?'selected':''}>Narx: Baland dan Past</option>
                  <option value="rating" ${sortBy==='rating'?'selected':''}>Eng Yuqori Reyting</option>
                  <option value="discount" ${sortBy==='discount'?'selected':''}>Eng Katta Chegirma</option>
                </select>
                <div class="view-toggle">
                  <button class="view-btn active" id="gridViewBtn" onclick="setListingView('grid', this)" title="To'r ko'rinishi">${ICONS.grid}</button>
                  <button class="view-btn" id="listViewBtn" onclick="setListingView('list', this)" title="Ro'yxat ko'rinishi">${ICONS.list}</button>
                </div>
              </div>
            </div>

            <div id="productGrid">
              <div class="product-grid product-grid-4" id="productGridInner">
                ${pageProducts.length > 0
                  ? pageProducts.map(p => renderProductCard(p)).join('')
                  : renderEmptyState('<svg width="64" height="64"><use href="#icon-shopping-bag"/></svg>', 'Mahsulotlar topilmadi', 'Filtrlarni yoki qidiruv so\'rovini o\'zgartirib ko\'ring', 'Filtrlarni tozalash', '/products')
                }
              </div>
            </div>

            <div style="margin-top:48px;">
              ${renderPagination(listingPage, totalPages, 'handleListingPage')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(initReveal, 100);
}

function handleSort(value) {
  const url = new URL(window.location.href);
  url.searchParams.set('sort', value);
  history.pushState(null, null, url.toString());
  renderProductsPage({ slug: new URLSearchParams(window.location.search).get('category') || window._currentSlug });
}

function handleListingPage(page) {
  listingPage = page;
  const perPage = 20;
  const pageProducts = window._currentProducts.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(window._currentProducts.length / perPage);
  document.getElementById('productGridInner').innerHTML = pageProducts.map(p => renderProductCard(p)).join('');
  const pag = document.querySelector('.pagination');
  if (pag) {
    const wrapper = pag.closest('div[style*="margin-top:48px"]');
    if (wrapper) wrapper.innerHTML = renderPagination(page, totalPages, 'handleListingPage');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(initReveal, 100);
}

function applyFilters() {
  const minVal = document.getElementById('priceMin')?.value;
  const maxVal = document.getElementById('priceMax')?.value;
  activeFilters.priceMin = minVal ? Number(minVal) : null;
  activeFilters.priceMax = maxVal ? Number(maxVal) : null;
  renderProductsPage({ slug: window._currentSlug });
}

function resetAllFilters() {
  activeFilters = { priceMin: null, priceMax: null, rating: null, brands: [], inStock: false, discount: false };
  renderProductsPage({ slug: window._currentSlug });
}

function setRatingFilter(rating) {
  activeFilters.rating = rating;
  renderProductsPage({ slug: window._currentSlug });
}

function toggleBrandFilter(brand, checked) {
  if (checked) {
    if (!activeFilters.brands.includes(brand)) activeFilters.brands.push(brand);
  } else {
    activeFilters.brands = activeFilters.brands.filter(b => b !== brand);
  }
  renderProductsPage({ slug: window._currentSlug });
}

function toggleSpecialFilter(key, checked) {
  activeFilters[key] = checked;
  renderProductsPage({ slug: window._currentSlug });
}

function setQuickPrice(min, max) {
  activeFilters.priceMin = min ? Number(min) : null;
  activeFilters.priceMax = max ? Number(max) : null;
  renderProductsPage({ slug: window._currentSlug });
}

function setListingView(mode, btn) {
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const grid = document.getElementById('productGridInner');
  if (mode === 'list') {
    grid.classList.remove('product-grid-4', 'product-grid-5');
    grid.classList.add('product-grid-list');
  } else {
    grid.classList.remove('product-grid-list');
    grid.classList.add('product-grid-4');
  }
}

// Override renderProductsPage to store slug
const _origRenderProductsPage = renderProductsPage;
// Store slug for filter re-renders
function renderProductsPageWithSlug(params) {
  window._currentSlug = params?.slug;
  renderProductsPage(params);
}

// ========== PRODUCT DETAIL PAGE ==========
function renderProductDetailPage(params) {
  const app = document.getElementById('app');
  const product = MOCK_DATA.products.find(p => p.slug === params.slug);
  if (!product) { app.innerHTML = render404(); return; }

  recentViewActions.addViewed(product);
  const reviews = MOCK_DATA.reviews.filter(r => r.productId === product.id);
  const related = MOCK_DATA.products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : product.rating;
  const isWishlisted = wishlistActions.isWishlisted(product.id);

  // Rating distribution
  const ratingDist = [5, 4, 3, 2, 1].map(r => ({
    stars: r,
    count: reviews.filter(rv => rv.rating === r).length,
    pct: reviews.length ? Math.round((reviews.filter(rv => rv.rating === r).length / reviews.length) * 100) : 0
  }));

  app.innerHTML = `
    <div class="page-content">
      <div class="container">
        ${renderBreadcrumbs([
          { name: 'Mahsulotlar', url: '/products' },
          { name: product.name }
        ])}

        <div class="product-detail-page">
          <!-- Left: Gallery -->
          <div class="product-gallery reveal">
            <div class="gallery-main" id="galleryMain">
              <img src="${product.images[0]}" id="mainImage" alt="${product.name}" style="width:100%;height:100%;object-fit:contain;border-radius:var(--radius-xl);">
              ${product.discount > 0 ? `<div style="position:absolute;top:16px;left:16px;background:var(--danger-500);color:white;padding:6px 14px;border-radius:var(--radius-full);font-weight:800;font-size:14px;">-${product.discount}%</div>` : ''}
              ${product.isNew ? '<div style="position:absolute;top:16px;right:16px;background:var(--success-500);color:white;padding:6px 14px;border-radius:var(--radius-full);font-weight:800;font-size:12px;">YANGI</div>' : ''}
            </div>
            <div class="gallery-thumbnails" style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap;">
              ${product.images.map((img, i) => `
                <div class="gallery-thumb ${i===0?'active':''}" onclick="changeMainImage('${img}', this)">
                  <img src="${img}" alt="" loading="lazy">
                </div>
              `).join('')}
            </div>
            <!-- Share & Wishlist actions -->
            <div style="display:flex;gap:12px;margin-top:20px;">
              <button class="btn btn-ghost ripple" style="flex:1;border:1px solid var(--gray-200);border-radius:var(--radius-xl);gap:8px;" onclick="wishlistActions.toggleWishlist(MOCK_DATA.products.find(p=>p.id===${product.id}));router.navigate('/product/${product.slug}')">
                <svg width="18" height="18" style="color:${isWishlisted?'#ef4444':'currentColor'}"><use href="#icon-${isWishlisted?'heart-filled':'heart'}"/></svg>
                ${isWishlisted ? 'Yoqtirilgan' : 'Yoqtirilganlarga Qo\'shish'}
              </button>
              <button class="btn btn-ghost ripple" style="flex:1;border:1px solid var(--gray-200);border-radius:var(--radius-xl);gap:8px;" onclick="shareProduct('${product.name}')">
                <svg width="18" height="18"><use href="#icon-tag"/></svg>
                Ulashish
              </button>
            </div>
          </div>

          <!-- Right: Product Info -->
          <div class="product-info reveal">
            <!-- Seller info -->
            ${product.seller ? `
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;padding:12px 16px;background:var(--gray-50);border-radius:var(--radius-lg);">
                <div style="width:36px;height:36px;background:var(--primary-100);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:var(--primary-600);">${product.seller.name[0]}</div>
                <div style="flex:1;">
                  <div style="font-size:13px;font-weight:700;">${product.seller.name}</div>
                  <div style="font-size:11px;color:var(--gray-400);">${generateStars(product.seller.rating)} ${product.seller.rating} · ${product.seller.products.toLocaleString()} mahsulotlar</div>
                </div>
                ${product.seller.verified ? `<span style="background:var(--success-50);color:var(--success-600);font-size:11px;font-weight:700;padding:3px 8px;border-radius:var(--radius-full);">✓ Tasdiqlangan</span>` : ''}
              </div>
            ` : ''}

            <h1 style="font-size:26px;font-weight:900;color:var(--gray-900);line-height:1.3;margin-bottom:12px;">${product.name}</h1>

            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:20px;">
              <div style="display:flex;align-items:center;gap:8px;">
                ${generateStars(product.rating)}
                <span style="font-weight:700;font-size:15px;">${product.rating}</span>
                <a href="#tab-reviews" onclick="switchDeTab('reviews')" style="color:var(--gray-400);font-size:13px;text-decoration:none;">(${product.reviewCount.toLocaleString()} sharhlar)</a>
              </div>
              <span style="color:var(--gray-200);">|</span>
              <span style="color:var(--gray-500);font-size:13px;">${product.soldCount.toLocaleString()} sotildi</span>
              ${product.inStock ? '<span style="color:var(--success-500);font-size:13px;font-weight:600;">● Mavjud</span>' : '<span style="color:var(--danger-500);font-size:13px;font-weight:600;">● Sotib bo\'lingan</span>'}
            </div>

            <div style="padding:20px;background:var(--primary-50);border-radius:var(--radius-xl);margin-bottom:24px;">
              <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;">
                <span style="font-size:40px;font-weight:900;color:var(--primary-600);">${formatPrice(product.price)}</span>
                ${product.oldPrice ? `<span style="font-size:20px;text-decoration:line-through;color:var(--gray-400);">${formatPrice(product.oldPrice)}</span>` : ''}
                ${product.discount > 0 ? `<span style="background:var(--danger-500);color:white;padding:4px 12px;border-radius:var(--radius-full);font-weight:800;font-size:14px;">-${product.discount}%</span>` : ''}
              </div>
              ${product.oldPrice ? `<div style="font-size:13px;color:var(--success-600);font-weight:600;margin-top:6px;">Siz tejaysiz: ${formatPrice(product.oldPrice - product.price)}</div>` : ''}
              ${product.installment ? `
                <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--primary-100);">
                  <svg width="16" height="16" style="color:var(--primary-500);"><use href="#icon-clock"/></svg>
                  <span style="font-size:13px;font-weight:600;color:var(--primary-600);">Yoki 0% ustama bilan ${product.installment} dan to'lang</span>
                </div>
              ` : ''}
            </div>

            <!-- Colors -->
            ${product.colors.length > 0 ? `
              <div style="margin-bottom:24px;">
                <div style="font-size:14px;font-weight:700;margin-bottom:12px;">Rang: <span id="selectedColor" style="font-weight:400;color:var(--gray-500);">${product.colors[0]}</span></div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  ${product.colors.map((color, i) => `
                    <button class="color-btn ${i===0?'active':''}" onclick="selectColor('${color}', this)" style="background:${color};width:36px;height:36px;border-radius:50%;border:3px solid ${i===0?'var(--primary-500)':'transparent'};cursor:pointer;transition:all 0.2s;box-shadow:0 2px 8px rgba(0,0,0,0.15);" title="${color}"></button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Sizes -->
            ${product.sizes.length > 0 ? `
              <div style="margin-bottom:24px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                  <span style="font-size:14px;font-weight:700;">O'lcham: <span id="selectedSize" style="font-weight:400;color:var(--gray-500);">O'lcham tanlang</span></span>
                  <button class="btn btn-ghost btn-sm" style="font-size:11px;color:var(--primary-500);padding:0;" onclick="showToast('O\\'lchamlar qo\\'llanmasi','Iltimos, aniq o\\'lchamlar uchun bizning o\\'lchamlar jadvalimizga qarang','info')">O'lchamlar qo'llanmasi →</button>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${product.sizes.map(size => `
                    <button class="size-btn" onclick="selectSize('${size}', this)" style="padding:8px 16px;border:2px solid var(--gray-200);border-radius:var(--radius-lg);font-size:13px;font-weight:600;cursor:pointer;background:white;transition:all 0.2s;">${size}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Quantity -->
            <div style="margin-bottom:28px;">
              <div style="font-size:14px;font-weight:700;margin-bottom:12px;">Miqdori</div>
              <div style="display:flex;align-items:center;gap:16px;">
                <div class="qty-selector">
                  <button class="qty-btn" onclick="changeQty(-1)">−</button>
                  <input type="number" class="qty-value" id="productQty" value="1" min="1" max="${product.stockCount}" readonly>
                  <button class="qty-btn" onclick="changeQty(1)">+</button>
                </div>
                <span style="font-size:13px;color:var(--gray-400);">${product.stockCount} mavjud</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="display:flex;gap:12px;margin-bottom:28px;">
              <button class="btn btn-primary btn-lg ripple" style="flex:1;border-radius:var(--radius-xl);font-size:15px;" onclick="addProductToCart(${product.id})">
                <svg width="20" height="20" style="margin-right:8px;"><use href="#icon-shopping-bag"/></svg>
                Savat'ga Qo'shish
              </button>
              <button class="btn btn-accent btn-lg ripple" style="flex:1;border-radius:var(--radius-xl);font-size:15px;" onclick="buyNow(${product.id})">
                <svg width="20" height="20" style="margin-right:8px;"><use href="#icon-zap"/></svg>
                Xozir Sotib Ol
              </button>
            </div>

            <!-- Delivery Info -->
            <div style="border:1px solid var(--gray-100);border-radius:var(--radius-xl);overflow:hidden;margin-bottom:24px;">
              <div style="padding:16px 20px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--gray-100);">
                <svg width="20" height="20" style="color:var(--primary-500);flex-shrink:0;"><use href="#icon-truck-fast"/></svg>
                <div>
                  <div style="font-size:13px;font-weight:700;">Bepul Yuk</div>
                  <div style="font-size:12px;color:var(--gray-400);">Taxminiy yetkazish: 2-5 ish kunlari</div>
                </div>
              </div>
              <div style="padding:16px 20px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--gray-100);">
                <svg width="20" height="20" style="color:var(--success-500);flex-shrink:0;"><use href="#icon-refresh-cw"/></svg>
                <div>
                  <div style="font-size:13px;font-weight:700;">30-Kunlik Bepul Qaytarish</div>
                  <div style="font-size:12px;color:var(--gray-400);">Agar mamnun bo'lmasangiz, to'liq qaytarish</div>
                </div>
              </div>
              <div style="padding:16px 20px;display:flex;align-items:center;gap:12px;">
                <svg width="20" height="20" style="color:var(--warning-500);flex-shrink:0;"><use href="#icon-shield-check"/></svg>
                <div>
                  <div style="font-size:13px;font-weight:700;">Xaridor Himoyasi</div>
                  <div style="font-size:12px;color:var(--gray-400);">100% xarid himoyasi kafolatli</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Product Tabs -->
        <div class="product-tabs reveal" style="margin-top:48px;">
          <div class="tabs" style="border-bottom:2px solid var(--gray-100);">
            <button class="tab active" id="tbtndesc" onclick="switchDeTab('desc')">Tavsifi</button>
            <button class="tab" id="tbtnspecs" onclick="switchDeTab('specs')">
              Texnik Xususiyatlari <span style="background:var(--gray-100);color:var(--gray-500);font-size:11px;padding:2px 8px;border-radius:var(--radius-full);margin-left:4px;">${Object.keys(product.specs).length}</span>
            </button>
            <button class="tab" id="tbtnreviews" onclick="switchDeTab('reviews')">
              Sharhlar <span style="background:var(--primary-100);color:var(--primary-600);font-size:11px;padding:2px 8px;border-radius:var(--radius-full);margin-left:4px;">${reviews.length}</span>
            </button>
          </div>

          <div id="tab-desc" class="tab-content active">
            <div style="padding:40px;line-height:2;font-size:15px;color:var(--gray-700);">
              <p style="margin-bottom:20px;">${product.description}</p>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:32px;">
                ${[
                  ['Yuqori Sifatli', 'Uzoq vaqt davomida chidamlilikni ta\'minlaydigan eng yaxshi materiyallar bilan qurilgan.'],
                  ['Ustoz Qo\'lida', 'Sohada etakchi muhandislar va dizaynerlar tomonidan aniq ishlab chiqilgan.'],
                  ['Kafolat Mavjud', 'To\'liq ishonch uchun ashyoning to\'liq ishlab chiqaruvchining kafolati.'],
                  ['Dunyo Bo\'ylab Sertifikatlangan', 'Xalqaro xavfsizlik va sifat standartlariga javob beradi.'],
                ].map(([title, desc]) => `
                  <div style="padding:20px;background:var(--gray-50);border-radius:var(--radius-xl);border-left:4px solid var(--primary-500);">
                    <div style="font-weight:700;margin-bottom:6px;">${title}</div>
                    <div style="font-size:13px;color:var(--gray-500);line-height:1.6;">${desc}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div id="tab-specs" class="tab-content">
            <div style="padding:40px;">
              <table class="data-table" style="width:100%;border-collapse:collapse;">
                <thead><tr style="background:var(--gray-50);"><th style="padding:12px 16px;text-align:left;font-size:13px;color:var(--gray-500);font-weight:600;">Tekshiruv</th><th style="padding:12px 16px;text-align:left;font-size:13px;color:var(--gray-500);font-weight:600;">Ma'lumotlar</th></tr></thead>
                <tbody>
                  ${Object.entries(product.specs).map(([k,v], i) => `
                    <tr style="background:${i%2===0?'white':'var(--gray-50)'}">
                      <td style="padding:14px 16px;font-size:14px;color:var(--gray-600);font-weight:500;width:40%;">${k}</td>
                      <td style="padding:14px 16px;font-size:14px;font-weight:600;color:var(--gray-900);">${v}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div id="tab-reviews" class="tab-content">
            <div style="padding:40px;">
              <!-- Rating Summary -->
              <div style="display:grid;grid-template-columns:180px 1fr;gap:40px;margin-bottom:48px;padding-bottom:40px;border-bottom:1px solid var(--gray-100);">
                <div style="text-align:center;">
                  <div style="font-size:72px;font-weight:900;color:var(--gray-900);line-height:1;">${avgRating}</div>
                  <div style="margin:8px 0;">${generateStars(Number(avgRating))}</div>
                  <div style="font-size:13px;color:var(--gray-400);">${reviews.length} tasdiqlangan sharhlar</div>
                </div>
                <div>
                  ${ratingDist.map(rd => `
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
                      <span style="font-size:13px;color:var(--gray-600);width:40px;text-align:right;">${rd.stars} ★</span>
                      <div style="flex:1;height:8px;background:var(--gray-100);border-radius:var(--radius-full);overflow:hidden;">
                        <div style="height:100%;width:${rd.pct}%;background:${rd.stars>=4?'var(--success-500)':rd.stars===3?'var(--warning-500)':'var(--danger-500)'};border-radius:var(--radius-full);transition:width 0.8s ease;"></div>
                      </div>
                      <span style="font-size:13px;color:var(--gray-400);width:30px;">${rd.count}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Individual Reviews -->
              <div style="display:flex;flex-direction:column;gap:32px;">
                ${reviews.map(r => `
                  <div style="padding-bottom:32px;border-bottom:1px solid var(--gray-100);">
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                      <img src="${r.avatar}" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover;" onerror="this.style.display='none'">
                      <div style="flex:1;">
                        <div style="font-weight:700;font-size:14px;">${r.author}${r.verified?'<span style="color:var(--success-500);font-size:11px;margin-left:8px;">✓ Tasdiqlangan xarid</span>':''}</div>
                        <div style="font-size:12px;color:var(--gray-400);">${r.date}</div>
                      </div>
                      <div>${generateStars(r.rating)}</div>
                    </div>
                    <p style="color:var(--gray-700);font-size:14px;line-height:1.7;margin-bottom:12px;">${r.text}</p>
                    <button style="font-size:12px;color:var(--gray-400);background:none;border:none;cursor:pointer;padding:0;" onclick="markHelpful(this, ${r.id})">
                      👍 Foydali (${r.helpful})
                    </button>
                  </div>
                `).join('')}
              </div>

              <!-- Write a Review -->
              <div style="margin-top:48px;padding:32px;background:var(--gray-50);border-radius:var(--radius-2xl);">
                <h3 style="font-size:18px;font-weight:800;margin-bottom:20px;">Sharh yozish</h3>
                <div style="margin-bottom:16px;">
                  <div style="font-size:13px;font-weight:600;margin-bottom:8px;">Sizning bahoingiz</div>
                  <div id="reviewStarInput" style="display:flex;gap:6px;cursor:pointer;">
                    ${[1,2,3,4,5].map(s=>`<svg width="28" height="28" style="color:var(--gray-200);transition:color 0.1s;" onclick="setReviewStar(${s})" onmouseenter="hoverReviewStar(${s})" onmouseleave="resetReviewStars()"><use href="#icon-star-filled"/></svg>`).join('')}
                  </div>
                </div>
                <textarea placeholder="Ushbu mahsulot haqidagi fikringizni ulashing..." style="width:100%;padding:16px;border:2px solid var(--gray-200);border-radius:var(--radius-xl);font-size:14px;font-family:var(--font-primary);resize:vertical;min-height:120px;margin-bottom:16px;transition:border-color 0.2s;outline:none;box-sizing:border-box;" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'" id="reviewText"></textarea>
                <button class="btn btn-primary ripple" style="border-radius:var(--radius-xl);" onclick="submitReview(${product.id})">Sharh yuborish</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        ${related.length > 0 ? `
          <section class="section reveal">
            <div class="section-header">
              <h2 class="section-title">O'xshash mahsulotlar</h2>
              <div class="section-divider"></div>
              <a href="/category/${MOCK_DATA.categories.find(c=>c.id===product.category||c.children?.some(ch=>ch.id===product.category))?.slug||''}" data-link class="section-action">Barchasini Ko'rish ${ICONS.chevronRight}</a>
            </div>
            <div class="product-grid product-grid-5">
              ${related.map(p => renderProductCard(p)).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Recently Viewed -->
        ${store.getState().recentlyViewed.filter(p=>p.id!==product.id).length > 0 ? `
          <section class="section reveal" style="padding-top:0;">
            <div class="section-header">
              <h2 class="section-title">
                <svg width="20" height="20" style="vertical-align:middle;margin-right:8px;color:var(--gray-400);"><use href="#icon-clock"/></svg>
                Recently Viewed
              </h2>
              <div class="section-divider"></div>
            </div>
            <div class="product-grid product-grid-5">
              ${store.getState().recentlyViewed.filter(p=>p.id!==product.id).slice(0,5).map(p => renderProductCard(p)).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    </div>
  `;
}

function switchDeTab(id) {
  document.querySelectorAll('.product-tabs .tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const tabEl = document.getElementById(`tbtn${id}`);
  if (tabEl) tabEl.classList.add('active');
  const contentEl = document.getElementById(`tab-${id}`);
  if (contentEl) contentEl.classList.add('active');
}

function changeMainImage(src, thumb) {
  const img = document.getElementById('mainImage');
  if (img) { img.style.opacity='0'; setTimeout(()=>{ img.src=src; img.style.opacity='1'; }, 200); img.style.transition='opacity 0.2s'; }
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  if (thumb) thumb.classList.add('active');
}

function selectColor(color, btn) {
  document.querySelectorAll('.color-btn').forEach(b => b.style.border='3px solid transparent');
  btn.style.border='3px solid var(--primary-500)';
  const el = document.getElementById('selectedColor');
  if (el) el.textContent = color;
}

function selectSize(size, btn) {
  document.querySelectorAll('.size-btn').forEach(b => { b.style.borderColor='var(--gray-200)'; b.style.background='white'; b.style.color='var(--gray-900)'; });
  btn.style.borderColor='var(--primary-500)';
  btn.style.background='var(--primary-50)';
  btn.style.color='var(--primary-600)';
  const el = document.getElementById('selectedSize');
  if (el) el.textContent = size;
}

function changeQty(delta) {
  const input = document.getElementById('productQty');
  if (!input) return;
  const val = Math.max(1, Math.min(parseInt(input.max)||999, parseInt(input.value) + delta));
  input.value = val;
}

function addProductToCart(productId) {
  const product = MOCK_DATA.products.find(p => p.id === productId);
  if (!product) return;
  const qty = parseInt(document.getElementById('productQty')?.value || 1);
  const color = document.getElementById('selectedColor')?.textContent || null;
  const size = document.getElementById('selectedSize')?.textContent || null;
  cartActions.addToCart(product, qty, color !== 'Select color' ? color : null, size !== 'Select size' ? size : null);
  router.updateBadges();
}

function buyNow(productId) {
  addProductToCart(productId);
  router.navigate('/checkout');
}

function removeCartItem(productId, color, size) {
  cartActions.removeFromCart(productId, color === 'null' ? null : color, size === 'null' ? null : size);
  renderCartPage();
}

function updateCartQty(productId, color, size, qty) {
  cartActions.updateQty(productId, color === 'null' ? null : color, size === 'null' ? null : size, qty);
  if (qty < 1) {
    cartActions.removeFromCart(productId, color === 'null' ? null : color, size === 'null' ? null : size);
  }
  renderCartPage();
}

// ========== LOGIN PAGE ==========
function renderLoginPage() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="auth-page">
      <style>
        .auth-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--primary-50) 0%, var(--accent-50) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }
        
        .auth-page::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }
        
        .auth-page::after {
          content: '';
          position: absolute;
          bottom: -30%;
          left: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          animation: float 8s ease-in-out infinite 1s;
        }
        
        .auth-container {
          position: relative;
          z-index: 10;
          max-width: 550px;
          width: 100%;
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .auth-logo {
          font-size: 48px;
          font-weight: 900;
          font-family: var(--font-display);
          margin-bottom: 16px;
          background: linear-gradient(135deg, var(--primary-500), var(--accent-400));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .auth-title {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 8px;
          color: var(--gray-900);
        }
        
        .auth-subtitle {
          font-size: 14px;
          color: var(--gray-500);
          margin-bottom: 8px;
        }
        
        .auth-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%);
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 255, 255, 0.5);
          border-radius: var(--radius-2xl);
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
          animation: slideUp 0.6s ease-out;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--gray-700);
          margin-bottom: 8px;
        }
        
        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-lg);
          font-size: 14px;
          font-family: var(--font-body);
          transition: all 0.3s ease;
          background: white;
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
          background: white;
        }
        
        .form-input::placeholder {
          color: var(--gray-400);
        }
        
        .auth-submit {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 24px;
        }
        
        .auth-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(124, 58, 237, 0.3);
        }
        
        .auth-divider {
          display: flex;
          align-items: center;
          margin: 24px 0;
          color: var(--gray-300);
        }
        
        .auth-divider::before,
        .auth-divider::after {
          content: '';
          flex: 1;
          height: 2px;
          background: var(--gray-200);
        }
        
        .auth-divider span {
          padding: 0 12px;
          font-size: 13px;
          color: var(--gray-400);
        }
        
        .social-login {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 20px;
        }
        
        .social-btn {
          padding: 12px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-lg);
          background: white;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .social-btn:hover {
          border-color: var(--primary-400);
          background: var(--primary-50);
        }
        
        .auth-footer {
          text-align: center;
          margin-top: 24px;
          font-size: 14px;
          color: var(--gray-600);
        }
        
        .auth-footer a {
          color: var(--primary-500);
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }
        
        .auth-footer a:hover {
          color: var(--primary-600);
        }
        
        .tab-switch {
          display: flex;
          gap: 0;
          margin-bottom: 24px;
          background: var(--gray-100);
          border-radius: var(--radius-lg);
          padding: 4px;
        }
        
        .tab-btn {
          flex: 1;
          padding: 10px;
          border: none;
          background: transparent;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 600;
          color: var(--gray-500);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .tab-btn.active {
          background: white;
          color: var(--primary-600);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        
        .tab-content {
          display: none;
        }
        
        .tab-content.active {
          display: block;
          animation: slideUp 0.3s ease-out;
        }
        
        .checkbox-group {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--gray-600);
          margin-bottom: 20px;
        }
        
        .checkbox-group input[type="checkbox"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
          accent-color: var(--primary-500);
        }
      </style>
      
      <div class="auth-container">
        <div class="auth-header">
          <div class="auth-logo">SavdoUz</div>
          <div class="auth-title">Kirish</div>
          <div class="auth-subtitle">O'zbekistonda eng ishonchli bozor</div>
        </div>
        
        <div class="auth-card">
          <div class="tab-switch">
            <button class="tab-btn active" onclick="switchAuthTab('login')">Kirish</button>
            <button class="tab-btn" onclick="switchAuthTab('register')">Ro'yxatdan O'tish</button>
          </div>
          
          <!-- LOGIN TAB -->
          <div class="tab-content active" id="login-tab">
            <div class="social-login">
              <button class="social-btn">
                <svg width="18" height="18"><use href="#icon-mail"/></svg>
                Google
              </button>
              <button class="social-btn">
                <svg width="18" height="18"><use href="#icon-facebook"/></svg>
                Facebook
              </button>
            </div>
            
            <div class="auth-divider"><span>Yoki Email bilan</span></div>
            
            <form id="loginForm" onsubmit="handleLogin(event)">
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" placeholder="sizning@email.com" required id="loginEmail">
              </div>
              <div class="form-group">
                <label class="form-label">Parol</label>
                <input type="password" class="form-input" placeholder="Paroli kiriting" required id="loginPassword">
              </div>
              
              <div class="checkbox-group">
                <input type="checkbox" id="rememberMe">
                <label for="rememberMe" style="cursor: pointer; margin: 0;">Meni eslab qol</label>
              </div>
              
              <button type="submit" class="auth-submit">
                <svg width="18" height="18" style="margin-right: 8px;"><use href="#icon-arrow-right"/></svg>
                Kirish
              </button>
            </form>
            
            <div class="auth-footer">
              Parolingizni unutdingizmi? <a href="#" onclick="alert('Parol tiklanish')">Qayta shakllandir</a>
            </div>
          </div>
          
          <!-- REGISTER TAB -->
          <div class="tab-content" id="register-tab">
            <form id="registerForm" onsubmit="handleRegister(event)">
              <div class="form-group">
                <label class="form-label">To'liq Ismi</label>
                <input type="text" class="form-input" placeholder="Ismingiz" required id="registerName">
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" placeholder="sizning@email.com" required id="registerEmail">
              </div>
              <div class="form-group">
                <label class="form-label">Telefon raqami</label>
                <input type="tel" class="form-input" placeholder="+998 90 123 45 67" required id="registerPhone">
              </div>
              <div class="form-group">
                <label class="form-label">Parol</label>
                <input type="password" class="form-input" placeholder="Kuchli parol" required id="registerPassword">
              </div>
              <div class="form-group">
                <label class="form-label">Parolni Tasdiqlang</label>
                <input type="password" class="form-input" placeholder="Parolni qayta kiriting" required id="registerPasswordConfirm">
              </div>
              
              <div class="checkbox-group">
                <input type="checkbox" required id="agreeTerms">
                <label for="agreeTerms" style="cursor: pointer; margin: 0;">Shartlar va ehtiyotlikni qabul qilaman</label>
              </div>
              
              <button type="submit" class="auth-submit">
                <svg width="18" height="18" style="margin-right: 8px;"><use href="#icon-check"/></svg>
                Ro'yxatdan O'tish
              </button>
            </form>
            
            <div class="auth-footer" style="margin-top: 24px;">
              Hali akkauntim bor! <a href="#" onclick="switchAuthTab('login')">Kirinchki</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ========== REGISTER PAGE (Alias) ==========
function renderRegisterPage() {
  const app = document.getElementById('app');
  renderLoginPage();
  setTimeout(() => {
    switchAuthTab('register');
  }, 100);
}

// Helper functions for auth pages
function switchAuthTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  if (tab === 'login') {
    document.querySelector('.tab-btn:first-child').classList.add('active');
    document.getElementById('login-tab').classList.add('active');
  } else {
    document.querySelector('.tab-btn:last-child').classList.add('active');
    document.getElementById('register-tab').classList.add('active');
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  const user = MOCK_DATA.users.find(u => u.email === email);
  if (user && password) {
    store.setState({ user });
    showToast('Xush Kelibsiz!', `${user.name} sifatida kiringiz`, 'success');
    router.updateBadges();
    setTimeout(() => router.navigate('/'), 1000);
  } else {
    showToast('Xato', 'Email yoki parol noto\'g\'ri', 'error');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const phone = document.getElementById('registerPhone').value;
  const password = document.getElementById('registerPassword').value;
  const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
  
  if (password !== passwordConfirm) {
    showToast('Xato', 'Parollar mos kelmaydi', 'error');
    return;
  }
  
  const newUser = {
    id: MOCK_DATA.users.length + 1,
    name,
    email,
    phone,
    role: 'customer',
    avatar: null
  };
  
  MOCK_DATA.users.push(newUser);
  store.setState({ user: newUser });
  showToast('Ro\'yxat Muvaffaqiyatli!', 'Akkaunt yaratildi, kirish amalga oshirildi', 'success');
  router.updateBadges();
  setTimeout(() => router.navigate('/'), 1000);
}

function selectAddress(el) {
  document.querySelectorAll('.address-card').forEach(a => a.classList.remove('selected'));
  el.classList.add('selected');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  document.querySelectorAll('.payment-method [style*="border-radius:50%"]').forEach(radio => {
    radio.style.border = '2px solid var(--gray-200)';
    radio.innerHTML = '';
  });
  const radio = el.querySelector('[style*="border-radius:50%"]');
  if (radio) {
    radio.style.border = '2px solid var(--primary-500)';
    radio.innerHTML = '<div style="position:absolute;inset:3px;background:var(--primary-500);border-radius:50%;"></div>';
  }
}

function placeOrder() {
  const user = store.getState().user;
  if (!user) { showToast('Login Required', 'Please login to place an order', 'warning'); router.navigate('/login'); return; }
  cartActions.clearCart();
  router.updateBadges();
  document.getElementById('app').innerHTML = `
    <div class="page-content">
      <div class="container" style="min-height:60vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:60px 20px;">
        <div>
          <div style="width:100px;height:100px;background:var(--success-50);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
            <svg width="52" height="52" style="color:var(--success-500);"><use href="#icon-shield-check"/></svg>
          </div>
          <h1 style="font-size:36px;font-weight:900;color:var(--gray-900);margin-bottom:12px;">Order Placed! 🎉</h1>
          <p style="color:var(--gray-500);font-size:16px;margin-bottom:8px;">Bozorda xarid qilganingiz uchun rahmat!</p>
          <p style="color:var(--gray-400);font-size:14px;margin-bottom:32px;">Your order confirmation has been sent to your email. Estimated delivery: 2-5 business days.</p>
          <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
            <a href="/orders" data-link class="btn btn-primary btn-lg ripple" style="border-radius:var(--radius-xl);">Track My Order</a>
            <a href="/" data-link class="btn btn-outline-primary btn-lg ripple" style="border-radius:var(--radius-xl);">Continue Shopping</a>
          </div>
        </div>

        <!-- Related Products Section -->
        <section class="section reveal" style="margin-top:64px; border-top: 1px solid var(--gray-100); padding-top:48px;">
          <div class="container">
            <div class="section-header" style="margin-bottom:32px;">
              <div>
                <h2 class="section-title">Customers Also Viewed</h2>
                <p style="color:var(--gray-500);margin-top:4px;font-size:14px;">Products you might like in the same category</p>
              </div>
              <a href="/category/${MOCK_DATA.categories.find(c => c.id === product.category)?.slug || 'all'}" data-link class="section-action">Barchasini Ko'rish ${ICONS.chevronRight}</a>
            </div>
            <div class="product-grid product-grid-5">
              ${related.map(p => renderProductCard(p)).join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

let _reviewStar = 0;
function setReviewStar(n) {
  _reviewStar = n;
  updateReviewStars(n);
}
function hoverReviewStar(n) { updateReviewStars(n); }
function resetReviewStars() { updateReviewStars(_reviewStar); }
function updateReviewStars(n) {
  const stars = document.querySelectorAll('#reviewStarInput svg');
  stars.forEach((s, i) => { s.style.color = i < n ? '#fbbf24' : 'var(--gray-200)'; });
}
function submitReview(productId) {
  const text = document.getElementById('reviewText')?.value;
  if (!_reviewStar) { showToast('Rating Required', 'Please select a star rating', 'warning'); return; }
  if (!text?.trim()) { showToast('Review Required', 'Please write your review', 'warning'); return; }
  showToast('Review Submitted!', 'Thank you for your feedback. It will be published shortly.', 'success');
  _reviewStar = 0;
  document.getElementById('reviewText').value = '';
}
function markHelpful(btn, reviewId) {
  btn.innerHTML = '👍 Helpful (marked)';
  btn.disabled = true;
  btn.style.color = 'var(--success-500)';
}
function shareProduct(name) {
  if (navigator.share) {
    navigator.share({ title: name, url: window.location.href });
  } else {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link Copied!', 'Product link copied to clipboard', 'success');
  }
}
