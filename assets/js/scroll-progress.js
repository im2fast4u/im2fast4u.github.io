/* ==========================================
   PREM MEHTA — SCROLL PROGRESS INDICATOR
   ========================================== */

(function () {

  "use strict";

  function initializeScrollProgress() {

    if (document.getElementById("prem-scroll-progress")) {
      return;
    }

    const style = document.createElement("style");

    style.textContent = `
      #prem-scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: #ff006e;
        z-index: 2147483645;
        transform: scaleX(0);
        transform-origin: left center;
        pointer-events: none;
      }

      html.prem-entrance-active #prem-scroll-progress {
        visibility: hidden;
      }

      @media print {
        #prem-scroll-progress {
          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    const progressBar = document.createElement("div");

    progressBar.id = "prem-scroll-progress";

    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);

    let scheduled = false;

    function updateProgress() {

      const root = document.documentElement;

      const scrollTop = root.scrollTop;

      const scrollHeight =
        root.scrollHeight - root.clientHeight;

      const progress = scrollHeight > 0
        ? Math.min(1, Math.max(0, scrollTop / scrollHeight))
        : 0;

      progressBar.style.transform =
        "scaleX(" + progress + ")";

      scheduled = false;

    }

    function scheduleUpdate() {

      if (scheduled) return;

      scheduled = true;

      window.requestAnimationFrame(updateProgress);

    }

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    window.addEventListener(
      "load",
      scheduleUpdate
    );

    window.addEventListener(
      "pageshow",
      scheduleUpdate
    );

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(scheduleUpdate);

      observer.observe(document.body);

    }

    updateProgress();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeScrollProgress,
      { once: true }
    );

  } else {

    initializeScrollProgress();

  }

})();
