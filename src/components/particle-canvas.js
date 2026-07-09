/**
 * 浮光掠影 — Particle Canvas System (浮光)
 * Renders floating golden light motes on a full-viewport canvas.
 * Uses additive blending (globalCompositeOperation: 'lighter') for
 * ethereal glow overlap. Particles drift upward with a gentle sine-wave
 * wobble and are softly repelled by the mouse cursor.
 */

// ---------- Constants ----------
const PARTICLE_COUNT_MIN = 60;
const PARTICLE_COUNT_MAX = 80;
const PARTICLE_COLOR = '#d4b87a';           // --gold-glow
const MOUSE_REPEL_RADIUS = 100;
const MOUSE_REPEL_STRENGTH = 1.5;

/**
 * Parse the hex color once so we can inject per-particle alpha later.
 * Returns { r, g, b } in 0-255 range.
 */
function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return { r: (v >> 16) & 0xff, g: (v >> 8) & 0xff, b: v & 0xff };
}

const COLOR_RGB = hexToRgb(PARTICLE_COLOR);

// ---------- Helpers ----------

/** Random float in [min, max) */
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/** Create a single particle with random properties */
function createParticle(canvasW, canvasH, yOverride = null) {
  return {
    x: rand(0, canvasW),
    y: yOverride !== null ? yOverride : rand(0, canvasH),
    size: rand(1, 4),
    opacity: rand(0.1, 0.6),
    speed: rand(0.2, 0.8),
    wobbleAmp: rand(0.3, 1.2),     // horizontal sine amplitude (px)
    wobbleFreq: rand(0.002, 0.006), // radians per frame
    wobblePhase: rand(0, Math.PI * 2),
    // velocity adjustments from mouse repulsion (decayed each frame)
    vx: 0,
    vy: 0,
  };
}

// ---------- Main Export ----------

/**
 * Initialise the particle system.
 * Targets the `<canvas id="particle-canvas">` element which should
 * already exist in index.html.
 *
 * @returns {() => void} cleanup / destroy function
 */
export function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) {
    console.warn('[particle-canvas] canvas#particle-canvas not found');
    return () => {};
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  // ---- Reduced-motion check ----
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Size helpers ----
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();

  // ---- Particle pool ----
  const count =
    PARTICLE_COUNT_MIN +
    Math.floor(Math.random() * (PARTICLE_COUNT_MAX - PARTICLE_COUNT_MIN + 1));

  const particles = Array.from({ length: count }, () =>
    createParticle(width, height),
  );

  // ---- Mouse tracking ----
  let mouseX = -9999;
  let mouseY = -9999;

  function onMouseMove(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function onMouseLeave() {
    mouseX = -9999;
    mouseY = -9999;
  }

  // Attach to window so pointer-events: none on canvas doesn't block it
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('mouseleave', onMouseLeave, { passive: true });

  // ---- Resize handler (debounced) ----
  let resizeTimer = 0;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
    }, 150);
  }
  window.addEventListener('resize', onResize, { passive: true });

  // ---- Rendering ----
  let animId = 0;
  let frame = 0;

  /** Draw a single particle as a soft radial-gradient circle */
  function drawParticle(p) {
    const { r, g, b } = COLOR_RGB;
    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${p.opacity})`);
    grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${p.opacity * 0.5})`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    ctx.beginPath();
    ctx.fillStyle = grad;
    ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  /** One animation tick */
  function tick() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        // Wobble (horizontal sine wave)
        p.wobblePhase += p.wobbleFreq;
        const wobbleOffset = Math.sin(p.wobblePhase) * p.wobbleAmp;

        // Apply velocity from mouse repulsion (with friction)
        p.x += p.vx + wobbleOffset * 0.3;
        p.y -= p.speed + p.vy; // upward drift

        p.vx *= 0.94;
        p.vy *= 0.94;

        // Mouse repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_REPEL_RADIUS && dist > 0) {
          const force =
            ((MOUSE_REPEL_RADIUS - dist) / MOUSE_REPEL_RADIUS) *
            MOUSE_REPEL_STRENGTH;
          p.vx += (dx / dist) * force * 0.15;
          p.vy += (dy / dist) * force * 0.15;
        }

        // Respawn at bottom when exiting top (or far off sides)
        if (p.y < -p.size * 3) {
          Object.assign(p, createParticle(width, height, height + rand(5, 40)));
        }
        // Wrap horizontal
        if (p.x < -20) p.x = width + 10;
        if (p.x > width + 20) p.x = -10;
      }

      drawParticle(p);
    }

    // Reset composite mode for any future canvas operations
    ctx.globalCompositeOperation = 'source-over';

    frame++;
    animId = requestAnimationFrame(tick);
  }

  // ---- Visibility handling — pause when tab hidden ----
  function onVisibilityChange() {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      animId = requestAnimationFrame(tick);
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  // ---- Kick off ----
  if (prefersReducedMotion) {
    // Render a single static frame of scattered particles
    tick();
    cancelAnimationFrame(animId);
  } else {
    animId = requestAnimationFrame(tick);
  }

  // ---- Cleanup / Destroy ----
  return function destroyParticles() {
    cancelAnimationFrame(animId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    clearTimeout(resizeTimer);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
