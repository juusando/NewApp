# Capacitor + React + Vite Template

A production-ready template for building cross-platform apps with Capacitor, React, TypeScript, and Vite.

## Features

- **Frameworks**: React 19, TypeScript, Vite 6
- **Mobile**: Capacitor 7 (iOS, Android)
- **Styling**: SCSS, CSS Variables for theming (Light/Dark mode)
- **Navigation**: React Router 7 with Swipe Navigation support
- **Components**: Reusable UI components (Buttonz, Inputz, Switchz, Popup, etc.)
- **Icons**: SVG icon system with optimized loading
- **Quality**: ESLint, Prettier configured
- **State Management**: LocalStorage persistence examples
- **Pages**:
  - Settings
  - About
  - Web Browser integration
  - Roadmap & Design System

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or pnpm
- Xcode (for iOS)
- Android Studio (for Android)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the web development server:
```bash
npm run dev
```

### Building

Build the web assets:
```bash
npm run build
```

### Mobile Development

Sync with Capacitor:
```bash
npx cap sync
```

Run on iOS:
```bash
npx cap open ios
```

Run on Android:
```bash
npx cap open android
```

## Project Structure

- `src/assets`: Static assets (icons, images)
- `src/components`: Reusable UI components
- `src/hooks`: Custom React hooks (useLocalNotifications, useStatusBarStyle)
- `src/pages`: Application pages/screens
- `src/styles`: Global styles and SCSS variables
- `src/scripts`: Utility scripts
- `capacitor.config.ts`: Capacitor configuration

## Analytics (PocketBase)

Usage is stored in the `app_usage` collection on PocketBase (`utils/analytics`). For data to be saved:

1. **API Rules** (PocketBase Admin → app_usage → API Rules): set **List**, **Create**, and **Update** to allow. If denied, the app will log `[Analytics] createRecord failed 403` (or similar) in the console.
2. **Collection fields** should include: `app`, `user`, `user_id`, `location`, `uses`, `days_use`, `first_use`, `last_use`, `device`, `app_version`, `crashed`, `ip`, `city_country`.
3. **CORS**: If you run in the browser, ensure your PocketBase server allows your app origin.
4. **IP on native (iOS/Android)**: The app does not call external IP APIs on device. Add PocketBase hooks so the server sets IP when the app creates/updates records. See **utils/analytics/POCKETBASE_IP_HOOK.md** for exact beforeCreate/beforeUpdate code (set `record.ip` from `e.realIP()` or `e.remoteIP()`).

## Linting & Formatting

Run linting:
```bash
npm run lint
```

## License

MIT
