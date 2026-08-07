// auth.js — shared by login.html and signup.html
// Assumes forms with id="signup-form" / id="login-form" and inputs with
// name="name", name="email", name="password". I'll adjust the exact
// selectors once I see your actual login.html / signup.html markup.

const API_BASE_URL = "http://localhost:5000/api/auth";

// ---------- SIGNUP ----------
async function handleSignup(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;

  const errorEl = document.getElementById("auth-error");
  if (errorEl) errorEl.textContent = "";

  try {
    const res = await fetch(`${API_BASE_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (errorEl) errorEl.textContent = data.message || "Signup failed";
      return;
    }

    // Account created — send them to login
    window.location.href = "login.html";
  } catch (err) {
    if (errorEl) errorEl.textContent = "Could not reach server. Is the backend running?";
    console.error(err);
  }
}

// ---------- LOGIN ----------
async function handleLogin(event) {
  event.preventDefault();

  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value;

  const errorEl = document.getElementById("auth-error");
  if (errorEl) errorEl.textContent = "";

  try {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (errorEl) errorEl.textContent = data.message || "Login failed";
      return;
    }

    // Store token + user info for use on protected pages
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    // First-time login -> onboarding (gigsyncpage.html)
    // Returning user -> dashboard.html
    if (data.user.hasOnboarded) {
      window.location.href = "dashboard.html";
    } else {
      window.location.href = "gigsyncpage.html";
    }
  } catch (err) {
    if (errorEl) errorEl.textContent = "Could not reach server. Is the backend running?";
    console.error(err);
  }
}

// Attach listeners if the forms exist on this page
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");
  if (signupForm) signupForm.addEventListener("submit", handleSignup);

  const loginForm = document.getElementById("login-form");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);
});
