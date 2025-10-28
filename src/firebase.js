import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { collection, addDoc, getDocs } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "BK_gjzJLWqC18CCMtW7e2-W5zXniUl5CYftidkR2eZqRgtG0JIgvQwtc_j_tacrdZznV3KonY6uhj-1SXuha3_8",
  authDomain: "web-kelas-tes.firebaseapp.com",
  projectId: "web-kelas-tes",
  storageBucket: "web-kelas-tes.appspot.com",
  messagingSenderId: "890817433268",
  appId: "1:890817433268:web:11e5258f8864a6174c11e1"
};

// Initialize with a unique name
const app = initializeApp(firebaseConfig, 'comments-app');
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage, collection, addDoc };