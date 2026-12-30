import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";

// These values are public by design: every visitor's browser receives them.
// Kept in the code so that a build can never go out without them.
const app = initializeApp({
  apiKey: "AIzaSyBOBuykC4SkN1tFtnYExkVDouVSFJPWIS8",
  authDomain: "task-in.firebaseapp.com",
  projectId: "task-in",
  storageBucket: "task-in.appspot.com",
  messagingSenderId: "351919215555",
  appId: "1:351919215555:web:347bdac5182124f824a376",
});

export const auth = getAuth(app);

// Local testing without real accounts: `firebase emulators:start --only auth`.
if (import.meta.env.DEV && import.meta.env.VITE_AUTH_EMULATOR) {
  connectAuthEmulator(auth, import.meta.env.VITE_AUTH_EMULATOR, { disableWarnings: true });
}
