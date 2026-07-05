#!/usr/bin/env python3
"""
Create placeholder icons for Madhur Dairy app
Uses only standard Python libraries
"""

import struct
import zlib

def create_simple_png(filename, width, height, r, g, b):
    """Create a simple solid-color PNG file"""

    def make_chunk(chunk_type, data):
        """Create a PNG chunk with CRC"""
        chunk = chunk_type + data
        crc = zlib.crc32(chunk) & 0xffffffff
        return struct.pack('!I', len(data)) + chunk + struct.pack('!I', crc)

    # PNG signature
    png = b'\x89PNG\r\n\x1a\n'

    # IHDR chunk (image header)
    ihdr_data = struct.pack('!2I5B', width, height, 8, 2, 0, 0, 0)
    png += make_chunk(b'IHDR', ihdr_data)

    # IDAT chunk (image data) - create solid color
    raw_data = bytearray()
    for y in range(height):
        raw_data.append(0)  # filter type: none
        for x in range(width):
            raw_data.extend([r, g, b])

    compressed = zlib.compress(bytes(raw_data), 9)
    png += make_chunk(b'IDAT', compressed)

    # IEND chunk (end of file)
    png += make_chunk(b'IEND', b'')

    # Write file
    with open(filename, 'wb') as f:
        f.write(png)

    return filename

# Create all required icons
print("Creating Madhur Dairy app icons...")
print()

# App icon (1024x1024) - Light gold color
create_simple_png('assets/icon.png', 1024, 1024, 255, 228, 181)
print("✅ Created icon.png (1024x1024)")

# Adaptive icon (1024x1024) - Same color
create_simple_png('assets/adaptive-icon.png', 1024, 1024, 255, 228, 181)
print("✅ Created adaptive-icon.png (1024x1024)")

# Splash screen (1284x2778) - Cream color
create_simple_png('assets/splash.png', 1284, 2778, 255, 248, 220)
print("✅ Created splash.png (1284x2778)")

# Favicon (48x48) - Light gold color
create_simple_png('assets/favicon.png', 48, 48, 255, 228, 181)
print("✅ Created favicon.png (48x48)")

print()
print("🎉 All icon files created successfully!")
print()
print("These are placeholder icons with the app's color scheme.")
print("You can replace them later with custom designs.")
