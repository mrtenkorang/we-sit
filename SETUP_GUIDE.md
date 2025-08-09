# WeSit App Setup Guide

This guide will walk you through setting up the WeSit React Native application from scratch.

## Prerequisites

Before you begin, ensure you have the following installed on your development machine:

### Required Software

1. **Node.js (LTS version)**
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

3. **Git**
   - Download from [git-scm.com](https://git-scm.com/)

### For Android Development

4. **Android Studio**
   - Download from [developer.android.com](https://developer.android.com/studio)
   - Install Android SDK (API level 28 or higher)
   - Set up Android Virtual Device (AVD)

5. **Java Development Kit (JDK 8 or 11)**
   - Download from [Oracle](https://www.oracle.com/java/technologies/javase-downloads.html) or use OpenJDK

### For iOS Development (macOS only)

6. **Xcode**
   - Download from Mac App Store
   - Install Xcode Command Line Tools: `xcode-select --install`

7. **CocoaPods**
   ```bash
   sudo gem install cocoapods
   ```

## Environment Setup

### Android Environment Variables

Add the following to your `~/.bashrc`, `~/.zshrc`, or equivalent:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Reload your shell configuration:
```bash
source ~/.bashrc  # or ~/.zshrc
```

## Project Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd wesit_app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Configuration

#### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "wesit-app" (or your preferred name)
4. Follow the setup wizard

#### Enable Firebase Services

1. **Authentication:**
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider
   - Optionally enable "Phone" provider for phone verification

2. **Firestore Database:**
   - Go to Firestore Database
   - Click "Create database"
   - Start in production mode (or test mode for development)
   - Choose a location close to your users

3. **Storage:**
   - Go to Storage
   - Click "Get started"
   - Set up security rules as needed

#### Configure Android App

1. In Firebase Console, click "Add app" > Android
2. Enter package name: `com.wesitapp` (or your chosen package name)
3. Download `google-services.json`
4. Place the file in `wesit_app/android/app/`

#### Configure iOS App (macOS only)

1. In Firebase Console, click "Add app" > iOS
2. Enter bundle ID: `com.wesitapp` (or your chosen bundle ID)
3. Download `GoogleService-Info.plist`
4. Place the file in `wesit_app/ios/`
5. Open `wesit_app/ios/wesit_app.xcworkspace` in Xcode
6. Right-click on project name > "Add Files to 'wesit_app'"
7. Select `GoogleService-Info.plist`

### 4. Platform-Specific Setup

#### Android Setup

1. **Update package name (if different from com.wesitapp):**
   - Edit `android/app/src/main/java/com/wesitapp/MainActivity.java`
   - Edit `android/app/src/main/java/com/wesitapp/MainApplication.java`
   - Edit `android/app/src/main/AndroidManifest.xml`
   - Edit `android/app/build.gradle`

2. **Verify Android setup:**
   ```bash
   npx react-native doctor
   ```

#### iOS Setup (macOS only)

1. **Install iOS dependencies:**
   ```bash
   cd ios
   pod install
   cd ..
   ```

2. **Update bundle identifier (if different from com.wesitapp):**
   - Open `ios/wesit_app.xcworkspace` in Xcode
   - Select project > Target > General
   - Update Bundle Identifier

## Running the Application

### Start Metro Bundler

```bash
npm start
```

### Run on Android

1. **Start Android emulator** or connect physical device
2. **Run the app:**
   ```bash
   npx react-native run-android
   ```

### Run on iOS (macOS only)

1. **Run the app:**
   ```bash
   npx react-native run-ios
   ```

## Troubleshooting

### Common Issues

#### Metro Bundler Issues
```bash
# Clear Metro cache
npx react-native start --reset-cache

# Clear npm cache
npm start -- --reset-cache
```

#### Android Build Issues
```bash
# Clean Android build
cd android
./gradlew clean
cd ..

# Rebuild
npx react-native run-android
```

#### iOS Build Issues (macOS only)
```bash
# Clean iOS build
cd ios
xcodebuild clean
cd ..

# Reinstall pods
cd ios
pod deintegrate
pod install
cd ..
```

#### Firebase Connection Issues

1. **Verify configuration files are in correct locations:**
   - `android/app/google-services.json`
   - `ios/GoogleService-Info.plist`

2. **Check package names match Firebase configuration**

3. **Ensure Firebase services are enabled in console**

### Getting Help

If you encounter issues:

1. Check the [React Native documentation](https://reactnative.dev/docs/getting-started)
2. Check the [Firebase documentation](https://firebase.google.com/docs)
3. Search for similar issues on [Stack Overflow](https://stackoverflow.com/)
4. Check the project's GitHub issues

## Development Workflow

### Code Structure Guidelines

1. **Follow the established folder structure**
2. **Separate UI from business logic**
3. **Use Redux for state management**
4. **Keep components small and focused**
5. **Write meaningful commit messages**

### Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

### Building for Production

#### Android
```bash
cd android
./gradlew assembleRelease
```

#### iOS (macOS only)
1. Open `ios/wesit_app.xcworkspace` in Xcode
2. Select "Generic iOS Device" or your device
3. Product > Archive

## Next Steps

After successful setup:

1. **Explore the codebase** to understand the architecture
2. **Test core features** like authentication and navigation
3. **Set up your development environment** with preferred IDE/editor
4. **Review the project documentation** for feature specifications
5. **Start contributing** to the project

## Support

For additional support or questions about the setup process, please refer to the main README.md file or contact the development team.

