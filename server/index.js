import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import nodemailer from "nodemailer";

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


// POST contact form and send email notification
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

  if (!name?.trim() || !emailOk || !message?.trim()) {
    return res.status(400).json({
      error: "Name, valid email and message are required"
    });
  }

  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_APP_PASSWORD ||
    !process.env.CONTACT_RECEIVER
  ) {
    return res.status(503).json({
      error: "Email service is not configured"
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
      }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email.trim(),
      subject: `New Portfolio Message from ${name.trim()}`,
      text: `
Name: ${name.trim()}
Email: ${email.trim()}

Message:
${message.trim()}
      `
    });

    res.status(201).json({
      ok: true,
      message: "Email sent successfully!"
    });

  } catch (error) {
    console.error("Email sending failed:", error);

    res.status(500).json({
      error: "Could not send message. Please try again."
    });
  }
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));