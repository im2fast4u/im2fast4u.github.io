
/* ==========================================
   PREM MEHTA — ADVANCED CINEMATIC OPENING
   Version 2.0
   Duration: 5.5 seconds
   ========================================== */

(function () {

  "use strict";

  const SESSION_KEY = "prem-website-entered";
  const DURATION = 5500;

  const root = document.documentElement;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  /* SESSION MANAGEMENT */

  try {

    if (
      sessionStorage.getItem(SESSION_KEY) === "true"
    ) return;

  } catch (error) {

    // Continue if session storage is unavailable.

  }

  root.classList.add("prem-entrance-active");

  /* INITIALIZATION */

  function initializeEntrance() {

    if (document.getElementById("prem-entrance")) {
      return;
    }

    const overlay = document.createElement("div");

    overlay.id = "prem-entrance";

    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute(
      "aria-label",
      "Welcome to Prem Mehta's website"
    );

    overlay.innerHTML = `

      <canvas
        id="prem-cinematic-canvas"
        aria-hidden="true">
      </canvas>

      <button
        id="prem-cinematic-skip"
        type="button">
        Skip Intro →
      </button>

      <div class="prem-cinematic-content">

        <h1 class="prem-entrance-name">
          Prem Mehta
        </h1>

        <button
          class="prem-enter-button"
          type="button"
          aria-label="Enter website">
          →
        </button>

      </div>

      <div
        id="prem-cinematic-progress"
        aria-hidden="true">
      </div>

    `;

    document.body.appendChild(overlay);

    const canvas = overlay.querySelector(
      "#prem-cinematic-canvas"
    );

    const ctx = canvas.getContext("2d");

    const content = overlay.querySelector(
      ".prem-cinematic-content"
    );

    const enterButton = overlay.querySelector(
      ".prem-enter-button"
    );

    const skipButton = overlay.querySelector(
      "#prem-cinematic-skip"
    );

    const progress = overlay.querySelector(
      "#prem-cinematic-progress"
    );

    /* DISABLE BACKGROUND INTERACTION */

    const previousInert = new Map();

    Array.from(document.body.children).forEach(
      function (element) {

        if (element === overlay) return;

        previousInert.set(
          element,
          element.inert
        );

        element.inert = true;
      }
    );

    skipButton.focus({
      preventScroll: true
    });

    /* ANIMATION STATE */

    let width = 0;
    let height = 0;

    let frame = null;
    let startTime = null;

    let finished = false;
    let exiting = false;

    let stars = [];
    let galaxy = [];

    /* UTILITY FUNCTIONS */

    function clamp(value, min, max) {

      return Math.max(
        min,
        Math.min(max, value)
      );
    }

    function fade(time, start, end) {

      const value = clamp(
        (time - start) / (end - start),
        0,
        1
      );

      return value * value * (3 - 2 * value);
    }

    function dot(x, y, radius, opacity, color) {

      if (!ctx || opacity <= 0) return;

      ctx.beginPath();

      ctx.arc(
        x,
        y,
        Math.max(0.1, radius),
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(${color}, ${clamp(opacity, 0, 1)})`;

      ctx.fill();
    }

    /* RESPONSIVE CANVAS */

    function resize() {

      if (!ctx) return;

      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );

      const mobile = width < 768;

      const starCount = mobile ? 100 : 220;

      const galaxyCount = mobile ? 350 : 850;

      stars = Array.from(

        { length: starCount },

        function () {

          return {

            angle: Math.random() * Math.PI * 2,

            radius: Math.random(),

            size: Math.random() * 1.5 + 0.3,

            depth: Math.random()
          };
        }
      );

      galaxy = Array.from(

        { length: galaxyCount },

        function (_, index) {

          return {

            radius: Math.pow(
              Math.random(),
              0.75
            ),

            angle:
              (index % 3) *
              Math.PI * 2 / 3,

            jitter:
              (Math.random() - 0.5) * 0.7,

            size:
              Math.random() * 1.4 + 0.3
          };
        }
      );
    }

    resize();

    window.addEventListener(
      "resize",
      resize,
      { passive: true }
    );

    /* ==========================================
       SCENE 1 — PARTICLE EMERGENCE
       ========================================== */

    function drawStars(time) {

      const scale = Math.min(width, height);

      const cx = width / 2;
      const cy = height / 2;

      const appearance = fade(time, 0, 0.6);

      const disappearance =
        1 - fade(time, 4.2, 5.2);

      stars.forEach(function (star) {

        const distance =

          star.radius * scale *

          (
            0.35 +
            Math.min(time, 1.2) * 0.55
          );

        const x =
          cx + Math.cos(star.angle) * distance;

        const y =
          cy + Math.sin(star.angle) * distance;

        const opacity =

          appearance *

          disappearance *

          (0.2 + star.depth * 0.6);

        const color = star.depth > 0.7

          ? "255, 100, 170"

          : "235, 235, 255";

        dot(
          x,
          y,
          star.size,
          opacity,
          color
        );
      });
    }

    /* ==========================================
       SCENE 2 — ROTATING ATOM
       ========================================== */

    function drawAtom(time) {

      const opacity =

        fade(time, 0.6, 1.1) *

        (1 - fade(time, 2.1, 2.6));

      if (opacity <= 0) return;

      const scale = Math.min(width, height);

      const orbitX = scale * 0.29;
      const orbitY = scale * 0.105;

      ctx.save();

      ctx.translate(width / 2, height / 2);

      ctx.rotate(time * 0.7);

      for (let i = 0; i < 3; i++) {

        ctx.save();

        ctx.rotate(i * Math.PI / 3);

        ctx.beginPath();

        ctx.ellipse(

          0, 0,

          orbitX, orbitY,

          0, 0,

          Math.PI * 2
        );

        ctx.strokeStyle =
          `rgba(255, 0, 110, ${opacity * 0.75})`;

        ctx.lineWidth = 1.5;

        ctx.stroke();

        const angle =
          time * (2 + i * 0.3) + i * 2;

        const x = Math.cos(angle) * orbitX;

        const y = Math.sin(angle) * orbitY;

        dot(
          x, y, 8,
          opacity * 0.12,
          "255, 0, 110"
        );

        dot(
          x, y, 4,
          opacity,
          "255, 120, 190"
        );

        ctx.restore();
      }

      /* NUCLEUS GLOW */

      dot(
        0, 0, 20,
        opacity * 0.07,
        "255, 0, 110"
      );

      dot(
        0, 0, 8,
        opacity,
        "255, 70, 150"
      );

      ctx.restore();
    }

    /* ==========================================
       SCENE 3 — SCIENTIFIC EQUATIONS
       ========================================== */

    function drawEquations(time) {

      const opacity =

        fade(time, 1.8, 2.3) *

        (1 - fade(time, 3.1, 3.6));

      if (opacity <= 0) return;

      const equations = [

        "E = mc²",

        "∫ f(x) dx",

        "ψ(x,t)",

        "F = ma",

        "∇ · E = ρ/ε₀",

        "eⁱπ + 1 = 0"
      ];

      const mobile = width < 600;

      const fontSize = mobile ? 14 : 22;

      ctx.save();

      ctx.font =
        `italic ${fontSize}px Georgia`;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      equations.forEach(

        function (equation, index) {

          const angle =

            index * Math.PI / 3 +

            time * 0.12;

          const x =

            width / 2 +

            Math.cos(angle) * width * 0.29;

          const y =

            height / 2 +

            Math.sin(angle) * height * 0.27;

          ctx.fillStyle =
            `rgba(255, 180, 220, ${opacity * 0.85})`;

          ctx.fillText(equation, x, y);
        }
      );

      ctx.restore();
    }

    /* ==========================================
       SCENE 4 — SPIRAL GALAXY
       ========================================== */

    function drawGalaxy(time) {

      const opacity =

        fade(time, 2.7, 3.3) *

        (1 - fade(time, 4.3, 4.9));

      if (opacity <= 0) return;

      const cx = width / 2;
      const cy = height / 2;

      const scale = Math.min(width, height);

      const zoom =
        0.75 + fade(time, 2.7, 4.5) * 0.25;

      galaxy.forEach(function (particle) {

        const angle =

          particle.angle +

          particle.radius * 5 +

          particle.jitter +

          time * 0.35;

        const radius =

          particle.radius *

          scale * 0.53 * zoom;

        const x =
          cx + Math.cos(angle) * radius;

        const y =
          cy + Math.sin(angle) * radius * 0.48;

        const color = particle.radius < 0.2

          ? "255, 225, 245"

          : "255, 65, 150";

        dot(

          x,

          y,

          particle.size,

          opacity *
            (1 - particle.radius * 0.65),

          color
        );
      });

      /* GALACTIC CORE */

      dot(
        cx, cy, 22,
        opacity * 0.06,
        "255, 100, 180"
      );

      dot(
        cx, cy, 12,
        opacity * 0.2,
        "255, 180, 220"
      );

      dot(
        cx, cy, 6,
        opacity,
        "255, 235, 245"
      );
    }

    /* ==========================================
       SCENE 5 — PREM MEHTA
       ========================================== */

    function showFinalTitle() {

      content.classList.add(
        "prem-cinematic-visible"
      );

      enterButton.disabled = false;
    }

    function finishAnimation() {

      if (finished || exiting) return;

      finished = true;

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;
      }

      if (ctx) {

        ctx.clearRect(
          0, 0, width, height
        );
      }

      progress.style.transform =
        "scaleX(1)";

      showFinalTitle();
    }

    /* ==========================================
       MASTER CINEMATIC TIMELINE
       ========================================== */

    function animate(now) {

      if (exiting || finished) return;

      if (startTime === null) {

        startTime = now;
      }

      const elapsed = now - startTime;

      const time = elapsed / 1000;

      ctx.clearRect(
        0, 0, width, height
      );

      drawStars(time);

      drawAtom(time);

      drawEquations(time);

      drawGalaxy(time);

      if (time >= 4.5) {

        showFinalTitle();
      }

      progress.style.transform =

        `scaleX(${clamp(
          elapsed / DURATION,
          0,
          1
        )})`;

      if (elapsed < DURATION) {

        frame = requestAnimationFrame(animate);

      } else {

        finishAnimation();
      }
    }

    /* ==========================================
       ENTER WEBSITE
       ========================================== */

    function enterWebsite() {

      if (exiting) return;

      exiting = true;

      try {

        sessionStorage.setItem(
          SESSION_KEY,
          "true"
        );

      } catch (error) {

        // Allow entry even without storage.

      }

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;
      }

      clearTimeout(safetyTimer);

      overlay.classList.add(
        "prem-entrance-exit"
      );

      const exitDuration =
        reducedMotion.matches ? 0 : 650;

      setTimeout(function () {

        overlay.remove();

        previousInert.forEach(

          function (value, element) {

            element.inert = value;
          }
        );

        root.classList.remove(
          "prem-entrance-active"
        );

        document.body.classList.add(
          "prem-home-reveal"
        );

        window.removeEventListener(
          "resize",
          resize
        );

        document.removeEventListener(
          "keydown",
          handleKeyboard
        );

        reducedMotion.removeEventListener(
          "change",
          handleMotionChange
        );

        document.removeEventListener(
          "visibilitychange",
          handleVisibility
        );

        const heading = document.querySelector(
          ".prem-hero h1"
        );

        if (heading) {

          heading.setAttribute(
            "tabindex",
            "-1"
          );

          heading.focus({
            preventScroll: true
          });
        }

      }, exitDuration);
    }

    /* ==========================================
       KEYBOARD AND ACCESSIBILITY
       ========================================== */

    function handleKeyboard(event) {

      if (event.key === "Escape") {

        enterWebsite();
      }

      if (event.key === "Tab") {

        const buttons = [

          skipButton,

          enterButton

        ].filter(function (button) {

          return !button.disabled;
        });

        const first = buttons[0];

        const last =
          buttons[buttons.length - 1];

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
    }

    function handleMotionChange(event) {

      if (event.matches) {

        finishAnimation();
      }
    }

    function handleVisibility() {

      if (document.hidden) {

        finishAnimation();
      }
    }

    enterButton.disabled = true;

    enterButton.addEventListener(
      "click",
      enterWebsite
    );

    skipButton.addEventListener(
      "click",
      enterWebsite
    );

    document.addEventListener(
      "keydown",
      handleKeyboard
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    reducedMotion.addEventListener(
      "change",
      handleMotionChange
    );

    /* FAILSAFE */

    const safetyTimer = setTimeout(

      finishAnimation,

      DURATION + 1500
    );

    /* START CINEMATIC */

    if (reducedMotion.matches || !ctx) {

      finishAnimation();

    } else {

      frame = requestAnimationFrame(animate);
    }
  }

  /* START AFTER DOCUMENT LOAD */

  function startEntrance() {

    try {

      initializeEntrance();

    } catch (error) {

      console.error(
        "Cinematic entrance error:",
        error
      );

      const overlay = document.getElementById(
        "prem-entrance"
      );

      if (overlay) overlay.remove();

      root.classList.remove(
        "prem-entrance-active"
      );

      Array.from(document.body.children).forEach(
        function (element) {

          element.inert = false;
        }
      );
    }
  }

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      startEntrance,

      { once: true }
    );

  } else {

    startEntrance();
  }

})();
