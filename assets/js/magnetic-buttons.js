/* ==========================================
   PREM MEHTA — STATIONARY BUTTON EFFECTS
   Replaces magnetic button animations
   ========================================== */

(function () {

  "use strict";

  function initializeButtonEffects() {

    const style = document.createElement("style");

    style.textContent = `

      .prem-interactive-button {

        transition:
          background-color 0.25s ease,
          color 0.25s ease,
          border-color 0.25s ease,
          box-shadow 0.25s ease,
          scale 0.15s ease !important;
      }

      @media (hover: hover) and (pointer: fine) {

        .prem-interactive-button:hover {

          box-shadow:
            0 0 20px rgba(255, 0, 110, 0.25);
        }
      }

      .prem-interactive-button:active {

        scale: 0.97;
      }

      .prem-interactive-button:focus-visible {

        outline: 2px solid #ff006e;
        outline-offset: 4px;
      }

      html[data-site-theme="light"]
      .prem-interactive-button:hover {

        box-shadow:
          0 0 20px rgba(192, 0, 85, 0.20);
      }

      @media (prefers-reduced-motion: reduce) {

        .prem-interactive-button {

          transition: none !important;
        }

        .prem-interactive-button:active {

          scale: none;
        }
      }

    `;

    document.head.appendChild(style);

    const selectors = [
      ".hero-primary",
      ".hero-secondary",
      ".prem-learning-button",
      ".btn--primary",
      ".btn--success",
      ".project-button",
      ".magnetic-button"
    ];

    document.querySelectorAll(
      selectors.join(",")
    ).forEach(function (button) {

      button.classList.add(
        "prem-interactive-button"
      );

    });
  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeButtonEffects,
      { once: true }
    );

  } else {

    initializeButtonEffects();
  }

})();
