import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAvv2uOwvI89ah8e4rHklKkPPdg9_tfa4E",
  authDomain: "react-auth-project-ec03c.firebaseapp.com",
  projectId: "react-auth-project-ec03c",
  storageBucket: "react-auth-project-ec03c.firebasestorage.app",
  messagingSenderId: "1081094331140",
  appId: "1:1081094331140:web:abade77d93fa1dbe068e51"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// 👇 DO NOT initialize messaging immediately
export const getFirebaseMessaging = async () => {
  if (typeof window === "undefined") return null;

  const supported = await isSupported();
  if (!supported) {
    console.log("Messaging not supported");
    return null;
  }

  const messaging = getMessaging(app);

  try {
    const token = await getToken(messaging, {
      vapidKey: "BH3VQhi3_ePn0EvIpRY_3g_Bq9AElw_ultYqvbVm7sJT27b0zwM9nJC-qtNZ1Mf8zGYab9v41_M87Du9R4-9gIk"
    });

    console.log("FCM Token:", token);
    return messaging;
  } catch (error) {
    console.error("Token error:", error);
    return null;
  }
};