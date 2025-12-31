// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAuth } from 'firebase/auth'

// Your web app's Firebase configuration
// For Firebase JS SDK v9-compat and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBwm7n2gRXqYI5yuA97K8KBrrY9sAWcEk8",
  authDomain: "school-management-system-c1a31.firebaseapp.com",
  projectId: "school-management-system-c1a31",
  storageBucket: "school-management-system-c1a31.appspot.com", // Update if Firebase gives you a different URL
  messagingSenderId: "190410639418",
  appId: "1:190410639418:web:aec13b6aedc67d35c74d03",
  measurementId: "G-0TJJ83WVXP"
}

// Initialize Firebase - prevent duplicate initialization during development
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()

// Initialize Firebase services
export const db = getFirestore(app)
export const storage = getStorage(app)
export const auth = getAuth(app)

export default app
