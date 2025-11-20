# MealPlanner Android APK Build Guide

This guide explains how to build your MealPlanner web app as an Android APK using Capacitor.

## Prerequisites

You'll need the following installed on your computer:
- Node.js (v18+)
- Android SDK (Android Studio)
- Java Development Kit (JDK 11+)
- Git

## Setup Instructions

### 1. Clone Your Project
```bash
git clone <your-replit-repo-url>
cd mealplanner
npm install
```

### 2. Initialize Capacitor Android Platform

The Capacitor configuration has been created (`capacitor.config.ts`). Now initialize the Android platform:

```bash
npx cap add android
```

### 3. Build the Web App

```bash
npm run build
```

This creates an optimized build in `dist/public/` that Capacitor will use.

### 4. Sync with Android Platform

After building, sync the changes:

```bash
npx cap sync android
```

### 5. Build the APK

#### Option A: Using Android Studio (Recommended)

```bash
npx cap open android
```

This opens Android Studio. Then:
1. Click **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for the build to complete
3. The APK will be in `android/app/build/outputs/apk/debug/app-debug.apk`

#### Option B: Using Command Line

```bash
cd android
./gradlew assembleDebug
```

The APK will be generated at: `android/app/build/outputs/apk/debug/app-debug.apk`

### 6. Install on Android Device/Emulator

Connect your Android device via USB, or start an Android emulator, then:

```bash
npx cap run android
```

Or manually:
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## Releasing to Production

For a production APK, follow these steps in Android Studio:

1. **Build → Generate Signed Bundle/APK**
2. Create or select your keystore file
3. Choose "APK" and "Release"
4. Wait for the build to complete
5. The release APK will be in `android/app/release/`

## Troubleshooting

### Issue: `gradlew not found`
```bash
cd android
chmod +x gradlew
```

### Issue: API calls not working
Make sure your backend server is accessible. Update `capacitor.config.ts` if needed:
```typescript
server: {
  url: 'https://your-server.com',  // If using external server
  cleartext: true,  // For local development
}
```

### Issue: App crashes on startup
Check the logs:
```bash
adb logcat | grep "mealplanner"
```

## Architecture

The Android app uses Capacitor, which wraps your React web app in a WebView with native Android bridges. This means:

- **Frontend**: Your existing React app (built to `dist/public/`)
- **Backend**: Node.js/Express server that must be accessible from the Android device
- **Native Bridge**: Capacitor handles Android-specific functionality

## Backend Configuration

Your app communicates with the backend Express server. For the Android app to work:

1. **Local Testing**: Backend must be on the same network and accessible via IP
2. **Production**: Deploy your backend to a public server and update API endpoints

## Next Steps

After you have the APK:

1. **Test on Android device**: Verify all features work
2. **Get a signing key**: Required for Play Store submission
3. **Optimize performance**: Remove unused dependencies, compress images
4. **Prepare for distribution**: 
   - Add app icon
   - Update app name and description
   - Configure app permissions in `android/app/src/main/AndroidManifest.xml`

## Useful Commands

```bash
# View device logs
adb logcat

# List connected devices
adb devices

# Uninstall app
adb uninstall com.mealplanner.app

# Clear app data
adb shell pm clear com.mealplanner.app

# Rebuild everything
npm run build && npx cap sync android && npx cap run android
```

## Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Development](https://developer.android.com/)
- [Capacitor Android Guide](https://capacitorjs.com/docs/android)
