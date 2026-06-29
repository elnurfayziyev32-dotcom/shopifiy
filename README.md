# 🛍️ Shopify Marketplace

A premium, production-ready, multi-vendor ecommerce marketplace web application built with pure **HTML, CSS, and JavaScript**. Inspired by Uzum Market with a modern purple/yellow/white design language.

## 🚀 Live Demo

Open `index.html` in your browser or serve with any static server:

```bash
npx serve . -p 3000
```

Then visit: **http://localhost:3000**

---

## 📋 Features

### 🏠 Public Storefront
- Modern homepage with hero banner slider (auto-rotating)
- Sticky header with search bar & live suggestions
- Category mega menu with nested subcategories
- Flash sale section with countdown timer
- Featured categories grid
- Popular products, bestsellers, discounted products, new arrivals
- Promotional banner grid
- Brands section
- App download banner
- Full-featured footer with newsletter, social links, payment methods

### 🛒 Shopping Experience
- Product listing page with advanced filters (category, brand, price range, rating)
- Sorting: popularity, newest, price low/high, rating
- Grid/list view toggle
- Product detail page with image gallery, variants (size/color), specs, reviews
- Quantity selector, Add to Cart, Buy Now, Wishlist
- Seller information card
- Related products
- Cart page with quantity controls, promo code support
- Checkout with address selection, payment methods (Click, Payme, Card, COD)
- Order confirmation

### 👤 Customer Features
- Login / Register / Seller Registration
- User profile management
- Order history with timeline tracking
- Wishlist management
- Address management
- Notifications center
- Recently viewed (auto-tracked)
- Compare products

### 🏪 Seller Dashboard
- Dashboard overview with KPI cards (revenue, orders, rating, views)
- Product management table
- Orders management
- Analytics section
- Store settings

### 🔧 Admin Dashboard
- Full admin panel with dark sidebar navigation
- KPI overview (revenue, orders, users, sellers)
- Revenue bar chart visualization
- Orders donut chart (by status)
- Users management table
- Sellers management with approval actions
- Products moderation
- Categories CRUD
- Orders, reviews, promotions management
- Analytics and settings sections

### 🎨 UI/UX
- Premium purple/yellow/white design palette
- Smooth animations and transitions
- Hover effects on all interactive elements
- Skeleton loaders
- Toast notification system
- Empty states with illustrations
- Responsive mobile-first design
- Mobile bottom navigation
- Custom scrollbar styling
- Glassmorphism effects

---

## 📁 Project Structure

```
├── index.html          # Main entry point (SPA)
├── README.md           # Documentation
├── css/
│   ├── variables.css   # Design tokens (colors, typography, spacing, shadows)
│   ├── base.css        # Reset, utility classes, animations
│   ├── components.css  # Buttons, inputs, badges, cards, modal, toast, tables
│   ├── layout.css      # Header, footer, navigation, mega menu, responsive
│   ├── homepage.css    # Hero slider, categories, flash sale, product cards
│   ├── pages.css       # Product listing, detail, cart, checkout, auth, dashboard
│   └── admin.css       # Admin & seller dashboard layout, charts, tables
├── js/
│   ├── data.js         # Mock data (40 products, categories, brands, orders, reviews)
│   ├── app.js          # Core: state management, router, cart/wishlist/auth actions, icons
│   ├── components.js   # Shared UI: header, footer, product card, breadcrumbs, pagination
│   ├── pages.js        # Homepage, product listing, product detail pages
│   ├── pages-user.js   # Cart, checkout, auth, wishlist, profile, orders, about, FAQ
│   └── pages-admin.js  # Admin dashboard, seller dashboard
```

---

## 🧪 Test Accounts

| Role     | Email                | Password    |
|----------|---------------------|-------------|
| Customer | customer@shopify.uz | any         |
| Seller   | seller@shopify.uz   | any         |
| Admin    | admin@shopify.uz    | any         |

> All passwords work - just enter any value.

---

## 📄 Pages & Routes

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/products` | All Products listing |
| `/category/:slug` | Category products |
| `/search?q=query` | Search results |
| `/product/:slug` | Product detail |
| `/cart` | Shopping cart |
| `/checkout` | Checkout |
| `/login` | Login |
| `/register` | Register |
| `/seller/register` | Seller registration |
| `/profile` | User profile |
| `/orders` | Order history |
| `/wishlist` | Wishlist |
| `/addresses` | Address management |
| `/notifications` | Notifications |
| `/about` | About us |
| `/contact` | Contact |
| `/faq` | FAQ |
| `/admin` | Admin dashboard |
| `/seller/dashboard` | Seller dashboard |

---

## 🏗️ Architecture

### State Management
Custom Zustand-like store with persistence to `localStorage`:
- Cart state (add, update, remove, promo codes)
- Wishlist state (toggle)
- Compare state (up to 4 products)
- Recently viewed (auto-tracked, up to 20)
- Authentication state
- Notifications

### SPA Router
Custom hash-less SPA router with pattern matching:
- URL parameter extraction (`:slug`, `:id`)
- Browser history integration (pushState)
- Route guards for authenticated routes
- Automatic scroll-to-top on navigation

### Design System
Complete token-based design system:
- **Colors**: 10-shade scales for primary (purple), accent (yellow), success, danger, warning, info, neutral
- **Typography**: Inter + Outfit fonts with full scale (xs-5xl)
- **Spacing**: 0-24 scale
- **Shadows**: xs-2xl + card-specific shadows
- **Border Radius**: sm-full scale
- **Transitions**: fast/base/slow/spring
- **Z-index**: organized layers (dropdown → tooltip)

---

## 📱 Responsive Breakpoints

| Breakpoint | Screen |
|-----------|--------|
| < 480px | Small mobile |
| < 768px | Mobile/tablet |
| < 1024px | Tablet/small laptop |
| < 1200px | Desktop |
| > 1440px | Large desktop |

---

## 🔐 Security Features (Mock)
- JWT authentication simulation
- Role-based access control (Customer, Seller, Admin)
- Form validation
- Secure cookie concept
- Rate limiting ready

---

## 📊 Mock Data
- **40 products** across 10 categories
- **10 brands** with real logos
- **5 sellers** with stats
- **3 orders** with timeline tracking
- **Reviews** auto-generated per product
- **Notifications**
- **Admin statistics** (revenue, orders, users, categories)
- **Coupons** (WELCOME10, SAVE20, FLAT15K)

---

## 🚀 Deployment

### Static Hosting (Recommended)
Since this is pure HTML/CSS/JS, deploy to:
- **Vercel**: `vercel --prod`
- **Netlify**: drag & drop folder
- **GitHub Pages**: push to gh-pages branch
- **Cloudflare Pages**: connect repo

### Local Development
```bash
# Option 1: npx serve
npx serve . -p 3000

# Option 2: Python
python -m http.server 3000

# Option 3: PHP
php -S localhost:3000

# Option 4: VS Code Live Server extension
```

---

## 🎯 Key Technical Decisions

1. **Pure Vanilla**: No frameworks/libraries - maximum performance, zero dependencies
2. **SPA Architecture**: Client-side routing for seamless navigation
3. **CSS Custom Properties**: Full design token system for easy theming
4. **Component Architecture**: Reusable render functions organized by feature
5. **State Persistence**: LocalStorage for cart, wishlist, recent views
6. **SEO-Ready**: Meta tags, semantic HTML, accessible components
7. **Mobile-First**: Responsive design with bottom navigation on mobile

---

## 📝 License

MIT License - Built for demonstration and learning purposes.
