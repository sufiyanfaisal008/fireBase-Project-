import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";



 const firebaseConfig = {
    apiKey: "AIzaSyDpc6n9f3p-6c2nmriEesb0FiZ3o3lrk88",
    authDomain: "web-development-b6866.firebaseapp.com",
    projectId: "web-development-b6866",
    storageBucket: "web-development-b6866.firebasestorage.app",
    messagingSenderId: "103429410100",
    appId: "1:103429410100:web:dcf995d8c2fb1aed842961",
    measurementId: "G-0ES2F85BC2"
  };

const app = initializeApp(firebaseConfig);
const getCurrentUser = async () => {
    try {
        const auth = getAuth();
        await onAuthStateChanged(auth, (user) => {
            if (user) {
                window.location.href = "./posts/post.html"
            } else {
                window.location.href = "./login/login.html"
            }
        });

    } catch (error) {
        console.error(error);
    }
}

getCurrentUser()