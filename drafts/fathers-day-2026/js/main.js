/* ==========================================================================
   manabkk — Main JavaScript
   ========================================================================== */

(function () {
  "use strict";

  // --- Current year in footer ---
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --- Mobile navigation toggle ---
  const navToggle = document.getElementById("nav-toggle");
  const navList = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- Active nav link on scroll (IntersectionObserver) ---
  const sections = document.querySelectorAll("section[id]");
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -60% 0px",
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // --- Portfolio filter ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter items
      portfolioItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // --- Contact form submission ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      // Simple client-side confirmation (replace with real endpoint as needed)
      const name = data.name || "";
      alert("ขอบคุณค่ะ " + name + " เราได้รับข้อความของคุณแล้ว จะติดต่อกลับโดยเร็วที่สุด");

      contactForm.reset();
    });
  }

  // --- Reveal animation on scroll (optional fade-in) ---
  const revealEls = document.querySelectorAll(
    ".service-card, .portfolio-item, .testimonial-card, .about-feature"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    revealObserver.observe(el);
  });

  // --- Thai weekly date range formatter ---
  // แปลงวันที่เป็นช่วงสัปดาห์แบบ "จันทร์ที่ D/M ถึงอาทิตย์ที่ D/M"
  // ตัวอย่าง: formatWeekRangeTH(new Date('2026-11-16')) -> "จันทร์ที่ 16/11 ถึงอาทิตย์ที่ 22/11"
  function mondayOfWeek(date = new Date()) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    const day = d.getDay(); // 0=อาทิตย์, 1=จันทร์, ...
    const offset = (day + 6) % 7; // วันที่ต้องย้อนกลับเพื่อหาวันจันทร์
    d.setDate(d.getDate() - offset);
    return d;
  }

  function formatWeekRangeTH(inputDate) {
    const monday = mondayOfWeek(inputDate);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    return `จันทร์ที่${monday.getDate()} - อาทิตย์ที่ ${sunday.getDate()}/${sunday.getMonth() + 1}`;
  }

  // เผยฟังก์ชันให้เรียกใช้จากนอก IIFE ได้
  window.formatWeekRangeTH = formatWeekRangeTH;
  window.mondayOfWeek = mondayOfWeek;
})();
