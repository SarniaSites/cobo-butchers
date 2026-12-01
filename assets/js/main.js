/* Cobo Butchers — small vanilla enhancements.
   Header, menu, hero words + swinging tag, counter explorer, lightbox, form. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- hero load choreography (once) ---------------- */
  var hero = $("[data-hero]");
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero && hero.classList.add("is-loaded"); }); });

  /* ---------------- header: shrink on scroll, active section ---------------- */
  var header = $("[data-header]");
  var mbar = $("[data-mbar]");
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-stuck", y > 30);
    if (mbar) mbar.classList.toggle("is-hidden", y < 200);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navLinks = $$(".navlink");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["counter", "sausages", "christmas", "recent", "order"].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------------- mobile menu ---------------- */
  var menuBtn = $("[data-menu-btn]"), menu = $("[data-menu]"), menuIcon = $("[data-menu-icon]");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("hidden", !open);
    header.classList.toggle("is-stuck", open || window.scrollY > 30);
    menuIcon.setAttribute("d", open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h10");
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  /* ---------------- hero: words drive the tag on the rail ---------------- */
  var words = $$("[data-hw]"), imgs = $$("[data-tagimg]"), cap = $("[data-tagcap]"), swing = $("[data-swing]");
  var caps = ["Côte de boeuf", "Pork chops", "Leg of lamb", "Chicken sticks"];
  var current = 0, timer = null;
  function show(i, nudge) {
    if (i === current) return;
    current = i;
    words.forEach(function (w, n) { w.classList.toggle("is-on", n === i); });
    imgs.forEach(function (im, n) { im.classList.toggle("is-on", n === i); });
    cap.textContent = caps[i];
    if (nudge && swing && !reduced) {
      swing.classList.remove("nudge"); void swing.offsetWidth; swing.classList.add("nudge");
    }
  }
  if (swing) swing.addEventListener("animationend", function (e) { if (e.animationName === "nudge") swing.classList.remove("nudge"); });
  function cycle() { show((current + 1) % words.length, true); }
  function startCycle() { if (!reduced && !timer) timer = setInterval(cycle, 3800); }
  function stopCycle() { clearInterval(timer); timer = null; }
  words.forEach(function (w, i) {
    w.addEventListener("mouseenter", function () { stopCycle(); show(i, true); });
    w.addEventListener("click", function () { stopCycle(); show(i, true); });
  });
  var h1 = words.length ? words[0].parentNode : null;
  if (h1) h1.addEventListener("mouseleave", function () { setTimeout(startCycle, 1200); });
  // only cycle and swing while the hero is on screen
  if ("IntersectionObserver" in window && hero) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        hero.classList.toggle("is-paused", !e.isIntersecting);
        if (e.isIntersecting) startCycle(); else stopCycle();
      });
    }).observe(hero);
  } else startCycle();
  // preload the other tag photos once the page is idle
  window.addEventListener("load", function () { imgs.forEach(function (im) { im.loading = "eager"; }); });

  // fine pointers: the tag leans slightly towards the cursor
  if (finePointer && !reduced && hero) {
    var drop = $(".drop", hero);
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      drop.style.transform = "translateX(" + (dx * 10).toFixed(1) + "px)";
    });
  }

  /* ---------------- pause ambient loops off screen ---------------- */
  if ("IntersectionObserver" in window) {
    var loopIO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-paused", !e.isIntersecting); }); });
    $$("[data-loop]").forEach(function (el) { loopIO.observe(el); });
  }

  /* ---------------- counter explorer ---------------- */
  var tabs = $$("[data-tab]");
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (on) {
        p.hidden = false;
        p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering");
      } else p.hidden = true;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  // pins, regions and list items light up together
  $$("[data-panel]").forEach(function (panel) {
    var sticky = null;
    function hot(cut) {
      $$("[data-cut]", panel).forEach(function (el) { el.classList.toggle("is-hot", !!cut && el.getAttribute("data-cut") === cut); });
    }
    $$(".pin, .cl-list li[data-cut]", panel).forEach(function (el) {
      var cut = el.getAttribute("data-cut");
      el.addEventListener("mouseenter", function () { hot(cut); });
      el.addEventListener("mouseleave", function () { hot(sticky); });
      el.addEventListener("focus", function () { hot(cut); });
      el.addEventListener("blur", function () { hot(sticky); });
      el.addEventListener("click", function () { sticky = sticky === cut ? null : cut; hot(sticky); });
    });
  });

  /* ---------------- order links preselect the form ---------------- */
  var select = $("[data-select]");
  $$("[data-order]").forEach(function (a) {
    a.addEventListener("click", function () { if (select) select.value = a.getAttribute("data-order"); });
  });

  /* ---------------- lightbox ---------------- */
  var lb = $("[data-lb]"), lbImg = $("[data-lb-img]"), lbCap = $("[data-lb-cap]");
  var photos = [
    { id: "counter-beef", cap: "Steaks and côte de boeuf", alt: "Rump, sirloin, fillet and rib eye steaks with côte de boeuf in the counter" },
    { id: "counter-joints", cap: "Joints for roasting", alt: "Topside, rolled brisket, leg of lamb, lamb chumps and pork joints" },
    { id: "counter-grill", cap: "Grill sticks and burgers", alt: "Marinated chicken sticks, minted lamb sticks and burgers" },
    { id: "pigs-in-blankets", cap: "Pigs in blankets", alt: "Trays of pigs in blankets wrapped in streaky bacon" },
    { id: "counter-sausages", cap: "The sausage trays", alt: "Trays of sausages in the counter, each with a black chalk tag" },
    { id: "the-team", cap: "Behind the counter, Port Soif Road", alt: "The Cobo Butchers team in Christmas aprons in front of the counter" }
  ];
  var idx = 0, lastFocus = null;
  function render(i, dir) {
    idx = (i + photos.length) % photos.length;
    var p = photos[idx];
    var set = function () {
      lbImg.src = "images/work/" + p.id + (window.innerWidth > 900 ? ".webp" : "-sm.webp");
      lbImg.alt = p.alt; lbCap.textContent = p.cap;
      lb.classList.remove("is-swap");
    };
    if (dir && !reduced) { lb.style.setProperty("--dir", dir > 0 ? "16px" : "-16px"); lb.classList.add("is-swap"); setTimeout(set, 160); } else set();
  }
  function openLb(id) {
    lastFocus = document.activeElement;
    var i = photos.findIndex(function (p) { return p.id === id; });
    render(i < 0 ? 0 : i);
    lb.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
    $("[data-lb-close]").focus();
  }
  function closeLb() {
    lb.classList.remove("is-open");
    document.documentElement.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-lb-open]").forEach(function (b) { b.addEventListener("click", function () { openLb(b.getAttribute("data-lb-open")); }); });
  $("[data-lb-close]").addEventListener("click", closeLb);
  $("[data-lb-prev]").addEventListener("click", function () { render(idx - 1, -1); });
  $("[data-lb-next]").addEventListener("click", function () { render(idx + 1, 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") render(idx - 1, -1);
    if (e.key === "ArrowRight") render(idx + 1, 1);
    if (e.key === "Tab") { // keep focus inside
      var f = $$("button", lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) render(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ---------------- form: inline checks, then the parcel gets tied ---------------- */
  var form = $("[data-form]");
  if (form) {
    var parcel = $("[data-parcel]"), parcelText = $("[data-parcel-text]");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function check(input) {
      var f = input.closest(".field"); if (!f) return true;
      var v = input.value.trim(), ok = true;
      if (input.required && !v) ok = false;
      if (ok && input.type === "email" && v && !emailRe.test(v)) ok = false;
      if (ok && input.type === "tel" && v && v.replace(/\D/g, "").length < 6) ok = false;
      f.classList.toggle("is-bad", !ok);
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      return ok;
    }
    $$(".input", form).forEach(function (el) {
      el.addEventListener("blur", function () { if (el.value.trim() || el.closest(".is-bad")) check(el); });
      el.addEventListener("input", function () { if (el.closest(".is-bad")) check(el); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = $$(".input", form).filter(function (el) { return !check(el); });
      if (bad.length) { bad[0].focus(); return; }
      var btn = $("[data-submit]", form), label = $("[data-submit-label]", form);
      btn.disabled = true;
      label.innerHTML = '<span class="spinner inline-block align-middle"></span><span class="ml-2 align-middle">Sending</span>';
      var first = ($("#f-name").value.trim().split(" ")[0] || "").slice(0, 14);
      if (parcel) {
        parcel.classList.remove("is-tied"); void parcel.getBoundingClientRect();
        requestAnimationFrame(function () { parcel.classList.add("is-tied"); });
        if (parcelText && first) parcelText.textContent = "For " + first;
      }
      setTimeout(function () { form.submit(); }, reduced ? 50 : 1100);
    });
  }

  // the string ties itself when the parcel scrolls into view (the end of the cut line)
  var pc = $("[data-parcel]");
  if (pc && "IntersectionObserver" in window) {
    var pio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { pc.classList.add("is-tied"); pio.disconnect(); } }); }, { threshold: 0.6 });
    pio.observe(pc);
  } else if (pc) pc.classList.add("is-tied");

  var yr = $("[data-year]"); if (yr) yr.textContent = new Date().getFullYear();
})();
