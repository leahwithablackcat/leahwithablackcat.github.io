// Two small animations and the diagram tabs. The animations stay still when the visitor has asked for reduced motion.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// Hero portrait: alternate the photo and the pixel portrait, photo first. A click swaps right away.
(function portraitSwap() {
  const swap = document.querySelector(".swap");
  if (!swap) return;
  const portraits = [...swap.querySelectorAll("img")];
  const caption = document.querySelector(".portrait figcaption");
  const names = ["leah.jpg", "leah_pixel.png"];
  const SWAP_EVERY_MS = 6000;
  let shown = 0;
  let timer = null;

  function show(index) {
    shown = index;
    portraits.forEach((img, i) => {
      img.classList.toggle("is-shown", i === index);
      img.setAttribute("aria-hidden", String(i !== index));
    });
    caption.textContent = names[index];
  }

  function restart() {
    clearInterval(timer);
    if (!reduceMotion.matches) {
      timer = setInterval(() => show((shown + 1) % portraits.length), SWAP_EVERY_MS);
    }
  }

  swap.addEventListener("click", () => {
    show((shown + 1) % portraits.length);
    restart();
  });
  restart();
})();

// "Follow one request": walk a highlight down the stops while the section is on screen.
// Hovering or focusing a stop holds the highlight there.
(function requestWalk() {
  const stops = [...document.querySelectorAll(".journey .stop")];
  if (!stops.length || reduceMotion.matches) return;
  const STEP_MS = 2200;
  let current = 0;
  let timer = null;

  function activate(index) {
    current = index;
    stops.forEach((stop, i) => stop.classList.toggle("is-active", i === index));
  }

  function start() {
    stop();
    timer = setInterval(() => activate((current + 1) % stops.length), STEP_MS);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  stops.forEach((el, i) => {
    el.addEventListener("mouseenter", () => { stop(); activate(i); });
    el.addEventListener("mouseleave", start);
  });

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      activate(current);
      start();
    } else {
      stop();
    }
  }, { threshold: 0.25 }).observe(document.querySelector(".journey"));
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
