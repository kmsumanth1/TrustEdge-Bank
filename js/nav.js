/* =================================================
   ACTIVE NAVIGATION HIGHLIGHT (FIXED)
================================================= */
document.addEventListener("DOMContentLoaded", function () {

    // Get current page name safely
    let currentPage = window.location.pathname.split("/").pop();

    // Handle default index page
    if (currentPage === "" || currentPage === "/") {
        currentPage = "index.html";
    }

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        const linkHref = link.getAttribute("href");

        if (!linkHref) return;

        // Exact match
        if (linkHref === currentPage) {
            link.classList.add("active");
        }

        // Special case: dashboard (protected route)
        if (
            currentPage === "dashboard.html" &&
            linkHref.includes("dashboard")
        ) {
            link.classList.add("active");
        }
    });
});
