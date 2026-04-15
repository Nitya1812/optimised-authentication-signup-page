// PROTECT PAGE
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}

// DISPLAY USER
let user = JSON.parse(localStorage.getItem("user"));
document.getElementById("userInfo").innerText =
    "Hello, " + user.name + " (" + user.email + ")";

// LOGOUT
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}