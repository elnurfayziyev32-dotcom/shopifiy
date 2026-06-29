#!/bin/bash
cd "c:\Users\NOUT ELECTRONICS\Desktop\Shopifiy"

# Convert backslashes to forward slashes for bash
FILE="js/data.js"

# Make replacements
sed -i "s/name: 'iPhone 15 Pro Max 256GB'/name: 'Apple iPhone 15 Pro Max 256GB'/g" "$FILE"
sed -i "s/name: 'iPhone 15 Standard 128GB'/name: 'Apple iPhone 15 Standard 128GB'/g" "$FILE"
sed -i "s/name: 'Nothing Phone (2)'/name: 'Xiaomi Nothing Phone (2)'/g" "$FILE"
sed -i "s/name: 'MacBook Pro/name: 'Apple MacBook Pro/g" "$FILE"
sed -i "s/name: 'ASUS ROG Strix G16 Gaming'/name: 'Asus ROG Strix G16 Gaming'/g" "$FILE"
sed -i "s/name: 'iPad Pro/name: 'Apple iPad Pro/g" "$FILE"
sed -i "s/name: 'Velvet Green Chesterfield Sofa'/name: 'IKEA Velvet Green Chesterfield Sofa'/g" "$FILE"
sed -i "s/name: 'Industrial Oak Dining Table'/name: 'IKEA Industrial Oak Dining Table'/g" "$FILE"
sed -i "s/name: 'Premium Tech Fleece Hoodie'/name: 'Nike Premium Tech Fleece Hoodie'/g" "$FILE"
sed -i "s/name: 'Classic Oxford Shirt Slim Fit'/name: 'Zara Classic Oxford Shirt Slim Fit'/g" "$FILE"
sed -i "s/name: 'Premium Yoga Leggings'/name: 'Nike Premium Yoga Leggings'/g" "$FILE"
sed -i "s/name: 'Jordan 4 Retro Military Blue'/name: 'Nike Jordan 4 Retro Military Blue'/g" "$FILE"
sed -i "s/name: 'Classic Timberland Boots'/name: 'Timberland Classic Boots'/g" "$FILE"
sed -i "s/name: 'PlayStation 5 Console Slim'/name: 'Sony PlayStation 5 Console Slim'/g" "$FILE"

echo "✅ Product names standardized successfully!"
