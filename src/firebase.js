import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUcrCcFwIUTCseaebybC7hOetRD6yNkYM",
  authDomain: "cs203-task-manager.firebaseapp.com",
  projectId: "cs203-task-manager",
  storageBucket: "cs203-task-manager.firebasestorage.app",
  messagingSenderId: "353446388911",
  appId: "1:353446388911:web:f1ccdf68102285d6f6a05a",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);