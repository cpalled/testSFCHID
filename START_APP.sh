#!/bin/bash

echo "🙏 Starting Madhur Dairy..."
echo ""

cd ~/Desktop/MadhurDairy

# Increase file limit for this session
ulimit -n 65536

# Set environment to reduce file watching
export WATCHMAN_DISABLE_WATCHER=1
export EXPO_NO_DOCTOR=1

echo "✅ Increased file limit"
echo "✅ Disabled excessive file watching"
echo ""
echo "🚀 Starting Expo with optimizations..."
echo ""
echo "When the menu appears, press 'i' to open iOS Simulator!"
echo ""

# Start with tunnel mode (uses fewer files)
npx expo start --tunnel --clear
