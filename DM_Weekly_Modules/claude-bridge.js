#!/usr/bin/env node
/* ============================================================================
 * Claude Study Bridge — a tiny local server that lets the "Ask Claude" study
 * widget talk to your already-authenticated Claude Code terminal session.
 *
 * No API key needed: it shells out to the `claude` CLI you're already logged
 * into, so answers are billed/authed the same way as your terminal.
 *
 * Run it once (keep the terminal open while you study):
 *
 *     node claude-bridge.js
 *
 * Then open any of the Week_*.html / index.html files in your browser and use
 * the floating 🎓 button. The widget POSTs your question here; this server runs
 * `claude -p ...` and streams the answer back.
 *
 * Listens on http://127.0.0.1:8765 (localhost only — not exposed to network).
 * ========================================================================== */
"use strict";

const http = require("http");
const { spawn } = require("child_process");

const PORT = 8765;
const HOST = "127.0.0.1";
// Model used for the headless session. Matches the widget's default.
const MODEL = process.env.CLAUDE_TUTOR_MODEL || "claude-opus-4-8";

function setCors(res) {
  // Allow file:// pages (Origin "null") and localhost to call us.
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
}

const server = http.createServer((req, res) => {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, model: MODEL }));
    return;
  }

  if (req.method !== "POST" || req.url !== "/ask") {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found. POST /ask with {prompt}.");
    return;
  }

  let body = "";
  req.on("data", (c) => {
    body += c;
    if (body.length > 5e6) req.destroy(); // basic guard
  });
  req.on("end", () => {
    let prompt;
    try {
      prompt = JSON.parse(body).prompt;
    } catch {
      res.writeHead(400, { "content-type": "text/plain" });
      res.end("Bad JSON body.");
      return;
    }
    if (!prompt || typeof prompt !== "string") {
      res.writeHead(400, { "content-type": "text/plain" });
      res.end("Missing 'prompt'.");
      return;
    }

    // Headless Claude Code call. --output-format stream-json gives us
    // incremental assistant text we can forward to the browser as it arrives.
    const args = [
      "-p",
      "--model", MODEL,
      "--output-format", "stream-json",
      "--include-partial-messages",
      "--verbose",
    ];
    const child = spawn("claude", args, {
      stdio: ["pipe", "pipe", "pipe"],
    });

    res.writeHead(200, {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-cache",
      "x-content-type-options": "nosniff",
    });

    // Feed the prompt on stdin so long page context isn't an argv limit issue.
    child.stdin.write(prompt);
    child.stdin.end();

    let buf = "";
    let sawPartial = false; // if we streamed deltas, skip the final block to avoid dupes
    child.stdout.on("data", (chunk) => {
      buf += chunk.toString();
      const lines = buf.split("\n");
      buf = lines.pop(); // keep partial last line
      for (const line of lines) {
        const t = line.trim();
        if (!t) continue;
        let ev;
        try {
          ev = JSON.parse(t);
        } catch {
          continue;
        }
        const r = extractText(ev);
        if (r.kind === "partial") {
          sawPartial = true;
          if (r.text) res.write(r.text);
        } else if (r.kind === "final" && !sawPartial) {
          if (r.text) res.write(r.text);
        }
      }
    });

    let stderr = "";
    child.stderr.on("data", (c) => (stderr += c.toString()));

    child.on("error", (err) => {
      res.write("\n⚠️ Could not start `claude`: " + err.message);
      res.end();
    });

    child.on("close", (code) => {
      if (code !== 0 && stderr) {
        res.write("\n⚠️ claude exited (" + code + "): " + stderr.slice(0, 500));
      }
      res.end();
    });
  });
});

// Pull human-readable assistant text out of the various stream-json event shapes.
// Returns {kind: "partial"|"final"|"none", text}.
function extractText(ev) {
  if (!ev || typeof ev !== "object") return { kind: "none", text: "" };

  // Partial streaming deltas (with --include-partial-messages).
  if (ev.type === "stream_event" && ev.event) {
    const e = ev.event;
    if (e.type === "content_block_delta" && e.delta && e.delta.type === "text_delta") {
      return { kind: "partial", text: e.delta.text || "" };
    }
    return { kind: "none", text: "" };
  }

  // Final assistant message (fallback if partials aren't available).
  if (ev.type === "assistant" && ev.message && Array.isArray(ev.message.content)) {
    const text = ev.message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");
    return { kind: "final", text };
  }

  return { kind: "none", text: "" };
}

server.listen(PORT, HOST, () => {
  console.log(`Claude Study Bridge running at http://${HOST}:${PORT}`);
  console.log(`Model: ${MODEL}`);
  console.log("Keep this terminal open while studying. Ctrl+C to stop.");
});
