/**
 * Red Hope — Homepage Interactivity (Pure Vanilla JavaScript)
 * Handles Donor Eligibility Checker (#eligibilityForm) and localStorage persistence.
 */
(function () {
  "use strict";

  const MIN_AGE = 18;
  const MAX_AGE = 65;
  const MIN_WEIGHT_KG = 50;
  const MIN_DAYS_BETWEEN_DONATIONS = 90;
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const STORAGE_KEY = "redHope_lastEligibilityCheck";

  function formatTimestamp(isoString) {
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) {
      return "Just now";
    }
    return parsed.toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function loadSavedEligibility() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        !parsed ||
        typeof parsed.eligible !== "boolean" ||
        typeof parsed.age !== "number" ||
        typeof parsed.weight !== "number" ||
        typeof parsed.timestamp !== "string"
      ) {
        return null;
      }
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  function saveEligibilityCheck(record) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (_err) {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  function clearSavedEligibility() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      // Ignore storage errors gracefully
    }
  }

  function renderSavedBanner(bannerEl, record) {
    if (!bannerEl) return;

    if (!record) {
      bannerEl.classList.add("d-none");
      bannerEl.classList.remove("alert-success", "alert-warning");
      bannerEl.innerHTML = "";
      return;
    }

    bannerEl.classList.remove("d-none", "alert-success", "alert-warning");
    bannerEl.classList.add(record.eligible ? "alert-success" : "alert-warning");
    bannerEl.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "d-flex flex-wrap justify-content-between align-items-start gap-3";

    const infoCol = document.createElement("div");

    const title = document.createElement("strong");
    title.className = "d-block mb-1";
    title.textContent = "Last Saved Eligibility Check";

    const details = document.createElement("div");
    details.className = "small";
    const statusLabel = record.eligible ? "Eligible to donate" : "Not currently eligible";
    details.textContent =
      "Status: " +
      statusLabel +
      " | Age: " +
      record.age +
      " yrs | Weight: " +
      record.weight +
      " kg | Checked: " +
      formatTimestamp(record.timestamp);

    infoCol.appendChild(title);
    infoCol.appendChild(details);

    const actionsCol = document.createElement("div");
    actionsCol.className = "d-flex align-items-center gap-2";

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn btn-sm btn-outline-dark fw-bold";
    clearBtn.textContent = "Clear Saved Check";
    clearBtn.setAttribute("aria-label", "Clear last saved eligibility check");
    clearBtn.addEventListener("click", function () {
      clearSavedEligibility();
      renderSavedBanner(bannerEl, null);
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-close";
    closeBtn.setAttribute("aria-label", "Dismiss last saved eligibility check");
    closeBtn.addEventListener("click", function () {
      clearSavedEligibility();
      renderSavedBanner(bannerEl, null);
    });

    actionsCol.appendChild(clearBtn);
    actionsCol.appendChild(closeBtn);

    wrapper.appendChild(infoCol);
    wrapper.appendChild(actionsCol);
    bannerEl.appendChild(wrapper);
  }

  function showResult(container, isEligible, title, message) {
    container.classList.remove("d-none", "alert-success", "alert-warning", "alert-danger");
    container.classList.add(isEligible ? "alert-success" : "alert-warning");

    container.innerHTML = "";

    const heading = document.createElement("strong");
    heading.className = "d-block mb-1";
    heading.textContent = title;

    const body = document.createElement("span");
    body.textContent = message;

    container.appendChild(heading);
    container.appendChild(body);
  }

  function showValidationError(container, message) {
    container.classList.remove("d-none", "alert-success", "alert-warning", "alert-danger");
    container.classList.add("alert-danger");
    container.textContent = message;
  }

  function initEligibilityChecker() {
    const form = document.getElementById("eligibilityForm");
    const ageInput = document.getElementById("donorAge");
    const weightInput = document.getElementById("donorWeight");
    const dateInput = document.getElementById("lastDonationDate");
    const neverCheckbox = document.getElementById("neverDonated");
    const resultEl = document.getElementById("eligibilityResult");
    const savedBannerEl = document.getElementById("savedEligibilityBanner");

    if (!form || !ageInput || !weightInput || !dateInput || !neverCheckbox || !resultEl) {
      return;
    }

    // Display previously saved eligibility check from localStorage on reload/revisit
    renderSavedBanner(savedBannerEl, loadSavedEligibility());

    // Set max attribute to today's local date so future dates are discouraged in picker
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.setAttribute("max", yyyy + "-" + mm + "-" + dd);

    function syncDateDisabledState() {
      if (neverCheckbox.checked) {
        dateInput.disabled = true;
        dateInput.required = false;
        dateInput.value = "";
      } else {
        dateInput.disabled = false;
        dateInput.required = true;
      }
    }

    neverCheckbox.addEventListener("change", syncDateDisabledState);
    syncDateDisabledState();

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const ageVal = Number(ageInput.value);
      const weightVal = Number(weightInput.value);
      const hasNeverDonated = neverCheckbox.checked;
      const dateStr = dateInput.value;

      if (!ageInput.value || Number.isNaN(ageVal) || ageVal <= 0) {
        showValidationError(resultEl, "Please enter a valid age in years.");
        ageInput.focus();
        return;
      }

      if (!weightInput.value || Number.isNaN(weightVal) || weightVal <= 0) {
        showValidationError(resultEl, "Please enter a valid body weight in kilograms.");
        weightInput.focus();
        return;
      }

      if (!hasNeverDonated && !dateStr) {
        showValidationError(
          resultEl,
          'Please select your last donation date or check "Never donated before".'
        );
        dateInput.focus();
        return;
      }

      const reasons = [];

      if (ageVal < MIN_AGE || ageVal > MAX_AGE) {
        reasons.push(
          "Donors must be between " +
            MIN_AGE +
            " and " +
            MAX_AGE +
            " years old (entered: " +
            ageVal +
            ")."
        );
      }

      if (weightVal < MIN_WEIGHT_KG) {
        reasons.push(
          "Minimum donor weight is " + MIN_WEIGHT_KG + " kg (entered: " + weightVal + " kg)."
        );
      }

      if (!hasNeverDonated) {
        const parts = dateStr.split("-").map(Number);
        const lastDate = new Date(parts[0], parts[1] - 1, parts[2]);
        const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

        if (lastDate > todayMidnight) {
          showValidationError(resultEl, "Last donation date cannot be in the future.");
          dateInput.focus();
          return;
        }

        const daysElapsed = Math.floor((todayMidnight - lastDate) / MS_PER_DAY);
        if (daysElapsed < MIN_DAYS_BETWEEN_DONATIONS) {
          const daysRemaining = MIN_DAYS_BETWEEN_DONATIONS - daysElapsed;
          reasons.push(
            "You donated " +
              daysElapsed +
              " day(s) ago. Please wait " +
              daysRemaining +
              " more day(s) to complete the standard 90-day recovery interval."
          );
        }
      }

      const isEligible = reasons.length === 0;

      if (isEligible) {
        showResult(
          resultEl,
          true,
          "You are eligible to donate blood!",
          "Based on your age, weight, and donation interval, you meet the primary Red Hope guidelines for Islamabad & Rawalpindi centers. Final hemoglobin and blood pressure screening will be completed on site."
        );
      } else {
        showResult(resultEl, false, "Not currently eligible to donate:", reasons.join(" "));
      }

      const savedRecord = {
        eligible: isEligible,
        status: isEligible ? "Eligible to donate" : "Not currently eligible",
        age: ageVal,
        weight: weightVal,
        timestamp: new Date().toISOString()
      };

      saveEligibilityCheck(savedRecord);
      renderSavedBanner(savedBannerEl, savedRecord);
    });
  }

  document.addEventListener("DOMContentLoaded", initEligibilityChecker);
})();
