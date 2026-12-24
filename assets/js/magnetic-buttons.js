/* ==========================================
   PREM MEHTA — MAGNETIC BUTTONS
   Version 1.0
   ========================================== */

(function () {

  "use strict";

  function initializeMagneticButtons() {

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

    const STRENGTH = 0.35;
    const ACTIVATION_DISTANCE = 35;
    const MAX_MOVEMENT = 18;
    const SMOOTHING = 0.18;


    /* ======================================
       BUTTON DETECTION
       ====================================== */

    const selectors = [

      ".hero-primary",
      ".hero-secondary",
      ".prem-learning-button",
      ".btn--primary",
      ".btn--success",
      ".project-button",
      ".magnetic-button"

    ];

    const buttons = Array.from(
      document.querySelectorAll(selectors.join(","))
    );

    if (!buttons.length) return;


    /* ======================================
       BUTTON STYLING
       ====================================== */

    const style = document.createElement("style");

    style.textContent = `

      .prem-magnetic-button {

        translate:
          var(--prem-magnetic-x, 0px)
          var(--prem-magnetic-y, 0px);

      }

      .prem-magnetic-button:focus-visible {

        translate: none !important;

      }

      @media (prefers-reduced-motion: reduce),
             (pointer: coarse),
             print {

        .prem-magnetic-button {

          translate: none !important;

        }

      }

    `;

    document.head.appendChild(style);


    /* ======================================
       BUTTON STATE
       ====================================== */

    const states = buttons.map(function (button) {

      button.classList.add("prem-magnetic-button");

      return {

        element: button,

        currentX: 0,
        currentY: 0,

        targetX: 0,
        targetY: 0

      };

    });

    let animationFrame = null;


    /* ======================================
       MOVEMENT LIMIT
       ====================================== */

    function clamp(value, min, max) {

      return Math.max(min, Math.min(max, value));

    }


    /* ======================================
       SMOOTH ANIMATION
       ====================================== */

    function animate() {

      let moving = false;

      states.forEach(function (state) {

        state.currentX +=
          (state.targetX - state.currentX) * SMOOTHING;

        state.currentY +=
          (state.targetY - state.currentY) * SMOOTHING;

        if (
          Math.abs(state.targetX - state.currentX) < 0.05
        ) {

          state.currentX = state.targetX;

        }

        if (
          Math.abs(state.targetY - state.currentY) < 0.05
        ) {

          state.currentY = state.targetY;

        }

        state.element.style.setProperty(
          "--prem-magnetic-x",
          state.currentX + "px"
        );

        state.element.style.setProperty(
          "--prem-magnetic-y",
          state.currentY + "px"
        );

        if (
          state.currentX !== state.targetX ||
          state.currentY !== state.targetY
        ) {

          moving = true;

        }

      });

      animationFrame = moving
        ? requestAnimationFrame(animate)
        : null;

    }


    function startAnimation() {

      if (animationFrame === null) {

        animationFrame = requestAnimationFrame(animate);

      }

    }


    /* ======================================
       RESET BUTTON POSITIONS
       ====================================== */

    function resetButtons() {

      states.forEach(function (state) {

        state.targetX = 0;
        state.targetY = 0;

      });

      startAnimation();

    }


    /* ======================================
       CURSOR TRACKING
       ====================================== */

    window.addEventListener("pointermove", function (event) {

      if (
        event.pointerType === "touch" ||
        reducedMotion.matches ||
        !finePointer.matches ||
        document.documentElement.classList.contains(
          "prem-entrance-active"
        )
      ) {

        resetButtons();
        return;

      }

      states.forEach(function (state) {

        const button = state.element;

        if (
          !button.getClientRects().length ||
          button.classList.contains("prem-pending") ||
          button.matches(":focus-visible")
        ) {

          state.targetX = 0;
          state.targetY = 0;
          return;

        }

        const rect = button.getBoundingClientRect();

        // Calculate the original button position.

        const left = rect.left - state.currentX;
        const top = rect.top - state.currentY;

        const centerX = left + rect.width / 2;
        const centerY = top + rect.height / 2;

        const distanceX = event.clientX - centerX;
        const distanceY = event.clientY - centerY;

        const nearby =

          event.clientX >= left - ACTIVATION_DISTANCE &&

          event.clientX <=
            left + rect.width + ACTIVATION_DISTANCE &&

          event.clientY >= top - ACTIVATION_DISTANCE &&

          event.clientY <=
            top + rect.height + ACTIVATION_DISTANCE;


        if (nearby) {

          state.targetX = clamp(
            distanceX * STRENGTH,
            -MAX_MOVEMENT,
            MAX_MOVEMENT
          );

          state.targetY = clamp(
            distanceY * STRENGTH,
            -MAX_MOVEMENT,
            MAX_MOVEMENT
          );

        } else {

          state.targetX = 0;
          state.targetY = 0;

        }

      });

      startAnimation();

    }, { passive: true });


    /* ======================================
       RESET WHEN CURSOR LEAVES
       ====================================== */

    document.documentElement.addEventListener(
      "pointerleave",
      resetButtons
    );

    window.addEventListener(
      "blur",
      resetButtons
    );

    window.addEventListener(
      "scroll",
      resetButtons,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      resetButtons
    );

    document.addEventListener(
      "visibilitychange",
      function () {

        if (document.hidden) {

          resetButtons();

        }

      }
    );

  }


  /* ========================================
     INITIALIZE
     ======================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeMagneticButtons,
      { once: true }
    );

  } else {

    initializeMagneticButtons();

  }

})();
