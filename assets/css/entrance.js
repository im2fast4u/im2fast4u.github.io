/* ========================================
   PREM MEHTA — ENTRANCE SCREEN LOGIC
   ======================================== */

(function () {
  "use strict";

  const storageKey = "prem-website-entered";
  const root = document.documentElement;

  // Check whether the visitor has already entered.

  try {
    if (sessionStorage.getItem(storageKey) === "true") {
      return;
    }
  } catch (error) {
    // Continue if browser storage is unavailable.
  }

  // Prevent the homepage from flashing.

  root.classList.add("prem-entrance-active");

  function initializeEntrance() {

    try {

      const entrance = document.createElement("div");

      entrance.id = "prem-entrance";
      entrance.setAttribute("role", "dialog");
      entrance.setAttribute("aria-modal", "true");
      entrance.setAttribute(
        "aria-label",
        "Welcome to Prem Mehta's website"
      );

      entrance.innerHTML = `
        <h1 class="prem-entrance-name">
          Prem Mehta
        </h1>

        <button
          class="prem-enter-button"
          type="button"
          aria-label="Enter website">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">

            <path d="M4 12h16"></path>
            <path d="m13 5 7 7-7 7"></path>

          </svg>

        </button>
      `;

      document.body.appendChild(entrance);

      const enterButton = entrance.querySelector(
        ".prem-enter-button"
      );

      // Disable interaction with the hidden homepage.

      const backgroundElements = Array.from(
        document.body.children
      ).filter(element =>
        element !== entrance && !element.inert
      );

      backgroundElements.forEach(element => {
        element.inert = true;
      });

      let entering = false;

      function enterWebsite() {

        if (entering) return;

        entering = true;

        // Remember the visitor for this browser session.

        try {
          sessionStorage.setItem(storageKey, "true");
        } catch (error) {
          // Continue if storage is unavailable.
        }

        entrance.classList.add("prem-entrance-exit");

        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        function finishEntrance() {

          entrance.remove();

          backgroundElements.forEach(element => {
            element.inert = false;
          });

          root.classList.remove("prem-entrance-active");

          document.body.classList.add("prem-home-reveal");

          const heading = document.querySelector(
            ".prem-hero h1"
          );

          if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus({ preventScroll: true });
          }

        }

        window.setTimeout(
          finishEntrance,
          reducedMotion ? 0 : 650
        );

      }

      enterButton.addEventListener("click", enterWebsite);

      // Keep keyboard navigation inside the entrance.

      entrance.addEventListener("keydown", function (event) {
        if (event.key === "Tab") {
          event.preventDefault();
          enterButton.focus();
        }
      });

      enterButton.focus({ preventScroll: true });

    } catch (error) {

      // Ensure the website remains accessible if an error occurs.

      root.classList.remove("prem-entrance-active");

      const entrance = document.getElementById("prem-entrance");

      if (entrance) entrance.remove();

      console.error("Entrance screen error:", error);

    }

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeEntrance,
      { once: true }
    );

  } else {

    initializeEntrance();

  }

})();
