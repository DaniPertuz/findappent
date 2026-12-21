# FindApp

<!-- markdownlint-disable MD033 -->
<div align="center"><img src="./src/assets/icons/fa_complete_color.png" alt="FindApp Logo" width="600" /></div>

FindApp is a cross-platform mobile application built with React Native and TypeScript, designed to help business owners and administrators manage their business presence within the FindApp ecosystem.

The application provides a centralized interface for managing business information, products, multimedia content, customer reviews, and business performance statistics.

It also offers subscription plans that determine the visibility priority and content management capabilities available to each business.

## Features

### Business Management

- Create and manage business profiles.
- Update business information, descriptions, categories, and contact details.
- Manage business addresses and geographic coordinates.
- Configure weekly business hours or customized schedules.
- Manage business profile pictures and multimedia galleries.

### Product Management

- Create, update, and delete products.
- Manage product descriptions, categories, prices, and currencies.
- Upload and manage product images.
- Select the main image for each product.

### Business Analytics

- View business ratings and customer reviews.
- Monitor the number of users who have added a business to their favorites.
- Explore monthly search statistics.
- Analyze frequently searched keywords.
- Visualize business performance metrics through interactive charts.

### Customer Reviews

- Access customer ratings and reviews.
- Review feedback associated with a business.
- Navigate through paginated review results.

### Subscription Management

FindApp provides three subscription levels:

- **Basic:** Essential business visibility and limited multimedia management.
- **Regular:** Medium search-result priority and expanded multimedia capabilities.
- **Premium:** Higher search-result priority and extended multimedia management.

Available features and content limits depend on the selected subscription plan.

### Authentication and User Profiles

- User registration and authentication.
- Password recovery.
- Persistent authentication sessions.
- User profile and profile picture management.
- Communication with the backend API.

### Additional Capabilities

- Geocoding and address lookup using Google Maps services.
- Image and video management through Cloudinary.
- Local application preferences and theme customization.
- Native Android and iOS support.

## Tech Stack

### Mobile Application

| Technology | Purpose |
| --- | --- |
| React Native 0.76.2 | Cross-platform mobile development |
| TypeScript | Static typing |
| React Navigation 6 | Application navigation |
| Zustand 5 | Global state management |
| Axios | HTTP communication |
| Formik | Form management |
| Yup | Data validation |
| AsyncStorage | Local data persistence |
| Cloudinary | Image and video management |
| React Native Image Picker | Image selection and capture |
| React Native Geocoding | Geocoding services |
| React Native Gifted Charts | Data visualization |
| React Native SVG | Vector graphics |

### Backend and External Services

- **NestJS:** Backend API.
- **MongoDB:** Data persistence.
- **Cloudinary:** Image and video storage.
- **Google Maps Platform:** Geocoding services.
- **Render:** Backend hosting.
- **Stripe:** Subscription payment infrastructure through the backend.

## Architecture

The application follows a layered architecture that separates business logic, data access, and presentation concerns.

The main architectural layers are:

- **Core:** Business entities and use cases.
- **Adapters:** Implementations for HTTP requests, storage, and image selection.
- **Configuration:** External service and API configuration.
- **Presentation:** Screens, reusable components, navigation, hooks, and application providers.
- **Store:** Global application state management using Zustand.

FindApp communicates with an external backend API for authentication, business information, products, reviews, subscriptions, and analytics.

## Project Structure

```text
findappent/
├── android/                  # Android native project
├── ios/                      # iOS native project
├── src/
│   ├── adapters/             # External service implementations
│   ├── config/               # Application configuration
│   ├── core/                 # Entities and use cases
│   ├── presentation/         # Screens, components and hooks
│   ├── store/                # Global state management
│   ├── types/                # TypeScript definitions
│   └── utils/                # Shared utilities
├── __tests__/                # Automated tests
├── .env.example              # Environment variables template
├── FindAppEnt.tsx            # Application entry component
├── babel.config.js           # Babel configuration
├── metro.config.js           # Metro bundler configuration
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## Getting Started

Follow these instructions to configure and run FindApp locally.

### Prerequisites

Make sure you have the following tools installed before proceeding.

#### General Requirements

- Node.js 18 or later.
- Yarn 1.x or npm.
- Git.

#### Android Development

- Android Studio.
- Android SDK Platform 35.
- Android SDK Build-Tools 35.0.0.
- Android NDK 26.1.10909125.
- CMake 3.22.1 or compatible.
- JDK 17.
- An Android emulator or a physical Android device.

#### iOS Development

- macOS.
- Xcode.
- CocoaPods.
- Ruby 2.6.10 or later.

For additional information, refer to the official [React Native Environment Setup](https://reactnative.dev/docs/0.76/set-up-your-environment) documentation.

### 1. Clone the Repository

```bash
git clone https://github.com/DaniPertuz/findappent.git

