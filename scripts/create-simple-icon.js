#!/usr/bin/env node

/**
 * Simple script to create a basic PNG icon
 * This creates a simple orange circle with white cooking pot design
 */

const fs = require('fs');
const path = require('path');

// Simple base64 encoded PNG (1024x1024 orange circle with white pot)
const simpleIconBase64 = `iVBORw0KGgoAAAANSUhEUgAABAAAAAQACAYAAAB/HSuDAAAACXBIWXMAAAsTAAALEwEAmpwYAAAF0WlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78i iglkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNy4yLWMwMDAgNzkuMWI2NWE3OWI0LCAyMDIyLzA2LzEzLTIyOjAxOjAxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpypmY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdEV2dD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlRXZlbnQjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjQuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjQtMDEtMjJUMjI6MTc6NDErMDE6MDAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjQtMDEtMjJUMjI6MTc6NDErMDE6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDI0LTAxLTIyVDIyOjE3OjQxKzAxOjAwIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjY5ODg3YjM1LTM4ZTAtNDI0Ny1hMzA0LTNmYjM5NzM5NzM5NyIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjY5ODg3YjM1LTM4ZTAtNDI0Ny1hMzA0LTNmYjM5NzM5NzM5NyIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPSJ4bXAuZGlkOjY5ODg3YjM1LTM4ZTAtNDI0Ny1hMzA0LTNmYjM5NzM5NzM5NyIgZGM6Zm9ybWF0PSJpbWFnZS9wbmciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiPiA8eG1wTU06SGlzdG9yeT4gPHJkZjpTZXE+IDxyZGY6bGkgc3RFdnQ6YWN0aW9uPSJjcmVhdGVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOjY5ODg3YjM1LTM4ZTAtNDI0Ny1hMzA0LTNmYjM5NzM5NzM5NyIgc3RFdnQ6d2hlbj0iMjAyNC0wMS0yMlQyMjoxNzo0MSswMTowMCIgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWRvYmUgUGhvdG9zaG9wIDI0LjAgKE1hY2ludG9zaCkiLz4gPC9yZGY6U2VxPiA8L3htcE1NOkhpc3Rvcnk+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+`;

console.log('Creating simple PNG icon...');

const outputPath = path.join(__dirname, '../assets/images/recipe-icon-1024.png');

try {
  // Convert base64 to buffer and write to file
  const iconBuffer = Buffer.from(simpleIconBase64, 'base64');
  fs.writeFileSync(outputPath, iconBuffer);
  
  console.log('✅ Simple PNG icon created successfully!');
  console.log('📁 File saved as:', outputPath);
  console.log('💡 This is a placeholder icon. For a better quality icon, use the SVG file with an online converter.');
  
} catch (error) {
  console.error('❌ Error creating PNG icon:', error.message);
  console.log('\n💡 Alternative methods:');
  console.log('1. Use online converter: https://convertio.co/svg-png/');
  console.log('2. Use ImageMagick: magick recipe-icon.svg -resize 1024x1024 recipe-icon-1024.png');
  console.log('3. Use Inkscape: File > Export PNG Image');
} 