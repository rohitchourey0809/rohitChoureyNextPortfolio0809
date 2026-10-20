"use client";

import Image from "next/image";
import { projects } from "@/utils/data";
import { FaCode, FaExternalLinkAlt, FaGithub, FaStar } from "react-icons/fa";
import {
  SiReact,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiRedux,
} from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";

const techIcons = {
  React: <SiReact />,
  Nextjs: <SiNextdotjs />,
  Node: <FaCode />,
  Express: <SiExpress />,
  MongoDB: <SiMongodb />,
  JavaScript: <SiJavascript />,
  Typescript: <SiTypescript />,
  Tailwindcss: <SiTailwindcss />,
  Html: <SiHtml5 />,
  Css: <SiCss3 />,
  ReduxToolkit: <SiRedux />,
};

const introVariants = {
  hidden: { opacity: 0, y: 24 },
  show: ({ shouldReduceMotion = false } = {}) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: shouldReduceMotion ? 0 : 0.15,
      duration: shouldReduceMotion ? 0.2 : 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const characterVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  show: ({ shouldReduceMotion = false } = {}) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: shouldReduceMotion ? 0 : 0.55,
      duration: shouldReduceMotion ? 0.2 : 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const planeVariants = {
  hidden: { opacity: 0, x: "-8vw", y: 18, rotate: -12 },
  show: ({ shouldReduceMotion = false } = {}) => ({
    opacity: 1,
    x: shouldReduceMotion ? "-8vw" : "105vw",
    y: shouldReduceMotion ? 0 : [18, -12, 10, -8],
    rotate: shouldReduceMotion ? -12 : [-12, 7, -5, 8],
    transition: {
      delay: shouldReduceMotion ? 0 : 1.05,
      duration: shouldReduceMotion ? 0.2 : 2.4,
      ease: [0.42, 0, 0.58, 1],
    },
  }),
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 34,
    scale: 0.97,
    clipPath: "inset(0 0 100% 0 round 1.5rem)",
  },
  show: ({ index = 0, shouldReduceMotion = false } = {}) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    clipPath: "inset(0 0 0% 0 round 1.5rem)",
    transition: {
      delay: shouldReduceMotion ? 0 : 1.75 + index * 0.24,
      duration: shouldReduceMotion ? 0.2 : 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function StoryCharacter({ shouldReduceMotion }) {
  return (
    <motion.div
      variants={characterVariants}
      className="relative flex shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <div className="absolute inset-1 rounded-full bg-cyan-400/20 blur-2xl" />
      <svg
        viewBox="0 0 120 140"
        className="relative h-28 w-24 drop-shadow-[0_12px_24px_rgba(34,211,238,0.18)] sm:h-32 sm:w-28"
        fill="none"
      >
        <defs>
          <linearGradient id="story-shirt" x1="60" y1="76" x2="60" y2="138">
            <stop stopColor="#22D3EE" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <path
          d="M28 134c2-27 13-43 32-43s30 16 32 43H28Z"
          fill="url(#story-shirt)"
        />
        <path d="M49 80h22v18H49z" fill="#B96F51" />
        <path
          d="M36 48c0-20 10-32 25-32s25 12 25 32v13c0 18-11 31-25 31S36 79 36 61V48Z"
          fill="#D99572"
        />
        <path
          d="M35 52c-2-20 6-38 25-38 17 0 27 13 26 34-5-2-10-8-12-14-8 9-22 14-39 13Z"
          fill="#172033"
        />
        <path d="M48 58h2m22 0h2" stroke="#172033" strokeWidth="4" strokeLinecap="round" />
        <path d="M54 72c4 4 10 4 14 0" stroke="#8D493B" strokeWidth="2.5" strokeLinecap="round" />
        <motion.path
          d="M84 103c11-5 17-14 17-26"
          stroke="#D99572"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ transformBox: "fill-box", transformOrigin: "left bottom" }}
          animate={
            shouldReduceMotion ? undefined : { rotate: [0, -17, 4, -14, 0] }
          }
          transition={{ duration: 1.15, delay: 1.1, repeat: 2, ease: "easeInOut" }}
        />
      </svg>
    </motion.div>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const motionContext = { shouldReduceMotion };

  return (
    <motion.section
      id="projects"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      className="relative isolate overflow-hidden bg-[#050816] px-5 py-24 text-white sm:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <motion.header
        variants={introVariants}
        custom={motionContext}
        className="relative z-10 mx-auto mb-10 max-w-3xl text-center sm:mb-12"
      >
        <h2 className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl md:text-6xl">
          Featured Projects
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Real-world applications built with modern frontend, backend and database technologies.
        </p>
      </motion.header>

      <div className="relative mx-auto mb-10 flex max-w-5xl items-center justify-center gap-4 sm:mb-12 sm:gap-6">
        <StoryCharacter shouldReduceMotion={shouldReduceMotion} />
        <motion.div
          variants={characterVariants}
          custom={motionContext}
          className="max-w-xs rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-5 py-3.5 shadow-xl shadow-black/20 backdrop-blur"
        >
          <p className="text-sm font-semibold text-white">Hi, I&apos;m Rohit.</p>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            Let me show you what I&apos;ve been making.
          </p>
        </motion.div>
      </div>

      <motion.div
        variants={planeVariants}
        custom={motionContext}
        className="pointer-events-none absolute left-0 top-[21rem] z-20 hidden text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:block lg:top-[22rem]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 48" className="h-10 w-14">
          <path
            d="M4 21 59 4 39 44 29 27 4 21Z"
            fill="currentColor"
            fillOpacity=".92"
            stroke="#E0FCFF"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path d="m29 27 30-23-20 40-10-17Z" fill="#0891B2" fillOpacity=".58" />
          <path d="m29 27 10 17" stroke="#E0FCFF" strokeOpacity=".8" strokeWidth="1.5" />
        </svg>
      </motion.div>

      <div className="pointer-events-none absolute left-1/2 top-[23rem] hidden h-px w-[min(78vw,1100px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent sm:block" />

      <motion.div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            variants={cardVariants}
            custom={{ index, shouldReduceMotion }}
            whileHover={shouldReduceMotion ? undefined : { y: -8 }}
            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-[0_18px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/40 ${
              project.isFeatured
                ? "xl:col-span-2 xl:grid xl:grid-cols-[1.05fr_0.95fr]"
                : ""
            }`}
          >
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-cyan-500/[0.08] via-transparent to-purple-500/[0.08] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/10 to-transparent" />
              <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-xs text-amber-200 backdrop-blur">
                <FaStar aria-hidden="true" />
                {project.isFeatured ? "Featured · Latest" : "Featured"}
              </span>
              <span className="absolute right-5 top-3 text-4xl font-black text-white/30 sm:text-5xl">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="relative flex flex-col p-5 sm:p-6">
              <h3 className="text-xl font-bold transition-colors group-hover:text-cyan-300 sm:text-2xl">
                {project.name}
              </h3>

              {project.tagline && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300 sm:text-sm">
                  {project.tagline}
                </p>
              )}

              {project.category && (
                <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/45">
                  {project.category}
                </p>
              )}

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="flex items-center gap-1.5 rounded-full border border-cyan-300/15 bg-cyan-300/[0.07] px-3 py-1.5 text-xs text-cyan-100/90"
                  >
                    {techIcons[tech] || <FaCode aria-hidden="true" />}
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <FaGithub aria-hidden="true" />
                    GitHub
                  </a>
                )}
                <a
                  href={project.livePreview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-blue-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
                >
                  <FaExternalLinkAlt aria-hidden="true" />
                  Live
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}
