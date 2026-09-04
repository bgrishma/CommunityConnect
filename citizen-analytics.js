import {
    auth,
    db,
    collection,
    query,
    where,
    getDocs,
    onAuthStateChanged
} from "./firebase.js";

const resolvedPercent =
document.getElementById("resolvedPercent");

const inProgressPercent =
document.getElementById("inProgressPercent");

const pendingPercent =
document.getElementById("pendingPercent");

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

        if (complaint.status === "Resolved") {

            resolved++;

        }

        else if (complaint.status === "In Progress") {

            progress++;

        }

        else {

            pending++;

        }

    });

    const resolvedPercentage =
    total > 0
    ? Math.round((resolved / total) * 100)
    : 0;

    const progressPercentage =
    total > 0
    ? Math.round((progress / total) * 100)
    : 0;

    const pendingPercentage =
    total > 0
    ? Math.round((pending / total) * 100)
    : 0;

    resolvedPercent.textContent =
    resolvedPercentage + "%";

    inProgressPercent.textContent =
    progressPercentage + "%";

    pendingPercent.textContent =
    pendingPercentage + "%";

});