document.addEventListener("DOMContentLoaded", function () {

    /* LOGIN */

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const role =
                document.getElementById("role").value;

            if (role === "citizen") {

                window.location.href = "citizen.html";

            }

            else if (role === "authority") {

                window.location.href = "authority.html";

            }

            else if (role === "admin") {

                window.location.href = "admin.html";

            }

        });

    }

    /* SIGNUP */

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const password =
                document.getElementById("password").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            const error =
                document.getElementById("passwordError");

            if (password !== confirmPassword) {

                error.textContent = "❌ Passwords do not match";
                error.style.color = "red";

                return;

            }

            error.textContent = "";

            alert("✅ Account created successfully!");

            window.location.href = "login.html";

        });

    }

});

/* TRACK COMPLAINT */

const trackForm = document.getElementById("trackForm");

if (trackForm) {

    trackForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const complaintId =
            document.getElementById("complaintId").value;

        const result =
            document.getElementById("trackResult");

        result.innerHTML = `
            <div class="success-card">
                <h3>Complaint Found</h3>
                <p><strong>ID:</strong> ${complaintId}</p>
                <p><strong>Status:</strong> In Progress</p>
                <p>Authority team is currently reviewing this issue.</p>
            </div>
        `;

    });

}