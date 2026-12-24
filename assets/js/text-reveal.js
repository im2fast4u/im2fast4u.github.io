/* ==========================================
   PREM MEHTA — ANIMATED TEXT REVEALS
   ========================================== */

(function () {

  "use strict";

  function initializeTextReveal() {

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

      .prem-text-visible
      .prem-text-word-inner {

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

      .prem-text-heading:focus-within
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

    /* SELECT MAJOR HEADINGS */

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

      /* Preserve links, equations and complex markup */

      if (heading.children.length > 0) return;

      const originalText = heading.textContent;

      if (!originalText.trim()) return;

      /* Avoid modifying mathematical notation */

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

          if (
            document.documentElement.classList.contains(
              "prem-entrance-active"
            )
          ) return;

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

    function observeHeadings() {

      preparedHeadings.forEach(function (heading) {

        if (
          !heading.classList.contains(
            "prem-text-visible"
          )
        ) {

          observer.unobserve(heading);

          observer.observe(heading);
        }
      });
    }

    /* WAIT FOR INITIAL ENTRANCE SCREEN */

    if (
      document.documentElement.classList.contains(
        "prem-entrance-active"
      )
    ) {

      const entranceObserver = new MutationObserver(

        function () {

          if (
            !document.documentElement.classList.contains(
              "prem-entrance-active"
            )
          ) {

            entranceObserver.disconnect();

            observeHeadings();
          }
        }
      );

      entranceObserver.observe(

        document.documentElement,

        {
          attributes: true,
          attributeFilter: ["class"]
        }
      );

    } else {

      observeHeadings();
    }

    /* ACCESSIBILITY */

    function revealAll() {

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
