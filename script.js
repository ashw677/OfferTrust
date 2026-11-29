const newOffer = {
    id: Date.now(),
    company: company,
    role: role,
    salary: salary,
    fileName: file.name,
    status: "Pending Verification"
};


const newOffer = {

    offerId: "OT-2026-0001",

    candidateId: "CAND-001",

    company: "Infosys",

    role: "Java Developer",

    ctc: 6,

    fixedSalary: 5,

    variableSalary: 1,

    fileName: "infosys_offer.pdf",

    verificationStatus: "Pending Verification",

    offerStatus: "Offered",

    issuedBy: "HR-001",

    createdAt: new Date().toISOString()

};

// 1. Select HTML elements

const offerForm = document.getElementById("offerForm");

const offerTable = document.getElementById("offerTable");

const message = document.getElementById("message");


// 2. Get existing offers from Local Storage

let offers = JSON.parse(localStorage.getItem("offers")) || [];


// 3. Handle form submission

offerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values

    const company = document.getElementById("company").value.trim();

    const role = document.getElementById("role").value.trim();

    const salary = Number(document.getElementById("salary").value);

    const file = document.getElementById("offerFile").files[0];


    // Validate PDF

    if (!file || file.type !== "application/pdf") {
        message.textContent = "Please select a valid PDF file.";
        message.style.color = "red";
        return;
    }


    // Create offer object

    const newOffer = {

        id: Date.now(),

        company: company,

        role: role,

        salary: salary,

        fileName: file.name,

        status: "Pending Verification"

    };


    // Add offer to array

    offers.push(newOffer);


    // Save offers in Local Storage

    localStorage.setItem("offers", JSON.stringify(offers));


    // Display success message

    message.textContent = "Offer submitted successfully!";

    message.style.color = "green";


    // Reset form

    offerForm.reset();


    // Refresh dashboard

    displayOffers();

});


// 4. Display offers in the table

function displayOffers() {

    offerTable.innerHTML = "";

    offers.forEach(function(offer) {

        const row = document.createElement("tr");

        const companyCell = document.createElement("td");
        companyCell.textContent = offer.company;

        const roleCell = document.createElement("td");
        roleCell.textContent = offer.role;

        const salaryCell = document.createElement("td");
        salaryCell.textContent = offer.salary + " LPA";

        const fileCell = document.createElement("td");
        fileCell.textContent = offer.fileName;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className = "status";

        statusBadge.textContent = offer.status;

        statusCell.appendChild(statusBadge);

        row.append(
            companyCell,
            roleCell,
            salaryCell,
            fileCell,
            statusCell
        );

        offerTable.appendChild(row);

    });


    // Update statistics

    document.getElementById("totalOffers").textContent = offers.length;

    document.getElementById("verifiedOffers").textContent =
        offers.filter(offer => offer.status === "Verified").length;

    document.getElementById("pendingOffers").textContent =
        offers.filter(offer => offer.status === "Pending Verification").length;

    document.getElementById("rejectedOffers").textContent =
        offers.filter(offer => offer.status === "Rejected").length;

}


// 5. Display saved offers when the page loads

displayOffers();
