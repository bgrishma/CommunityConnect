import {
    auth
} from "./firebase.js";

import {
    updatePassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* Change Password */

const changePasswordBtn =
document.getElementById("changePasswordBtn");

if(changePasswordBtn){

    changePasswordBtn.addEventListener(
    "click",
    async ()=>{

        const newPassword =
        document.getElementById("newPassword").value;

        if(!auth.currentUser){

            alert("Please login again.");

            return;
        }

        try{

            await updatePassword(
                auth.currentUser,
                newPassword
            );

            alert(
                "Password updated successfully!"
            );

        }

        catch(error){

            alert(error.message);

        }

    });

}

/* Email Notifications */

const emailNotifications =
document.getElementById("emailNotifications");

if(emailNotifications){

    emailNotifications.addEventListener(
    "change",
    ()=>{

        localStorage.setItem(
            "emailNotifications",
            emailNotifications.checked
        );

        alert(
            "Notification preference saved."
        );

    });

}

/* Language */

const languageSelect =
document.getElementById("languageSelect");

if(languageSelect){

    languageSelect.addEventListener(
    "change",
    ()=>{

        localStorage.setItem(
            "language",
            languageSelect.value
        );

        alert(
            "Language preference saved."
        );

    });

}