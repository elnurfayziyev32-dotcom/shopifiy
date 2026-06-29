// ============================================
// BOZOR — ADMIN & SELLER DASHBOARD PAGES
// Full analytics, inventory, orders management
// ============================================

// ========== SHARED SIDEBAR RENDERER ==========
function renderSidebarItem(icon, label, href, active) {
  return `
    <a href="${href}" data-link class="admin-nav-item ${active ? 'active' : ''} ripple">
      <svg width="18" height="18"><use href="#icon-${icon}"/></svg>
      <span>${label}</span>
    </a>
  `;
}

// ========== ADMIN PANEL ==========
function renderAdminPage(section = 'dashboard') {
  const app = document.getElementById('app');
  const stats = MOCK_DATA.adminStats;
  const user = store.getState().user;

  const navItems = [
    ['zap', 'Bosh Sahifasi', '/admin/dashboard'],
    ['shopping-bag', 'Buyurtmalar', '/admin/orders'],
    ['package', 'Mahsulotlar', '/admin/products'],
    ['users', 'Foydalanuvchilar', '/admin/users'],
    ['store', 'Sotuvchilar', '/admin/sellers'],
    ['bar-chart', 'Tahlillar', '/admin/analytics'],
    ['tag', 'Kuponlar', '/admin/coupons'],
    ['settings', 'Sozlamalar', '/admin/settings'],
  ];

  app.innerHTML = `
    <div style="display:grid;grid-template-columns:260px 1fr;min-height:100vh;">
      <!-- Sidebar -->
      <aside style="background:#0f172a;color:white;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto;">
        <!-- Logo -->
        <div style="padding:28px 24px;border-bottom:1px solid rgba(255,255,255,0.07);">
          <a href="/" data-link class="logo">
            <div class="logo-icon" style="background:linear-gradient(135deg,var(--primary-500),var(--primary-700));width:36px;height:36px;font-size:16px;">S</div>
            <div>
              <div style="font-size:15px;font-weight:800;color:white;font-family:var(--font-display);">SavdoUz</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.4);letter-spacing:0.1em;text-transform:uppercase;margin-top:1px;">Admin Konsoli</div>
            </div>
          </a>
        </div>

        <!-- Admin Profile Badge -->
        <div style="padding:16px 24px;border-bottom:1px solid rgba(255,255,255,0.07);">
          <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;background:rgba(255,255,255,0.06);border-radius:var(--radius-xl);border:1px solid rgba(255,255,255,0.08);">
            <div style="width:36px;height:36px;background:var(--primary-600);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex-shrink:0;">A</div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${user?.name || 'Admin Foydalanuvchisi'}</div>
              <div style="font-size:11px;color:rgba(255,255,255,0.4);">Asosiy Administrator</div>
            </div>
            <div style="width:8px;height:8px;background:#22c55e;border-radius:50%;flex-shrink:0;box-shadow:0 0 6px #22c55e;"></div>
          </div>
        </div>

        <!-- Nav -->
        <nav style="flex:1;padding:12px 0;">
          <div style="padding:8px 24px 6px;font-size:10px;font-weight:700;color:rgba(255,255,255,0.3);letter-spacing:0.12em;text-transform:uppercase;">Asosiy</div>
          ${navItems.slice(0, 5).map(([icon, label, href]) => renderSidebarItem(icon, label, href, section === href.split('/').pop())).join('')}
          <div style="padding:12px 24px 6px;font-size:10px;font-weight:700;color:rgba(255,255,255,0.3);letter-spacing:0.12em;text-transform:uppercase;margin-top:8px;">Boshqaruv</div>
          ${navItems.slice(5).map(([icon, label, href]) => renderSidebarItem(icon, label, href, section === href.split('/').pop())).join('')}
        </nav>

        <!-- Footer -->
        <div style="padding:16px 24px;border-top:1px solid rgba(255,255,255,0.07);">
          <a href="/" data-link style="display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,0.5);padding:10px 12px;border-radius:var(--radius-lg);transition:all 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.06)';this.style.color='white'" onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,0.5)'">
            <svg width="16" height="16"><use href="#icon-home"/></svg>
            Do'konni Qaytarish
          </a>
          <button onclick="authActions.logout();router.navigate('/login')" style="display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,0.5);padding:10px 12px;border-radius:var(--radius-lg);width:100%;text-align:left;transition:all 0.2s;background:transparent;border:none;cursor:pointer;margin-top:4px;" onmouseover="this.style.background='rgba(239,68,68,0.12)';this.style.color='#f87171'" onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,0.5)'">
            <svg width="16" height="16"><use href="#icon-logout"/></svg>
            Chiqish
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main style="background:var(--gray-50);min-height:100vh;overflow-x:hidden;">
        <!-- Top Bar -->
        <div style="background:white;border-bottom:1px solid var(--gray-100);padding:16px 32px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:10;box-shadow:0 1px 3px rgba(0,0,0,0.04);">
          <div>
            <h1 style="font-size:20px;font-weight:900;color:var(--gray-900);text-transform:capitalize;">${section === 'dashboard' ? '📊 Bosh Sahifasi Umumiy Ko\'rinishi' : '📁 ' + section.charAt(0).toUpperCase() + section.slice(1) + ' Boshqarish'}</h1>
            <p style="font-size:12px;color:var(--gray-400);margin-top:2px;">Oxirgi yangilanish: ${new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;gap:6px;background:var(--success-50);border:1px solid var(--success-100);padding:6px 14px;border-radius:var(--radius-full);font-size:12px;color:var(--success-600);font-weight:700;">
              <div style="width:6px;height:6px;background:var(--success-500);border-radius:50%;animation:pulse 2s infinite;"></div>
              Barcha Tizimlar Faol
            </div>
            <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Eksport','Taqriri CSV-ga eksportlandi','success')">
              <svg width="14" height="14"><use href="#icon-download"/></svg>
              Eksport
            </button>
          </div>
        </div>

        <!-- Page Content -->
        <div style="padding:32px;">
          ${section === 'dashboard' ? renderAdminDashboard(stats) : renderAdminSection(section, stats)}
        </div>
      </main>
    </div>
  `;
  setTimeout(initReveal, 100);
}

