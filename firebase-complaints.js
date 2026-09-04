import {
    db,
    collection,
    addDoc,
    auth
} from "./firebase.js";

const reportForm =
document.getElementById("reportForm");

const successMessage =
document.getElementById("successMessage");

if(reportForm){

    reportForm.addEventListener(
    "submit",
    async function(e){

        e.preventDefault();

        const complaintId =
        "CC" +
        Math.floor(
        1000 +
        Math.random() * 9000
        );

        const issueType =
        document.getElementById("issueType").value;

        const location=
        document.getElementById("location").value;

        const name=
        document.getElementById("name").value;

        const description=
        document.getElementById("description").value;

        try{

            await addDoc(
                collection(
                    db,
                    "complaints"
                ),
                {
                    complaintId:
                    complaintId,

                    name:
                    name,

                    issueType:
                    issueType,

                    location:
                    location,

                    description:
                    description,

                    userId:
                    auth.currentUser.uid,

                    status:
                    "Pending",

                    createdAt:
                    new Date()
                }
            );

            successMessage.innerHTML = `
            <div class="success-card">
                <h3>✅ Report Submitted Successfully</h3>
                <p><strong>Complaint ID:</strong> ${complaintId}</p>
                <p>Status: Pending</p>
            </div>
            `;

            reportForm.reset();

        }

        catch(error){
            console.log(error);

            alert(error.message);

        }

    });

}