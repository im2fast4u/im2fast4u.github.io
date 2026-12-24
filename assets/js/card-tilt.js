/* ==========================================
   PREM MEHTA — FLUID 3D CARD TILT
   Version 2.0
   ========================================== */

(function () {

  "use strict";

  function initializeCardTilt() {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (reducedMotion.matches || !finePointer.matches) {
      return;
    }

    /* CONFIGURATION */

    const MAX_ROTATION = 12;
    const HOVER_SCALE = 1.035;
    const PERSPECTIVE = 900;

    const SPRING = 180;
    const DAMPING = 24;

    /* CARD DETECTION */

    const selectors = [
      ".topic-card",
      ".prem-learning-card",
      ".learning-card",
      ".project-card",
      ".achievement-card",
      ".physics-card",
      ".article-card",
      ".prem-about-card",
      ".book-card",
      ".featured-card",
      ".tilt-card"
    ];

    const cards = Array.from(
      document.querySelectorAll(selectors.join(","))
    );

    if (!cards.length) return;

    /* STYLING */

    const style = document.createElement("style");

    style.textContent = `

      .prem-tilt-card {
        position: relative;
        isolation: isolate;
        transform-origin: center;
      }

      .prem-tilt-card.prem-tilt-active {

        transform:
          perspective(${PERSPECTIVE}px)
          rotateX(var(--prem-tilt-x, 0deg))
          rotateY(var(--prem-tilt-y, 0deg))
          scale(var(--prem-tilt-scale, 1))
          !important;

        transition:
          box-shadow 0.35s ease,
          border-color 0.35s ease,
          opacity 0.8s ease,
          translate 0.8s ease;

        will-change: transform;
        z-index: 2;
      }

      .prem-tilt-card.prem-tilt-hover {

        border-color: #ff006e;

        box-shadow:
          0 12px 30px rgba(255, 0, 110, 0.12);
      }

      .prem-tilt-light {

        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        z-index: 1;

        background: radial-gradient(
          circle at
          var(--prem-light-x, 50%)
          var(--prem-light-y, 50%),
          rgba(255, 0, 110, 0.10),
          transparent 70%
        );

        opacity: 0;
        transition: opacity 0.35s ease;
      }

      .prem-tilt-hover > .prem-tilt-light {
        opacity: 1;
      }

      html[data-site-theme="light"]
      .prem-tilt-light {

        background: radial-gradient(
          circle at
          var(--prem-light-x, 50%)
          var(--prem-light-y, 50%),
          rgba(192, 0, 85, 0.10),
          transparent 70%
        );
      }

      @media (prefers-reduced-motion: reduce),
             (pointer: coarse),
             print {

        .prem-tilt-card.prem-tilt-active {
          transform: none !important;
        }

        .prem-tilt-light {
          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    /* INITIALIZE CARDS */

    cards.forEach(function (card) {

      if (card.classList.contains("prem-tilt-card")) {
        return;
      }

      card.classList.add("prem-tilt-card");

      const light = document.createElement("span");

      light.className = "prem-tilt-light";
      light.setAttribute("aria-hidden", "true");

      card.appendChild(light);

      let bounds = null;
      let hovering = false;
      let frame = null;
      let lastTime = null;

      const state = {
        x: 0,
        y: 0,
        scale: 1,
        lightX: 50,
        lightY: 50
      };

      const target = {
        x: 0,
        y: 0,
        scale: 1,
        lightX: 50,
        lightY: 50
      };

      const velocity = {
        x: 0,
        y: 0,
        scale: 0,
        lightX: 0,
        lightY: 0
      };

      const properties = Object.keys(state);

      function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
      }

      /* SPRING PHYSICS */

      function animate(time) {

        const elapsed = lastTime === null
          ? 1 / 60
          : Math.min((time - lastTime) / 1000, 0.05);

        lastTime = time;

        const steps = Math.max(
          1, Math.ceil(elapsed / (1 / 120))
        );

        const dt = elapsed / steps;

        for (let i = 0; i < steps; i++) {

          properties.forEach(function (key) {

            const displacement =
              target[key] - state[key];

            const acceleration =
              SPRING * displacement -
              DAMPING * velocity[key];

            velocity[key] += acceleration * dt;
            state[key] += velocity[key] * dt;
          });
        }

        let moving = false;

        properties.forEach(function (key) {

          const threshold = key === "scale"
            ? 0.0001
            : 0.01;

          if (
            Math.abs(target[key] - state[key]) >
              threshold ||
            Math.abs(velocity[key]) > threshold
          ) {
            moving = true;
          } else {
            state[key] = target[key];
            velocity[key] = 0;
          }
        });

        card.style.setProperty(
          "--prem-tilt-x", state.x + "deg"
        );

        card.style.setProperty(
          "--prem-tilt-y", state.y + "deg"
        );

        card.style.setProperty(
          "--prem-tilt-scale", state.scale
        );

        card.style.setProperty(
          "--prem-light-x", state.lightX + "%"
        );

        card.style.setProperty(
          "--prem-light-y", state.lightY + "%"
        );

        if (moving) {

          frame = requestAnimationFrame(animate);

        } else {

          frame = null;
          lastTime = null;

          if (!hovering) {
            card.classList.remove("prem-tilt-active");
          }
        }
      }

      function startAnimation() {

        if (frame === null) {

          lastTime = null;

          card.classList.add("prem-tilt-active");

          frame = requestAnimationFrame(animate);
        }
      }

      /* CURSOR TRACKING */

      function updateTarget(event) {

        if (!bounds) return;

        const x = clamp(
          (event.clientX - bounds.left) /
          bounds.width, 0, 1
        );

        const y = clamp(
          (event.clientY - bounds.top) /
          bounds.height, 0, 1
        );

        target.x = (0.5 - y) * MAX_ROTATION * 2;
        target.y = (x - 0.5) * MAX_ROTATION * 2;

        target.scale = HOVER_SCALE;

        target.lightX = x * 100;
        target.lightY = y * 100;

        startAnimation();
      }

      function resetCard() {

        hovering = false;
        bounds = null;

        card.classList.remove("prem-tilt-hover");

        target.x = 0;
        target.y = 0;
        target.scale = 1;

        target.lightX = 50;
        target.lightY = 50;

        if (card.classList.contains("prem-tilt-active")) {
          startAnimation();
        }
      }

      card.addEventListener("pointerenter", function (event) {

        if (
          event.pointerType === "touch" ||
          reducedMotion.matches ||
          !finePointer.matches ||
          card.matches(":focus-visible") ||
          card.classList.contains("prem-pending") ||
          document.documentElement.classList.contains(
            "prem-entrance-active"
          )
        ) return;

        bounds = card.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;

        hovering = true;

        card.classList.add("prem-tilt-hover");

        updateTarget(event);
      });

      card.addEventListener("pointermove", function (event) {

        if (
          reducedMotion.matches ||
          !finePointer.matches ||
          event.pointerType === "touch"
        ) {
          resetCard();
          return;
        }

        if (hovering) {
          updateTarget(event);
        }

      }, { passive: true });

      card.addEventListener("pointerleave", resetCard);
      card.addEventListener("pointercancel", resetCard);
      card.addEventListener("focusin", resetCard);

      window.addEventListener("blur", resetCard);
      window.addEventListener("resize", resetCard);

      window.addEventListener(
        "scroll", resetCard, { passive: true }
      );

    });
  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeCardTilt,
      { once: true }
    );

  } else {

    initializeCardTilt();
  }

})();
