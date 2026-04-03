# Icons

The extension requires PNG icons in three sizes:
- icon16.png (16x16 pixels)
- icon48.png (48x48 pixels)  
- icon128.png (128x128 pixels)

## Creating Icons

Use the provided `icon.svg` as the base design. Convert it to PNG using one of these methods:

### Method 1: Using ImageMagick (Linux/Mac)
```bash
convert -background none icon.svg -resize 16x16 icon16.png
convert -background none icon.svg -resize 48x48 icon48.png
convert -background none icon.svg -resize 128x128 icon128.png
```

### Method 2: Using Inkscape
```bash
inkscape icon.svg --export-filename=icon16.png --export-width=16 --export-height=16
inkscape icon.svg --export-filename=icon48.png --export-width=48 --export-height=48
inkscape icon.svg --export-filename=icon128.png --export-width=128 --export-height=128
```

### Method 3: Online Converter
1. Go to https://cloudconvert.com/svg-to-png
2. Upload icon.svg
3. Set width/height for each size
4. Download the PNG files

### Method 4: Manual Creation
Create icons using any graphics editor (Figma, Photoshop, GIMP, etc.):
- Design: Lightning bolt on purple background (#6366F1)
- Export in three sizes: 16x16, 48x48, 128x128
- Save as PNG with transparency

## Temporary Workaround

For development, you can use any PNG images as placeholders. The extension will work without proper icons, they just won't look good in the Chrome toolbar and extension store.
