import React from "react";
import { motion as Motion } from "framer-motion";
import { Award, GraduationCap, Layers, Sparkles } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import { achievements, education, profile } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-20 px-5 sm:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            Profile &amp; Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From crafting clean UI systems to architecting full-stack enterprise CRMs and real-time communication tools.
          </p>
        </Motion.div>

        {/* Top Row: Executive Bio + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Bio Card */}
          <Motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <Tilt3DCard
              intensity={6}
              className="glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                    <Layers className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      End-to-End Product Engineering
                    </h3>
                    <p className="text-xs font-mono text-cyan-300">
                      React.js · Node.js · Express.js · TypeScript · MySQL · MongoDB
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  I am a <strong className="text-white">Full Stack Developer</strong> experienced in building scalable web applications, real-time collaboration tools, and enterprise software. At{" "}
                  <strong className="text-cyan-300">Fox Aircomm Pvt. Ltd.</strong>, I was promoted to a full-time Full Stack Developer after a 9-month internship by consistently delivering production applications and rapidly adapting to new technology stacks.
                </p>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Previously at <strong className="text-cyan-300">Worqhat</strong>, I engineered core features for a full-SDLC code testing platform using{" "}
                  <strong className="text-white">React, TypeScript, ShadCN-UI</strong>, and <strong className="text-white">WorqDB</strong>. I thrive on adapting rapidly to new stacks and transforming complex business workflows into fast, intuitive software.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {["Agile SDLC", "Enterprise CRMs", "Real-Time Apps", "RESTful APIs"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-800/80 border border-white/10 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition"
                >
                  View Full Resume →
                </a>
              </div>
            </Tilt3DCard>
          </Motion.div>

          {/* Education Column */}
          <Motion.div
            className="lg:col-span-5 flex flex-col gap-6"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            {education.map((edu) => (
              <Tilt3DCard
                key={edu.degree}
                intensity={7}
                spotlightColor="rgba(129, 140, 248, 0.16)"
                className="glass-panel rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                        <GraduationCap className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-xs font-mono text-indigo-300">
                          {edu.period}
                        </p>
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {edu.degree}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-200">
                    {edu.institution}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {edu.details}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                    Academic Score
                  </span>
                  <span className="rounded-full bg-indigo-500/15 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-200">
                    {edu.metric}
                  </span>
                </div>
              </Tilt3DCard>
            ))}
          </Motion.div>
        </div>

        {/* Certifications & Achievements Row */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {achievements.map((item) => (
            <Tilt3DCard
              key={item.title}
              intensity={8}
              spotlightColor="rgba(251, 191, 36, 0.14)"
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300">
                  <Award className="w-4 h-4" />
                </span>
                <span className="rounded-full bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                  {item.badge}
                </span>
              </div>
              <h4 className="font-display text-lg font-bold text-white">
                {item.title}
              </h4>
              <p className="text-xs font-mono text-cyan-300 mt-1 mb-2">
                {item.issuer}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </Tilt3DCard>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
