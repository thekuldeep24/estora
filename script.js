/* ==========================================================================
   ESTORA — Interactive Portfolio, Liquid Glass UI & Smooth Micro-Interactions
   Vanilla ES6 JavaScript (zero external dependencies)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Curated Architectural Portfolio Data
     ------------------------------------------------------------------------ */
  const PROPERTIES = [
    {
      id: "villa-solis",
      name: "Villa Solis",
      location: "Montecito, California",
      locationKey: "Montecito",
      type: "villa",
      typeLabel: "Luxury Villa",
      price: 12800000,
      priceFormatted: "$12,800,000",
      beds: 5,
      baths: 6,
      area: "6,400 sq ft",
      image: "assets/prop-villa-solis.jpg",
      imageAlt: "Villa Solis limestone Mediterranean minimalist villa with infinity pool in Montecito",
      inquiryValue: "Villa Solis — Montecito",
      description:
        "Carved from warm sand-toned limestone above the Montecito foothills, Villa Solis frames Pacific light through deep cantilevered loggias, tranquil water planes, and century-old olive groves.",
      highlights: [
        "75-ft Heated Infinity Pool",
        "Honed Roman Travertine",
        "Private Olive Orchard",
        "Acoustic Wellness Pavilion"
      ]
    },
    {
      id: "aura-penthouse",
      name: "The Aura Penthouse",
      location: "Tribeca, New York",
      locationKey: "New York",
      type: "apartment",
      typeLabel: "Sky Apartment",
      price: 9450000,
      priceFormatted: "$9,450,000",
      beds: 4,
      baths: 4.5,
      area: "4,850 sq ft",
      image: "assets/prop-penthouse-aura.jpg",
      imageAlt: "The Aura Penthouse double-height living room overlooking golden twilight Manhattan skyline",
      inquiryValue: "The Aura Penthouse — New York",
      description:
        "Occupying the crowning double-height floor of a discreet Tribeca landmark, The Aura Penthouse pairs 22-foot acoustic glass walls with pale smoked oak and a wraparound twilight terrace.",
      highlights: [
        "Private Keyed Elevator",
        "22-ft Double-Height Salon",
        "Wraparound Sky Terrace",
        "Custom Limestone Kitchen"
      ]
    },
    {
      id: "casa-serena",
      name: "Casa Serena",
      location: "Lake Como, Italy",
      locationKey: "Lake Como",
      type: "villa",
      typeLabel: "Luxury Villa",
      price: 7900000,
      priceFormatted: "$7,900,000",
      beds: 4,
      baths: 5,
      area: "5,200 sq ft",
      image: "assets/prop-casa-serena.jpg",
      imageAlt: "Casa Serena tranquil lakeside travertine and glass sanctuary at Lake Como",
      inquiryValue: "Casa Serena — Lake Como",
      description:
        "Positioned quietly along a sheltered inlet of Lake Como, Casa Serena dissolves the boundary between honed travertine interiors and still alpine waters with frameless sliding glass facades.",
      highlights: [
        "Private Boat Dock",
        "Frameless Lakefront Glass",
        "Cedar Thermal Spa",
        "Landscaped Cypress Gardens"
      ]
    },
    {
      id: "pavilion-nord",
      name: "Pavilion Nord",
      location: "Beverly Hills, California",
      locationKey: "Beverly Hills",
      type: "modern",
      typeLabel: "Modern Home",
      price: 14200000,
      priceFormatted: "$14,200,000",
      beds: 6,
      baths: 7,
      area: "7,900 sq ft",
      image: "assets/prop-pavilion-nord.jpg",
      imageAlt: "Pavilion Nord sculptural cantilevered concrete and limestone modern residence in Beverly Hills",
      inquiryValue: "Pavilion Nord — Beverly Hills",
      description:
        "A sculptural study in cantilevered architectural concrete and pale limestone, Pavilion Nord centers around a mirror-like courtyard reflecting pool that brings quiet serenity into every room.",
      highlights: [
        "Mirror Reflecting Courtyard",
        "Private Screening Room",
        "Museum-Grade Lighting",
        "Six-Car Gallery Garage"
      ]
    },
    {
      id: "atelier-residence",
      name: "The Atelier Residence",
      location: "Chelsea, London",
      locationKey: "London",
      type: "apartment",
      typeLabel: "Sky Apartment",
      price: 4650000,
      priceFormatted: "$4,650,000",
      beds: 3,
      baths: 3,
      area: "3,100 sq ft",
      image: "assets/prop-atelier-loft.jpg",
      imageAlt: "The Atelier Residence sunlit European apartment with tall arched windows and limestone hearth",
      inquiryValue: "The Atelier Residence — London",
      description:
        "Set behind tall bronze-framed arched windows in the heart of Chelsea, The Atelier Residence blends hand-troweled limewash plaster, pale oak joinery, and quiet gallery proportions.",
      highlights: [
        "South-Facing Arched Windows",
        "Carved Limestone Hearth",
        "24-Hour Private Concierge",
        "Bespoke Oak Millwork"
      ]
    },
    {
      id: "cliffside-haven",
      name: "Cliffside Haven",
      location: "Big Sur, California",
      locationKey: "Big Sur",
      type: "modern",
      typeLabel: "Modern Home",
      price: 11500000,
      priceFormatted: "$11,500,000",
      beds: 4,
      baths: 5,
      area: "5,600 sq ft",
      image: "assets/prop-cliffside-haven.jpg",
      imageAlt: "Cliffside Haven coastal limestone and glass pavilion cantilevered over Big Sur cliffs",
      inquiryValue: "Cliffside Haven — Big Sur",
      description:
        "Anchored gracefully to the Big Sur coastline, Cliffside Haven pairs monolithic pale stone terraces and a sunken fire lounge with unobstructed 270-degree views of the Pacific horizon.",
      highlights: [
        "270° Ocean Horizon Views",
        "Sunken Travertine Lounge",
        "Off-Grid Solar Architecture",
        "Private Coastal Trail"
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    location: "all",
    type: "all",
    budget: "all",
    savedIds: loadSavedIds(),
    activePropertyId: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link, .mobile-menu-cta"));

  const heroSearchForm = document.getElementById("hero-search-form");
  const searchLocation = document.getElementById("search-location");
  const searchType = document.getElementById("search-type");
  const searchBudget = document.getElementById("search-budget");

  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const activeFiltersBar = document.getElementById("active-filters-bar");
  const activeFiltersText = document.getElementById("active-filters-text");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const propertiesGrid = document.getElementById("properties-grid");
  const propertiesEmpty = document.getElementById("properties-empty");

  const jumpFilterTriggers = Array.from(document.querySelectorAll("[data-jump-filter]"));

  const contactForm = document.getElementById("contact-form");
  const contactName = document.getElementById("contact-name");
  const contactEmail = document.getElementById("contact-email");
  const contactInterest = document.getElementById("contact-interest");
  const contactMessage = document.getElementById("contact-message");
  const formFeedback = document.getElementById("form-feedback");

  const propertyModal = document.getElementById("property-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalType = document.getElementById("modal-type");
  const modalLocation = document.getElementById("modal-location");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalDescription = document.getElementById("modal-description");
  const modalSpecs = document.getElementById("modal-specs");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem("estora_saved_properties");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      window.localStorage.setItem(
        "estora_saved_properties",
        JSON.stringify(Array.from(state.savedIds))
      );
    } catch {
      // Ignore storage failures in private browsing contexts
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  function matchesBudget(price, budgetKey) {
    if (budgetKey === "all") return true;
    if (budgetKey === "under-6") return price < 6000000;
    if (budgetKey === "6-10") return price >= 6000000 && price <= 10000000;
    if (budgetKey === "over-10") return price > 10000000;
    return true;
  }

  function formatBudgetLabel(budgetKey) {
    switch (budgetKey) {
      case "under-6":
        return "Under $6M";
      case "6-10":
        return "$6M – $10M";
      case "over-10":
        return "$10M+";
      default:
        return "";
    }
  }

  function formatTypeLabel(typeKey) {
    switch (typeKey) {
      case "villa":
        return "Luxury Villas";
      case "apartment":
        return "Sky Apartments";
      case "modern":
        return "Modern Homes";
      default:
        return "";
    }
  }

  /* ------------------------------------------------------------------------
     Render Filtered Properties
     ------------------------------------------------------------------------ */
  function getFilteredProperties() {
    return PROPERTIES.filter((prop) => {
      const locationOk = state.location === "all" || prop.locationKey === state.location;
      const typeOk = state.type === "all" || prop.type === state.type;
      const budgetOk = matchesBudget(prop.price, state.budget);
      return locationOk && typeOk && budgetOk;
    });
  }

  function syncFilterUI() {
    filterPills.forEach((pill) => {
      const active = pill.dataset.filter === state.type;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });

    if (searchLocation) searchLocation.value = state.location;
    if (searchType) searchType.value = state.type;
    if (searchBudget) searchBudget.value = state.budget;

    const activeParts = [];
    if (state.location !== "all") activeParts.push(state.location);
    if (state.type !== "all") activeParts.push(formatTypeLabel(state.type));
    if (state.budget !== "all") activeParts.push(formatBudgetLabel(state.budget));

    const filtered = getFilteredProperties();
    if (activeFiltersBar && activeFiltersText) {
      if (activeParts.length > 0) {
        const countWord = filtered.length === 1 ? "residence" : "residences";
        activeFiltersText.textContent = `Showing ${filtered.length} ${countWord} for ${activeParts.join(" · ")}`;
        activeFiltersBar.hidden = false;
      } else {
        activeFiltersBar.hidden = true;
      }
    }
  }

  function createPropertyCard(prop, index) {
    const isSaved = state.savedIds.has(prop.id);
    const article = document.createElement("article");
    article.className = "property-card reveal";
    article.tabIndex = 0;
    article.setAttribute("role", "button");
    article.setAttribute("aria-label", `Inspect ${prop.name} in ${prop.location}, ${prop.priceFormatted}`);
    article.style.transitionDelay = `${Math.min(index * 65, 260)}ms`;

    article.innerHTML = `
      <div class="property-media">
        <img
          src="${prop.image}"
          alt="${prop.imageAlt}"
          class="property-image"
          loading="lazy"
        />
        <div class="property-media-top">
          <span class="property-type-badge">${prop.typeLabel}</span>
          <button
            type="button"
            class="glass-icon-btn save-btn ${isSaved ? "is-saved" : ""}"
            data-save-id="${prop.id}"
            aria-label="${isSaved ? "Remove" : "Save"} ${prop.name}"
            aria-pressed="${isSaved}"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="property-glass-bar">
          <span class="property-price">${prop.priceFormatted}</span>
          <div class="property-quick-specs" aria-label="${prop.beds} bedrooms, ${prop.baths} bathrooms">
            <span>${prop.beds} Beds</span>
            <span class="spec-sep" aria-hidden="true"></span>
            <span>${prop.baths} Baths</span>
          </div>
        </div>
      </div>

      <div class="property-body">
        <div>
          <p class="property-location">${prop.location}</p>
          <h3 class="property-name">${prop.name}</h3>
        </div>
        <span class="property-arrow" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </div>
    `;

    // Card open modal handler (ignoring clicks on the favorite button)
    article.addEventListener("click", (event) => {
      if (event.target.closest(".save-btn")) return;
      openPropertyModal(prop.id);
    });

    article.addEventListener("keydown", (event) => {
      if (event.target.closest(".save-btn")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPropertyModal(prop.id);
      }
    });

    // Save/favorite button handler
    const saveBtn = article.querySelector(".save-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleSavedProperty(prop, saveBtn);
      });
    }

    return article;
  }

  function toggleSavedProperty(prop, button) {
    if (state.savedIds.has(prop.id)) {
      state.savedIds.delete(prop.id);
      button.classList.remove("is-saved");
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", `Save ${prop.name}`);
      showToast(`Removed ${prop.name} from saved residences`);
    } else {
      state.savedIds.add(prop.id);
      button.classList.add("is-saved");
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Remove ${prop.name}`);
      showToast(`Saved ${prop.name} to your shortlist`);
    }
    persistSavedIds();
  }

  function renderProperties() {
    if (!propertiesGrid || !propertiesEmpty) return;

    const filtered = getFilteredProperties();
    propertiesGrid.innerHTML = "";

    if (filtered.length === 0) {
      propertiesEmpty.hidden = false;
    } else {
      propertiesEmpty.hidden = true;
      const fragment = document.createDocumentFragment();
      filtered.forEach((prop, idx) => {
        fragment.appendChild(createPropertyCard(prop, idx));
      });
      propertiesGrid.appendChild(fragment);
      observeRevealElements(propertiesGrid.querySelectorAll(".reveal"));
    }

    syncFilterUI();
  }

  function resetAllFilters() {
    state.location = "all";
    state.type = "all";
    state.budget = "all";
    renderProperties();
  }

  /* ------------------------------------------------------------------------
     Property Detail Modal
     ------------------------------------------------------------------------ */
  function openPropertyModal(propertyId) {
    const prop = PROPERTIES.find((item) => item.id === propertyId);
    if (!prop || !propertyModal) return;

    state.activePropertyId = prop.id;
    modalImage.src = prop.image;
    modalImage.alt = prop.imageAlt;
    modalType.textContent = prop.typeLabel;
    modalLocation.textContent = prop.location;
    modalTitle.textContent = prop.name;
    modalPrice.textContent = prop.priceFormatted;
    modalDescription.textContent = prop.description;

    modalSpecs.innerHTML = `
      <div class="modal-spec-item">
        <span class="modal-spec-value">${prop.beds}</span>
        <span class="modal-spec-label">Bedrooms</span>
      </div>
      <div class="modal-spec-item">
        <span class="modal-spec-value">${prop.baths}</span>
        <span class="modal-spec-label">Bathrooms</span>
      </div>
      <div class="modal-spec-item">
        <span class="modal-spec-value">${prop.area}</span>
        <span class="modal-spec-label">Living Area</span>
      </div>
    `;

    modalHighlights.innerHTML = prop.highlights
      .map((item) => `<span class="highlight-chip">${item}</span>`)
      .join("");

    propertyModal.hidden = false;
    document.body.classList.add("no-scroll");
    if (modalClose) modalClose.focus();
  }

  function closePropertyModal() {
    if (!propertyModal || propertyModal.hidden) return;
    propertyModal.hidden = true;
    state.activePropertyId = null;
    if (!mobileMenu || !mobileMenu.classList.contains("is-open")) {
      document.body.classList.remove("no-scroll");
    }
  }

  if (modalClose) modalClose.addEventListener("click", closePropertyModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closePropertyModal);

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      const prop = PROPERTIES.find((item) => item.id === state.activePropertyId);
      closePropertyModal();
      if (prop && contactInterest) {
        contactInterest.value = prop.inquiryValue;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(() => {
        if (contactName) contactName.focus({ preventScroll: true });
      }, 650);
    });
  }

  /* ------------------------------------------------------------------------
     Navbar Scroll State & Active Section Spy
     ------------------------------------------------------------------------ */
  function updateHeaderOnScroll() {
    if (!header) return;
    const scrolled = window.scrollY > 56;
    header.classList.toggle("is-scrolled", scrolled);
  }

  function setupScrollSpy() {
    const sections = ["home", "properties", "about", "team", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === activeId);
          });
        });
      },
      {
        rootMargin: "-38% 0px -48% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    if (!propertyModal || propertyModal.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu && mobileMenu.classList.contains("is-open");
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuClose) mobileMenuClose.addEventListener("click", closeMobileMenu);

  if (mobileMenu) {
    mobileMenu.addEventListener("click", (event) => {
      if (event.target === mobileMenu) closeMobileMenu();
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ------------------------------------------------------------------------
     Global Keyboard Handling (Escape)
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (propertyModal && !propertyModal.hidden) {
      closePropertyModal();
    } else if (mobileMenu && mobileMenu.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Search & Filter Event Listeners
     ------------------------------------------------------------------------ */
  if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.location = searchLocation ? searchLocation.value : "all";
      state.type = searchType ? searchType.value : "all";
      state.budget = searchBudget ? searchBudget.value : "all";
      renderProperties();

      const target = document.getElementById("properties");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Subtle Apple Liquid Glass pointer reflection on the search dock
    heroSearchForm.addEventListener("pointermove", (event) => {
      const rect = heroSearchForm.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      heroSearchForm.style.setProperty("--mx", `${x.toFixed(1)}%`);
      heroSearchForm.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.type = pill.dataset.filter || "all";
      renderProperties();
    });
  });

  jumpFilterTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const filter = trigger.dataset.jumpFilter;
      if (!filter) return;
      event.preventDefault();
      state.location = "all";
      state.budget = "all";
      state.type = filter;
      renderProperties();

      const target = document.getElementById("properties");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  if (contactForm) {
    const inputs = [contactName, contactEmail, contactMessage].filter(Boolean);

    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        input.classList.remove("is-invalid");
        if (formFeedback && formFeedback.classList.contains("is-error")) {
          formFeedback.textContent = "";
          formFeedback.className = "form-feedback";
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = contactName ? contactName.value.trim() : "";
      const emailVal = contactEmail ? contactEmail.value.trim() : "";
      const messageVal = contactMessage ? contactMessage.value.trim() : "";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let valid = true;

      if (nameVal.length < 2) {
        contactName.classList.add("is-invalid");
        valid = false;
      }
      if (!emailPattern.test(emailVal)) {
        contactEmail.classList.add("is-invalid");
        valid = false;
      }
      if (messageVal.length < 8) {
        contactMessage.classList.add("is-invalid");
        valid = false;
      }

      if (!valid) {
        if (formFeedback) {
          formFeedback.textContent = "Please complete your name, valid email, and inquiry details.";
          formFeedback.className = "form-feedback is-error";
        }
        return;
      }

      const selectedInterest = contactInterest ? contactInterest.value : "your inquiry";
      if (formFeedback) {
        formFeedback.textContent = `Thank you, ${nameVal}. An ESTORA advisor will respond privately regarding ${selectedInterest}.`;
        formFeedback.className = "form-feedback is-success";
      }

      showToast("Private inquiry received by ESTORA Advisory");
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function observeRevealElements(elements) {
    if (!elements || elements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: "0px 0px -60px 0px",
          threshold: 0.08
        }
      );
    }

    elements.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  function init() {
    renderProperties();
    updateHeaderOnScroll();
    setupScrollSpy();
    observeRevealElements(document.querySelectorAll(".reveal"));
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
    // Failsafe: if anything is still hidden after 2.5s, show it
    window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }, 2500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
