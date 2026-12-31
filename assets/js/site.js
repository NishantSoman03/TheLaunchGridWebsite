(function () {
  var root = document.documentElement;
  var body = document.body;
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("primaryNav");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scrollQueued = false;
  var progressFill = null;

  function refreshHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function refreshScrollProgress() {
    if (!progressFill) return;
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressFill.style.transform = "scaleX(" + progress + ")";
  }

  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      refreshHeader();
      refreshScrollProgress();
      scrollQueued = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  refreshHeader();

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.innerHTML = open
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      });
    });
  }

  if (reduceMotion) return;

  // The first screen arrives in a short sequence; the headline is never held back by a loader.
  root.classList.add("motion-ready");

  // Branded curtain for a clean hand-off between the site's static HTML pages.
  var curtain = document.createElement("div");
  curtain.className = "page-transition";
  curtain.setAttribute("aria-hidden", "true");
  body.appendChild(curtain);
  root.classList.add("page-entering");
  window.setTimeout(function () {
    root.classList.remove("page-entering");
  }, 820);

  // A thin progress line gives a quiet indication of the page's scroll position.
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  body.appendChild(progress);
  progressFill = progress.firstElementChild;
  refreshScrollProgress();

  // Set a small stagger within each group so cards and process steps arrive in order.
  document.querySelectorAll(".card-grid, .numbered-list").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (item, index) {
      item.classList.add("reveal");
      item.style.setProperty("--reveal-delay", Math.min(index, 4) * 85 + "ms");
    });
  });

  document.querySelectorAll(".footer-grid > *").forEach(function (item, index) {
    item.classList.add("reveal");
    item.style.setProperty("--reveal-delay", index * 90 + "ms");
  });

  if ("IntersectionObserver" in window) {
    root.classList.add("js-motion");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -55px 0px" });

    document.querySelectorAll(".reveal").forEach(function (element) {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  function normalisePath(path) {
    return path.replace(/\/index\.html$/i, "/");
  }

  // Keep ordinary links, downloads, hash jumps, modifier-clicks and external links native.
  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download")) return;
    if (link.target && link.target.toLowerCase() !== "_self") return;

    var destination;
    try {
      destination = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    if (destination.origin !== window.location.origin) return;
    if (!/\.html$/i.test(destination.pathname) && destination.pathname !== "/") return;
    if (normalisePath(destination.pathname) === normalisePath(window.location.pathname)) {
      if (destination.hash) return;
      return;
    }

    event.preventDefault();
    root.classList.add("page-leaving");
    window.setTimeout(function () {
      window.location.assign(destination.href);
    }, 430);
  });

  window.addEventListener("pageshow", function () {
    root.classList.remove("page-leaving");
  });
})();