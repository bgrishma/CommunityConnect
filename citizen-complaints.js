import {
    auth,
    db,
    collection,
    query,
    where,
    onAuthStateChanged,
    getDocs
} from "./firebase.js";

const complaintsList =
document.getElementById("myComplaintsList");

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        complaintsList.innerHTML =
        "Please login first.";

        return;
    }

    const q = query(
        collection(db, "complaints"),
        where("userId", "==", user.uid)
    );

    const snapshot =
    await getDocs(q);

    let html = "";

    snapshot.forEach((doc) => {

        const complaint =
        doc.data();

        html += `
        <div class="report-item">
            <strong>${complaint.complaintId}</strong><br>
            Issue: ${complaint.issueType}<br>
            Location: ${complaint.location}<br>
            Status: ${complaint.status}
        </div>
        `;
    });

    complaintsList.innerHTML =
    html || "No complaints found.";

});