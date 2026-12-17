// Scroll effects for ChowOutdoors: progress bar, header shrink, hero parallax, reveal-on-scroll, count-up numbers.
(function () {
  var reduce =
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bar = document.getElementById("progress"),
    hdr = document.querySelector("header"),
    hero = document.querySelector(".hero,.banner");
  var queued = false;
  function frame() {
    queued = false;
    var y = window.pageYOffset || 0,
      max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar)
      bar.style.transform =
        "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (hdr) hdr.classList.toggle("small", y > 40);
    if (hero && !reduce) {
      var hh = hero.offsetHeight || 1;
      if (y < hh * 1.3) {
        hero.style.setProperty("--py", Math.min(y * 0.3, hh * 0.18) + "px");
        hero.style.setProperty(
          "--fade",
          Math.max(0, 1 - y / (hh * 0.75)).toFixed(3),
        );
        hero.style.setProperty("--lift", y * 0.18 + "px");
      }
    }
  }
  function onScroll() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(frame);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  frame();

  function count(el) {
    var to = +el.getAttribute("data-count"),
      suffix = el.getAttribute("data-suffix") || "";
    if (reduce || !to) {
      el.textContent = to + suffix;
      return;
    }
    var t0 = null,
      dur = 1200;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur),
        e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var items = [].slice.call(document.querySelectorAll(".reveal"));
  var nums = [].slice.call(document.querySelectorAll("[data-count]"));
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (e) {
      e.classList.add("in");
    });
    nums.forEach(count);
    return;
  }
  var io = new IntersectionObserver(
    function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        if (en.target.hasAttribute("data-count")) count(en.target);
        io.unobserve(en.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );
  items.forEach(function (e) {
    io.observe(e);
  });
  nums.forEach(function (e) {
    io.observe(e);
  });
})();
