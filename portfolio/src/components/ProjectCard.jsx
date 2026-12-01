import React, { useEffect } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  PhoneCall,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function ProjectPreviewArt({ project, className = "h-48" }) {
  if (project.image) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b1d] via-[#070b1d]/25 to-transparent" />
      </div>
    );
  }

  const presets = {
    crm: {
      gradient: "from-cyan-500/25 via-sky-500/10 to-indigo-600/25",
      icon: Layers,
      accent: "text-cyan-300 border-cyan-400/35 bg-cyan-500/15",
      lines: [
        "TMS · Task Pipelines & SLA Matrix",
        "LMS · Lead Funnel & Conversion",
        "HR  · Attendance, Leave & Ops",
      ],
    },
    dialer: {
      gradient: "from-emerald-500/25 via-cyan-500/10 to-slate-900",
      icon: PhoneCall,
      accent: "text-emerald-300 border-emerald-400/35 bg-emerald-500/15",
      lines: [
        "WS  · Live Call Telemetry Stream",
        "KPI · Agent Response & Duration",
        "CRM · Auto-Logged Sales Context",
      ],
    },
    testing: {
      gradient: "from-indigo-500/25 via-violet-500/15 to-cyan-500/15",
      icon: Terminal,
      accent: "text-indigo-300 border-indigo-400/35 bg-indigo-500/15",
      lines: [
        "UI  · React + TypeScript + ShadCN",
        "API · Custom RESTful Test Runner",
        "DB  · WorqDB Persistence Layer",
      ],
    },
    vscode: {
      gradient: "from-amber-500/20 via-indigo-500/15 to-cyan-500/20",
      icon: Sparkles,
      accent: "text-amber-300 border-amber-400/35 bg-amber-500/15",
      lines: [
        "CMD · Enhance Selected Docs",
        "AI  · Simplify & Summarize Inline",
        "EXT · WorqHat AI API Integration",
      ],
    },
  };

  const preset = presets[project.visualType] || presets.crm;
  const Icon = preset.icon;

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${preset.gradient} bg-[#080d21] p-4 flex flex-col justify-between border-b border-white/10 ${className}`}
    >
      {/* Decorative grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-60"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-mono ${preset.accent}`}
        >
          <Icon className="w-3.5 h-3.5" />
          {project.status}
        </span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
        </div>
      </div>

      {/* Mini architectural blueprint rows */}
      <div className="relative z-10 space-y-1.5 my-auto pt-3">
        {preset.lines.map((line) => (
          <div
            key={line}
            className="rounded-lg bg-slate-950/75 border border-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-200 truncate backdrop-blur-sm"
          >
            <span className="text-cyan-400 mr-1.5">&gt;</span>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/15 max-h-[90vh] flex flex-col"
          >
            {/* Preview Header */}
            <div className="relative shrink-0">
              <ProjectPreviewArt project={project} className="h-52 sm:h-60" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-950/80 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 text-cyan-300">
                    {project.category}
                  </span>
                  {project.period && (
                    <span className="text-slate-400">{project.period}</span>
                  )}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {project.title}
                </h2>
                {project.role && (
                  <p className="text-sm font-medium text-cyan-300">
                    {project.role}
                  </p>
                )}
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>

              {project.highlights?.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Key Engineering Highlights
                  </h3>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-900/90 border border-white/10 px-3 py-1 text-xs font-mono text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.github || project.live) && (
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-white/15 hover:border-cyan-400/50 px-5 py-2 text-sm font-medium text-white transition"
                    >
                      <FaGithub className="w-4 h-4 text-cyan-400" />
                      Source Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2 text-sm transition hover:scale-[1.02]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Live / Prototype
                    </a>
                  )}
                </div>
              )}
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
