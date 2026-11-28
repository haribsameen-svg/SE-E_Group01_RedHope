/**
 * Red Hope — About Us Page Interactivity (Pure Vanilla JavaScript)
 * Handles smooth expand/collapse behavior for the FAQ accordion (#aboutFaqAccordion).
 */
(function () {
  "use strict";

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

  function initAboutFaq() {
    const accordion = document.getElementById("aboutFaqAccordion");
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

  document.addEventListener("DOMContentLoaded", initAboutFaq);
})();
