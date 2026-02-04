# SmartRetail AI

A Next.js application for intelligent retail management featuring a premium, colorful UI.

## Features

- **Quantum Login**: Secure-style animated entry point.
- **AI Product Intelligence**: Real-time product recommendations with trend analysis.
- **Smart Shelf Optimizer**: Interactive grid visualization for product arrangement using AI simulation.
- **Premium Aesthetics**: Glassmorphism, smooth animations, and vibrant gradients.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tech Stack

- **Next.js 16**
- **React 19**
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **Vanilla CSS + CSS Modules** (Styling)

## Mobile App (Android)

This project has been converted to a mobile app using [Capacitor](https://capacitorjs.com).

### Prerequisites
- Android Studio installed
- and/or an Android device connected via USB with generic debugging enabled

### Running on Mobile

1. **Build the web assets**:
   ```bash
   npm run build
   ```

2. **Sync with Android**:
   ```bash
   npx cap sync
   ```

3. **Open in Android Studio**:
   ```bash
   npx cap open android
   ```
   Or run directly on a connected device/emulator:
   ```bash
   npx cap run android
   ```
