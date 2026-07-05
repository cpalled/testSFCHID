# 🔧 Madhur Dairy - Troubleshooting Guide

Common issues and their solutions.

## Installation Issues

### ❌ "command not found: brew"

**Problem**: Homebrew installation didn't complete or PATH not set

**Solutions**:
1. Close and reopen Terminal
2. Run installation again:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Follow the "Next steps" instructions shown at the end of installation
4. They usually look like:
   ```bash
   echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
   eval "$(/opt/homebrew/bin/brew shellenv)"
   ```

### ❌ "command not found: node" or "command not found: npm"

**Problem**: Node.js not installed or PATH not set

**Solutions**:
1. Install Node.js:
   ```bash
   brew install node
   ```
2. Close and reopen Terminal
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### ❌ "command not found: npx" or "command not found: expo"

**Problem**: Expo CLI not installed

**Solutions**:
1. Install Expo CLI globally:
   ```bash
   npm install -g expo-cli
   ```
2. If permission error, try:
   ```bash
   sudo npm install -g expo-cli
   ```
3. Or use npx (doesn't require installation):
   ```bash
   npx expo start
   ```

## Running the App Issues

### ❌ "npm ERR! code ENOENT"

**Problem**: Not in the right directory

**Solution**:
```bash
cd ~/Desktop/MadhurDairy
npm install
```

### ❌ "Port 8081 already in use"

**Problem**: Another app is using the default port

**Solutions**:
1. Use a different port:
   ```bash
   npx expo start --port 8082
   ```
2. Or kill the process using port 8081:
   ```bash
   lsof -ti:8081 | xargs kill
   ```

### ❌ "Unable to resolve module"

**Problem**: Dependencies not installed or corrupted

**Solutions**:
1. Clear cache and reinstall:
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```
2. Start with cleared cache:
   ```bash
   npx expo start --clear
   ```

### ❌ "Network response timed out"

**Problem**: Internet connection or npm registry issue

**Solutions**:
1. Check your internet connection
2. Try again after a moment
3. Use a different npm registry:
   ```bash
   npm config set registry https://registry.npmjs.org/
   ```

## Testing on Phone Issues

### ❌ Can't scan QR code

**Problem**: Camera can't recognize the QR code

**Solutions**:
1. Make sure phone and computer are on **same WiFi network**
2. Try tunnel mode:
   ```bash
   npx expo start --tunnel
   ```
3. Manually enter URL shown in Terminal into Expo Go app

### ❌ "Unable to connect to device"

**Problem**: Network connection between phone and computer

**Solutions**:
1. Ensure both are on same WiFi (not guest WiFi)
2. Disable VPN on computer if running
3. Try tunnel mode:
   ```bash
   npx expo start --tunnel
   ```
4. Check firewall settings

### ❌ Expo Go says "Something went wrong"

**Problem**: App crashed or has an error

**Solutions**:
1. Shake your phone to open developer menu
2. Tap "Reload"
3. Check Terminal for error messages
4. Try clearing cache:
   ```bash
   npx expo start --clear
   ```

## iOS Simulator Issues

### ❌ "Command PhaseScriptExecution failed"

**Problem**: Xcode or iOS simulator issue

**Solutions**:
1. Update Xcode from App Store
2. Run Xcode Command Line Tools setup:
   ```bash
   xcode-select --install
   ```
3. Accept Xcode license:
   ```bash
   sudo xcodebuild -license accept
   ```

### ❌ "Could not find iPhone simulator"

**Problem**: No simulators installed

**Solutions**:
1. Open Xcode
2. Go to Xcode → Preferences → Components
3. Download an iOS simulator
4. Or: Window → Devices and Simulators → Add simulator

## Android Emulator Issues

### ❌ "No devices found"

**Problem**: Android emulator not running or not detected

**Solutions**:
1. Open Android Studio
2. Tools → AVD Manager
3. Click ▶️ to start a virtual device
4. Wait for emulator to fully boot
5. Then run `npx expo start` and press `a`

### ❌ "adb not found"

**Problem**: Android Debug Bridge not in PATH

**Solutions**:
1. Install Android Studio
2. Add ADB to PATH in `~/.zshrc` or `~/.bash_profile`:
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/tools
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```
3. Restart Terminal

## App Behavior Issues

### ❌ App shows white screen

**Problem**: JavaScript error or app not loaded

**Solutions**:
1. Check Terminal for error messages
2. Reload app (shake phone → tap Reload)
3. Clear cache:
   ```bash
   npx expo start --clear
   ```

### ❌ Changes not showing in app

**Problem**: Hot reload not working

**Solutions**:
1. Save the file again (Cmd+S)
2. Manually reload:
   - Phone: Shake → Reload
   - Simulator: Press `r` in Terminal
3. Restart dev server:
   ```bash
   npx expo start --clear
   ```

### ❌ App crashes when tapping a product

**Problem**: Code error in App.js

**Solutions**:
1. Check Terminal for error message
2. Make sure you didn't accidentally modify the code
3. Re-download the original `App.js` if needed

## Performance Issues

### ❌ App is slow or laggy

**Solutions**:
1. Enable dev mode toggle (faster rendering)
2. Test in production mode:
   ```bash
   npx expo start --no-dev --minify
   ```
3. Close other apps on your device
4. Use a newer device/simulator

### ❌ Build/install taking forever

**Solutions**:
1. First time is always slow (downloading packages)
2. Subsequent starts are much faster
3. Check internet connection speed
4. Close unnecessary applications

## Getting More Help

### 📚 Official Documentation
- Expo: https://docs.expo.dev/
- React Native: https://reactnative.dev/

### 🔍 Search for Errors
Copy exact error message and search:
- Stack Overflow
- GitHub Issues
- Expo Forums

### 💬 Community Help
- Expo Discord: https://discord.gg/expo
- React Native Discord: https://discord.gg/react-native
- Expo Forums: https://forums.expo.dev/

### 🐛 Debug Mode

Enable debug mode in app:
1. Shake device (or press `Cmd+D` in simulator)
2. Tap "Debug Remote JS"
3. Opens Chrome DevTools
4. See console errors and warnings

---

**Still stuck?** Create a GitHub issue with:
- Your operating system
- Node version (`node --version`)
- Exact error message
- Steps you've tried

Most issues are quick fixes once you know what to look for! 🎯
