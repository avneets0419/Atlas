# ✦ Atlas — AI Travel Planner

A beautifully designed AI-powered travel planning app built with React Native and Expo SDK 54. Atlas lets you swipe through destinations based on your travel mood, generates day-by-day itineraries, and saves your favourite trips.

[![Demo Video](https://img.shields.io/badge/YouTube-Demo%20Video-red?style=for-the-badge&logo=youtube)](https://youtube.com/shorts/UHnVcMzqhSg?feature=share)

---



## 📱 Screenshots

| Onboarding | Discover | Trip Detail |
|:---:|:---:|:---:|
| <img src="https://github.com/user-attachments/assets/988f7492-a0c7-4241-89c8-ed88b8bb7eb1" width="200"> | <img src="https://github.com/user-attachments/assets/9567efb4-7fa3-4759-94c1-faceef7ac2cb" width="200"> | <img src="https://github.com/user-attachments/assets/49814514-7304-4f84-9141-eb8d3993a9c4" width="200"> |
| **Itinerary** | **Saved Trips** | **Map** |
| <img src="https://github.com/user-attachments/assets/1ec55621-71e4-472f-843f-f4f3dafa3dba" width="200"> | <img src="https://github.com/user-attachments/assets/f04dcc35-c293-4d54-85ba-37b19712e5be" width="200"> | <img src="https://github.com/user-attachments/assets/ccfa2556-35aa-4e9f-ad93-ff3ac0fa0eff" width="200"> |
---
## ✨ Features

- **Mood-based discovery** — Choose from Adventure, Relaxed, Cultural, or Luxury to filter destinations
- **Swipe cards** — Tinder-style swipe interface to save or skip destinations
- **AI itinerary generation** — Simulated AI crafts a day-by-day travel plan per destination
- **Interactive map** — View destination location with react-native-maps
- **Saved trips** — Browse your saved destinations with full detail cards
- **Dark mode** — Full dark/light theme support via system appearance
- **Smooth animations** — Powered by Reanimated v4 and Moti

---

## 🛠 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Expo SDK | 54 | Framework |
| React Native | 0.81.5 | Core |
| React | 19.1.0 | UI |
| React Navigation | v7 | Navigation |
| Reanimated | v4 | Animations |
| React Native Worklets | 0.5.1 | UI thread worklets |
| Gesture Handler | 2.28.0 | Swipe gestures |
| Moti | 0.30 | Declarative animations |
| Zustand | v5 | State management |
| Expo Linear Gradient | 15 | Gradients |
| React Native Maps | 1.20 | Maps |
| Async Storage | 2.2 | Persistence |

---

## 📁 Project Structure

```
ai-travel-app/
├── App.tsx                        # Root component
├── index.js                       # Entry point
├── babel.config.js                # Babel with worklets plugin
├── app.json                       # Expo config
├── assets/                        # Icons and splash
└── src/
├── screens/
│   ├── OnboardingScreen.tsx   # Mood selection
│   ├── DiscoverScreen.tsx     # Swipe card feed
│   ├── ItineraryScreen.tsx    # Day-by-day itinerary
│   ├── MapScreen.tsx          # Destination map
│   └── TripDetailScreen.tsx   # Full trip detail
├── components/
│   ├── SwipeCard.tsx          # Core swipe card
│   ├── ItineraryTimeline.tsx  # Timeline UI
│   ├── SkeletonLoader.tsx     # Loading skeleton
│   └── MoodSelector.tsx       # Mood chip selector
├── navigation/
│   └── AppNavigator.tsx       # Stack + tab navigator
├── store/
│   └── useTripStore.ts        # Zustand store
├── data/
│   ├── destinations.ts        # 20 mock destinations
│   └── itineraries.ts         # Mock itinerary data
└── theme/
├── colors.ts              # Dark/light tokens
└── useTheme.ts            # Theme hook


```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.19.4
- npm or yarn
- Expo CLI
- iOS Simulator / Android Emulator or Expo Go

### Installation

```bash
# Clone the repo
git clone https://github.com/avneets0419/Atlas.git
cd ai-travel-app

# Install dependencies
npm install --legacy-peer-deps

# Start the dev server
npx expo start -c
```

### Run on device

```bash
# iOS
npx expo start --ios

# Android
npx expo start --android
```

---

## 🗺 Google Maps Setup

Add your API keys to `app.json`:

```json
"ios": {
  "config": {
    "googleMapsApiKey": "YOUR_IOS_KEY"
  }
},
"android": {
  "config": {
    "googleMaps": {
      "apiKey": "YOUR_ANDROID_KEY"
    }
  }
}
```

Get your keys from [Google Cloud Console](https://console.cloud.google.com/).

---

## ⚙️ Key Configuration

**babel.config.js**
```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-worklets/plugin'],
  };
};
```

**.npmrc**

---

## 📦 Notable Migration Notes

- Uses **Reanimated v4** — `useAnimatedGestureHandler` removed, replaced with `Gesture.Pan()` + `GestureDetector`
- Uses **`runOnJS`** from `react-native-reanimated` (re-exported) instead of `scheduleOnRN`
- `Extrapolate` renamed to `Extrapolation` in Reanimated v4
- Uses **React Navigation v7** instead of expo-router for full navigator control

---



## 📄 License

MIT © 2026 Avneet Singh
