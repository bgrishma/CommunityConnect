import {
    auth,
    db,
    collection,
    query,
    where,
    getDocs,
    onAuthStateChanged
} from "./firebase.js";

const recentReportsList =
document.getElementById("recentReportsList");

const notificationsList =
document.getElementById("notificationsList");

onAuthStateChanged(auth, async (user) => {

    if (!user) return;

    const complaintsQuery =
    query(
        collection(db, "complaints"),
        where("userId", "==", user.uid)
    );

    const snapshot =
    await getDocs(complaintsQuery);

    let reportsHTML = "";
    let notificationsHTML = "";

    snapshot.forEach((docData) => {

        const complaint =
        docData.data();

        reportsHTML += `
        <div class="report-item">
            <span>
                ${complaint.issueType}
            </span>
            <span>
                ${complaint.status}
            </span>
        </div>
        `;

        notificationsHTML += `
        <div class="report-item">
            <span>
                Complaint ${complaint.complaintId}
                is currently
                ${complaint.status}
            </span>
        </div>
        `;
    });

    recentReportsList.innerHTML =
    reportsHTML || "No reports found.";

    notificationsList.innerHTML =
    notificationsHTML || "No notifications available.";

});