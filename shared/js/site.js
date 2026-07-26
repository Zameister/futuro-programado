/* ==========================================================================
   Script compartilhado: injeta header/footer, controla o menu mobile e
   ativa o efeito de revelação ao rolar. Carregado em todas as páginas.
   ========================================================================== */

(function () {
  "use strict";

  async function includePartial(selector, url) {
    const target = document.querySelector(selector);
    if (!target) return;

    const response = await fetch(url);
    target.innerHTML = await response.text();
  }

  function setActiveNavLink() {
    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      if (link.getAttribute("data-nav-link") === current) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initHeaderBehavior() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-main-nav]");
    if (!header || !toggle || !nav) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      document.body.classList.toggle("nav-is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initRevealOnScroll() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([
      includePartial("[data-include-header]", "shared/partials/header.html"),
      includePartial("[data-include-footer]", "shared/partials/footer.html"),
    ]);

    setActiveNavLink();
    initHeaderBehavior();
    initRevealOnScroll();

    document.dispatchEvent(new CustomEvent("partials:loaded"));
  });
})();
