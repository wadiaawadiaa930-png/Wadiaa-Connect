import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const dataConfig = {
  apiKey: "AIzaSyC7no9G8E9uhrmeRTc7_iI5MlV6dq16gBI",
  authDomain: "wadiaa-e1cfb.firebaseapp.com",
  projectId: "wadiaa-e1cfb",
  storageBucket: "wadiaa-e1cfb.firebasestorage.app",
  messagingSenderId: "720622985678",
  appId: "1:720622985678:web:d0e43c77a951068d9a4b9f",
  measurementId: "G-8KH30YTMGS"
};

const dataApp = initializeApp(dataConfig, "wadiaaData");

export const dataDb = getFirestore(dataApp);
