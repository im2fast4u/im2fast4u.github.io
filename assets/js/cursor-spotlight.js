/* ==========================================
   PREM MEHTA — CURSOR SPOTLIGHT
   ========================================== */

(function () {

  "use strict";

  function initializeCursorSpotlight() {

    // Disable on touchscreen devices and
    // for users who prefer reduced motion.

    if (
      !window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    if (document.getElementById("prem-cursor-spotlight")) {
      return;
    }

    /* ======================================
       SPOTLIGHT STYLING
       ====================================== */

    const style = document.createElement("style");

    style.textContent = `

      #prem-cursor-spotlight {

        position: fixed;
        top: 0;
        left: 0;

        width: 500px;
        height: 500px;

        border-radius: 50%;

        background: radial-gradient(
          circle,
          rgba(255, 0, 110, 0.16) 0%,
          rgba(255, 0, 110, 0.07) 35%,
          transparent 70%
        );

        pointer-events: none;

        z-index: 1000;

        opacity: 0;

        transform: translate(-1000px, -1000px);

        transition: opacity 0.3s ease;

        will-change: transform;

      }

      html[data-site-theme="light"]
      #prem-cursor-spotlight {

        background: radial-gradient(
          circle,
          rgba(255, 0, 110, 0.10) 0%,
          rgba(255, 0, 110, 0.04) 35%,
          transparent 70%
        );

      }

      html.prem-entrance-active
      #prem-cursor-spotlight {

        visibility: hidden;

      }

      @media (hover: none),
             (pointer: coarse),
             (prefers-reduced-motion: reduce),
             print {

        #prem-cursor-spotlight {
          display: none !important;
        }

      }

    `;

    document.head.appendChild(style);


    /* ======================================
       CREATE SPOTLIGHT
       ====================================== */

    const spotlight = document.createElement("div");

    spotlight.id = "prem-cursor-spotlight";

    spotlight.setAttribute("aria-hidden", "true");

    document.body.appendChild(spotlight);


    /* ======================================
       CURSOR TRACKING
       ====================================== */

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    let active = false;
    let animationFrame = null;

    const smoothing = 0.15;


    /* ======================================
       SMOOTH FOLLOWING ANIMATION
       ====================================== */

    function animate() {

      currentX += (mouseX - currentX) * smoothing;
      currentY += (mouseY - currentY) * smoothing;

      spotlight.style.transform =
        "translate3d(" +
        (currentX - 250) + "px, " +
        (currentY - 250) + "px, 0)";

      if (
        Math.abs(mouseX - currentX) > 0.1 ||
        Math.abs(mouseY - currentY) > 0.1
      ) {

        animationFrame =
          requestAnimationFrame(animate);

      } else {

        animationFrame = null;

      }

    }


    /* ======================================
       MOUSE MOVEMENT
       ====================================== */

    window.addEventListener("pointermove", function (event) {

      if (event.pointerType === "touch") {
        return;
      }

      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!active) {

        currentX = mouseX;
        currentY = mouseY;

        active = true;

        spotlight.style.opacity = "1";

      }

      if (animationFrame === null) {

        animationFrame =
          requestAnimationFrame(animate);

      }

    }, { passive: true });


    /* ======================================
       HIDE WHEN CURSOR LEAVES
       ====================================== */

    function hideSpotlight() {

      spotlight.style.opacity = "0";

      active = false;

      if (animationFrame !== null) {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;

      }

    }

    document.documentElement.addEventListener(
      "pointerleave",
      hideSpotlight
    );

    window.addEventListener(
      "blur",
      hideSpotlight
    );

    document.addEventListener(
      "visibilitychange",
      function () {

        if (document.hidden) {
          hideSpotlight();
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
      initializeCursorSpotlight,
      { once: true }
    );

  } else {

    initializeCursorSpotlight();

  }

})();
