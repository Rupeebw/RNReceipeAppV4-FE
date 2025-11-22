# Recipe App Icons

This directory contains the recipe app icons.

## Files

- `recipe-icon.svg` - The source SVG icon file
- `recipe-icon-1024.png` - The main app icon (1024x1024 PNG)
- `icon.png` - Legacy icon file

## Generating PNG Icons

To generate the PNG icon from the SVG file, you can use one of these methods:

### Method 1: Online Converter
1. Go to https://convertio.co/svg-png/ or https://cloudconvert.com/svg-to-png
2. Upload the `recipe-icon.svg` file
3. Set the output size to 1024x1024 pixels
4. Download the generated PNG file
5. Save it as `recipe-icon-1024.png`

### Method 2: Using ImageMagick (Command Line)
```bash
# Install ImageMagick if not already installed
# On macOS: brew install imagemagick
# On Ubuntu: sudo apt-get install imagemagick
# On Windows: Download from https://imagemagick.org/

# Convert SVG to PNG
magick recipe-icon.svg -resize 1024x1024 recipe-icon-1024.png
```

### Method 3: Using Inkscape (Free SVG Editor)
1. Open `recipe-icon.svg` in Inkscape
2. Go to File > Export PNG Image
3. Set the export size to 1024x1024
4. Export as `recipe-icon-1024.png`

## Icon Design

The recipe icon features:
- A cooking pot with steam
- Fork and spoon utensils
- Colorful food items in the pot
- Heat flames at the bottom
- Orange background (#FF6B35) representing warmth and cooking
- White utensils and pot for contrast

The icon is designed to be recognizable at small sizes and represents the core concept of cooking and recipes. 