import { initializeApp } from "firebase/app"
import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBZP_KA3NCZyDvfig8L-O_ADSodKhq8Zlc",
  authDomain: "smart-exam-seating-35311.firebaseapp.com",
  projectId: "smart-exam-seating-35311",
  storageBucket: "smart-exam-seating-35311.firebasestorage.app",
  messagingSenderId: "11086256842",
  appId: "1:11086256842:web:c667b449f70b5367da3233",
  measurementId: "G-Q7YKE48LMP"
};



const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const googleProvider =
  new GoogleAuthProvider()