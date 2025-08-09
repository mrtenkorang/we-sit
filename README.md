# WeSit Mobile App (React Native)

This project is a React Native mobile application for the WeSit platform, designed to connect parents with trusted sitters. It features a robust architecture with Firebase as the backend, Redux Toolkit for state management, and a clear separation of UI from business logic.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Setup and Installation](#setup-and-installation)
- [Firebase Configuration](#firebase-configuration)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Key Technologies](#key-technologies)
- [Contributing](#contributing)
- [License](#license)

## Features

### Core Features (MVP)

**For Parents:**
- Account Creation and Login (with email and phone verification)
- Parent Dashboard:
  - Post a new sit (select start time and number of hours for a specific date)
  - View sitter bids (each bid shows the sitter’s proposed rate and their reason if they’ve adjusted earnings)
  - Select a sitter and confirm the booking
  - Make payment via Payfast (simulated for now)
  - View booking history (past and upcoming sits)
- Sitter Profiles (including sitter bios, ratings, and reviews)
- Ratings and Reviews (parents leave a review after each sit)

**For Sitters:**
- Sitter Application Flow (submit ID, references, bio, location, etc. - partially implemented)
- Sitter Dashboard:
  - View available sits
  - Submit a bid on a sit, including:
    - Option to increase their earnings from the standard amount
    - A required reason field for why they’re increasing (e.g., longer travel, last-minute booking, etc.)
  - See confirmed bookings
  - Manage profile info (photo, location, bio, availability)
- Rates and Commission Transparency:
  - Sitters see the net amount they will earn (i.e., the total amount the parent pays minus WeSit’s 20% commission)
  - Parents are shown the full booking amount, inclusive of commission
- Ratings and Reviews:
  - Sitters may review parents after sits
  - Note: Reviews from sitters are only visible to other sitters

**For Admin (Conceptual/Partial Implementation):**
- Admin Dashboard:
  - Approve sitter applications
  - View and edit bookings
  - Monitor user activity
  - Manage disputes or complaints
- Data Export (CSV download of bookings, users, etc.)
- Notification Management (control emails/SMS sent from the platform)

### System-Wide Features
- Booking Flow Support: Fixed-date bookings, custom bidding, and parent selection
- Payment Gateway Integration via Payfast (simulated for now)
- Location Support: Show sitters relevant bookings based on proximity
- Notifications: Email/SMS alerts for booking confirmations, bid activity, payments, and reminders (conceptual)
- Mobile Responsiveness
- Data Protection: All systems to comply with POPIA requirements (conceptual)

## Architecture

This application follows a clean architecture approach, separating concerns into distinct layers:

- **Presentation Layer (screens, components):** Handles UI rendering and user interaction.
- **Application Layer (store/redux):** Manages application state and business logic.
- **Domain Layer (models):** Defines core entities and business rules.
- **Data Layer (services, repositories):** Abstracts data sources (Firebase) and provides data access.

**Key Architectural Decisions:**
- **Firebase Backend:** Utilized for authentication, Firestore database, and cloud storage.
- **Redux Toolkit:** For predictable state management, simplifying complex state logic and side effects.
- **React Navigation:** For intuitive and robust screen navigation.
- **Repository Pattern:** To abstract data operations and make the application independent of specific data sources.

## Setup and Installation

Before running the app, ensure you have the following installed:

- Node.js (LTS version recommended)
- npm (comes with Node.js)
- React Native CLI (`npm install -g react-native-cli`)
- Android Studio (for Android development) or Xcode (for iOS development)

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd wesit_app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

## Firebase Configuration

To connect the app to your Firebase project, follow these steps:

1.  **Create a Firebase Project:**
    - Go to the [Firebase Console](https://console.firebase.google.com/).
    - Click "Add project" and follow the on-screen instructions.

2.  **Enable Firebase Services:**
    - In your Firebase project, enable **Authentication** (Email/Password provider).
    - Enable **Firestore Database** (start in production mode).
    - Enable **Cloud Storage**.

3.  **Add Android App to Firebase:**
    - In your Firebase project settings, add an Android app.
    - Follow the instructions to register your app and download the `google-services.json` file.
    - Place this file in your `wesit_app/android/app/` directory.

4.  **Add iOS App to Firebase:**
    - In your Firebase project settings, add an iOS app.
    - Follow the instructions to register your app and download the `GoogleService-Info.plist` file.
    - Place this file in your `wesit_app/ios/` directory.
    - Open your iOS project in Xcode (`wesit_app/ios/wesit_app.xcworkspace`), right-click on your project name, and select "Add Files to 'wesit_app'". Select the `GoogleService-Info.plist` file.

5.  **Configure Firebase for React Native:**
    - Ensure you have run `npm install` as the `@react-native-firebase` packages are already included in `package.json`.
    - For iOS, navigate to the `ios` directory and run `pod install`.

## Running the App

To run the app on an emulator or device:

1.  **Start the Metro Bundler:**
    ```bash
    npm start
    ```

2.  **Run on Android:**
    ```bash
    npx react-native run-android
    ```

3.  **Run on iOS (macOS only):**
    ```bash
    npx react-native run-ios
    ```

## Project Structure

```
wesit_app/
├── android/                # Android native project files
├── ios/                    # iOS native project files
├── node_modules/           # Installed Node.js modules
├── src/
│   ├── assets/             # Static assets (images, fonts, etc.)
│   ├── components/         # Reusable UI components
│   ├── context/            # React Context API (if used)
│   ├── hooks/              # Custom React Hooks
│   ├── models/             # Data models (e.g., User, Booking)
│   ├── navigation/         # React Navigation setup
│   ├── screens/            # Individual screens/pages of the app
│   │   ├── Admin/
│   │   ├── Auth/
│   │   ├── Parent/
│   │   └── Sitter/
│   ├── services/           # API calls, Firebase interactions, repositories
│   └── store/              # Redux Toolkit store, slices, and actions
├── App.js                  # Main application entry point
├── index.js                # React Native entry point
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## Key Technologies

- **React Native:** For cross-platform mobile application development.
- **Firebase:** Backend as a Service (BaaS) for authentication, database (Firestore), and storage.
- **Redux Toolkit:** Official recommended way to use Redux, simplifying state management.
- **React Navigation:** For handling navigation between different screens.
- **JavaScript (ES6+):** Programming language.

## Contributing

Feel free to fork the repository and contribute. Please follow the existing code style and submit pull requests for any new features or bug fixes.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


