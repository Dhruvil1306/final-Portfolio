import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile, emailjsConfig } from "../siteConfig";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: "error", message: "Please fill in every field before sending." });
      return;
    }

    if (emailjsConfig.serviceId.startsWith("YOUR_")) {
      setStatus({
        state: "error",
        message: "EmailJS isn't configured yet — add your keys in src/siteConfig.js.",
      });
      return;
    }

    setStatus({ state: "sending", message: "Sending…" });

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: profile.email,
        },
        { publicKey: emailjsConfig.publicKey }
      );
      setStatus({ state: "success", message: "Message sent — thanks! I'll get back to you soon." });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        state: "error",
        message: "Something went wrong sending your message. Please try again.",
      });
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head" data-reveal>
          {/* <p className="eyebrow">04 — Contact</p> */}
          <p className="eyebrow">04 — Contact</p>
          <h2>Let's build something</h2>
          <p>Have a project, a role, or just a question? Send a message and I'll reply by email.</p>
        </div>

        <div className="contact-grid" data-reveal>
          <div>
            <div className="contact-info-item">
              <span className="eyebrow">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="contact-info-item">
              <span className="eyebrow">GitHub</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                {profile.github.replace("https://", "")}
              </a>
            </div>
            <div className="contact-info-item">
              <span className="eyebrow">LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.linkedin.replace("https://", "")}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                autoComplete="name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="form-field">
              <label htmlFor="message">Description</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the project or opportunity…"
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={status.state === "sending"}>
              {status.state === "sending" ? "Sending…" : "Send message"}
            </button>
            {status.message ? (
              <p
                className={`form-status ${
                  status.state === "success" ? "success" : status.state === "error" ? "error" : ""
                }`}
                role="status"
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
