#!/usr/bin/env node

/**
 * Script to generate PNG icons from SVG
 * 
 * Usage:
 * npm run generate-icon
 * 
 * Requirements:
 * - Install sharp: npm install sharp
 * - Or use online converter as described in assets/images/README.md
 */

const fs = require('fs');
const path = require('path');

console.log('Recipe App Icon Generator');
console.log('========================');

const svgPath = path.join(__dirname, '../assets/images/recipe-icon.svg');
const outputPath = path.join(__dirname, '../assets/images/recipe-icon-1024.png');

// Check if SVG file exists
if (!fs.existsSync(svgPath)) {
  console.error('❌ SVG file not found:', svgPath);
  process.exit(1);
}

console.log('✅ SVG file found:', svgPath);
console.log('📝 Output will be saved to:', outputPath);

// Try to use sharp if available
try {
  const sharp = require('sharp');
  
  console.log('🔄 Converting SVG to PNG using sharp...');
  
  sharp(svgPath)
    .resize(1024, 1024)
    .png()
    .toFile(outputPath)
    .then(() => {
      console.log('✅ PNG icon generated successfully!');
      console.log('📁 File saved as:', outputPath);
    })
    .catch((error) => {
      console.error('❌ Error generating PNG:', error.message);
      console.log('\n💡 Alternative methods:');
      console.log('1. Use online converter: https://convertio.co/svg-png/');
      console.log('2. Use ImageMagick: magick recipe-icon.svg -resize 1024x1024 recipe-icon-1024.png');
      console.log('3. Use Inkscape: File > Export PNG Image');
    });
    
} catch (error) {
  console.log('⚠️  Sharp library not available');
  console.log('\n💡 Please use one of these methods to generate the PNG:');
  console.log('1. Install sharp: npm install sharp');
  console.log('2. Use online converter: https://convertio.co/svg-png/');
  console.log('3. Use ImageMagick: magick recipe-icon.svg -resize 1024x1024 recipe-icon-1024.png');
  console.log('4. Use Inkscape: File > Export PNG Image');
  console.log('\n📖 See assets/images/README.md for detailed instructions');
} 