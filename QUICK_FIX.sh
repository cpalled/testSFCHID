#!/bin/bash

echo "🔧 Fixing EMFILE error for Madhur Dairy..."
echo ""

cd ~/Desktop/MadhurDairy

echo "📦 Installing Watchman (file watching tool)..."
echo "This will take 2-3 minutes..."
brew install watchman

echo ""
echo "✅ Watchman installed!"
echo ""

echo "🧹 Cleaning up unnecessary files..."
rm -rf ios
rm -rf node_modules/.cache
rm -rf .expo

echo "✅ Cleaned up!"
echo ""

echo "🚀 Starting Expo..."
echo ""
echo "When you see the menu, press 'i' to open iOS Simulator!"
echo ""

npx expo start --clear
