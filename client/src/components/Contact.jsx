import { useState } from "react";
import { API, links } from "../config.js";

const input =
  "w-full border border-bg/30 bg-bg/90 px-4 py-3 text-cream placeholder:text-mute focus:border-cream focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "loading", text: "Sending..." });
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setForm({ name: "", email: "", message: "" });
      setStatus({ type: "ok", text: "Message sent. Round won!" });
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    }
  }

  const socials = [
    ["GitHub", links.github],
    ["LinkedIn", links.linkedin],
    ["Resume", links.resume],
    ["Email", links.email && `mailto:${links.email}`],
  ].filter(([, href]) => href);

  return (
    <section id="contact" className="py-10">
      <div className="banner bg-val px-5 py-20 text-center text-bg">
        <h2 className="font-cond text-[clamp(44px,9vw,100px)] font-extrabold uppercase leading-[.95]">
          Ready to<br />Queue Up?
        </h2>
        <p className="mb-8 mt-3 text-lg font-medium">Got a project, internship, or team that needs another player?</p>

        <form onSubmit={onSubmit} className="mx-auto grid max-w-xl gap-3 text-left">
          <input className={input} name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
          <input className={input} name="email" type="email" placeholder="Your email" value={form.email} onChange={onChange} required />
          <textarea className={input} name="message" rows="4" placeholder="Your message" value={form.message} onChange={onChange} required />
          <button
            type="submit"
            disabled={status.type === "loading"}
            className="btn-fx cut cursor-pointer bg-bg px-8 py-3.5 font-cond text-lg font-bold uppercase tracking-[.14em] text-cream hover:text-bg disabled:opacity-70"
          >
            {status.type === "loading" ? (
              <span className="inline-flex items-center gap-2.5">
                <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Sending...
              </span>
            ) : status.type === "ok" ? (
              "Sent ✓"
            ) : (
              "Send Message"
            )}
          </button>
          {status.text && (
            <p className={`font-cond text-lg font-bold uppercase tracking-widest ${status.type === "error" ? "text-bg underline" : "text-bg"}`}>
              {status.text}
            </p>
          )}
        </form>

        {socials.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-7 font-cond text-lg font-bold uppercase tracking-[.2em]">
            {socials.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="border-b-2 border-bg hover:opacity-70">
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}