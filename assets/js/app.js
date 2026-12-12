document.addEventListener("DOMContentLoaded", () => {
  // Header Mobile Nav & Network Dropdown
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open");
    });
  }

  const networkBtn = document.getElementById("networkMenuBtn");
  const networkMenu = document.getElementById("networkMenu");
  if (networkBtn && networkMenu) {
    networkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = networkMenu.classList.toggle("open");
      networkBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      networkMenu.classList.remove("open");
      networkBtn.setAttribute("aria-expanded", "false");
    });
  }

  // Knowledge Base Search & Topic Filtering
  const kbSearchInput = document.getElementById("kbSearchInput");
  const topicPills = document.querySelectorAll("[data-topic]");
  const guideCards = document.querySelectorAll(".st-guide-card[data-search]");
  const kbVisibleCount = document.getElementById("kbVisibleCount");
  const kbEmptyState = document.getElementById("kbEmptyState");

  if (guideCards.length) {
    let activeTopic = "all";

    function filterGuides() {
      const q = (kbSearchInput ? kbSearchInput.value : "").trim().toLowerCase();
      let visible = 0;

      guideCards.forEach((card) => {
        const matchesTopic = activeTopic === "all" || card.dataset.topic === activeTopic;
        const matchesQuery = !q || card.dataset.search.includes(q);
        const show = matchesTopic && matchesQuery;
        card.classList.toggle("hidden", !show);
        if (show) visible++;
      });

      if (kbVisibleCount) kbVisibleCount.textContent = String(visible);
      if (kbEmptyState) kbEmptyState.classList.toggle("hidden", visible > 0);
    }

    topicPills.forEach((pill) => {
      if (pill.tagName !== "BUTTON") return;
      pill.addEventListener("click", () => {
        topicPills.forEach((p) => {
          if (p.tagName === "BUTTON") p.classList.remove("active");
        });
        pill.classList.add("active");
        activeTopic = pill.dataset.topic;
        filterGuides();
      });
    });

    if (kbSearchInput) {
      kbSearchInput.addEventListener("input", filterGuides);
    }
  }

  // Glossary Live Filter
  const glossarySearch = document.getElementById("glossarySearch");
  const glossaryEntries = document.querySelectorAll(".st-glossary-entry");
  if (glossarySearch && glossaryEntries.length) {
    glossarySearch.addEventListener("input", () => {
      const q = glossarySearch.value.trim().toLowerCase();
      glossaryEntries.forEach((entry) => {
        entry.classList.toggle("hidden", q && !entry.dataset.search.includes(q));
      });
    });
  }

  // Auto-generate Table of Contents for Playbook Articles
  const articleBody = document.getElementById("guideArticleBody");
  const guideToc = document.getElementById("guideToc");
  if (articleBody && guideToc) {
    const headings = articleBody.querySelectorAll("h2");
    headings.forEach((h2, idx) => {
      if (!h2.id) {
        h2.id = `section-${idx + 1}`;
      }
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${h2.id}`;
      a.textContent = h2.textContent;
      li.appendChild(a);
      guideToc.appendChild(li);
    });
  }
});
