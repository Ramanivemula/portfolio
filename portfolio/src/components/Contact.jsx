import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import { profile } from "../data/portfolioData";

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY?.trim() ||
  "90f84786-fe40-492b-b397-7bd6ff00e8f6";

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Sending your message..." });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: `[Portfolio] ${formState.subject.trim()}`,
          message: formState.message.trim(),
          from_name: "Ramani Portfolio",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || "Could not send message.");
      }

      setStatus({
        type: "success",
        message: "Message sent straight to Ramani's Gmail!",
      });
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err?.name === "AbortError"
            ? `Request timed out. Please try again or email ${profile.email} directly.`
            : err?.message ||
              `Could not send message right now. Please email ${profile.email} directly.`,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 pt-20 pb-12 px-5 sm:px-8 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Let&apos;s Build <span className="text-cyan-400">Together</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Open to discussing full-stack engineering roles, collaborative web projects, and innovative product ideas.
          </p>
        </Motion.div>

        {/* Contact Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Direct Channels */}
          <Motion.div
            className="lg:col-span-5 flex flex-col gap-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard
              intensity={6}
              className="glass-panel rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>

                {/* Email copy row */}
                <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase text-slate-400">
                        Gmail
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm font-medium text-white hover:text-cyan-300 truncate block"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition shrink-0"
                  >
                    {copiedField === "email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone copy row */}
                <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase text-slate-400">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={profile.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white hover:text-cyan-300 truncate block"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phone, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition shrink-0"
                  >
                    {copiedField === "phone" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social + Resume Row */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 transition"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 transition"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 transition"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                  </a>
                </div>

                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold px-4 py-2 text-xs sm:text-sm hover:scale-[1.03] transition"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </Tilt3DCard>
          </Motion.div>

          {/* Right: Direct Email Form */}
          <Motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard
              intensity={5}
              spotlightColor="rgba(129, 140, 248, 0.14)"
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Messages go directly to{" "}
                    <span className="text-cyan-300 font-mono">
                      {profile.email}
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono uppercase tracking-wider text-slate-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Alex Sharma"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      className="w-full rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono uppercase tracking-wider text-slate-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-mono uppercase tracking-wider text-slate-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Full Stack Opportunity / Collaboration"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, role, or idea..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition resize-none"
                  />
                </div>

                {status.type !== "idle" && (
                  <div
                    className={`rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2.5 border ${
                      status.type === "success"
                        ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-200"
                        : status.type === "error"
                        ? "bg-rose-500/15 border-rose-400/35 text-rose-200"
                        : "bg-cyan-500/15 border-cyan-400/35 text-cyan-200"
                    }`}
                  >
                    {status.type === "success" && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    {status.type === "error" && (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    {status.type === "loading" && (
                      <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 disabled:opacity-60 text-slate-950 font-semibold px-7 py-3 text-sm shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
                >
                  {status.type === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Send Message
                </button>
              </form>
            </Tilt3DCard>
          </Motion.div>
        </div>

        {/* Footer */}
        <footer className="pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-200 font-medium">{profile.name}</span>.
            Crafted with React, Three.js &amp; Framer Motion.
          </p>
          <p className="font-mono text-slate-500">
            LinkedIn: {profile.linkedinHandle}
          </p>
        </footer>
      </div>
    </section>
  );
}
