// gigsync.js — used by gigsyncpage.html
// Protects the page (redirects to login if no token) and marks onboarding
// as complete once the user finishes this step, then sends them to dashboard.

const API_BASE_URL = "http://localhost:5000/api/auth";

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  // Not logged in? Bounce to login.
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  // Hook this up to whatever "Finish setup" / "Continue" button
  // exists on gigsyncpage.html. Update the selector once I see the file.
  const finishBtn = document.getElementById("finish-onboarding-btn");
  if (finishBtn) {
    finishBtn.addEventListener("click", completeOnboarding);
  }
});

async function completeOnboarding() {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`${API_BASE_URL}/onboard`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const data = await res.json();
      console.error("Onboarding update failed:", data.message);
      return;
    }

    // Update cached user object so a refresh doesn't send them back here
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    user.hasOnboarded = true;
    localStorage.setItem("user", JSON.stringify(user));

    window.location.href = "dashboard.html";
  } catch (err) {
    console.error("Could not reach server:", err);
  }
}
