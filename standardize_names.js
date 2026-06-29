const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js/data.js');
let content = fs.readFileSync(filePath, 'utf8');

const replacements = [
  // Smartphones
  ["name: 'iPhone 15 Pro Max 256GB'", "name: 'Apple iPhone 15 Pro Max 256GB'"],
  ["name: 'iPhone 15 Standard 128GB'", "name: 'Apple iPhone 15 Standard 128GB'"],
  ["name: 'Nothing Phone (2)'", "name: 'Xiaomi Nothing Phone (2)'"],
  
  // Laptops  
  ['name: \'MacBook Pro 14" M3 Pro\'', 'name: \'Apple MacBook Pro 14" M3 Pro\''],
  ["name: 'ASUS ROG Strix G16 Gaming'", "name: 'Asus ROG Strix G16 Gaming'"],
  
  // Tablets
  ['name: \'iPad Pro 12.9" M2\'', 'name: \'Apple iPad Pro 12.9" M2\''],
  
  // Kitchen/Home
  ["name: 'Velvet Green Chesterfield Sofa'", "name: 'IKEA Velvet Green Chesterfield Sofa'"],
  ["name: 'Industrial Oak Dining Table'", "name: 'IKEA Industrial Oak Dining Table'"],
  
  // Fashion
  ["name: 'Premium Tech Fleece Hoodie'", "name: 'Nike Premium Tech Fleece Hoodie'"],
  ["name: 'Classic Oxford Shirt Slim Fit'", "name: 'Zara Classic Oxford Shirt Slim Fit'"],
  ["name: 'Premium Yoga Leggings'", "name: 'Nike Premium Yoga Leggings'"],
  ["name: 'Jordan 4 Retro Military Blue'", "name: 'Nike Jordan 4 Retro Military Blue'"],
  ["name: 'Classic Timberland Boots'", "name: 'Timberland Classic Boots'"],
  
  // Games/Electronics
  ["name: 'PlayStation 5 Console Slim'", "name: 'Sony PlayStation 5 Console Slim'"],
  
  // Additional brand consistency
  ["name: 'Canon EOS R5 Mirrorless'", "name: 'Canon EOS R5 Mirrorless'"],
  ["name: 'Puma RS-X Reinvent'", "name: 'Puma RS-X Reinvent'"],
  ["name: 'New Balance 574 Classic'", "name: 'New Balance 574 Classic'"],
  ['name: \'Panasonic OLED 4K TV 65"\'', 'name: \'Panasonic OLED 4K TV 65"\''],
  ["name: 'Bosch Professional Drill'", "name: 'Bosch Professional Drill'"],
];

let changeCount = 0;
replacements.forEach(([oldVal, newVal]) => {
  if (content.includes(oldVal)) {
    content = content.split(oldVal).join(newVal);
    changeCount++;
    console.log(`✓ Updated: ${oldVal.substring(0, 50)}...`);
  }
});

fs.writeFileSync(filePath, content, 'utf8');
console.log(`\n✅ Standardization Complete! Made ${changeCount} updates.`);
