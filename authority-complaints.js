import {
    db,
    collection,
    getDocs,
    doc,
    updateDoc
} from "./firebase.js";

const complaintsList = document.getElementById("complaintsList");
const totalComplaints = document.getElementById("totalComplaints");
const pendingComplaints = document.getElementById("pendingComplaints");
const progressComplaints = document.getElementById("progressComplaints");
const resolvedComplaints = document.getElementById("resolvedComplaints");
const priorityIssuesList = document.getElementById("priorityIssuesList");
const departmentPerformance = document.getElementById("departmentPerformance");
const statusChart = document.getElementById("statusChart");

let allComplaints = [];

async function loadComplaints() {

    allComplaints = [];

    const snapshot = await getDocs(
        collection(db, "complaints")
    );

    complaintsList.innerHTML = "";

    let total = 0;
    let pending = 0;
    let progress = 0;
    let resolved = 0;

    let priorityHTML = "";

    snapshot.forEach((documentData) => {

        total++;

        const complaint = documentData.data();
        const status = complaint.status || "Pending";

        allComplaints.push({
            id: documentData.id,
            ...complaint
        });

        if (status === "Pending") {
            pending++;

            priorityHTML += `
            <div class="report-item">
                <span>⚠ ${complaint.issueType}</span>
                <span>Pending</span>
            </div>
            `;
        }

        if (status === "In Progress") {
            progress++;
        }

        if (status === "Resolved") {
            resolved++;
        }

        complaintsList.innerHTML += `
        <div class="report-item">

            <div>
                <strong>${complaint.complaintId}</strong><br>
                ${complaint.issueType}<br>
                📍 ${complaint.location}<br>
                Status: ${status}
            </div>

            <div>
                <select onchange="updateStatus('${documentData.id}', this.value)">

                    <option value="Pending"
                    ${status === "Pending" ? "selected" : ""}>
                    Pending
                    </option>

                    <option value="In Progress"
                    ${status === "In Progress" ? "selected" : ""}>
                    In Progress
                    </option>

                    <option value="Resolved"
                    ${status === "Resolved" ? "selected" : ""}>
                    Resolved
                    </option>

                </select>
            </div>

        </div>
        `;
    });

    totalComplaints.textContent = total;
    pendingComplaints.textContent = pending;
    progressComplaints.textContent = progress;
    resolvedComplaints.textContent = resolved;

    if (priorityIssuesList) {
        priorityIssuesList.innerHTML =
            priorityHTML || "<p>No priority issues found.</p>";
    }

    if (departmentPerformance) {
        departmentPerformance.innerHTML = `
            <div class="report-item">
                <span>Total Complaints</span>
                <span>${total}</span>
            </div>

            <div class="report-item">
                <span>Resolved</span>
                <span>${resolved}</span>
            </div>

            <div class="report-item">
                <span>In Progress</span>
                <span>${progress}</span>
            </div>

            <div class="report-item">
                <span>Pending</span>
                <span>${pending}</span>
            </div>
        `;
    }

    if (statusChart) {

    statusChart.innerHTML = `
    
    <h3>Complaint Status Overview</h3>

    <div style="margin-top:15px;">

        <p>🟡 Pending (${pending})</p>

        <div style="
            height:12px;
            background:#f4c542;
            border-radius:10px;
            width:${pending * 20}px;
            margin-bottom:10px;">
        </div>

        <p>🔵 In Progress (${progress})</p>

        <div style="
            height:12px;
            background:#3498db;
            border-radius:10px;
            width:${progress * 20}px;
            margin-bottom:10px;">
        </div>

        <p>🟢 Resolved (${resolved})</p>

        <div style="
            height:12px;
            background:#2ecc71;
            border-radius:10px;">
        </div>

    </div>
    `;
}
}

window.filterComplaints = function(status) {

    complaintsList.innerHTML = "";

    allComplaints.forEach((complaint) => {

        const complaintStatus =
        complaint.status || "Pending";

        if (
            status !== "All" &&
            complaintStatus !== status
        ) {
            return;
        }

        complaintsList.innerHTML += `

        <div class="report-item">

            <div>

                <strong>${complaint.complaintId}</strong><br>

                ${complaint.issueType}<br>

                📍 ${complaint.location}<br>

                ${getStatusBadge(complaintStatus)}

            </div>

            <div>

                <select
                onchange="updateStatus(
                '${complaint.id}',
                this.value
                )">

                    <option value="Pending"
                    ${complaintStatus === "Pending" ? "selected" : ""}>
                    Pending
                    </option>

                    <option value="In Progress"
                    ${complaintStatus === "In Progress" ? "selected" : ""}>
                    In Progress
                    </option>

                    <option value="Resolved"
                    ${complaintStatus === "Resolved" ? "selected" : ""}>
                    Resolved
                    </option>

                </select>

            </div>

        </div>

        `;
    });

    document
    .getElementById("assignedIssues")
    .scrollIntoView({
        behavior: "smooth"
    });
};

window.updateStatus = async function(docId, newStatus) {

    await updateDoc(
        doc(db, "complaints", docId),
        {
            status: newStatus
        }
    );

    await loadComplaints();
};

window.generateReport = function() {
    window.print();
};

window.loadComplaints = loadComplaints;

loadComplaints();

function getStatusBadge(status){

    if(status === "Pending"){
        return `<span class="status pending">Pending</span>`;
    }

    if(status === "In Progress"){
        return `<span class="status progress">In Progress</span>`;
    }

    return `<span class="status resolved">Resolved</span>`;
}

window.searchComplaints = function () {

    const search =
    document
    .getElementById("searchComplaint")
    .value
    .toLowerCase();

    complaintsList.innerHTML = "";

    allComplaints.forEach((complaint) => {

        const complaintId =
        (complaint.complaintId || "")
        .toLowerCase();

        const issueType =
        (complaint.issueType || "")
        .toLowerCase();

        const complaintStatus =
        complaint.status || "Pending";

        if (
            complaintId.includes(search) ||
            issueType.includes(search)
        ) {

            complaintsList.innerHTML += `

            <div class="report-item">

                <div>

                    <strong>${complaint.complaintId}</strong><br>

                    ${complaint.issueType}<br>

                    📍 ${complaint.location}<br>

                    ${getStatusBadge(complaintStatus)}

                </div>

                <div>

                    <select
                    onchange="updateStatus('${complaint.id}', this.value)">

                        <option value="Pending"
                        ${complaintStatus === "Pending" ? "selected" : ""}>
                        Pending
                        </option>

                        <option value="In Progress"
                        ${complaintStatus === "In Progress" ? "selected" : ""}>
                        In Progress
                        </option>

                        <option value="Resolved"
                        ${complaintStatus === "Resolved" ? "selected" : ""}>
                        Resolved
                        </option>

                    </select>

                </div>

            </div>

            `;
        }
    });
};