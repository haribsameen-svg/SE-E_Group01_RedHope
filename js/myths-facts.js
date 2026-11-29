/* ==========================================================================
   Myths and Facts About Blood Donation - Interactivity & Data
   Handles mobile nav, category filtering, data-driven Myth vs. Fact cards,
   expandable medical tips, interactive 5-question quiz, and scroll reveal.
   ========================================================================== */

(function () {
  "use strict";

  /**
   * Single data source for Myth vs. Fact cards.
   * Categories match filter pills: "Health & Safety", "Eligibility", "Process & Pain".
   */
  const MYTHS_AND_FACTS = [
    {
      category: "Health & Safety",
      myth: "Donating blood causes permanent weakness or anemia.",
      fact: "Your body replaces lost plasma fluid within 24–48 hours and regenerates red blood cells within a few weeks. Every donor's hemoglobin is checked beforehand to ensure it is safe to donate.",
      quickTip: "Drink an extra 2–3 glasses of water over the next 24 hours and include iron-rich foods such as spinach, lentils (daal), dates, or lean meat in your meals."
    },
    {
      category: "Health & Safety",
      myth: "You can catch infections like HIV or Hepatitis while donating blood.",
      fact: "Every blood donation uses a brand-new, sterile, single-use needle and collection bag that are opened in front of you and safely discarded immediately afterward.",
      quickTip: "Always donate at accredited hospital blood banks (such as PIMS, Holy Family, or Red Crescent centers) where strict sterile protocols are visibly followed."
    },
    {
      category: "Process & Pain",
      myth: "Blood donation is a very painful and long procedure.",
      fact: "You feel only a brief, mild pinch for a second when the needle enters. The actual blood collection takes just 8–10 minutes, and the entire visit usually finishes within 35–45 minutes.",
      quickTip: "Relax your arm, breathe steadily, and squeeze the stress ball gently when asked—tension makes the pinch feel sharper than it actually is."
    },
    {
      category: "Eligibility",
      myth: "People with tattoos or piercings can never donate blood.",
      fact: "Having a tattoo or ear/nose piercing does not permanently disqualify you. You can safely donate once the required healing and waiting period has passed and sterile equipment was used.",
      quickTip: "Share the approximate date of any recent tattoo, piercing, or dental procedure honestly during screening so staff can confirm your exact eligibility window."
    },
    {
      category: "Eligibility",
      myth: "Women cannot donate blood.",
      fact: "Healthy women who meet standard age (18–65), weight (at least 50 kg), and hemoglobin criteria can safely donate blood every 3–4 months—just like men.",
      quickTip: "If you are menstruating comfortably with normal hemoglobin you can still donate; defer temporarily during pregnancy or active breastfeeding to protect your iron stores."
    },
    {
      category: "Eligibility",
      myth: "Vegetarians do not have enough iron to donate blood.",
      fact: "A balanced plant-based diet provides plenty of iron, and pre-donation hemoglobin screening confirms on the spot whether your iron levels are ready for donation.",
      quickTip: "Pair iron-rich plant foods like chickpeas, beans, spinach, and almonds with vitamin C (lemon, oranges, or guava) to boost iron absorption naturally."
    },
    {
      category: "Eligibility",
      myth: "People with common conditions like controlled blood pressure cannot donate.",
      fact: "If your blood pressure is well-controlled with lifestyle or standard medication and falls within safe limits during pre-donation screening, donation is usually permitted.",
      quickTip: "Take your regular prescribed medication on schedule and bring the medicine name with you so the screening doctor can clear you quickly."
    },
    {
      category: "Health & Safety",
      myth: "Hospitals always have enough blood, so there is no need to donate unless a relative needs it.",
      fact: "Red blood cells have a limited shelf life (around 35–42 days). Regular voluntary non-remunerated donations keep emergency reserves stocked at PIMS, Holy Family, and Benazir Bhutto Hospital before crises strike.",
      quickTip: "Mark a reminder every 90 days—regular voluntary donors prevent families in Islamabad & Rawalpindi from scrambling for emergency replacement donors."
    },
    {
      category: "Process & Pain",
      myth: "You must fast on an empty stomach before donating blood.",
      fact: "Never donate on an empty stomach. Eating a balanced, non-greasy meal 2–3 hours before donating and drinking water beforehand keeps your blood sugar steady and prevents dizziness.",
      quickTip: "Choose complex carbs and protein—like roti with egg or daal and a glass of water or juice—and avoid very oily or fried foods right before your appointment."
    },
    {
      category: "Process & Pain",
      myth: "After donating blood, you need several days of complete bed rest.",
      fact: "Most donors feel completely normal after resting 10–15 minutes with juice and a light snack, and can resume classes or office work the same day.",
      quickTip: "Simply avoid strenuous gym workouts, heavy lifting, or standing in intense midday heat for the rest of the day, and keep your bandage on for 4–6 hours."
    }
  ];

  /**
   * 5-Question Interactive Mini-Quiz ("Myth" or "Fact").
   */
  const QUIZ_QUESTIONS = [
    {
      statement: "Donating one unit of blood permanently lowers your immunity and makes you weak for months.",
      answer: "Myth",
      explanation: "Your body replenishes fluid within 24–48 hours and red blood cells within weeks, without harming long-term immunity."
    },
    {
      statement: "Every blood donation uses a brand-new, sterile, single-use needle that is discarded right after.",
      answer: "Fact",
      explanation: "Single-use sterile kits make it impossible to contract HIV, Hepatitis B, or Hepatitis C from donating blood."
    },
    {
      statement: "Healthy women who meet standard weight and hemoglobin levels can safely donate blood.",
      answer: "Fact",
      explanation: "Healthy women aged 18–65 weighing 50 kg or more with sufficient hemoglobin can donate safely every 3–4 months."
    },
    {
      statement: "You should skip breakfast and donate on an empty stomach for accurate blood screening.",
      answer: "Myth",
      explanation: "Eating a light, healthy meal and drinking water 2–3 hours before donating helps prevent lightheadedness."
    },
    {
      statement: "A single blood donation can be separated into components to help save up to 3 lives.",
      answer: "Fact",
      explanation: "One donation can be separated into red blood cells, platelets, and plasma to treat up to three different patients."
    }
  ];

  /* DOM References */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const mythsGrid = document.getElementById("mythsGrid");
  const mythsCount = document.getElementById("mythsCount");

  const quizBody = document.getElementById("quizBody");
  const quizSummary = document.getElementById("quizSummary");
  const quizProgressText = document.getElementById("quizProgressText");
  const quizScorePill = document.getElementById("quizScorePill");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const quizQuestionText = document.getElementById("quizQuestionText");
  const btnChooseMyth = document.getElementById("btnChooseMyth");
  const btnChooseFact = document.getElementById("btnChooseFact");
  const quizFeedback = document.getElementById("quizFeedback");
  const quizFeedbackStatus = document.getElementById("quizFeedbackStatus");
  const quizFeedbackExplanation = document.getElementById("quizFeedbackExplanation");
  const quizNextBtn = document.getElementById("quizNextBtn");
  const quizSummaryTitle = document.getElementById("quizSummaryTitle");
  const quizSummaryScore = document.getElementById("quizSummaryScore");
  const quizSummaryMessage = document.getElementById("quizSummaryMessage");
  const quizRetakeBtn = document.getElementById("quizRetakeBtn");

  let activeCategory = "All";
  let revealObserver = null;

  /* Quiz State */
  let currentQuestionIndex = 0;
  let quizScore = 0;
  let hasAnsweredCurrent = false;

  /* --------------------------------------------------------------------------
     1. Mobile Hamburger Navigation
     -------------------------------------------------------------------------- */
  function initMobileNav() {
    if (!navToggle || !primaryNav) return;

    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  function setupScrollReveal() {
    if (!("IntersectionObserver" in window)) return;

    revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
  }

  function observeRevealElements(root) {
    const cards = (root || document).querySelectorAll(".reveal-card");
    if (!cards.length) return;

    if (!revealObserver) {
      cards.forEach(function (card) {
        card.classList.add("is-visible");
      });
      return;
    }

    cards.forEach(function (card) {
      revealObserver.observe(card);
    });
  }

  /* --------------------------------------------------------------------------
     3. SVG Icon Helpers for Myth / Fact / Chevron Badges
     -------------------------------------------------------------------------- */
  function createSvgIcon(pathD) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", pathD);
    svg.appendChild(path);
    return svg;
  }

  /* --------------------------------------------------------------------------
     4. Render Myth vs. Fact Cards + Expandable Medical Tip
     -------------------------------------------------------------------------- */
  function buildMythFactCard(item, index) {
    const card = document.createElement("article");
    card.className = "myth-fact-card reveal-card";

    /* Meta Header */
    const metaRow = document.createElement("div");
    metaRow.className = "myth-card-meta";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category-tag";
    categoryBadge.textContent = item.category;

    const cardNum = document.createElement("span");
    cardNum.className = "card-number";
    cardNum.textContent = "#" + String(index + 1).padStart(2, "0");

    metaRow.appendChild(categoryBadge);
    metaRow.appendChild(cardNum);

    /* MYTH Block */
    const mythBlock = document.createElement("div");
    mythBlock.className = "myth-block";

    const mythBadge = document.createElement("span");
    mythBadge.className = "statement-badge badge-myth";
    mythBadge.appendChild(createSvgIcon("M18 6L6 18M6 6l12 12"));
    const mythBadgeLabel = document.createElement("span");
    mythBadgeLabel.textContent = "Myth";
    mythBadge.appendChild(mythBadgeLabel);

    const mythText = document.createElement("p");
    mythText.className = "myth-text";
    mythText.textContent = item.myth;

    mythBlock.appendChild(mythBadge);
    mythBlock.appendChild(mythText);

    /* FACT Block */
    const factBlock = document.createElement("div");
    factBlock.className = "fact-block";

    const factBadge = document.createElement("span");
    factBadge.className = "statement-badge badge-fact";
    factBadge.appendChild(createSvgIcon("M20 6L9 17l-5-5"));
    const factBadgeLabel = document.createElement("span");
    factBadgeLabel.textContent = "Fact";
    factBadge.appendChild(factBadgeLabel);

    const factText = document.createElement("p");
    factText.className = "fact-text";
    factText.textContent = item.fact;

    factBlock.appendChild(factBadge);
    factBlock.appendChild(factText);

    /* Expandable "Learn More / Medical Tip" */
    const tipPanelId = "medical-tip-" + index;

    const tipToggle = document.createElement("button");
    tipToggle.type = "button";
    tipToggle.className = "tip-toggle-btn";
    tipToggle.setAttribute("aria-expanded", "false");
    tipToggle.setAttribute("aria-controls", tipPanelId);

    const toggleLabel = document.createElement("span");
    toggleLabel.textContent = "Learn More / Medical Tip";

    const chevron = createSvgIcon("M6 9l6 6 6-6");
    chevron.classList.add("tip-toggle-chevron");

    tipToggle.appendChild(toggleLabel);
    tipToggle.appendChild(chevron);

    const tipPanel = document.createElement("div");
    tipPanel.id = tipPanelId;
    tipPanel.className = "tip-panel";
    tipPanel.hidden = true;

    const tipHeading = document.createElement("span");
    tipHeading.className = "tip-panel-label";
    tipHeading.textContent = "Medical Tip";

    const tipBody = document.createElement("span");
    tipBody.textContent = item.quickTip;

    tipPanel.appendChild(tipHeading);
    tipPanel.appendChild(tipBody);

    tipToggle.addEventListener("click", function () {
      const expanded = tipToggle.getAttribute("aria-expanded") === "true";
      tipToggle.setAttribute("aria-expanded", String(!expanded));
      tipPanel.hidden = expanded;
    });

    card.appendChild(metaRow);
    card.appendChild(mythBlock);
    card.appendChild(factBlock);
    card.appendChild(tipToggle);
    card.appendChild(tipPanel);

    return card;
  }

  function renderMythsGrid(category) {
    if (!mythsGrid) return;

    const filtered =
      category === "All"
        ? MYTHS_AND_FACTS
        : MYTHS_AND_FACTS.filter(function (item) {
            return item.category === category;
          });

    mythsGrid.innerHTML = "";

    const fragment = document.createDocumentFragment();
    filtered.forEach(function (item, idx) {
      fragment.appendChild(buildMythFactCard(item, idx));
    });

    mythsGrid.appendChild(fragment);

    if (mythsCount) {
      mythsCount.textContent =
        "Showing " + filtered.length + " of " + MYTHS_AND_FACTS.length + " facts";
    }

    observeRevealElements(mythsGrid);
  }

  function initCategoryFilter() {
    if (!filterButtons.length) return;

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const chosen = button.dataset.category || "All";
        if (chosen === activeCategory) return;

        activeCategory = chosen;
        filterButtons.forEach(function (btn) {
          const isMatch = btn === button;
          btn.classList.toggle("is-active", isMatch);
          btn.setAttribute("aria-pressed", String(isMatch));
        });

        renderMythsGrid(activeCategory);
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Interactive "Test Your Knowledge" 5-Question Mini-Quiz
     -------------------------------------------------------------------------- */
  function renderQuizQuestion() {
    if (!quizBody || !quizSummary) return;

    const total = QUIZ_QUESTIONS.length;
    const current = QUIZ_QUESTIONS[currentQuestionIndex];
    hasAnsweredCurrent = false;

    quizBody.hidden = false;
    quizSummary.hidden = true;

    quizProgressText.textContent =
      "Question " + (currentQuestionIndex + 1) + " of " + total;
    quizScorePill.textContent = "Score: " + quizScore;
    quizProgressFill.style.width =
      Math.round(((currentQuestionIndex + 1) / total) * 100) + "%";

    quizQuestionText.textContent = "“" + current.statement + "”";

    [btnChooseMyth, btnChooseFact].forEach(function (btn) {
      btn.disabled = false;
      btn.classList.remove("is-correct-choice", "is-wrong-choice");
    });

    quizFeedback.hidden = true;
    quizFeedback.classList.remove("is-correct", "is-wrong");

    quizNextBtn.textContent =
      currentQuestionIndex === total - 1 ? "See Final Score" : "Next Question";
  }

  function handleQuizAnswer(selectedAnswer) {
    if (hasAnsweredCurrent) return;
    hasAnsweredCurrent = true;

    const current = QUIZ_QUESTIONS[currentQuestionIndex];
    const isCorrect = selectedAnswer === current.answer;

    if (isCorrect) {
      quizScore += 1;
    }

    quizScorePill.textContent = "Score: " + quizScore;

    [btnChooseMyth, btnChooseFact].forEach(function (btn) {
      btn.disabled = true;
      const btnAnswer = btn.dataset.answer;
      if (btnAnswer === current.answer) {
        btn.classList.add("is-correct-choice");
      } else if (btnAnswer === selectedAnswer && !isCorrect) {
        btn.classList.add("is-wrong-choice");
      }
    });

    quizFeedback.hidden = false;
    quizFeedback.classList.toggle("is-correct", isCorrect);
    quizFeedback.classList.toggle("is-wrong", !isCorrect);

    quizFeedbackStatus.textContent = isCorrect
      ? "Correct! This statement is a " + current.answer + "."
      : "Not quite — this statement is actually a " + current.answer + ".";
    quizFeedbackExplanation.textContent = current.explanation;
  }

  function showQuizSummary() {
    if (!quizBody || !quizSummary) return;

    const total = QUIZ_QUESTIONS.length;
    quizBody.hidden = true;
    quizSummary.hidden = false;

    quizSummaryScore.textContent =
      "You scored " + quizScore + " out of " + total;

    if (quizScore === total) {
      quizSummaryTitle.textContent = "Blood Donation Myth-Buster!";
      quizSummaryMessage.textContent =
        "Perfect score! Share these verified facts with friends and family across Islamabad & Rawalpindi to inspire more voluntary donors.";
    } else if (quizScore >= 3) {
      quizSummaryTitle.textContent = "Great Job!";
      quizSummaryMessage.textContent =
        "You already know most of the medical truths behind safe blood donation. Review the cards above to turn every myth into a conversation starter.";
    } else {
      quizSummaryTitle.textContent = "Good Effort — Keep Learning!";
      quizSummaryMessage.textContent =
        "Misconceptions about blood donation are very common. Explore the Myth vs. Fact cards above and try the quiz again!";
    }
  }

  function resetQuiz() {
    currentQuestionIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
  }

  function initQuiz() {
    if (!btnChooseMyth || !btnChooseFact || !quizNextBtn || !quizRetakeBtn) return;

    btnChooseMyth.addEventListener("click", function () {
      handleQuizAnswer("Myth");
    });

    btnChooseFact.addEventListener("click", function () {
      handleQuizAnswer("Fact");
    });

    quizNextBtn.addEventListener("click", function () {
      if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
        currentQuestionIndex += 1;
        renderQuizQuestion();
      } else {
        showQuizSummary();
      }
    });

    quizRetakeBtn.addEventListener("click", resetQuiz);

    renderQuizQuestion();
  }

  /* --------------------------------------------------------------------------
     Initialize Page
     -------------------------------------------------------------------------- */
  initMobileNav();
  setupScrollReveal();
  initCategoryFilter();
  renderMythsGrid(activeCategory);
  observeRevealElements(document);
  initQuiz();
})();