cd findappent
```

### 2. Install Dependencies

Using Yarn:

```bash
yarn install
```

Alternatively, using npm:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory using `.env.example` as a reference.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open the `.env` file and configure the required values:

| Variable | Description |
| --- | --- |
| `GOOGLE_MAPS_API_KEY` | Google Maps API key used for geocoding. |
| `API_URL` | Base URL of the FindApp backend API. |
| `API_URL_ANDROID` | Android-specific API URL placeholder. |
| `API_URL_IOS` | iOS-specific API URL placeholder. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. See the security note below. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name. |
| `CLOUDINARY_DESTROY_PIC_URL` | Cloudinary image deletion endpoint. |
| `CLOUDINARY_UPLOAD_PIC_URL` | Cloudinary image upload endpoint. |
| `CLOUDINARY_UPLOAD_PRESET` | Cloudinary upload preset. |
| `CLOUDINARY_URL` | Cloudinary URL used for image resources. |

**Important:**

- Obtain your own API keys and credentials for external services.
- Do not commit your `.env` file to Git.
- Do not reuse production credentials in local development.
- Cloudinary API secrets should never be exposed in a mobile application. The current implementation uses this secret in the frontend for image deletion. This operation should be moved to the backend before production deployment.

The application currently reads `API_URL` as its HTTP client base URL. The Android and iOS specific variables are declared in the environment configuration but are not currently used by the API client.

### 4. Configure Backend Connectivity

FindApp requires a compatible backend API to provide authentication, business information, products, reviews, subscriptions, and analytics.

Configure `API_URL` in your `.env` file according to your development environment.

Examples:

**Android Emulator:**

```env
API_URL=http://10.0.2.2:3000
```

**iOS Simulator:**

```env
API_URL=http://localhost:3000
```

**Physical Device:**

```env
API_URL=http://192.168.1.100:3000
```

Replace the IP address and port with the actual address where your backend is running.

When using a physical device, make sure both your computer and mobile device are connected to the same local network and that your firewall allows the connection.

Make sure the backend API is running and accessible before launching FindApp.

### 5. Android Setup

Make sure Android Studio and the required Android SDK components are properly installed.

Start an Android emulator or connect a physical device with USB debugging enabled.

Verify that the device is available:

```bash
adb devices
```

Start the Metro development server:

```bash
yarn start
```

Open a second terminal in the project root and execute:

```bash
yarn android
```

This command builds and installs the application on the connected Android device or emulator.

### 6. iOS Setup

**Note:** iOS development requires macOS and Xcode.

Install the Ruby dependencies:

```bash
bundle install
```

Install the iOS native dependencies:

```bash
cd ios

bundle exec pod install

cd ..
```

Start the Metro development server:

```bash
yarn start
```

Open another terminal and execute:

```bash
yarn ios
```

Alternatively, open the generated `.xcworkspace` file inside the `ios` directory using Xcode and run the application from there.

## Available Scripts

The following scripts are defined in `package.json`:

| Command | Description |
| --- | --- |
| `yarn start` | Starts the Metro development server. |
| `yarn android` | Builds and launches the Android application. |
| `yarn ios` | Builds and launches the iOS application. |
| `yarn test` | Runs the Jest test suite. |
| `yarn lint` | Runs ESLint to analyze the codebase. |

## Troubleshooting

### Reset Metro Cache

If you experience bundling or caching issues, run:

```bash
yarn start --reset-cache
```

### Clean Android Build

If you encounter Android build issues, clean the Gradle build:

**Windows:**

```powershell
cd android

.\gradlew clean

cd ..
```

**macOS / Linux:**

```bash
cd android

./gradlew clean

cd ..
```

Then rebuild the application:

```bash
yarn android
```

### Reinstall iOS Dependencies

If you encounter CocoaPods dependency issues:

```bash
cd ios

bundle exec pod install

cd ..
```

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you want to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the available tests and lint checks.
5. Submit a pull request describing your changes.

## License

A license has not yet been specified for this repository. Please contact the repository owner before redistributing or using the project under an assumed open-source license.

---

**FindApp** — Manage your business presence and grow your visibility.
