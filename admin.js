// NAMMA ABLE - ADMIN DASHBOARD

let submissions = JSON.parse(
    localStorage.getItem("nammaAbleSubmissions")
) || [];

const submissionList = document.getElementById("submission-list");
const searchInput = document.getElementById("search-input");

let currentFilter = "all";
let searchText = "";

function updateDashboard() {

    document.getElementById("total-submissions").textContent = submissions.length;

    document.getElementById("total-give").textContent =
        submissions.filter(item => item.type === "give").length;

    document.getElementById("total-need").textContent =
        submissions.filter(item => item.type === "need").length;

    document.getElementById("total-pending").textContent =
        submissions.filter(item => item.status === "Pending").length;

    displaySubmissions();
}

function displaySubmissions() {

    let filtered = submissions;

    if (currentFilter === "give" || currentFilter === "need") {
        filtered = filtered.filter(item => item.type === currentFilter);
    } else if (currentFilter !== "all") {
        filtered = filtered.filter(item => item.status === currentFilter);
    }

    if (searchText) {
        filtered = filtered.filter(item => {

            const searchableText = [
                item.resource,
                item.name,
                item.category,
                item.location,
                item.description
            ].join(" ").toLowerCase();

            return searchableText.includes(searchText);
        });
    }

    if (filtered.length === 0) {
        submissionList.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <h3>No submissions found</h3>
                <p>Try another search or filter.</p>
            </div>
        `;
        return;
    }

    submissionList.innerHTML = filtered.map(item => `

        <div class="submission-card">

            <h3>${escapeHTML(item.resource)}</h3>

            <p><strong>Type:</strong> ${item.type.toUpperCase()}</p>
            <p><strong>Name:</strong> ${escapeHTML(item.name)}</p>
            <p><strong>Category:</strong> ${escapeHTML(item.category)}</p>
            <p><strong>Description:</strong> ${escapeHTML(item.description)}</p>
            <p><strong>Quantity:</strong> ${escapeHTML(item.quantity)}</p>
            <p><strong>Location:</strong> ${escapeHTML(item.location)}</p>

            <span class="status-label ${item.status}">
                ${item.status}
            </span>

            <div class="admin-action">

                <button class="approve-btn"
                    onclick="changeStatus(${item.id}, 'Approved')">
                    Approve
                </button>

                <button class="reject-btn"
                    onclick="changeStatus(${item.id}, 'Rejected')">
                    Reject
                </button>

            </div>

        </div>

    `).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function changeStatus(id, status) {

    submissions = submissions.map(item => {
        if (item.id === id) {
            return { ...item, status: status };
        }
        return item;
    });

    localStorage.setItem(
        "nammaAbleSubmissions",
        JSON.stringify(submissions)
    );

    updateDashboard();
}

// FILTER BUTTONS

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        currentFilter = this.dataset.filter;

        displaySubmissions();
    });

});

// SEARCH FUNCTION

searchInput.addEventListener("input", function () {

    searchText = this.value.trim().toLowerCase();

    displaySubmissions();

});

// INITIAL LOAD

updateDashboard();