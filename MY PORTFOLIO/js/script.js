const root = document.documentElement;
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const dynamicRole = document.getElementById("dynamic-role");
const preloader = document.getElementById("preloader");
const backToTop = document.getElementById("back-to-top");
const toast = document.getElementById("toast");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const revealItems = document.querySelectorAll(".reveal");

root.classList.add("dark");

function showToast(message) {
  if (!toast) {
    return;
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function initTypingEffect() {
  if (!dynamicRole) {
    return;
  }

  const roles = [
    "Full Stack Developer",
    "Computer Engineering Student",
    "Problem Solver",
    "AI Project Builder"
  ];

  let roleIndex = 0;
  dynamicRole.textContent = roles[roleIndex];

  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    dynamicRole.textContent = roles[roleIndex];
  }, 1000);
}

function initParticles() {
  const particleHost = document.getElementById("particles");
  if (!particleHost) {
    return;
  }

  for (let i = 0; i < 14; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    const size = Math.floor(Math.random() * 10) + 6;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.floor(Math.random() * 95)}%`;
    particle.style.background = i % 2 === 0 ? "rgba(45,212,191,0.7)" : "rgba(14,165,233,0.6)";
    particle.style.animationDuration = `${Math.floor(Math.random() * 14) + 10}s`;
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particleHost.appendChild(particle);
  }
}

function hidePreloader() {
  if (!preloader) {
    return;
  }
  preloader.classList.add("hidden");
  setTimeout(() => preloader.remove(), 400);
}

function initForm() {
  if (!contactForm) {
    return;
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "Friend").trim();

    if (formStatus) {
      formStatus.textContent = `Thanks ${name}. Message prepared.`;
    }

    showToast("Message captured. Frontend-only form submitted.");
    contactForm.reset();
  });
}

function initBackToTop() {
  if (!backToTop) {
    return;
  }

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 420);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initMobileMenu() {
  // Toggle mobile menu visibility using hidden attribute
  menuBtn?.addEventListener("click", () => {
    if (mobileMenu) {
      if (mobileMenu.hasAttribute("hidden")) {
        mobileMenu.removeAttribute("hidden");
      } else {
        mobileMenu.setAttribute("hidden", "");
      }
    }
  });
  // Close menu when a link is clicked
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileMenu) {
        mobileMenu.setAttribute("hidden", "");
      }
    });
  });
}

function initYear() {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

function ensureContentVisible() {
  // Safety net: if reveal animations fail for any reason, keep all content visible.
  revealItems.forEach((item) => item.classList.add("visible"));
}

initMobileMenu();
initTypingEffect();
initParticles();
initForm();
initBackToTop();
initYear();

// Run immediate and delayed fallbacks so content never appears blank.
ensureContentVisible();
setTimeout(ensureContentVisible, 300);
setTimeout(ensureContentVisible, 1500);
setTimeout(hidePreloader, 900);

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(hidePreloader, 450);
  ensureContentVisible();
});

window.addEventListener("load", () => {
  setTimeout(hidePreloader, 120);
});
