#!/bin/bash
# optimize-media.sh
# Automates MOV to MP4 conversion and compression for cross-browser compatibility
# Requires ffmpeg installed

set -e

# Configuration
INPUT_DIR="./raw_media"
OUTPUT_DIR="./dist/media"
TARGET_WIDTH=1920
CRF_VALUE=26 # Balance between quality and file size for web

mkdir -p "$OUTPUT_DIR"

echo "Starting Media Optimization Process..."

for f in "$INPUT_DIR"/*.*; do
    if [ -f "$f" ]; then
        filename=$(basename -- "$f")
        extension="${filename##*.}"
        filename="${filename%.*}"
        ext_lower=$(echo "$extension" | tr '[:upper:]' '[:lower:]')

        if [ "$ext_lower" == "mov" ] || [ "$ext_lower" == "mp4" ]; then
            echo "Converting and compressing video: $f -> $OUTPUT_DIR/$filename.mp4"
            # H.264, AAC audio, YUV420P color space for max web compatibility and HDR preservation (if supported by ffmpeg build)
            ffmpeg -y -i "$f" \
                -c:v libx264 -crf $CRF_VALUE -preset slow -vf "scale='$TARGET_WIDTH':trunc(ow/a/2)*2" \
                -c:a aac -b:a 128k \
                -pix_fmt yuv420p \
                -movflags +faststart \
                "$OUTPUT_DIR/$filename.mp4"
            
            # Create a WebM fallback for older Android devices
            echo "Creating WebM fallback: $f -> $OUTPUT_DIR/$filename.webm"
            ffmpeg -y -i "$f" \
               -c:v libvpx-vp9 -crf 30 -b:v 0 -row-mt 1 -vf "scale='$TARGET_WIDTH':trunc(ow/a/2)*2" \
               -c:a libopus \
               "$OUTPUT_DIR/$filename.webm"
        fi

        if [ "$ext_lower" == "png" ] || [ "$ext_lower" == "jpg" ] || [ "$ext_lower" == "jpeg" ]; then
            echo "Compressing image to WebP: $f -> $OUTPUT_DIR/$filename.webp"
            # Requires ImageMagick or standard WebP cwebp
            if command -v cwebp &> /dev/null; then
                cwebp -q 80 "$f" -o "$OUTPUT_DIR/$filename.webp"
            else
                echo "cwebp not found, skipping image optimization."
            fi
        fi
    fi
done

echo "Media optimization complete! Assets are ready in $OUTPUT_DIR"
