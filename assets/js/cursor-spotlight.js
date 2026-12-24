/* PREM MEHTA — CURSOR SPOTLIGHT V2 */

(function () {
  "use strict";

  function initializeCursorSpotlight() {

    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    if (document.getElementById("prem-cursor-spotlight")) return;

    const SIZE = 120;
    const SMOOTHING = 0.25;

    const style = document.createElement("style");

    style.textContent = `
      #prem-cursor-spotlight {
        position: fixed;
        top: 0;
        left: 0;
        width: ${SIZE}px;
        height: ${SIZE}px;
        border-radius: 50%;
        background: radial-gradient(
          circle,
          rgba(255, 0, 110, 0.28) 0%,
          rgba(255, 0, 110, 0.13) 35%,
          transparent 70%
        );
        pointer-events: none;
        z-index: 1000;
        opacity: 0;
        transform: translate(-1000px, -1000px);
        transition: opacity 0.2s ease;
        will-change: transform;
      }

      html[data-site-theme="light"] #prem-cursor-spotlight {
        background: radial-gradient(
          circle,
          rgba(192, 0, 85, 0.35) 0%,
          rgba(192, 0, 85, 0.16) 35%,
          transparent 70%
        );
      }

      html.prem-entrance-active #prem-cursor-spotlight {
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

    const spotlight = document.createElement("div");

    spotlight.id = "prem-cursor-spotlight";
    spotlight.setAttribute("aria-hidden", "true");

    document.body.appendChild(spotlight);

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;
    let frame = null;

    function animate() {

      currentX += (mouseX - currentX) * SMOOTHING;
      currentY += (mouseY - currentY) * SMOOTHING;

      spotlight.style.transform = `translate3d(
        ${currentX - SIZE / 2}px,
        ${currentY - SIZE / 2}px,
        0
      )`;

      if (
        Math.abs(mouseX - currentX) > 0.1 ||
        Math.abs(mouseY - currentY) > 0.1
      ) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = null;
      }
    }

    window.addEventListener("pointermove", function (event) {

      if (event.pointerType === "touch") return;

      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!active) {
        currentX = mouseX;
        currentY = mouseY;
        active = true;
        spotlight.style.opacity = "1";
      }

      if (frame === null) {
        frame = requestAnimationFrame(animate);
      }

    }, { passive: true });

    function hideSpotlight() {

      spotlight.style.opacity = "0";
      active = false;

      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    }

    document.documentElement.addEventListener(
      "pointerleave", hideSpotlight
    );

    window.addEventListener("blur", hideSpotlight);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) hideSpotlight();
    });
  }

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
