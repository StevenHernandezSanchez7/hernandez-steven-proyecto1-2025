// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPtuaG1Pb_DGuuIUKeS9uGGZ896cby4jo",
  authDomain: "hernandez-steven-prueba1-2025.firebaseapp.com",
  databaseURL: "https://hernandez-steven-prueba1-2025-default-rtdb.firebaseio.com",
  projectId: "hernandez-steven-prueba1-2025",
  storageBucket: "hernandez-steven-prueba1-2025.firebasestorage.app",
  messagingSenderId: "688025878744",
  appId: "1:688025878744:web:8cb2a906261632001797ad",
  measurementId: "G-FWYV9XEPPL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);