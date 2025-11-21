function loginUser() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedUser = JSON.parse(localStorage.getItem("elib_user"));

    if (!savedUser) {
        alert("No registered user found. Please sign up first.");
        return;
    }

    if (email !== savedUser.email) {
        alert("Email not found!");
        return;
    }

    if (password !== savedUser.password) {
        alert("Incorrect password!");
        return;
    }

    alert("Login Successful🎉!");
    // After validating user login
    localStorage.setItem("loggedIn", "true");
    window.location.href = "../home/index.html";

    // Redirect to home page
    window.location.href = "../home/index.html";
}

function loginUser() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) {
        alert("You are not registered!");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        alert("Login Successful!");

        window.location.href = "../home/index.html";
    } else {
        alert("Email or Password is incorrect!");
    }
}