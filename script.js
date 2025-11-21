const searchBox = document.getElementById('searchBox');
searchBox.addEventListener("input", function() {
  let value = searchBox.value.toLowerCase();
  let books = document.querySelectorAll(".card");

  books.forEach(book => {
    let title = book.querySelector(".card-title").innerText.toLowerCase();
    book.style.display = title.includes(value) ? "block" : "none";
  });
});

function submitBorrow() {
    let name = document.getElementById("borrowName").value.trim();
    let email = document.getElementById("borrowEmail").value.trim();
    let title = document.getElementById("borrowBook").value.trim();
    let issue = document.getElementById("issueDate").value;
    let ret = document.getElementById("returnDate").value;

    let error = document.getElementById("errorMessage");

    // Reset error
    error.textContent = "";

    if (name === "") {
        error.textContent = "Please enter your full name.";
        return;
    }

    if (email === "") {
        error.textContent = "Please enter your email.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        error.textContent = "Invalid email format.";
        return;
    }

    if (title === "") {
        error.textContent = "Please enter the book title.";
        return;
    }

    if (issue === "") {
        error.textContent = "Select issue date.";
        return;
    }

    if (ret === "") {
        error.textContent = "Select return date.";
        return;
    }

    alert("Book borrowed successfully🎉!")

}

function submitRequest() {
  let title = document.getElementById("reqTitle").value.trim();
  let author = document.getElementById("reqAuthor").value.trim();
  let email = document.getElementById("reqEmail").value.trim();

  let error = document.getElementById("errorRequest")

  error.textContent = "";

  if (title === "") {
    error.textContent = "Pls enter a book title.";
    return;
  }

   if (author === "") {
    error.textContent = "Pls enter an author's name.";
    return;
   }

   if (email === "") {
        error.textContent = "Please enter your email.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        error.textContent = "Invalid email format.";
        return;
    }

    alert("Book requested successfully🎉")
}

 document.addEventListener("DOMContentLoaded", () => {
        let loginBtn = document.getElementById("loginBtn");
        let registerBtn = document.getElementById("registerBtn");

        if (localStorage.getItem("loggedIn") === "true") {
            // User is logged in
            if (loginBtn) loginBtn.style.display = "none";
            if (registerBtn) registerBtn.style.display = "none";

            // Add logout button
            let nav = document.querySelector("nav ul");
            let logoutItem = document.createElement("li");
            logoutItem.innerHTML = '<a href="#" onclick="logoutUser()">Logout</a>';
            nav.appendChild(logoutItem);
        }
    });

    function logoutUser() {
        localStorage.removeItem("loggedIn");
        window.location.reload();
    }

function logoutUser() {
    localStorage.removeItem("loggedIn");
    window.location.reload();
}

