import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkhsuRxNOgFRJEx28zxSSNft30cfh6ZOQ",
  authDomain: "project-hackathon-dc4b1.firebaseapp.com",
  projectId: "project-hackathon-dc4b1",
  storageBucket: "project-hackathon-dc4b1.firebasestorage.app",
  messagingSenderId: "174222383545",
  appId: "1:174222383545:web:cc4e0add69776644e93e68"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
