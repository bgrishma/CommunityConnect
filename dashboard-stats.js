import {
    auth,
    db,
    collection,
    query,
    where,
    getDocs,
    onAuthStateChanged
} from "./firebase.js";

const totalReports =
document.getElementById("totalReports");

const resolvedReports =
document.getElementById("resolvedReports");

const progressReports =
document.getElementById("progressReports");

const pendingReports =
document.getElementById("pendingReports");

onAuthStateChanged(auth, async (user) => {

    if (!user) return;

    const complaintsQuery =
    query(
        collection(db, "complaints"),
        where("userId", "==", user.uid)
    );

    const snapshot =
    await getDocs(complaintsQuery);

    let total = 0;
    let resolved = 0;
    let progress = 0;
    let pending = 0;

    snapshot.forEach((docData) => {

        total++;

        const complaint =
        docData.data();

        const status =
        complaint.status?.trim();

        if(status === "Resolved"){

            resolved++;

        }

        else if(status === "In Progress"){

            progress++;

        }

        else if(status === "Pending"){

            pending++;

        }

    });

    totalReports.textContent =
    total;

    resolvedReports.textContent =
    resolved;

    progressReports.textContent =
    progress;

    pendingReports.textContent =
    pending;

    console.log(
        "Total:",
        total,
        "Resolved:",
        resolved,
        "Progress:",
        progress,
        "Pending:",
        pending
    );

});