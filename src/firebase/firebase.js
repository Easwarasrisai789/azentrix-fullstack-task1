import { initializeApp } from "firebase/app";

import { 
  getAuth 
} from "firebase/auth";

import { 
  getFirestore 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDp2MFHytbsN--S_A48ujtwaqlRs3xj_FQ",
  authDomain: "fullstacks-870e8.firebaseapp.com",
  projectId: "fullstacks-870e8",
  storageBucket: "fullstacks-870e8.firebasestorage.app",
  messagingSenderId: "268952458407",
  appId: "1:268952458407:web:121abba90ccf2814e6b782",
  measurementId: "G-5ZTX6NH79K"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;