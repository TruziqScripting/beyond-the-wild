(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (node) { observer.observe(node); });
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
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll(".gallery .card"));
    var empty = document.querySelector(".gallery-empty");
    var count = document.querySelector("[data-count]");
    if (!buttons.length) return;

    applyFilter = function (filter) {
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String((button.getAttribute("data-filter") || "all") === filter));
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-pillar") === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
      if (count) count.textContent = shown === 1 ? "1 frame" : shown + " frames";
    };

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFilter(button.getAttribute("data-filter") || "all");
      });
    });
    document.querySelectorAll("[data-pillar-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        applyFilter(link.getAttribute("data-pillar-link") || "all");
      });
    });
    applyFilter("all");
  }

  function initLightbox() {
    var dialog = document.querySelector("#lightbox");
    var gallery = document.querySelector(".gallery");
    if (!dialog || !gallery || typeof dialog.showModal !== "function") return;

    var image = dialog.querySelector(".lb-img");
    var video = dialog.querySelector(".lb-video");
    var title = dialog.querySelector(".lb-title");
    var location = dialog.querySelector(".lb-loc");
    var error = dialog.querySelector(".lb-error");
    var hero = document.querySelector("[data-hero-video]");
    if (!image || !video || !title || !location) return;

    var items = [];
    var index = 0;

    function visible() {
      return Array.prototype.filter.call(gallery.querySelectorAll(".card"), function (card) { return !card.hidden; });
    }

    function show(next) {
      items = visible();
      if (!items.length) return;
      index = (next + items.length) % items.length;
      var card = items[index];
      var type = card.getAttribute("data-type");
      title.textContent = card.getAttribute("data-title") || "";
      var bits = [card.getAttribute("data-pillar-label"), card.getAttribute("data-location")].filter(Boolean);
      location.textContent = bits.join(" · ");
      if (error) error.hidden = true;

      if (type === "video") {
        image.hidden = true;
        video.hidden = false;
        video.poster = card.getAttribute("data-poster") || "";
        video.src = card.getAttribute("data-src") || "";
        video.play().catch(function () { /* Controls stay if autoplay is refused. */ });
      } else {
        video.pause();
        video.removeAttribute("src");
        video.hidden = true;
        image.hidden = false;
        image.alt = card.getAttribute("data-alt") || card.getAttribute("data-title") || "";
        image.src = card.getAttribute("data-src") || card.getAttribute("href") || "";
      }
      if (hero && hero.classList.contains("is-on")) hero.pause();
      if (!dialog.open) dialog.showModal();
    }

    gallery.addEventListener("click", function (event) {
      var card = event.target.closest ? event.target.closest(".card") : null;
      if (!card || !gallery.contains(card)) return;
      event.preventDefault();
      items = visible();
      show(items.indexOf(card));
    });

    var closeBtn = dialog.querySelector("[data-lb-close]");
    var prevBtn = dialog.querySelector("[data-lb-prev]");
    var nextBtn = dialog.querySelector("[data-lb-next]");
    if (closeBtn) closeBtn.addEventListener("click", function () { dialog.close(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { show(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(index + 1); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      video.pause();
      video.removeAttribute("src");
      video.load();
      if (hero && hero.classList.contains("is-on")) hero.play().catch(function () {});
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); show(index + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); show(index - 1); }
    });
    video.addEventListener("error", function () { if (error) error.hidden = false; });
  }

  initReveal();
  initNav();
  initHeroFilm();
  initFilters();
  initLightbox();
})();
