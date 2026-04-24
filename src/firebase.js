import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCBxdB99fkxXaXU-ieNHi3ym0h7kRWT04I",
  authDomain: "jose-andres-vargas-araya.firebaseapp.com",
  projectId: "jose-andres-vargas-araya",
  storageBucket: "jose-andres-vargas-araya.firebasestorage.app",
  messagingSenderId: "387573200408",
  appId: "1:387573200408:web:bce4475efb4ad82773356d",
  measurementId: "G-W3H96737VK"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
