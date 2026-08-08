const API_BASE_URL = "http://localhost:5000/api/auth";

function showError(message) {
  const errorElement = document.getElementById("auth-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}

async function getResponseData(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

async function handleSignup(event) {
  event.preventDefault();

  const name = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  showError("");

  if (password !== confirmPassword) {
    showError("Passwords do not match.");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const data = await getResponseData(response);

    if (!response.ok) {
      showError(data.message || "Signup failed.");
      return;
    }

    window.location.href = "login.html";
  } catch (error) {
    showError("Could not reach the server. Is the backend running?");
    console.error(error);
  }
}

async function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  showError("");

  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await getResponseData(response);

    if (!response.ok) {
      showError(data.message || "Login failed.");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    if (data.user.hasOnboarded) {
      window.location.href = "dashboard.html";
    } else {
      window.location.href = "gigsyncpage.html";
    }
  } catch (error) {
    showError("Could not reach the server. Is the backend running?");
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");
  const loginForm = document.getElementById("login-form");

  if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }
});