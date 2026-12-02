import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECTS = path.join(__dirname, "data", "projects.json");
const MESSAGES = path.join(__dirname, "data", "messages.json");
const PORT = process.env.PORT || 5000;

const app = express();
// Deploy ke baad CLIENT_URL=https://your-frontend.com set karo. Local mein sab allowed.
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// GET all projects
app.get("/api/projects", async (_req, res) => {
  try {
    res.json(JSON.parse(await readFile(PROJECTS, "utf8")));
  } catch {
    res.status(500).json({ error: "Could not load projects" });
  }
});

// POST contact form
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");
  if (!name?.trim() || !emailOk || !message?.trim()) {
    return res.status(400).json({ error: "Name, valid email and message are required" });
  }
  let list = [];
  try { list = JSON.parse(await readFile(MESSAGES, "utf8")); } catch {}
  list.push({
    name: name.trim().slice(0, 100),
    email: email.trim().slice(0, 150),
    message: message.trim().slice(0, 2000),
    at: new Date().toISOString(),
  });
  await writeFile(MESSAGES, JSON.stringify(list, null, 2));
  res.status(201).json({ ok: true });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));