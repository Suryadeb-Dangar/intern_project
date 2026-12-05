import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-LEhT3KZat-kZ1RYBBEDvwwQCgCUZPHo",
  authDomain: "intern-project-2e069.firebaseapp.com",
  projectId: "intern-project-2e069",
  storageBucket: "intern-project-2e069.firebasestorage.app",
  messagingSenderId: "31127656497",
  appId: "1:31127656497:web:5a16392789602fd84e9d10",
  databaseURL: "https://intern-project-2e069-default-rtdb.firebaseio.com",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);