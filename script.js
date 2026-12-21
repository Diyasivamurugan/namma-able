// NAMMA ABLE - RESOURCE SUBMISSIONS

function saveSubmission(data) {

    let submissions = JSON.parse(
        localStorage.getItem("nammaAbleSubmissions")
    ) || [];

    data.id = Date.now();
    data.status = "Pending";

    submissions.push(data);

    localStorage.setItem(
        "nammaAbleSubmissions",
        JSON.stringify(submissions)
    );
}

// GIVE FORM

const giveForm = document.querySelector(".give-section form");

const giveButton = document.querySelector(
    ".give-section .form-submit-btn"
);

giveButton.addEventListener("click", function () {

    if (!giveForm.reportValidity()) return;

    const data = {
        type: "give",
        name: "Contributor",
        resource: document.getElementById("resource-name").value,
        category: document.getElementById("resource-category").value,
        description: document.getElementById("resource-description").value,
        quantity: document.getElementById("quantity").value,
        location: document.getElementById("location").value
    };

    saveSubmission(data);

    alert("Thank you! Your resource submission has been received.");

    giveForm.reset();
});

// NEED FORM

const needForm = document.querySelector(".need-section form");

const needButton = document.querySelector(
    ".need-section .form-submit-btn"
);

needButton.addEventListener("click", function () {

    if (!needForm.reportValidity()) return;

    const data = {
        type: "need",
        name: document.getElementById("request-name").value,
        resource: document.getElementById("needed-resource").value,
        category: document.getElementById("needed-category").value,
        description: document.getElementById("request-reason").value,
        quantity: document.getElementById("request-quantity").value,
        location: document.getElementById("request-location").value
    };

    saveSubmission(data);

    alert("Your request has been received successfully!");

    needForm.reset();
});