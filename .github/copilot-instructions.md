# Firebase User Authentication Project

## Project Overview
This is a client-side web application for user authentication using Firebase Auth. The app consists of a single HTML file (`index.html`) that integrates Firebase SDK for authentication features.

## Architecture
- **Main Entry Point**: `index.html` - Contains the HTML structure and embedded JavaScript for Firebase integration
- **Authentication Flow**: Client-side only, using Firebase Auth SDK
- **UI Components**: Basic HTML forms for login/signup (to be implemented)
- **State Management**: Firebase Auth state listeners for user session management

## Key Patterns
- **Firebase Configuration**: Store Firebase config in a dedicated JavaScript object at the top of the script
- **Auth Methods**: Use Firebase Auth methods like `signInWithEmailAndPassword`, `createUserWithEmailAndPassword`, `signOut`
- **Error Handling**: Display auth errors in user-friendly messages using Firebase error codes
- **Auth State Changes**: Implement `onAuthStateChanged` listener to update UI based on user login status

## Developer Workflows
- **Local Development**: Open `index.html` directly in browser or use a local server (e.g., `python -m http.server`)
- **Firebase Setup**: Create project in Firebase Console, enable Authentication, copy config to code
- **Testing Auth**: Use Firebase Auth emulator for local testing (`firebase emulators:start`)

## Dependencies
- Firebase JavaScript SDK (v9+): Include via CDN or npm
- No build tools required - pure HTML/JS

## Integration Points
- **Firebase Console**: For user management, auth providers configuration
- **External Auth**: Support Google, Facebook, etc. via Firebase Auth providers

## Code Examples
- Initialize Firebase: `const app = initializeApp(firebaseConfig);`
- Auth instance: `const auth = getAuth(app);`
- Sign in: `signInWithEmailAndPassword(auth, email, password)`

## Conventions
- Keep Firebase config secure (use environment variables for production)
- Handle auth errors gracefully with specific messages
- Update UI dynamically based on auth state