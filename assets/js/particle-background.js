/* ==========================================
   PREM MEHTA — INTERACTIVE PARTICLE BACKGROUND
   ========================================== */

(function () {

  "use strict";

  function initializeParticles() {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    if (document.getElementById("prem-particle-canvas")) {
      return;
    }

    /* CONFIGURATION */

    const MAX_PARTICLES = 85;
    const MOBILE_PARTICLES = 30;
    const CONNECTION_DISTANCE = 120;
    const CURSOR_RADIUS = 110;
    const PARTICLE_SPEED = 0.35;

    /* STYLING */

    const style = document.createElement("style");

    style.textContent = `

      #prem-particle-canvas {

        position: fixed;
        inset: 0;

        width: 100%;
        height: 100%;

        pointer-events: none;

        z-index: 0;

        opacity: 0.75;
      }

      html.prem-entrance-active
      #prem-particle-canvas {

        visibility: hidden;
      }

      @media (prefers-reduced-motion: reduce),
             print {

        #prem-particle-canvas {

          display: none !important;
        }
      }

    `;

    document.head.appendChild(style);

    /* CREATE CANVAS */

    const canvas = document.createElement("canvas");

    canvas.id = "prem-particle-canvas";

    canvas.setAttribute("aria-hidden", "true");

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    document.body.prepend(canvas);

    let width = 0;
    let height = 0;

    let particles = [];

    let mouse = null;

    let frame = null;
    let lastTime = null;

    let lightTheme = false;

    /* THEME DETECTION */

    function updateTheme() {

      lightTheme =
        document.documentElement.getAttribute(
          "data-site-theme"
        ) === "light";
    }

    updateTheme();

    const themeObserver = new MutationObserver(
      updateTheme
    );

    themeObserver.observe(
      document.documentElement,
      {
        attributes: true,
        attributeFilter: ["data-site-theme"]
      }
    );

    /* PARTICLE CREATION */

    function createParticle() {

      return {

        x: Math.random() * width,
        y: Math.random() * height,

        vx:
          (Math.random() - 0.5) *
          PARTICLE_SPEED * 2,

        vy:
          (Math.random() - 0.5) *
          PARTICLE_SPEED * 2,

        radius:
          Math.random() * 1.4 + 0.6
      };
    }

    /* RESPONSIVE CANVAS */

    function resize() {

      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = width < 768;

      const maximum = mobile
        ? MOBILE_PARTICLES
        : MAX_PARTICLES;

      const count = Math.min(

        maximum,

        Math.max(
          15,
          Math.floor(width * height / 15000)
        )
      );

      particles = Array.from(
        { length: count },
        createParticle
      );
    }

    resize();

    /* CURSOR INTERACTION */

    window.addEventListener(

      "pointermove",

      function (event) {

        if (event.pointerType === "touch") return;

        mouse = {

          x: event.clientX,
          y: event.clientY
        };
      },

      { passive: true }
    );

    function clearMouse() {

      mouse = null;
    }

    document.documentElement.addEventListener(
      "pointerleave",
      clearMouse
    );

    window.addEventListener(
      "blur",
      clearMouse
    );

    /* PARTICLE MOVEMENT */

    function updateParticles(dt) {

      particles.forEach(function (particle) {

        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;

        if (mouse) {

          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;

          const distance = Math.hypot(dx, dy);

          if (
            distance < CURSOR_RADIUS &&
            distance > 1
          ) {

            const force =
              (1 - distance / CURSOR_RADIUS) *
              0.65;

            particle.x +=
              (dx / distance) * force * dt;

            particle.y +=
              (dy / distance) * force * dt;
          }
        }

        /* BOUNCE AT SCREEN EDGES */

        if (particle.x < 0) {

          particle.x = 0;
          particle.vx = Math.abs(particle.vx);

        } else if (particle.x > width) {

          particle.x = width;
          particle.vx = -Math.abs(particle.vx);
        }

        if (particle.y < 0) {

          particle.y = 0;
          particle.vy = Math.abs(particle.vy);

        } else if (particle.y > height) {

          particle.y = height;
          particle.vy = -Math.abs(particle.vy);
        }
      });
    }

    /* DRAW CONNECTING LINES */

    function drawConnections() {

      ctx.lineWidth = 0.7;

      const rgb = lightTheme
        ? "160, 0, 70"
        : "255, 70, 150";

      for (let i = 0; i < particles.length; i++) {

        for (
          let j = i + 1;
          j < particles.length;
          j++
        ) {

          const a = particles[i];
          const b = particles[j];

          const distance = Math.hypot(
            a.x - b.x,
            a.y - b.y
          );

          if (distance < CONNECTION_DISTANCE) {

            const opacity =

              (1 - distance / CONNECTION_DISTANCE) *
              0.22;

            ctx.strokeStyle =
              `rgba(${rgb}, ${opacity})`;

            ctx.beginPath();

            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.stroke();
          }
        }
      }
    }

    /* DRAW PARTICLES */

    function drawParticles() {

      ctx.fillStyle = lightTheme

        ? "rgba(192, 0, 85, 0.65)"

        : "rgba(255, 75, 155, 0.70)";

      particles.forEach(function (particle) {

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });
    }

    /* ANIMATION LOOP */

    function animate(time) {

      frame = null;

      if (
        document.hidden ||
        reducedMotion.matches
      ) {

        lastTime = null;
        return;
      }

      const dt = lastTime === null

        ? 1

        : Math.min(
            (time - lastTime) / 16.67,
            2
          );

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      updateParticles(dt);

      drawConnections();

      drawParticles();

      frame = requestAnimationFrame(animate);
    }

    /* PERFORMANCE MANAGEMENT */

    function start() {

      if (
        frame === null &&
        !document.hidden &&
        !reducedMotion.matches
      ) {

        lastTime = null;

        frame = requestAnimationFrame(animate);
      }
    }

    function stop() {

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;
      }

      lastTime = null;
    }

    document.addEventListener(

      "visibilitychange",

      function () {

        if (document.hidden) {

          stop();

        } else {

          start();
        }
      }
    );

    reducedMotion.addEventListener(

      "change",

      function (event) {

        if (event.matches) {

          stop();

          ctx.clearRect(0, 0, width, height);

        } else {
          start();
        }
      }
    );

    window.addEventListener(
      "resize",
      resize,
      { passive: true }
    );

    start();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeParticles,
      { once: true }
    );

  } else {

    initializeParticles();
  }

})();

/* ENHANCED CONSTELLATION VISIBILITY */

(function () {

  const style = document.createElement("style");

  style.textContent = `

    #prem-particle-canvas {

      opacity: 1 !important;

      filter: brightness(1.4);

    }

    html[data-site-theme="light"]
    #prem-particle-canvas {

      filter: contrast(1.3);

    }

  `;

  document.head.appendChild(style);

})();
