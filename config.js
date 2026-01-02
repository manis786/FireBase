import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
 const firebaseConfig = {
    apiKey: "AIzaSyBi6n1XZ3VhuDQzWlExxCmVO37N9Yvp-l4",
    authDomain: "testing-proj-10190.firebaseapp.com",
    projectId: "testing-proj-10190",
    storageBucket: "testing-proj-10190.firebasestorage.app",
    messagingSenderId: "726710867112",
    appId: "1:726710867112:web:0673e8565705cf81005e9d",
    measurementId: "G-F8P4XR9LQ6"
  };
  export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);