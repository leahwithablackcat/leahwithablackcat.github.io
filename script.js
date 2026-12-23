// Small bits of motion and the diagram tabs. Nothing moves on its own for more than five seconds
// unless the visitor can pause it, and nothing does if they've asked for reduced motion.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Hero portrait: alternate the photo and the pixel portrait, photo first. A click on the portrait
// swaps right away, and the pause button stops the alternating.
(function portraitSwap() {
  const swap = document.querySelector(".swap");
  if (!swap) return;
  const portraits = [...swap.querySelectorAll("img")];
  const fileName = document.querySelector(".portrait .file");
  const pauseButton = document.querySelector(".portrait .pause");
  const names = ["leah.jpg", "leah_pixel.png"];
  const SWAP_EVERY_MS = 6000;
  let shown = 0;
  let timer = null;
  let paused = reduceMotion.matches;

  function show(index) {
    shown = index;
    portraits.forEach((img, i) => {
      img.classList.toggle("is-shown", i === index);
      img.setAttribute("aria-hidden", String(i !== index));
    });
    fileName.textContent = names[index];
  }

  function restart() {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => show((shown + 1) % portraits.length), SWAP_EVERY_MS);
    pauseButton.textContent = paused ? "play" : "pause";
    pauseButton.setAttribute("aria-label", paused ? "Play portrait swap" : "Pause portrait swap");
  }

  swap.addEventListener("click", () => {
    show((shown + 1) % portraits.length);
    restart();
  });
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    restart();
  });
  pauseButton.hidden = false;
  restart();
})();

// "Follow one request": highlight the stop that's at the middle of the screen as the visitor scrolls.
(function requestWalk() {
  const middle = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-active", e.isIntersecting));
  }, { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll(".journey .stop").forEach((stop) => middle.observe(stop));
})();

// The pixel cat hops when it scrolls into view or its tab opens, then sits still.
(function catHop() {
  const inView = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-hopping", e.isIntersecting));
  });
  document.querySelectorAll(".cat.perched").forEach((cat) => inView.observe(cat));
})();

// Platform diagrams: click a tab or use the arrow keys to switch, following the WAI-ARIA tabs pattern.
(function diagramTabs() {
  const tabs = [...document.querySelectorAll('.dg-tabs [role="tab"]')];
  if (!tabs.length) return;

  function select(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
})();
