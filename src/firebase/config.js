import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Comentarios.
const firebaseConfig = {
  apiKey: "AIzaSyCDvz0fjvtakeU8C84wfCJudr2T2-Ds4Og",
  authDomain: "opticapablo-40cd5.firebaseapp.com",
  projectId: "opticapablo-40cd5",
  storageBucket: "opticapablo-40cd5.firebasestorage.app",
  messagingSenderId: "686575306856",
  appId: "1:686575306856:web:c556e32600a2bc61d553dd"
};

const app = initializeApp(firebaseConfig);
// Si agregaste Analytics verás esto además.
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app); 