function renderAdminDashboard(stats) {
  const kpis = [
    { label: 'Jami Daromad', value: '$' + (stats.totalRevenue / 1e6).toFixed(1) + 'M', change: '+' + stats.revenueGrowth + '%', color: '#7c3aed', icon: 'dollar', bg: '#7c3aed15' },
    { label: 'Jami Buyurtmalar', value: stats.totalOrders.toLocaleString(), change: '+' + stats.ordersGrowth + '%', color: '#3b82f6', icon: 'shopping-bag', bg: '#3b82f615' },
    { label: 'Faol Foydalanuvchilar', value: (stats.totalUsers / 1e6).toFixed(2) + 'M', change: '+' + stats.usersGrowth + '%', color: '#10b981', icon: 'users', bg: '#10b98115' },
    { label: 'Faol Sotuvchilar', value: stats.totalSellers.toLocaleString(), change: '+' + stats.sellersGrowth + '%', color: '#f59e0b', icon: 'store', bg: '#f59e0b15' },
  ];

  const maxRevenue = Math.max(...stats.monthlyRevenue);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return `
    <!-- KPI Cards -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-bottom:28px;">
      ${kpis.map((k, i) => `
        <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:24px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);transition:all 0.3s;position:relative;overflow:hidden;" onmouseover="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-lg)'" onmouseout="this.style.transform='none';this.style.boxShadow='var(--shadow-sm)'">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:${k.color};"></div>
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:16px;">
            <div style="width:44px;height:44px;background:${k.bg};border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;">
              <svg width="20" height="20" style="color:${k.color};"><use href="#icon-${k.icon}"/></svg>
            </div>
            <span style="font-size:11px;font-weight:800;background:var(--success-50);color:var(--success-600);padding:3px 8px;border-radius:var(--radius-full);">${k.change} ↑</span>
          </div>
          <div style="font-size:28px;font-weight:900;color:var(--gray-900);font-family:var(--font-display);margin-bottom:4px;">${k.value}</div>
          <div style="font-size:12px;color:var(--gray-500);font-weight:500;">${k.label}</div>
        </div>
      `).join('')}
    </div>

    <!-- Revenue Chart + Order Status -->
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-bottom:28px;">
      <!-- Revenue bars -->
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:28px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
          <div>
            <h3 style="font-size:16px;font-weight:800;">Oylik Daromad</h3>
            <p style="font-size:12px;color:var(--gray-400);margin-top:2px;">Oxirgi 12 oy ishlashi</p>
          </div>
          <div style="display:flex;gap:8px;">
            ${['1W','1M','3M','1Y'].map((r, i) => `<button style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:var(--radius-lg);background:${i===3?'var(--primary-500)':'transparent'};color:${i===3?'white':'var(--gray-400)'};border:${i===3?'none':'1px solid var(--gray-200)'};cursor:pointer;">${r}</button>`).join('')}
          </div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:8px;height:180px;margin-bottom:12px;">
          ${stats.monthlyRevenue.map((r, i) => `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;">
              <div style="flex:1;width:100%;display:flex;align-items:flex-end;">
                <div style="width:100%;height:${Math.round((r / maxRevenue) * 100)}%;background:linear-gradient(to top,var(--primary-600),var(--primary-400));border-radius:4px 4px 0 0;cursor:pointer;transition:opacity 0.2s;" onmouseover="this.title='${months[i]}: $${(r/1e6).toFixed(2)}M';this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"></div>
              </div>
              <span style="font-size:9px;color:var(--gray-400);font-weight:600;">${months[i].toUpperCase()}</span>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:20px;padding-top:16px;border-top:1px solid var(--gray-100);">
          <div style="font-size:12px;color:var(--gray-500);">Total: <strong style="color:var(--gray-900);">$${(stats.monthlyRevenue.reduce((a,b)=>a+b,0)/1e6).toFixed(1)}M</strong></div>
          <div style="font-size:12px;color:var(--gray-500);">Peak Month: <strong style="color:var(--gray-900);">$${(maxRevenue/1e6).toFixed(2)}M</strong></div>
          <div style="font-size:12px;color:var(--success-600);font-weight:700;">↑ ${stats.revenueGrowth}% YoY Growth</div>
        </div>
      </div>

      <!-- Order Status Donut-style -->
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:28px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:20px;">Orders by Status</h3>
        ${Object.entries(stats.ordersByStatus).map(([status, count]) => {
          const colors = { delivered: '#10b981', shipping: '#3b82f6', processing: '#f59e0b', cancelled: '#ef4444' };
          const pct = ((count / stats.totalOrders) * 100).toFixed(1);
          return `
            <div style="margin-bottom:16px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span style="font-size:13px;font-weight:600;text-transform:capitalize;">${status}</span>
                <span style="font-size:13px;font-weight:800;color:${colors[status]};">${pct}%</span>
              </div>
              <div style="height:6px;background:var(--gray-100);border-radius:3px;overflow:hidden;">
                <div style="height:100%;width:${pct}%;background:${colors[status]};border-radius:3px;transition:width 1s ease;"></div>
              </div>
              <div style="font-size:11px;color:var(--gray-400);margin-top:3px;">${count.toLocaleString()} orders</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Top Categories + Recent Orders + Seller Applications -->
    <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:20px;margin-bottom:28px;">
      <!-- Top Categories -->
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:28px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);">
        <h3 style="font-size:16px;font-weight:800;margin-bottom:20px;">Top Categories</h3>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${stats.topCategories.map((cat, i) => `
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:28px;height:28px;background:var(--primary-50);border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:var(--primary-600);flex-shrink:0;">${i + 1}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <span style="font-size:13px;font-weight:700;">${cat.name}</span>
                  <span style="font-size:12px;color:var(--success-600);font-weight:700;">+${cat.growth}%</span>
                </div>
                <div style="height:5px;background:var(--gray-100);border-radius:3px;overflow:hidden;">
                  <div style="height:100%;width:${(cat.sales / stats.topCategories[0].sales) * 100}%;background:linear-gradient(90deg,var(--primary-500),var(--primary-300));border-radius:3px;"></div>
                </div>
                <div style="font-size:11px;color:var(--gray-400);margin-top:3px;">${(cat.sales / 1e6).toFixed(1)}M revenue · ${cat.orders.toLocaleString()} orders</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Orders -->
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:28px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
          <h3 style="font-size:16px;font-weight:800;">Recent Orders</h3>
          <a href="/admin/orders" data-link style="font-size:12px;color:var(--primary-500);font-weight:700;">View all →</a>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr style="background:var(--gray-50);">
                <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;white-space:nowrap;border-bottom:1px solid var(--gray-100);">Order ID</th>
                <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;white-space:nowrap;border-bottom:1px solid var(--gray-100);">Customer</th>
                <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;white-space:nowrap;border-bottom:1px solid var(--gray-100);">Status</th>
                <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;white-space:nowrap;border-bottom:1px solid var(--gray-100);">Total</th>
              </tr>
            </thead>
            <tbody>
              ${stats.recentOrders.map(ord => {
                const sc = { processing: ['var(--accent-50)','var(--accent-600)'], shipping: ['var(--info-50)','var(--info-500)'], delivered: ['var(--success-50)','var(--success-600)'], cancelled: ['var(--danger-50)','var(--danger-600)'] };
                const [bg, col] = sc[ord.status] || sc.processing;
                return `
                  <tr style="border-bottom:1px solid var(--gray-50);transition:background 0.15s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='transparent'">
                    <td style="padding:12px;font-size:12px;font-weight:700;color:var(--primary-600);font-family:var(--font-display);">${ord.id}</td>
                    <td style="padding:12px;font-size:13px;">${ord.customer}</td>
                    <td style="padding:12px;"><span style="background:${bg};color:${col};padding:3px 10px;border-radius:var(--radius-full);font-size:11px;font-weight:700;text-transform:capitalize;">${ord.status}</span></td>
                    <td style="padding:12px;text-align:right;font-size:13px;font-weight:800;">$${ord.total}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Seller Applications -->
    <div class="reveal" style="background:white;border-radius:var(--radius-2xl);padding:28px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);margin-bottom:28px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 style="font-size:16px;font-weight:800;">Recent Seller Applications</h3>
          <p style="font-size:12px;color:var(--gray-400);margin-top:2px;">${stats.pendingApprovals} applications pending review</p>
        </div>
        <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Batch Review','Batch review mode opened','info')">Review All Pending</button>
      </div>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="background:var(--gray-50);">
              ${['Store Name','Email','Category','Applied','Status','Action'].map(h => `<th style="padding:10px 16px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;border-bottom:1px solid var(--gray-100);white-space:nowrap;">${h}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${stats.recentSellerApplications.map(app => {
              const sc = { pending: ['var(--accent-50)','var(--accent-600)'], approved: ['var(--success-50)','var(--success-600)'], rejected: ['var(--danger-50)','var(--danger-600)'] };
              const [bg, col] = sc[app.status] || sc.pending;
              return `
                <tr style="border-bottom:1px solid var(--gray-50);transition:background 0.15s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='transparent'">
                  <td style="padding:14px 16px;font-size:14px;font-weight:700;">${app.name}</td>
                  <td style="padding:14px 16px;font-size:13px;color:var(--gray-500);">${app.email}</td>
                  <td style="padding:14px 16px;"><span style="background:var(--primary-50);color:var(--primary-600);padding:3px 10px;border-radius:var(--radius-full);font-size:11px;font-weight:700;">${app.category}</span></td>
                  <td style="padding:14px 16px;font-size:13px;color:var(--gray-400);">${app.date}</td>
                  <td style="padding:14px 16px;"><span style="background:${bg};color:${col};padding:3px 10px;border-radius:var(--radius-full);font-size:11px;font-weight:700;text-transform:capitalize;">${app.status}</span></td>
                  <td style="padding:14px 16px;">
                    ${app.status === 'pending' ? `
                      <div style="display:flex;gap:6px;">
                        <button class="btn btn-sm ripple" style="background:var(--success-500);color:white;border-radius:var(--radius-lg);font-size:11px;" onclick="showToast('Approved','${app.name} approved as seller','success')">Approve</button>
                        <button class="btn btn-sm ripple" style="background:transparent;border:1px solid var(--danger-200);color:var(--danger-500);border-radius:var(--radius-lg);font-size:11px;" onclick="showToast('Rejected','Application rejected','info')">Reject</button>
                      </div>
                    ` : `<span style="font-size:12px;color:var(--gray-400);">Completed</span>`}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="reveal" style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
      ${[
        ['package', 'Add Product', 'List a new product globally', 'var(--primary-500)', 'var(--primary-50)'],
        ['users', 'Invite Seller', 'Send seller onboarding invite', 'var(--success-500)', 'var(--success-50)'],
        ['tag', 'Create Coupon', 'Launch a new promo campaign', 'var(--accent-500)', 'var(--accent-50)'],
        ['download', 'Export Data', 'Download full analytics report', '#6366f1', '#eef2ff'],
      ].map(([icon, title, desc, color, bg]) => `
        <div style="background:white;border-radius:var(--radius-xl);padding:20px;border:1.5px solid var(--gray-100);cursor:pointer;transition:all 0.3s;" onmouseover="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-md)';this.style.borderColor='${color}'" onmouseout="this.style.transform='none';this.style.boxShadow='none';this.style.borderColor='var(--gray-100)'" onclick="showToast('${title}','Feature coming soon','info')">
          <div style="width:44px;height:44px;background:${bg};border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
            <svg width="20" height="20" style="color:${color};"><use href="#icon-${icon}"/></svg>
          </div>
          <div style="font-size:14px;font-weight:800;margin-bottom:4px;">${title}</div>
          <div style="font-size:12px;color:var(--gray-400);line-height:1.5;">${desc}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAdminSection(section, stats) {
  const products = MOCK_DATA.products.slice(0, 15);
  const users = MOCK_DATA.users;

  if (section === 'products') {
    return `
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);border:1px solid var(--gray-100);overflow:hidden;box-shadow:var(--shadow-sm);">
        <div style="padding:24px 28px;border-bottom:1px solid var(--gray-100);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h3 style="font-size:17px;font-weight:800;">Product Catalog</h3>
            <p style="font-size:12px;color:var(--gray-400);margin-top:2px;">${MOCK_DATA.products.length} products total</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <input type="text" placeholder="Search products..." style="padding:9px 16px;border:1.5px solid var(--gray-200);border-radius:var(--radius-xl);font-size:13px;outline:none;font-family:var(--font-primary);width:220px;" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'">
            <select style="padding:9px 16px;border:1.5px solid var(--gray-200);border-radius:var(--radius-xl);font-size:13px;outline:none;font-family:var(--font-primary);background:white;cursor:pointer;">
              <option>All Categories</option>
              ${MOCK_DATA.categories.map(c => `<option>${c.name}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Add Product','Product creation form coming soon','info')">+ Add Product</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;">
            <thead><tr style="background:var(--gray-50);">
              ${['','Product','Category','Price','Stock','Rating','Sold','Status','Actions'].map(h => `<th style="padding:12px 16px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;border-bottom:1px solid var(--gray-100);white-space:nowrap;">${h}</th>`).join('')}
            </tr></thead>
            <tbody>
              ${products.map(p => `
                <tr style="border-bottom:1px solid var(--gray-50);transition:background 0.15s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='transparent'">
                  <td style="padding:14px 16px;"><img src="${p.images[0]}" style="width:44px;height:44px;object-fit:contain;border-radius:var(--radius-lg);border:1px solid var(--gray-100);background:var(--gray-50);padding:4px;" onerror="this.src='https://via.placeholder.com/44/f3f4f6/9ca3af?text=?'"></td>
                  <td style="padding:14px 16px;max-width:220px;"><div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div><div style="font-size:11px;color:var(--gray-400);">${p.seller?.name || '—'}</div></td>
                  <td style="padding:14px 16px;font-size:12px;color:var(--gray-500);">${MOCK_DATA.categories.flatMap(c=>[c,...(c.children||[])]).find(c=>c.id===p.category)?.name || 'Other'}</td>
                  <td style="padding:14px 16px;font-weight:800;font-size:14px;">$${p.price}${p.oldPrice?`<div style="font-size:11px;text-decoration:line-through;color:var(--gray-400);">$${p.oldPrice}</div>`:''}</td>
                  <td style="padding:14px 16px;font-size:13px;">${p.stockCount}</td>
                  <td style="padding:14px 16px;"><span style="background:var(--accent-50);color:var(--accent-600);padding:2px 8px;border-radius:var(--radius-full);font-size:11px;font-weight:700;">★ ${p.rating}</span></td>
                  <td style="padding:14px 16px;font-size:13px;color:var(--gray-500);">${p.soldCount.toLocaleString()}</td>
                  <td style="padding:14px 16px;"><span style="background:var(--success-50);color:var(--success-600);padding:3px 8px;border-radius:var(--radius-full);font-size:11px;font-weight:700;">Active</span></td>
                  <td style="padding:14px 16px;">
                    <div style="display:flex;gap:6px;">
                      <button onclick="router.navigate('/product/${p.slug}')" class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);font-size:11px;">View</button>
                      <button onclick="showToast('Edit','Product editor coming soon','info')" class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);font-size:11px;">Edit</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div style="padding:16px 28px;border-top:1px solid var(--gray-100);display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12px;color:var(--gray-400);">Showing 1-15 of ${MOCK_DATA.products.length}</span>
          <div style="display:flex;gap:6px;">
            ${[1,2,3,'...','8'].map((p,i) => `<button style="width:32px;height:32px;border-radius:var(--radius-lg);font-size:13px;border:${i===0?'none':'1px solid var(--gray-200)'};background:${i===0?'var(--primary-500)':'transparent'};color:${i===0?'white':'var(--gray-600)'};cursor:pointer;font-weight:${i===0?'700':'400'};">${p}</button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (section === 'users') {
    return `
      <div class="reveal" style="background:white;border-radius:var(--radius-2xl);border:1px solid var(--gray-100);overflow:hidden;box-shadow:var(--shadow-sm);">
        <div style="padding:24px 28px;border-bottom:1px solid var(--gray-100);display:flex;justify-content:space-between;align-items:center;">
          <div><h3 style="font-size:17px;font-weight:800;">User Management</h3><p style="font-size:12px;color:var(--gray-400);margin-top:2px;">${(stats.totalUsers/1e6).toFixed(2)}M registered users</p></div>
          <div style="display:flex;gap:10px;">
            <input type="text" placeholder="Search users..." style="padding:9px 16px;border:1.5px solid var(--gray-200);border-radius:var(--radius-xl);font-size:13px;outline:none;font-family:var(--font-primary);" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'">
            <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Invite','User invite form coming soon','info')">Invite User</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;">
            <thead><tr style="background:var(--gray-50);">
              ${['User','Email','Role','Joined','Orders','Spent','Status','Actions'].map(h=>`<th style="padding:12px 16px;text-align:left;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;border-bottom:1px solid var(--gray-100);white-space:nowrap;">${h}</th>`).join('')}
            </tr></thead>
            <tbody>
              ${[...users, ...Array.from({length:7}).map((_,i)=>({
                id:i+4, name:['Emma Thompson','James Wilson','Sophia Chen','Mark Johnson','Olivia Brown','Liam Garcia','Ava Lopez'][i],
                email:[`emma@mail.com`,`james@mail.com`,`sophia@mail.com`,`mark@mail.com`,`olivia@mail.com`,`liam@mail.com`,`ava@mail.com`][i],
                role:'customer', joinDate:'2024-0'+(i+1)+'-15', totalOrders:Math.floor(Math.random()*30)+1, totalSpent:Math.floor(Math.random()*5000)+200
              }))].map(u => `
                <tr style="border-bottom:1px solid var(--gray-50);transition:background 0.15s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='transparent'">
                  <td style="padding:14px 16px;">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div style="width:36px;height:36px;background:linear-gradient(135deg,var(--primary-400),var(--primary-600));border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:13px;font-weight:800;flex-shrink:0;">${u.name.charAt(0)}</div>
                      <span style="font-size:13px;font-weight:700;">${u.name}</span>
                    </div>
                  </td>
                  <td style="padding:14px 16px;font-size:13px;color:var(--gray-500);">${u.email}</td>
                  <td style="padding:14px 16px;"><span style="background:${u.role==='admin'?'var(--danger-50)':u.role==='seller'?'var(--accent-50)':'var(--primary-50)'};color:${u.role==='admin'?'var(--danger-600)':u.role==='seller'?'var(--accent-600)':'var(--primary-600)'};padding:3px 10px;border-radius:var(--radius-full);font-size:11px;font-weight:700;text-transform:capitalize;">${u.role}</span></td>
                  <td style="padding:14px 16px;font-size:13px;color:var(--gray-400);">${u.joinDate || '2024-01-01'}</td>
                  <td style="padding:14px 16px;font-size:13px;">${u.totalOrders || '—'}</td>
                  <td style="padding:14px 16px;font-size:13px;font-weight:700;">$${(u.totalSpent||0).toLocaleString()}</td>
                  <td style="padding:14px 16px;"><span style="background:var(--success-50);color:var(--success-600);padding:3px 8px;border-radius:var(--radius-full);font-size:11px;font-weight:700;">Active</span></td>
                  <td style="padding:14px 16px;">
                    <div style="display:flex;gap:6px;">
                      <button onclick="showToast('View','User profile coming soon','info')" class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);font-size:11px;">View</button>
                      <button onclick="showToast('Suspend','User management coming soon','warning')" class="btn btn-ghost btn-sm" style="border:1px solid var(--danger-200);color:var(--danger-500);border-radius:var(--radius-lg);font-size:11px;">Suspend</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Generic fallback for other sections
  return `
    <div class="reveal" style="background:white;border-radius:var(--radius-2xl);border:1px solid var(--gray-100);padding:40px;box-shadow:var(--shadow-sm);text-align:center;">
      <div style="width:72px;height:72px;background:var(--primary-50);border-radius:var(--radius-2xl);display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
        <svg width="32" height="32" style="color:var(--primary-500);"><use href="#icon-settings"/></svg>
      </div>
      <h3 style="font-size:20px;font-weight:800;margin-bottom:8px;text-transform:capitalize;">${section} Management</h3>
      <p style="color:var(--gray-500);font-size:14px;max-width:360px;margin:0 auto 24px;line-height:1.6;">This section is under active development. Full ${section} management features will be available in the next release.</p>
      <button class="btn btn-primary ripple" style="border-radius:var(--radius-xl);" onclick="showToast('Notify Me','You\\'ll be notified when this feature launches','success')">Notify Me When Ready</button>
    </div>
  `;
}

// ========== ENHANCED SELLER DASHBOARD ==========
function renderSellerDashboard(section = 'dashboard') {
  const app = document.getElementById('app');
  const user = store.getState().user;

  if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
    app.innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:20px;background:var(--gray-50);">
      <div style="font-size:48px;">🔒</div>
      <h2 style="font-size:24px;font-weight:800;">Seller Access Required</h2>
      <p style="color:var(--gray-500);">Please login with a seller account to access this dashboard</p>
      <div style="display:flex;gap:12px;">
        <a href="/login" data-link class="btn btn-primary ripple" style="border-radius:var(--radius-xl);">Login as Seller</a>
        <a href="/seller/register" data-link class="btn btn-secondary ripple" style="border-radius:var(--radius-xl);">Register Store</a>
      </div>
    </div>`;
    return;
  }

  const seller = MOCK_DATA.sellers.find(s => s.id === (user?.storeId || 1)) || MOCK_DATA.sellers[0];
  const sellerProducts = MOCK_DATA.products.filter(p => p.seller?.id === seller.id).slice(0, 15);

  const navItems = [
    ['zap', 'Dashboard', 'dashboard'],
    ['package', 'Products', 'products'],
    ['shopping-bag', 'Orders', 'orders'],
    ['bar-chart', 'Analytics', 'analytics'],
    ['sparkles', 'Reviews', 'reviews'],
    ['tag', 'Promotions', 'promotions'],
    ['settings', 'Store Settings', 'settings'],
  ];

  app.innerHTML = `
    <div style="display:grid;grid-template-columns:240px 1fr;min-height:100vh;">
      <!-- Sidebar -->
      <aside style="background:#0f172a;color:white;position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;">
        <div style="padding:24px 20px;border-bottom:1px solid rgba(255,255,255,0.07);">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:40px;height:40px;background:linear-gradient(135deg,var(--accent-400),var(--accent-600));border-radius:var(--radius-xl);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:white;flex-shrink:0;">S</div>
            <div>
              <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px;">${seller.name}</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.4);display:flex;align-items:center;gap:4px;margin-top:2px;">
                <div style="width:6px;height:6px;background:#22c55e;border-radius:50%;"></div>
                ${seller.badge} · ${seller.products} products
              </div>
            </div>
          </div>
        </div>

        <nav style="flex:1;padding:12px 0;">
          ${navItems.map(([icon, label, slug]) => `
            <a href="/seller/dashboard/${slug === 'dashboard' ? '' : slug}" data-link style="display:flex;align-items:center;gap:10px;padding:11px 20px;font-size:13px;color:${section === slug ? 'white' : 'rgba(255,255,255,0.5)'};font-weight:${section === slug ? '700' : '400'};border-left:3px solid ${section === slug ? 'var(--accent-400)' : 'transparent'};background:${section === slug ? 'rgba(245,158,11,0.1)' : 'transparent'};transition:all 0.2s;text-decoration:none;" onmouseover="if(this.style.color !== 'white'){this.style.color='rgba(255,255,255,0.8)';this.style.background='rgba(255,255,255,0.04)';}" onmouseout="if(${section !== slug}){this.style.color='rgba(255,255,255,0.5)';this.style.background='transparent';}">
              <svg width="16" height="16"><use href="#icon-${icon}"/></svg>
              ${label}
            </a>
          `).join('')}
        </nav>

        <div style="padding:16px 20px;border-top:1px solid rgba(255,255,255,0.07);">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <div style="width:32px;height:32px;background:var(--primary-600);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;flex-shrink:0;">${user.name.charAt(0)}</div>
            <div style="min-width:0;flex:1;">
              <div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${user.name}</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.4);">seller</div>
            </div>
          </div>
          <a href="/" data-link style="display:flex;align-items:center;gap:8px;font-size:12px;color:rgba(255,255,255,0.4);padding:8px 10px;border-radius:var(--radius-lg);transition:all 0.2s;text-decoration:none;" onmouseover="this.style.background='rgba(255,255,255,0.06)';this.style.color='white'" onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,0.4)'">
            <svg width="14" height="14"><use href="#icon-home"/></svg> Back to Store
          </a>
        </div>
      </aside>

      <!-- Main -->
      <main style="background:var(--gray-50);min-height:100vh;overflow-x:hidden;">
        <!-- Top bar -->
        <div style="background:white;border-bottom:1px solid var(--gray-100);padding:14px 28px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10;">
          <div>
            <h2 style="font-size:17px;font-weight:900;text-transform:capitalize;">${section === 'dashboard' ? 'Seller Dashboard' : section.charAt(0).toUpperCase() + section.slice(1)}</h2>
            <p style="font-size:11px;color:var(--gray-400);margin-top:1px;">Store: <strong>${seller.name}</strong> · Rating: ★ ${seller.rating}</p>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <button class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-xl);font-size:12px;" onclick="showToast('Preview','Store preview coming soon','info')">
              <svg width="14" height="14"><use href="#icon-eye"/></svg>
              Preview Store
            </button>
            <button class="btn btn-primary btn-sm ripple" style="border-radius:var(--radius-xl);font-size:12px;" onclick="showToast('Add Product','Product creation coming soon','info')">
              <svg width="14" height="14"><use href="#icon-plus"/></svg>
              Add Product
            </button>
          </div>
        </div>

        <div style="padding:28px;">
          <!-- KPI Row -->
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px;">
            ${[
              ['dollar', 'Monthly Revenue', '$24,890', '+15.2%', '#7c3aed'],
              ['shopping-bag', 'Total Orders', '1,240', '+8.4%', '#3b82f6'],
              ['package', 'Products Listed', String(sellerProducts.length + 30), '+3', '#10b981'],
              ['sparkles', 'Avg Rating', String(seller.rating) + ' / 5', 'Excellent', '#f59e0b'],
            ].map(([icon, label, val, change, color]) => `
              <div class="reveal" style="background:white;border-radius:var(--radius-xl);padding:20px;border:1px solid var(--gray-100);box-shadow:var(--shadow-sm);">
                <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
                  <div style="width:36px;height:36px;background:${color}15;border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;">
                    <svg width="16" height="16" style="color:${color};"><use href="#icon-${icon}"/></svg>
                  </div>
                  <span style="font-size:11px;background:var(--success-50);color:var(--success-600);padding:2px 8px;border-radius:var(--radius-full);font-weight:700;">${change}</span>
                </div>
                <div style="font-size:22px;font-weight:900;font-family:var(--font-display);color:var(--gray-900);">${val}</div>
                <div style="font-size:11px;color:var(--gray-400);margin-top:3px;">${label}</div>
              </div>
            `).join('')}
          </div>

          <!-- Products Table -->
          <div class="reveal" style="background:white;border-radius:var(--radius-2xl);border:1px solid var(--gray-100);overflow:hidden;box-shadow:var(--shadow-sm);">
            <div style="padding:20px 24px;border-bottom:1px solid var(--gray-100);display:flex;justify-content:space-between;align-items:center;">
              <h3 style="font-size:15px;font-weight:800;">Your Products</h3>
              <div style="display:flex;gap:8px;">
                <input type="text" placeholder="Search..." style="padding:7px 14px;border:1.5px solid var(--gray-200);border-radius:var(--radius-xl);font-size:12px;outline:none;font-family:var(--font-primary);width:180px;" onfocus="this.style.borderColor='var(--primary-400)'" onblur="this.style.borderColor='var(--gray-200)'">
              </div>
            </div>
            <div style="overflow-x:auto;">
              <table style="width:100%;border-collapse:collapse;">
                <thead><tr style="background:var(--gray-50);">
                  ${['Product','Price','Stock','Sales','Rating','Actions'].map(h=>`<th style="padding:10px 16px;text-align:left;font-size:10px;font-weight:700;color:var(--gray-500);text-transform:uppercase;border-bottom:1px solid var(--gray-100);white-space:nowrap;">${h}</th>`).join('')}
                </tr></thead>
                <tbody>
                  ${(sellerProducts.length ? sellerProducts : MOCK_DATA.products.slice(0, 8)).map(p => `
                    <tr style="border-bottom:1px solid var(--gray-50);transition:background 0.15s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='transparent'">
                      <td style="padding:12px 16px;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          <img src="${p.images[0]}" style="width:40px;height:40px;object-fit:contain;border-radius:var(--radius-lg);border:1px solid var(--gray-100);background:var(--gray-50);padding:3px;" onerror="this.src='https://via.placeholder.com/36/f3f4f6/9ca3af?text=?'">
                          <span style="font-size:13px;font-weight:600;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</span>
                        </div>
                      </td>
                      <td style="padding:12px 16px;font-size:13px;font-weight:800;">$${p.price}</td>
                      <td style="padding:12px 16px;font-size:13px;color:${p.stockCount < 20 ? 'var(--danger-500)' : 'var(--gray-700)'};">${p.stockCount}</td>
                      <td style="padding:12px 16px;font-size:13px;color:var(--gray-500);">${p.soldCount.toLocaleString()}</td>
                      <td style="padding:12px 16px;"><span style="background:var(--accent-50);color:var(--accent-700);padding:2px 8px;border-radius:var(--radius-full);font-size:11px;font-weight:700;">★ ${p.rating}</span></td>
                      <td style="padding:12px 16px;">
                        <div style="display:flex;gap:6px;">
                          <button onclick="router.navigate('/product/${p.slug}')" class="btn btn-ghost btn-sm" style="border:1px solid var(--gray-200);border-radius:var(--radius-lg);font-size:11px;">View</button>
                          <button onclick="showToast('Edit','Product editor coming soon','info')" class="btn btn-ghost btn-sm" style="border:1px solid var(--primary-200);color:var(--primary-600);border-radius:var(--radius-lg);font-size:11px;">Edit</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
  setTimeout(initReveal, 100);
}
