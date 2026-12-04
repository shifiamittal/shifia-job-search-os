// Progressive enhancement only. The site is fully usable without this file.
(function () {
  document.documentElement.classList.add("js");

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.hasAttribute("data-open");
      if (open) nav.removeAttribute("data-open");
      else nav.setAttribute("data-open", "");
      btn.setAttribute("aria-expanded", String(!open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.hasAttribute("data-open")) {
        nav.removeAttribute("data-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  // Copy email
  var copy = document.querySelector(".copy-btn");
  if (copy) {
    copy.addEventListener("click", function () {
      var status = document.querySelector(".copy-status");
      var text = copy.getAttribute("data-copy");
      var done = function (msg) { if (status) status.textContent = msg; setTimeout(function () { if (status) status.textContent = ""; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Press Ctrl+C to copy"); });
      } else {
        done("Press Ctrl+C to copy");
      }
    });
  }

  // Table of contents: highlight the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var headings = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    var current = null;
    var setActive = function (id) {
      if (current === id) return;
      current = id;
      links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      if (byId[id]) { byId[id].classList.add("is-active"); byId[id].setAttribute("aria-current", "true"); }
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "0px 0px -70% 0px", threshold: 0 });
    headings.forEach(function (h) { io.observe(h); });
    if (headings[0]) setActive(headings[0].id);
  }
})();
