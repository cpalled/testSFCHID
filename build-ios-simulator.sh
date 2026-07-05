#!/bin/bash

# Madhur Dairy - iOS Simulator Build Script
# This script builds a .app file for iOS Simulator

echo "🙏 Shree Ganeshay Namaha"
echo "=================================="
echo "Madhur Dairy - iOS Build Script"
echo "=================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "App.js" ]; then
    echo -e "${RED}❌ Error: App.js not found${NC}"
    echo "Please run this script from the MadhurDairy directory:"
    echo "  cd ~/Desktop/MadhurDairy"
    echo "  bash build-ios-simulator.sh"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo ""
    echo "Please install Node.js first:"
    echo "  brew install node"
    echo ""
    echo "Or follow QUICK_START.md for complete setup instructions."
    exit 1
fi

# Check if Xcode is installed
if ! command -v xcodebuild &> /dev/null; then
    echo -e "${RED}❌ Xcode is not installed${NC}"
    echo ""
    echo "Please install Xcode from the App Store first."
    echo "After installing, run: xcode-select --install"
    exit 1
fi

echo -e "${GREEN}✅ Node.js installed: $(node --version)${NC}"
echo -e "${GREEN}✅ npm installed: $(npm --version)${NC}"
echo -e "${GREEN}✅ Xcode installed: $(xcodebuild -version | head -n 1)${NC}"
echo ""

# Check if icons exist, if not create them
if [ ! -f "assets/icon.png" ]; then
    echo -e "${YELLOW}🎨 Creating app icons...${NC}"
    python3 create-icons.py
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to create icons${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Icons created${NC}"
    echo ""
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to install dependencies${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Dependencies installed${NC}"
    echo ""
fi

# Ask user which method they prefer
echo "Choose build method:"
echo "1) Quick Run (Recommended) - Opens directly in simulator"
echo "2) Build .app file - Creates installable .app file"
echo ""
read -p "Enter choice (1 or 2): " choice

if [ "$choice" = "1" ]; then
    echo ""
    echo -e "${GREEN}🚀 Starting Expo development server...${NC}"
    echo ""
    echo "When the server starts:"
    echo "  - Press 'i' to open in iOS Simulator"
    echo "  - Press 'q' to quit"
    echo ""
    npx expo start

elif [ "$choice" = "2" ]; then
    echo ""
    echo -e "${YELLOW}🔨 Building .app file for iOS Simulator...${NC}"
    echo "This will take several minutes..."
    echo ""

    # Check if ios folder exists, if not, prebuild
    if [ ! -d "ios" ]; then
        echo -e "${YELLOW}📱 Creating iOS project...${NC}"
        npx expo prebuild --platform ios
        if [ $? -ne 0 ]; then
            echo -e "${RED}❌ Prebuild failed${NC}"
            exit 1
        fi
    fi

    # Detect Mac architecture
    if [ "$(uname -m)" = "arm64" ]; then
        ARCH="arm64"
        echo -e "${GREEN}✅ Detected Apple Silicon (M1/M2/M3)${NC}"
    else
        ARCH="x86_64"
        echo -e "${GREEN}✅ Detected Intel Mac${NC}"
    fi

    # Build for simulator
    echo ""
    echo -e "${YELLOW}🔨 Building for iOS Simulator ($ARCH)...${NC}"

    cd ios

    # Check for CocoaPods and install if available
    if command -v pod &> /dev/null; then
        if [ ! -d "Pods" ]; then
            echo -e "${YELLOW}📦 Installing CocoaPods dependencies...${NC}"
            pod install
        fi
    else
        echo -e "${YELLOW}⚠️  CocoaPods not installed. Skipping pod install...${NC}"
        echo -e "${YELLOW}   Installing: sudo gem install cocoapods${NC}"
        echo ""
    fi

    # Determine whether to use workspace or project
    WORKSPACE=$(ls *.xcworkspace 2>/dev/null | head -n 1)
    PROJECT=$(ls *.xcodeproj 2>/dev/null | head -n 1)

    if [ -n "$WORKSPACE" ]; then
        echo -e "${GREEN}✅ Using workspace: $WORKSPACE${NC}"
        BUILD_CMD="xcodebuild -workspace $WORKSPACE"
    elif [ -n "$PROJECT" ]; then
        echo -e "${GREEN}✅ Using project: $PROJECT${NC}"
        BUILD_CMD="xcodebuild -project $PROJECT"
    else
        echo -e "${RED}❌ No Xcode project or workspace found${NC}"
        cd ..
        exit 1
    fi

    # Get scheme name
    SCHEME=$(xcodebuild -list -project "$PROJECT" 2>/dev/null | grep -A 1 "Schemes:" | tail -n 1 | xargs)
    echo -e "${GREEN}✅ Using scheme: $SCHEME${NC}"
    echo ""

    # Build
    $BUILD_CMD \
        -scheme "$SCHEME" \
        -configuration Release \
        -sdk iphonesimulator \
        -arch $ARCH \
        -derivedDataPath ./build \
        CODE_SIGNING_ALLOWED=NO \
        CODE_SIGNING_REQUIRED=NO

    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ Build successful!${NC}"
        echo ""

        # Find the .app file
        APP_PATH=$(find ./build/Build/Products -name "*.app" -type d | head -n 1)

        if [ -n "$APP_PATH" ]; then
            echo -e "${GREEN}📱 App file created at:${NC}"
            echo "  $APP_PATH"
            echo ""

            # Copy to Desktop for easy access
            DESKTOP_PATH="$HOME/Desktop/MadhurDairy.app"
            cp -R "$APP_PATH" "$DESKTOP_PATH"
            echo -e "${GREEN}📋 Copied to Desktop: MadhurDairy.app${NC}"
            echo ""

            echo "To install on simulator:"
            echo "  1. Open Simulator (Xcode → Open Developer Tool → Simulator)"
            echo "  2. Drag MadhurDairy.app from Desktop to Simulator window"
            echo "  3. App installs automatically!"
            echo ""
            echo "Or use command line:"
            echo "  xcrun simctl install booted \"$DESKTOP_PATH\""
            echo "  xcrun simctl launch booted com.madhurdairy.app"
        else
            echo -e "${RED}❌ Could not find .app file${NC}"
        fi
    else
        echo ""
        echo -e "${RED}❌ Build failed${NC}"
        echo ""
        echo "Try these troubleshooting steps:"
        echo "  1. Clean build: rm -rf ios/build"
        echo "  2. Reinstall pods: cd ios && pod install && cd .."
        echo "  3. Use Method 1 (Quick Run) instead"
        exit 1
    fi

    cd ..

else
    echo -e "${RED}Invalid choice. Please run again and choose 1 or 2.${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🙏 Done! May Madhur Dairy serve well!${NC}"
