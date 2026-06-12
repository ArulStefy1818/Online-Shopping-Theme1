// PASSWORD SHOW / HIDE

function togglePassword(id, icon) {

    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

// SWITCH FORMS

function showSignup() {
    document.querySelector(".login-box").style.display = "none";
    document.querySelector(".signup-box").style.display = "block";
}

function showLogin() {
    document.querySelector(".signup-box").style.display = "none";
    document.querySelector(".login-box").style.display = "block";
}

// LOGIN FORM

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const role = document.getElementById("loginRole").value;
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(role === "") {
        alert("Please select a role");
        return;
    }

    if(email === "") {
        alert("Email is required");
        return;
    }

    if(!emailPattern.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    if(password === "") {
        alert("Password is required");
        return;
    }

    if(password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    alert("Login Successful!");

    // ROLE BASED REDIRECT

    if(role === "Admin") {
        window.location.href = "admin.html";
    }
    else if(role === "Customer") {
        window.location.href = "customers.html";
    }

});

// SIGNUP FORM

document.getElementById("signupForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name =
    document.getElementById("signupName").value.trim();

    const role =
    document.getElementById("signupRole").value;

    const email =
    document.getElementById("signupEmail").value.trim();

    const password =
    document.getElementById("signupPassword").value.trim();

    const namePattern = /^[A-Za-z ]+$/;

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "") {
        alert("Name is required");
        return;
    }

    if(!namePattern.test(name)) {
        alert("Name should contain only alphabets");
        return;
    }

    if(role === "") {
        alert("Please select a role");
        return;
    }

    if(email === "") {
        alert("Email is required");
        return;
    }

    if(!emailPattern.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    if(password === "") {
        alert("Password is required");
        return;
    }

    if(password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userRole", role);

    alert("Account Created Successfully!");

    document.getElementById("signupForm").reset();

    showLogin();

});