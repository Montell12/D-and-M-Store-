// firebaseInit.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

const firebaseConfig = {
    apiKey: "AIzaSyDynSWC5GK3314dwwjZPFQ4FybPp9PhmP0",
    authDomain: "d-and-m-store.firebaseapp.com",
    projectId: "d-and-m-store",
    storageBucket: "d-and-m-store.firebasestorage.app",
    messagingSenderId: "792347758346",
    appId: "1:792347758346:web:9645e024fdb01190ac34f3"
};

export const app = initializeApp(firebaseConfig);
