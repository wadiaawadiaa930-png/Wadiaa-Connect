import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const connectConfig = {
  apiKey: "AIzaSyB9x_nADSCbk3DUkuPL5uVjukPvqTq4axw",
  authDomain: "wadiaa-connect.firebaseapp.com",
  projectId: "wadiaa-connect",
  storageBucket: "wadiaa-connect.firebasestorage.app",
  messagingSenderId: "611529304335",
  appId: "1:611529304335:web:f1d3ed9aa0c53f9575f67a",
  measurementId: "G-7XN2537SPQ"
};

const connectApp = initializeApp(connectConfig, "wadiaaConnect");

export const auth = getAuth(connectApp);
export const connectDb = getFirestore(connectApp);
