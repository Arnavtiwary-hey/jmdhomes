// Smooth scroll for nav links and CTAs (only same-page anchors)
document.querySelectorAll('a[href^="#"], #cta-contact').forEach((el) => {
  el.addEventListener("click", (e) => {
    const targetId =
      el.getAttribute("href")?.replace("#", "") ||
      (el.id === "cta-view-properties" ? "properties" : "contact");
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Simple featured property filtering (top bar)
const filterType = document.getElementById("filter-type");
const filterBudget = document.getElementById("filter-budget");
const filterReset = document.getElementById("filter-reset");
const propertyCards = Array.from(
  document.querySelectorAll(".property-card")
);

function applyFilters() {
  const typeValue = filterType?.value || "all";
  const budgetValue = filterBudget?.value || "all";

  propertyCards.forEach((card) => {
    const cardType = card.getAttribute("data-type");
    const cardBudget = card.getAttribute("data-budget");

    const matchType = typeValue === "all" || cardType === typeValue;
    const matchBudget = budgetValue === "all" || cardBudget === budgetValue;

    if (matchType && matchBudget) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

filterType?.addEventListener("change", applyFilters);
filterBudget?.addEventListener("change", applyFilters);
filterReset?.addEventListener("click", () => {
  if (filterType) filterType.value = "all";
  if (filterBudget) filterBudget.value = "all";
  applyFilters();
});

// Advanced search filtering in "property-search" section
const searchForm = document.getElementById("search-form");
const searchLocation = document.getElementById("search-location");
const searchType = document.getElementById("search-type");
const searchBhk = document.getElementById("search-bhk");
const searchMin = document.getElementById("search-min");
const searchMax = document.getElementById("search-max");
const searchStatus = document.getElementById("search-status");
const searchCards = Array.from(
  document.querySelectorAll(".search-card")
);
const noResults = document.getElementById("no-results");

function applyAdvancedSearch(e) {
  if (e) e.preventDefault();
  const locValue = searchLocation?.value || "any";
  const typeValue = searchType?.value || "any";
  const bhkValue = searchBhk?.value || "any";
  const statusValue = searchStatus?.value || "any";
  const minBudget = searchMin?.value ? Number(searchMin.value) : 0;
  const maxBudget = searchMax?.value ? Number(searchMax.value) : 0;

  let visibleCount = 0;

  searchCards.forEach((card) => {
    const cardLoc = card.getAttribute("data-location") || "any";
    const cardType = card.getAttribute("data-type") || "any";
    const cardBhk = Number(card.getAttribute("data-bhk") || "0");
    const cardPrice = Number(card.getAttribute("data-price") || "0");
    const cardStatus = card.getAttribute("data-status") || "any";

    const matchLoc = locValue === "any" || cardLoc === locValue;
    const matchType = typeValue === "any" || cardType === typeValue;

    let matchBhk = true;
    if (bhkValue !== "any") {
      if (bhkValue === "4plus") {
        matchBhk = cardBhk >= 4;
      } else {
        matchBhk = cardBhk === Number(bhkValue);
      }
    }

    const matchMin = !minBudget || cardPrice >= minBudget;
    const matchMax = !maxBudget || cardPrice <= maxBudget;
    const matchStatus = statusValue === "any" || cardStatus === statusValue;

    if (matchLoc && matchType && matchBhk && matchMin && matchMax && matchStatus) {
      card.classList.remove("hidden");
      visibleCount += 1;
    } else {
      card.classList.add("hidden");
    }
  });

  if (noResults) {
    noResults.hidden = visibleCount !== 0;
  }
}

if (searchForm) {
  searchForm.addEventListener("submit", applyAdvancedSearch);
  // Run once so that "no results" state is correct on first load
  applyAdvancedSearch();
}

// Simple fake contact form submission
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

if (contactForm && formSuccess) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = false;
    contactForm.reset();
    setTimeout(() => {
      formSuccess.hidden = true;
    }, 4000);
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

