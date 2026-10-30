/* Supply Chain Analytics — Interactive Notes : shared engine
   Components (auto-initialised on DOMContentLoaded):
   - top nav + theme toggle + reading progress bar
   - auto TOC from main h2/h3 with scrollspy
   - .term[data-def] tooltips
   - .glossary-wrap search filter
   - .tabs > .tab[data-title]
   - .flip cards
   - .stepper > .step  (animated step-by-step)
   - .reveal scroll animations
   - .quiz[data-set]  rendered from window.QUIZ_DATA
   - SCA.chart(), SCA.widget() helpers for calculators
*/
(function () {
  "use strict";
  const PAGES = [
    ["index.html", "Home"],
    ["week01.html", "W1 SCM Basics"],
    ["week02.html", "W2 APS & ERP"],
    ["week03.html", "W3 Optimization & Procurement"],
    ["week04.html", "W4 Demand Forecasting"],
    ["week05.html", "W5 Demand & Master Planning"],
    ["week06.html", "W6 Inventory Planning"],
    ["week07.html", "W7 Analytics Drivers"],
    ["week08.html", "W8 Transport Planning"],
    ["week09.html", "W9 Warehousing & LP/MIP"],
    ["week10.html", "W10 Network Design"],
    ["week11.html", "W11 Advanced Techniques"],
    ["week12.html", "W12 Future Trends"],
    "|",
    ["qb-m1.html", "QB M1"],
    ["qb-m2.html", "QB M2"],
    ["qb-m3.html", "QB M3"],
    ["qb-m4.html", "QB M4"],
    ["qb-m5.html", "QB M5"],
    ["qb-m6.html", "QB M6"],
    ["qb-m7.html", "QB M7"],
  ];
  const here = (location.pathname.split("/").pop() || "index.html");
  const PAGE_KEY = "sca:" + here;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, attrs = {}, html) => {
    const e = document.createElement(tag);
    for (const k in attrs) { if (k === "class") e.className = attrs[k]; else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    return e;
  };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- theme (apply ASAP) ---------- */
  const theme = store.get("sca:theme", window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  function buildTopbar() {
    if ($(".topbar")) return;
    const bar = el("div", { class: "topbar" });
    bar.appendChild(el("a", { class: "logo", href: "index.html" }, "SCA <span>Notes</span>"));
    const nav = el("nav");
    PAGES.forEach((p) => {
      if (p === "|") { nav.appendChild(el("span", { class: "sep" })); return; }
      const a = el("a", { href: p[0] }, p[1]);
      if (p[0] === here) a.classList.add("active");
      nav.appendChild(a);
    });
    bar.appendChild(nav);
    const tbtn = el("button", { class: "iconbtn", title: "Toggle dark mode", onclick: () => {
      const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t); store.set("sca:theme", t);
    } }, "🌓");
    const pbtn = el("button", { class: "iconbtn", title: "Print / save as PDF (answers expanded)", onclick: () => window.print() }, "🖨️");
    bar.appendChild(tbtn); bar.appendChild(pbtn);
    document.body.prepend(bar);
    document.body.prepend(el("div", { class: "readbar" }));
    const a = nav.querySelector("a.active"); if (a) a.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function readProgress() {
    const rb = $(".readbar"); if (!rb) return;
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    rb.style.width = pct + "%";
  }

  /* ---------- TOC ---------- */
  function buildToc() {
    const main = $("main"); const toc = $(".toc"); if (!main || !toc) return;
    toc.innerHTML = "<h4>On this page</h4>";
    const hs = $$("h2, h3", main).filter((h) => !h.closest(".qcard") && !h.closest(".tab") && !h.closest(".flip") && !h.closest(".widget"));
    hs.forEach((h, i) => {
      if (!h.id) h.id = (h.textContent || "s").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) + "-" + i;
      const a = el("a", { href: "#" + h.id, class: h.tagName === "H3" ? "lvl3" : "" }, h.textContent.replace(/^\s*\d+\s*/, (m) => m));
      toc.appendChild(a);
    });
    const links = $$("a", toc);
    const obs = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)); const act = toc.querySelector("a.active"); if (act) act.scrollIntoView({ block: "nearest" }); } });
    }, { rootMargin: "-70px 0px -70% 0px" });
    hs.forEach((h) => obs.observe(h));
  }

  /* ---------- term tooltips ---------- */
  function initTerms() {
    const pop = el("div", { class: "tip-pop" }); document.body.appendChild(pop);
    let pinned = null;
    const show = (t) => {
      pop.innerHTML = "<b>" + (t.dataset.title || t.textContent) + "</b><br>" + t.dataset.def;
      const r = t.getBoundingClientRect();
      pop.classList.add("show");
      const pw = pop.offsetWidth, ph = pop.offsetHeight;
      let x = Math.min(window.innerWidth - pw - 10, Math.max(10, r.left + r.width / 2 - pw / 2));
      let y = r.bottom + 8; if (y + ph > window.innerHeight - 10) y = r.top - ph - 8;
      pop.style.left = x + "px"; pop.style.top = y + "px";
    };
    const hide = () => pop.classList.remove("show");
    document.addEventListener("mouseover", (e) => { const t = e.target.closest(".term[data-def]"); if (t && !pinned) show(t); });
    document.addEventListener("mouseout", (e) => { const t = e.target.closest(".term[data-def]"); if (t && !pinned) hide(); });
    document.addEventListener("click", (e) => { const t = e.target.closest(".term[data-def]"); if (t) { pinned = pinned === t ? null : t; if (pinned) show(t); else hide(); } else if (pinned) { pinned = null; hide(); } });
    window.addEventListener("scroll", () => { if (!pinned) hide(); }, { passive: true });
  }

  /* ---------- glossary search ---------- */
  function initGlossary() {
    $$("dl.glossary").forEach((dl) => {
      const inp = el("input", { class: "glossary-search", type: "search", placeholder: "🔍 Search " + dl.children.length + " terms…" });
      dl.parentNode.insertBefore(inp, dl);
      inp.addEventListener("input", () => { const q = inp.value.toLowerCase(); Array.from(dl.children).forEach((d) => { d.style.display = d.textContent.toLowerCase().includes(q) ? "" : "none"; }); });
    });
  }

  /* ---------- tabs ---------- */
  function initTabs() {
    $$(".tabs").forEach((tabs) => {
      const panes = Array.from(tabs.children).filter((c) => c.classList.contains("tab"));
      const bar = el("div", { class: "tabs-bar" });
      panes.forEach((p, i) => {
        const b = el("button", { type: "button" }, p.dataset.title || "Tab " + (i + 1));
        b.addEventListener("click", () => { panes.forEach((q, j) => { q.classList.toggle("on", i === j); bar.children[j].classList.toggle("on", i === j); }); });
        bar.appendChild(b);
      });
      tabs.prepend(bar);
      if (panes.length) { panes[0].classList.add("on"); bar.children[0].classList.add("on"); }
    });
  }

  /* ---------- flips ---------- */
  function initFlips() {
    $$(".flip").forEach((f) => {
      if (!f.querySelector(".inner")) { const inner = el("div", { class: "inner" }); while (f.firstChild) inner.appendChild(f.firstChild); f.appendChild(inner); }
      f.addEventListener("click", () => f.classList.toggle("on"));
    });
  }

  /* ---------- stepper ---------- */
  function initSteppers() {
    $$(".stepper").forEach((st) => {
      const steps = $$(".step", st).filter((x) => x.closest(".stepper") === st); if (!steps.length || st.querySelector(":scope > .ctrl")) return;
      let i = 0, timer = null;
      const ctrl = el("div", { class: "ctrl" });
      const prev = el("button", { class: "btn ghost small", type: "button" }, "◀ Back");
      const next = el("button", { class: "btn small", type: "button" }, "Next step ▶");
      const play = el("button", { class: "btn ghost small", type: "button" }, "▶ Auto-play");
      const all = el("button", { class: "btn ghost small", type: "button" }, "Show all");
      const cnt = el("span", { class: "count" });
      const render = () => {
        steps.forEach((s, j) => { s.classList.toggle("shown", j <= i); s.classList.toggle("current", j === i); });
        prev.disabled = i === 0; next.disabled = i === steps.length - 1; cnt.textContent = "Step " + (i + 1) + " / " + steps.length;
      };
      prev.onclick = () => { if (i > 0) { i--; render(); } };
      next.onclick = () => { if (i < steps.length - 1) { i++; render(); } };
      all.onclick = () => { i = steps.length - 1; render(); };
      play.onclick = () => {
        if (timer) { clearInterval(timer); timer = null; play.textContent = "▶ Auto-play"; return; }
        if (i >= steps.length - 1) i = -1;
        play.textContent = "⏸ Pause";
        const tick = () => { if (i < steps.length - 1) { i++; render(); } else { clearInterval(timer); timer = null; play.textContent = "▶ Auto-play"; } };
        tick(); timer = setInterval(tick, +(st.dataset.speed || 2200));
      };
      [prev, next, play, all, cnt].forEach((b) => ctrl.appendChild(b));
      st.appendChild(ctrl); render();
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    const obs = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }), { threshold: 0.15 });
    $$(".reveal, .diagram").forEach((n) => { if (n.classList.contains("diagram")) n.classList.add("reveal"); obs.observe(n); });
  }

  /* ---------- quiz engine ----------
     window.QUIZ_DATA = { <setName>: [ question, ... ], ... }
     MCQ question:    { q:"html", o:["a","b","c","d"], a:1, e:"explanation html", tag:"optional topic" }
     Reveal question: { q:"html", ans:"model answer html", pts:["key point", ...] (optional), tag }
     Container: <div class="quiz" data-set="oneMark" data-marks="1" data-title="..."></div>
  */
  function initQuizzes() {
    const data = window.QUIZ_DATA || {};
    const scores = store.get(PAGE_KEY + ":scores", {});
    $$(".quiz[data-set]").forEach((box) => {
      const set = box.dataset.set; const qs = data[set];
      if (!qs || !qs.length) { box.innerHTML = "<p class='kbd-hint'>No questions found for set “" + set + "”.</p>"; return; }
      const marks = box.dataset.marks || "";
      let order = qs.map((_, i) => i);
      let shuffleOpts = false, views = [];
      // optionally permute MCQ options so the correct letter is not always in the same place
      const view = (q) => {
        if (!shuffleOpts || !q.o) return q;
        const perm = shuffle(q.o.map((_, i) => i));
        return Object.assign({}, q, { o: perm.map((i) => q.o[i]), a: perm.indexOf(q.a) });
      };
      const head = el("div", { class: "quiz-head" });
      const scoreEl = el("span", { class: "score" });
      const list = el("div", { class: "qlist" });
      const mcqCount = qs.filter((q) => q.o).length;
      const state = { answered: 0, correct: 0, selfOk: 0, selfTotal: 0 };
      const updateScore = () => {
        const parts = [];
        if (mcqCount) parts.push("✔ " + state.correct + " / " + state.answered + " answered (of " + mcqCount + ")");
        if (qs.length - mcqCount) parts.push("Self-marked: " + state.selfOk + " / " + state.selfTotal);
        scoreEl.textContent = parts.join("  ·  ");
        if (mcqCount && state.answered === mcqCount) {
          const pct = Math.round((state.correct / mcqCount) * 100);
          const prevBest = (scores[set] || {}).best || 0;
          scores[set] = { best: Math.max(prevBest, pct), last: pct, n: mcqCount }; store.set(PAGE_KEY + ":scores", scores);
          scoreEl.textContent += "  ·  " + pct + "% (best " + scores[set].best + "%)";
        }
      };
      const render = () => {
        list.innerHTML = ""; Object.assign(state, { answered: 0, correct: 0, selfOk: 0, selfTotal: 0 });
        views = order.map((qi) => view(qs[qi]));
        views.forEach((q, n) => list.appendChild(card(q, n + 1)));
        updateScore();
      };
      const card = (q, n) => {
        const c = el("div", { class: "qcard" });
        const tag = q.tag ? "<span class='tag'>" + q.tag + "</span>" : "";
        const mk = marks ? "<span class='marks'>" + marks + " mark" + (marks === "1" ? "" : "s") + "</span>" : "";
        c.appendChild(el("div", { class: "qn" }, "Q" + n + mk + tag));
        c.appendChild(el("div", { class: "qt" }, q.q));
        if (q.o) {
          const opts = el("div", { class: "opts" });
          const letters = "abcdefgh";
          q.o.forEach((o, i) => {
            const b = el("button", { class: "opt", type: "button" }, "<b>" + letters[i] + ")</b> " + o);
            b.addEventListener("click", () => {
              if (c.classList.contains("done")) return;
              c.classList.add("done");
              const ok = i === q.a; state.answered++; if (ok) state.correct++;
              c.classList.add(ok ? "ok" : "bad");
              $$(".opt", opts).forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add("right"); else if (j === i) x.classList.add("wrong"); });
              updateScore();
            });
            opts.appendChild(b);
          });
          c.appendChild(opts);
          c.appendChild(el("div", { class: "exp" }, "<b>Answer: " + letters[q.a] + ") " + q.o[q.a] + "</b>" + (q.e ? "<br>" + q.e : "")));
        } else {
          const btn = el("button", { class: "btn ghost small", type: "button" }, "Show model answer");
          btn.addEventListener("click", () => { c.classList.toggle("open"); btn.textContent = c.classList.contains("open") ? "Hide answer" : "Show model answer"; });
          c.appendChild(btn);
          let ans = q.ans || "";
          if (q.pts && q.pts.length) ans += "<div class='pts'><b>Key points examiners look for:</b><ul>" + q.pts.map((p) => "<li>" + p + "</li>").join("") + "</ul></div>";
          c.appendChild(el("div", { class: "ans" }, ans));
          const sm = el("div", { class: "selfmark" });
          let marked = null;
          const mkBtn = (txt, cls, good) => { const b = el("button", { class: "btn small " + cls, type: "button" }, txt); b.onclick = () => {
            if (marked === null) state.selfTotal++; else if (marked) state.selfOk--;
            marked = good; if (good) state.selfOk++; c.classList.remove("ok", "bad"); c.classList.add(good ? "ok" : "bad"); updateScore(); }; return b; };
          sm.appendChild(mkBtn("✔ I got it", "ok", true)); sm.appendChild(mkBtn("✘ Revise again", "bad", false));
          c.appendChild(sm);
        }
        return c;
      };
      const mkHead = (txt, fn, cls = "ghost") => { const b = el("button", { class: "btn small " + cls, type: "button" }, txt); b.onclick = fn; head.appendChild(b); };
      mkHead("↺ Reset", () => { order = qs.map((_, i) => i); render(); });
      mkHead("🔀 Shuffle", () => { order = shuffle(order); render(); });
      if (mcqCount) {
        const sb = el("button", { class: "btn small ghost", type: "button", title: "Randomise the order of a/b/c/d within each question" }, "🎲 Shuffle options");
        sb.onclick = () => { shuffleOpts = !shuffleOpts; sb.textContent = shuffleOpts ? "🎲 Options shuffled (click for printed order)" : "🎲 Shuffle options"; sb.classList.toggle("ok", shuffleOpts); render(); };
        head.appendChild(sb);
      }
      mkHead("👁 Reveal all", () => {
        $$(".qcard", list).forEach((c) => { if (c.querySelector(".opts")) { c.classList.add("done"); const q = views[$$(".qcard", list).indexOf(c)]; $$(".opt", c).forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add("right"); }); } else c.classList.add("open"); });
      });
      if (mcqCount) mkHead("Retry wrong only", () => {
        const wrong = []; $$(".qcard", list).forEach((c, k) => { if (c.classList.contains("bad") || !c.classList.contains("done")) wrong.push(order[k]); });
        if (wrong.length) { order = wrong; render(); }
      });
      head.appendChild(scoreEl);
      box.appendChild(head); box.appendChild(list);
      const best = (scores[set] || {}).best; if (best !== undefined) head.appendChild(el("span", { class: "kbd-hint" }, "Previous best: " + best + "%"));
      render();
    });
  }

  /* ---------- section completion ---------- */
  function initDone() {
    const done = store.get(PAGE_KEY + ":done", {});
    const secs = $$("main > section[id]");
    secs.forEach((s) => {
      const b = el("button", { class: "btn small ghost done-btn", type: "button" });
      const paint = () => { b.textContent = done[s.id] ? "✅ Marked as studied (click to undo)" : "☐ Mark this section as studied"; b.classList.toggle("ok", !!done[s.id]); };
      b.onclick = () => { done[s.id] = !done[s.id]; store.set(PAGE_KEY + ":done", done); store.set(PAGE_KEY + ":total", secs.length); paint(); };
      paint(); s.appendChild(b);
    });
    if (secs.length) store.set(PAGE_KEY + ":total", secs.length);
  }

  /* ---------- helpers for page authors ---------- */
  const SCA = (window.SCA = window.SCA || {});
  SCA.store = store; SCA.el = el; SCA.$ = $; SCA.$$ = $$;
  /* animation frame that still advances when rAF is throttled (background tab / hidden pane) */
  SCA.raf = function (cb) {
    const tok = { cancelled: false, done: false };
    const run = () => { if (tok.done || tok.cancelled) return; tok.done = true; cb(performance.now()); };
    if (window.requestAnimationFrame) requestAnimationFrame(run);
    setTimeout(run, 34);
    return tok;
  };
  SCA.caf = function (tok) { if (tok && typeof tok === "object") tok.cancelled = true; else if (tok) cancelAnimationFrame(tok); };
  SCA.fmt = (x, d = 2) => (isFinite(x) ? Number(x).toLocaleString("en-IN", { maximumFractionDigits: d }) : "—");
  /* SCA.widget(rootEl, compute)
     rootEl contains inputs with data-k="name"; compute(values) returns html for .out */
  SCA.widget = function (root, compute) {
    if (typeof root === "string") root = document.getElementById(root) || $(root);
    if (!root) return;
    const out = root.querySelector(".out") || root.appendChild(el("div", { class: "out" }));
    const num = (s) => (typeof s === "string" && s.trim() !== "" && isFinite(Number(s)) ? Number(s) : s);
    const run = () => {
      const v = {};
      $$("[data-k]", root).forEach((i) => {
        let val;
        if (i.type === "checkbox") val = i.checked;
        else if (i.type === "number" || i.type === "range") val = i.value === "" ? NaN : parseFloat(i.value);
        else val = num(i.value); // selects / text: numeric strings become numbers so "+" adds instead of concatenating
        v[i.dataset.k] = val;
        const lab = root.querySelector("[data-show='" + i.dataset.k + "']"); if (lab) lab.textContent = i.type === "checkbox" ? (i.checked ? "on" : "off") : i.value;
      });
      try { const html = compute(v, root); if (html !== undefined && html !== null) out.innerHTML = html; }
      catch (e) { out.innerHTML = "<span style='color:var(--danger)'>Check the inputs: " + e.message + "</span>"; console.error(e); }
    };
    $$("[data-k]", root).forEach((i) => { i.addEventListener("input", run); i.addEventListener("change", run); });
    run(); return run;
  };
  /* SCA.chart(svgEl, {labels:[...], series:[{name, data:[...], color, dash}], yLabel, bars:false})  simple line/bar chart */
  SCA.chart = function (svg, cfg) {
    if (typeof svg === "string") svg = document.getElementById(svg);
    if (!svg || !cfg || !cfg.series || !cfg.labels) return;
    // animate (line draw / bar grow) only on the first render; re-renders from slider moves must not replay the animation
    const first = !svg.dataset.drawn; svg.dataset.drawn = "1";
    const W = cfg.width || 640, H = cfg.height || 300, P = { l: 48, r: 14, t: cfg.yLabel ? 28 : 16, b: 40 };
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    const all = cfg.series.flatMap((s) => s.data.filter((x) => x !== null && x !== undefined));
    const finite = all.filter((x) => isFinite(x));
    let mn = cfg.min !== undefined ? cfg.min : Math.min(0, ...finite), mx = cfg.max !== undefined ? cfg.max : (finite.length ? Math.max(...finite) * 1.08 : 1);
    if (!(mx > mn)) mx = mn + 1;
    const n = cfg.labels.length;
    const X = (i) => P.l + (n === 1 ? 0.5 : i / (n - 1)) * (W - P.l - P.r);
    const Y = (v) => H - P.b - ((v - mn) / (mx - mn || 1)) * (H - P.t - P.b);
    let g = "";
    for (let k = 0; k <= 4; k++) { const v = mn + ((mx - mn) * k) / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${P.l - 6}" y="${Y(v) + 4}" font-size="10" text-anchor="end" class="muted">${SCA.fmt(v, 0)}</text>`; }
    const step = Math.ceil(n / 14);
    cfg.labels.forEach((l, i) => { if (i % step === 0) g += `<text x="${X(i)}" y="${H - P.b + 16}" font-size="10" text-anchor="middle" class="muted">${l}</text>`; });
    const colors = ["var(--brand)", "var(--accent)", "var(--brand-2)", "var(--violet)", "var(--danger)", "var(--pink)"];
    cfg.series.forEach((s, si) => {
      const c = s.color || colors[si % colors.length];
      if (cfg.bars || s.bars) {
        const bw = Math.max(4, ((W - P.l - P.r) / n) * 0.6 / (cfg.series.length));
        const y0 = Y(Math.max(mn, Math.min(0, mx)));
        s.data.forEach((v, i) => { if (v === null || v === undefined || !isFinite(v)) return; const x = X(i) - (bw * cfg.series.length) / 2 + si * bw; g += `<rect ${first ? 'class="bar-anim"' : ""} x="${x}" y="${Math.min(Y(v), y0)}" width="${bw}" height="${Math.abs(y0 - Y(v))}" fill="${c}" rx="2"><title>${s.name}: ${SCA.fmt(v)}</title></rect>`; });
      } else {
        let d = "", pen = false; s.data.forEach((v, i) => { if (v === null || v === undefined || !isFinite(v)) { pen = false; return; } d += (pen ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); pen = true; });
        // dashed series cannot use the stroke-dasharray draw trick, so only solid lines animate
        const anim = first && !s.dash ? 'class="draw go" pathLength="1000"' : "";
        if (d) g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" ${s.dash ? 'stroke-dasharray="6 5"' : ""} ${anim}/>`;
        s.data.forEach((v, i) => { if (v === null || v === undefined || !isFinite(v)) return; g += `<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${c}"><title>${s.name} ${cfg.labels[i]}: ${SCA.fmt(v)}</title></circle>`; });
      }
    });
    let lx = P.l; cfg.series.forEach((s, si) => { const c = s.color || colors[si % colors.length]; g += `<rect x="${lx}" y="${H - 14}" width="12" height="8" fill="${c}"/><text x="${lx + 16}" y="${H - 6}" font-size="11">${s.name}</text>`; lx += 30 + s.name.length * 6.5; });
    if (cfg.yLabel) g += `<text x="4" y="12" font-size="11" class="muted">${cfg.yLabel}</text>`;
    svg.innerHTML = g;
  };

  /* paths drawn with .draw use stroke-dasharray 1000: normalise their length so long paths draw completely */
  function initDraw() { $$(".draw").forEach((p) => { if (!p.hasAttribute("pathLength")) p.setAttribute("pathLength", "1000"); }); }

  document.addEventListener("DOMContentLoaded", () => {
    buildTopbar(); buildToc(); initTerms(); initGlossary(); initTabs(); initFlips(); initSteppers(); initQuizzes(); initDone(); initDraw(); initReveal(); readProgress();
    window.addEventListener("scroll", readProgress, { passive: true });
    if (typeof window.onSCAReady === "function") window.onSCAReady();
  });
})();
