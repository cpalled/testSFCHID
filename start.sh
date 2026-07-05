#!/bin/bash

echo "🙏 Starting Madhur Dairy..."
echo ""

# Load NVM (your Node.js environment)
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Increase file limit
ulimit -n 65536

# Go to app directory
cd ~/Desktop/MadhurDairy

# Try tunnel mode first (works around file watching issues)
echo "🚀 Starting Expo in tunnel mode..."
echo ""
echo "Options:"
echo "  1. Install 'Expo Go' on your iPhone/iPad from App Store"
echo "  2. Scan the QR code that appears below"
echo "  3. Or press 'w' to open in web browser"
echo ""

npx expo start --tunnel --clear
