// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBhkO4Vsa99QVpHRl7GSUMqaMSP3CxzO0Y",
  authDomain: "practica-tdaw.firebaseapp.com",
  projectId: "practica-tdaw",
  storageBucket: "practica-tdaw.firebasestorage.app",
  messagingSenderId: "595410513136",
  appId: "1:595410513136:web:14ce232de3005966386635",
  measurementId: "G-ZFBJ60VZ1B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
