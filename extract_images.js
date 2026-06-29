const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js/data.js');
const content = fs.readFileSync(filePath, 'utf8');

// Extract all image URLs from the products
const imagePattern = /images:\s*\[\s*'([^']+)'/g;
const images = [];
let match;

while ((match = imagePattern.exec(content)) !== null) {
  images.push(match[1]);
}

// Remove duplicates
const uniqueImages = [...new Set(images)];

console.log('\n📸 BARCHA MAHSULOT RASMLARI\n');
console.log('=' .repeat(80));
console.log(`Jami noyob rasm URL: ${uniqueImages.length}\n`);

uniqueImages.forEach((url, index) => {
  console.log(`${index + 1}. ${url}`);
});

console.log('\n' + '='.repeat(80));
console.log(`✅ Jami: ${uniqueImages.length} noyob rasm URL topildi\n`);

// Save to file
const outputFile = path.join(__dirname, 'images_list.txt');
let content_out = '📸 BARCHA MAHSULOT RASMLARI\n';
content_out += '='.repeat(80) + '\n\n';
content_out += `Jami noyob rasm URL: ${uniqueImages.length}\n\n`;

uniqueImages.forEach((url, index) => {
  content_out += `${index + 1}. ${url}\n`;
});

fs.writeFileSync(outputFile, content_out, 'utf8');
console.log(`📄 Saqlandi: images_list.txt`);
