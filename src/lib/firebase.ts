import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

// IMPORTANT: Replace this with your own Firebase project configuration.
// You can find this in your Firebase project settings.
const firebaseConfig: FirebaseOptions = {
  apiKey: "YOUR_API_KEY", // e.g. AIzaSyA...
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID", // e.g. 1234567890
  appId: "YOUR_APP_ID", // e.g. 1:1234567890:web:abcdef...
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// In a real app, you would use persistence, but for this demo, we'll keep it simple.
// For example, to enable local persistence:
// import { browserLocalPersistence, setPersistence } from "firebase/auth";
// setPersistence(auth, browserLocalPersistence);

export { app, auth };
