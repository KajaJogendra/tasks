const stats = {
    users: 120,
    active: 85,
    pending: 12
};

document.getElementById("users").textContent = stats.users;
document.getElementById("active").textContent = stats.active;
document.getElementById("pending").textContent = stats.pending;

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let valid = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("successMessage").textContent = "";

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Invalid email";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Minimum 6 characters";
        valid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("confirmError").textContent = "Passwords do not match";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").textContent = "Registration Successful";
        console.log({ name, email, password });
        form.reset();
    }
});

const users = [
  { name: "Aditya", role: "Admin" },
  { name: "Rohit", role: "User" },
  { name: "Sneha", role: "User" },
  { name: "Priya", role: "Admin" },
  { name: "Aman", role: "User" }
];

const searchInput = document.getElementById("search");
const roleFilter = document.getElementById("roleFilter");
const userList = document.getElementById("userList");
const noResults = document.getElementById("noResults");

function renderList() {
    const searchValue = searchInput.value.toLowerCase();
    const roleValue = roleFilter.value;

    userList.innerHTML = "";

    const filtered = users.filter(user => {
        const matchName = user.name.toLowerCase().includes(searchValue);
        const matchRole = roleValue === "All" || user.role === roleValue;
        return matchName && matchRole;
    });

    if (filtered.length === 0) {
        noResults.textContent = "No results found";
    } else {
        noResults.textContent = "";
        filtered.forEach(user => {
            const li = document.createElement("li");
            li.textContent = user.name + " - " + user.role;
            userList.appendChild(li);
        });
    }
}

searchInput.addEventListener("input", renderList);
roleFilter.addEventListener("change", renderList);

renderList();