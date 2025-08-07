// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgJYCKOeHmh57ro5vQ4JWJX-szldH-UeA",
  authDomain: "pdlvt-9aae7.firebaseapp.com",
  projectId: "pdlvt-9aae7",
  storageBucket: "pdlvt-9aae7.appspot.com",
  messagingSenderId: "373888053638",
  appId: "1:373888053638:web:e50174ab1ab789bfe53c07",
  measurementId: "G-25P00B0M3Q"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const messaging = getMessaging(app);

export { db, messaging, getToken, onMessage };
