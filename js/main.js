/* Crown & Cub: wordmark letters, floating kids things, rotating lines,
   call-number copy on desktop, teddy eyes + heart burst. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var COLORS = ["#ff5c9a", "#3b9eff", "#2fbf85", "#ffa31a", "#9b6bff", "#ff7a45"];

  /* 1. Wordmark: letters bounce in one by one */
  var wm = document.querySelector(".wordmark");
  if (wm && !reduce) {
    var txt = wm.textContent;
    wm.textContent = "";
    txt.split("").forEach(function (c, i) {
      var s = document.createElement("span");
      s.className = "ch";
      s.textContent = c;
      s.setAttribute("aria-hidden", "true");
      if (c !== " " && c !== "&") s.style.color = COLORS[i % COLORS.length];
      s.style.animationDelay = 1.0 + i * 0.06 + "s";
      wm.appendChild(s);
    });
  }

  /* 2. Floating kids things in the background */
  var box = document.getElementById("floats");
  if (box && !reduce) {
    var icons = ["tee", "dress", "cap", "sock", "star", "heart", "bear", "moon", "star"];
    var n = window.innerWidth < 640 ? 11 : 16;
    for (var i = 0; i < n; i++) {
      var el = document.createElement("div");
      var size = 32 + Math.random() * 30;
      el.className = "float";
      el.style.cssText =
        "left:" + (Math.random() * 96).toFixed(1) + "%;width:" + size + "px;height:" + size + "px;" +
        "--dur:" + (16 + Math.random() * 16).toFixed(1) + "s;" +
        "--delay:" + (-Math.random() * 30).toFixed(1) + "s;" +
        "--sway:" + (3 + Math.random() * 3).toFixed(1) + "s;" +
        "--o:" + (0.55 + Math.random() * 0.3).toFixed(2);
      el.style.color = COLORS[i % COLORS.length];
      el.innerHTML = '<svg viewBox="0 0 64 64"><use href="#i-' + icons[i % icons.length] + '"/></svg>';
      box.appendChild(el);
    }
  }

  /* 3. Rotating tagline */
  var tag = document.getElementById("tagline");
  var lines = [
    "Tiny style, big smiles.",
    "Soft fabrics, happy giggles.",
    "Dressing little stars every day.",
    "Cute today, comfy always."
  ];
  if (tag && !reduce) {
    var idx = 0;
    var show = function (t) {
      tag.innerHTML = "";
      var s = document.createElement("span");
      s.textContent = t;
      tag.appendChild(s);
      return s;
    };
    show(lines[0]);
    setInterval(function () {
      var cur = tag.firstChild;
      if (cur) cur.className = "out";
      setTimeout(function () {
        idx = (idx + 1) % lines.length;
        show(lines[idx]);
      }, 350);
    }, 3600);
  }

  /* 4. Card spotlight + call numbers (copy on desktop, call on phones) */
  document.querySelectorAll(".link-card").forEach(function (c) {
    if (!fine) return;
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
  if (fine) {
    document.querySelectorAll("[data-call]").forEach(function (a) {
      var old = a.textContent, t = null;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var done = function () {
          a.textContent = "Copied!";
          clearTimeout(t);
          t = setTimeout(function () { a.textContent = old; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(a.getAttribute("data-call")).then(done, function () { location.href = a.href; });
        } else { location.href = a.href; }
      });
    });
  }

  /* 5. Teddy: eyes follow the pointer, tap for a jump + hearts */
  var teddy = document.getElementById("teddy");
  if (!teddy) return;
  var eyes = teddy.querySelectorAll(".eye");
  if (fine && !reduce) {
    window.addEventListener("pointermove", function (e) {
      var r = teddy.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 3);
      var d = Math.max(1, Math.hypot(dx, dy)), k = Math.min(d, 160) / 160;
      eyes.forEach(function (eye) {
        eye.style.transform = "translate(" + (dx / d) * 2.4 * k + "px," + (dy / d) * 2.4 * k + "px)";
      });
    });
  }
  teddy.addEventListener("click", function () {
    if (reduce) return;
    teddy.classList.remove("jump");
    void teddy.offsetWidth;
    teddy.classList.add("jump");
    var r = teddy.getBoundingClientRect();
    for (var i = 0; i < 16; i++) {
      var h = document.createElement("div");
      h.className = "heart";
      h.style.color = COLORS[i % COLORS.length];
      h.style.left = r.left + r.width / 2 - 10 + "px";
      h.style.top = r.top + 10 + "px";
      h.style.setProperty("--dx", (Math.random() * 180 - 90).toFixed(0) + "px");
      h.style.setProperty("--dy", (-60 - Math.random() * 150).toFixed(0) + "px");
      h.style.setProperty("--r", (Math.random() * 80 - 40).toFixed(0) + "deg");
      h.innerHTML = '<svg viewBox="0 0 64 64"><use href="#i-' + (i % 3 === 0 ? "star" : "heart") + '"/></svg>';
      document.body.appendChild(h);
      h.addEventListener("animationend", function () { this.remove(); });
    }
  });
})();
