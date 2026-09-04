console.log("firebase-auth.js loaded");
import {
    auth,
    db,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    doc,
    setDoc,
    getDoc
} from "./firebase.js";

/* SIGNUP */

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const role =
            document.getElementById("role").value;

        const error =
            document.getElementById("passwordError");

        if (password !== confirmPassword) {

            error.textContent =
                "❌ Passwords do not match";

            error.style.color = "red";

            return;
        }

        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            const user =
                userCredential.user;

            await setDoc(
                doc(db, "users", user.uid),
                {
                    uid:user.uid,
                    name: name,
                    email: email,
                    role: role
                }
            );

            alert("✅ Account Created Successfully!");

            window.location.href =
                "login.html";

        }

        catch (error) {

            alert(error.message);

        }

    });

}

/* LOGIN */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        try {

    const userCredential =
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    const user =
        userCredential.user;

    const docRef =
        doc(db, "users", user.uid);

    const docSnap =
        await getDoc(docRef);

    if (docSnap.exists()) {

        const role =
            docSnap.data().role.trim().toLowerCase();

        if (role === "citizen") {
            window.location.href = "citizen.html";
        }

        else if (role === "authority") {
            window.location.href = "authority.html";
        }

        else if (role === "admin") {
            window.location.href = "admin.html";
        }

    }

}
catch (error) {

    alert("ERROR: " + error.message);

}

    });

}