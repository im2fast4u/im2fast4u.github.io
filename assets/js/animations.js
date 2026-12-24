/* ==========================================
   PREM MEHTA — GLOBAL ANIMATION ENGINE
   Version 1.0
   ========================================== */

(function () {

  "use strict";

  function initializeAnimations() {

    const root = document.documentElement;

    // Respect accessibility preferences.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    // Keep content visible on unsupported browsers.

    if (!("IntersectionObserver" in window)) {
      return;
    }

    // Wait until the cinematic entrance finishes.

    if (root.classList.contains("prem-entrance-active")) {

      const entranceObserver = new MutationObserver(
        function () {

          if (
            !root.classList.contains(
              "prem-entrance-active"
            )
          ) {
            entranceObserver.disconnect();
            initializeAnimations();
          }

        }
      );

      entranceObserver.observe(root, {
        attributes: true,
        attributeFilter: ["class"]
      });

      return;

    }

    if (root.classList.contains("prem-animations-ready")) {
      return;
    }

    root.classList.add("prem-animations-ready");

    /* ======================================
       AUTOMATIC ELEMENT DETECTION
       ====================================== */

    const selectors = [

      // Page titles

      ".page__title",
      ".archive__title",
      ".archive__subtitle",

      // Homepage

      ".prem-hero",
      ".topic-card",

      // Learning

      ".learning-card",
      ".prem-learning-card",

      // Projects

      ".project-card",

      // Achievements

      ".achievement-card",

      // Physics and articles

      ".physics-card",
      ".article-card",
      ".archive__item",

      // Books

      ".book-card",

      // About

      ".prem-about-card",

      // Timeline

      ".timeline-card",
      ".timeline-item",
      ".timeline-entry",

      // Other content

      ".featured-card",
      ".page__content h2",
      ".page__content h3",
      ".page__content p",
      ".page__content figure",
      ".page__content blockquote",
      ".page__content ul",
      ".page__content ol",
      ".page__content table",

      // Optional manual animation class

      ".animate-on-scroll"

    ];

    const candidates = Array.from(
      document.querySelectorAll(
        selectors.join(",")
      )
    );

    // Avoid animating nested elements twice.

    const candidateSet = new Set(candidates);

    const elements = candidates.filter(function (element) {

      let parent = element.parentElement;

      while (parent) {

        if (candidateSet.has(parent)) {
          return false;
        }

        parent = parent.parentElement;

      }

      return true;

    });

    /* ======================================
       SCROLL REVEAL ENGINE
       ====================================== */

    const observer = new IntersectionObserver(

      function (entries) {

        const visibleEntries = entries
          .filter(entry => entry.isIntersecting)
          .sort(function (a, b) {

            return (
              a.boundingClientRect.top -
              b.boundingClientRect.top
            );

          });

        visibleEntries.forEach(function (entry, index) {

          const element = entry.target;

          // Stagger elements appearing together.

          const delay = Math.min(index * 90, 360);

          element.style.setProperty(
            "--prem-delay",
            delay + "ms"
          );

          element.classList.remove("prem-pending");
          element.classList.add("prem-visible");

          // Reveal each element only once.

          observer.unobserve(element);

        });

      },

      {
        root: null,
        rootMargin: "0px 0px -25px 0px",
        threshold: 0
      }

    );

    /* ======================================
       REGISTER ELEMENTS
       ====================================== */

    elements.forEach(function (element) {

      // Skip elements without a visible layout.

      if (element.getClientRects().length === 0) {
        return;
      }

      // Keep the existing homepage hero animation
      // when entering through the cinematic intro.

      if (
        document.body.classList.contains(
          "prem-home-reveal"
        ) &&
        (
          element.matches(".prem-hero") ||
          element.closest(".topic-grid")
        )
      ) {
        return;
      }

      element.classList.add(
        "prem-reveal",
        "prem-pending"
      );

      observer.observe(element);

    });

    // Ensure anchor links reveal their targets.

    function revealAnchor() {

      if (!window.location.hash) return;

      let target;

      try {

        target = document.getElementById(
          decodeURIComponent(
            window.location.hash.substring(1)
          )
        );

      } catch (error) {
        return;
      }

      if (!target) return;

      const revealElement = target.closest(".prem-reveal");

      if (revealElement) {

        revealElement.classList.remove("prem-pending");
        revealElement.classList.add("prem-visible");
        observer.unobserve(revealElement);

      }

    }

    window.addEventListener("hashchange", revealAnchor);

    revealAnchor();

  }

  /* ========================================
     INITIALIZE AFTER PAGE LOAD
     ======================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeAnimations,
      { once: true }
    );

  } else {

    initializeAnimations();

  }

})();

/* ==========================================
   CINEMATIC PAGE ENTRANCE ENGINE
   ========================================== */

(function () {

  "use strict";

  function animatePageEntrance() {

    const root = document.documentElement;

    // Respect accessibility preferences.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    // Preserve the cinematic homepage intro.

    if (
      root.classList.contains("prem-entrance-active") ||
      document.body.classList.contains("prem-home-reveal")
    ) {
      return;
    }

    // Find the main page content.

    const mainContent =
      document.querySelector("#main") ||
      document.querySelector(".page__content") ||
      document.querySelector(".initial-content");

    if (!mainContent) return;

    // Start the page entrance animation.

    mainContent.classList.add("prem-page-enter");

    // Remove the class after the animation finishes.

    mainContent.addEventListener(
      "animationend",
      function (event) {

        if (
          event.target === mainContent &&
          event.animationName === "premPageFocus"
        ) {
          mainContent.classList.remove("prem-page-enter");
        }

      }
    );

  }

  // Run whenever a new page loads.

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      animatePageEntrance,
      { once: true }
    );

  } else {

    animatePageEntrance();

  }

})();
