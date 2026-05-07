// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";

  import { getAuth, signInWithPopup, getRedirectResult,signInWithEmailAndPassword, onAuthStateChanged , GoogleAuthProvider} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js"

  const firebaseConfig = {
    apiKey: "AIzaSyDpc6n9f3p-6c2nmriEesb0FiZ3o3lrk88",
    authDomain: "web-development-b6866.firebaseapp.com",
    projectId: "web-development-b6866",
    storageBucket: "web-development-b6866.firebasestorage.app",
    messagingSenderId: "103429410100",
    appId: "1:103429410100:web:dcf995d8c2fb1aed842961",
    measurementId: "G-0ES2F85BC2"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const provider = new GoogleAuthProvider();
  const auth = getAuth();

 
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.querySelector("#email").value
    const password = document.querySelector("#password").value

    const auth = getAuth();
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            window.location.href = "../posts/post.html"
        })
        .catch((error) => {
            console.error(error.message);
        });

})


const getCurrentUser = async () => {
    try {
        const auth = getAuth();
        await onAuthStateChanged(auth, (user) => {
            if (user) {
                // window.location.href = "../posts/post.html"
            }
        });

    } catch (error) {
        console.error(error);
    }
}

getCurrentUser()
