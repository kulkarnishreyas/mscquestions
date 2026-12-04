/* ==========================================================================
   WSMA Interactive Notes — shared behaviour
   Auto-wires: top bar, TOC, progress, theme, term tooltips, glossary,
   tabs, steppers, quizzes, flashcards, scroll reveal, NetGraph widgets.
   ========================================================================== */
(function () {
  "use strict";

  var WEEKS = [
    [1, "Intro to WSMA"], [2, "Network Essentials"], [3, "Graph Essentials I"],
    [4, "Graph Essentials II"], [5, "Communities I"], [6, "Diffusion II"],
    [7, "Influence I"], [8, "Homophily II"], [9, "Spam & Privacy I"],
    [10, "Privacy II"], [11, "Platforms I"], [12, "Platforms II"]
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function slug(t) { return t.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60); }

  /* ---------- Favicon (avoids /favicon.ico 404s) ---------- */
  if (!document.querySelector("link[rel~=icon]")) {
    var fav = document.createElement("link");
    fav.rel = "icon"; fav.type = "image/svg+xml"; fav.href = "assets/favicon.svg";
    document.head.appendChild(fav);
  }

  /* ---------- Theme ---------- */
  var saved = localStorage.getItem("wsma-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.setAttribute("data-theme", "dark");

  document.addEventListener("DOMContentLoaded", function () {
    var week = parseInt(document.body.getAttribute("data-week") || "0", 10);
    var page = document.body.getAttribute("data-page") || "notes"; // notes | practice | integrated | papers
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var weekHref = function (n) { return "week" + pad(n) + (page === "practice" ? "-practice" : "") + ".html"; };

    /* ---------- Top bar ---------- */
    var bar = el("header", { class: "topbar" });
    var nav = WEEKS.map(function (w) {
      return '<a href="' + weekHref(w[0]) + '" title="' + w[1] + '"' + (w[0] === week ? ' class="active"' : "") + ">W" + w[0] + "</a>";
    }).join("") + '<a href="practice-integrated.html" title="Questions spanning several weeks"' + (page === "integrated" ? ' class="active"' : "") + ">Mixed Qs</a>" +
      '<a href="previous-papers.html" title="Previous year question papers, solved"' + (page === "papers" ? ' class="active"' : "") + ">Past Papers</a>";
    var swap = "";
    if (week && page === "notes") swap = '<a class="practice-link" href="week' + pad(week) + '-practice.html">📝 Practice Qs</a>';
    if (week && page === "practice") swap = '<a class="practice-link" href="week' + pad(week) + '.html">📖 Notes</a>';
    bar.innerHTML = '<button class="icon" id="tocToggle" title="Contents">☰</button>' +
      '<a class="brand" href="index.html">WSMA <span>Notes</span></a>' +
      '<nav class="weeknav">' + nav + "</nav>" + swap +
      '<button class="icon" id="themeBtn" title="Toggle dark mode">◐</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    var prog = el("div", { class: "progress" });
    document.body.insertBefore(prog, bar.nextSibling);
    $("#themeBtn").onclick = function () {
      var d = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", d);
      localStorage.setItem("wsma-theme", d);
      document.dispatchEvent(new Event("themechange"));
    };
    var act = $(".weeknav a.active"); if (act) act.scrollIntoView({ inline: "center", block: "nearest" });

    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      prog.style.width = (100 * h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + "%";
    }, { passive: true });

    /* ---------- TOC ---------- */
    var main = $("main");
    var side = $(".sidebar");
    if (main && side) {
      var heads = $$("h2, h3", main).filter(function (h) { return !h.closest(".card, .tabs, .stepper, .quiz, figure, .callout"); });
      var ol = el("ol");
      heads.forEach(function (h) {
        if (!h.id) h.id = slug(h.textContent);
        var li = el("li", { class: h.tagName.toLowerCase() });
        var cl = h.cloneNode(true);
        $$(".src", cl).forEach(function (x) { x.remove(); });
        var num = $(".num", cl), numTxt = num ? num.textContent.trim() : "";
        if (num) num.remove();
        li.innerHTML = '<a href="#' + h.id + '">' + (numTxt ? numTxt + "&nbsp; " : "") + cl.textContent.replace(/\s+/g, " ").trim() + "</a>";
        ol.appendChild(li);
      });
      side.innerHTML = "<h4>On this page</h4>";
      side.appendChild(ol);
      $("#tocToggle").onclick = function () { side.classList.toggle("open"); };
      side.addEventListener("click", function (e) { if (e.target.tagName === "A") side.classList.remove("open"); });
      var links = $$("a", ol);
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
          }
        });
      }, { rootMargin: "-70px 0px -70% 0px" });
      heads.forEach(function (h) { io.observe(h); });
    }

    /* ---------- Term tooltips ---------- */
    var pop = el("div", { class: "term-pop" });
    document.body.appendChild(pop);
    function showPop(t) {
      var def = t.getAttribute("data-def"); if (!def) return;
      pop.innerHTML = "<b>" + (t.getAttribute("data-term") || t.textContent) + "</b>" + def;
      var r = t.getBoundingClientRect();
      pop.classList.add("show");
      var pw = pop.offsetWidth, ph = pop.offsetHeight;
      var left = Math.min(Math.max(8, r.left + window.scrollX + r.width / 2 - pw / 2), window.scrollX + document.documentElement.clientWidth - pw - 8);
      var top = r.top + window.scrollY - ph - 8;
      if (r.top - ph - 8 < 64) top = r.bottom + window.scrollY + 8;
      pop.style.left = left + "px"; pop.style.top = top + "px";
    }
    $$(".term").forEach(function (t) {
      t.setAttribute("tabindex", "0");
      t.addEventListener("mouseenter", function () { showPop(t); });
      t.addEventListener("focus", function () { showPop(t); });
      t.addEventListener("mouseleave", function () { pop.classList.remove("show"); });
      t.addEventListener("blur", function () { pop.classList.remove("show"); });
      t.addEventListener("click", function (e) { e.stopPropagation(); showPop(t); });
    });
    document.addEventListener("click", function () { pop.classList.remove("show"); });

    /* ---------- Auto glossary ---------- */
    var gl = $("#glossary");
    if (gl) {
      var seen = {}, items = [];
      $$("[data-def]").forEach(function (t) {
        var name = (t.getAttribute("data-term") || t.textContent).replace(/\s+/g, " ").trim();
        var key = name.toLowerCase();
        if (seen[key]) return;
        seen[key] = 1;
        items.push([name, t.getAttribute("data-def")]);
      });
      items.sort(function (a, b) { return a[0].localeCompare(b[0]); });
      var tools = el("div", { class: "glossary-tools" }, '<input type="search" placeholder="Filter ' + items.length + ' terms…">');
      var dl = el("dl", { class: "glossary" });
      items.forEach(function (it) {
        var dt = el("dt", null, it[0]); var dd = el("dd", null, it[1]);
        dl.appendChild(dt); dl.appendChild(dd);
      });
      gl.appendChild(tools); gl.appendChild(dl);
      $("input", tools).addEventListener("input", function (e) {
        var q = e.target.value.toLowerCase();
        var kids = dl.children;
        for (var i = 0; i < kids.length; i += 2) {
          var hit = !q || kids[i].textContent.toLowerCase().indexOf(q) >= 0 || kids[i + 1].textContent.toLowerCase().indexOf(q) >= 0;
          kids[i].classList.toggle("hidden", !hit); kids[i + 1].classList.toggle("hidden", !hit);
        }
      });
    }

    /* ---------- Tabs ---------- */
    $$(".tabs").forEach(function (tb) {
      var panels = $$(":scope > .tab-panel", tb);
      var barEl = el("div", { class: "tab-bar" });
      panels.forEach(function (p, i) {
        var b = el("button", null, p.getAttribute("data-title") || ("Tab " + (i + 1)));
        b.onclick = function () {
          panels.forEach(function (q, j) { q.classList.toggle("active", i === j); });
          $$("button", barEl).forEach(function (q, j) { q.classList.toggle("active", i === j); });
          document.dispatchEvent(new Event("tabchange"));
        };
        barEl.appendChild(b);
      });
      tb.insertBefore(barEl, tb.firstChild);
      if (panels[0]) { panels[0].classList.add("active"); barEl.firstChild.classList.add("active"); }
    });

    /* ---------- Steppers ---------- */
    $$(".stepper").forEach(function (st) {
      var steps = $$(":scope > .step", st);
      var i = 0;
      var navEl = el("div", { class: "step-nav" });
      var prev = el("button", { class: "btn" }, "← Prev");
      var next = el("button", { class: "btn primary" }, "Next →");
      var dots = el("div", { class: "dots" });
      steps.forEach(function (_, k) { var d = el("i", { title: "Step " + (k + 1) }); d.onclick = function () { go(k); }; dots.appendChild(d); });
      navEl.appendChild(prev); navEl.appendChild(dots); navEl.appendChild(next);
      st.appendChild(navEl);
      function go(k) {
        i = Math.max(0, Math.min(steps.length - 1, k));
        steps.forEach(function (s, j) { s.classList.toggle("active", i === j); });
        $$("i", dots).forEach(function (d, j) { d.classList.toggle("on", j <= i); });
        prev.disabled = i === 0; next.disabled = i === steps.length - 1;
        st.dispatchEvent(new CustomEvent("step", { detail: i }));
      }
      prev.onclick = function () { go(i - 1); };
      next.onclick = function () { go(i + 1); };
      go(0);
    });

    /* ---------- Quizzes ---------- */
    $$(".quiz").forEach(function (qz) {
      var ans = (qz.getAttribute("data-answer") || "").split(",").map(function (s) { return s.trim(); });
      $$(".opts button", qz).forEach(function (b, idx) {
        var key = b.getAttribute("data-k") || String.fromCharCode(97 + idx);
        b.onclick = function () {
          if (qz.classList.contains("answered")) return;
          qz.classList.add("answered");
          var ok = ans.indexOf(key) >= 0;
          b.classList.add(ok ? "correct" : "wrong");
          $$(".opts button", qz).forEach(function (o, j) {
            var k2 = o.getAttribute("data-k") || String.fromCharCode(97 + j);
            if (ans.indexOf(k2) >= 0) o.classList.add("correct");
          });
          qz.setAttribute("data-result", ok ? "1" : "0");
          updateScore();
        };
      });
    });
    function updateScore() {
      var s = $("#quizScore"); if (!s) return;
      var all = $$(".quiz"), done = all.filter(function (q) { return q.classList.contains("answered"); });
      var right = done.filter(function (q) { return q.getAttribute("data-result") === "1"; });
      s.textContent = right.length + " / " + done.length + " correct (" + all.length + " questions)";
    }
    updateScore();

    /* ---------- Show / hide all answers ---------- */
    $$("[data-answers-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var scope = b.closest(".qbank-scope") || document;
        var dets = $$("details.ans", scope);
        var open = !dets.every(function (d) { return d.open; });
        dets.forEach(function (d) { d.open = open; });
        b.textContent = open ? "Hide all answers" : "Show all answers";
      });
    });

    /* ---------- Flashcards ---------- */
    $$(".fc").forEach(function (c) { c.onclick = function () { c.classList.toggle("flipped"); }; });

    /* ---------- Reveal on scroll ---------- */
    var rio = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in-view"); rio.unobserve(en.target); } });
    }, { threshold: 0.15 });
    $$(".reveal, figure").forEach(function (e) { rio.observe(e); });
    $$(".anim-draw").forEach(function (e) { var s = e.closest("svg"); if (s && !s.closest("figure")) rio.observe(s); });

    /* ---------- Pager ---------- */
    var pg = $(".pager");
    if (pg && week && page === "practice") {
      pg.innerHTML = '<a href="week' + pad(week) + '.html">← Week ' + week + " notes</a>" +
        (week < 12 ? '<a href="week' + pad(week + 1) + '-practice.html">Week ' + (week + 1) + " practice →</a>" : '<a href="practice-integrated.html">Mixed cross-week questions →</a>');
    } else if (pg && page === "integrated") {
      pg.innerHTML = '<a href="week12-practice.html">← Week 12 practice</a><a href="previous-papers.html">Previous year papers →</a>';
    } else if (pg && page === "papers") {
      pg.innerHTML = '<a href="practice-integrated.html">← Mixed cross-week questions</a><a href="index.html">All weeks →</a>';
    } else if (pg && week) {
      var p = week > 1 ? '<a href="week' + String(week - 1).padStart(2, "0") + '.html">← Week ' + (week - 1) + ": " + WEEKS[week - 2][1] + "</a>" : '<a href="index.html">← All weeks</a>';
      var n = week < 12 ? '<a href="week' + String(week + 1).padStart(2, "0") + '.html">Week ' + (week + 1) + ": " + WEEKS[week][1] + " →</a>" : '<a href="index.html">All weeks →</a>';
      pg.innerHTML = p + n;
    }

    /* ---------- NetGraph auto-init ---------- */
    $$("[data-netgraph]").forEach(function (host) {
      try { NetGraph.fromAttr(host); } catch (e) { console.error("NetGraph", e); }
    });
  });

  /* ==========================================================================
     NetGraph — tiny SVG network renderer for teaching
     Usage (JS):
       var g = NetGraph.create(hostEl, {
         nodes: [{id:"A", x:100, y:80, label:"A", group:0}, ...],   // x,y optional (auto circle / force layout)
         edges: [["A","B"], ["B","C", 2]],                         // optional 3rd item = weight (shown)
         directed: false, width: 520, height: 320, radius: 18,
         layout: "force" | "circle" | "fixed",                     // default: fixed if all have x,y else force
         onNodeClick: function(id, g) {}, showWeights: false, curved: false
       });
       g.color(id, cssColor)       g.colorAll(cssColor)          g.reset()
       g.highlightEdge(a,b,color)  g.label(id,text)              g.sub(id, text)  (small text under node)
       g.neighbors(id)  g.degree(id)  g.inDegree(id)  g.outDegree(id)
       g.bfs(src) -> {dist, parent}  g.shortestPaths(a,b) -> array of paths
       g.pulse(id)   g.flash(a,b)   (animated particle along edge)
       g.groups(mapIdToGroupIndex)  (colour by community, palette 0..5)
     Usage (HTML): <div data-netgraph='{"nodes":[...],"edges":[...],"mode":"degree"}'></div>
       mode "degree": click a node to highlight it + neighbours and show its degree.
       mode "path":   click two nodes to show all shortest paths between them.
       mode "none":   static.
     ========================================================================== */
  var NS = "http://www.w3.org/2000/svg";
  var PALETTE = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)"];
  function sv(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  function layoutCircle(nodes, w, h, r) {
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - r - 10;
    nodes.forEach(function (n, i) {
      var a = -Math.PI / 2 + 2 * Math.PI * i / nodes.length;
      n.x = cx + R * Math.cos(a); n.y = cy + R * Math.sin(a);
    });
  }
  function layoutForce(nodes, edges, w, h, r) {
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    nodes.forEach(function (n) { if (n.x == null) { n.x = w * (0.2 + 0.6 * rnd()); n.y = h * (0.2 + 0.6 * rnd()); } });
    var idx = {}; nodes.forEach(function (n, i) { idx[n.id] = i; });
    var k = Math.sqrt((w * h) / Math.max(1, nodes.length)) * 0.75;
    for (var it = 0; it < 400; it++) {
      var t = 0.1 * (1 - it / 400) * w;
      var dx = nodes.map(function () { return 0; }), dy = dx.slice();
      for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
        var ddx = nodes[i].x - nodes[j].x, ddy = nodes[i].y - nodes[j].y, d = Math.sqrt(ddx * ddx + ddy * ddy) + 0.01;
        var f = k * k / d; dx[i] += ddx / d * f; dy[i] += ddy / d * f; dx[j] -= ddx / d * f; dy[j] -= ddy / d * f;
      }
      edges.forEach(function (e) {
        var a = idx[e[0]], b = idx[e[1]]; if (a == null || b == null) return;
        var ddx = nodes[a].x - nodes[b].x, ddy = nodes[a].y - nodes[b].y, d = Math.sqrt(ddx * ddx + ddy * ddy) + 0.01;
        var f = d * d / k; dx[a] -= ddx / d * f; dy[a] -= ddy / d * f; dx[b] += ddx / d * f; dy[b] += ddy / d * f;
      });
      nodes.forEach(function (n, i) {
        var d = Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i]) + 0.01;
        n.x += dx[i] / d * Math.min(d, t); n.y += dy[i] / d * Math.min(d, t);
        n.x = Math.max(r + 6, Math.min(w - r - 6, n.x)); n.y = Math.max(r + 6, Math.min(h - r - 18, n.y));
      });
    }
  }

  var NetGraph = {
    create: function (host, o) {
      o = o || {};
      var W = o.width || 520, H = o.height || 320, R = o.radius || 18;
      var nodes = (o.nodes || []).map(function (n) { return typeof n === "string" ? { id: n } : Object.assign({}, n); });
      var edges = o.edges || [];
      var directed = !!o.directed;
      var layout = o.layout || (nodes.every(function (n) { return n.x != null; }) ? "fixed" : "force");
      if (layout === "circle") layoutCircle(nodes, W, H, R);
      else if (layout === "force") layoutForce(nodes, edges, W, H, R);
      var byId = {}; nodes.forEach(function (n) { byId[n.id] = n; });

      var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, width: W, role: "img" });
      svg.style.maxWidth = "100%"; svg.style.touchAction = "manipulation";
      var defs = sv("defs", {});
      var mid = "arr" + Math.random().toString(36).slice(2, 8);
      var mk = sv("marker", { id: mid, viewBox: "0 0 10 10", refX: "10", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
      mk.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", fill: "var(--muted)" }));
      defs.appendChild(mk); svg.appendChild(defs);
      var gE = sv("g", {}), gN = sv("g", {}), gFx = sv("g", {});
      svg.appendChild(gE); svg.appendChild(gFx); svg.appendChild(gN);

      var edgeEls = [];
      function hasReverse(a, b) { return edges.some(function (e) { return e[0] === b && e[1] === a; }); }
      edges.forEach(function (e) {
        var a = byId[e[0]], b = byId[e[1]]; if (!a || !b) return;
        var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var x1 = a.x + dx / d * R, y1 = a.y + dy / d * R, x2 = b.x - dx / d * (R + (directed ? 2 : 0)), y2 = b.y - dy / d * (R + (directed ? 2 : 0));
        var p;
        if ((o.curved || (directed && hasReverse(e[0], e[1])))) {
          var mx = (x1 + x2) / 2 - dy / d * 18, my = (y1 + y2) / 2 + dx / d * 18;
          p = sv("path", { d: "M" + x1 + "," + y1 + " Q" + mx + "," + my + " " + x2 + "," + y2, fill: "none", class: "edge" });
        } else {
          p = sv("path", { d: "M" + x1 + "," + y1 + " L" + x2 + "," + y2, fill: "none", class: "edge" });
        }
        if (directed) p.setAttribute("marker-end", "url(#" + mid + ")");
        gE.appendChild(p);
        var rec = { a: e[0], b: e[1], w: e[2], el: p };
        if ((o.showWeights || e[2] != null) && e[2] != null) {
          var wt = sv("text", { x: (a.x + b.x) / 2 - dy / d * 10, y: (a.y + b.y) / 2 + dx / d * 10, class: "lbl" });
          wt.style.fontSize = "12px"; wt.style.fill = "var(--c3)"; wt.textContent = e[2];
          gE.appendChild(wt); rec.wEl = wt;
        }
        edgeEls.push(rec);
      });

      var nodeEls = {};
      nodes.forEach(function (n) {
        var g = sv("g", { class: "node", transform: "translate(" + n.x + "," + n.y + ")" });
        g.style.cursor = o.onNodeClick ? "pointer" : "default";
        var c = sv("circle", { r: n.r || R });
        if (n.group != null) c.style.stroke = PALETTE[n.group % PALETTE.length];
        var t = sv("text", { class: "lbl" }); t.textContent = n.label != null ? n.label : n.id;
        var s = sv("text", { class: "lbl", y: (n.r || R) + 13 }); s.style.fontSize = "11px"; s.style.fill = "var(--muted)"; s.style.fontWeight = "600";
        g.appendChild(c); g.appendChild(t); g.appendChild(s); gN.appendChild(g);
        nodeEls[n.id] = { g: g, c: c, t: t, s: s };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); if (o.onNodeClick) o.onNodeClick(n.id, api); });
      });
      host.appendChild(svg);

      function adj() {
        var m = {}; nodes.forEach(function (n) { m[n.id] = []; });
        edges.forEach(function (e) { if (!m[e[0]] || !m[e[1]]) return; m[e[0]].push(e[1]); if (!directed) m[e[1]].push(e[0]); });
        return m;
      }
      var api = {
        svg: svg, nodes: nodes, edges: edges, byId: byId,
        color: function (id, col, fill) {
          var ne = nodeEls[id]; if (!ne) return api;
          ne.c.style.stroke = col; ne.c.style.fill = fill || (col ? "color-mix(in srgb, " + col + " 22%, var(--surface))" : "");
          return api;
        },
        colorAll: function (col) { nodes.forEach(function (n) { api.color(n.id, col); }); return api; },
        groups: function (map) { for (var k in map) api.color(k, PALETTE[map[k] % PALETTE.length]); return api; },
        label: function (id, txt) { if (nodeEls[id]) nodeEls[id].t.textContent = txt; return api; },
        sub: function (id, txt) { if (nodeEls[id]) nodeEls[id].s.textContent = txt == null ? "" : txt; return api; },
        highlightEdge: function (a, b, col, width) {
          edgeEls.forEach(function (r) {
            if ((r.a === a && r.b === b) || (!directed && r.a === b && r.b === a)) {
              r.el.style.stroke = col || "var(--accent)"; r.el.style.strokeWidth = width || 4; r.el.style.opacity = 1;
            }
          });
          return api;
        },
        dimEdges: function () { edgeEls.forEach(function (r) { r.el.style.opacity = .18; }); return api; },
        reset: function () {
          nodes.forEach(function (n) {
            var ne = nodeEls[n.id]; ne.c.style.stroke = n.group != null ? PALETTE[n.group % PALETTE.length] : ""; ne.c.style.fill = ""; ne.s.textContent = "";
            ne.t.textContent = n.label != null ? n.label : n.id; ne.c.classList.remove("anim-pulse");
          });
          edgeEls.forEach(function (r) { r.el.style.stroke = ""; r.el.style.strokeWidth = ""; r.el.style.opacity = ""; });
          gFx.innerHTML = "";
          return api;
        },
        neighbors: function (id) { return adj()[id] || []; },
        degree: function (id) { return edges.filter(function (e) { return e[0] === id || e[1] === id; }).length; },
        outDegree: function (id) { return edges.filter(function (e) { return e[0] === id; }).length; },
        inDegree: function (id) { return edges.filter(function (e) { return e[1] === id; }).length; },
        bfs: function (src) {
          var m = adj(), dist = {}, parent = {}, q = [src]; dist[src] = 0; parent[src] = [];
          while (q.length) {
            var u = q.shift();
            m[u].forEach(function (v) {
              if (dist[v] == null) { dist[v] = dist[u] + 1; parent[v] = [u]; q.push(v); }
              else if (dist[v] === dist[u] + 1) parent[v].push(u);
            });
          }
          return { dist: dist, parent: parent };
        },
        shortestPaths: function (a, b) {
          var r = api.bfs(a); if (r.dist[b] == null) return [];
          var out = [];
          (function walk(v, acc) {
            if (v === a) { out.push([a].concat(acc)); return; }
            r.parent[v].forEach(function (p) { walk(p, [v].concat(acc)); });
          })(b, []);
          return out;
        },
        pulse: function (id) {
          // animate the circle, not the <g>: a CSS transform on the <g> would override its translate() position
          var ne = nodeEls[id]; if (ne) { ne.c.classList.remove("anim-pulse"); void ne.c.getBBox(); ne.c.classList.add("anim-pulse"); }
          return api;
        },
        flash: function (a, b, col, ms) {
          var A = byId[a], B = byId[b]; if (!A || !B) return api;
          var dot = sv("circle", { r: 6, cx: A.x, cy: A.y, fill: col || "var(--c3)" });
          gFx.appendChild(dot);
          var t0 = performance.now(), dur = ms || 600;
          (function step(t) {
            var k = Math.min(1, (t - t0) / dur);
            dot.setAttribute("cx", A.x + (B.x - A.x) * k); dot.setAttribute("cy", A.y + (B.y - A.y) * k);
            if (k < 1) requestAnimationFrame(step); else dot.remove();
          })(t0);
          return api;
        }
      };
      return api;
    },

    fromAttr: function (host) {
      var cfg = JSON.parse(host.getAttribute("data-netgraph"));
      var mode = cfg.mode || "degree";
      var info = el("div", { class: "controls" });
      var out = el("span", { class: "readout" }, mode === "path" ? "Click two nodes" : mode === "degree" ? "Click a node" : "");
      if (mode !== "none") info.appendChild(out);
      var picked = [];
      cfg.onNodeClick = mode === "none" ? null : function (id, g) {
        g.reset();
        if (mode === "degree") {
          g.color(id, "var(--c4)");
          g.neighbors(id).forEach(function (n) { g.color(n, "var(--c2)"); g.highlightEdge(id, n, "var(--c4)"); });
          if (g.edges.length && cfg.directed) {
            out.textContent = id + ": in-degree " + g.inDegree(id) + ", out-degree " + g.outDegree(id);
          } else {
            out.textContent = id + ": degree " + g.degree(id) + " → neighbours " + (g.neighbors(id).join(", ") || "none");
          }
        } else if (mode === "path") {
          picked.push(id); if (picked.length > 2) picked = [id];
          picked.forEach(function (p) { g.color(p, "var(--c4)"); });
          if (picked.length === 2) {
            var ps = g.shortestPaths(picked[0], picked[1]);
            if (!ps.length) { out.textContent = "No path — the nodes are in different components"; return; }
            ps.forEach(function (p) { for (var i = 0; i < p.length - 1; i++) g.highlightEdge(p[i], p[i + 1], "var(--c3)"); });
            out.textContent = "Distance " + (ps[0].length - 1) + " · " + ps.length + " shortest path(s): " + ps.map(function (p) { return p.join("→"); }).join("  |  ");
          } else out.textContent = "Now click a second node";
        }
      };
      var g = NetGraph.create(host, cfg);
      host.appendChild(info);
      if (cfg.groups) g.groups(cfg.groups);
      host.netgraph = g;
      return g;
    },
    palette: PALETTE
  };
  window.NetGraph = NetGraph;
})();
