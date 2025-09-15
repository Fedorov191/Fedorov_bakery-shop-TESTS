// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCyS3csp6unbL699Z5I5t3IyvQlkfIX--0",
    authDomain: "bakery-shop-1bceb.firebaseapp.com",
    projectId: "bakery-shop-1bceb",
    storageBucket: "bakery-shop-1bceb.firebasestorage.app",
    messagingSenderId: "466779407232",
    appId: "1:466779407232:web:60ec4c7c9383d7c961b765",
    measurementId: "G-CLJE296XML"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)