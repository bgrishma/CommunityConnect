import {
    auth,
    db,
    doc,
    getDoc,
    collection,
    query,
    where,
    getDocs
} from "./firebase.js";

const profileData =
document.getElementById("profileData");

auth.onAuthStateChanged(async (user) => {

    if (!user) {

        window.location.href =
        "login.html";

        return;
    }

    const userDoc =
    await getDoc(
        doc(
            db,
            "users",
            user.uid
        )
    );

    const userInfo =
    userDoc.data();

    const complaintsQuery =
    query(
        collection(
            db,
            "complaints"
        ),
        where(
            "userId",
            "==",
            user.uid
        )
    );

    const snapshot =
    await getDocs(
        complaintsQuery
    );

    let total = 0;
    let pending = 0;
    let resolved = 0;

    snapshot.forEach((docData) => {

        total++;

        const complaint =
        docData.data();

        if (
            complaint.status ===
            "Pending"
        ) {
            pending++;
        }

        if (
            complaint.status ===
            "Resolved"
        ) {
            resolved++;
        }

    });

    profileData.innerHTML = `
        <div class="widget-card">

            <h2>${userInfo.name}</h2>

            <p>
                ${user.email}
            </p>

            <p>
                Role:
                ${userInfo.role}
            </p>

            <hr>

            <p>
                Total Complaints:
                ${total}
            </p>

            <p>
                Pending:
                ${pending}
            </p>

            <p>
                Resolved:
                ${resolved}
            </p>

        </div>
    `;
});