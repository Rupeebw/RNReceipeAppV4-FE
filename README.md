# Recipe App

A clean React Native recipe application built with Expo Router, following feature-based architecture.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on your preferred platform:
   - iOS: `npm run ios`
   - Android: `npm run android`
   - Web: `npm run web`

4. Run tests:
   ```bash
   npm test
   ```

## Project Structure

Following feature-based architecture:

```
src/
├── components/           # Shared UI components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.styles.ts
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   └── index.ts
├── screens/             # Screen components
│   ├── Home/
│   │   ├── HomeScreen.tsx
│   │   ├── HomeScreen.styles.ts
│   │   ├── HomeScreen.test.tsx
│   │   └── index.ts
│   └── ...
├── navigation/          # Navigation configuration
│   ├── AppNavigator.tsx
│   └── index.ts
├── services/           # API and business logic
│   ├── api.ts
│   └── index.ts
├── utils/              # Utility functions
│   ├── helpers.ts
│   └── index.ts
├── App.tsx             # Main app component
└── index.tsx           # Main entry point
```

## Features

- **Feature-based Architecture**: Components, styles, and tests grouped by feature
- **TypeScript Support**: Full type safety throughout the application
- **Testing Ready**: Jest and React Native Testing Library configured
- **Clean Code**: Following Expo and React Native best practices
- **Modular Design**: Easy to extend and maintain

## Development

This project uses:
- React Native with Expo
- TypeScript for type safety
- Expo Router for navigation
- Jest for testing
- ESLint for code quality
- Feature-based directory structure

## Architecture Principles

- **Separation of Concerns**: Each feature has its own directory
- **Reusability**: Shared components in the components directory
- **Testability**: Each component has corresponding test files
- **Maintainability**: Clear file naming and organization
