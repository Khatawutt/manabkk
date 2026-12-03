/* MANA Christmas theme: falling snow + festive accents.
   Turns itself off at END (Thai time). To end the season early, change END
   or remove the <script src="/js/xmas.js"> line from the pages. */
(function () {
  var END = new Date("2027-01-01T00:00:00+07:00");
  if (Date.now() >= END.getTime()) return;
  document.documentElement.classList.add("xmas");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  function start() {
    var c = document.createElement("canvas");
    c.className = "xmas-snow";
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, flakes = [];

    function make(top) {
      var r = Math.random() * 2.2 + 0.8;
      return {
        x: Math.random() * w,
        y: top ? -10 : Math.random() * h,
        r: r,
        vy: r * 0.35 + Math.random() * 0.5 + 0.25,
        sway: Math.random() * 0.8 + 0.2,
        ph: Math.random() * Math.PI * 2,
        a: Math.random() * 0.45 + 0.35
      };
    }
    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(140, Math.max(40, w / 9)));
      while (flakes.length < n) flakes.push(make(false));
      flakes.length = n;
    }
    resize();
    window.addEventListener("resize", resize);

    var t = 0, running = true;
    function frame() {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy;
        f.x += Math.sin(t * 1.5 + f.ph) * f.sway * 0.5 + 0.15;
        if (f.y > h + 5) { flakes[i] = make(true); continue; }
        if (f.x > w + 5) f.x = -5;
        if (f.x < -5) f.x = w + 5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255," + f.a + ")";
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", function () {
      var was = running;
      running = !document.hidden;
      if (running && !was) requestAnimationFrame(frame);
    });
    requestAnimationFrame(frame);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
