"use client";

import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { useState } from "react";

const workExperienceData = [
  {
    company: "Aizen Algo Pvt. Ltd.",
    role: "Software Engineer",
    type: "Full-time",
    duration: "Jun 2026 – Present",
    location: "Hyderabad, India",
    current: true,
    tech: ["React.js", "TypeScript", "Tailwind CSS", "ASP.NET Core", "C#", "MySQL", "PostgreSQL"],
    responsibilities: [
      "Developed responsive and reusable web applications using React.js, TypeScript, HTML5, CSS3, and Tailwind CSS.",
      "Integrated REST APIs built with ASP.NET Core and C# to enable seamless frontend-backend communication.",
      "Improved application performance through component optimization and code reviews while following Agile development practices.",
    ],
  },
  {
    company: "Ziptrrip",
    role: "Software Engineer",
    type: "Full-time",
    duration: "Jun 2024 – May 2026",
    location: "Bengaluru, India",
    current: false,
    tech: ["React.js", "Redux", "JavaScript", "REST APIs", "HTML5", "CSS3"],
    responsibilities: [
      "Developed travel booking modules for flights and hotels using React.js and Redux.",
      "Built Multi-Traveller Selection, Hotel Booking, and Web Check-In features to improve customer experience.",
      "Developed inventory management functionality with real-time availability updates.",
      "Collaborated with backend teams to integrate REST APIs and deliver scalable solutions.",
    ],
  },
  {
    company: "Indus Net Technologies",
    role: "Associate Software Engineer",
    type: "Full-time",
    duration: "Sep 2022 – Jun 2024",
    location: "Kolkata, India",
    current: false,
    tech: ["React.js", "Next.js", "Redux", "Context API", "REST APIs", "SQL Server"],
    responsibilities: [
      "Created and maintained modular, reusable React components for building responsive user interfaces.",
      "Implemented state management using React state, Context API, and Redux.",
      "Utilized Next.js for client-side and server-side routing to ensure smooth navigation and optimized performance.",
      "Designed and worked with databases to ensure efficient data storage and retrieval.",
      "Identified and resolved technical issues and bugs across production modules.",
    ],
  },
  {
    company: "Fusion Microfinance Pvt. Ltd.",
    role: "Audit Officer",
    type: "Full-time",
    duration: "Oct 2020 – Jan 2022",
    location: "Rajasthan, India",
    current: false,
    tech: ["Compliance", "Reporting", "Process Audits", "Documentation"],
    responsibilities: [
      "Conducted branch audits and verified operational compliance with company policies.",
      "Prepared audit reports, identified process gaps, and recommended corrective actions.",
      "Coordinated with branch teams to improve operational efficiency and documentation accuracy.",
    ],
  },
];

function ExperienceCard({ job, index }) {
  const [expanded, setExpanded] = useState(index < 2);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`relative md:flex ${
        index % 2 === 0 ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Timeline Dot */}
      <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-8 z-10">
        <div
          className={`w-5 h-5 rounded-full border-4 border-[var(--background)] ${
            job.current
              ? "bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.6)]"
              : ""
          }`}
          style={
            job.current
              ? undefined
              : {
                  backgroundImage:
                    "linear-gradient(to right, var(--accent-1), var(--accent-2))",
                }
          }
        />
        {job.current && (
          <div className="absolute inset-0 w-5 h-5 rounded-full bg-green-400/40 animate-ping" />
        )}
      </div>

      {/* Card */}
      <div className="ml-14 md:ml-0 md:w-[46%] group rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 theme-card-hover transition-all duration-300 shadow-xl overflow-hidden">
        <div className="p-6 pb-0">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-1)]">
                <FaBriefcase />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[var(--accent-1)] transition leading-tight">
                  {job.company}
                </h3>
                <p className="text-[var(--accent-1)] text-sm font-semibold">{job.role}</p>
              </div>
            </div>
            {job.current && (
              <span className="flex-shrink-0 px-3 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-400 text-xs font-semibold">
                Current
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
            <span className="flex items-center gap-1.5">
              <FaCalendarAlt className="text-[var(--accent-1)] opacity-70 text-xs" />
              {job.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-[var(--accent-1)] opacity-70 text-xs" />
              {job.location}
            </span>
            <span className="px-2.5 py-0.5 rounded-full theme-accent-badge border text-xs">
              {job.type}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {job.tech.map((t, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-xs font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-sm text-[var(--accent-1)] hover:opacity-80 transition font-medium mb-3 cursor-pointer"
          >
            {expanded ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
            {expanded ? "Hide Details" : "View Responsibilities"}
          </button>

          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2.5 text-gray-300 text-sm"
            >
              {job.responsibilities.map((task, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] flex-shrink-0" />
                  {task}
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function WorkExperience() {
  return (
    <section
      id="work-experience"
      className="relative py-24 px-6 overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* Background Glow */}
      <div
        className="absolute top-40 left-1/2 -translate-x-1/2 w-96 h-96 blur-[120px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-1)" }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative text-center mb-16"
      >
        <span className="inline-block px-4 py-1.5 rounded-full theme-accent-badge border text-sm font-medium mb-4">
          Career Journey
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold theme-gradient-text">
          Work Experience
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          My professional journey building scalable web applications across travel, insurance, and enterprise products.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        <div
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, var(--accent-1), var(--accent-2), var(--accent-3))",
          }}
        />

        <div className="space-y-12">
          {workExperienceData.map((job, index) => (
            <ExperienceCard key={index} job={job} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
