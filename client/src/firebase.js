// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "arthive-df0c6.firebaseapp.com",
  projectId: "arthive-df0c6",
  storageBucket: "arthive-df0c6.firebasestorage.app",
  messagingSenderId: "783721233079",
  appId: "1:783721233079:web:50706c97029bf73a732b32"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);