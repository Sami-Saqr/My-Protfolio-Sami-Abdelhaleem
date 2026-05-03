const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const reveals = document.querySelectorAll(".reveal");
const yearEl = document.querySelector("#year");
const typingEl = document.querySelector("#typing-text");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const themeToggle = document.querySelector("#theme-toggle");
const backToTopBtn = document.querySelector("#back-to-top");

const THEME_KEY = "portfolio-theme";
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (!themeToggle) return;
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

const storedTheme = localStorage.getItem(THEME_KEY);
const initialTheme = storedTheme || (prefersDarkScheme.matches ? "dark" : "light");
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

window.addEventListener("scroll", () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 16);
  if (backToTopBtn) {
    backToTopBtn.classList.toggle("show", window.scrollY > 360);
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((el) => {
  const delay = el.getAttribute("data-delay");
  if (delay) {
    el.style.setProperty("--delay", delay);
  }
  observer.observe(el);
});

const typingWords = ["Flutter Developer", "Mobile App Engineer", "UI-Focused Builder"];
let currentWord = 0;
let currentLetter = 0;
let deleting = false;

function runTypingLoop() {
  if (!typingEl) return;
  const word = typingWords[currentWord];
  const speed = deleting ? 60 : 95;

  if (!deleting) {
    typingEl.textContent = word.slice(0, currentLetter + 1);
    currentLetter += 1;

    if (currentLetter === word.length) {
      deleting = true;
      setTimeout(runTypingLoop, 1150);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, currentLetter - 1);
    currentLetter -= 1;

    if (currentLetter === 0) {
      deleting = false;
      currentWord = (currentWord + 1) % typingWords.length;
    }
  }

  setTimeout(runTypingLoop, speed);
}

runTypingLoop();

const prefersCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
if (!prefersCoarsePointer) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ringX = pointerX;
  let ringY = pointerY;

  const movePointer = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (dot) {
      dot.style.left = `${pointerX}px`;
      dot.style.top = `${pointerY}px`;
    }
  };

  const animateRing = () => {
    ringX += (pointerX - ringX) * 0.18;
    ringY += (pointerY - ringY) * 0.18;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  };

  window.addEventListener("mousemove", movePointer);
  animateRing();

  document.querySelectorAll(".interactive, a, button, input, textarea").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

const lightboxItems = document.querySelectorAll("[data-lightbox]");
lightboxItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = item.getAttribute("src") || "";
    lightboxImage.alt = item.getAttribute("alt") || "";
    lightboxCaption.textContent = item.getAttribute("data-lightbox") || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = contactForm.querySelector("button[type='submit']");
    if (!button) return;
    const previous = button.textContent;
    button.textContent = "Message Sent";
    button.setAttribute("disabled", "true");
    setTimeout(() => {
      button.textContent = previous;
      button.removeAttribute("disabled");
      contactForm.reset();
    }, 1400);
  });
}
