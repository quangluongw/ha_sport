// DOM Elements
const catalogsLink = document.getElementById("catalogsLink");
const megaMenu = document.getElementById("megaMenu");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.querySelector(".nav-menu");
const headerActions = document.querySelector(".header-actions");

// State variables
let megaMenuTimeout;
let mobileMenuOpen = false;

// Utility Functions
function safeQuerySelector(selector) {
  return document.querySelector(selector);
}

function safeQuerySelectorAll(selector) {
  return document.querySelectorAll(selector) || [];
}

// Mega Menu Functionality
function showMegaMenu() {
  if (!megaMenu) return;
  clearTimeout(megaMenuTimeout);
  megaMenu.classList.add("active");
}

function hideMegaMenu() {
  if (!megaMenu) return;
  megaMenuTimeout = setTimeout(() => {
    megaMenu.classList.remove("active");
  }, 300);
}

function keepMegaMenuOpen() {
  clearTimeout(megaMenuTimeout);
}

function initMegaMenu() {
  if (!catalogsLink || !megaMenu) return;

  catalogsLink.addEventListener("mouseenter", showMegaMenu);
  catalogsLink.addEventListener("mouseleave", hideMegaMenu);
  megaMenu.addEventListener("mouseenter", keepMegaMenuOpen);
  megaMenu.addEventListener("mouseleave", hideMegaMenu);

  // Click outside to close
  document.addEventListener("click", (e) => {
    if (!megaMenu.contains(e.target) && !catalogsLink.contains(e.target)) {
      megaMenu.classList.remove("active");
    }
  });
}

// Mobile Menu Functionality
function transformHamburger(toX) {
  if (!mobileMenuToggle) return;

  const spans = mobileMenuToggle.querySelectorAll("span");
  if (spans.length < 3) return;

  if (toX) {
    spans[0].style.transform = "rotate(45deg) translate(6px, 6px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
  } else {
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  }
}

