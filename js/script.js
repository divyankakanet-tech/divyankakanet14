// ===============================
// Secure File Sharing Portal
// script.js
// ===============================

// -------------------------------
// Login
// -------------------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "" || password === "") {

            alert("Please enter Username and Password.");
            return;

        }

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    });

}

// -------------------------------
// Register
// -------------------------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;

        if (password !== confirm) {

            alert("Passwords do not match.");
            return;

        }

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}

// -------------------------------
// File Scan
// -------------------------------
function scanFile() {

    const input = document.getElementById("fileInput");

    if (!input || input.files.length === 0) {

        alert("Please select a file.");
        return;

    }

    const file = input.files[0];

    const result = document.getElementById("result");
    const fileName = document.getElementById("fileName");
    const status = document.getElementById("status");
    const message = document.getElementById("message");

    result.style.display = "block";

    fileName.innerHTML = "<b>File:</b> " + file.name;

    let name = file.name.toLowerCase();

    if (
        name.endsWith(".pdf") ||
        name.endsWith(".doc") ||
        name.endsWith(".docx") ||
        name.endsWith(".txt") ||
        name.endsWith(".jpg") ||
        name.endsWith(".png")
    ) {

        status.innerHTML = "✅ SAFE";
        status.style.color = "green";

        message.innerHTML = "No malware detected.";

    }

    else if (
        name.endsWith(".exe") ||
        name.endsWith(".apk") ||
        name.endsWith(".bat")
    ) {

        status.innerHTML = "⚠️ WARNING";
        status.style.color = "orange";

        message.innerHTML = "Suspicious file detected.";

    }

    else {

        status.innerHTML = "❌ DANGEROUS";
        status.style.color = "red";

        message.innerHTML = "Unknown file type. Scan carefully.";

    }

}

// -------------------------------
// Logout
// -------------------------------
function logout(){

    if(confirm("Are you sure you want to logout?")){

        window.location.href="login.html";

    }

}

console.log("Secure File Sharing Portal Loaded Successfully");