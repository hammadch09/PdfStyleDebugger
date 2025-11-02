#!/bin/bash

# Generate PNG icons from SVG for Chrome extension
# Requires ImageMagick or another conversion tool

ICON_SIZES=(16 32 48 128)
SVG_PATH="src/icons/icon.svg"
OUTPUT_DIR="src/icons"

# Check if ImageMagick is available
if command -v convert &> /dev/null; then
    echo "Using ImageMagick to generate icons..."
    for size in "${ICON_SIZES[@]}"; do
        convert -background none "$SVG_PATH" -resize "${size}x${size}" "$OUTPUT_DIR/icon${size}.png"
        echo "Generated icon${size}.png"
    done
# Check if rsvg-convert is available
elif command -v rsvg-convert &> /dev/null; then
    echo "Using rsvg-convert to generate icons..."
    for size in "${ICON_SIZES[@]}"; do
        rsvg-convert -w "$size" -h "$size" "$SVG_PATH" -o "$OUTPUT_DIR/icon${size}.png"
        echo "Generated icon${size}.png"
    done
# Check if Inkscape is available
elif command -v inkscape &> /dev/null; then
    echo "Using Inkscape to generate icons..."
    for size in "${ICON_SIZES[@]}"; do
        inkscape -w "$size" -h "$size" "$SVG_PATH" -o "$OUTPUT_DIR/icon${size}.png"
        echo "Generated icon${size}.png"
    done
else
    echo "Error: No image conversion tool found!"
    echo "Please install one of the following:"
    echo "  - ImageMagick (brew install imagemagick)"
    echo "  - librsvg (brew install librsvg)"
    echo "  - Inkscape (brew install inkscape)"
    echo ""
    echo "Or use an online tool like https://cloudconvert.com/svg-to-png"
    echo "to convert the SVG to PNG files with sizes: ${ICON_SIZES[*]}"
    exit 1
fi

echo "All icons generated successfully!"

