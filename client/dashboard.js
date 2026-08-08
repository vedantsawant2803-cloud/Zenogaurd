const API_BASE_URL = "http://localhost:5000/api/auth";

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, value) {
  const element = getElement(id);

  if (element) {
    element.textContent = value;
  }
}

function showElement(id) {
  const element = getElement(id);

  if (element) {
    element.classList.remove("hidden");
  }
}

function hideElement(id) {
  const element = getElement(id);

  if (element) {
    element.classList.add("hidden");
  }
}

function formatCurrency(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "Not available";
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatConfidence(value) {
  const confidence = Number(value);

  if (!Number.isFinite(confidence)) {
    return "Not available";
  }

  const percentage = confidence <= 1
    ? confidence * 100
    : confidence;

  return `${Math.round(percentage)}%`;
}

function getPlanName(plan) {
  if (!plan) {
    return "Not available";
  }

  if (typeof plan === "string") {
    return plan;
  }

  if (typeof plan === "object" && plan.name) {
    return plan.name;
  }

  return "Not available";
}

function showError(message) {
  const errorElement = getElement("dashboard-error");

  if (!errorElement) {
    return;
  }

  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
}

function clearError() {
  const errorElement = getElement("dashboard-error");

  if (errorElement) {
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
  }
}

function openRecommendationModal() {
  const modal = getElement("smart-recommendation-modal");

  if (!modal) {
    return;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeRecommendationModal() {
  const modal = getElement("smart-recommendation-modal");

  if (!modal) {
    return;
  }

  modal.classList.remove("flex");
  modal.classList.add("hidden");
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "login.html";
}

async function loadDashboard() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  clearError();
  showElement("dashboard-loading");

  try {
    const response = await fetch(`${API_BASE_URL}/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    let data;

    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "login.html";
      return;
    }

    const user = data.user || {};

    localStorage.setItem("user", JSON.stringify(user));

    const averageIncome =
      user.averageIncome ?? user.average_income;

    const incomePeriod =
      user.incomePeriod ?? user.income_period ?? "weekly";

    const recommendedPlan = getPlanName(
      user.recommendedPlan ?? user.recommended_plan
    );

    const ocrConfidence =
      user.ocrConfidence ?? user.ocr_confidence;

    setText("user-name", user.name || "Guardian");
    setText("average-income", formatCurrency(averageIncome));
    setText("income-period", incomePeriod);
    setText("recommended-plan", recommendedPlan);
    setText("shield-plan", recommendedPlan);
    setText("ocr-confidence", formatConfidence(ocrConfidence));

    setText("modal-average-income", formatCurrency(averageIncome));
    setText("modal-recommended-plan", recommendedPlan);

    if (recommendedPlan !== "Not available") {
      setText(
        "recommendation-reason",
        `Your verified average income is ${formatCurrency(averageIncome)} per ${incomePeriod}. Based on your income, ${recommendedPlan} is the recommended insurance plan for you.`
      );

      showElement("view-recommendation-button");

      if (user.hasOnboarded === true) {
        openRecommendationModal();
      }
    } else {
      setText(
        "recommendation-reason",
        "Your recommendation will appear after your income proofs have been processed."
      );

      hideElement("view-recommendation-button");
    }

    hideElement("dashboard-loading");
  } catch (error) {
    hideElement("dashboard-loading");

    showError(
      "Could not load your dashboard. Make sure the backend is running."
    );

    console.error("Dashboard error:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();

  const logoutButton = getElement("logout-button");
  const sidebarLogoutButton = getElement("sidebar-logout-button");
  const refreshButton = getElement("refresh-dashboard-button");
  const viewRecommendationButton = getElement("view-recommendation-button");

  if (logoutButton) {
    logoutButton.addEventListener("click", logout);
  }

  if (sidebarLogoutButton) {
    sidebarLogoutButton.addEventListener("click", logout);
  }

  if (refreshButton) {
    refreshButton.addEventListener("click", loadDashboard);
  }

  if (viewRecommendationButton) {
    viewRecommendationButton.addEventListener(
      "click",
      openRecommendationModal
    );
  }

  document
    .querySelectorAll("[data-close-recommendation]")
    .forEach((button) => {
      button.addEventListener("click", closeRecommendationModal);
    });

  const modal = getElement("smart-recommendation-modal");

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeRecommendationModal();
      }
    });
  }
});