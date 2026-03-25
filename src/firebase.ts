import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCM_nLZFDztHUKuPo5HtJ80EnHZShypglk",
  authDomain: "copafig-e62f4.firebaseapp.com",
  projectId: "copafig-e62f4",
  storageBucket: "copafig-e62f4.firebasestorage.app",
  messagingSenderId: "686788942652",
  appId: "1:686788942652:web:deb21458804717eddcdc39",
  measurementId: "G-P5FGDLDDGY"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
