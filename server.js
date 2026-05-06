// ============================================================
//  server.js  —  Express Backend
//  Serves the frontend and exposes two API routes:
//    POST /analyze  — runs the agent and saves result
//    GET  /data     — returns all saved analyses
// ============================================================

const express = require("express");
const path    = require("path");
const fs      = require("fs");
const agent   = require("./agent");

const app  = express();
const PORT = 4000;
const DB   = path.join(__dirname, "data.json");

// ── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── Helper: read DB ─────────────────────────────────────────
function readDB() {
  try {
    if (!fs.existsSync(DB)) return [];
    const raw = fs.readFileSync(DB, "utf-8").trim();
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// ── Helper: write DB ────────────────────────────────────────
function writeDB(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

// ── Routes ──────────────────────────────────────────────────

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Admin / history page
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// POST /analyze — run agent + save result
app.post("/analyze", (req, res) => {
  const text = (req.body.text || "").trim();

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  const result = agent.runAgent(text);

  const entry = {
    id:        Date.now(),
    timestamp: new Date().toISOString(),
    text:      text,
    ...result
  };

  const data = readDB();
  data.push(entry);
  writeDB(data);

  res.json(result);
});

// GET /data — return all saved records
app.get("/data", (req, res) => {
  res.json(readDB());
});

// DELETE /data — clear all history (admin use)
app.delete("/data", (req, res) => {
  writeDB([]);
  res.json({ message: "History cleared" });
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Fake Job Detector running at http://localhost:${PORT}`);
});
