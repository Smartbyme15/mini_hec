import { app } from './firebase/config.js';
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyC-hsWZGYfyXc7fHo67j8UwjB0bDSVgMqk",
  authDomain: "student-portal-f2e6f.firebaseapp.com",
  projectId: "student-portal-f2e6f",
  storageBucket: "student-portal-f2e6f.appspot.com",
  messagingSenderId: "294646241686",
  appId: "1:294646241686:web:ea5073e7e8d249cb2b25b7"
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
