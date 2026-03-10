// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvv2uOwvI89ah8e4rHklKkPPdg9_tfa4E",
  authDomain: "react-auth-project-ec03c.firebaseapp.com",
  projectId: "react-auth-project-ec03c",
  storageBucket: "react-auth-project-ec03c.firebasestorage.app",
  messagingSenderId: "1081094331140",
  appId: "1:1081094331140:web:abade77d93fa1dbe068e51"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

