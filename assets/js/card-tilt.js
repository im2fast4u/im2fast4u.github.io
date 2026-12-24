/* ==========================================
   PREM MEHTA — INTERACTIVE 3D CARD TILT
   Version 1.0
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

    /* ======================================
       CONFIGURATION
       ====================================== */

    const MAX_ROTATION = 12;
    const HOVER_SCALE = 1.04;
    const PERSPECTIVE = 800;

    /* ======================================
       CARD DETECTION
       ====================================== */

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

    /* ======================================
       CARD STYLING
       ====================================== */

    const style = document.createElement("style");

    style.textContent = `

      .prem-tilt-card {

        position: relative;
        isolation: isolate;

        transform-origin: center;

        transition:
          transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.3s ease,
          border-color 0.3s ease,
          opacity var(--prem-animation-duration, 0.8s)
            var(--prem-animation-easing, ease),
          translate var(--prem-animation-duration, 0.8s)
            var(--prem-animation-easing, ease);

      }

      .prem-tilt-card.prem-tilt-active {

        transform:
          perspective(${PERSPECTIVE}px)
          rotateX(var(--prem-tilt-x, 0deg))
          rotateY(var(--prem-tilt-y, 0deg))
          scale(${HOVER_SCALE}) !important;

        z-index: 2;

        border-color: #ff006e;

        box-shadow:
          0 15px 35px rgba(255, 0, 110, 0.18);

      }

      .prem-tilt-light {

        position: absolute;
        inset: 0;

        border-radius: inherit;

        background: radial-gradient(
          circle at
          var(--prem-light-x, 50%)
          var(--prem-light-y, 50%),
          rgba(255, 0, 110, 0.22),
          transparent 65%
        );

        pointer-events: none;

        opacity: 0;

        transition: opacity 0.3s ease;

        z-index: 1;

      }

      .prem-tilt-active > .prem-tilt-light {

        opacity: 1;

      }

      html[data-site-theme="light"]
      .prem-tilt-light {

        background: radial-gradient(
          circle at
          var(--prem-light-x, 50%)
          var(--prem-light-y, 50%),
          rgba(192, 0, 85, 0.22),
          transparent 65%
        );

      }

      html[data-site-theme="light"]
      .prem-tilt-card.prem-tilt-active {

        box-shadow:
          0 15px 35px rgba(192, 0, 85, 0.20);

      }

      .prem-tilt-card:focus-visible {

        transform: none !important;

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

    /* ======================================
       INITIALIZE INDIVIDUAL CARDS
       ====================================== */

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

      /* ====================================
         RESET CARD
         ==================================== */

      function resetCard() {

        card.classList.remove("prem-tilt-active");

        card.style.setProperty(
          "--prem-tilt-x", "0deg"
        );

        card.style.setProperty(
          "--prem-tilt-y", "0deg"
        );

        bounds = null;

      }

      /* ====================================
         CURSOR ENTERS CARD
         ==================================== */

      card.addEventListener("pointerenter", function (event) {

        if (
          event.pointerType === "touch" ||
          reducedMotion.matches ||
          !finePointer.matches ||
          card.classList.contains("prem-pending") ||
          card.matches(":focus-visible") ||
          document.documentElement.classList.contains(
            "prem-entrance-active"
          )
        ) {
          return;
        }

        bounds = card.getBoundingClientRect();

        card.classList.add("prem-tilt-active");

      });

      /* ====================================
         TRACK CURSOR POSITION
         ==================================== */

      card.addEventListener("pointermove", function (event) {

        if (
          !bounds ||
          event.pointerType === "touch" ||
          reducedMotion.matches ||
          !finePointer.matches
        ) {

          resetCard();
          return;

        }

        const x = Math.max(
          0,
          Math.min(
            1,
            (event.clientX - bounds.left) / bounds.width
          )
        );

        const y = Math.max(
          0,
          Math.min(
            1,
            (event.clientY - bounds.top) / bounds.height
          )
        );

        const rotateX =
          (0.5 - y) * MAX_ROTATION * 2;

        const rotateY =
          (x - 0.5) * MAX_ROTATION * 2;

        card.style.setProperty(
          "--prem-tilt-x",
          rotateX + "deg"
        );

        card.style.setProperty(
          "--prem-tilt-y",
          rotateY + "deg"
        );

        card.style.setProperty(
          "--prem-light-x",
          x * 100 + "%"
        );

        card.style.setProperty(
          "--prem-light-y",
          y * 100 + "%"
        );

      }, { passive: true });

      /* ====================================
         RESET WHEN CURSOR LEAVES
         ==================================== */

      card.addEventListener(
        "pointerleave",
        resetCard
      );

      card.addEventListener(
        "pointercancel",
        resetCard
      );

      card.addEventListener(
        "focusin",
        resetCard
      );

      window.addEventListener(
        "blur",
        resetCard
      );

      window.addEventListener(
        "scroll",
        resetCard,
        { passive: true }
      );

      window.addEventListener(
        "resize",
        resetCard
      );

    });

  }

  /* ========================================
     INITIALIZE
     ======================================== */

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
