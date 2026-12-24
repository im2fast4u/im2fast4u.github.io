/* ==========================================
   PREM MEHTA — ANIMATED TEXT REVEALS
   Version 2.0 — Curtain Synchronization
   ========================================== */

(function () {

  "use strict";

  function initializeTextReveal() {

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    if (!("IntersectionObserver" in window)) return;

    if (document.getElementById("prem-text-reveal-style")) {
      return;
    }

    /* CONFIGURATION */

    const WORD_DELAY = 90;
    const MAX_DELAY = 630;
    const ANIMATION_DURATION = 800;
    const CURTAIN_BUFFER = 100;

    /* STYLING */

    const style = document.createElement("style");

    style.id = "prem-text-reveal-style";

    style.textContent = `

      .prem-text-word {
        display: inline-block;
        overflow: hidden;
        vertical-align: bottom;
        padding-bottom: 0.08em;
      }

      .prem-text-word-inner {
        display: inline-block;
        transform: translateY(110%);
        opacity: 0;
      }

      .prem-text-visible .prem-text-word-inner {

        animation: premTextRise
          ${ANIMATION_DURATION}ms
          cubic-bezier(0.22, 1, 0.36, 1)
          both;

        animation-delay:
          var(--prem-word-delay, 0ms);
      }

      @keyframes premTextRise {

        from {
          transform: translateY(110%);
          opacity: 0;
        }

        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .prem-text-visible:focus-within
      .prem-text-word-inner {

        transform: none;
        opacity: 1;
        animation: none;
      }

      @media (prefers-reduced-motion: reduce),
             print {

        .prem-text-word-inner {

          transform: none !important;
          opacity: 1 !important;
          animation: none !important;
        }
      }

    `;

    document.head.appendChild(style);

    /* SELECT HEADINGS */

    const selectors = [

      ".prem-hero h1",
      ".page__title",
      ".archive__title",
      ".page__content h2",
      ".prem-about h2",
      ".animate-text"

    ];

    const headings = Array.from(
      document.querySelectorAll(selectors.join(","))
    );

    const preparedHeadings = [];

    /* PREPARE WORDS */

    headings.forEach(function (heading) {

      if (
        heading.classList.contains("prem-text-heading")
      ) return;

      if (heading.children.length > 0) return;

      const originalText = heading.textContent;

      if (!originalText.trim()) return;

      if (
        originalText.includes("$") ||
        originalText.includes("\\(") ||
        originalText.includes("\\[")
      ) return;

      const words = originalText.split(/(\s+)/);

      const fragment = document.createDocumentFragment();

      let wordIndex = 0;

      words.forEach(function (word) {

        if (!word) return;

        if (/^\s+$/.test(word)) {

          fragment.appendChild(
            document.createTextNode(word)
          );

          return;
        }

        const outer = document.createElement("span");

        outer.className = "prem-text-word";

        const inner = document.createElement("span");

        inner.className = "prem-text-word-inner";

        inner.textContent = word;

        inner.style.setProperty(

          "--prem-word-delay",

          Math.min(
            wordIndex * WORD_DELAY,
            MAX_DELAY
          ) + "ms"
        );

        outer.appendChild(inner);
        fragment.appendChild(outer);

        wordIndex++;
      });

      heading.classList.add("prem-text-heading");

      heading.replaceChildren(fragment);

      preparedHeadings.push(heading);
    });

    /* SCROLL-TRIGGERED REVEALS */

    const observer = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) return;

          entry.target.classList.add(
            "prem-text-visible"
          );

          observer.unobserve(entry.target);
        });
      },

      {
        threshold: 0.1
      }
    );

    let started = false;

    function observeHeadings() {

      if (started) return;

      started = true;

      preparedHeadings.forEach(function (heading) {

        if (
          !heading.classList.contains("prem-text-visible")
        ) {

          observer.observe(heading);
        }
      });
    }

    /* CHECK WHETHER THE CURTAIN IS STILL VISIBLE */

    function curtainIsVisible() {

      const curtain = document.getElementById(
        "prem-page-curtain"
      );

      if (!curtain) return false;

      const styles = window.getComputedStyle(curtain);

      if (
        styles.display === "none" ||
        styles.visibility === "hidden" ||
        Number(styles.opacity) === 0
      ) {

        return false;
      }

      const rect = curtain.getBoundingClientRect();

      return (
        rect.bottom > 1 &&
        rect.top < window.innerHeight - 1 &&
        rect.right > 0 &&
        rect.left < window.innerWidth
      );
    }

    /* WAIT FOR ALL ENTRANCE ANIMATIONS */

    function waitForEntrance() {

      if (started) return;

      if (reducedMotion.matches) {

        revealAll();
        return;
      }

      if (
        root.classList.contains("prem-entrance-active")
      ) {

        requestAnimationFrame(waitForEntrance);
        return;
      }

      if (curtainIsVisible()) {

        requestAnimationFrame(waitForEntrance);
        return;
      }

      /* ALSO SUPPORT THE ORIGINAL PAGE ENTRANCE */

      const pageEntrance = document.querySelector(
        ".prem-page-enter"
      );

      if (
        pageEntrance &&
        typeof pageEntrance.getAnimations === "function"
      ) {

        const activeAnimations =
          pageEntrance.getAnimations().some(

            function (animation) {

              return animation.playState === "running";
            }
          );

        if (activeAnimations) {

          requestAnimationFrame(waitForEntrance);
          return;
        }
      }

      /* START ONLY AFTER THE CURTAIN HAS OPENED */

      setTimeout(function () {

        if (
          curtainIsVisible() ||
          root.classList.contains("prem-entrance-active")
        ) {

          requestAnimationFrame(waitForEntrance);
          return;
        }

        observeHeadings();

      }, CURTAIN_BUFFER);
    }

    /* ALLOW THE CURTAIN ENGINE TO INITIALIZE */

    requestAnimationFrame(function () {

      requestAnimationFrame(waitForEntrance);

    });

    /* ACCESSIBILITY */

    function revealAll() {

      started = true;

      preparedHeadings.forEach(function (heading) {

        heading.classList.add("prem-text-visible");

      });

      observer.disconnect();
    }

    reducedMotion.addEventListener(

      "change",

      function (event) {

        if (event.matches) revealAll();
      }
    );

    window.addEventListener(

      "beforeprint",

      revealAll
    );

  }

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",
      initializeTextReveal,
      { once: true }
    );

  } else {

    initializeTextReveal();
  }

})();
