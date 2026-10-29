# StayHub - Property Rental App

A modern React Native mobile application for discovering and booking unique properties. Built with Expo and TypeScript.

## Features

- 🗺️ **Interactive Map View** - Browse properties on an interactive map with clustering
- 🏠 **Property Listings** - Explore properties with detailed information and images
- 🔍 **Advanced Search** - Filter by location, dates, and guest count
- 💾 **Saved Properties** - Save your favorite properties for later
- 📅 **Booking Management** - Track your upcoming and past reservations
- 💬 **Messaging** - Communicate with property hosts
- 👤 **User Profiles** - Manage your account and preferences
- 🎨 **Modern UI** - Beautiful, intuitive interface with smooth animations

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tooling
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based routing
- **Clerk** - Authentication and user management
- **React Native Maps** - Map integration with clustering
- **Reanimated** - Smooth animations
- **Bottom Sheet** - Modern UI components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd stayhub
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env` in the root directory
   - Add your Clerk publishable key:
   ```
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key_here
   ```

4. Start the development server:
```bash
npm start
```

5. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## Project Structure

```
stayhub/
├── app/                    # App routes and screens
│   ├── (modals)/          # Modal screens
│   ├── (tabs)/            # Tab navigation screens
│   └── listing/           # Property detail pages
├── assets/                # Images, fonts, and data
├── components/            # Reusable UI components
├── constants/            # App constants and styles
└── hooks/                # Custom React hooks
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser

## Features Overview

### Property Discovery
- Browse properties by category (Studios, Villas, Luxury, Urban, Coastal, Mountain)
- View properties on an interactive map
- Filter and search with advanced options

### Booking Flow
- Select location, dates, and number of guests
- View detailed property information
- Book properties directly from the app

### User Experience
- Smooth animations and transitions
- Bottom sheet interactions
- Haptic feedback
- Responsive design

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

Built with ❤️ using React Native and Expo.

