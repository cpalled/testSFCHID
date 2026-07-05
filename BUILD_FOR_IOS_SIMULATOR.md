# 🍎 Build Madhur Dairy for iOS Simulator

This guide will help you create a `.app` file that you can install on the iOS Simulator.

## ⚠️ Prerequisites Required

Before building, you **MUST** have these installed:

### 1. Xcode (Required)
- Download from Mac App Store (free, ~12GB)
- After installing, open Xcode once and accept the license
- Install Command Line Tools:
  ```bash
  xcode-select --install
  ```

### 2. Node.js & npm (Required)
```bash
# Install Homebrew first (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

### 3. Verify installations
```bash
node --version     # Should show v18.x or higher
npm --version      # Should show 9.x or higher
xcodebuild -version # Should show Xcode version
```

## 🚀 Two Methods to Run on iOS Simulator

### Method 1: Direct Run (FASTEST - Recommended)

This is the standard React Native way - no build file needed!

```bash
cd ~/Desktop/MadhurDairy

# Install dependencies (first time only)
npm install

# Start Expo
npx expo start

# Press 'i' to launch iOS Simulator
# App opens automatically!
```

**Advantages:**
- ✅ Instant startup (no build time)
- ✅ Hot reload (see changes instantly)
- ✅ Full debugging capabilities
- ✅ Standard development workflow

---

### Method 2: Build Standalone .app File

This creates an actual `.app` file you can drag to simulator.

#### Step 1: Install Dependencies

```bash
cd ~/Desktop/MadhurDairy
npm install
```

#### Step 2: Prebuild iOS Project

```bash
npx expo prebuild --platform ios
```

This creates an `ios/` folder with Xcode project.

#### Step 3: Build for Simulator

```bash
# Build for iOS Simulator (x86_64 for Intel Macs, arm64 for M1/M2/M3 Macs)
npx expo run:ios --configuration Release
```

Or build with Xcode directly:

```bash
cd ios
xcodebuild -workspace madhurdairy.xcworkspace \
  -scheme madhurdairy \
  -configuration Release \
  -sdk iphonesimulator \
  -derivedDataPath ./build

# The .app file will be in:
# ios/build/Build/Products/Release-iphonesimulator/madhurdairy.app
```

#### Step 4: Install on Simulator

```bash
# Start a simulator
open -a Simulator

# Install the app
xcrun simctl install booted ios/build/Build/Products/Release-iphonesimulator/madhurdairy.app

# Launch the app
xcrun simctl launch booted com.madhurdairy.app
```

## 📦 Alternative: Use EAS Build (Easiest for .app file)

Expo has a cloud build service that creates the .app file for you:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build for iOS Simulator
eas build --platform ios --profile development

# Download the .app file when complete
# Then drag it to your simulator
```

## 🎯 Recommended Workflow

For **development and testing**, use **Method 1** (Direct Run):
```bash
cd ~/Desktop/MadhurDairy
npm install
npx expo start
# Press 'i'
```

For **sharing with others** or **testing installation**, use **Method 2** (Build .app).

## 📱 Installing .app File on Simulator

Once you have a `.app` file:

### Option A: Drag and Drop
1. Open Simulator (Xcode → Open Developer Tool → Simulator)
2. Drag the `.app` file onto the simulator window
3. App installs automatically

### Option B: Command Line
```bash
# List available simulators
xcrun simctl list devices

# Boot a simulator (if not running)
xcrun simctl boot "iPhone 15 Pro"

# Install the app
xcrun simctl install booted /path/to/madhurdairy.app

# Launch the app
xcrun simctl launch booted com.madhurdairy.app
```

## ⏱️ Time Estimates

| Method | First Time | Subsequent |
|--------|-----------|------------|
| Direct Run (npx expo start) | 5-10 min | 30 sec |
| Local Build (xcodebuild) | 15-20 min | 5-10 min |
| EAS Cloud Build | 20-30 min | 10-15 min |

## 🔧 Troubleshooting

### "No Xcode project found"
```bash
npx expo prebuild --platform ios --clean
```

### "Command line tools are not installed"
```bash
xcode-select --install
sudo xcode-select --switch /Applications/Xcode.app
```

### "Unable to boot simulator"
1. Open Xcode
2. Window → Devices and Simulators
3. Create a new simulator or delete and recreate existing one

### "Build failed with exit code 65"
```bash
cd ios
pod install
cd ..
npx expo run:ios
```

## 💡 Pro Tips

1. **For Testing**: Use Method 1 (Direct Run) - it's faster and easier
2. **For Distribution**: Use EAS Build - handles signing and provisioning
3. **Clean Builds**: Delete `ios/build` folder between builds
4. **Cache Issues**: Run `npx expo start --clear` if app doesn't update

## 📋 Quick Reference

```bash
# Install tools
brew install node
xcode-select --install

# Run directly (RECOMMENDED)
cd ~/Desktop/MadhurDairy
npm install
npx expo start
# Press 'i'

# Or build .app file
npx expo prebuild --platform ios
npx expo run:ios --configuration Release
```

---

## ⚡ Fastest Path to Testing

If you just want to test the app quickly:

1. **Install Node.js** (5 min)
   ```bash
   brew install node
   ```

2. **Install dependencies** (5 min)
   ```bash
   cd ~/Desktop/MadhurDairy
   npm install
   ```

3. **Run it** (30 sec)
   ```bash
   npx expo start
   # Press 'i'
   ```

No need to build `.app` files for testing! The direct method is what professional developers use every day.

---

**Need help?** Check `TROUBLESHOOTING.md` or ask for assistance!
