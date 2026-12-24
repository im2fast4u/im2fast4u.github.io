
/* ==========================================
   PREM MEHTA — SCIENTIFIC ILLUSTRATIONS
   Version 1.0
   ========================================== */

(function () {

  "use strict";

  function initializeIllustrations() {

    const cards = document.querySelectorAll(
      ".prem-learning-card, .learning-card"
    );

    if (!cards.length) return;

    if (document.getElementById(
      "prem-science-illustration-style"
    )) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    /* ==========================================
       STYLING
       ========================================== */

    const style = document.createElement("style");

    style.id = "prem-science-illustration-style";

    style.textContent = `

      .prem-science-illustration {

        width: 100%;
        max-width: 200px;

        margin: 0 auto 22px;

        position: relative;

        pointer-events: none;

        color: inherit;
      }

      .prem-science-illustration svg {

        display: block;

        width: 100%;
        height: auto;

        overflow: visible;
      }

      /* PHYSICS */

      .prem-atom-orbit {

        transform-origin: 90px 80px;

        animation:
          premAtomSpin 8s linear infinite;
      }

      .prem-atom-nucleus {

        transform-origin: 90px 80px;

        animation:
          premNucleusPulse 2s ease-in-out infinite;
      }

      .prem-learning-card:hover
      .prem-atom-orbit,

      .learning-card:hover
      .prem-atom-orbit {

        animation-duration: 3s;
      }

      @keyframes premAtomSpin {

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes premNucleusPulse {

        50% {
          transform: scale(1.3);
          opacity: 0.7;
        }
      }

      /* MATHEMATICS */

      .prem-math-wave {

        stroke-dasharray: 8 3;

        animation:
          premWaveFlow 2s linear infinite;

        transition: stroke-width 0.3s ease;
      }

      @keyframes premWaveFlow {

        to {
          stroke-dashoffset: -44;
        }
      }

      .prem-learning-card:hover
      .prem-math-wave,

      .learning-card:hover
      .prem-math-wave {

        stroke-width: 3;
      }

      /* COMPUTER SCIENCE */

      .prem-network-node {

        animation:
          premNodePulse 2.5s ease-in-out infinite;
      }

      @keyframes premNodePulse {

        0%, 100% {
          opacity: 0.4;
        }

        50% {
          opacity: 1;
        }
      }

      .prem-learning-card:hover
      .prem-network-node,

      .learning-card:hover
      .prem-network-node {

        animation-duration: 0.8s;
      }

      /* LIGHT THEME */

      html[data-site-theme="light"]
      .prem-science-illustration {

        filter: saturate(1.1);
      }

      /* PERFORMANCE */

      .prem-science-paused * {

        animation-play-state: paused !important;
      }

      /* MOBILE */

      @media (max-width: 600px) {

        .prem-science-illustration {

          max-width: 170px;

          margin-bottom: 18px;
        }
      }

      /* ACCESSIBILITY */

      @media (prefers-reduced-motion: reduce),
             print {

        .prem-science-illustration * {

          animation: none !important;
          transition: none !important;
        }
      }

    `;

    document.head.appendChild(style);

    /* ==========================================
       SVG UTILITIES
       ========================================== */

    const SVG_NS = "http://www.w3.org/2000/svg";

    function svgElement(tag, attributes, parent) {

      const element = document.createElementNS(
        SVG_NS,
        tag
      );

      Object.entries(attributes).forEach(
        function ([name, value]) {

          element.setAttribute(name, value);
        }
      );

      if (parent) parent.appendChild(element);

      return element;
    }

    function createIllustration(subject) {

      const wrapper = document.createElement("div");

      wrapper.className =
        "prem-science-illustration";

      wrapper.dataset.subject = subject;

      wrapper.setAttribute("aria-hidden", "true");

      const svg = svgElement(

        "svg",

        {
          viewBox: "0 0 180 160",
          focusable: "false"
        },

        wrapper
      );

      return { wrapper, svg };
    }

    /* ==========================================
       PHYSICS — ANIMATED ATOM
       ========================================== */

    function createPhysics() {

      const illustration =
        createIllustration("physics");

      const svg = illustration.svg;

      const definitions = svgElement(
        "defs", {}, svg
      );

      const gradient = svgElement(

        "radialGradient",

        {
          id: "prem-atom-halo"
        },

        definitions
      );

      svgElement(

        "stop",

        {
          offset: "0%",
          "stop-color": "#ff006e",
          "stop-opacity": "0.15"
        },

        gradient
      );

      svgElement(

        "stop",

        {
          offset: "100%",
          "stop-color": "#ff006e",
          "stop-opacity": "0"
        },

        gradient
      );

      svgElement(

        "circle",

        {
          cx: 90,
          cy: 80,
          r: 76,
          fill: "url(#prem-atom-halo)"
        },

        svg
      );

      const orbitGroup = svgElement(

        "g",

        {
          class: "prem-atom-orbit"
        },

        svg
      );

      [0, 60, 120].forEach(

        function (angle, index) {

          const orbit = svgElement(

            "g",

            {
              transform:
                `rotate(${angle} 90 80)`
            },

            orbitGroup
          );

          svgElement(

            "ellipse",

            {
              cx: 90,
              cy: 80,
              rx: 70,
              ry: 25,
              fill: "none",
              stroke: "#ff006e",
              "stroke-width": 1.3
            },

            orbit
          );

          const electron = svgElement(

            "circle",

            {
              r: 4,
              fill: "#ff70b0"
            },

            orbit
          );

          svgElement(

            "animateMotion",

            {
              path:
                "M160 80 " +
                "A70 25 0 1 1 20 80 " +
                "A70 25 0 1 1 160 80",

              dur: `${3 + index * 0.5}s`,

              begin: `${-index * 0.8}s`,

              repeatCount: "indefinite"
            },

            electron
          );
        }
      );

      svgElement(

        "circle",

        {
          cx: 90,
          cy: 80,
          r: 9,
          fill: "#ff006e",
          class: "prem-atom-nucleus"
        },

        svg
      );

      return illustration;
    }

    /* ==========================================
       MATHEMATICS — ANIMATED SINE WAVES
       ========================================== */

    const mathematicsIllustrations = [];

    function createMathematics() {

      const illustration =
        createIllustration("mathematics");

      const svg = illustration.svg;

      const grid = svgElement(

        "g",

        {
          stroke: "currentColor",
          opacity: 0.09
        },

        svg
      );

      for (let x = 10; x <= 170; x += 20) {

        svgElement(

          "line",

          {
            x1: x,
            x2: x,
            y1: 10,
            y2: 150
          },

          grid
        );
      }

      for (let y = 20; y <= 140; y += 20) {

        svgElement(

          "line",

          {
            x1: 10,
            x2: 170,
            y1: y,
            y2: y
          },

          grid
        );
      }

      /* COORDINATE AXES */

      svgElement(

        "path",

        {
          d: "M10 80 H170 M90 10 V150",
          stroke: "currentColor",
          opacity: 0.4,
          fill: "none"
        },

        svg
      );

      /* SECONDARY WAVE */

      const secondaryWave = svgElement(

        "path",

        {
          fill: "none",
          stroke: "#ff006e",
          "stroke-width": 1.1,
          opacity: 0.3
        },

        svg
      );

      /* PRIMARY WAVE */

      const primaryWave = svgElement(

        "path",

        {
          fill: "none",
          stroke: "#ff006e",
          "stroke-width": 2.2,
          class: "prem-math-wave"
        },

        svg
      );

      /* TRACKING POINT */

      const dot = svgElement(

        "circle",

        {
          r: 4,
          fill: "#ff70b0"
        },

        svg
      );

      const equation = svgElement(

        "text",

        {
          x: 90,
          y: 148,
          "font-size": 10,
          "text-anchor": "middle",
          fill: "currentColor",
          opacity: 0.6
        },

        svg
      );

      equation.textContent = "y = sin(x)";

      mathematicsIllustrations.push({

        wrapper: illustration.wrapper,

        primaryWave,

        secondaryWave,

        dot,

        visible: true
      });

      return illustration;
    }

    /* ==========================================
       COMPUTER SCIENCE — NEURAL NETWORK
       ========================================== */

    function createComputerScience() {

      const illustration =
        createIllustration("computer-science");

      const svg = illustration.svg;

      const layers = [

        [
          { x: 20, y: 40 },
          { x: 20, y: 80 },
          { x: 20, y: 120 }
        ],

        [
          { x: 90, y: 20 },
          { x: 90, y: 60 },
          { x: 90, y: 100 },
          { x: 90, y: 140 }
        ],

        [
          { x: 160, y: 55 },
          { x: 160, y: 105 }
        ]
      ];

      let index = 0;

      /* NETWORK CONNECTIONS */

      for (
        let layer = 0;
        layer < layers.length - 1;
        layer++
      ) {

        layers[layer].forEach(function (a) {

          layers[layer + 1].forEach(function (b) {

            svgElement(

              "line",

              {
                x1: a.x,
                y1: a.y,
                x2: b.x,
                y2: b.y,
                stroke: "#ff006e",
                "stroke-width": 0.8,
                opacity: 0.22
              },

              svg
            );

            /* TRAVELING DATA PULSE */

            const pulse = svgElement(

              "circle",

              {
                r: 2.1,
                fill: "#ff80ba"
              },

              svg
            );

            svgElement(

              "animateMotion",

              {
                path:
                  `M${a.x} ${a.y} ` +
                  `L${b.x} ${b.y}`,

                dur:
                  `${1.4 + (index % 4) * 0.35}s`,

                begin:
                  `${-index * 0.23}s`,

                repeatCount: "indefinite"
              },

              pulse
            );

            index++;
          });
        });
      }

      /* NETWORK NODES */

      layers.flat().forEach(

        function (node, index) {

          svgElement(

            "circle",

            {
              cx: node.x,
              cy: node.y,
              r: 10,
              fill: "#ff006e",
              opacity: 0.08
            },

            svg
          );

          const circle = svgElement(

            "circle",

            {
              cx: node.x,
              cy: node.y,
              r: 5,
              fill: "#ff006e",
              class: "prem-network-node"
            },

            svg
          );

          circle.style.animationDelay =
            `${index * 0.24}s`;
        }
      );

      return illustration;
    }

    /* ==========================================
       IDENTIFY AND UPDATE LEARNING CARDS
       ========================================== */

    const illustrations = [];

    cards.forEach(function (card) {

      if (
        card.querySelector(
          ".prem-science-illustration"
        )
      ) return;

      const heading = card.querySelector(
        "h1, h2, h3, h4"
      );

      const title = (

        heading
          ? heading.textContent
          : card.textContent

      ).trim().toLowerCase();

      let illustration = null;

      if (title.includes("computer science")) {

        illustration = createComputerScience();

      } else if (title.includes("physics")) {

        illustration = createPhysics();

      } else if (
        title.includes("mathematics") ||
        title === "math"
      ) {

        illustration = createMathematics();
      }

      if (!illustration) return;

      card.prepend(illustration.wrapper);

      illustrations.push(illustration);
    });

    /* ==========================================
       MATHEMATICS ANIMATION LOOP
       ========================================== */

    let animationFrame = null;

    function drawWaves(time) {

      const phase = reducedMotion.matches

        ? 0

        : time * 0.0015;

      mathematicsIllustrations.forEach(

        function (item) {

          if (!item.visible) return;

          let primaryPath = "";
          let secondaryPath = "";

          for (
            let x = 10;
            x <= 170;
            x += 2
          ) {

            const angle =

              ((x - 10) / 160) *
              Math.PI * 4;

            const primaryY =

              80 - 36 *
              Math.sin(angle - phase);

            const secondaryY =

              80 - 22 *
              Math.sin(angle + phase);

            const command =
              x === 10 ? "M" : "L";

            primaryPath +=
              `${command}${x} ${primaryY} `;

            secondaryPath +=
              `${command}${x} ${secondaryY} `;
          }

          item.primaryWave.setAttribute(
            "d",
            primaryPath
          );

          item.secondaryWave.setAttribute(
            "d",
            secondaryPath
          );

          item.dot.setAttribute("cx", 90);

          item.dot.setAttribute(

            "cy",

            80 - 36 *
            Math.sin(2 * Math.PI - phase)
          );
        }
      );
    }

    function animate(time) {

      animationFrame = null;

      if (
        document.hidden ||
        reducedMotion.matches
      ) return;

      drawWaves(time);

      if (
        mathematicsIllustrations.some(
          item => item.visible
        )
      ) {

        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    function startWaves() {

      if (
        animationFrame === null &&
        !document.hidden &&
        !reducedMotion.matches &&
        mathematicsIllustrations.some(
          item => item.visible
        )
      ) {

        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    function stopWaves() {

      if (animationFrame !== null) {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;
      }
    }

    /* ==========================================
       PERFORMANCE MANAGEMENT
       ========================================== */

    function updateAnimationState() {

      illustrations.forEach(

        function (illustration) {

          const paused =

            document.hidden ||

            reducedMotion.matches ||

            illustration.wrapper.dataset.visible
              === "false";

          illustration.wrapper.classList.toggle(
            "prem-science-paused",
            paused
          );

          if (paused) {

            if (
              typeof illustration.svg.pauseAnimations
                === "function"
            ) {

              illustration.svg.pauseAnimations();
            }

          } else {

            if (
              typeof illustration.svg.unpauseAnimations
                === "function"
            ) {

              illustration.svg.unpauseAnimations();
            }
          }
        }
      );

      if (
        document.hidden ||
        reducedMotion.matches
      ) {

        stopWaves();

      } else {

        startWaves();
      }
    }

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(

        function (entries) {

          entries.forEach(function (entry) {

            entry.target.dataset.visible =
              String(entry.isIntersecting);

            mathematicsIllustrations.forEach(

              function (item) {

                if (
                  item.wrapper === entry.target
                ) {

                  item.visible =
                    entry.isIntersecting;
                }
              }
            );
          });

          updateAnimationState();
        },

        {
          threshold: 0.01
        }
      );

      illustrations.forEach(

        function (illustration) {

          observer.observe(
            illustration.wrapper
          );
        }
      );
    }

    document.addEventListener(

      "visibilitychange",

      updateAnimationState
    );

    reducedMotion.addEventListener(

      "change",

      function () {

        if (reducedMotion.matches) {

          drawWaves(0);
        }

        updateAnimationState();
      }
    );

    /* INITIALIZE */

    drawWaves(0);

    updateAnimationState();
  }

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeIllustrations,

      { once: true }
    );

  } else {

    initializeIllustrations();
  }

})();
