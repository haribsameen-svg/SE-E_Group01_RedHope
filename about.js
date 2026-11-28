/**
 * Red Hope — About Us Page Interactivity (Pure Vanilla JavaScript)
 * Renders Impact statistics and FAQ items from JS arrays, and handles smooth
 * expand/collapse behavior for the FAQ accordion (#aboutFaqAccordion).
 */
(function () {
  "use strict";

  const IMPACT_STATS = [
    {
      value: "1,200+",
      label: "Verified Donors",
      variantClass: "impact-stat-red"
    },
    {
      value: "350+",
      label: "Requests Fulfilled",
      variantClass: "impact-stat-crimson"
    },
    {
      value: "15+",
      label: "Partner Hospitals & Drives",
      variantClass: "impact-stat-charcoal"
    }
  ];

  const FAQ_ITEMS = [
    {
      id: "1",
      question: "Who can donate?",
      segments: [
        { text: "Healthy individuals aged " },
        { text: "18–65 years", bold: true },
        { text: " weighing at least " },
        { text: "50 kg", bold: true },
        { text: ", in good general health with no recent fever or infection, and carrying a " },
        { text: "valid CNIC", bold: true },
        { text: " are eligible to donate at accredited Twin Cities blood banks." }
      ]
    },
    {
      id: "2",
      question: "Is it safe?",
      segments: [
        { text: "Yes. Every donation uses brand-new, " },
        { text: "sterile single-use needles", bold: true },
        { text: " and collection bags handled by " },
        { text: "trained phlebotomists", bold: true },
        { text: " at accredited Islamabad and Rawalpindi blood banks, following a quick pre-donation " },
        { text: "hemoglobin and vitals check", bold: true },
        { text: "." }
      ]
    },
    {
      id: "3",
      question: "How often can I donate?",
      segments: [
        { text: "Voluntary donors can safely donate whole blood once every " },
        { text: "90 days (3 months)", bold: true },
        { text: ", giving your body ample time to replenish red blood cells and iron levels safely." }
      ]
    }
  ];

  function renderImpactStats(container) {
    if (!container) return;
    container.innerHTML = "";

    IMPACT_STATS.forEach(function (stat) {
      const col = document.createElement("div");
      col.className = "col-sm-4";

      const card = document.createElement("div");
      card.className = "impact-stat-card " + stat.variantClass;

      const valueEl = document.createElement("span");
      valueEl.className = "impact-stat-value";
      valueEl.textContent = stat.value;

      const labelEl = document.createElement("span");
      labelEl.className = "impact-stat-label";
      labelEl.textContent = stat.label;

      card.appendChild(valueEl);
      card.appendChild(labelEl);
      col.appendChild(card);
      container.appendChild(col);
    });
  }

  function renderFaqItems(accordion) {
    if (!accordion) return;
    accordion.innerHTML = "";

    FAQ_ITEMS.forEach(function (faq) {
      const item = document.createElement("div");
      item.className = "about-faq-item";

      const heading = document.createElement("h3");
      heading.className = "about-faq-heading mb-0";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "about-faq-trigger";
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", "faq-panel-" + faq.id);
      trigger.id = "faq-trigger-" + faq.id;

      const questionSpan = document.createElement("span");
      questionSpan.className = "about-faq-question";
      questionSpan.textContent = faq.question;

      const iconSpan = document.createElement("span");
      iconSpan.className = "about-faq-icon";
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.textContent = "+";

      trigger.appendChild(questionSpan);
      trigger.appendChild(iconSpan);
      heading.appendChild(trigger);

      const panel = document.createElement("div");
      panel.id = "faq-panel-" + faq.id;
      panel.className = "about-faq-panel";
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-labelledby", trigger.id);
      panel.hidden = true;

      const body = document.createElement("div");
      body.className = "about-faq-body";

      faq.segments.forEach(function (segment) {
        if (segment.bold) {
          const strong = document.createElement("strong");
          strong.textContent = segment.text;
          body.appendChild(strong);
        } else {
          body.appendChild(document.createTextNode(segment.text));
        }
      });

      panel.appendChild(body);
      item.appendChild(heading);
      item.appendChild(panel);
      accordion.appendChild(item);
    });
  }

  function openPanel(item, trigger, panel, icon) {
    item.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    if (icon) icon.textContent = "−";

    panel.hidden = false;
    panel.style.maxHeight = "0px";
    // Force reflow so the CSS height transition animates cleanly from 0
    void panel.offsetHeight;
    panel.style.maxHeight = panel.scrollHeight + "px";

    function onExpandEnd(event) {
      if (event.propertyName !== "max-height") return;
      if (item.classList.contains("is-open")) {
        panel.style.maxHeight = "none";
      }
      panel.removeEventListener("transitionend", onExpandEnd);
    }

    panel.addEventListener("transitionend", onExpandEnd);
  }

  function closePanel(item, trigger, panel, icon) {
    if (!item.classList.contains("is-open")) return;

    item.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    if (icon) icon.textContent = "+";

    panel.style.maxHeight = panel.scrollHeight + "px";
    void panel.offsetHeight;
    panel.style.maxHeight = "0px";

    function onCollapseEnd(event) {
      if (event.propertyName !== "max-height") return;
      if (!item.classList.contains("is-open")) {
        panel.hidden = true;
      }
      panel.removeEventListener("transitionend", onCollapseEnd);
    }

    panel.addEventListener("transitionend", onCollapseEnd);
  }

  function bindAccordionEvents(accordion) {
    if (!accordion) return;
    const items = Array.from(accordion.querySelectorAll(".about-faq-item"));

    items.forEach(function (item) {
      const trigger = item.querySelector(".about-faq-trigger");
      const panel = item.querySelector(".about-faq-panel");
      const icon = item.querySelector(".about-faq-icon");

      if (!trigger || !panel) return;

      trigger.addEventListener("click", function () {
        const isCurrentlyOpen = trigger.getAttribute("aria-expanded") === "true";

        items.forEach(function (otherItem) {
          if (otherItem === item) return;
          const otherTrigger = otherItem.querySelector(".about-faq-trigger");
          const otherPanel = otherItem.querySelector(".about-faq-panel");
          const otherIcon = otherItem.querySelector(".about-faq-icon");
          if (otherTrigger && otherPanel) {
            closePanel(otherItem, otherTrigger, otherPanel, otherIcon);
          }
        });

        if (isCurrentlyOpen) {
          closePanel(item, trigger, panel, icon);
        } else {
          openPanel(item, trigger, panel, icon);
        }
      });
    });
  }

  function initAboutPage() {
    const impactGrid = document.getElementById("aboutImpactGrid");
    const faqAccordion = document.getElementById("aboutFaqAccordion");

    renderImpactStats(impactGrid);
    renderFaqItems(faqAccordion);
    bindAccordionEvents(faqAccordion);
  }

  document.addEventListener("DOMContentLoaded", initAboutPage);
})();
