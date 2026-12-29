import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const dataConfig = {
  apiKey: "ضع_apiKey_الخاص_ب_wadiaa_e1cfb",
  authDomain: "wadiaa-e1cfb.firebaseapp.com",
  projectId: "wadiaa-e1cfb",
  storageBucket: "ضع_storageBucket_الخاص_ب_wadiaa_e1cfb",
  messagingSenderId: "ضع_messagingSenderId_الخاص_ب_wadiaa_e1cfb",
  appId: "ضع_appId_الخاص_ب_wadiaa_e1cfb"
};

export const dataApp = initializeApp(dataConfig, "wadiaaData");
export const dataAuth = getAuth(dataApp);
export const dataDb = getFirestore(dataApp);
