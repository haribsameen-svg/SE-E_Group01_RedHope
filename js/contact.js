/**
 * Red Hope — Contact Us Page Interactivity (Pure Vanilla JavaScript)
 * Handles:
 *  1. Dynamic rendering of contact info items from a JS array
 *  2. 4-stage interactive form validation & inline error display
 *  3. localStorage persistence (redhope_contact_inquiries) & Saved Inquiries History
 *  4. Bootstrap modal confirmation & clean form reset
 */
(function () {
  "use strict";

  const STORAGE_KEY = "redhope_contact_inquiries";

  const CONTACT_INFO_ITEMS = [
    {
      label: "Call Us",
      value: "+92 300-5123456",
      href: "tel:+923005123456",
      iconType: "phone"
    },
    {
      label: "Email Us",
      value: "help@redhope.pk",
      href: "mailto:help@redhope.pk",
      iconType: "email"
    },
    {
      label: "Visit Us",
      value: "Red Hope Coordination Office, Sector G-8, Islamabad",
      href: "",
      iconType: "location"
    }
  ];

  function createContactIcon(iconType) {
    const svgNs = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(svgNs, "path");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    if (iconType === "phone") {
      path.setAttribute(
        "d",
        "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      );
    } else if (iconType === "email") {
      path.setAttribute(
        "d",
        "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
      );
      const polyline = document.createElementNS(svgNs, "polyline");
      polyline.setAttribute("points", "22,6 12,13 2,6");
      polyline.setAttribute("stroke", "currentColor");
      polyline.setAttribute("stroke-width", "2");
      polyline.setAttribute("stroke-linecap", "round");
      polyline.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
      svg.appendChild(polyline);
      return svg;
    } else {
      path.setAttribute(
        "d",
        "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
      );
      const circle = document.createElementNS(svgNs, "circle");
      circle.setAttribute("cx", "12");
      circle.setAttribute("cy", "10");
      circle.setAttribute("r", "3");
      circle.setAttribute("stroke", "currentColor");
      circle.setAttribute("stroke-width", "2");
      svg.appendChild(path);
      svg.appendChild(circle);
      return svg;
    }

    svg.appendChild(path);
    return svg;
  }

  function renderContactDetails() {
    const container = document.getElementById("contactDetailsList");
    if (!container) return;

    container.innerHTML = "";

    CONTACT_INFO_ITEMS.forEach(function (item) {
      const col = document.createElement("div");
      col.className = item.iconType === "location" ? "col-12" : "col-sm-6";

      const card = document.createElement("div");
      card.className = "contact-info-card";

      const iconWrap = document.createElement("div");
      iconWrap.className = "contact-info-icon";
      iconWrap.appendChild(createContactIcon(item.iconType));

      const body = document.createElement("div");

      const labelEl = document.createElement("div");
      labelEl.className = "contact-info-label";
      labelEl.textContent = item.label;

      body.appendChild(labelEl);

      if (item.href) {
        const link = document.createElement("a");
        link.className = "contact-info-link";
        link.href = item.href;
        link.textContent = item.value;
        body.appendChild(link);
      } else {
        const valueEl = document.createElement("div");
        valueEl.className = "contact-info-value";
        valueEl.textContent = item.value;
        body.appendChild(valueEl);
      }

      card.appendChild(iconWrap);
      card.appendChild(body);
      col.appendChild(card);
      container.appendChild(col);
    });
  }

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

  function loadSavedInquiries() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveInquiries(inquiries) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    } catch (_err) {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  function clearSavedInquiries() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      // Ignore storage errors gracefully
    }
  }

  function renderSavedInquiries() {
    const listEl = document.getElementById("savedInquiriesList");
    const countBadge = document.getElementById("inquiriesCountBadge");
    const clearBtn = document.getElementById("clearHistoryBtn");
    if (!listEl) return;

    const inquiries = loadSavedInquiries();
    if (countBadge) {
      countBadge.textContent = String(inquiries.length);
    }
    if (clearBtn) {
      clearBtn.classList.toggle("d-none", inquiries.length === 0);
    }

    listEl.innerHTML = "";

    if (inquiries.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "inquiry-history-empty";
      emptyBox.textContent =
        "No saved inquiries yet. Messages you submit will appear here for quick reference.";
      listEl.appendChild(emptyBox);
      return;
    }

    inquiries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "inquiry-history-card";

      const headerRow = document.createElement("div");
      headerRow.className =
        "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1";

      const nameWrap = document.createElement("div");
      nameWrap.className = "d-flex flex-wrap align-items-center gap-2";

      const nameEl = document.createElement("strong");
      nameEl.className = "text-dark";
      nameEl.textContent = entry.name || "Anonymous";
      nameWrap.appendChild(nameEl);

      if (entry.bloodGroup) {
        const bgPill = document.createElement("span");
        bgPill.className = "inquiry-blood-pill";
        bgPill.textContent = entry.bloodGroup;
        nameWrap.appendChild(bgPill);
      }

      const timeEl = document.createElement("small");
      timeEl.className = "text-secondary";
      timeEl.textContent = formatTimestamp(entry.timestamp);

      headerRow.appendChild(nameWrap);
      headerRow.appendChild(timeEl);

      const metaEl = document.createElement("div");
      metaEl.className = "small text-secondary mb-2";
      metaEl.textContent = (entry.email || "") + " • " + (entry.contactNo || "");

      const messageEl = document.createElement("p");
      messageEl.className = "mb-0 small text-dark";
      messageEl.textContent = entry.message || "";

      card.appendChild(headerRow);
      card.appendChild(metaEl);
      card.appendChild(messageEl);
      listEl.appendChild(card);
    });
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.classList.remove("d-none");
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.classList.add("d-none");
    }
  }

  function validateName(rawValue) {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      return "Error: Please enter your name";
    }
    if (/^[0-9]/.test(trimmed)) {
      return "Error: Name cannot begin with a number";
    }
    return "";
  }

  function validateEmail(rawValue) {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      return "Error: Please enter your email address";
    }
    if (/\s/.test(rawValue)) {
      return "Error: No spaces allowed";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(trimmed)) {
      return "Error: Please enter a valid email address";
    }
    return "";
  }

  function validateContactNo(rawValue) {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      return "Error: Incomplete number";
    }
    const pakMobilePattern = /^03\d{2}-?\d{7}$/;
    if (!pakMobilePattern.test(trimmed)) {
      return "Error: Incomplete number";
    }
    return "";
  }

  function validateMessage(rawValue) {
    if (!rawValue.trim()) {
      return "Error: Please enter your message";
    }
    return "";
  }

  function showSuccessPopup() {
    const modalEl = document.getElementById("contactSuccessModal");
    if (!modalEl) return;

    if (window.bootstrap && typeof window.bootstrap.Modal === "function") {
      const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
    } else {
      window.alert("Message Submitted! Hear from us in two days.");
    }
  }

  function initHistoryControls() {
    const clearBtn = document.getElementById("clearHistoryBtn");
    const toggleBtn = document.getElementById("toggleHistoryBtn");
    const collapseEl = document.getElementById("savedInquiriesCollapse");

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearSavedInquiries();
        renderSavedInquiries();
      });
    }

    if (toggleBtn && collapseEl) {
      collapseEl.addEventListener("shown.bs.collapse", function () {
        toggleBtn.textContent = "Hide";
      });
      collapseEl.addEventListener("hidden.bs.collapse", function () {
        toggleBtn.textContent = "Show";
      });
    }
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const phoneInput = document.getElementById("contactPhone");
    const bloodGroupSelect = document.getElementById("contactBloodGroup");
    const messageInput = document.getElementById("contactMessage");

    const nameError = document.getElementById("contactNameError");
    const emailError = document.getElementById("contactEmailError");
    const phoneError = document.getElementById("contactPhoneError");
    const messageError = document.getElementById("contactMessageError");

    const fieldPairs = [
      { input: nameInput, error: nameError },
      { input: emailInput, error: emailError },
      { input: phoneInput, error: phoneError },
      { input: messageInput, error: messageError }
    ];

    function clearAllErrors() {
      fieldPairs.forEach(function (pair) {
        setFieldError(pair.input, pair.error, "");
      });
    }

    // Clear inline error as soon as the user starts fixing a specific field
    fieldPairs.forEach(function (pair) {
      if (!pair.input) return;
      pair.input.addEventListener("input", function () {
        if (pair.input.classList.contains("is-invalid")) {
          setFieldError(pair.input, pair.error, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameErr = validateName(nameInput.value);
      const emailErr = validateEmail(emailInput.value);
      const phoneErr = validateContactNo(phoneInput.value);
      const messageErr = validateMessage(messageInput.value);

      setFieldError(nameInput, nameError, nameErr);
      setFieldError(emailInput, emailError, emailErr);
      setFieldError(phoneInput, phoneError, phoneErr);
      setFieldError(messageInput, messageError, messageErr);

      const firstInvalid = [
        { input: nameInput, err: nameErr },
        { input: emailInput, err: emailErr },
        { input: phoneInput, err: phoneErr },
        { input: messageInput, err: messageErr }
      ].find(function (item) {
        return Boolean(item.err);
      });

      if (firstInvalid) {
        firstInvalid.input.focus();
        return;
      }

      // Stage 3: Save inquiry to localStorage and update Saved Inquiries History
      const newInquiry = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        contactNo: phoneInput.value.trim(),
        bloodGroup: bloodGroupSelect ? bloodGroupSelect.value : "",
        message: messageInput.value.trim(),
        timestamp: new Date().toISOString()
      };

      const inquiries = loadSavedInquiries();
      inquiries.unshift(newInquiry);
      saveInquiries(inquiries);
      renderSavedInquiries();

      // Stage 3: Trigger styled Bootstrap confirmation modal
      showSuccessPopup();

      // Stage 4: Immediately reset form fields and validation states back to Stage 1
      form.reset();
      clearAllErrors();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderContactDetails();
    renderSavedInquiries();
    initHistoryControls();
    initContactForm();
  });
})();
