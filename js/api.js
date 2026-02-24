/* =================================================
   CENTRAL API LAYER (BACKEND READY)
================================================= */

const API = {

    /* ================= LOGIN ================= */
    login: function (data) {
        console.log("API.login called", data);

        // 🔮 FUTURE: Spring Boot API call
        // return fetch("/api/login", { ... })

        // ⏳ Simulated backend response
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    username: data.username
                });
            }, 1200);
        });
    },

    /* ================= REGISTER ================= */
    register: function (data) {
        console.log("API.register called", data);

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: "Account created successfully"
                });
            }, 1400);
        });
    },

    /* ================= FORGOT PASSWORD ================= */
    forgotPassword: function (data) {
        console.log("API.forgotPassword called", data);

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: "Reset instructions sent"
                });
            }, 1200);
        });
    },

    /* ================= OFFERS ================= */
    getOffers: function () {
        return Promise.resolve([
            {
                title: "Home Loan Festival",
                description: "Interest rates starting at 8.4% p.a.",
                cta: "Apply Now"
            },
            {
                title: "Zero Balance Savings",
                description: "Open an account with zero balance",
                cta: "Open Account"
            }
        ]);
    },

    /* ================= LOANS ================= */
    getLoans: function () {
        return Promise.resolve([
            { title: "Home Loan", description: "Flexible repayment options" },
            { title: "Personal Loan", description: "Instant approval" }
        ]);
    }
};
