/* ============================================================================
 * Claude Study Tutor — a drop-in "ask Claude about this page" chat widget.
 *
 * Include on any page with:   <script src="../claude-tutor.js"></script>
 *
 * How it works:
 *  - A floating 🎓 button (bottom-right) opens a chat panel.
 *  - Select any text on the page → a little "Ask Claude" bubble appears;
 *    click it (or just open the panel) and your selection is attached as context.
 *  - The page's visible text is sent as background context so Claude's answers
 *    are grounded in what you're actually studying.
 *  - Talks to your local Claude Code terminal session via the bridge server
 *    (claude-bridge.js) — NO API key needed. Start it once with:
 *        node claude-bridge.js
 * ========================================================================== */
(function () {
  "use strict";
  if (window.__claudeTutorLoaded) return;
  window.__claudeTutorLoaded = true;
  console.log("%c🎓 Study Tutor loaded — build 2026-07-10e (shared history across pages + migration)",
    "color:#a855f7;font-weight:bold");

  // --- Config -------------------------------------------------------------
  const PAGE_CONTEXT_CHAR_LIMIT = 14000; // truncate long pages to control cost
  const BRIDGE_URL = "http://127.0.0.1:8765/ask"; // local Claude Code bridge
  // Chat history is persisted in ONE shared thread across all pages of the site,
  // so it follows you as you click between weeks. Legacy per-page threads written
  // by older builds are migrated into this global thread on first load.
  const HKEY_PREFIX = "ctTutorHist:";
  const HKEY = HKEY_PREFIX + "__global__";
  // Cap the transcript replayed to the (stateless) CLI. Full history is always
  // kept for the student to read — this only bounds what we resend each turn.
  const TRANSCRIPT_BUDGET = 8000;

  // --- State --------------------------------------------------------------
  // Conversation history kept as {role, text} so we can replay it to the
  // headless CLI (which is stateless per call) as a transcript.
  let history = [];
  let pendingSelection = "";  // text the user highlighted, attached to next msg
  let streaming = false;

  // --- Styles -------------------------------------------------------------
  const css = `
  .ct-fab{position:fixed;bottom:22px;right:22px;z-index:2147483600;
    width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;
    background:linear-gradient(135deg,#6d4aff,#a855f7);color:#fff;font-size:24px;
    box-shadow:0 8px 24px rgba(109,74,255,.45);transition:transform .2s,box-shadow .2s;}
  .ct-fab:hover{transform:scale(1.08);box-shadow:0 10px 30px rgba(109,74,255,.6);}
  .ct-panel{position:fixed;top:0;right:0;height:100%;width:400px;max-width:92vw;
    z-index:2147483601;background:#11131a;color:#e8e8ee;display:flex;flex-direction:column;
    box-shadow:-12px 0 40px rgba(0,0,0,.5);transform:translateX(105%);
    transition:transform .28s cubic-bezier(.4,0,.2,1);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}
  .ct-panel.ct-open{transform:translateX(0);}
  .ct-panel.ct-resizing{transition:none;user-select:none;}
  .ct-resize{position:absolute;top:0;left:-10px;width:22px;height:100%;cursor:ew-resize;
    z-index:20;background:transparent;touch-action:none;}
  .ct-resize::after{content:"";position:absolute;top:0;left:10px;width:4px;height:100%;
    background:rgba(109,74,255,.35);transition:background .15s;}
  /* Always-visible grip tab so the drag target is obvious. */
  .ct-resize::before{content:"⋮";position:absolute;top:50%;left:1px;transform:translateY(-50%);
    width:16px;height:46px;display:flex;align-items:center;justify-content:center;
    background:linear-gradient(135deg,#6d4aff,#a855f7);color:#fff;font-weight:800;font-size:16px;
    letter-spacing:-2px;border-radius:7px;box-shadow:0 3px 10px rgba(0,0,0,.45);
    transition:transform .15s,box-shadow .15s;}
  .ct-resize:hover::after,.ct-resize.ct-active::after{background:rgba(168,85,247,.95);}
  .ct-resize:hover::before,.ct-resize.ct-active::before{transform:translateY(-50%) scale(1.12);
    box-shadow:0 4px 14px rgba(168,85,247,.7);}
  .ct-head{display:flex;align-items:center;gap:8px;padding:14px 16px;
    background:linear-gradient(135deg,#6d4aff,#a855f7);font-weight:700;font-size:15px;}
  .ct-head .ct-sub{font-weight:400;font-size:11px;opacity:.85;margin-left:2px;}
  .ct-head button{margin-left:auto;background:rgba(255,255,255,.18);border:none;color:#fff;
    width:28px;height:28px;border-radius:7px;cursor:pointer;font-size:15px;line-height:1;}
  .ct-head .ct-gear{margin-left:8px;}
  .ct-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px;}
  .ct-msg{padding:10px 13px;border-radius:12px;font-size:13.5px;line-height:1.55;
    max-width:92%;word-wrap:break-word;white-space:normal;}
  .ct-user{align-self:flex-end;background:#6d4aff;color:#fff;border-bottom-right-radius:4px;}
  .ct-bot{align-self:flex-start;background:#1c1f2b;border:1px solid #2a2e3d;border-bottom-left-radius:4px;}
  .ct-bot pre{background:#0c0e14;padding:10px;border-radius:8px;overflow-x:auto;margin:8px 0;
    font-size:12px;border:1px solid #2a2e3d;}
  .ct-bot code{background:#0c0e14;padding:1px 5px;border-radius:4px;font-size:12px;}
  .ct-bot pre code{background:none;padding:0;}
  .ct-bot p{margin:6px 0;}
  .ct-bot p:first-child{margin-top:0;}
  .ct-bot p:last-child{margin-bottom:0;}
  .ct-bot h2,.ct-bot h3,.ct-bot h4,.ct-bot h5,.ct-bot h6{
    margin:12px 0 6px;line-height:1.3;font-weight:700;}
  .ct-bot h2{font-size:16px;}
  .ct-bot h3{font-size:14.5px;}
  .ct-bot h4,.ct-bot h5,.ct-bot h6{font-size:13.5px;}
  .ct-bot ul,.ct-bot ol{margin:6px 0;padding-left:22px;}
  .ct-bot li{margin:3px 0;}
  .ct-bot a{color:#a855f7;text-decoration:underline;}
  .ct-bot hr{border:none;border-top:1px solid #2a2e3d;margin:10px 0;}
  .ct-bot b,.ct-bot strong{color:#fff;}
  .ct-hint{align-self:center;color:#8b8fa3;font-size:12px;text-align:center;
    line-height:1.6;padding:16px 8px;}
  .ct-chip{margin:0 14px;padding:7px 10px;background:#1c1f2b;border:1px solid #6d4aff;
    border-radius:8px;font-size:11.5px;color:#c9b8ff;display:none;position:relative;}
  .ct-chip.ct-show{display:block;}
  .ct-chip b{color:#fff;}
  .ct-chip .ct-x{position:absolute;top:5px;right:7px;cursor:pointer;color:#8b8fa3;}
  .ct-foot{padding:12px 14px;border-top:1px solid #2a2e3d;}
  .ct-foot textarea{width:100%;box-sizing:border-box;resize:none;background:#1c1f2b;
    border:1px solid #2a2e3d;border-radius:10px;color:#e8e8ee;padding:10px 12px;
    font-size:13.5px;font-family:inherit;min-height:44px;max-height:140px;outline:none;}
  .ct-foot textarea:focus{border-color:#6d4aff;}
  .ct-send{margin-top:8px;width:100%;background:linear-gradient(135deg,#6d4aff,#a855f7);
    border:none;color:#fff;padding:9px;border-radius:9px;font-weight:600;cursor:pointer;font-size:13.5px;}
  .ct-send:disabled{opacity:.5;cursor:not-allowed;}
  .ct-key{padding:16px 14px;display:none;flex-direction:column;gap:10px;font-size:13px;}
  .ct-key.ct-show{display:flex;}
  .ct-key input{background:#1c1f2b;border:1px solid #2a2e3d;border-radius:8px;color:#e8e8ee;
    padding:9px 11px;font-size:13px;outline:none;}
  .ct-key input:focus{border-color:#6d4aff;}
  .ct-key a{color:#a855f7;}
  .ct-key .ct-save{background:linear-gradient(135deg,#6d4aff,#a855f7);border:none;color:#fff;
    padding:9px;border-radius:8px;font-weight:600;cursor:pointer;}
  .ct-key .ct-clear{background:none;border:1px solid #2a2e3d;color:#8b8fa3;padding:7px;
    border-radius:8px;cursor:pointer;font-size:12px;}
  .ct-ask{position:absolute;z-index:2147483602;background:#6d4aff;color:#fff;border:none;
    padding:6px 11px;border-radius:8px;font-size:12px;cursor:pointer;font-weight:600;
    box-shadow:0 4px 14px rgba(109,74,255,.5);display:none;
    font-family:-apple-system,BlinkMacSystemFont,sans-serif;}
  .ct-cursor{display:inline-block;width:7px;height:14px;background:#a855f7;
    vertical-align:text-bottom;animation:ct-blink 1s steps(2) infinite;}
  @keyframes ct-blink{0%{opacity:1}50%{opacity:0}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // --- DOM ----------------------------------------------------------------
  const fab = el("button", "ct-fab", "🎓");
  fab.title = "Ask Claude about this page";

  const askBtn = el("button", "ct-ask", "🎓 Ask Claude");
  document.body.appendChild(askBtn);

  const panel = el("div", "ct-panel");
  panel.innerHTML = `
    <div class="ct-resize" title="Drag to resize"></div>
    <div class="ct-head">
      <span>🎓 Study Tutor</span><span class="ct-sub">Claude Code</span>
      <button class="ct-wide" title="Widen / narrow the panel">↔</button>
      <button class="ct-clear-hist" title="Clear chat history (all pages)">🗑</button>
      <button class="ct-close" title="Close">✕</button>
    </div>
    <div class="ct-msgs"></div>
    <div class="ct-chip"><span class="ct-x">✕</span><b>Selected:</b> <span class="ct-chip-txt"></span></div>
    <div class="ct-foot">
      <textarea class="ct-input" placeholder="Ask about this page… (Enter to send)"></textarea>
      <button class="ct-send">Ask Claude</button>
    </div>`;
  document.body.appendChild(panel);
  document.body.appendChild(fab);

  const q = (s) => panel.querySelector(s);
  const msgsEl = q(".ct-msgs");
  const inputEl = q(".ct-input");
  const sendEl = q(".ct-send");
  const chipEl = q(".ct-chip");
  const chipTxt = q(".ct-chip-txt");
  const resizeEl = q(".ct-resize");

  // Restore any saved conversation for this page so a refresh keeps the thread.
  history = loadHistory();
  renderHistory();

  // --- Events -------------------------------------------------------------
  fab.onclick = () => togglePanel(true);
  q(".ct-close").onclick = () => togglePanel(false);
  q(".ct-x").onclick = () => { pendingSelection = ""; chipEl.classList.remove("ct-show"); };
  q(".ct-clear-hist").onclick = () => {
    if (history.length && !confirm("Clear the saved chat history (shared across all pages)?")) return;
    history = [];
    saveHistory();       // persist an empty shared thread so it stays cleared
    purgeLegacyKeys();   // drop old per-page threads so they don't re-migrate
    showHint();
  };

  sendEl.onclick = send;
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  });

  // Selection → floating "Ask Claude" bubble
  document.addEventListener("mouseup", (e) => {
    if (panel.contains(e.target) || e.target === askBtn) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : "";
      if (text.length > 1) {
        pendingSelection = text;
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        askBtn.style.left = Math.min(rect.left + window.scrollX, window.innerWidth - 130) + "px";
        askBtn.style.top = (rect.top + window.scrollY - 38) + "px";
        askBtn.style.display = "block";
      } else {
        askBtn.style.display = "none";
      }
    }, 10);
  });

  askBtn.onclick = () => {
    askBtn.style.display = "none";
    showChip();
    togglePanel(true);
    inputEl.focus();
  };

  // NOTE: setupResize() is called at the very END of this IIFE, after MIN_W and
  // the width helpers are initialized. Calling it here would hit MIN_W in its
  // temporal dead zone whenever a saved width exists, throwing before the resize
  // handlers get attached (which is why resize silently failed on some profiles).

  // --- Resize -------------------------------------------------------------
  // Drag the left edge to make the panel wider/narrower. Width is clamped to a
  // sensible range and remembered across pages via localStorage.
  const MIN_W = 320;
  function maxW() { return Math.round(window.innerWidth * 0.95); }
  function clampW(w) { return Math.max(MIN_W, Math.min(w, maxW())); }

  function applyWidth(w) {
    panel.style.width = clampW(w) + "px";
  }

  // localStorage can throw a SecurityError on file:// pages or in private mode,
  // so every access is guarded — a storage failure must never break the widget.
  function loadWidth() {
    try { return parseInt(localStorage.getItem("ctTutorWidth"), 10); }
    catch (e) { return NaN; }
  }
  function saveWidth(w) {
    try { localStorage.setItem("ctTutorWidth", w); } catch (e) {}
  }

  function setupResize() {
    const saved = loadWidth();
    if (saved) applyWidth(saved);

    let startX = 0, startW = 0, dragging = false, pointerId = null;

    // Move/up are listened on `window` (not just the handle) so a fast drag that
    // leaves the 8px strip keeps resizing. We also suppress text selection on the
    // whole document while dragging — otherwise the browser starts selecting page
    // text and fires pointercancel, which would abort the drag instantly.
    const onMove = (e) => {
      if (!dragging) return;
      e.preventDefault();
      // Dragging left (smaller clientX) grows the panel since it's pinned right.
      applyWidth(startW + (startX - e.clientX));
    };
    const stop = () => {
      if (!dragging) return;
      dragging = false;
      panel.classList.remove("ct-resizing");
      resizeEl.classList.remove("ct-active");
      document.documentElement.style.userSelect = "";
      try { if (pointerId != null) resizeEl.releasePointerCapture(pointerId); } catch (e) {}
      pointerId = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      window.removeEventListener("blur", stop);
      saveWidth(parseInt(panel.style.width, 10) || MIN_W);
    };

    const onDown = (e) => {
      e.preventDefault();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation(); else e.stopPropagation();
      // Claim the pointer as early as possible so the drag is ours.
      if (e.pointerId != null) {
        pointerId = e.pointerId;
        try { resizeEl.setPointerCapture(pointerId); } catch (_) {}
      }
      dragging = true;
      startX = e.clientX;
      startW = panel.getBoundingClientRect().width;
      panel.classList.add("ct-resizing");
      resizeEl.classList.add("ct-active");
      document.documentElement.style.userSelect = "none";
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointercancel", stop);
      window.addEventListener("blur", stop);
    };

    // Pointer events cover mouse + trackpad + touch; fall back to mouse events
    // for any browser that doesn't fire pointer events on the handle.
    resizeEl.addEventListener("pointerdown", onDown);
    if (!("PointerEvent" in window)) resizeEl.addEventListener("mousedown", onDown);
    // Block native HTML5 drag / text-selection that some gesture extensions key off.
    resizeEl.setAttribute("draggable", "false");
    resizeEl.addEventListener("dragstart", (e) => e.preventDefault());
    resizeEl.addEventListener("selectstart", (e) => e.preventDefault());

    // Non-drag width control. A plain button click / double-click are ordinary
    // events (like the ✕ close button), so they keep working even when a browser
    // extension swallows drag gestures. Cycles narrow → medium → wide → narrow.
    const cycleWidth = () => {
      const presets = [400, clampW(620), clampW(Math.min(860, Math.round(window.innerWidth * 0.62)))];
      const uniq = [...new Set(presets)].sort((a, b) => a - b);
      const cur = parseInt(panel.style.width, 10) || panel.getBoundingClientRect().width;
      let next = uniq.find((w) => w > cur + 8);
      if (next == null) next = uniq[0];
      applyWidth(next);
      saveWidth(parseInt(panel.style.width, 10) || MIN_W);
    };
    const wideBtn = panel.querySelector(".ct-wide");
    if (wideBtn) wideBtn.addEventListener("click", cycleWidth);
    resizeEl.addEventListener("dblclick", (e) => { e.preventDefault(); cycleWidth(); });
    resizeEl.title = "Drag to resize · double-click to widen · or use the ↔ button";

    // Keep within bounds if the window is resized smaller.
    window.addEventListener("resize", () => applyWidth(parseInt(panel.style.width, 10) || MIN_W));
  }

  // --- Functions ----------------------------------------------------------
  function togglePanel(open) {
    panel.classList.toggle("ct-open", open);
    fab.style.display = open ? "none" : "block";
    if (open) {
      if (pendingSelection) showChip();
      inputEl.focus();
    }
  }

  function showChip() {
    if (!pendingSelection) return;
    chipTxt.textContent = pendingSelection.length > 140
      ? pendingSelection.slice(0, 140) + "…" : pendingSelection;
    chipEl.classList.add("ct-show");
  }

  function showHint() {
    msgsEl.innerHTML = `<div class="ct-hint">👋 Hi! I can explain anything on
      <b>${escapeHtml(document.title || "this page")}</b>.<br><br>
      Select text on the page and click <b>Ask Claude</b>, or just type a question below.</div>`;
  }

  // --- History persistence ------------------------------------------------
  // The conversation is saved to localStorage under a per-page key, so a
  // refresh (or coming back later) restores the whole thread. Reads/writes are
  // guarded because localStorage can throw on file:// or in private mode.
  function loadHistory() {
    try {
      const raw = localStorage.getItem(HKEY);
      if (raw != null) {
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : [];
      }
      // First load on the shared-history build: fold every old per-page thread
      // into the new global thread so nothing already saved is lost.
      const merged = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === HKEY || k.indexOf(HKEY_PREFIX) !== 0) continue;
        try {
          const arr = JSON.parse(localStorage.getItem(k));
          if (Array.isArray(arr)) merged.push(...arr);
        } catch (_) {}
      }
      if (merged.length) {
        try { localStorage.setItem(HKEY, JSON.stringify(merged)); } catch (_) {}
      }
      return merged;
    } catch (e) { return []; }
  }

  // Remove old per-page history keys (used after a clear so they don't re-migrate).
  function purgeLegacyKeys() {
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k !== HKEY && k.indexOf(HKEY_PREFIX) === 0) localStorage.removeItem(k);
      }
    } catch (e) {}
  }

  function saveHistory() {
    try {
      localStorage.setItem(HKEY, JSON.stringify(history));
    } catch (e) {
      // Quota exceeded on a very long thread: keep the most recent exchanges so
      // the chat still persists across refreshes rather than failing to save.
      let trimmed = history.slice();
      while (trimmed.length > 2) {
        trimmed = trimmed.slice(2); // drop the oldest user+assistant pair
        try { localStorage.setItem(HKEY, JSON.stringify(trimmed)); return; } catch (_) {}
      }
    }
  }

  // Rebuild the on-screen bubbles from saved history (called once on load).
  function renderHistory() {
    msgsEl.innerHTML = "";
    if (!history.length) { showHint(); return; }
    for (const m of history) {
      if (m.role === "user") {
        addBubble("ct-user", m.display || m.text);
      } else {
        const b = addBubble("ct-bot", "");
        b.innerHTML = renderMarkdown(m.text || "");
      }
    }
    scrollToBottom();
  }

  function getPageContext() {
    const main = document.body.innerText || "";
    return main.length > PAGE_CONTEXT_CHAR_LIMIT
      ? main.slice(0, PAGE_CONTEXT_CHAR_LIMIT) + "\n…[page truncated]"
      : main;
  }

  // Build the full prompt sent to the headless CLI. The CLI is stateless per
  // call, so we include the system instructions, the page context, and the
  // running conversation transcript every time.
  function buildPrompt(userContent) {
    const ctx = getPageContext();
    let p =
      "You are a friendly, precise study tutor embedded in an interactive " +
      "study-guide web page. The student is revising this material. Explain concepts " +
      "clearly and concisely with concrete examples; when they highlight text, focus " +
      "on that. Use simple language, short paragraphs, and bullet points where helpful. " +
      "Keep answers focused — give the explanation, not a wall of text. " +
      "Answer directly from your knowledge and the page content below; do NOT use tools, " +
      "read files, or run commands.\n\n" +
      `PAGE TITLE: ${document.title}\n\n` +
      `PAGE CONTENT (context for your answers):\n${ctx}\n\n`;

    if (history.length) {
      // Replay only the most recent turns (within a char budget) to the stateless
      // CLI — the on-screen/saved history can be arbitrarily long, but the prompt
      // must not be. Walk from the end and stop once the budget is reached.
      const turns = [];
      let used = 0;
      for (let i = history.length - 1; i >= 0; i--) {
        const m = history[i];
        const line = (m.role === "user" ? "Student: " : "Tutor: ") + m.text + "\n\n";
        if (used + line.length > TRANSCRIPT_BUDGET && turns.length) break;
        turns.unshift(line);
        used += line.length;
      }
      p += "CONVERSATION SO FAR:\n" + turns.join("");
    }
    p += "Student: " + userContent + "\n\nTutor:";
    return p;
  }

  async function send() {
    if (streaming) return;
    const text = inputEl.value.trim();
    if (!text) return;

    if (msgsEl.querySelector(".ct-hint")) msgsEl.innerHTML = "";

    // Build the user message, attaching any highlighted selection.
    let userContent = text;
    const hadSelection = !!pendingSelection;
    if (hadSelection) {
      userContent = `[Highlighted on the page]:\n"""${pendingSelection}"""\n\nMy question: ${text}`;
    }
    const displayText = text + (hadSelection ? "  ↳ (about highlighted text)" : "");
    addBubble("ct-user", displayText);

    inputEl.value = "";
    pendingSelection = "";
    chipEl.classList.remove("ct-show");

    const bot = addBubble("ct-bot", "");
    bot.innerHTML = '<span class="ct-cursor"></span>';
    streaming = true;
    sendEl.disabled = true;

    let full = "";
    try {
      const resp = await fetch(BRIDGE_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt(userContent) }),
      });

      if (!resp.ok || !resp.body) {
        const errTxt = await resp.text().catch(() => "");
        throw new Error(`HTTP ${resp.status}. ${errTxt.slice(0, 300)}`);
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        // Only follow the stream to the bottom if the reader is already there;
        // if they've scrolled up to read, leave the view where it is.
        const stick = atBottom();
        bot.innerHTML = renderMarkdown(full) + '<span class="ct-cursor"></span>';
        if (stick) scrollToBottom();
      }

      const stick = atBottom();
      bot.innerHTML = renderMarkdown(full.trim());
      if (stick) scrollToBottom();
      history.push({ role: "user", text: userContent, display: displayText });
      history.push({ role: "assistant", text: full.trim() });
      saveHistory();
    } catch (err) {
      bot.innerHTML = renderMarkdown(
        "⚠️ **Error:** " + (err.message || err) +
        "\n\nMake sure the bridge is running in a terminal:\n\n" +
        "```\nnode claude-bridge.js\n```");
    } finally {
      streaming = false;
      sendEl.disabled = false;
    }
  }

  // True when the message list is scrolled at (or within a few px of) the bottom.
  function atBottom() {
    return msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight < 40;
  }
  function scrollToBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function addBubble(cls, text) {
    const d = el("div", "ct-msg " + cls);
    d.textContent = text;
    msgsEl.appendChild(d);
    scrollToBottom(); // a newly sent message always jumps to the bottom
    return d;
  }

  // --- Helpers ------------------------------------------------------------
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Inline formatting: inline code, bold, italics, links. Operates on text that
  // has ALREADY been HTML-escaped. Inline code is protected so its contents
  // aren't re-processed (e.g. **inside backticks** stays literal).
  function renderInline(s) {
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => {
      codes.push(c);
      return " C" + (codes.length - 1) + " ";
    });
    // [text](url) → link (open in new tab). Only http(s) to stay safe.
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    s = s.replace(/__([^_]+)__/g, "<b>$1</b>");
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
    s = s.replace(/(^|[^_])_([^_\n]+)_/g, "$1<i>$2</i>");
    s = s.replace(/ C(\d+) /g, (_, i) => "<code>" + codes[+i] + "</code>");
    return s;
  }

  // Block-level markdown → HTML. Escapes first, pulls out fenced code blocks so
  // their contents are left untouched, then walks the remaining lines grouping
  // them into headings, ordered/unordered lists, blockquotes and paragraphs.
  function renderMarkdown(src) {
    const blocks = [];
    // Protect fenced code blocks with placeholders before line processing.
    let s = src.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) => {
      blocks.push("<pre><code>" + escapeHtml(code.replace(/\n$/, "")) + "</code></pre>");
      return " B" + (blocks.length - 1) + " ";
    });

    const lines = s.split("\n");
    const out = [];
    let para = [];      // accumulating plain-paragraph lines
    let list = null;    // {type:'ul'|'ol', items:[...]} or null

    const flushPara = () => {
      if (para.length) {
        out.push("<p>" + para.map(l => renderInline(escapeHtml(l))).join("<br>") + "</p>");
        para = [];
      }
    };
    const flushList = () => {
      if (list) {
        out.push("<" + list.type + ">" +
          list.items.map(it => "<li>" + renderInline(escapeHtml(it)) + "</li>").join("") +
          "</" + list.type + ">");
        list = null;
      }
    };
    const flushAll = () => { flushPara(); flushList(); };

    for (const raw of lines) {
      const line = raw.replace(/\s+$/, "");
      let m;
      // Standalone code-block placeholder.
      if (/^ B\d+ $/.test(line.trim())) {
        flushAll();
        out.push(line.trim().replace(/ B(\d+) /, (_, i) => blocks[+i]));
      } else if (line.trim() === "") {
        flushAll();
      } else if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
        flushAll();
        const lvl = Math.min(m[1].length + 1, 6); // h1→h2 so it fits the panel
        out.push("<h" + lvl + ">" + renderInline(escapeHtml(m[2])) + "</h" + lvl + ">");
      } else if (/^\s*>\s?/.test(line)) {
        flushList();
        para.push(line.replace(/^\s*>\s?/, ""));
      } else if ((m = line.match(/^\s*(?:[-*+])\s+(.*)$/))) {
        flushPara();
        if (!list || list.type !== "ul") { flushList(); list = { type: "ul", items: [] }; }
        list.items.push(m[1]);
      } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
        flushPara();
        if (!list || list.type !== "ol") { flushList(); list = { type: "ol", items: [] }; }
        list.items.push(m[1]);
      } else if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
        flushAll();
        out.push("<hr>");
      } else {
        flushList();
        para.push(line);
      }
    }
    flushAll();
    return out.join("");
  }

  // Everything (incl. the MIN_W const and width helpers) is now initialized —
  // safe to wire up the resize handle / width button.
  setupResize();
})();
