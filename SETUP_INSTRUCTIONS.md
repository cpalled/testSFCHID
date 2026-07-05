# Madhur Dairy - Setup Instructions

🙏 **Shree Ganeshay Namaha**

Welcome to Madhur Dairy! This guide will help you set up your development environment and run the app.

## Prerequisites Installation

### Step 1: Install Homebrew (Package Manager for macOS)

Open Terminal and run:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

After installation, follow the on-screen instructions to add Homebrew to your PATH.

### Step 2: Install Node.js

```bash
brew install node
```

Verify installation:
```bash
node --version
npm --version
```

### Step 3: Install Expo CLI

```bash
npm install -g expo-cli
```

## Running the App

### Option 1: Using Expo Go (Easiest - Test on Your Phone)

1. Install **Expo Go** app on your phone:
   - iOS: Download from App Store
   - Android: Download from Google Play Store

2. Start the development server:
   ```bash
   cd ~/Desktop/MadhurDairy
   npm install
   npx expo start
   ```

3. Scan the QR code with:
   - **iPhone**: Use Camera app
   - **Android**: Use Expo Go app

### Option 2: Using iOS Simulator (Mac only)

1. Install Xcode from App Store (this is large, ~12GB)

2. Install Xcode Command Line Tools:
   ```bash
   xcode-select --install
   ```

3. Start the app:
   ```bash
   cd ~/Desktop/MadhurDairy
   npm install
   npx expo start
   ```

4. Press `i` to open in iOS Simulator

### Option 3: Using Android Emulator

1. Download and install Android Studio from: https://developer.android.com/studio

2. Open Android Studio → Tools → AVD Manager → Create Virtual Device

3. Start the app:
   ```bash
   cd ~/Desktop/MadhurDairy
   npm install
   npx expo start
   ```

4. Press `a` to open in Android Emulator

## Quick Start (After Setup)

```bash
cd ~/Desktop/MadhurDairy
npx expo start
```

Then choose your testing option:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator  
- Scan QR code for physical device

## Troubleshooting

**If you see "command not found" errors:**
- Close and reopen Terminal after installing tools
- Make sure Homebrew is in your PATH

**If npm install fails:**
```bash
npm cache clean --force
npm install
```

**If Expo won't start:**
```bash
npm install -g expo-cli@latest
```

---

Need help? The app files are ready - just follow these steps and you'll be running Madhur Dairy soon!
