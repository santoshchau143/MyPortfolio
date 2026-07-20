const form = document.getElementById("loginForm");
const button = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

// ==========================================
// BACKEND API URL
// ==========================================

const API_URL = "https://myportfolio-1-ugzr.onrender.com";

// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");
  }
});

// ==========================================
// ADMIN LOGIN
// ==========================================

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  button.disabled = true;
  button.innerHTML = "Logging in...";

  const email = document.getElementById("email").value.trim();

  const password = passwordInput.value.trim();

  try {
    const response = await fetch(`${API_URL}/api/admin/login`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Save JWT token
      localStorage.setItem("token", data.token);

      alert("Login Successful");

      // Redirect to Admin Dashboard
      window.location.href = "dashboard.html";
    } else {
      alert(data.message || "Login Failed");
    }
  } catch (error) {
    console.error("Login Error:", error);

    alert("Unable to connect to server.");
  } finally {
    button.disabled = false;
    button.innerHTML = "Login";
  }
});
