// Firebase Configuration
// Values extracted from google-services.json

export const firebaseConfig = {
  apiKey: "AIzaSyAkVEevnnmRpvTleUp052QPL-HVNKGRgFc",
  authDomain: "login-f2e89.firebaseapp.com",
  databaseURL: "https://login-f2e89-default-rtdb.firebaseio.com",
  projectId: "login-f2e89",
  storageBucket: "login-f2e89.appspot.com",
  messagingSenderId: "267793837412",
  appId: "1:267793837412:android:3a8ec1ab092352849cde71"
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
} from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const database = getDatabase(app);
export const storage = getStorage(app);

// Export auth functions
export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
};

export default app;

