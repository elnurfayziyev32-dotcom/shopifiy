// ============================================
// BOZOR MARKETPLACE - MOCK DATA (EXPANDED)
// 97 unique products, SVG icon references
// ============================================

// SVG Icon helper - returns inline SVG use element
function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" class="inline-icon"><use href="#icon-${name}"/></svg>`;
}

// Category icon map (SVG symbol IDs)
const CAT_ICONS = {
  1: 'smartphone',
  2: 'shirt',
  3: 'sofa',
  4: 'sparkles',
  5: 'dumbbell',
  6: 'baby',
  7: 'car',
  8: 'book',
  9: 'shopping-basket',
  10: 'paw',
};

const MOCK_DATA = {
  categories: [
    {
      id: 777, name: 'Narxiga Javob', slug: 'best-price', iconId: 'badge-check', emoji: '✅', color: '#dc2626', children: []
    },
    {
      id: 1, name: 'Elektronika', slug: 'electronics', iconId: 'smartphone', emoji: '📱', color: '#7c3aed', children: [
        { id: 11, name: 'Smartfonlar', slug: 'smartphones', parent: 1 },
        { id: 12, name: 'Noutbuklar', slug: 'laptops', parent: 1 },
        { id: 13, name: 'Planshetlar', slug: 'tablets', parent: 1 },
        { id: 14, name: 'Quloqchinlar', slug: 'headphones', parent: 1 },
        { id: 15, name: 'Kameralar', slug: 'cameras', parent: 1 },
        { id: 16, name: 'Aqlli soatlar', slug: 'smartwatches', parent: 1 },
      ]
    },
    {
      id: 2, name: 'Moda', slug: 'fashion', iconId: 'shirt', emoji: '👕', color: '#ec4899', children: [
        { id: 21, name: "Erkaklar kiyimlari", slug: 'mens-clothing', parent: 2 },
        { id: 22, name: "Ayollar kiyimlari", slug: 'womens-clothing', parent: 2 },
        { id: 23, name: 'Poyabzallar', slug: 'shoes', parent: 2 },
        { id: 24, name: 'Sumkalar', slug: 'bags', parent: 2 },
        { id: 25, name: 'Aksessuarlar', slug: 'accessories', parent: 2 },
      ]
    },
    {
      id: 3, name: 'Uy va Bog\'', slug: 'home-garden', iconId: 'sofa', emoji: '🛋️', color: '#10b981', children: [
        { id: 31, name: 'Mebel', slug: 'furniture', parent: 3 },
        { id: 32, name: 'Dekor', slug: 'decor', parent: 3 },
        { id: 33, name: 'Oshxona', slug: 'kitchen', parent: 3 },
        { id: 34, name: 'Bog\'', slug: 'garden', parent: 3 },
      ]
    },
    {
      id: 4, name: 'Go\'zallik', slug: 'beauty', iconId: 'sparkles', emoji: '✨', color: '#f59e0b', children: [
        { id: 41, name: 'Teri parvarishi', slug: 'skincare', parent: 4 },
        { id: 42, name: 'Makiyaj', slug: 'makeup', parent: 4 },
        { id: 43, name: 'Atirlar', slug: 'fragrances', parent: 4 },
      ]
    },
    {
      id: 5, name: 'Sport', slug: 'sports', iconId: 'dumbbell', emoji: '🏋️', color: '#3b82f6', children: [
        { id: 51, name: 'Fitnes', slug: 'fitness', parent: 5 },
        { id: 52, name: 'Ochiq havo', slug: 'outdoor', parent: 5 },
        { id: 53, name: 'Sport kiyimlari', slug: 'sportswear', parent: 5 },
      ]
    },
    {
      id: 6, name: 'Bolalar uchun', slug: 'kids-baby', iconId: 'baby', emoji: '👶', color: '#a855f7', children: [
        { id: 61, name: 'O\'yinchoqlar', slug: 'toys', parent: 6 },
        { id: 62, name: 'Chaqaloqlar parvarishi', slug: 'baby-care', parent: 6 },
        { id: 63, name: 'Bolalar modasi', slug: 'kids-fashion', parent: 6 },
      ]
    },
    {
      id: 7, name: 'Avtomobil', slug: 'automotive', iconId: 'car', emoji: '🚗', color: '#64748b', children: [
        { id: 71, name: 'Avto ehtiyot qismlar', slug: 'auto-parts', parent: 7 },
        { id: 72, name: 'Aksessuarlar', slug: 'auto-accessories', parent: 7 },
        { id: 73, name: 'Avto elektronika', slug: 'auto-electronics', parent: 7 },
      ]
    },
    {
      id: 8, name: 'Kitoblar', slug: 'books', iconId: 'book', emoji: '📚', color: '#0891b2', children: [
        { id: 81, name: 'Badiiy adabiyot', slug: 'fiction', parent: 8 },
        { id: 82, name: 'Ilmiy adabiyot', slug: 'science', parent: 8 },
        { id: 83, name: 'Bolalar kitoblari', slug: 'kids-books', parent: 8 },
      ]
    },
    {
      id: 10, name: 'Uy hayvonlari', slug: 'pets', iconId: 'paw', emoji: '🐾', color: '#ea580c', children: [
        { id: 101, name: 'Oziq-ovqatlar', slug: 'pet-food', parent: 10 },
        { id: 102, name: 'Aksessuarlar', slug: 'pet-accessories', parent: 10 },
      ]
    },
    {
      id: 9, name: 'Oziq-ovqat', slug: 'groceries', iconId: 'shopping-basket', emoji: '🛒', color: '#16a34a', children: [
        { id: 91, name: 'Ichimliklar', slug: 'beverages', parent: 9 },
        { id: 92, name: 'Shirinliklar', slug: 'sweets', parent: 9 },
        { id: 93, name: 'Kundalik mahsulotlar', slug: 'daily-goods', parent: 9 },
      ]
    },
  ],

  brands: [
    { id: 1, name: 'Apple', logo: 'https://www.google.com/s2/favicons?domain=apple.com&sz=128' },
    { id: 2, name: 'Samsung', logo: 'https://www.google.com/s2/favicons?domain=samsung.com&sz=128' },
    { id: 3, name: 'Nike', logo: 'https://www.google.com/s2/favicons?domain=nike.com&sz=128' },
    { id: 4, name: 'Adidas', logo: 'https://www.google.com/s2/favicons?domain=adidas.com&sz=128' },
    { id: 5, name: 'Sony', logo: 'https://www.google.com/s2/favicons?domain=sony.com&sz=128' },
    { id: 6, name: 'LG', logo: 'https://www.google.com/s2/favicons?domain=lg.com&sz=128' },
    { id: 7, name: 'Xiaomi', logo: 'https://www.google.com/s2/favicons?domain=mi.com&sz=128' },
    { id: 8, name: 'Zara', logo: 'https://www.google.com/s2/favicons?domain=zara.com&sz=128' },
    { id: 9, name: 'H&M', logo: 'https://www.google.com/s2/favicons?domain=hm.com&sz=128' },
    { id: 10, name: 'IKEA', logo: 'https://www.google.com/s2/favicons?domain=ikea.com&sz=128' },
    { id: 11, name: 'Dyson', logo: 'https://www.google.com/s2/favicons?domain=dyson.com&sz=128' },
    { id: 12, name: 'Canon', logo: 'https://www.google.com/s2/favicons?domain=canon.com&sz=128' },
    { id: 13, name: 'Lenovo', logo: 'https://www.google.com/s2/favicons?domain=lenovo.com&sz=128' },
    { id: 14, name: 'Asus', logo: 'https://www.google.com/s2/favicons?domain=asus.com&sz=128' },
    { id: 15, name: 'HP', logo: 'https://www.google.com/s2/favicons?domain=hp.com&sz=128' },
    { id: 16, name: 'Puma', logo: 'https://www.google.com/s2/favicons?domain=puma.com&sz=128' },
    { id: 17, name: 'Under Armour', logo: 'https://www.google.com/s2/favicons?domain=underarmour.com&sz=128' },
    { id: 18, name: 'New Balance', logo: 'https://www.google.com/s2/favicons?domain=newbalance.com&sz=128' },
    { id: 19, name: 'Philips', logo: 'https://www.google.com/s2/favicons?domain=philips.com&sz=128' },
    { id: 20, name: 'Panasonic', logo: 'https://www.google.com/s2/favicons?domain=panasonic.com&sz=128' },
  ],

  sellers: [
    { id: 1, name: 'TechWorld Store', rating: 4.8, products: 256, followers: 12400, verified: true },
    { id: 2, name: 'Fashion Hub', rating: 4.6, products: 890, followers: 34500, verified: true },
    { id: 3, name: 'Home Essentials', rating: 4.7, products: 445, followers: 8900, verified: true },
    { id: 4, name: 'Beauty Palace', rating: 4.5, products: 312, followers: 15600, verified: true },
    { id: 5, name: 'Sports Pro', rating: 4.9, products: 178, followers: 6700, verified: true },
    { id: 6, name: 'KidsWorld', rating: 4.4, products: 230, followers: 5200, verified: false },
    { id: 7, name: 'BookNest', rating: 4.8, products: 560, followers: 9300, verified: true },
  ],

  products: [],

  banners: [
    { id: 1, title: 'Yozgi Chegirmalar 70% Gacha', subtitle: 'Elektronika, moda va boshqalarda eng yaxshi takliflar', btn: 'Xarid qilish', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800' },
    { id: 2, title: 'Yangi to\'plamlar', subtitle: 'Modadagi eng so\'nggi trendlar', btn: 'Kashf qilish', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800' },
    { id: 3, title: 'Texnologiya haftaligi', subtitle: 'Smartfon va noutbuklarda katta tejash', btn: 'Takliflarni ko\'rish', img: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800' },
  ],

  coupons: [
    { code: 'WELCOME10', discount: 10, type: 'percent', minOrder: 50000, maxDiscount: 20000 },
    { code: 'SAVE20', discount: 20, type: 'percent', minOrder: 100000, maxDiscount: 50000 },
    { code: 'FLAT15K', discount: 15000, type: 'fixed', minOrder: 75000 },
  ],

  users: [
    { id: 1, name: 'John Doe', email: 'customer@shopify.uz', phone: '+998 90 123 45 67', role: 'customer', avatar: null },
    { id: 2, name: 'Seller Pro', email: 'seller@shopify.uz', phone: '+998 91 234 56 78', role: 'seller', avatar: null, storeId: 1 },
    { id: 3, name: 'Admin User', email: 'admin@shopify.uz', phone: '+998 93 345 67 89', role: 'admin', avatar: null },
  ],

  addresses: [
    { id: 1, userId: 1, name: 'John Doe', phone: '+998 90 123 45 67', street: '15 Amir Temur Ave', city: 'Tashkent', district: 'Mirzo Ulugbek', zip: '100000', isDefault: true },
    { id: 2, userId: 1, name: 'John Doe', phone: '+998 90 123 45 67', street: '42 Navoi Street, Apt 8', city: 'Tashkent', district: 'Yakkasaray', zip: '100015', isDefault: false },
  ],

  notifications: [
    { id: 1, type: 'order', title: 'Buyurtma yuborildi', message: 'Sizning #ORD-2024-001 buyurtmangiz yuborildi', time: '2 hours ago', read: false },
    { id: 2, type: 'promo', title: 'Tezkor sotuv boshlanmoqda!', message: "Mavsumning eng katta chegirmasini o'tkazib yubormang", time: '5 hours ago', read: false },
    { id: 3, type: 'review', title: 'Sharh tasdiqlandi', message: 'iPhone 15 Pro uchun sharhingiz nashr etildi', time: '1 day ago', read: true },
    { id: 4, type: 'order', title: 'Yetkazib berish tasdiqlandi', message: 'Sizning #ORD-2024-003 buyurtmangiz yetkazib berildi', time: '3 days ago', read: true },
  ],

  faqs: [
    { q: 'Qanday qilib akkaunt yarataman?', a: 'Sahifaning yuqori o\'ng burchagidagi "Ro\'yxatdan o\'tish" tugmasini bosing. Ismingiz, email, telefon raqamingiz va parolingizni kiriting. Akkauntingizni tasdiqlash uchun tasdiqlash kodini olasiz.' },
    { q: 'Buyurtmamni qanday kuzatishim mumkin?', a: '"Mening buyurtmalarim" bo\'limiga o\'ting. Kuzatmoqchi bo\'lgan buyurtmani ustiga bosing. Buyurtma holati va taxminiy yetkazib berish vaqtini ko\'rasiz.' },
    { q: 'Qanday to\'lov usullarini qabul qilasiz?', a: 'Biz Visa, MasterCard, Click, Payme va naqd pul orqali to\'lovlarni qabul qilamiz. Barcha onlayn to\'lovlar xavfsiz va shifrlangan kanallar orqali amalga oshiriladi.' },
    { q: 'Qanday qilib sotuvchi bo\'lishim mumkin?', a: '"SavdoUz-da soting" tugmasini bosing va sotuvchi ro\'yxatidan o\'tish formasini to\'ldiring. Jamoamiz 2-3 ish kuni ichida arizangizni ko\'rib chiqadi.' },
    { q: 'Qaytarish siyosati qanday?', a: 'Aksariyat mahsulotlarni yetkazib berilgan kundan boshlab 14 kun ichida qaytarishingiz mumkin. Mahsulotlar o\'zining asl holatida va barcha qadoqlari bilan bo\'lishi kerak.' },
    { q: 'Muddatli to\'lov qanday ishlaydi?', a: 'Biz 500,000 so\'mdan oshgan xaridlar uchun muddatli to\'lov rejalarini taklif etamiz. To\'lovlarni 3, 6 yoki 12 oylik muddatga bo\'lib to\'lashingiz mumkin.' },
  ],
};

// ========== GENERATE 45 PRODUCTS ==========
(function generateProducts() {
  const templates = [
    // ===== ELECTRONICS (18 products) =====
    // Smartphones (8)
    { name: 'Apple iPhone 15 Pro Max 256GB', category: 11, brand: 1, price: 14990000, oldPrice: 16990000, rating: 4.8, reviews: 342, sold: 1250, seller: 1, images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400'], specs: { 'Chip': 'A17 Pro', 'Storage': '256GB' } },
    { name: 'Samsung Galaxy S24 Ultra', category: 11, brand: 2, price: 13490000, oldPrice: 15490000, rating: 4.7, reviews: 289, sold: 980, seller: 1, images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400'], specs: { 'Chip': 'Snapdragon 8 Gen 3', 'Storage': '256GB' } },
    { name: 'Xiaomi 14 Pro', category: 11, brand: 7, price: 7990000, oldPrice: 8990000, rating: 4.5, reviews: 178, sold: 760, seller: 1, images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400'], specs: { 'Chip': 'Snapdragon 8 Gen 3', 'Battery': '4880 mAh' } },
    { name: 'Google Pixel 8 Pro', category: 11, brand: 1, price: 9500000, oldPrice: 11000000, rating: 4.6, reviews: 145, sold: 420, seller: 1, images: ['https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400'], specs: { 'Chip': 'Google Tensor G3', 'Camera': '50MP Triple' } },
    { name: 'Xiaomi Nothing Phone (2)', category: 11, brand: 7, price: 6500000, oldPrice: 7200000, rating: 4.4, reviews: 89, sold: 310, seller: 1, images: ['https://images.unsplash.com/photo-1688975306437-08709971987d?w=400'], specs: { 'Chip': 'Snapdragon 8+ Gen 1', 'Style': 'Transparent design' } },
    { name: 'Apple iPhone 15 Standard 128GB', category: 11, brand: 1, price: 8990000, oldPrice: 9990000, rating: 4.7, reviews: 212, sold: 850, seller: 1, images: ['https://images.unsplash.com/photo-1695807671762-12c3b72eac18?w=400'], specs: { 'Chip': 'A17', 'Storage': '128GB' } },
    { name: 'OnePlus 12 Pro', category: 11, brand: 7, price: 8490000, oldPrice: 9490000, rating: 4.6, reviews: 134, sold: 520, seller: 1, images: ['https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400'], specs: { 'Chip': 'Snapdragon 8 Gen 3', 'Display': 'AMOLED 120Hz' } },
    { name: 'Samsung Galaxy A54', category: 11, brand: 2, price: 4990000, oldPrice: 5990000, rating: 4.4, reviews: 267, sold: 1100, seller: 1, images: ['https://images.unsplash.com/photo-1511633786486-a01980e01a18?w=400'], specs: { 'Chip': 'Exynos 1280', 'Display': '6.4" AMOLED' } },
    
    // Laptops (5)
    { name: 'Apple MacBook Pro 14" M3 Pro', category: 12, brand: 1, price: 24990000, oldPrice: 27990000, rating: 4.9, reviews: 156, sold: 450, seller: 1, images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'], specs: { 'Chip': 'Apple M3 Pro', 'RAM': '18GB' } },
    { name: 'Asus ROG Strix G16 Gaming', category: 12, brand: 14, price: 16500000, oldPrice: 19000000, rating: 4.7, reviews: 134, sold: 280, seller: 1, images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400'], specs: { 'CPU': 'Intel i9-13980HX', 'GPU': 'RTX 4070' } },
    { name: 'Lenovo Legion Slim 5', category: 12, brand: 13, price: 13900000, oldPrice: 15500000, rating: 4.5, reviews: 67, sold: 190, seller: 1, images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'], specs: { 'CPU': 'Ryzen 7 7840HS', 'GPU': 'RTX 4060' } },
    { name: 'Dell XPS 15', category: 12, brand: null, price: 18900000, oldPrice: 21000000, rating: 4.8, reviews: 89, sold: 200, seller: 1, images: ['https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400'], specs: { 'CPU': 'Intel Core i7', 'RAM': '16GB' } },
    { name: 'HP Pavilion 15', category: 12, brand: 15, price: 9900000, oldPrice: 11500000, rating: 4.3, reviews: 98, sold: 340, seller: 1, images: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400'], specs: { 'CPU': 'Ryzen 5 5500U', 'RAM': '8GB' } },
    
    // Tablets (3)
    { name: 'Apple iPad Pro 12.9" M2', category: 13, brand: 1, price: 12990000, oldPrice: 14500000, rating: 4.9, reviews: 123, sold: 280, seller: 1, images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'], specs: { 'Chip': 'Apple M2', 'Display': '12.9" Liquid Retina XDR' } },
    { name: 'Samsung Galaxy Tab S9', category: 13, brand: 2, price: 9900000, oldPrice: 11500000, rating: 4.7, reviews: 94, sold: 210, seller: 1, images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400'], specs: { 'Chip': 'Snapdragon 8 Gen 2', 'Display': '11" AMOLED' } },
    { name: 'OnePlus Pad', category: 13, brand: 7, price: 5490000, oldPrice: 6490000, rating: 4.5, reviews: 45, sold: 120, seller: 1, images: ['https://images.unsplash.com/photo-1588872657840-790ff3bde172?w=400'], specs: { 'Chip': 'Snapdragon 8 Gen 1', 'Display': '11.6" AMOLED' } },
    
    // Headphones (2)
    { name: 'Sony WH-1000XM5', category: 14, brand: 5, price: 3990000, oldPrice: 4590000, rating: 4.8, reviews: 567, sold: 2100, seller: 1, images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400'], specs: { 'NC': 'Active', 'Battery': '30 hours' } },
    { name: 'Sennheiser Momentum 4', category: 14, brand: null, price: 4200000, oldPrice: 4800000, rating: 4.7, reviews: 92, sold: 410, seller: 1, images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400'], specs: { 'Audio': 'Audiophile grade', 'Battery': '60 hours' } },

    // ===== HOME & GARDEN (15 products) =====
    // Kitchen Appliances (6)
    { name: 'Bosch Serie 6 Refrigerator', category: 33, brand: null, price: 12500000, oldPrice: 14000000, rating: 4.8, reviews: 210, sold: 560, seller: 3, images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400'], specs: { 'Type': 'Side-by-Side', 'Capacity': '600L' } },
    { name: 'Dyson V15 Detect Vacuum', category: 33, brand: 11, price: 7490000, oldPrice: 8490000, rating: 4.8, reviews: 234, sold: 560, seller: 3, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400'], specs: { 'Suction': '230 AW', 'Runtime': '60 min' } },
    { name: 'Philips Air Fryer XL', category: 33, brand: 19, price: 2100000, oldPrice: 2500000, rating: 4.6, reviews: 412, sold: 1890, seller: 3, images: ['https://images.unsplash.com/photo-1585238341267-1cfec2046a55?w=400'], specs: { 'Capacity': '6.2L', 'Power': '2000W' } },
    { name: 'DeLonghi Magnifica S Coffee', category: 33, brand: null, price: 6500000, oldPrice: 7800000, rating: 4.7, reviews: 156, sold: 620, seller: 3, images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400'], specs: { 'Type': 'Fully Automatic', 'Pressure': '15 bar' } },
    { name: 'LG 10kg Washing Machine', category: 33, brand: 6, price: 7800000, oldPrice: 8900000, rating: 4.7, reviews: 189, sold: 940, seller: 3, images: ['https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400'], specs: { 'Capacity': '10kg', 'Motor': 'Direct Drive' } },
    { name: 'Samsung EcoBubble 9kg', category: 33, brand: 2, price: 6900000, oldPrice: 7500000, rating: 4.6, reviews: 142, sold: 720, seller: 3, images: ['https://images.unsplash.com/photo-1626806819282-2c1dc61a5e0c?w=400'], specs: { 'Tech': 'EcoBubble', 'Vibration': 'VRT Plus' } },
    
    // Furniture (5)
    { name: 'IKEA Velvet Green Chesterfield Sofa', category: 31, brand: 10, price: 8900000, oldPrice: 11000000, rating: 4.7, reviews: 42, sold: 110, seller: 3, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'], specs: { 'Material': 'Premium Velvet', 'Seats': '3-seater' } },
    { name: 'IKEA Industrial Oak Dining Table', category: 31, brand: 10, price: 4200000, oldPrice: 5500000, rating: 4.6, reviews: 28, sold: 85, seller: 3, images: ['https://images.unsplash.com/photo-1577145946459-39a587ed522f?w=400'], specs: { 'Material': 'Solid Oak', 'Seats': '6' } },
    { name: 'Ergonomic Mesh Office Chair', category: 31, brand: null, price: 2450000, oldPrice: 2900000, rating: 4.5, reviews: 94, sold: 420, seller: 3, images: ['https://images.unsplash.com/photo-1505797149-43b0ad01f994?w=400'], specs: { 'Material': 'Mesh', 'Height': 'Adjustable' } },
    { name: 'Modern Console Table Walnut', category: 31, brand: null, price: 1850000, oldPrice: 2200000, rating: 4.4, reviews: 54, sold: 180, seller: 3, images: ['https://images.unsplash.com/photo-1579909617827-c9b50f2b8dd0?w=400'] },
    
    // Garden & Decor (4)
    { name: 'Adjustable Garden Tool Set 12pc', category: 34, brand: null, price: 850000, oldPrice: 1100000, rating: 4.3, reviews: 67, sold: 340, seller: 3, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400'] },
    { name: 'LED Garden Lighting Kit', category: 34, brand: null, price: 2900000, oldPrice: 3500000, rating: 4.6, reviews: 123, sold: 450, seller: 3, images: ['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400'] },
    { name: 'Outdoor Lounge Set', category: 34, brand: null, price: 6500000, oldPrice: 8000000, rating: 4.5, reviews: 89, sold: 220, seller: 3, images: ['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400'] },
    { name: 'Decorative Wall Art Canvas Set', category: 32, brand: null, price: 1250000, oldPrice: 1500000, rating: 4.4, reviews: 98, sold: 560, seller: 3, images: ['https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400'] },

    // ===== FASHION (18 products) =====
    // Men's Clothing (6)
    { name: 'Nike Premium Tech Fleece Hoodie', category: 21, brand: 3, price: 850000, oldPrice: 1100000, rating: 4.6, reviews: 320, sold: 1200, seller: 2, images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400'] },
    { name: 'Zara Classic Oxford Shirt Slim Fit', category: 21, brand: 8, price: 350000, oldPrice: 450000, rating: 4.5, reviews: 180, sold: 750, seller: 2, images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400'] },
    { name: 'Under Armour Sport Tee', category: 21, brand: 17, price: 290000, oldPrice: 380000, rating: 4.4, reviews: 450, sold: 1800, seller: 2, images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400'] },
    { name: 'Levi\'s 501 Original Jeans', category: 21, brand: null, price: 650000, oldPrice: 850000, rating: 4.5, reviews: 234, sold: 1100, seller: 2, images: ['https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400'] },
    { name: 'Hugo Boss Formal Blazer', category: 21, brand: null, price: 2100000, oldPrice: 2600000, rating: 4.7, reviews: 112, sold: 280, seller: 2, images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400'] },
    { name: 'Tommy Hilfiger Casual Shorts', category: 21, brand: null, price: 450000, oldPrice: 600000, rating: 4.3, reviews: 112, sold: 450, seller: 2, images: ['https://images.unsplash.com/photo-1506629082632-29d7d0d7b06b?w=400'] },
    
    // Women's Clothing (6)
    { name: 'Elegant Silk Evening Dress', category: 22, brand: null, price: 950000, oldPrice: 1300000, rating: 4.8, reviews: 64, sold: 310, seller: 2, images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'] },
    { name: 'Zara Oversized Wool Coat', category: 22, brand: 8, price: 1800000, oldPrice: 2200000, rating: 4.7, reviews: 120, sold: 540, seller: 2, images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400'] },
    { name: 'H&M Cashmere Cardigan', category: 22, brand: 9, price: 650000, oldPrice: 850000, rating: 4.5, reviews: 210, sold: 920, seller: 2, images: ['https://images.unsplash.com/photo-1611042553365-9b101441c135?w=400'] },
    { name: 'Nike Premium Yoga Leggings', category: 22, brand: 3, price: 550000, oldPrice: 750000, rating: 4.6, reviews: 345, sold: 1600, seller: 2, images: ['https://images.unsplash.com/photo-1506629082632-29d7d0d7b06b?w=400'] },
    { name: 'Classic Linen Summer Dress', category: 22, brand: null, price: 680000, oldPrice: 900000, rating: 4.4, reviews: 89, sold: 420, seller: 2, images: ['https://images.unsplash.com/photo-1595607707441-0183a0d5e559?w=400'] },
    { name: 'Denim Jacket Slim Fit', category: 22, brand: null, price: 890000, oldPrice: 1200000, rating: 4.5, reviews: 176, sold: 680, seller: 2, images: ['https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400'] },
    
    // Shoes (6)
    { name: 'Nike Air Max 270 React', category: 23, brand: 3, price: 1290000, oldPrice: 1590000, rating: 4.6, reviews: 890, sold: 3400, seller: 2, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
    { name: 'Adidas Ultraboost Light', category: 23, brand: 4, price: 1750000, oldPrice: 2100000, rating: 4.8, reviews: 420, sold: 1600, seller: 2, images: ['https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400'] },
    { name: 'Nike Jordan 4 Retro Military Blue', category: 23, brand: 3, price: 2950000, oldPrice: 3500000, rating: 4.9, reviews: 110, sold: 450, seller: 2, images: ['https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=400'] },
    { name: 'Timberland Classic Boots', category: 23, brand: null, price: 2100000, oldPrice: 2600000, rating: 4.7, reviews: 340, sold: 1200, seller: 2, images: ['https://images.unsplash.com/photo-1520639889313-7272a7531c36?w=400'] },
    { name: 'Puma Future Z 1.2 Football', category: 23, brand: 16, price: 1450000, oldPrice: 1850000, rating: 4.5, reviews: 234, sold: 820, seller: 2, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
    { name: 'Converse Chuck Taylor High Top', category: 23, brand: null, price: 650000, oldPrice: 850000, rating: 4.4, reviews: 612, sold: 2100, seller: 2, images: ['https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400'] },

    // ===== BEAUTY & COSMETICS (10 products) =====
    // Skincare (4)
    { name: 'La Mer Creme de la Mer', category: 41, brand: null, price: 3450000, oldPrice: 4000000, rating: 4.9, reviews: 78, sold: 290, seller: 4, images: ['https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'] },
    { name: 'Estee Lauder Night Repair', category: 41, brand: null, price: 1250000, oldPrice: 1600000, rating: 4.8, reviews: 245, sold: 1450, seller: 4, images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'] },
    { name: 'Clinique 3-Step Skincare Set', category: 41, brand: null, price: 890000, oldPrice: 1150000, rating: 4.6, reviews: 189, sold: 650, seller: 4, images: ['https://images.unsplash.com/photo-1596401643250-cf7f5c71c25e?w=400'] },
    { name: 'Olay Regenerist Eye Cream', category: 41, brand: null, price: 450000, oldPrice: 600000, rating: 4.4, reviews: 234, sold: 1200, seller: 4, images: ['https://images.unsplash.com/photo-1570194713408-c66e7ad5e846?w=400'] },
    
    // Fragrances (4)
    { name: 'Dior Sauvage Elixir 100ml', category: 43, brand: null, price: 2100000, oldPrice: 2500000, rating: 4.9, reviews: 312, sold: 1800, seller: 4, images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=400'] },
    { name: 'Chanel No. 5 Parfum', category: 43, brand: null, price: 2450000, oldPrice: 2800000, rating: 4.9, reviews: 156, sold: 670, seller: 4, images: ['https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400'] },
    { name: 'Tom Ford Black Orchid', category: 43, brand: null, price: 1890000, oldPrice: 2300000, rating: 4.7, reviews: 98, sold: 420, seller: 4, images: ['https://images.unsplash.com/photo-1585708372309-f991602a357a?w=400'] },
    { name: 'Marc Jacobs Daisy 100ml', category: 43, brand: null, price: 750000, oldPrice: 1000000, rating: 4.5, reviews: 267, sold: 980, seller: 4, images: ['https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400'] },
    
    // Makeup (2)
    { name: 'MAC Fix+ Full Size', category: 42, brand: null, price: 380000, oldPrice: 480000, rating: 4.6, reviews: 456, sold: 2100, seller: 4, images: ['https://images.unsplash.com/photo-1596401643250-cf7f5c71c25e?w=400'] },
    { name: 'Urban Decay Naked Palettes', category: 42, brand: null, price: 890000, oldPrice: 1200000, rating: 4.7, reviews: 234, sold: 1450, seller: 4, images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400'] },

    // ===== SPORTS & OUTDOORS (10 products) =====
    // Fitness (4)
    { name: 'Specialized Road Bike Carbon', category: 51, brand: null, price: 18500000, oldPrice: 22000000, rating: 4.9, reviews: 34, sold: 62, seller: 5, images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400'] },
    { name: 'Wilson Pro Staff Tennis Racket', category: 51, brand: null, price: 1850000, oldPrice: 2400000, rating: 4.7, reviews: 62, sold: 340, seller: 5, images: ['https://images.unsplash.com/photo-1595435017056-b08892ea466a?w=400'] },
    { name: 'Premium Yoga Mat 6mm', category: 51, brand: null, price: 450000, oldPrice: 600000, rating: 4.5, reviews: 178, sold: 820, seller: 5, images: ['https://images.unsplash.com/photo-1606868795582-928356344275?w=400'] },
    { name: 'Power Training Kettlebell Set', category: 51, brand: null, price: 2100000, oldPrice: 2600000, rating: 4.6, reviews: 145, sold: 490, seller: 5, images: ['https://images.unsplash.com/photo-1534090239218-52c91e73b187?w=400'] },
    
    // Outdoor (3)
    { name: 'Camping Tent 4-Person', category: 52, brand: null, price: 1890000, oldPrice: 2400000, rating: 4.7, reviews: 89, sold: 310, seller: 5, images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400'] },
    { name: 'Hiking Backpack 65L', category: 52, brand: null, price: 2800000, oldPrice: 3400000, rating: 4.6, reviews: 123, sold: 450, seller: 5, images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'] },
    { name: 'Outdoor Camping Stove', category: 52, brand: null, price: 850000, oldPrice: 1100000, rating: 4.4, reviews: 67, sold: 240, seller: 5, images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400'] },
    
    // Sportswear (3)
    { name: 'Adidas Climacool Running Shorts', category: 53, brand: 4, price: 390000, oldPrice: 550000, rating: 4.4, reviews: 234, sold: 890, seller: 5, images: ['https://images.unsplash.com/photo-1506629082632-29d7d0d7b06b?w=400'] },
    { name: 'Nike MythBuster Running Top', category: 53, brand: 3, price: 650000, oldPrice: 850000, rating: 4.5, reviews: 178, sold: 650, seller: 5, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'] },
    { name: 'Compression Sports Socks 6-Pack', category: 53, brand: null, price: 280000, oldPrice: 380000, rating: 4.3, reviews: 345, sold: 1200, seller: 5, images: ['https://images.unsplash.com/photo-1587563871519-503a810c9e1d?w=400'] },

    // ===== KIDS & TOYS (10 products) =====
    { name: 'LEGO Star Wars Millennium Falcon', category: 61, brand: null, price: 8500000, oldPrice: 10000000, rating: 5.0, reviews: 84, sold: 215, seller: 6, images: ['https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=400'] },
    { name: 'Sony PlayStation 5 Console Slim', category: 61, brand: 5, price: 6500000, oldPrice: 7500000, rating: 4.8, reviews: 450, sold: 2900, seller: 6, images: ['https://images.unsplash.com/photo-1606813907291-d86ebb9c74ad?w=400'] },
    { name: 'Nintendo Switch OLED Model', category: 61, brand: null, price: 3900000, oldPrice: 4500000, rating: 4.7, reviews: 312, sold: 1450, seller: 6, images: ['https://images.unsplash.com/photo-1578303372217-b7a9fb24aa45?w=400'] },
    { name: 'Kids Robot Vacuum Cleaner', category: 62, brand: null, price: 1230000, oldPrice: 1500000, rating: 4.4, reviews: 78, sold: 210, seller: 6, images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400'] },
    { name: 'Baby Monitor 1080p HD', category: 62, brand: null, price: 890000, oldPrice: 1150000, rating: 4.5, reviews: 145, sold: 520, seller: 6, images: ['https://images.unsplash.com/photo-1515978435890-dbd8001db8e3?w=400'] },
    { name: 'Kids Learning Tablet 10"', category: 62, brand: null, price: 1850000, oldPrice: 2300000, rating: 4.3, reviews: 92, sold: 340, seller: 6, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
    { name: 'Magnetic Building Blocks 200pc', category: 61, brand: null, price: 650000, oldPrice: 850000, rating: 4.6, reviews: 267, sold: 1100, seller: 6, images: ['https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=400'] },
    { name: 'Kids Electric Scooter', category: 63, brand: null, price: 2100000, oldPrice: 2700000, rating: 4.5, reviews: 134, sold: 450, seller: 6, images: ['https://images.unsplash.com/photo-1535016066723-26f22fe706ae?w=400'] },
    { name: 'Children\'s Bicycle 20"', category: 63, brand: null, price: 1450000, oldPrice: 1850000, rating: 4.4, reviews: 89, sold: 320, seller: 6, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400'] },
    { name: 'Kids Roller Skate LED', category: 63, brand: null, price: 980000, oldPrice: 1250000, rating: 4.3, reviews: 76, sold: 240, seller: 6, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },

    // ===== BOOKS (6 products) =====
    { name: 'Thinking Fast and Slow', category: 8, brand: null, price: 180000, oldPrice: 250000, rating: 4.8, reviews: 345, sold: 1200, seller: 7, images: ['https://images.unsplash.com/photo-1507842217343-583f20270319?w=400'] },
    { name: 'History of Uzbekistan', category: 8, brand: null, price: 150000, oldPrice: 200000, rating: 4.6, reviews: 178, sold: 680, seller: 7, images: ['https://images.unsplash.com/photo-1495446815901-a7297e492205?w=400'] },
    { name: 'Modern Psychology 2nd Ed', category: 8, brand: null, price: 280000, oldPrice: 350000, rating: 4.7, reviews: 112, sold: 420, seller: 7, images: ['https://images.unsplash.com/photo-1507842217343-583f20270319?w=400'] },
    { name: 'Business Growth Strategies', category: 8, brand: null, price: 220000, oldPrice: 300000, rating: 4.5, reviews: 89, sold: 340, seller: 7, images: ['https://images.unsplash.com/photo-1543002588-d83cea6bea93?w=400'] },
    { name: 'Science Encyclopedia Set', category: 8, brand: null, price: 580000, oldPrice: 800000, rating: 4.7, reviews: 67, sold: 210, seller: 7, images: ['https://images.unsplash.com/photo-1507842217343-583f20270319?w=400'] },
    { name: 'Fiction Best Seller Bundle', category: 8, brand: null, price: 420000, oldPrice: 550000, rating: 4.6, reviews: 234, sold: 890, seller: 7, images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400'] },

    // ===== GROCERIES (8 products) =====
    { name: 'Organic Roasted Arabica 1kg', category: 9, brand: null, price: 185000, oldPrice: 250000, rating: 4.7, reviews: 210, sold: 3400, seller: 3, images: ['https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400'] },
    { name: 'Extra Virgin Olive Oil 1L', category: 9, brand: null, price: 145000, oldPrice: 195000, rating: 4.8, reviews: 145, sold: 1200, seller: 3, images: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400'] },
    { name: 'Organic Green Tea 100g', category: 9, brand: null, price: 95000, oldPrice: 140000, rating: 4.6, reviews: 89, sold: 560, seller: 3, images: ['https://images.unsplash.com/photo-1597318186725-1d14d2cde640?w=400'] },
    { name: 'Raw Honey 500ml', category: 9, brand: null, price: 280000, oldPrice: 350000, rating: 4.8, reviews: 156, sold: 890, seller: 3, images: ['https://images.unsplash.com/photo-1587059352693-f8e83c5cef1c?w=400'] },
    { name: 'Almond Butter Organic 500g', category: 9, brand: null, price: 320000, oldPrice: 400000, rating: 4.7, reviews: 123, sold: 620, seller: 3, images: ['https://images.unsplash.com/photo-1535684611815-0a3fb3ee68cc?w=400'] },
    { name: 'Gourmet Dark Chocolate 85%', category: 9, brand: null, price: 165000, oldPrice: 220000, rating: 4.6, reviews: 234, sold: 1100, seller: 3, images: ['https://images.unsplash.com/photo-1599599810694-b5ac4dd64e1d?w=400'] },
    { name: 'Cold Pressed Coconut Oil 500ml', category: 9, brand: null, price: 210000, oldPrice: 280000, rating: 4.6, reviews: 98, sold: 450, seller: 3, images: ['https://images.unsplash.com/photo-1580951918321-0e56f14afe68?w=400'] },
    { name: 'Premium Spice Collection', category: 9, brand: null, price: 420000, oldPrice: 550000, rating: 4.7, reviews: 145, sold: 680, seller: 3, images: ['https://images.unsplash.com/photo-1596049121326-8c0ad3c685e9?w=400'] },

    // ===== AUTOMOTIVE (5 products) =====
    { name: 'Car Phone Mount Magnetic', category: 7, brand: null, price: 185000, oldPrice: 280000, rating: 4.6, reviews: 456, sold: 2100, seller: 1, images: ['https://images.unsplash.com/photo-1606611013016-969c19d4a2a5?w=400'] },
    { name: 'Premium Car Seat Covers', category: 7, brand: null, price: 890000, oldPrice: 1200000, rating: 4.5, reviews: 234, sold: 680, seller: 1, images: ['https://images.unsplash.com/photo-1581092380755-40163dc56723?w=400'] },
    { name: 'Dash Camera 4K', category: 7, brand: null, price: 1890000, oldPrice: 2400000, rating: 4.7, reviews: 178, sold: 450, seller: 1, images: ['https://images.unsplash.com/photo-1606813907291-d86ebb9c74ad?w=400'] },
    { name: 'Car Air Purifier', category: 7, brand: null, price: 450000, oldPrice: 600000, rating: 4.4, reviews: 89, sold: 320, seller: 1, images: ['https://images.unsplash.com/photo-1587214382346-9ec3e4a0ca61?w=400'] },
    { name: 'All-Weather Floor Mats', category: 7, brand: null, price: 680000, oldPrice: 900000, rating: 4.3, reviews: 145, sold: 520, seller: 1, images: ['https://images.unsplash.com/photo-1581092380755-40163dc56723?w=400'] },

    // ===== PETS (6 products) =====
    { name: 'Premium Dog Food 10kg', category: 10, brand: null, price: 580000, oldPrice: 750000, rating: 4.6, reviews: 198, sold: 890, seller: 3, images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'] },
    { name: 'Cat Litter Box Auto Clean', category: 10, brand: null, price: 2100000, oldPrice: 2600000, rating: 4.7, reviews: 134, sold: 320, seller: 3, images: ['https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400'] },
    { name: 'Pet Grooming Kit 15pc', category: 10, brand: null, price: 890000, oldPrice: 1150000, rating: 4.5, reviews: 112, sold: 450, seller: 3, images: ['https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400'] },
    { name: 'Interactive Pet Toy', category: 10, brand: null, price: 450000, oldPrice: 600000, rating: 4.4, reviews: 189, sold: 720, seller: 3, images: ['https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400'] },
    { name: 'Pet Water Fountain', category: 10, brand: null, price: 680000, oldPrice: 850000, rating: 4.6, reviews: 156, sold: 540, seller: 3, images: ['https://images.unsplash.com/photo-1612536315141-3517ae1e0a80?w=400'] },
    { name: 'Luxury Pet Bed Orthopedic', category: 10, brand: null, price: 1450000, oldPrice: 1850000, rating: 4.7, reviews: 98, sold: 380, seller: 3, images: ['https://images.unsplash.com/photo-1599623123271-23eb111250d9?w=400'] },

    // ===== ADDITIONAL BRAND PRODUCTS (Ensuring all brands have products) =====
    { name: 'Canon EOS R5 Mirrorless', category: 1, brand: 12, price: 45000000, oldPrice: 49000000, rating: 4.9, reviews: 45, sold: 120, seller: 1, images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400'] },
    { name: 'Puma RS-X Reinvent', category: 23, brand: 16, price: 1100000, oldPrice: 1400000, rating: 4.6, reviews: 156, sold: 890, seller: 2, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
    { name: 'New Balance 574 Classic', category: 23, brand: 18, price: 1250000, oldPrice: 1550000, rating: 4.7, reviews: 210, sold: 1100, seller: 2, images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=400'] },
    { name: 'Panasonic OLED 4K TV 65"', category: 1, brand: 20, price: 18900000, oldPrice: 21000000, rating: 4.8, reviews: 67, sold: 145, seller: 1, images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400'] },
    { name: 'Prada Saffiano Leather Bag', category: 22, brand: 21, price: 24000000, oldPrice: 28000000, rating: 4.9, reviews: 23, sold: 45, seller: 2, images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400'] },
    { name: 'Rolex Submariner Date', category: 22, brand: 22, price: 150000000, oldPrice: 165000000, rating: 5.0, reviews: 12, sold: 8, seller: 2, images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400'] },
    { name: 'Bosch Professional Drill', category: 34, brand: 23, price: 2100000, oldPrice: 2500000, rating: 4.8, reviews: 134, sold: 560, seller: 3, images: ['https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400'] },
    { name: 'Nespresso Nestle Coffee Pods', category: 9, brand: 24, price: 120000, oldPrice: 150000, rating: 4.7, reviews: 890, sold: 5600, seller: 3, images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'] },
    { name: 'Pepsi Blue 500ml (6-Pack)', category: 9, brand: 25, price: 45000, oldPrice: 55000, rating: 4.5, reviews: 1200, sold: 12000, seller: 3, images: ['https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400'] },
    { name: 'Coca-Cola Zero 500ml (6-Pack)', category: 9, brand: 26, price: 46000, oldPrice: 56000, rating: 4.6, reviews: 1500, sold: 15000, seller: 3, images: ['https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400'] },
    { name: 'Toyota Car Keychain Leather', category: 7, brand: 27, price: 85000, oldPrice: 110000, rating: 4.4, reviews: 45, sold: 230, seller: 1, images: ['https://images.unsplash.com/photo-1581092380755-40163dc56723?w=400'] },
    { name: 'BMW Performance Oil 5L', category: 7, brand: 28, price: 750000, oldPrice: 900000, rating: 4.8, reviews: 112, sold: 450, seller: 1, images: ['https://images.unsplash.com/photo-1606611013016-969c19d4a2a5?w=400'] },
    { name: 'Mercedes-Benz Fragrance', category: 43, brand: 29, price: 1450000, oldPrice: 1850000, rating: 4.7, reviews: 34, sold: 120, seller: 4, images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=400'] },

    // ===== NARXIGA JAVOB (Category 777) - Market Beating Prices =====
    { name: 'iPhone 15 Pro (Bozordan Arzon!)', category: 777, brand: 1, price: 11500000, oldPrice: 14500000, rating: 4.9, reviews: 850, sold: 4500, seller: 1, images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400'] },
    { name: 'AirPods Pro 2 (Chegirma!)', category: 777, brand: 1, price: 1800000, oldPrice: 2800000, rating: 4.8, reviews: 1200, sold: 8900, seller: 1, images: ['https://images.unsplash.com/photo-1588423770570-2207f6f42a20?w=400'] },
    { name: 'Samsung 50" Crystal UHD', category: 777, brand: 2, price: 4200000, oldPrice: 5800000, rating: 4.7, reviews: 450, sold: 1200, seller: 1, images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400'] },
    { name: 'Nike Revolution 6 (Super Narx)', category: 777, brand: 3, price: 450000, oldPrice: 850000, rating: 4.6, reviews: 2300, sold: 15400, seller: 2, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
  ];


  const vettedImages = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    'https://images.unsplash.com/photo-1526170315870-ef682c4748a1',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    'https://images.unsplash.com/photo-1583394838336-acd97773dbf9',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d',
    'https://images.unsplash.com/photo-1606813907291-d86ebb9c74ad',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12',
    'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60',
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
    'https://images.unsplash.com/photo-1504274066654-fa71435e2986',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb',
    'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77',
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519',
    'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858',
    'https://images.unsplash.com/photo-1595246140625-573b715d11dc'
  ];

  const expandedTemplates = [...templates];
  const adjectives = ['Premium', 'Pro', 'Max', 'Ultra', 'Super', 'Smart', 'Eco', 'Klassik', 'Yangi', 'Original', 'Global', 'Luxury', 'Eksklyuziv'];
  const baseNames = ['Qurilma', 'To\'plam', 'Aksessuar', 'Model X', 'Edition', 'Versiya', 'Pro Max', 'Series 9', 'Lite'];
  
  // Generate 300 additional products
  for(let i = 0; i < 300; i++) {
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const base = baseNames[Math.floor(Math.random() * baseNames.length)];
    const newPrice = randomTemplate.price * (0.5 + Math.random() * 1.5); // Random price between 50% to 200% of base
    
    expandedTemplates.push({
      ...randomTemplate,
      name: `${adj} ${randomTemplate.name.split(' ')[0] || 'Mahsulot'} ${base} ${Math.floor(Math.random() * 100) + 1}`,
      price: Math.floor(newPrice / 1000) * 1000,
      oldPrice: Math.random() > 0.3 ? Math.floor(newPrice * (1.1 + Math.random() * 0.4) / 1000) * 1000 : null,
      sold: Math.floor(Math.random() * 5000),
      reviews: Math.floor(Math.random() * 1000),
      rating: 3.5 + Math.random() * 1.5,
      isGenerated: true // To help differentiate if needed
    });
  }

  MOCK_DATA.products = expandedTemplates.map((t, i) => {
    const randomVettedImg = vettedImages[i % vettedImages.length] + '?auto=format&fit=crop&q=80&w=600';
    return {
      id: i + 1,
      name: t.name,
      slug: t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') + (t.isGenerated ? `-${i}` : ''),
      category: t.category,
      brand: t.brand,
      seller: MOCK_DATA.sellers.find(s => s.id === t.seller),
      price: t.price,
      oldPrice: t.oldPrice,
      discount: t.oldPrice ? Math.round((1 - t.price / t.oldPrice) * 100) : 0,
      rating: Number(t.rating.toFixed(1)),
      reviewCount: t.reviews,
      soldCount: t.sold,
      images: [randomVettedImg, ...t.images],
      colors: t.colors || [],
      sizes: t.sizes || [],
      specs: t.specs || {},
      inStock: true,
      stockCount: Math.floor(Math.random() * 500) + 10,
      isNew: i % 3 === 0,
      isFlashSale: i < 12,
      installment: t.price > 500000 ? `dan ${new Intl.NumberFormat('uz-UZ').format(Math.round(t.price / 12))} so'm/oyiga` : null,
      description: `${t.name} bilan yuqori sifatni his eting. Barcha detallarga e'tibor qaratilgan holda ishlab chiqilgan ushbu mahsulot ajoyib ishlash va uslubni taqdim etadi. Eng yaxshisini xohlaydiganlar uchun juda mos. Sanoatda yangi standartlarni o'rnatuvchi ilg'or texnologiyalar va materiallarni o'z ichiga oladi.`,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });
})();

// Orders
MOCK_DATA.orders = [
  {
    id: 'ORD-2024-001', userId: 1, status: 'delivered',
    items: [
      { product: MOCK_DATA.products[0], qty: 1, price: MOCK_DATA.products[0].price },
      { product: MOCK_DATA.products[7], qty: 1, price: MOCK_DATA.products[7].price },
    ],
    total: MOCK_DATA.products[0].price + MOCK_DATA.products[7].price,
    address: MOCK_DATA.addresses[0], payment: 'Visa **** 4242', createdAt: '2024-03-15T10:30:00Z',
    timeline: [
      { status: 'Order Placed', time: 'Mar 15, 10:30 AM', completed: true },
      { status: 'Payment Confirmed', time: 'Mar 15, 10:32 AM', completed: true },
      { status: 'Processing', time: 'Mar 15, 11:00 AM', completed: true },
      { status: 'Shipped', time: 'Mar 16, 09:00 AM', completed: true },
      { status: 'Delivered', time: 'Mar 18, 02:30 PM', completed: true },
    ]
  },
  {
    id: 'ORD-2024-002', userId: 1, status: 'shipping',
    items: [{ product: MOCK_DATA.products[15], qty: 1, price: MOCK_DATA.products[15].price }],
    total: MOCK_DATA.products[15].price,
    address: MOCK_DATA.addresses[0], payment: 'Click', createdAt: '2024-03-20T14:00:00Z',
    timeline: [
      { status: 'Order Placed', time: 'Mar 20, 02:00 PM', completed: true },
      { status: 'Payment Confirmed', time: 'Mar 20, 02:05 PM', completed: true },
      { status: 'Processing', time: 'Mar 20, 03:00 PM', completed: true },
      { status: 'Shipped', time: 'Mar 21, 10:00 AM', completed: true, current: true },
      { status: 'Delivered', time: 'Expected Mar 23', completed: false },
    ]
  },
  {
    id: 'ORD-2024-003', userId: 1, status: 'processing',
    items: [
      { product: MOCK_DATA.products[25], qty: 1, price: MOCK_DATA.products[25].price },
      { product: MOCK_DATA.products[27], qty: 2, price: MOCK_DATA.products[27].price },
    ],
    total: MOCK_DATA.products[25].price + MOCK_DATA.products[27].price * 2,
    address: MOCK_DATA.addresses[1], payment: 'Payme', createdAt: '2024-03-22T09:15:00Z',
    timeline: [
      { status: 'Order Placed', time: 'Mar 22, 09:15 AM', completed: true },
      { status: 'Payment Confirmed', time: 'Mar 22, 09:20 AM', completed: true },
      { status: 'Processing', time: 'Mar 22, 10:00 AM', completed: false, current: true },
      { status: 'Shipped', time: 'Pending', completed: false },
      { status: 'Delivered', time: 'Pending', completed: false },
    ]
  },
];

// Reviews
MOCK_DATA.reviews = [];
const reviewAuthors = ['Aziz K.', 'Nodira M.', 'Jasur R.', 'Dilnoza S.', 'Sardor T.', 'Malika N.', 'Bobur A.', 'Gulnora H.', 'Timur Y.', 'Sitora B.'];
const reviewTexts = [
  'Excellent product! Exactly as described. Fast delivery and great packaging. Very impressed with the quality.',
  'Very good quality for the price. I would recommend this to anyone looking for value. Five stars!',
  'The product exceeded my expectations. Will definitely buy from this seller again. Outstanding service.',
  'Good product but delivery took a bit longer than expected. Overall satisfied with the purchase.',
  'Amazing quality! My family loves it. The color is even better in person. Highly recommended.',
  'Decent product. Works as expected. Nothing extraordinary but does the job well for the price.',
  'Absolutely love this! Great build quality, premium materials, and fast shipping. Will order more.',
  'Perfect gift choice. The recipient was very happy. Packaging was beautiful and secure.',
];

MOCK_DATA.products.forEach(product => {
  const numReviews = Math.floor(Math.random() * 4) + 1;
  for (let i = 0; i < numReviews; i++) {
    MOCK_DATA.reviews.push({
      id: MOCK_DATA.reviews.length + 1,
      productId: product.id,
      author: reviewAuthors[Math.floor(Math.random() * reviewAuthors.length)],
      rating: Math.floor(Math.random() * 2) + 4,
      text: reviewTexts[Math.floor(Math.random() * reviewTexts.length)],
      date: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      helpful: Math.floor(Math.random() * 20),
    });
  }
});

// Admin statistics
MOCK_DATA.adminStats = {
  totalRevenue: 2456000000,
  totalOrders: 15420,
  totalUsers: 45600,
  totalSellers: 234,
  pendingApprovals: 12,
  pendingProducts: 34,
  monthlyRevenue: [180, 220, 190, 280, 320, 290, 350, 310, 380, 420, 390, 450].map(v => v * 1000000),
  ordersByStatus: { delivered: 12400, shipping: 1800, processing: 820, cancelled: 400 },
  topCategories: [
    { name: 'Elektronika', sales: 890000000, orders: 5600 },
    { name: 'Moda', sales: 560000000, orders: 4200 },
    { name: 'Uy va Bog\'', sales: 340000000, orders: 2100 },
    { name: 'Go\'zallik', sales: 280000000, orders: 1800 },
    { name: 'Sport', sales: 180000000, orders: 1200 },
  ],
  recentSellerApplications: [
    { id: 101, name: 'Premium Store', email: 'premium@shop.uz', date: '2024-03-22', status: 'pending' },
    { id: 102, name: 'Digital Zone', email: 'digital@zone.uz', date: '2024-03-21', status: 'pending' },
    { id: 103, name: 'Fashion Forward', email: 'ff@fashion.uz', date: '2024-03-20', status: 'approved' },
  ],
};

// Helper: format price in UZS
function formatPrice(price) {
  if (typeof price !== 'number') price = Number(price) || 0;
  return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}

// Helper: generate stars HTML (SVG-based)
function generateStars(rating) {
  let html = '<div class="rating">';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<svg width="14" height="14" style="color:#fbbf24;"><use href="#icon-star-filled"/></svg>';
    } else {
      html += '<svg width="14" height="14" style="color:#d1d5db;"><use href="#icon-star-filled"/></svg>';
    }
  }
  html += '</div>';
  return html;
}

// Helper: get category icon SVG
function getCatIcon(cat, size = 28) {
  const iconId = cat.iconId || CAT_ICONS[cat.id] || 'shopping-bag';
  return `<svg width="${size}" height="${size}" style="color:${cat.color || 'var(--primary-500)'}"><use href="#icon-${iconId}"/></svg>`;
}
