#!/usr/bin/env node
/*
 * build.js — bakes config.js into a plain, crawler-friendly index.html.
 * No dependencies. Run:  node build.js
 *
 *   config.js  +  template.html  ──►  index.html, sitemap.xml, robots.txt
 *
 * Section order comes from config.sections. Each key has a renderer below.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cp = require("child_process");

const root = __dirname;
const cfg = require("./config.js");
const warn = (m) => console.warn("⚠  " + m);

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const exists = (p) => p && fs.existsSync(path.join(root, p));
const fileVer = (p) => (exists(p) ? crypto.createHash("sha1").update(fs.readFileSync(path.join(root, p))).digest("hex").slice(0, 8) : "0");

function siteUrl() {
  let u = (cfg.seo && cfg.seo.url) || "";
  const fromRepo = (owner, repo) => {
    owner = owner.toLowerCase();
    return repo.toLowerCase() === owner + ".github.io" ? "https://" + owner + ".github.io/" : "https://" + owner + ".github.io/" + repo + "/";
  };
  if (!u && process.env.GITHUB_REPOSITORY) {
    const [o, r] = process.env.GITHUB_REPOSITORY.split("/");
    u = fromRepo(o, r);
  }
  if (!u) {
    try {
      const remote = cp.execSync("git remote get-url origin", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
      const m = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
      if (m) u = fromRepo(m[1], m[2]);
    } catch (e) { /* not a git checkout */ }
  }
  if (u && !u.endsWith("/")) u += "/";
  return u;
}
const url = siteUrl();
if (!url) warn("No site URL found. Set seo.url in config.js so canonical links, the sitemap and link previews work.");

function normHex(h, fallback) {
  let x = String(h || fallback).trim();
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(x)) return fallback;
  if (x.length === 4) x = "#" + x.slice(1).split("").map((c) => c + c).join("");
  return x.toUpperCase();
}
const lin = (h, i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = (h) => 0.2126 * lin(h, 1) + 0.7152 * lin(h, 3) + 0.0722 * lin(h, 5);
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const toHex = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
const mix = (h, t, toward) => "#" + [1, 3, 5].map((i) => toHex(parseInt(h.slice(i, i + 2), 16) + (toward - parseInt(h.slice(i, i + 2), 16)) * t)).join("");

const PAGE_BG = normHex(cfg.background, "#0C0E0C");
const DARK = "#0C0E0C";
const SAND = "#E7DCC8";
let accent = normHex(cfg.accent, "#C56B4A");
if (accent !== String(cfg.accent || "").trim().toUpperCase() && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(cfg.accent || "").trim())) {
  warn("accent must be a hex colour like #C56B4A. Using clay.");
}
const onAccent = contrast(accent, "#FFFFFF") >= contrast(accent, DARK) ? "#FFFFFF" : DARK;
let accentInk = accent;
const inkToward = lum(PAGE_BG) < 0.4 ? 255 : 0;
for (let t = 0; contrast(accentInk, PAGE_BG) < 4.5 && t < 1; t += 0.04) accentInk = mix(accent, t, inkToward);
let accentDeep = accent;
for (let t = 0; contrast(accentDeep, SAND) < 4.5 && t < 1; t += 0.04) accentDeep = mix(accent, t, 0);

