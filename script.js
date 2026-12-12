(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var show = function (node) {
      node.classList.add("is-in");
      node.classList.add("is-shown");
    };
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(show);
      return;
    }
    var seen = false;
    var viewH = window.innerHeight || document.documentElement.clientHeight;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        seen = true;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      var inView = rect.bottom > 0 && rect.top < viewH;
      if (inView) show(node);
      else observer.observe(node);
    });
    // If the observer never calls back, keep every section readable.
    window.setTimeout(function () {
      if (!seen) nodes.forEach(show);
    }, 800);
  }

  function initNav() {
    var nav = document.querySelector(".nav");
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id], main footer[id]"));
    var onScroll = function () {
      if (!nav) return;
      nav.classList.toggle("is-solid", window.scrollY > 24);
      var marker = Math.max((nav.getBoundingClientRect().height || 0) + 32, window.innerHeight * 0.33);
      var currentId = "";
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= marker) currentId = section.id;
      });
      links.forEach(function (link) {
        var on = currentId !== "" && link.getAttribute("href") === "#" + currentId;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var menuButton = document.querySelector("[data-menu-open]");
    var menu = document.querySelector("#menu");
    if (!menuButton || !menu || typeof menu.showModal !== "function") return;
    menuButton.addEventListener("click", function () {
      menu.showModal();
      menuButton.setAttribute("aria-expanded", "true");
    });
    menu.addEventListener("close", function () {
      menuButton.setAttribute("aria-expanded", "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { menu.close(); });
    });
    var closeBtn = menu.querySelector("[data-menu-close]");
    if (closeBtn) closeBtn.addEventListener("click", function () { menu.close(); });
  }

  function initHeroFilm() {
    var video = document.querySelector("[data-hero-video]");
    if (!video) return;
    var connection = navigator.connection;
    var saveData = connection && connection.saveData === true;
    var wide = window.matchMedia("(min-width: 900px)").matches;
    if (reduceMotion || saveData || !wide) return;
    var source = video.getAttribute("data-src");
    if (!source) return;
    video.src = source;
    video.addEventListener("playing", function () { video.classList.add("is-on"); }, { once: true });
    video.play().catch(function () { /* Poster stays if autoplay is blocked. */ });
  }

  var applyFilter = function () {};

  function initFilters() {
    var list = document.querySelector(".journal-list");
    var posts = list ? Array.prototype.slice.call(list.querySelectorAll(".journal-post")) : [];
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var empty = document.querySelector(".journal-empty");
    var count = document.querySelector("[data-count]");
    var more = document.querySelector("[data-journal-more]");
    var preview = list ? parseInt(list.getAttribute("data-preview"), 10) || 6 : 6;
    var clipped = true;
    var current = "all";
    if (!buttons.length && !posts.length) return;

    applyFilter = function (filter) {
      current = filter || "all";
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String((button.getAttribute("data-filter") || "all") === current));
      });
      var matched = 0;
      posts.forEach(function (post) {
        var ok = current === "all" || post.getAttribute("data-pillar") === current;
        if (!ok) {
          post.hidden = true;
          post.classList.remove("is-extra");
          return;
        }
        matched += 1;
        var extra = clipped && matched > preview;
        post.classList.toggle("is-extra", extra);
        post.hidden = extra;
      });
      if (empty) empty.hidden = matched !== 0;
      if (count) count.textContent = matched === 1 ? "1 note" : matched + " notes";
      if (more) more.hidden = !clipped || matched <= preview;
    };

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        clipped = true;
        if (list) list.classList.add("is-clipped");
        applyFilter(button.getAttribute("data-filter") || "all");
      });
    });
    document.querySelectorAll("[data-pillar-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        clipped = true;
        if (list) list.classList.add("is-clipped");
        applyFilter(link.getAttribute("data-pillar-link") || "all");
      });
    });
    if (more) {
      more.addEventListener("click", function () {
        clipped = false;
        if (list) list.classList.remove("is-clipped");
        applyFilter(current);
      });
    }
    if (list) list.classList.add("is-clipped");
    applyFilter("all");
  }

  initReveal();
  initNav();
  initHeroFilm();
  initFilters();
})();
