// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";

  import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js"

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

  const auth = getAuth();

  const create = (e) => {
    e.preventDefault()
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value

    try {
      createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert('Signup successful!')
    window.location.href = '../login/login.html'
    // ...  
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
  });
    } catch (error) {
      console.error(error)
    }
  }

  document.querySelector('form').addEventListener('submit', create)