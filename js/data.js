const offersData = [
    {
        title: "Home Loan Festival",
        description: "Interest rates starting at 8.4% p.a. are available for home loans",
        cta: "Apply Now"
    },
    {
        title: "Zero Balance Savings",
        description: "Open a savings account with zero minimum balance.",
        cta: "Open Account"
    },
    {
        title: "Credit Card Cashback",
        description: "5% cashback on dining & fuel spends.",
        cta: "View Details"
    },
    {
        title: "Personal Loan Express",
        description: "Instant approval with minimal documents.",
        cta: "Check Eligibility"
    }
];
function renderOffers() {
    const container = document.getElementById("offersContainer");
    if (!container) return;

    container.innerHTML = "";

    offersData.forEach(offer => {
        const card = document.createElement("div");
        card.className = "offer-card interactive-card";

        card.innerHTML = `
            <h3>${offer.title}</h3>
            <p>${offer.description}</p>
            <button class="btn-primary">${offer.cta}</button>
        `;

        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", renderOffers);
console.log("data-loans-services.js loaded");

/* ================= LOANS DATA ================= */
const loansData = [
    {
        title: "Home Loan",
        description: "Affordable interest rates with flexible repayment options."
    },
    {
        title: "Personal Loan",
        description: "Quick approval with minimal documentation."
    },
    {
        title: "Education Loan",
        description: "Finance higher education in India and abroad."
    },
    {
        title: "Business Loan",
        description: "Customized financing solutions for growing businesses."
    }
];

function renderLoans() {
    const container = document.getElementById("loansContainer");
    if (!container) return;

    container.innerHTML = "";

    loansData.forEach(loan => {
        const card = document.createElement("article");
        card.className = "data-card interactive-card";

        card.innerHTML = `
            <h3>${loan.title}</h3>
            <p>${loan.description}</p>
        `;

        container.appendChild(card);
    });
}
/* ================= SERVICES DATA ================= */
const servicesData = [
    {
        title: "Internet Banking",
        description: "Manage your accounts securely anytime, anywhere."
    },
    {
        title: "Mobile Banking",
        description: "Bank on the go with our mobile application."
    },
    {
        title: "UPI & QR Payments",
        description: "Fast, secure, and contactless payments."
    },
    {
        title: "NEFT / RTGS / IMPS",
        description: "Reliable fund transfers across banks."
    }
];

function renderServices() {
    const container = document.getElementById("servicesContainer");
    if (!container) return;

    container.innerHTML = "";

    servicesData.forEach(service => {
        const card = document.createElement("article");
        card.className = "data-card interactive-card";

        card.innerHTML = `
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;

        container.appendChild(card);
    });
}
document.addEventListener("DOMContentLoaded", () => {
    renderLoans();
    renderServices();
});

