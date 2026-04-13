importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAvv2uOwvI89ah8e4rHklKkPPdg9_tfa4E",
  authDomain: "react-auth-project-ec03c.firebaseapp.com",
  projectId: "react-auth-project-ec03c",
  storageBucket: "react-auth-project-ec03c.firebasestorage.app",
  messagingSenderId: "1081094331140",
  appId: "1:1081094331140:web:abade77d93fa1dbe068e51"
});

const messaging = firebase.messaging();