import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDqHwI2RGSOwCF1obnHNbGQcu_VZBRw1A",
  authDomain: "finance-dashboard-f7cff.firebaseapp.com",
  projectId: "finance-dashboard-f7cff",
  storageBucket: "finance-dashboard-f7cff.firebasestorage.app",
  messagingSenderId: "659924309334",
  appId: "1:659924309334:web:1779bef51c5056722bf2f7",
  measurementId: "G-QHJ5MKG69N"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);