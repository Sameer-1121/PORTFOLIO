import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECTS = path.join(__dirname, "data", "projects.json");
const MESSAGES = path.join(__dirname, "data", "messages.json");
const PORT = process.env.PORT || 5000;

// Email settings (Render > Environment mein set karo)
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const MAIL_FROM = process.env.MAIL_FROM || "Portfolio <onboarding@resend.dev>";

const app = express();
app.set("trust proxy", 1); // Render proxy ke peeche asli IP padhne ke liye
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());

// Simple spam limit: ek IP se 1 ghante mein max 5 messages
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= 5) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function sendEmail({ name, email, message }) {
  if (!RESEND_API_KEY || !NOTIFY_EMAIL) throw new Error("Email env vars not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [NOTIFY_EMAIL],
      reply_to: email,
      subject: `New portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<h2>New portfolio message</h2>
             <p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p>
             <p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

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
  if (tooMany(req.ip)) {
    return res.status(429).json({ error: "Too many messages. Please try again later." });
  }
  const { name, email, message } = req.body || {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");
  if (!name?.trim() || !emailOk || !message?.trim()) {
    return res.status(400).json({ error: "Name, valid email and message are required" });
  }
  const entry = {
    name: name.trim().slice(0, 100),
    email: email.trim().slice(0, 150),
    message: message.trim().slice(0, 2000),
    at: new Date().toISOString(),
  };

  let saved = false;
  let emailed = false;

  try {
    let list = [];
    try { list = JSON.parse(await readFile(MESSAGES, "utf8")); } catch {}
    list.push(entry);
    await writeFile(MESSAGES, JSON.stringify(list, null, 2));
    saved = true;
  } catch (err) {
    console.error("Could not save message:", err.message);
  }

  try {
    await sendEmail(entry);
    emailed = true;
  } catch (err) {
    console.error("Could not send email:", err.message);
  }

  if (!saved && !emailed) {
    return res.status(500).json({ error: "Could not send your message. Please try again." });
  }
  res.status(201).json({ ok: true });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));