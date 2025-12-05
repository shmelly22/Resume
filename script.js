// Smooth scrolling and small interactions
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for internal nav links
  const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // "See More" scrolls to Projects
  const seeMoreBtn = document.getElementById("seeMoreBtn");
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", () => {
      const projects = document.getElementById("projects");
      if (projects) {
        projects.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // "Download" -> use print dialog (or swap for direct PDF link)
  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      // If you have an actual PDF, replace this with:
      // window.open("Samuel_Muroff_Resume.pdf", "_blank");
      window.print();
    });
  }

  // Footer year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
