/* =================================================
   LOADING STATE HELPERS
================================================= */
function setLoading(button, text) {
    button.dataset.originalText = button.textContent;
    button.textContent = text;
    button.classList.add("loading");
    button.disabled = true;
}

function clearLoading(button) {
    button.textContent = button.dataset.originalText;
    button.classList.remove("loading");
    button.disabled = false;
}

/* =================================================
   MESSAGE HELPER
================================================= */
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "form-message " + type;
    element.style.display = "block";
}

/* =================================================
   LOGIN FORM
================================================= */
function validateLogin(username, password) {
    if (username === "") return "Username is required.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    const msg = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const btn = loginForm.querySelector("button");
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        msg.style.display = "none";
        setLoading(btn, "Logging in...");

        const error = validateLogin(username, password);
        if (error) {
            showMessage(msg, error, "error");
            clearLoading(btn);
            return;
        }

        API.login({ username, password })
            .then(response => {
                if (response.success) {
                    loginUser(response.username);
                    showMessage(msg, "Login successful. Redirecting...", "success");

                    setTimeout(() => {
                        window.location.href = "dashboard.html";
                    }, 1000);
                } else {
                    showMessage(msg, "Invalid credentials.", "error");
                }
            })
            .catch(() => {
                showMessage(msg, "Server error. Please try again.", "error");
            })
            .finally(() => {
                clearLoading(btn);
            });
    });
}

/* =================================================
   REGISTER FORM
================================================= */
function validateRegister(data) {
    if (data.fullname === "") return "Full name is required.";
    if (!data.email.includes("@")) return "Enter a valid email address.";
    if (!/^\d{10}$/.test(data.mobile)) return "Mobile number must be 10 digits.";
    if (data.password.length < 8) return "Password must be at least 8 characters.";
    if (data.password !== data.confirmPassword) return "Passwords do not match.";
    return null;
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    const msg = document.getElementById("registerMessage");

    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const btn = registerForm.querySelector("button");

        const data = {
            fullname: document.getElementById("fullname").value.trim(),
            email: document.getElementById("email").value.trim(),
            mobile: document.getElementById("mobile").value.trim(),
            username: document.getElementById("username").value.trim(),
            password: document.getElementById("password").value.trim(),
            confirmPassword: document.getElementById("confirmPassword").value.trim()
        };

        msg.style.display = "none";
        setLoading(btn, "Creating account...");

        const error = validateRegister(data);
        if (error) {
            showMessage(msg, error, "error");
            clearLoading(btn);
            return;
        }

        API.register(data)
            .then(response => {
                if (response.success) {
                    showMessage(msg, response.message, "success");
                } else {
                    showMessage(msg, "Registration failed.", "error");
                }
            })
            .catch(() => {
                showMessage(msg, "Server error. Please try again.", "error");
            })
            .finally(() => {
                clearLoading(btn);
            });
    });
}

/* =================================================
   FORGOT PASSWORD FORM
================================================= */
function validateForgot(data) {
    if (data.customerId === "") return "Customer ID / Username is required.";
    if (!data.email.includes("@")) return "Enter a valid email address.";
    if (!/^\d{10}$/.test(data.mobile)) return "Mobile number must be 10 digits.";
    return null;
}

const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
    const msg = document.getElementById("forgotMessage");

    forgotForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const btn = forgotForm.querySelector("button");

        const data = {
            customerId: document.getElementById("customerId").value.trim(),
            email: document.getElementById("email").value.trim(),
            mobile: document.getElementById("mobile").value.trim()
        };

        msg.style.display = "none";
        setLoading(btn, "Verifying...");

        const error = validateForgot(data);
        if (error) {
            showMessage(msg, error, "error");
            clearLoading(btn);
            return;
        }

        API.forgotPassword(data)
            .then(response => {
                if (response.success) {
                    showMessage(msg, response.message, "success");
                } else {
                    showMessage(msg, "Verification failed.", "error");
                }
            })
            .catch(() => {
                showMessage(msg, "Server error. Please try again.", "error");
            })
            .finally(() => {
                clearLoading(btn);
            });
    });
}
