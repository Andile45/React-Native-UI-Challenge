# React Native UI Challenge – Exchange Screen

A React Native (Expo) app that implements a **cryptocurrency exchange** UI: dark-themed screen with ETH/USD conversion, exchange rate, and a "Buy ETH" flow with confirmation modal.

## Features

- **Exchange screen**: Dark layout with purple edge gradients, two currency cards (ETH and USD), swap button, and live-style rate display.
- **Header**: Back navigation, centered "Exchange" title, notification bell with badge.
- **Currency rows**: Reusable rows with icon (Ethereum & dollar), label + dropdown chevron, amount, and balance.
- **Buy ETH**: Gradient button with press/hover feedback; tap opens a **confirmation modal** (Confirm / Cancel).
- **Typography**: [Poppins](https://fonts.google.com/specimen/Poppins) (Regular, Medium, SemiBold, Bold) via `@expo-google-fonts/poppins`.
- **Responsive**: Card width and font sizes adapt to screen size.
- **Icons**: Custom SVG icons for ETH and USD (solid styles).

## Tech stack

- **React Native** with **Expo** (SDK 54)
- **Expo Router** (file-based routing)
- **TypeScript**
- **react-native-svg** (gradients, icons)
- **react-native-safe-area-context**

## Get started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the app**

   ```bash
   npx expo start
   ```

3. **Run the app**

   - Press `a` for Android emulator  
   - Press `i` for iOS simulator  
   - Or scan the QR code with **Expo Go** on your device  

## Project structure

```
├── app/
│   ├── _layout.tsx      # Root layout, Poppins font loading
│   ├── index.tsx        # Home – link to Exchange
│   └── exchange.tsx     # Exchange screen (header + card)
├── components/
│   ├── exchange-card.tsx    # ETH/USD cards, rate, Buy ETH, modal, fees
│   ├── exchange-header.tsx  # Back, title, bell
│   ├── icons-svg.tsx        # EthSvg, UsdSvg
│   ├── themed-text.tsx      # Themed text (Poppins)
│   └── themed-view.tsx      # Themed container
├── constants/
│   └── theme.ts         # Light/dark colors
├── hooks/
│   ├── use-color-scheme.ts
│   └── use-theme-color.ts
└── package.json
```

## Build & submission

- **APK / build**: Build with EAS or Expo and upload the build (e.g. to Google Drive) as required by your assignment.
- **Google Drive link**: Add your build link here when ready.

  ```text
  Google Drive (build): [your-link-here]
  ```

## Repository

- **GitHub**: [Andile45/React-Native-UI-Challenge](https://github.com/Andile45/React-Native-UI-Challenge)

## License

Private / educational use as per course requirements.