function safeUrl(u) {
  const s = String(u == null ? "" : u).trim();
  if (!s) return "";
  if (/^(https?:\/\/|mailto:|#|assets\/|\.\/)/i.test(s)) return s;
  warn("Blocked URL: " + s);
  return "";
}
function withVer(p) {
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  return p + "?v=" + fileVer(p);
}

const pillars = arr(cfg.pillars);
function pillarById(id) { return pillars.find((p) => p.id === id); }
function pillarLabel(id) { const p = pillarById(id); return p ? p.label : id; }
function idFor(key) {
  const found = arr(cfg.sections).find((s) => s && s.key === key);
  return found && found.id ? found.id : key;
}

const PLAY = '<svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M1 1.2v13.6L13 8 1 1.2z"/></svg>';

function imgTag(src, alt, o) {
  o = o || {};
  if (!src) return "";
  if (!/^https?:\/\//i.test(src) && !exists(src)) warn("image not found: " + src);
  const attrs = [
    'src="' + esc(withVer(src)) + '"',
    'alt="' + esc(alt || "") + '"',
  ];
  if (o.width) attrs.push('width="' + o.width + '"');
  if (o.height) attrs.push('height="' + o.height + '"');
  if (o.sizes) attrs.push('sizes="' + o.sizes + '"');
  attrs.push(o.priority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"');
  return "<img " + attrs.join(" ") + ">";
}

function heroPicture(hero) {
  const src = hero.image;
  if (!src) return "";
  if (!exists(src)) { warn("hero image not found: " + src); return ""; }
  const sizes = "100vw";
  if (exists("assets/img/hero-1600.jpg") && exists("assets/img/hero-1600.avif")) {
    const v = fileVer("assets/img/hero-1600.jpg");
    const widths = [800, 1200, 1600, 2000].filter((w) => exists("assets/img/hero-" + w + ".jpg"));
    const set = (ext) => widths.map((w) => "assets/img/hero-" + w + "." + ext + "?v=" + v + " " + w + "w").join(", ");
    const mid = widths.indexOf(1600) >= 0 ? 1600 : widths[widths.length - 1];
    return '<picture><source type="image/avif" srcset="' + set("avif") + '" sizes="' + sizes + '">' +
      '<source type="image/webp" srcset="' + set("webp") + '" sizes="' + sizes + '">' +
      '<img src="assets/img/hero-' + mid + '.jpg?v=' + v + '" srcset="' + set("jpg") + '" sizes="' + sizes + '" alt="" width="2400" height="1600" decoding="async" fetchpriority="high"></picture>';
  }
  return imgTag(src, "", { width: 2400, height: 1600, priority: true });
}

function labelHtml(index, text, emoji) {
  return '<p class="section-label">' +
    (index ? '<span class="index">' + esc(index) + "</span> " : "") +
    esc(text) +
    (emoji ? ' <span class="label-emoji" aria-hidden="true">' + emoji + "</span>" : "") +
    "</p>\n";
}

const NETWORK_NAMES = { instagram: "Instagram", linkedin: "LinkedIn", x: "X", github: "GitHub", youtube: "YouTube", tiktok: "TikTok", email: "Email", website: "Website" };
const socials = arr(cfg.socials).filter((s) => s && s.url).map((s) => {
  const network = NETWORK_NAMES[s.network] ? s.network : "website";
  let raw = String(s.url).trim();
  if (network === "email" && !/^mailto:/i.test(raw)) raw = "mailto:" + raw;
  const href = safeUrl(raw);
  return {
    network,
    href,
    label: s.label || NETWORK_NAMES[network] || "Link",
    name: NETWORK_NAMES[network] || "Link",
    verb: s.verb || "Open",
    placeholder: !!s.placeholder,
    place: s.place || "social",
    ext: href && !/^mailto:/i.test(href),
  };
}).filter((s) => s.href);

function linkAttrs(s) {
  if (!s.ext) return "";
  const rel = s.network === "instagram" ? "noopener noreferrer me" : "noopener noreferrer";
  return ' target="_blank" rel="' + rel + '"';
}
const instagram = socials.find((s) => s.network === "instagram");
const emailSocial = socials.find((s) => s.place === "contact" || s.network === "email");

function paras(list, cls) {
  return arr(list).map((p) => '        <p' + (cls ? ' class="' + cls + '"' : "") + ">" + esc(p) + "</p>").join("\n") + "\n";
}

const renderers = {
  hero(section) {
    const h = cfg.hero;
    const work = idFor("portfolio");
    const next = nextId("hero");
    const video = safeUrl(h.video);
    return '  <section class="hero" id="' + esc(section.id) + '" aria-label="Introduction">\n' +
      '    <div class="hero-media" aria-hidden="true">\n' +
      "      " + heroPicture(h) + "\n" +
      (video ? '      <video class="hero-video" data-hero-video data-src="' + esc(video) + '" poster="' + esc(withVer(h.image)) + '" muted loop playsinline preload="none"></video>\n' : "") +
      '      <div class="hero-shade"></div>\n' +
      "    </div>\n" +
      '    <div class="hero-copy">\n' +
      (h.eyebrow ? '      <p class="eyebrow">' + esc(h.eyebrow) + "</p>\n" : "") +
      "      <h1>\n        <span>" + esc(h.titleLead) + '</span>\n        <span class="mid">' + esc(h.titleMid) + "</span>\n        <span>" + esc(h.titleEnd) + "</span>\n      </h1>\n" +
      (h.tagline ? '      <p class="tagline">' + esc(h.tagline) + "</p>\n" : "") +
      (h.support ? '      <p class="support">' + esc(h.support) + "</p>\n" : "") +
      (cfg.portfolio ? '      <a class="btn" href="#' + esc(work) + '">' + esc(h.cta || "View the work") + ' <span aria-hidden="true">→</span></a>\n' : "") +
      "    </div>\n" +
      '    <div class="hero-bottom">\n' +
      (h.meta ? '      <p class="hero-meta">' + esc(h.meta) + "</p>\n" : "") +
      (next ? '      <a class="scroll-cue" href="#' + esc(next) + '"><span>' + esc(h.scroll || "Scroll") + '</span><span class="scroll-line" aria-hidden="true"></span></a>\n' : "") +
      "    </div>\n  </section>";
  },

  about(section, index) {
    const a = cfg.about;
    const cards = pillars.map((p) =>
      '        <li><a class="pillar-card" href="#' + esc(idFor("portfolio")) + '" data-pillar-link="' + esc(p.id) + '">' +
      '<span class="pillar-emoji" aria-hidden="true">' + (p.emoji || "") + "</span>" +
      "<span><span class=\"pillar-title\">" + esc(p.label) + "</span>" +
      '<span class="pillar-text">' + esc(p.text) + "</span></span></a></li>"
    ).join("\n");
    return '  <section class="section about reveal" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="wrap about-layout">\n' +
      '      <div class="about-lead">\n' +
      '        <header class="about-head">\n' +
      "          " + labelHtml(index, a.eyebrow, a.emoji) +
      '          <h2 class="display" id="' + esc(section.id) + '-title">' + esc(a.heading) + "</h2>\n" +
      "        </header>\n" +
      '        <div class="about-copy">\n' + paras(a.before) + "        </div>\n" +
      "      </div>\n" +
      '      <div class="about-side">\n' +
      (a.cardsLabel ? '        <p class="cards-label">' + esc(a.cardsLabel) + "</p>\n" : "") +
      '        <ul class="pillar-cards">\n' + cards + "\n        </ul>\n" +
      "      </div>\n" +
      '      <div class="about-rest">\n' +
      '        <div class="about-copy">\n' + paras(a.after) +
      (a.signoff ? '          <p class="signoff">' + esc(a.signoff) + "</p>\n" : "") +
      (cfg.closing ? '          <p class="about-closing">' + esc(cfg.closing) + "</p>\n" : "") +
      "        </div>\n" +
      "      </div>\n" +
      "    </div>\n  </section>";
  },

  portugal(section, index) {
    const p = cfg.portugal;
    const points = arr(p.points).map((pt, i) =>
      '            <li><span>0' + (i + 1) + "</span><div><b>" + esc(pt.label) + "</b><p>" + esc(pt.text) + "</p></div></li>"
    ).join("\n");
    return '  <section class="portugal reveal" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="portugal-layout">\n' +
      '      <div class="portugal-photo">\n' +
      "        " + imgTag(p.image, p.imageAlt, { width: p.width || 1400, height: p.height || 1750, sizes: "(min-width: 880px) 58vw, 100vw" }) + "\n" +
      (p.location ? '        <p class="photo-caption">' + esc(p.location) + "</p>\n" : "") +
      "      </div>\n" +
      '      <div class="portugal-panel">\n        <div>\n' +
      "          " + labelHtml(index, p.eyebrow) +
      '          <h2 class="display" id="' + esc(section.id) + '-title">' + esc(p.heading) + "</h2>\n" +
      (p.lede ? '          <p class="lede">' + esc(p.lede) + "</p>\n" : "") +
      '          <div class="body">\n' + paras(p.paragraphs).replace(/^        /gm, "            ") + "          </div>\n" +
      (points ? '          <ol class="points">\n' + points + "\n          </ol>\n" : "") +
      (cfg.portfolio ? '          <a class="btn btn-ink" href="#' + esc(idFor("portfolio")) + '">' + esc(p.cta || "See it in the work") + ' <span aria-hidden="true">→</span></a>\n' : "") +
      "        </div>\n      </div>\n    </div>\n  </section>";
  },

  portfolio(section, index) {
    const p = cfg.portfolio;
    const items = arr(p.items);
    const filters = pillars.map((pl) =>
      '        <button class="filter" type="button" data-filter="' + esc(pl.id) + '" aria-pressed="false">' + esc(pl.label) + "</button>"
    ).join("\n");
    const cards = items.map((item) => {
      const wide = item.wide || item.layout === "wide";
      const type = item.type === "video" ? "video" : "photo";
      const full = safeUrl(type === "video" ? (item.src || item.image) : (item.src || item.image));
      const thumb = item.image || item.src;
      const w = item.width || (wide ? 1800 : 1200);
      const h = item.height || (wide ? 1125 : 1500);
      return '        <a class="card' + (wide ? " wide" : "") + '" href="' + esc(full || withVer(thumb)) + '" data-type="' + type + '" data-pillar="' + esc(item.pillar) + '" data-pillar-label="' + esc(pillarLabel(item.pillar)) + '" data-src="' + esc(full) + '" data-poster="' + esc(withVer(thumb)) + '" data-title="' + esc(item.title) + '" data-location="' + esc(item.location) + '" data-alt="' + esc(item.alt || item.title) + '" aria-haspopup="dialog">' +
        '<span class="media">' + imgTag(thumb, "", { width: w, height: h, sizes: wide ? "(min-width: 880px) 66vw, 100vw" : "(min-width: 880px) 33vw, 100vw" }) + "</span>" +
        '<span class="card-shade" aria-hidden="true"></span>' +
        (type === "video" ? '<span class="play" aria-hidden="true">' + PLAY + "</span>" : "") +
        '<span class="card-meta"><span class="card-kicker">' + esc(pillarLabel(item.pillar)) + (type === "video" ? " · Film" : "") + "</span>" +
        '<span class="card-title">' + esc(item.title) + "</span>" +
        (item.location ? '<span class="card-loc">' + esc(item.location) + "</span>" : "") +
        "</span></a>";
    }).join("\n");
    const count = items.length === 1 ? "1 frame" : items.length + " frames";
    return '  <section class="section portfolio" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="wrap reveal">\n      <div>\n' +
      "        " + labelHtml(index, p.eyebrow) +
      '        <h2 class="display" id="' + esc(section.id) + '-title">' + esc(p.heading) + "</h2>\n" +
      (p.intro ? '        <p class="lede">' + esc(p.intro) + "</p>\n" : "") +
      "      </div>\n" +
      '      <div class="filters" role="toolbar" aria-label="Filter the journal">\n' +
      '        <button class="filter" type="button" data-filter="all" aria-pressed="true">All</button>\n' +
      filters + "\n      </div>\n" +
      '      <p class="count" data-count aria-live="polite">' + count + "</p>\n" +
      '      <div class="gallery">\n' + cards + "\n      </div>\n" +
      '      <p class="gallery-empty" hidden>Nothing in this chapter yet.</p>\n' +
      "    </div>\n" +
      '    <dialog class="lightbox" id="lightbox" aria-label="Frame">\n' +
      '      <div class="lb-bar">\n        <button class="icon-btn" type="button" data-lb-close>Close</button>\n' +
      '        <div class="lb-nav"><button class="icon-btn" type="button" data-lb-prev>Prev</button><button class="icon-btn" type="button" data-lb-next>Next</button></div>\n' +
      "      </div>\n" +
      '      <div class="lb-stage">\n        <img class="lb-img" alt="">\n        <video class="lb-video" controls playsinline hidden></video>\n' +
      '        <p class="lb-error" hidden>This film could not be loaded. Replace its link in config.js.</p>\n' +
      "      </div>\n" +
      '      <div class="lb-caption"><div><p class="lb-title"></p><p class="lb-loc"></p></div></div>\n' +
      "    </dialog>\n  </section>";
  },

  stories(section, index) {
    const s = cfg.stories;
    const cards = arr(s.items).map((story) => {
      const href = story.hrefKey ? "#" + idFor(story.hrefKey) : (story.href ? safeUrl(story.href) : "");
      const open = href ? '<a class="story" href="' + esc(href) + '">' : '<article class="story">';
      const close = href ? "</a>" : "</article>";
      return "        " + open +
        imgTag(story.image, story.alt, { width: story.width || 1400, height: story.height || 1750, sizes: "(min-width: 880px) 50vw, 100vw" }) +
        '<span class="story-shade" aria-hidden="true"></span><div class="story-body">' +
        '<p class="card-kicker">' + esc(pillarLabel(story.pillar)) + (story.location ? " · " + esc(story.location) : "") + "</p>" +
        "<h3>" + esc(story.title) + "</h3><p>" + esc(story.text) + "</p>" +
        (href && story.more ? '<span class="story-more">' + esc(story.more) + "</span>" : "") +
        "</div>" + close;
    }).join("\n");
    const upcoming = arr(s.upcoming).map((item) => {
      const pillar = pillarById(item.pillar);
      return '        <li><span class="upcoming-mark" aria-hidden="true">' + ((pillar && pillar.emoji) || "") + "</span><div>" +
        '<p class="card-kicker">Coming soon' + (pillar ? " · " + esc(pillar.label) : "") + "</p>" +
        "<h3>" + esc(item.title) + "</h3><p>" + esc(item.text) + "</p></div></li>";
    }).join("\n");
    return '  <section class="section stories reveal" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="wrap">\n      <div>\n' +
      "        " + labelHtml(index, s.eyebrow) +
      '        <h2 class="display" id="' + esc(section.id) + '-title">' + esc(s.heading) + "</h2>\n" +
      (s.intro ? '        <p class="lede">' + esc(s.intro) + "</p>\n" : "") +
      "      </div>\n" +
      '      <div class="story-grid">\n' + cards + "\n      </div>\n" +
      (upcoming ? '      <div class="upcoming-block">\n        <h3 class="upcoming-label">' + esc(s.upcomingLabel || "Upcoming") + '</h3>\n        <ul class="upcoming">\n' + upcoming + "\n        </ul>\n      </div>\n" : "") +
      "    </div>\n  </section>";
  },

  social(section, index) {
    const s = cfg.social;
    const links = socials.filter((x) => x.place === "social");
    const rows = links.map((x) =>
      '        <a class="social-link" href="' + esc(x.href) + '"' + linkAttrs(x) + ">" +
      "<strong>" + esc(x.name) + "</strong><span>" + esc(x.label) + "<br><em>" +
      esc(x.placeholder ? "Placeholder link" : x.verb) + "</em></span></a>"
    ).join("\n");
    return '  <section class="section social reveal" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="wrap">\n      <div>\n' +
      "        " + labelHtml(index, s.eyebrow) +
      '        <h2 class="display" id="' + esc(section.id) + '-title">' + esc(s.heading) + "</h2>\n" +
      (s.intro ? '        <p class="lede">' + esc(s.intro) + "</p>\n" : "") +
      "      </div>\n" +
      '      <div class="social-links">\n' + rows + "\n      </div>\n" +
      "    </div>\n  </section>";
  },

  contact(section, index) {
    const c = cfg.contact;
    let mail = "";
    if (emailSocial) {
      const subject = encodeURIComponent(c.subject || "Collaboration — Beyond The Wild");
      const href = emailSocial.href + (emailSocial.href.indexOf("?") === -1 ? "?subject=" + subject : "");
      mail = '      <a class="email" href="' + esc(href) + '">' + esc(emailSocial.label) + "</a>\n" +
        (emailSocial.placeholder && c.placeholderNote ? '      <p class="note">' + esc(c.placeholderNote) + "</p>\n" : "");
    }
    return '  <section class="section contact reveal" id="' + esc(section.id) + '" aria-labelledby="' + esc(section.id) + '-title">\n' +
      '    <div class="wrap">\n' +
      "      " + labelHtml(index, c.eyebrow) +
      '      <h2 class="display" id="' + esc(section.id) + '-title">' + esc(c.heading) + "</h2>\n" +
      (c.intro ? '      <p class="lede">' + esc(c.intro) + "</p>\n" : "") +
      mail +
      "    </div>\n  </section>";
  },

  footer(section) {
    const f = cfg.footer || {};
    const name = (cfg.creatorName && String(cfg.creatorName).trim()) || "";
    const links = navItems.map(([id, label]) => '<a href="#' + esc(id) + '">' + esc(label) + "</a>").join("");
    return '  <footer class="footer" id="' + esc(section.id) + '">\n' +
      '    <p class="closing">' + esc(cfg.closing || "") + "</p>\n" +
      (links ? '    <nav class="footer-nav" aria-label="Sections">' + links + "</nav>\n" : "") +
      '    <div class="footer-row">\n' +
      (name ? "      <span>" + esc(name) + "</span>\n" : "") +
      (instagram ? '      <a href="' + esc(instagram.href) + '"' + linkAttrs(instagram) + ">" + esc(instagram.label) + "</a>\n" : "") +
      '      <span>© <span id="year">' + String(new Date().getFullYear()) + "</span> " + esc(cfg.name) + "</span>\n" +
      "    </div>\n" +
      (f.note ? '    <p class="placeholder-note">' + esc(f.note) + "</p>\n" : "") +
      "  </footer>";
  },
};

function nextId(key) {
  const list = arr(cfg.sections);
  const i = list.findIndex((s) => s && s.key === key);
  for (let n = i + 1; n < list.length; n++) {
    const s = list[n];
    if (s && s.key && s.key !== "footer" && cfg[s.key] && renderers[s.key]) return s.id;
  }
  return "";
}

const rendered = [];
const navItems = [];
const plan = [];
let count = 0;
arr(cfg.sections).forEach((section) => {
  if (!section || !section.key) return;
  if (!renderers[section.key]) { warn("Unknown section key: " + section.key + " (add a renderer in build.js)"); return; }
  if (cfg[section.key] == null) return;
  const numbered = section.key !== "hero" && section.key !== "footer";
  const index = numbered ? String(++count).padStart(2, "0") : "";
  if (section.nav) navItems.push([section.id, section.nav]);
  plan.push({ section, index });
});
plan.forEach(({ section, index }) => rendered.push(renderers[section.key](section, index)));

const navHtml = navItems.map(([id, label]) => '<a href="#' + esc(id) + '" data-nav>' + esc(label) + "</a>").join("\n      ");
const menuHtml = navItems.map(([id, label]) => '<a href="#' + esc(id) + '">' + esc(label) + "</a>").join("\n      ");

const seo = cfg.seo || {};
const creator = String(cfg.creatorName || "").trim();
const brand = cfg.name || "Beyond The Wild";
const title = creator ? creator + " — " + brand : (seo.title || brand);
const description = seo.description || "";
const ogFile = exists("assets/img/og.jpg") ? "assets/img/og.jpg" : (cfg.hero && exists(cfg.hero.image) ? cfg.hero.image : "");
const ogImgUrl = ogFile && url ? url + ogFile + "?v=" + fileVer(ogFile) : (ogFile && !url ? "" : "");
const ogIsSvg = /\.svg$/i.test(ogFile);
const ogW = ogFile === "assets/img/og.jpg" ? "1200" : "2400";
const ogH = ogFile === "assets/img/og.jpg" ? "630" : "1600";
const publicSocials = socials.filter((s) => s.ext && !s.placeholder);
const jsonld = JSON.stringify(Object.assign(
  { "@context": "https://schema.org", "@type": "WebSite", name: brand },
  description ? { description } : {},
  url ? { url } : {},
  creator ? { author: { "@type": "Person", name: creator } } : { publisher: { "@type": "Organization", name: brand } },
  publicSocials.length ? { sameAs: publicSocials.map((s) => s.href) } : {}
)).replace(/</g, "\\u003c");

const imgVer = fileVer(exists("assets/img/favicon-64.png") ? "assets/img/favicon-64.png" : cfg.photo);
const icons = [
  exists("assets/mark.svg") ? '<link rel="icon" href="assets/mark.svg" type="image/svg+xml">' : "",
  exists("assets/img/favicon-64.png") ? '<link rel="icon" type="image/png" sizes="64x64" href="assets/img/favicon-64.png?v=' + imgVer + '">' : "",
  exists("assets/img/favicon-32.png") ? '<link rel="icon" type="image/png" sizes="32x32" href="assets/img/favicon-32.png?v=' + imgVer + '">' : "",
  exists("assets/img/apple-touch-icon.png") ? '<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png?v=' + imgVer + '">' : "",
].filter(Boolean).join("\n") + "\n";

const ogImage = ogImgUrl && !ogIsSvg
  ? '<meta property="og:image" content="' + esc(ogImgUrl) + '">\n' +
    '<meta property="og:image:width" content="' + ogW + '">\n' +
    '<meta property="og:image:height" content="' + ogH + '">\n' +
    '<meta property="og:image:alt" content="' + esc(seo.imageAlt || brand) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:image" content="' + esc(ogImgUrl) + '">\n' +
    '<meta name="twitter:image:alt" content="' + esc(seo.imageAlt || brand) + '">\n'
  : '<meta name="twitter:card" content="summary">\n';

const home = arr(cfg.sections).find((s) => s && s.key === "hero");
const vars = {
  lang: esc(cfg.lang || "en"),
  title: esc(title),
  description: esc(description),
  name: esc(creator || brand),
  canonical: url ? '<link rel="canonical" href="' + esc(url) + '">\n' : "",
  ogUrl: url ? '<meta property="og:url" content="' + esc(url) + '">\n' : "",
  ogImage,
  jsonld,
  icons,
  themeColor: PAGE_BG,
  cssVer: fileVer("styles.min.css"),
  jsVer: fileVer("script.min.js"),
  accent, onAccent, accentInk, accentDeep,
  wordmark: esc(cfg.wordmark || brand),
  homeId: esc(home && home.id ? home.id : "top"),
  nav: navHtml,
  menuNav: menuHtml,
  menuNote: esc(cfg.menuNote || ""),
  main: rendered.join("\n\n"),
};

let html = fs.readFileSync(path.join(root, "template.html"), "utf8");
html = html.replace(/\{\{\{(\w+)\}\}\}/g, (m, k) => (k in vars ? vars[k] : m)).replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
const left = html.match(/\{\{\{?\w+\}?\}\}/g);
if (left) warn("Unresolved placeholders in template.html: " + left.join(", "));

fs.writeFileSync(path.join(root, "index.html"), html);
fs.writeFileSync(path.join(root, "robots.txt"), "User-agent: *\nAllow: /\n" + (url ? "\nSitemap: " + url + "sitemap.xml\n" : ""));
if (url) {
  fs.writeFileSync(path.join(root, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + esc(url) + "</loc></url>\n</urlset>\n");
} else if (exists("sitemap.xml")) fs.unlinkSync(path.join(root, "sitemap.xml"));
console.log("✔ index.html built for " + brand + (creator ? " (" + creator + ")" : "") + (url ? " → " + url : ""));
