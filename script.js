function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Initialize menu interactions
document.addEventListener("DOMContentLoaded", function() {
  // Close menu ketika link di klik
  const menuLinks = document.querySelectorAll(".menu-links a");
  menuLinks.forEach(link => {
    link.addEventListener("click", function() {
      const menu = document.querySelector(".menu-links");
      const icon = document.querySelector(".hamburger-icon");
      menu.classList.remove("open");
      icon.classList.remove("open");
    });
  });

  // Smooth scroll untuk links yang tersedia
  const allLinks = document.querySelectorAll("a[href^='#']");
  allLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      const href = this.getAttribute("href");
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ===== SCROLL ANIMATION WITH INTERSECTION OBSERVER =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const scrollObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Menambahkan class 'show' untuk trigger animasi
        entry.target.classList.add("show");
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add scroll-animation class dan observe elemen
  const animatableElements = [
    "section",
    ".details-container",
    "article",
    ".color-container",
    ".title",
    ".section__text",
    ".section__pic-container"
  ];

  animatableElements.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add("scroll-animation");
      scrollObserver.observe(el);
    });
  });

  // Add stagger delay untuk setiap elemen
  document.querySelectorAll(".scroll-animation").forEach((el, index) => {
    el.style.transitionDelay = `${index * 0.05}s`;
  });

  // Add ripple effect pada button clicks
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach(button => {
    button.addEventListener("click", function(e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// Close menu ketika klik di luar menu
document.addEventListener("click", function(event) {
  const menu = document.querySelector(".menu-links");
  const hamburgerNav = document.querySelector("#hamburger-nav");
  const hamburgerIcon = document.querySelector(".hamburger-icon");
  
  if (menu && hamburgerNav && hamburgerIcon) {
    if (!hamburgerNav.contains(event.target)) {
      menu.classList.remove("open");
      hamburgerIcon.classList.remove("open");
    }
  }
});

// Handle window resize untuk responsive
window.addEventListener("resize", function() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  
  if (window.innerWidth > 600) {
    if (menu) menu.classList.remove("open");
    if (icon) icon.classList.remove("open");
  }
});

