// Canvas background helper for the interactive templates.
(function () {
  // Gallery previews and reduced-motion visitors get a still picture that only updates on input.
  const still = location.search.includes("preview") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.FX = function ({ draw, resize, press }) {
    const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
    const m = { x: -999, y: -999, on: false };
    let w = 0, h = 0, t = 0;
    const paint = n => { for (let i = 0; i < n; i++) draw(ctx, w, h, m, (t += 16)); };
    function fit() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (resize) resize(w, h);
      if (still) paint(90);
    }
    const move = e => { m.x = e.clientX; m.y = e.clientY; m.on = true; if (still) paint(1); };
    const leave = () => { m.x = m.y = -999; m.on = false; };
    addEventListener("pointermove", move);
    addEventListener("pointerdown", e => { move(e); if (press && !e.target.closest("a,button,.panel")) press(m); });
    document.documentElement.addEventListener("pointerleave", leave);
    addEventListener("pointercancel", leave);
    addEventListener("resize", fit);
    addEventListener("scroll", () => { if (still) paint(1); }, { passive: true });
    fit();
    if (!still) (function loop(now) { draw(ctx, w, h, m, now); requestAnimationFrame(loop); })(0);
  };
})();
