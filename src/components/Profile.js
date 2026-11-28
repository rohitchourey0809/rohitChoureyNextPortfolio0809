"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
  FaMapMarkerAlt,
  FaCircle,
} from "react-icons/fa";

import profileImage from "../utils/ResumeProfilePhotos.png";

const ROLES = [
  "Full Stack Developer",
  "React.js Expert",
  "Next.js Developer",
  "Frontend Engineer",
];

const home = {
  name: "Rohit Chourey",
  location: "Hyderabad, India",
  resume:
    "https://drive.google.com/drive/folders/1ZHSPndp_fxwurkL9sL87q8Qqop3lWUF6?usp=drive_link",
  social: {
    github: "https://github.com/rohitchourey0809",
    linkedin: "https://www.linkedin.com/in/rohitchourey0809/",
  },
};

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        70
      );
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="text-[var(--accent-1)]">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Profile() {
  const { name, location, resume, social } = home;

  const stats = [
    { value: "4+", label: "Years Experience", icon: "🏆" },
    { value: "15+", label: "Projects Built", icon: "🚀" },
    { value: "3", label: "Companies", icon: "🏢" },
    { value: "10+", label: "Technologies", icon: "⚡" },
  ];

  return (
    <section
      id="profile"
      className="relative min-h-screen flex items-center overflow-hidden px-6 py-28 bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* Background Glows */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] blur-[160px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-1)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] blur-[140px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-2)" }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-color) 1px, transparent 1px), linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative w-full">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-6"
          >
            <FaCircle className="text-[8px] animate-pulse" />
            Open to Opportunities
          </motion.div>

          {/* Greeting */}
          <p className="text-gray-400 font-medium mb-3 text-lg">
            Hello, I&apos;m 👋
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-4">
            {name.split(" ")[0]}{" "}
            <span className="theme-gradient-text">
              {name.split(" ")[1]}
            </span>
          </h1>

          {/* Typewriter Role */}
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-200 min-h-[2.5rem] mb-2">
            <TypewriterRole />
          </h2>

          {/* Location */}
          <p className="flex items-center gap-2 text-gray-500 text-sm mb-6">
            <FaMapMarkerAlt className="text-[var(--accent-1)]" />
            {location}
          </p>

          {/* Bio */}
          <p className="text-gray-400 max-w-lg leading-relaxed text-base mb-8">
            I build scalable, high-performance web applications using{" "}
            <span className="text-[var(--accent-1)] font-medium">React</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Next.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Node.js</span>, and
            modern backend technologies. Passionate about creating clean,
            user-focused digital experiences that drive real business results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#projects"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl theme-gradient-btn font-bold hover:scale-105 transition-all duration-300"
              style={{ boxShadow: "0 0 25px var(--accent-glow)" }}
            >
              View Projects
              <FaArrowRight />
            </a>

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white hover:text-black backdrop-blur-sm font-semibold transition-all duration-300"
            >
              <FaDownload />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mb-10">
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-all text-sm font-medium"
            >
              <FaGithub className="text-lg" />
              GitHub
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-[var(--accent-border)] text-[var(--accent-1)] hover:opacity-90 transition-all text-sm font-medium"
            >
              <FaLinkedin className="text-lg" />
              LinkedIn
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center theme-card-hover transition"
              >
                <div className="text-xl mb-1">{stat.icon}</div>
                <h3 className="text-2xl font-black text-[var(--accent-1)]">
                  {stat.value}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center relative"
        >
          {/* Floating Tech Badges */}
          {[
            { label: "React ⚛️", pos: "top-8 left-0" },
            { label: "Next.js ▲", pos: "bottom-24 right-0" },
            { label: "Node.js 🟢", pos: "top-1/2 -right-4" },
          ].map((badge, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, i % 2 === 0 ? -12 : 12, 0] }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${badge.pos} px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-sm font-medium shadow-lg z-10`}
            >
              {badge.label}
            </motion.div>
          ))}

          {/* Profile Ring + Image */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-20 scale-110"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2), var(--accent-3))",
              }}
            />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-8px] rounded-full border-2 border-dashed border-[var(--accent-border)]"
            />

            <div
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[var(--accent-border)]"
              style={{ boxShadow: "0 0 60px var(--accent-glow)" }}
            >
              <Image
                src={profileImage}
                alt={name}
                fill
                priority
                className="object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full theme-gradient-btn font-bold text-sm shadow-lg whitespace-nowrap"
            >
              4+ Years Experience 🚀
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs"
      >
        <span>Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-gray-600 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[var(--accent-1)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
