const docRoot = document.documentElement;
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section-anchor");
const progressBar = document.getElementById("scroll-progress");

docRoot.classList.add("animations-ready");

function revealAllImmediately() {
  revealItems.forEach((item) => item.classList.add("visible"));
}

function initRevealAnimations() {
  if (!("IntersectionObserver" in window)) {
    revealAllImmediately();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.13,
      rootMargin: "0px 0px -7% 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));

  // Fallback to avoid hidden sections on very small/fast renders.
  setTimeout(revealAllImmediately, 2400);
}

function initActiveNav() {
  if (!("IntersectionObserver" in window) || !sections.length) {
    return;
  }

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const id = entry.target.id;
        navLinks.forEach((link) => {
          const href = link.getAttribute("href") || "";
          link.classList.toggle("active", href === `#${id}`);
        });
      });
    },
    {
      threshold: 0,
      rootMargin: "-45% 0px -45% 0px"
    }
  );

  sections.forEach((section) => navObserver.observe(section));
}

function initScrollProgress() {
  if (!progressBar) {
    return;
  }

  function updateProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

initRevealAnimations();
initActiveNav();
initScrollProgress();
