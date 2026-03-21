import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDYbLLNcUNUrJyhVFm8LIY4S8eifZqlMpA",
  authDomain: "learningcneter.firebaseapp.com",
  projectId: "learningcneter",
  storageBucket: "learningcneter.firebasestorage.app",
  messagingSenderId: "170666012327",
  appId: "1:170666012327:web:4b426abd4697fd59bcb582",
  measurementId: "G-CN9FFENJEB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Analytics работает только на HTTPS (не на localhost)
export let analytics = null;
isSupported().then(yes => { if (yes) analytics = getAnalytics(app); }).catch(() => {});

export default app;
