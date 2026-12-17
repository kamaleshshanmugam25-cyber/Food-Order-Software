// ========================================
// KAVERI HOUSE ADMIN LOGIN
// ========================================


// ADMIN LOGIN DETAILS
// Change these if you want.

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";


// ========================================
// LOGIN FORM
// ========================================

const loginForm =
    document.getElementById("adminLoginForm");


const usernameInput =
    document.getElementById("adminUsername");


const passwordInput =
    document.getElementById("adminPassword");


const loginError =
    document.getElementById("loginError");


// ========================================
// LOGIN
// ========================================

loginForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const username =
            usernameInput.value.trim();


        const password =
            passwordInput.value;


        // Clear old error

        loginError.textContent = "";


        // Check username and password

        if (
            username === ADMIN_USERNAME &&
            password === ADMIN_PASSWORD
        ) {

            // Save admin login state

            sessionStorage.setItem(
                "kaveriAdminLoggedIn",
                "true"
            );


            // Open dashboard

            window.location.href =
                "admin.html";


        } else {

            loginError.textContent =
                "Invalid username or password.";

            passwordInput.value = "";

            passwordInput.focus();

        }

    }
);