import React from "react";
import { motion as Motion } from "framer-motion";
import { Briefcase, CheckCircle2, Rocket, TrendingUp } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-20 px-5 sm:px-8 scroll-mt-20"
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
            <Briefcase className="w-3.5 h-3.5" />
            Career Trajectory
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Shipping production enterprise platforms, real-time telemetry, and full-SDLC web applications.
          </p>
        </Motion.div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-10">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400 via-indigo-500/70 to-transparent"
          />

          {experiences.map((exp, idx) => (
            <Motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node dot */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-7 flex items-center justify-center w-4 h-4 rounded-full bg-[#050816] border-2 border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
              </div>

              <Tilt3DCard
                intensity={5}
                className="glass-panel rounded-3xl p-6 sm:p-8"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {exp.company}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 border border-emerald-400/35 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {exp.impactPill}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-400">
                      {exp.location}
                    </p>
                  </div>

                  {/* Role progression badges */}
                  <div className="flex flex-col gap-2">
                    {exp.roles.map((role) => (
                      <div
                        key={role.title}
                        className={`flex items-center justify-between gap-4 rounded-xl px-3.5 py-2 border text-xs sm:text-sm ${
                          role.current
                            ? "bg-cyan-500/15 border-cyan-400/35 text-cyan-200"
                            : "bg-slate-900/70 border-white/10 text-slate-300"
                        }`}
                      >
                        <span className="font-semibold flex items-center gap-2">
                          {role.current && (
                            <Rocket className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          )}
                          {role.title}
                        </span>
                        <span className="font-mono text-[11px] text-slate-300/90 whitespace-nowrap">
                          {role.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                  {exp.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-900/90 border border-white/10 hover:border-cyan-400/40 px-3 py-1 text-xs font-mono text-cyan-200 transition"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
