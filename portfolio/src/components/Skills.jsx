import React from "react";
import { motion as Motion } from "framer-motion";
import { Boxes, Code2, Cpu, Database, Wrench } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = {
  languages: Code2,
  frameworks: Boxes,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-20 px-5 sm:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
            <Cpu className="w-3.5 h-3.5" />
            Technical Arsenal
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Core <span className="text-cyan-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Full-stack technologies used across enterprise CRMs, real-time socket architectures, and AI developer tooling.
          </p>
        </Motion.div>

        {/* 3D Tilt Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.id] || Code2;
            return (
              <Motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Tilt3DCard
                  intensity={8}
                  spotlightColor={cat.glow}
                  className="glass-panel rounded-3xl p-6 sm:p-7 overflow-hidden"
                >
                  {/* Top gradient accent bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${cat.accent}`}
                  />

                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent} text-slate-950 shadow-lg`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-slate-400">{cat.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl bg-slate-900/85 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-cyan-200 transition-all duration-200 shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
