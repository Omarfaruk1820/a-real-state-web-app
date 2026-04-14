// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyACLGcvVAxM200lsf7fKKycXmhIY9RXrFg",
  authDomain: "a-real-state-web-app.firebaseapp.com",
  projectId: "a-real-state-web-app",
  storageBucket: "a-real-state-web-app.firebasestorage.app",
  messagingSenderId: "1090160236766",
  appId: "1:1090160236766:web:f32408307f9910d3b5ca4f",
  measurementId: "G-B294EZPM2S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export default auth