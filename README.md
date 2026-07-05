# 🙏 Madhur Dairy - Mobile App

**Shree Ganeshay Namaha**

A beautiful cross-platform mobile app providing comprehensive information about dairy products, their benefits, and nutritional values.

## 📱 Features

- **8 Dairy Products** with detailed information:
  - Milk (🥛)
  - Curd/Dahi (🥣)
  - Paneer (🧀)
  - Butter (🧈)
  - Ghee (🫙)
  - Buttermilk/Chaas (🥤)
  - Cream (🍦)
  - Lassi (🥛)

- **For Each Product:**
  - Beautiful icon-based UI
  - Detailed description
  - Health benefits
  - Complete nutritional information
  - Easy-to-read layout

## 🎨 Design

- Clean, traditional color scheme (cream, gold, brown)
- Large, easy-to-tap icons
- Smooth navigation
- Responsive design for all screen sizes
- Works on both iOS and Android

## 🚀 Getting Started

### Prerequisites

Before running the app, you need to install:

1. **Node.js** - JavaScript runtime
2. **Expo CLI** - React Native development tool

**See `SETUP_INSTRUCTIONS.md` for detailed installation steps!**

### Quick Start (After Setup)

```bash
cd ~/Desktop/MadhurDairy
npm install
npx expo start
```

Then:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app on your phone

## 📱 Testing Options

### 1. On Your Phone (Easiest!)
- Install "Expo Go" from App Store or Play Store
- Scan the QR code when you run `npx expo start`
- App opens instantly on your phone

### 2. iOS Simulator (Mac only)
- Requires Xcode
- Press `i` after running `npx expo start`

### 3. Android Emulator
- Requires Android Studio
- Press `a` after running `npx expo start`

## 📁 Project Structure

```
MadhurDairy/
├── App.js                    # Main app code with all products
├── package.json              # Dependencies
├── app.json                  # App configuration
├── babel.config.js           # JavaScript compiler config
├── assets/                   # Images and icons
├── SETUP_INSTRUCTIONS.md     # Detailed setup guide
└── README.md                 # This file
```

## 🔧 Customization

### Adding More Products

Open `App.js` and add to the `dairyProducts` array:

```javascript
{
  id: 9,
  name: 'Your Product',
  icon: '🥛',
  description: 'Description here',
  benefits: ['Benefit 1', 'Benefit 2'],
  nutritionPer100g: {
    calories: 'XX kcal',
    protein: 'Xg',
    // ... more nutrition info
  }
}
```

### Changing Colors

Find the `styles` object in `App.js` and modify:
- `backgroundColor: '#FFF8DC'` - Main background (cream)
- `backgroundColor: '#FFE4B5'` - Header background (light gold)
- `color: '#8B4513'` - Text color (brown)
- `borderColor: '#FF8C00'` - Border color (dark orange)

### Changing App Name

Edit `app.json`:
```json
"name": "Your App Name",
"slug": "your-app-name"
```

## 📦 Building for Production

### For iOS (Mac only)

```bash
npx expo build:ios
```

### For Android

```bash
npx expo build:android
```

This creates installable .ipa (iOS) or .apk (Android) files.

## 🐛 Troubleshooting

**Problem:** Command not found errors
- **Solution:** Make sure Node.js is installed and Terminal is restarted

**Problem:** "expo" command not found
- **Solution:** Run `npm install -g expo-cli`

**Problem:** Port already in use
- **Solution:** Run `npx expo start --port 8081`

**Problem:** App won't load on phone
- **Solution:** Make sure phone and computer are on same WiFi network

## 📚 Learn More

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Tutorial](https://reactnative.dev/docs/tutorial)

## 🎯 Next Steps

1. Follow `SETUP_INSTRUCTIONS.md` to install tools
2. Run the app and test it
3. Customize products, colors, or content
4. Add your own branding/logo
5. Build and publish to App Store/Play Store

## 💡 Ideas for Enhancement

- Add images for each product
- Add recipes using dairy products
- Add a search feature
- Add favorite products feature
- Add sharing feature
- Support multiple languages (Hindi, English, etc.)
- Add dairy farm location/contact info
- Add online ordering feature

---

**Built with React Native & Expo**

🙏 May this app serve well in spreading knowledge about dairy products!
