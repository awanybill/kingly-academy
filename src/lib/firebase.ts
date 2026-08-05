import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyDta6mrISr5H5frAkQq-jzH1RQyE5ncQc",
  authDomain: "kingly-academy.firebaseapp.com",
  projectId: "kingly-academy",
  storageBucket: "kingly-academy.firebasestorage.app",
  messagingSenderId: "349666882555",
  appId: "1:349666882555:web:a3bcf741018e7c2f0c915e"
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);


// Firebase services

export const db = getFirestore(app);

export const auth = getAuth(app);

export const storage = getStorage(app);