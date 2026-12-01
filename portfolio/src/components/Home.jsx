import React from "react";
import { motion as Motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import { profile } from "../data/portfolioData";

export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-indigo-500/15 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Typography & CTAs */}
          <Motion.div
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Current Status Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-slate-900/80 border border-cyan-400/25 px-4 py-1.5 text-xs sm:text-sm font-medium text-cyan-300 shadow-lg backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span>{profile.badge}</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-slate-400">
                Full Stack Engineering · Real-Time Web · RESTful APIs
              </p>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.06] text-white">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h1>
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200">
                {profile.role}{" "}
                <span className="text-cyan-400 font-normal">|</span>{" "}
                <span className="text-slate-300 font-normal text-lg sm:text-xl">
                  MERN, TypeScript &amp; Scalable Systems
                </span>
              </h2>
            </div>

            {/* Summary */}
            <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {profile.summary}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-semibold px-7 py-3.5 text-sm sm:text-base shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300 hover:scale-[1.03]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full glass-panel hover:border-cyan-400/50 text-white font-medium px-6 py-3.5 text-sm sm:text-base transition-all duration-300 hover:scale-[1.03]"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download Resume
              </a>
            </div>

            {/* Social Strip */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              {[
                {
                  href: profile.github,
                  label: "GitHub",
                  icon: <FaGithub />,
                },
                {
                  href: profile.linkedin,
                  label: "LinkedIn",
                  icon: <FaLinkedin />,
                },
                {
                  href: `mailto:${profile.email}`,
                  label: "Email",
                  icon: <FaEnvelope />,
                },
                {
                  href: profile.whatsapp,
                  label: "WhatsApp",
                  icon: <FaWhatsapp />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-panel text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 text-lg transition-all duration-200 hover:-translate-y-1"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </Motion.div>

          {/* RIGHT: Clean 3D Interactive Portrait Card */}
          <Motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[385px]">
              {/* Subtle ambient halo behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/25 via-sky-500/10 to-indigo-500/30 blur-2xl opacity-75 animate-pulse-slow"
              />

              <Tilt3DCard
                intensity={12}
                className="rounded-[2rem] glass-panel p-3.5 shadow-2xl border border-white/15"
              >
                {/* Clean Photo Frame */}
                <div
                  className="relative overflow-hidden rounded-[1.5rem] bg-slate-900 aspect-[4/4.3] border border-white/10"
                  style={{ transform: "translateZ(18px)" }}
                >
                  <img
                    src={profile.portrait}
                    alt={profile.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/65 via-transparent to-transparent" />
                </div>

                {/* Dedicated Profile Footer Bar below image */}
                <div
                  className="mt-3.5 px-2 pb-1 flex items-center justify-between gap-3"
                  style={{ transform: "translateZ(26px)" }}
                >
                  <div>
                    <p className="font-display text-lg font-bold text-white leading-tight">
                      {profile.name}
                    </p>
                    <p className="text-xs font-mono text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      MIT AOE · Pune
                    </p>
                  </div>

                  <span className="rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/35 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 whitespace-nowrap">
                    Full Stack Developer
                  </span>
                </div>
              </Tilt3DCard>
            </div>
          </Motion.div>
        </div>

        {/* Bottom Highlight Metrics Strip */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-2 hover:border-cyan-400/35 transition"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {stat.label}
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                  {stat.value}{" "}
                  <span className="text-xs font-normal text-cyan-300">
                    {stat.suffix}
                  </span>
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-cyan-400/70 shrink-0" />
            </div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
