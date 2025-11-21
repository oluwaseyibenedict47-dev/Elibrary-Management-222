function registerUser() {
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmpassword").value.trim();
    let terms = document.getElementById("terms").checked;

    // Remove previous error borders
    document.querySelectorAll(".darn").forEach(input => {
        input.style.border = "1px solid #ccc";
    });

    // VALIDATIONS
    if (fullname === "") {
        showError("fullname", "Please enter your full name");
        return;
    }

    if (email === "") {
        showError("email", "Please enter your email");
        return;
    }

    if (!email.includes("@")) {
        showError("email", "Invalid email format");
        return;
    }

    if (password === "") {
        showError("password", "Please enter your password");
        return;
    }

    if (password.length < 6) {
        showError("password", "Password must be at least 6 characters");
        return;
    }

    if (confirmPassword === "") {
        showError("confirmpassword", "Please confirm your password");
        return;
    }

    if (password !== confirmPassword) {
        showError("confirmpassword", "Passwords do not match");
        return;
    }

    if (!terms) {
        alert("You must agree to the Terms and Conditions");
        return;
    }

    // SUCCESS
    alert("Registration Successful🎉!");
    window.location.href = "../home/index.html";
}

function showError(id, message) {
    let field = document.getElementById(id);
    field.style.border = "2px solid red";
    field.placeholder = message;
}

if (password !== savedUser.password) {
    alert("Incorrect password!");
}

function registerUser() {
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmpassword = document.getElementById("confirmpassword").value.trim();
    let terms = document.getElementById("terms").checked;

    if (fullname === "" || email === "" || password === "" || confirmpassword === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirmpassword) {
        alert("Passwords do not match!");
        return;
    }

    if (!terms) {
        alert("You must agree to Terms & Conditions");
        return;
    }

    // Save to local storage
    let user = {
        fullname: fullname,
        email: email,
        password: password
    };

    localStorage.setItem("userData", JSON.stringify(user));

    alert("Registration Successful🎉!");

    // Redirect
    window.location.href = "../home/index.html";
}