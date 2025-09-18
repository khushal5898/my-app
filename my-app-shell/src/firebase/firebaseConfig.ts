import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBO8bsj4qa9DXiSkWiS5u37nO-bc51WvfM",
  authDomain: "my-app-dev-72da6.firebaseapp.com",
  projectId: "my-app-dev-72da6",
  storageBucket: "my-app-dev-72da6.firebasestorage.app",
  messagingSenderId: "182530602597",
  appId: "1:182530602597:web:136446c720944b1d4e388c",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);