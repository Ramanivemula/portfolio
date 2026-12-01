import React, { useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import projectData from "../data/projectData";
import ProjectModal, { ProjectPreviewArt } from "./ProjectCard";
import Tilt3DCard from "./Tilt3DCard";

const categories = [
  "All",
  "Full Stack",
  "Extensions & Tools",
  // "UI/UX Design",
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectData;
    return projectData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative z-10 py-20 px-5 sm:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-cyan-400">
            <FolderGit2 className="w-3.5 h-3.5" />
            Featured Engineering
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Selected <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Real-time collaboration platforms, full-stack assessment tools, and AI-powered developer extensions.
          </p>
        </Motion.div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "text-slate-950 font-semibold"
                    : "text-slate-300 bg-slate-900/70 border border-white/10 hover:border-cyan-400/35 hover:text-white"
                }`}
              >
                {isActive && (
                  <Motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3D Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
            >
              <Tilt3DCard
                intensity={7}
                onClick={() => setSelectedProject(project)}
                className="group glass-panel rounded-3xl overflow-hidden cursor-pointer flex flex-col hover:border-cyan-400/40"
              >
                <div className="relative">
                  <ProjectPreviewArt project={project} className="h-48" />
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-slate-950/80 border border-white/15 px-3 py-1 text-[11px] font-mono text-cyan-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-xs font-mono text-slate-400">
                      {project.role}
                    </p>
                    <p className="text-sm text-slate-300/90 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-slate-900/90 border border-white/10 px-2.5 py-1 text-[11px] font-mono text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-lg bg-slate-900/70 border border-white/10 px-2 py-1 text-[11px] font-mono text-slate-400">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-cyan-400 font-medium group-hover:underline">
                        View Architecture &amp; Details →
                      </span>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} GitHub`}
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition"
                        >
                          <FaGithub className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
