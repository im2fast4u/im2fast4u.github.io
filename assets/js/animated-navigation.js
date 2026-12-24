/* ==========================================
   PREM MEHTA — ANIMATED NAVIGATION
   ========================================== */

(function () {

  "use strict";

  function initializeNavigation() {

    const nav = document.querySelector(".greedy-nav");
    const originalToggle = document.querySelector(
      ".greedy-nav__toggle"
    );

    if (!nav || !originalToggle) return;
    if (document.getElementById("prem-nav-panel")) return;

    /* COLLECT EXISTING NAVIGATION LINKS */

    const links = new Map();

    nav.querySelectorAll(
      ".visible-links a, .hidden-links a"
    ).forEach(function (link) {

      const href = link.getAttribute("href");

      if (href && !links.has(href)) {
        links.set(href, link.cloneNode(true));
      }
    });

    if (!links.size) return;

    /* STYLES */

    const style = document.createElement("style");

    style.textContent = `

      html.prem-nav-enhanced
      .greedy-nav .greedy-nav__toggle,

      html.prem-nav-enhanced
      .greedy-nav .hidden-links {
        display: none !important;
      }

      #prem-nav-toggle,
      #prem-nav-close {

        width: 44px;
        height: 44px;
        position: relative;

        background: transparent;
        color: inherit;
        border: none;
        border-radius: 8px;

        cursor: pointer;
        flex-shrink: 0;
      }

      #prem-nav-toggle:hover,
      #prem-nav-close:hover {
        background: rgba(127,127,127,0.12);
      }

      #prem-nav-toggle span,
      #prem-nav-close span {

        position: absolute;

        left: 10px;
        top: 21px;

        width: 24px;
        height: 2px;

        background: currentColor;
        border-radius: 2px;

        transition:
          transform 0.35s ease,
          opacity 0.25s ease;
      }

      #prem-nav-toggle span:first-child {
        transform: translateY(-7px);
      }

      #prem-nav-toggle span:last-child {
        transform: translateY(7px);
      }

      html.prem-nav-open
      #prem-nav-toggle span:first-child {
        transform: rotate(45deg);
      }

      html.prem-nav-open
      #prem-nav-toggle span:nth-child(2) {
        opacity: 0;
      }

      html.prem-nav-open
      #prem-nav-toggle span:last-child {
        transform: rotate(-45deg);
      }

      #prem-nav-close span:first-child {
        transform: rotate(45deg);
      }

      #prem-nav-close span:last-child {
        transform: rotate(-45deg);
      }

      #prem-nav-overlay {

        position: fixed;
        inset: 0;

        background: rgba(0,0,0,0.45);

        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);

        z-index: 20000;

        opacity: 0;
        visibility: hidden;

        transition:
          opacity 0.4s ease,
          visibility 0.4s ease;
      }

      #prem-nav-panel {

        position: fixed;

        top: 0;
        right: 0;
        bottom: 0;

        width: min(360px, 88vw);

        box-sizing: border-box;
        padding: 28px;

        background: #151515;
        color: #ffffff;

        border-left: 1px solid #333;

        z-index: 20001;

        overflow-y: auto;
        overscroll-behavior: contain;

        transform: translateX(101%);
        visibility: hidden;

        transition:
          transform 0.45s
            cubic-bezier(0.22,1,0.36,1),
          visibility 0.45s;
      }

      html.prem-nav-open #prem-nav-overlay {
        opacity: 1;
        visibility: visible;
      }

      html.prem-nav-open #prem-nav-panel {
        transform: translateX(0);
        visibility: visible;
      }

      .prem-nav-header {

        display: flex;
        align-items: center;
        justify-content: space-between;

        padding-bottom: 20px;
        margin-bottom: 20px;

        border-bottom: 1px solid
          rgba(127,127,127,0.25);
      }

      .prem-nav-label {

        font-size: 13px;
        font-weight: 500;

        letter-spacing: 3px;
        text-transform: uppercase;

        opacity: 0.65;
      }

      #prem-nav-panel a {

        display: block;

        padding: 13px 0;

        color: inherit !important;

        font-size: 22px;
        font-weight: 500;

        text-decoration: none !important;

        opacity: 0;
        transform: translateX(18px);

        transition:
          opacity 0.35s ease,
          transform 0.35s ease,
          color 0.2s ease;
      }

      html.prem-nav-open #prem-nav-panel a {

        opacity: 1;
        transform: translateX(0);

        transition-delay:
          var(--prem-nav-delay, 0ms),
          var(--prem-nav-delay, 0ms),
          0ms;
      }

      #prem-nav-panel a:hover,
      #prem-nav-panel a[aria-current="page"] {

        color: #ff006e !important;
      }

      #prem-nav-panel a:focus-visible,
      #prem-nav-toggle:focus-visible,
      #prem-nav-close:focus-visible {

        outline: 2px solid #ff006e;
        outline-offset: 4px;
      }

      html[data-site-theme="light"]
      #prem-nav-panel {

        background: #ffffff;
        color: #222222;
        border-color: #dddddd;
      }

      html[data-site-theme="light"]
      #prem-nav-panel a:hover,

      html[data-site-theme="light"]
      #prem-nav-panel a[aria-current="page"] {

        color: #c00055 !important;
      }

      @media (prefers-reduced-motion: reduce) {

        #prem-nav-panel,
        #prem-nav-overlay,
        #prem-nav-panel a,
        #prem-nav-toggle span {

          transition: none !important;
        }
      }

      @media print {

        #prem-nav-panel,
        #prem-nav-overlay,
        #prem-nav-toggle {

          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    /* CREATE HAMBURGER */

    const toggle = document.createElement("button");

    toggle.id = "prem-nav-toggle";
    toggle.type = "button";

    toggle.setAttribute("aria-label", "Open navigation");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "prem-nav-panel");

    toggle.innerHTML = "<span></span><span></span><span></span>";

    originalToggle.parentNode.insertBefore(
      toggle,
      originalToggle
    );

    /* CREATE BACKDROP */

    const overlay = document.createElement("div");

    overlay.id = "prem-nav-overlay";
    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    /* CREATE NAVIGATION PANEL */

    const panel = document.createElement("div");

    panel.id = "prem-nav-panel";

    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Website navigation");
    panel.setAttribute("aria-hidden", "true");

    panel.inert = true;

    panel.innerHTML = `
      <div class="prem-nav-header">
        <div class="prem-nav-label">Navigation</div>

        <button
          id="prem-nav-close"
          type="button"
          aria-label="Close navigation">
          <span></span>
          <span></span>
        </button>
      </div>
    `;

    const menu = document.createElement("nav");

    menu.setAttribute("aria-label", "Main navigation");

    Array.from(links.values()).forEach(function (link, index) {

      link.style.setProperty(
        "--prem-nav-delay",
        (index * 45 + 60) + "ms"
      );

      if (
        new URL(link.href).pathname ===
        window.location.pathname
      ) {
        link.setAttribute("aria-current", "page");
      }

      menu.appendChild(link);
    });

    panel.appendChild(menu);
    document.body.appendChild(panel);

    const closeButton = panel.querySelector(
      "#prem-nav-close"
    );

    let isOpen = false;
    let previousOverflow = "";
    let inertElements = [];

    /* OPEN MENU */

    function openMenu() {

      if (isOpen) return;

      if (
        document.documentElement.classList.contains(
          "prem-entrance-active"
        )
      ) return;

      isOpen = true;

      previousOverflow = document.body.style.overflow;

      document.body.style.overflow = "hidden";

      panel.inert = false;

      panel.setAttribute("aria-hidden", "false");

      toggle.setAttribute("aria-expanded", "true");

      document.documentElement.classList.add(
        "prem-nav-open"
      );

      closeButton.focus({ preventScroll: true });

      inertElements = Array.from(
        document.body.children
      ).filter(function (element) {

        return (
          element !== panel &&
          element !== overlay &&
          !element.inert &&
          !["SCRIPT", "STYLE", "LINK"].includes(
            element.tagName
          )
        );
      });

      inertElements.forEach(function (element) {
        element.inert = true;
      });
    }

    /* CLOSE MENU */

    function closeMenu(restoreFocus = true) {

      if (!isOpen) return;

      isOpen = false;

      document.documentElement.classList.remove(
        "prem-nav-open"
      );

      document.body.style.overflow = previousOverflow;

      inertElements.forEach(function (element) {
        element.inert = false;
      });

      inertElements = [];

      toggle.setAttribute("aria-expanded", "false");

      if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      } else if (panel.contains(document.activeElement)) {
        document.activeElement.blur();
      }

      panel.inert = true;

      panel.setAttribute("aria-hidden", "true");
    }

    /* INTERACTIONS */

    toggle.addEventListener("click", function () {

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    closeButton.addEventListener("click", function () {
      closeMenu();
    });

    overlay.addEventListener("click", function () {
      closeMenu();
    });

    menu.addEventListener("click", function (event) {

      if (event.target.closest("a")) {
        closeMenu(false);
      }
    });

    /* KEYBOARD ACCESSIBILITY */

    document.addEventListener("keydown", function (event) {

      if (!isOpen) return;

      if (event.key === "Escape") {

        event.preventDefault();
        closeMenu();

        return;
      }

      if (event.key === "Tab") {

        const focusable = Array.from(
          panel.querySelectorAll("button, a[href]")
        );

        const first = focusable[0];

        const last = focusable[
          focusable.length - 1
        ];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {

          event.preventDefault();
          last.focus();

        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {

          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("pageshow", function (event) {

      if (event.persisted) {
        closeMenu(false);
      }
    });

    document.documentElement.classList.add(
      "prem-nav-enhanced"
    );
  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeNavigation,
      { once: true }
    );

  } else {

    initializeNavigation();
  }

})();
