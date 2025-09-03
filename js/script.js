/* INFO: Saya pakai Arrow Function ES6 */

// Function untuk smooth scrolling saat menekan navlink
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-item a, .mobile-nav-item a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    });
  });
});

// Function untuk Hamburger Menu
const hamburgerMenu = document.getElementById("hamburgerMenu");
const mobileNav = document.getElementById("mobileNav");

if (hamburgerMenu && mobileNav) {
  hamburgerMenu.addEventListener("click", function () {
    mobileNav.classList.toggle("active");
  });

  // Menutup mobile menu saat klik link
  const mobileNavLinks = mobileNav.querySelectorAll("a");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function () {
      mobileNav.classList.remove("active");
    });
  });

  // Menutup mobile menu saat klik di luar
  document.addEventListener("click", function (event) {
    if (
      !hamburgerMenu.contains(event.target) &&
      !mobileNav.contains(event.target)
    ) {
      mobileNav.classList.remove("active");
    }
  });
}

// Function untuk scroll to Top
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 2000) {
    scrollToTopBtn.style.display = "flex";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Function untuk FAQ Accordion
document.addEventListener("DOMContentLoaded", () => {
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.parentElement;
      item.classList.toggle("active");
    });
  });
});

// Function untuk scroll ke bagian tiket
const heroButton = document.querySelector(".hero-button");

if (heroButton) {
  heroButton.addEventListener("click", () => {
    const ticketSection = document.querySelector("#tickets");
    if (ticketSection) {
      ticketSection.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  });
}
