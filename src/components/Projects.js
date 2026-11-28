"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/utils/data";
import { FaCode, FaExternalLinkAlt, FaGithub, FaStar, FaFilter } from "react-icons/fa";
import {
  SiReact, SiMongodb, SiTailwindcss, SiNextdotjs,
  SiExpress, SiJavascript, SiTypescript, SiHtml5,
  SiCss3, SiRedux,
} from "react-icons/si";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const techIcons = {
  React: <SiReact />,
  Nextjs: <SiNextdotjs />,
  Node: <FaCode />,
  Express: <SiExpress />,
  MongoDB: <SiMongodb />,
  JavaScript: <SiJavascript />,
  Typescript: <SiTypescript />,
  TailwindCss: <SiTailwindcss />,
  Tailwindcss: <SiTailwindcss />,
  Html: <SiHtml5 />,
  Css: <SiCss3 />,
  ReduxToolkit: <SiRedux />,
};

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");

  const allTechs = ["All", "React", "Nextjs", "Node", "MongoDB", "JavaScript"];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) =>
          p.stack.some(
            (s) => s.toLowerCase() === filter.toLowerCase() || s === filter
          )
        );

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative isolate overflow-hidden bg-[var(--background)] px-5 py-24 text-[var(--foreground)] sm:px-8 lg:py-28"
    >
      {/* Glows */}
      <div
        className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full blur-[140px]"
        style={{ backgroundColor: "var(--glow-1)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--glow-2)" }}
      />

      {/* Header */}
      <div className="relative z-10 mx-auto mb-10 max-w-3xl text-center sm:mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full theme-accent-badge border text-sm font-medium mb-4">
          My Work
        </span>
        <h2 className="theme-gradient-text text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
          Featured Projects
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Real-world applications built with modern frontend, backend and database technologies.
        </p>
      </div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-10 relative z-10"
      >
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setFilter(tech)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 cursor-pointer ${
              filter === tech
                ? "theme-gradient-btn border-transparent font-bold"
                : "bg-white/5 border-white/10 text-gray-400 theme-card-hover hover:text-white"
            }`}
            style={
              filter === tech
                ? { boxShadow: "0 0 20px var(--accent-glow)" }
                : undefined
            }
          >
            {tech === "All" && <FaFilter className="text-xs" />}
            {techIcons[tech] && <span>{techIcons[tech]}</span>}
            {tech}
          </button>
        ))}
      </motion.div>

      {/* Project Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3"
        >
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-gray-500">
              <div className="text-5xl mb-4">🔍</div>
              <p>No projects found with this filter.</p>
            </div>
          ) : (
            filtered.map((project, index) => (
              <motion.article
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-[0_18px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-colors duration-300 theme-card-hover ${
                  project.isFeatured
                    ? "xl:col-span-2 xl:grid xl:grid-cols-[1.05fr_0.95fr]"
                    : ""
                }`}
              >
                <div
                  className={`relative h-56 overflow-hidden sm:h-60 ${
                    project.isFeatured ? "xl:h-full xl:min-h-80" : ""
                  }`}
                >
                  <Image
                    src={project.Imgproject}
                    alt={`${project.name} project preview`}
                    fill
                    sizes={
                      project.isFeatured
                        ? "(min-width: 1280px) 50vw, (min-width: 640px) 50vw, 100vw"
                        : "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    }
                    className={`transition-transform duration-700 group-hover:scale-105 ${
                      project.isFeatured
                        ? "object-contain p-8 sm:p-10"
                        : "object-cover"
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, var(--background), transparent)",
                    }}
                  />

                  {project.isFeatured && (
                    <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300 backdrop-blur font-semibold">
                      <FaStar aria-hidden="true" />
                      Featured · Latest
                    </span>
                  )}

                  <span className="absolute right-5 top-3 text-4xl font-black text-white/20 sm:text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative flex flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold transition-colors group-hover:text-[var(--accent-1)] sm:text-2xl">
                    {project.name}
                  </h3>

                  {project.tagline && (
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-1)]">
                      {project.tagline}
                    </p>
                  )}

                  {project.category && (
                    <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/40">
                      {project.category}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-6 text-slate-400 flex-1">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="flex items-center gap-1.5 rounded-full border theme-accent-badge px-3 py-1.5 text-xs"
                      >
                        {techIcons[tech] || <FaCode aria-hidden="true" />}
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3 pt-1">
                    {project.sourceCode && (
                      <a
                        href={project.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm transition-all hover:border-white/35 hover:bg-white/10 font-medium"
                      >
                        <FaGithub aria-hidden="true" />
                        GitHub
                      </a>
                    )}
                    <a
                      href={project.livePreview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl theme-gradient-btn px-4 py-2.5 text-sm font-bold transition-transform hover:scale-[1.03]"
                      style={{ boxShadow: "0 0 20px var(--accent-glow)" }}
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </motion.div>
      </AnimatePresence>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-gray-600 text-sm mt-10"
      >
        Showing {filtered.length} of {projects.length} projects
      </motion.p>
    </motion.section>
  );
}
