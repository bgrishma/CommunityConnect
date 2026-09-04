import {
    db,
    collection,
    query,
    where,
    getDocs
} from "./firebase.js";

const trackForm =
document.getElementById("trackForm");

const trackResult =
document.getElementById("trackResult");

trackForm.addEventListener(
    "submit",
    async function(e){

        e.preventDefault();

        const complaintId =
        document.getElementById(
            "complaintId"
        ).value.trim();

        const q =
        query(
            collection(db,"complaints"),
            where(
                "complaintId",
                "==",
                complaintId
            )
        );

        const snapshot =
        await getDocs(q);

        if(snapshot.empty){

            trackResult.innerHTML = `
            <div class="report-item">

                Complaint not found

            </div>
            `;

            return;
        }

        snapshot.forEach((doc)=>{

            const complaint =
            doc.data();

            trackResult.innerHTML = `
            <div class="success-card">

                <h3>
                    Complaint Found
                </h3>

                <p>
                    <strong>ID:</strong>
                    ${complaint.complaintId}
                </p>

                <p>
                    <strong>Issue:</strong>
                    ${complaint.issueType}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${complaint.location}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${complaint.status}
                </p>

            </div>
            `;
        });

    }
);