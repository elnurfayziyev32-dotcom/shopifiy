const fs = require('fs');
const path = require('path');

const dir = 'C:\\Users\\Asliddin\\Desktop\\Shopifiy';

const replacements = [
  // Names
  [/Bozor Global Marketplace/gi, "SavdoUz Onlayn Bozori"],
  [/\bBozor\b/g, "SavdoUz"],
  [/\bnexmart\b/gi, "SavdoUz"],
  [/\bNexMart\b/g, "SavdoUz"],
  [/>N</g, ">S<"], // Logo icon text
  [/lang="en"/g, 'lang="uz"'],

  // index.html specific headers
  [/Global Marketplace/g, "Onlayn Savdo Maydonchasi"],
  [/Shop Everything Online/g, "Barchasini Onlayn Xarid Qiling"],
  [/Uzbekistan's trusted online marketplace/g, `O'zbekistonning ishonchli onlayn bozori`],
  [/Shop millions of products/g, "Millionlab mahsulotlarni xarid qiling"],

  // data.js specific
  [/'Electronics'/g, "'Elektronika'"],
  [/'Smartphones'/g, "'Smartfonlar'"],
  [/'Laptops'/g, "'Noutbuklar'"],
  [/'Tablets'/g, "'Planshetlar'"],
  [/'Headphones'/g, "'Quloqchinlar'"],
  [/'Cameras'/g, "'Kameralar'"],
  [/'Smartwatches'/g, "'Aqlli soatlar'"],
  [/'Fashion'/g, "'Moda'"],
  [/'Men\\'s Clothing'/g, `'Erkaklar kiyimlari'`],
  [/'Women\\'s Clothing'/g, `'Ayollar kiyimlari'`],
  [/'Shoes'/g, "'Poyabzallar'"],
  [/'Bags'/g, "'Sumkalar'"],
  [/'Accessories'/g, "'Aksessuarlar'"],
  [/'Home & Garden'/g, `'Uy va Bog\\''`], // escaped single quote for string
  [/'Furniture'/g, "'Mebel'"],
  [/'Decor'/g, "'Dekor'"],
  [/'Kitchen'/g, "'Oshxona'"],
  [/'Garden'/g, `'Bog\\''`],
  [/'Beauty'/g, `'Go\\'zallik'`],
  [/'Skincare'/g, "'Teri parvarishi'"],
  [/'Makeup'/g, "'Makiyaj'"],
  [/'Fragrances'/g, "'Atirlar'"],
  [/'Sports'/g, "'Sport'"],
  [/'Fitness'/g, "'Fitnes'"],
  [/'Outdoor'/g, "'Ochiq havo'"],
  [/'Sportswear'/g, "'Sport kiyimlari'"],
  [/'Kids & Baby'/g, "'Bolalar uchun'"],
  [/'Toys'/g, `'O\\'yinchoqlar'`],
  [/'Baby Care'/g, "'Chaqaloqlar parvarishi'"],
  [/'Kids Fashion'/g, "'Bolalar modasi'"],
  [/'Automotive'/g, "'Avtomobil'"],
  [/'Books'/g, "'Kitoblar'"],
  [/'Groceries'/g, "'Oziq-ovqat'"],
  [/'Pets'/g, "'Uy hayvonlari'"],

  // banners in data.js
  [/'Summer Sale Up To 70% Off'/g, "'Yozgi Chegirmalar 70% Gacha'"],
  [/'Shop the best deals on electronics, fashion & more'/g, "'Elektronika, moda va boshqalarda eng yaxshi takliflar'"],
  [/'Shop Now'/g, "'Xarid qilish'"],
  [/'New Arrivals Collection'/g, `'Yangi to\\'plamlar'`],
  [/'Discover the latest trends in fashion'/g, `'Modadagi eng so\\'nggi trendlar'`],
  [/'Explore'/g, "'Kashf qilish'"],
  [/'Tech Week Specials'/g, "'Texnologiya haftaligi'"],
  [/'Save big on smartphones, laptops and gadgets'/g, "'Smartfon va noutbuklarda katta tejash'"],
  [/'View Deals'/g, `'Takliflarni ko\\'rish'`],

  // notifications
  [/'Order Shipped'/g, "'Buyurtma yuborildi'"],
  [/'Your order #ORD-2024-001 has been shipped'/g, "'Sizning #ORD-2024-001 buyurtmangiz yuborildi'"],
  [/'hours ago'/g, "'soat oldin'"],
  [/'Flash Sale Starting!'/g, "'Tezkor sotuv boshlanmoqda!'"],
  [/"Don't miss our biggest sale of the season"/g, `"Mavsumning eng katta chegirmasini o'tkazib yubormang"`],
  [/'Review Approved'/g, "'Sharh tasdiqlandi'"],
  [/'Your review for iPhone 15 Pro has been published'/g, "'iPhone 15 Pro uchun sharhingiz nashr etildi'"],
  [/'day ago'/g, "'kun oldin'"],
  [/'days ago'/g, "'kun oldin'"],
  [/'Delivery Confirmed'/g, "'Yetkazib berish tasdiqlandi'"],
  [/'Your order #ORD-2024-003 has been delivered'/g, "'Sizning #ORD-2024-003 buyurtmangiz yetkazib berildi'"],

  // Misc components / text
  [/>New Arrivals</g, ">Yangi kelganlar<"],
  [/>Best Sellers</g, ">Eng ko'p sotilganlar<"],
  [/View all results for/g, "Barcha natijalarni ko'rish"],
  [/No products found/g, "Mahsulot topilmadi"],
  [/Page Not Found/g, "Sahifa topilmadi"],
  [/The page you're looking for doesn't exist or has been moved./g, `Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.`],
  [/>Go Home</g, ">Asosiy sahifaga qaytish<"],
  [/'Empty Cart'/g, `'Savat bo\\'sh'`],
  [/'Your cart is empty'/g, `'Sizning savatingiz bo\\'sh'`],

  [/Fast delivery, 30-day returns, buyer protection/g, "Tez yuk yetkazish, 30 kunlik qaytarish, xaridor himoyasi"],
  [/online shopping, electronics, fashion, home appliances, beauty, /g, "onlayn xarid, elektronika, kiyimlar, uy jihozlari, go'zallik, "]
];

function translateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;
  
  for (const [regex, replacement] of replacements) {
    newContent = newContent.replace(regex, replacement);
  }
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Translated:', path.basename(filePath));
  }
}

const filesToTranslate = [
  'index.html',
  'js/app.js',
  'js/components.js',
  'js/data.js',
  'js/pages.js',
  'js/pages-user.js',
  'js/pages-admin.js'
];

filesToTranslate.forEach(relPath => {
  const fullPath = path.join(dir, relPath);
  if (fs.existsSync(fullPath)) {
    translateFile(fullPath);
  } else {
    console.log('File not found:', fullPath);
  }
});
