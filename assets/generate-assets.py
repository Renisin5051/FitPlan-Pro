#!/usr/bin/env python3
"""Generate proper icon/splash screens for the fitness app."""
import struct, zlib

def create_png(width, height, r, g, b, name):
    """Create a simple solid-color PNG."""
    row = b'\x00' + bytes([r, g, b]) * width
    raw = b'\x00' + row  # filter byte = 0 (no filtering)
    compressed = zlib.compress(row)
    
    ihdr = struct.pack('>IIIBBBB', width, height, 8, 2, 0, 0, 0)
    
    # Build PNG
    png = b'\x89PNG\r\n\x1a\n'
    png += struct.pack('>I', len(ihdr)) + b'IHDR' + ihdr
    png += zlib.crc32(b'IHDR' + ihdr).to_bytes(4, 'big')
    
    idat_data = b'IHDR' + ihdr + b'\x00' + row
    compressed = zlib.compress(idat_data)
    png += struct.pack('>I', len(compressed)) + b'IDAT' + compressed
    crc = zlib.crc32(b'IDAT' + compressed)
    png += crc.to_bytes(4, 'big')
    
    png += struct.pack('>I', 0) + b'IEND'
    png += (zlib.crc32(b'IEND') & 0xffffffff).to_bytes(4, 'big')
    
    with open(name, 'wb') as f:
        f.write(png)
    print(f"Created {name}: {width}x{height}")

# Create icon (1024x1024 for Android)
create_png(512, 512, 233, 69, 96, 'A:/FitnessApp/assets/icon.png')
create_png(1024, 1024, 26, 26, 46, 'A:/FitnessApp/assets/splash.png')

# Create a placeholder text file as fallback
with open('A:/FitnessApp/assets/icon.txt', 'w') as f:
    f.write('Replace this with a real icon image.
Generate one by running: python generate-assets.py
Or copy any PNG to assets/icon.png')
with open('A:/FitnessApp/assets/splash.txt', 'w') as f:
    f.write('Replace this with a real splash screen image.
Generate one by running: python generate-assets.py
Or copy any PNG to assets/splash.png')

print("Done generating assets.")
