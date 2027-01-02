// HMX 3D Darkroom Canvas — silky 3D crimson & titanium light ribbons + depth particles.
// Runs at 60fps, pauses automatically when hidden or when user pauses motion.
(function () {
  "use strict";

  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g"));
  const isSmallScreen = window.innerWidth < 800;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let paused = saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let inView = true;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let time = 0;
  let accentRGB = "225, 38, 57";

  const particleCount = isSmallScreen ? 18 : 34;
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
    y: (Math.sin(i * 78.233) * 43758.5453) % 1,
    z: 0.25 + ((i * 37) % 100) / 130,
    speed: 0.08 + ((i * 19) % 10) * 0.012,
    size: 0.9 + ((i * 7) % 10) * 0.16,
    crimson: i % 3 === 0,
  })).map((p) => ({
    x: Math.abs(p.x),
    y: Math.abs(p.y),
    z: p.z,
    speed: p.speed,
    size: p.size,
    crimson: p.crimson,
  }));

  function hexToRgbString(hex) {
    if (!hex || typeof hex !== "string") return "225, 38, 57";
    const h = hex.replace("#", "").trim();
    if (h.length !== 6) return "225, 38, 57";
    const n = parseInt(h, 16);
    if (Number.isNaN(n)) return "225, 38, 57";
    return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const isMobile = window.innerWidth < 800;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (paused) drawFrame(0);
  }

  function drawRibbon(yBase, amp, freq, phase, alpha, lineWidth, isAccent) {
    ctx.beginPath();
    const steps = width < 700 ? 32 : 56;
    const parallaxY = pointerY * 26 * (isAccent ? 1 : 0.6);
    const parallaxX = pointerX * 34;

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = u * (width + 120) - 60 + parallaxX * (u - 0.5);
      const wave1 = Math.sin(u * freq + time * 0.65 + phase) * amp;
      const wave2 = Math.cos(u * (freq * 0.52) - time * 0.42 + phase * 1.4) * (amp * 0.45);
      const arch = Math.sin(u * Math.PI) * -42;
      const y = height * yBase + wave1 + wave2 + arch + parallaxY;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    const grad = ctx.createLinearGradient(0, 0, width, 0);
    const rgb = isAccent ? accentRGB : "215, 218, 226";
    grad.addColorStop(0, "rgba(" + rgb + ", 0)");
    grad.addColorStop(0.28, "rgba(" + rgb + ", " + (alpha * 0.55).toFixed(3) + ")");
    grad.addColorStop(0.68, "rgba(" + rgb + ", " + alpha.toFixed(3) + ")");
    grad.addColorStop(1, "rgba(" + rgb + ", 0)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function drawPerspectiveGrid() {
    const cx = width * 0.68 + pointerX * 28;
    const cy = height * 0.52 + pointerY * 20;
    const maxR = Math.min(width, height) * 0.56;

    // Subtle darkroom ambient crimson aura strictly anchored behind the 3D phone stage
    const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, maxR);
    glow.addColorStop(0, "rgba(" + accentRGB + ", 0.16)");
    glow.addColorStop(0.45, "rgba(" + accentRGB + ", 0.045)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Precision concentric orbital rings in 3D foreshortened perspective
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.18 + pointerX * 0.05);
    ctx.scale(1, 0.34);
    for (let r = 1; r <= 3; r++) {
      ctx.beginPath();
      ctx.arc(0, 0, 110 + r * 72, 0, Math.PI * 2);
      ctx.strokeStyle =
        r === 2 ? "rgba(" + accentRGB + ", 0.16)" : "rgba(255, 255, 255, 0.055)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawParticles(dt) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!paused) {
        p.y -= (p.speed * dt) * 0.045;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = (p.x + 0.37) % 1;
        }
      }
      const px = p.x * width + pointerX * (32 * p.z);
      const py = p.y * height + pointerY * (24 * p.z);
      const a = (0.14 + 0.34 * p.z) * (0.65 + 0.35 * Math.sin(time * 1.4 + i));
      ctx.beginPath();
      ctx.arc(px, py, p.size * p.z, 0, Math.PI * 2);
      ctx.fillStyle = p.crimson
        ? "rgba(" + accentRGB + ", " + a.toFixed(3) + ")"
        : "rgba(245, 245, 247, " + (a * 0.65).toFixed(3) + ")";
      ctx.fill();
    }
  }

  let lastTs = 0;
  function drawFrame(ts) {
    if (isSmallScreen && lastTs && ts - lastTs < 32) {
      if (!paused && inView && !document.hidden) rafId = requestAnimationFrame(drawFrame);
      return;
    }
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    if (!paused) time += dt;

    pointerX += (targetX - pointerX) * 0.06;
    pointerY += (targetY - pointerY) * 0.06;

    ctx.clearRect(0, 0, width, height);
    drawPerspectiveGrid();

    // Layered 3D crimson & metallic silk ribbons sweeping across the darkroom
    drawRibbon(0.58, 44, 4.2, 0.0, 0.38, 1.5, true);
    drawRibbon(0.61, 34, 4.8, 0.9, 0.24, 1.1, true);
    drawRibbon(0.55, 56, 3.6, 1.7, 0.14, 1.0, false);
    drawRibbon(0.64, 28, 5.4, 2.5, 0.18, 0.9, true);
    drawRibbon(0.52, 48, 3.1, 3.3, 0.10, 0.8, false);

    drawParticles(dt);

    if (!paused && inView && !document.hidden) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function start() {
    if (paused || !inView || document.hidden) {
      drawFrame(performance.now());
      return;
    }
    cancelAnimationFrame(rafId);
    lastTs = 0;
    rafId = requestAnimationFrame(drawFrame);
  }

  if ("IntersectionObserver" in window && canvas.parentElement) {
    new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (!inView) cancelAnimationFrame(rafId);
        else start();
      },
      { threshold: 0.02 }
    ).observe(canvas.parentElement);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else start();
  });

  window.HMX_SCENE = {
    setPaused(next) {
      paused = Boolean(next);
      cancelAnimationFrame(rafId);
      if (!paused) start();
      else drawFrame(performance.now());
    },
    setAccent(hex) {
      accentRGB = hexToRgbString(hex);
      if (paused) drawFrame(performance.now());
    },
  };

  function bootScene() {
    resize();
    start();
  }
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(bootScene, { timeout: 400 });
  } else {
    setTimeout(bootScene, 180);
  }
})();
