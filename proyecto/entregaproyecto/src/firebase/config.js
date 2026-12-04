import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC8wtcMx0_2CiSo2rOwh_nNOL8YEwG8u9Q",
  authDomain: "react2026-f5a21.firebaseapp.com",
  projectId: "react2026-f5a21",
  storageBucket: "react2026-f5a21.firebasestorage.app",
  messagingSenderId: "541974520142",
  appId: "1:541974520142:web:30f355bd073e64e602fe1f",
};

const app = initializeApp(firebaseConfig);

// Base de datos
const db = getFirestore(app);

// Para el login
const auth = getAuth(app);

export { db, auth };
