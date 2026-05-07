import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

import {
    GoogleAuthProvider,
    signOut,
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
// import { createElement } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-react.js";
// import { createElement } from "react";

// import { GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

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
const provider = new GoogleAuthProvider();
const auth = getAuth();

const db = getFirestore(app);


document.querySelector(".logout").addEventListener("click", () => {
    const auth = getAuth();
    signOut(auth).then(() => {
        window.location.href = "../login/login.html";

    }).catch((error) => {
        console.error(error);
    });
})


const email = document.querySelector("#email");

auth.onAuthStateChanged((user) => {
    if (user) {
        console.log(user.email);
        email.innerHTML = user.email;
    }
    else {
        window.location.href = "../login/login.html";
    }
})

// CREATE POST
document.querySelector(".post").addEventListener("submit", async (e) => {

    e.preventDefault();

    const image = document.querySelector("#image").files[0];

    const title = document.querySelector("#title").value;

    const description = document.querySelector("#description").value;

    const user = auth.currentUser;

    // VALIDATION
    if (!title || !description) {

        alert("Please fill all fields");

        return;

    }

    try {

        const docRef = await addDoc(collection(db, "posts"), {

            image: image ? image.name : "",

            title: title,

            description: description,

            email: user.email,

            createdOn: new Date()

        });

        console.log("Document written with ID:", docRef.id);

        // FORM RESET
        document.querySelector(".post").reset();

        // RELOAD POSTS
        get_data();

    } catch (error) {

        console.error("Error adding document:", error);

    }
});


// GET POSTS
const get_data = async () => {

    const result = document.querySelector(".result");

    result.innerHTML = "";

    try {

        const querySnapshot = await getDocs(collection(db, "posts"));

        const user = auth.currentUser;

        querySnapshot.forEach((singleDoc) => {

            const singlePost = singleDoc.data();

            // POST CARD
            const postCard = document.createElement("div");

            postCard.className = "post-card";


            // ID
            const idElement = document.createElement("span");

            idElement.innerText = `ID: ${singleDoc.id}`;

            postCard.appendChild(idElement);


            // EMAIL
            const mailElement = document.createElement("div");

            mailElement.innerText = singlePost.email;

            postCard.appendChild(mailElement);


            // TITLE
            const h2Element = document.createElement("h2");

            h2Element.innerText = singlePost.title;

            postCard.appendChild(h2Element);


            // DESCRIPTION
            const pElement = document.createElement("p");

            pElement.innerText = singlePost.description;

            postCard.appendChild(pElement);


            // IMAGE NAME
            if (singlePost.image) {

                const imageElement = document.createElement("small");

                imageElement.innerText = `Image: ${singlePost.image}`;

                postCard.appendChild(imageElement);

            }


            // DATE
            const bElement = document.createElement("b");

            if (singlePost.createdOn) {

                bElement.innerText = new Date(
                    singlePost.createdOn.seconds * 1000
                ).toLocaleString();

            }

            postCard.appendChild(bElement);


            // BUTTON CONTAINER
            const btnContainer = document.createElement("div");

            btnContainer.className = "btn-container";


            // EDIT BUTTON
            const editBtn = document.createElement("button");

            editBtn.innerText = "Edit Post";

            editBtn.onclick = () => edit_post(singleDoc.id);

            btnContainer.appendChild(editBtn);


            // DELETE BUTTON
            const delBtn = document.createElement("button");

            delBtn.innerText = "Delete Post";

            delBtn.onclick = () => delete_post(singleDoc.id);

            btnContainer.appendChild(delBtn);


            // ONLY OWNER CAN SEE BUTTONS
            if (user && user.email === singlePost.email) {

                postCard.appendChild(btnContainer);

            }

            result.appendChild(postCard);

        });

    } catch (error) {

        console.error("Error getting documents:", error);

    }
};


// DELETE POST
window.delete_post = async (id) => {

    try {

        await deleteDoc(doc(db, "posts", id));

        console.log("Post Deleted");

        get_data();

    } catch (error) {

        console.error("Delete Error:", error);

    }
};


// EDIT POST
window.edit_post = async (id) => {

    const updatedTitle = prompt("Enter New Title");

    if (!updatedTitle) return;

    try {

        const postRef = doc(db, "posts", id);

        await updateDoc(postRef, {

            title: updatedTitle

        });

        console.log("Post Updated");

        get_data();

    } catch (error) {

        console.error("Update Error:", error);

    }
};


// LOAD POSTS
get_data();