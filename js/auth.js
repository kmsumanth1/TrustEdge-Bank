/* ================= AUTH HELPERS ================= */

function loginUser(username) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);
}

function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    window.location.href = "login.html";
}

function isAuthenticated() {
    return localStorage.getItem("isLoggedIn") === "true";
}

/* ================= PAGE GUARD ================= */

document.addEventListener("DOMContentLoaded", () => {

    const page = window.location.pathname.split("/").pop();

    // ✅ Protect ONLY dashboard
    if (page === "dashboard.html" && !isAuthenticated()) {
        window.location.replace("login.html");
        return;
    }

    // ✅ Header session handling
    const loginLink = document.getElementById("loginLink");
    const dashboardLink = document.getElementById("dashboardLink");
    const logoutLink = document.getElementById("logoutLink");

    if (isAuthenticated()) {
        loginLink && (loginLink.style.display = "none");
        dashboardLink && (dashboardLink.style.display = "inline");
        logoutLink && (logoutLink.style.display = "inline");
    } else {
        loginLink && (loginLink.style.display = "inline");
        dashboardLink && (dashboardLink.style.display = "none");
        logoutLink && (logoutLink.style.display = "none");
    }

    logoutLink && logoutLink.addEventListener("click", e => {
        e.preventDefault();
        logoutUser();
    });
});
