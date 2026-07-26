/* ==========================================================================
   Interações exclusivas da home: palavra rotativa do título e
   fundo animado de partículas no hero.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initRotator() {
    const el = document.querySelector("[data-rotator]");
    if (!el) return;

    const words = [
      { text: "código", color: "var(--color-code)" },
      { text: "terra", color: "var(--color-garden)" },
      { text: "jogo", color: "var(--color-game)" },
      { text: "aprendizado", color: "var(--color-water)" },
    ];
    let index = 0;

    if (prefersReducedMotion) {
      el.textContent = words[0].text;
      el.style.color = words[0].color;
      return;
    }

    setInterval(() => {
      el.classList.add("is-leaving");

      setTimeout(() => {
        index = (index + 1) % words.length;
        el.textContent = words[index].text;
        el.style.color = words[index].color;
        el.classList.remove("is-leaving");
      }, 400);
    }, 2600);
  }

  function initHeroParticles() {
    const canvas = document.querySelector("[data-hero-canvas]");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    const colors = ["#b969ff", "#34d399", "#4da6ff", "#22d3ee"];
    let particles = [];
    let width, height, animationId;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      const count = Math.min(60, Math.floor((width * height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.7;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(step);
    }

    resize();
    step();

    window.addEventListener("resize", () => {
      cancelAnimationFrame(animationId);
      resize();
      step();
    });
  }

  function initStatCounters() {
    const items = document.querySelectorAll("[data-count-to]");
    if (!items.length) return;

    const animateCount = (el) => {
      const target = Number(el.getAttribute("data-count-to"));
      const suffix = el.getAttribute("data-count-suffix") || "";
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    items.forEach((item) => observer.observe(item));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initRotator();
    initHeroParticles();
    initStatCounters();
  });
})();