function createMobileNavOverlay() {
  // Remove existing overlay
  const existingOverlay = document.getElementById("mobileNavOverlay");
  if (existingOverlay) {
    existingOverlay.remove();
  }

  const overlay = document.createElement("div");
  overlay.id = "mobileNavOverlay";
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #cdff9a;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 32px;
    transform: translateX(100%);
    transition: transform 240ms ease;
  `;

  // Close function
  function closeOverlay() {
    overlay.style.transform = "translateX(100%)";

    setTimeout(() => {
      if (overlay.parentElement) {
        overlay.remove();
      }
    }, 300);

    if (mobileMenuOpen) {
      toggleMobileMenu();
    }
  }

  // Close button
  const closeBtn = document.createElement("button");
  closeBtn.innerHTML = "✕";
  closeBtn.setAttribute("aria-label", "Close mobile menu");
  closeBtn.style.cssText = `
    position: absolute;
    top: 16px;
    right: 16px;
    background: transparent;
    border: none;
    font-size: 28px;
    cursor: pointer;
    color: #07272e;
    padding: 8px;
  `;
  closeBtn.addEventListener("click", closeOverlay);

  // Navigation items
  const navItems = ["HOME", "CATALOGS", "BLOG", "SHOP", "CONTACT US"];
  navItems.forEach((item) => {
    const navItem = document.createElement("a");
    navItem.href = "#";
    navItem.textContent = item;
    navItem.style.cssText = `
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 24px;
      color: #07272e;
      text-decoration: none;
      transition: opacity 0.2s;
    `;

    navItem.addEventListener("click", (e) => {
      e.preventDefault();
      console.log(`Navigating to ${item}`);
      closeOverlay();
    });

    overlay.appendChild(navItem);
  });

  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  // Animate in
  requestAnimationFrame(() => {
    overlay.style.transform = "translateX(0)";
  });

  // Close on overlay click
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });
}

function toggleMobileMenu() {
  if (!mobileMenuToggle) return;

  mobileMenuOpen = !mobileMenuOpen;

  if (mobileMenuOpen) {
    // Open mobile menu
    Object.assign(mobileMenuToggle.style, {
      position: "fixed",
      top: "16px",
      right: "16px",
      zIndex: "1001",
    });

    transformHamburger(true);
    createMobileNavOverlay();
    document.body.style.overflow = "hidden";
  } else {
    // Close mobile menu
    mobileMenuToggle.style.position = "static";
    transformHamburger(false);

    const overlay = document.getElementById("mobileNavOverlay");
    if (overlay) {
      overlay.remove();
    }

    document.body.style.overflow = "auto";
  }
}

function initMobileMenu() {
  if (!mobileMenuToggle) return;
  mobileMenuToggle.addEventListener("click", toggleMobileMenu);
}

// Menu Categories
function initMenuCategories() {
  const menuCategories = safeQuerySelectorAll(".menu-category");

  menuCategories.forEach((category) => {
    category.addEventListener("click", () => {
      // Remove active from all
      menuCategories.forEach((cat) => {
        cat.classList.remove("active");
        cat.style.backgroundColor = "white";
        cat.style.borderBottom = "1px solid #cdcdcd";
      });

      // Add active to clicked
      category.classList.add("active");
      category.style.backgroundColor = "#f3f3f3";
      category.style.borderBottom = "1px solid #f3f3f3";
    });
  });
}

// Product Items
function initProductItems() {
  const productItems = safeQuerySelectorAll(".product-item");

  productItems.forEach((item) => {
    item.addEventListener("click", () => {
      const productName = item.querySelector(".product-name");
      if (productName) {
        console.log(`Clicked on ${productName.textContent}`);
      }
    });
  });
}

// Navigation Arrows
function initNavigationArrows() {
  const navPrev = safeQuerySelector(".nav-prev");
  const navNext = safeQuerySelector(".nav-next");

  if (navPrev) {
    navPrev.addEventListener("click", () => {
      console.log("Previous slide");
    });
  }

  if (navNext) {
    navNext.addEventListener("click", () => {
      console.log("Next slide");
    });
  }
}

// CTA Button
function initCTAButton() {
  const ctaButton = safeQuerySelector(".cta-button");

  if (ctaButton) {
    ctaButton.addEventListener("click", () => {
      console.log("View More clicked");
    });
  }
}

// Social Icons
function initSocialIcons() {
  const socialIcons = safeQuerySelectorAll(".social-icon");

  socialIcons.forEach((icon) => {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Social icon clicked");
    });
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  const anchorLinks = safeQuerySelectorAll('a[href^="#"]');

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Responsive Handling
function handleResize() {
  if (window.innerWidth > 768) {
    // Desktop
    if (mobileMenuOpen) {
      toggleMobileMenu();
    }

    if (navMenu) navMenu.style.display = "block";
    if (headerActions) headerActions.style.display = "flex";
    if (mobileMenuToggle) mobileMenuToggle.style.display = "none";
  } else {
    // Mobile
    if (navMenu) navMenu.style.display = "none";
    if (headerActions) headerActions.style.display = "none";
    if (mobileMenuToggle) mobileMenuToggle.style.display = "flex";

    if (megaMenu) megaMenu.classList.remove("active");
  }
}

function initResponsiveHandling() {
  handleResize();
  window.addEventListener("resize", handleResize);
}

// Keyboard Navigation
function initKeyboardNavigation() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (mobileMenuOpen) {
        toggleMobileMenu();
      }
      if (megaMenu && megaMenu.classList.contains("active")) {
        megaMenu.classList.remove("active");
      }
    }
  });
}

// Page Load Animations
function initPageAnimations() {
  const animatedElements = [
    { selector: ".hero-subtitle", delay: 200 },
    { selector: ".hero-title", delay: 400 },
    { selector: ".cta-button", delay: 600 },
    { selector: ".hero-image", delay: 800 },
  ];

  // Set initial styles
  animatedElements.forEach(({ selector }) => {
    const element = safeQuerySelector(selector);
    if (element) {
      element.style.opacity = "0";
      element.style.transition = "all 0.6s ease";

      if (selector === ".hero-image") {
        element.style.transform = "translateX(50px)";
      } else {
        element.style.transform = "translateY(30px)";
      }
    }
  });

  // Animate on load
  window.addEventListener("load", () => {
    animatedElements.forEach(({ selector, delay }) => {
      const element = safeQuerySelector(selector);
      if (element) {
        setTimeout(() => {
          element.style.opacity = "1";
          element.style.transform =
            selector === ".hero-image" ? "translateX(0)" : "translateY(0)";
        }, delay);
      }
    });
  });
}

// Initialize Everything
function init() {
  initMegaMenu();
  initMobileMenu();
  initMenuCategories();
  initProductItems();
  initNavigationArrows();
  initCTAButton();
  initSocialIcons();
  initSmoothScrolling();
  initResponsiveHandling();
  initKeyboardNavigation();
  initPageAnimations();
}

// Start when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
