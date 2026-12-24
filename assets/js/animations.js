/* ==========================================
   PREM MEHTA — GLOBAL ANIMATION ENGINE
   Version 2.0
   ========================================== */

(function () {

  "use strict";

  const root = document.documentElement;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let curtain = null;
  let navigating = false;
  let navigationTimer = null;
  let scrollObserver = null;
  let scrollInitialized = false;

  const COVER_DURATION = 500;
  const REVEAL_DURATION = 800;


  /* ========================================
     CREATE CINEMATIC CURTAIN
     ======================================== */

  function createCurtain() {

    if (curtain) return curtain;

    curtain = document.createElement("div");

    curtain.id = "prem-page-curtain";

    curtain.setAttribute("aria-hidden", "true");

    curtain.innerHTML = `
      <div class="prem-curtain-logo">
        PM<span class="prem-curtain-accent">.</span>
      </div>
    `;

    document.body.appendChild(curtain);

    return curtain;

  }


  /* ========================================
     RESET CURTAIN
     ======================================== */

  function resetCurtain() {

    window.clearTimeout(navigationTimer);

    navigating = false;

    if (!curtain) return;

    curtain.className = "";

  }


  /* ========================================
     REVEAL THE NEW PAGE
     ======================================== */

  function revealPage() {

    if (reducedMotion.matches) {

      initializeScrollAnimations();
      return;

    }

    const overlay = createCurtain();

    overlay.className = "prem-curtain-ready";

    // Ensure the curtain is rendered before moving.

    void overlay.offsetHeight;

    requestAnimationFrame(function () {

      requestAnimationFrame(function () {

        overlay.className = "prem-curtain-reveal";

        // Start content animations as the page
        // becomes visible.

        window.setTimeout(function () {

          initializeScrollAnimations();

        }, 300);

        // Remove the curtain after the transition.

        window.setTimeout(function () {

          resetCurtain();

        }, REVEAL_DURATION + 100);

      });

    });

  }


  /* ========================================
     NAVIGATE BETWEEN INTERNAL PAGES
     ======================================== */

  function navigateToPage(url) {

    if (navigating) return;

    if (reducedMotion.matches) {

      window.location.assign(url);
      return;

    }

    navigating = true;

    const overlay = createCurtain();

    overlay.className = "";

    void overlay.offsetHeight;

    overlay.className = "prem-curtain-cover";

    navigationTimer = window.setTimeout(function () {

      window.location.assign(url);

    }, COVER_DURATION);

  }


  /* ========================================
     INTERNAL LINK DETECTION
     ======================================== */

  function initializeNavigation() {

    document.addEventListener("click", function (event) {

      // Preserve normal browser interactions.

      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        reducedMotion.matches
      ) {
        return;
      }

      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest("a[href]");

      if (!link) return;

      // Preserve new tabs and downloads.

      if (
        link.hasAttribute("download") ||
        (
          link.target &&
          link.target.toLowerCase() !== "_self"
        )
      ) {
        return;
      }

      // Allow individual links to bypass animation.

      if (link.hasAttribute("data-no-transition")) {
        return;
      }

      const href = link.getAttribute("href");

      if (
        !href ||
        href.startsWith("#")
      ) {
        return;
      }

      let destination;

      try {

        destination = new URL(
          link.href,
          window.location.href
        );

      } catch (error) {

        return;

      }

      // Ignore non-web links.

      if (
        destination.protocol !== "https:" &&
        destination.protocol !== "http:"
      ) {
        return;
      }

      // Ignore external websites.

      if (
        destination.origin !== window.location.origin
      ) {
        return;
      }

      // Ignore links within the current page.

      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        return;
      }

      // Ignore documents and downloadable files.

      if (
        /\.(pdf|zip|png|jpg|jpeg|gif|webp|svg|mp4|mp3|docx|xlsx|pptx|txt|json|csv)$/i
          .test(destination.pathname)
      ) {
        return;
      }

      // Do not interrupt the initial website entrance.

      if (
        root.classList.contains("prem-entrance-active")
      ) {
        return;
      }

      event.preventDefault();

      navigateToPage(destination.href);

    });

  }


  /* ========================================
     GLOBAL SCROLL ANIMATIONS
     ======================================== */

  function initializeScrollAnimations() {

    if (scrollInitialized) return;

    scrollInitialized = true;

    if (reducedMotion.matches) return;

    if (!("IntersectionObserver" in window)) {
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

    const candidateSet = new Set(candidates);


    /* Avoid animating nested elements twice */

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
       INTERSECTION OBSERVER
       ====================================== */

    scrollObserver = new IntersectionObserver(

      function (entries) {

        const visibleEntries = entries

          .filter(function (entry) {
            return entry.isIntersecting;
          })

          .sort(function (a, b) {

            return (
              a.boundingClientRect.top -
              b.boundingClientRect.top
            );

          });

        visibleEntries.forEach(function (entry, index) {

          const element = entry.target;

          const delay = Math.min(index * 150, 450);

          element.style.setProperty(
            "--prem-delay",
            delay + "ms"
          );

          element.classList.remove("prem-pending");
          element.classList.add("prem-visible");

          scrollObserver.unobserve(element);

        });

      },

      {
        root: null,
        rootMargin: "0px 0px -25px 0px",
        threshold: 0
      }

    );


    /* ======================================
       REGISTER CONTENT
       ====================================== */

    elements.forEach(function (element) {

      if (element.getClientRects().length === 0) {
        return;
      }

      // Preserve the original homepage entrance.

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

      scrollObserver.observe(element);

    });


    /* ======================================
       ANCHOR LINK SUPPORT
       ====================================== */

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

      const revealElement = target.closest(
        ".prem-reveal"
      );

      if (revealElement) {

        revealElement.style.setProperty(
          "--prem-delay",
          "0ms"
        );

        revealElement.classList.remove("prem-pending");
        revealElement.classList.add("prem-visible");

        scrollObserver.unobserve(revealElement);

      }

    }

    window.addEventListener(
      "hashchange",
      revealAnchor
    );

    revealAnchor();

  }


  /* ========================================
     PRESERVE INITIAL HOMEPAGE ENTRANCE
     ======================================== */

  function waitForHomepageEntrance() {

    const entranceObserver = new MutationObserver(

      function () {

        if (
          !root.classList.contains(
            "prem-entrance-active"
          )
        ) {

          entranceObserver.disconnect();

          initializeScrollAnimations();

        }

      }

    );

    entranceObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class"]
    });

  }


  /* ========================================
     BROWSER BACK AND FORWARD SUPPORT
     ======================================== */

  window.addEventListener("pageshow", function (event) {

    if (event.persisted) {

      resetCurtain();

    }

  });


  /* ========================================
     INITIALIZE WEBSITE ANIMATIONS
     ======================================== */

  function initializeWebsite() {

    initializeNavigation();

    if (reducedMotion.matches) return;

    if (
      root.classList.contains("prem-entrance-active")
    ) {

      waitForHomepageEntrance();
      return;

    }

    revealPage();

  }


  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeWebsite,
      { once: true }
    );

  } else {

    initializeWebsite();

  }

})();
