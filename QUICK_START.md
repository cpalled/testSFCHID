# 🚀 Madhur Dairy - Quick Start Guide

🙏 **Shree Ganeshay Namaha**

## ⚡ Super Quick Setup (5 Steps)

### Step 1: Open Terminal
Press `Cmd + Space`, type "Terminal", press Enter

### Step 2: Install Homebrew
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
⏱️ Takes ~5 minutes. Follow the instructions to add Homebrew to your PATH.

**IMPORTANT**: After installation, close and reopen Terminal!

### Step 3: Install Node.js
```bash
brew install node
```
⏱️ Takes ~3-5 minutes.

### Step 4: Install Expo CLI
```bash
npm install -g expo-cli
```
⏱️ Takes ~2 minutes.

### Step 5: Run the App!
```bash
cd ~/Desktop/MadhurDairy
npm install
npx expo start
```
⏱️ First time takes ~5 minutes (downloads packages).

## 📱 Now Test the App!

You'll see a QR code in Terminal. Choose one:

### Option A: Test on Your Phone (EASIEST!)
1. Download **Expo Go** from App Store (iPhone) or Play Store (Android)
2. Open Expo Go app
3. Scan the QR code shown in Terminal
4. App opens on your phone! 🎉

### Option B: Test on iOS Simulator (Mac only)
1. Press `i` in the Terminal
2. App opens in iPhone simulator

### Option C: Test on Android Emulator
1. First, download Android Studio
2. Set up an Android Virtual Device (AVD)
3. Press `a` in Terminal
4. App opens in Android emulator

## 🎯 What You Get

**8 Dairy Products with Full Information:**
- 🥛 Milk
- 🥣 Curd (Dahi)
- 🧀 Paneer
- 🧈 Butter
- 🫙 Ghee
- 🥤 Buttermilk (Chaas)
- 🍦 Cream
- 🥛 Lassi

Each product shows:
- Detailed description
- Health benefits
- Complete nutrition facts

## 📝 Total Setup Time

- **First time**: 15-20 minutes (installing tools)
- **After setup**: 30 seconds to start app
- **Testing on phone**: Instant with Expo Go!

## 🆘 Quick Troubleshooting

**"command not found" error?**
→ Close and reopen Terminal after installing tools

**Port already in use?**
→ Run: `npx expo start --port 8081`

**npm install fails?**
→ Run: `npm cache clean --force && npm install`

**Can't scan QR code?**
→ Make sure phone and computer are on same WiFi

## 💡 Tips

- Use **Option A** (phone + Expo Go) for fastest testing
- You can edit `App.js` while app is running - it updates live!
- Press `r` in Terminal to reload app
- Press `c` to clear cache if something breaks

## 📖 Full Documentation

See `README.md` and `SETUP_INSTRUCTIONS.md` for complete details.

## 🎨 Next Steps

1. ✅ Run the app and explore all products
2. Open `App.js` in any text editor
3. Try changing a product name or benefit
4. Save the file - app updates automatically!
5. Add your own products or customize colors

---

**Questions?** Check README.md or SETUP_INSTRUCTIONS.md

**Ready to build?** Let's make Madhur Dairy shine! 🌟
