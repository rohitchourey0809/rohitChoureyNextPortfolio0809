"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaRocket,
  FaDatabase,
  FaLaptopCode,
  FaUserTie,
  FaGraduationCap,
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaCode />,
    title: "Frontend Development",
    description:
      "Building modern, responsive interfaces using React, Next.js, TypeScript and Tailwind CSS.",
  },
  {
    icon: <FaDatabase />,
    title: "Backend Development",
    description:
      "Creating scalable APIs and backend services using Node.js, Express, ASP.NET Core and databases.",
  },
  {
    icon: <FaRocket />,
    title: "Performance Focus",
    description:
      "Optimizing applications with clean architecture, reusable components and efficient data handling.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Problem Solving",
    description:
      "Transforming business requirements into reliable and user-friendly digital solutions.",
  },
];

const quickFacts = [
  { icon: <FaUserTie />, label: "Role", value: "Full Stack Developer" },
  { icon: <FaGraduationCap />, label: "Experience", value: "4+ Years" },
  { icon: "📍", label: "Location", value: "Hyderabad, India" },
  { icon: "💼", label: "Available", value: "Open to Opportunities" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-[var(--background)] text-[var(--foreground)] overflow-hidden"
    >
      {/* Background Glows */}
      <div
        className="absolute top-20 right-0 w-96 h-96 blur-[120px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-2)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 blur-[100px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-1)" }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="inline-block px-4 py-1.5 rounded-full theme-accent-badge border text-sm font-medium mb-4">
          Who I Am
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold theme-gradient-text">
          About Me
        </h2>
        <p className="text-gray-400 mt-4">
          A passionate developer creating scalable web experiences.
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-14">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
        >
          <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-1)] flex items-center justify-center text-sm">
              👨‍💻
            </span>
            My Story
          </h3>

          <p className="text-gray-300 text-base leading-relaxed mb-4">
            I am a{" "}
            <span className="text-[var(--accent-1)] font-semibold">Full Stack Developer</span>{" "}
            with{" "}
            <span className="text-white font-semibold">4+ years of experience</span>{" "}
            building modern, scalable, and high-performance web applications.
          </p>

          <p className="text-gray-400 text-base leading-relaxed mb-4">
            I specialize in{" "}
            <span className="text-[var(--accent-1)] font-medium">React.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Next.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">TypeScript</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Node.js</span>, and backend API
            development including{" "}
            <span className="text-[var(--accent-1)] font-medium">ASP.NET Core</span> and{" "}
            <span className="text-[var(--accent-1)] font-medium">SQL Server</span>.
          </p>

          <p className="text-gray-400 text-base leading-relaxed">
            My goal is to build products that provide excellent user experiences
            while following best practices in performance, scalability, and code
            quality.
          </p>

          <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap gap-2">
            {["Problem Solver", "Team Player", "Quick Learner", "Detail-Oriented"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <h3 className="text-xl font-bold text-white mb-2">Quick Facts</h3>

          {quickFacts.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 theme-card-hover transition group"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-1)] flex items-center justify-center text-base flex-shrink-0">
                {fact.icon}
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">
                  {fact.label}
                </p>
                <p className="text-white font-semibold text-sm mt-0.5">
                  {fact.value}
                </p>
              </div>
            </motion.div>
          ))}

          {/* CTA */}
          <motion.a
            href="https://drive.google.com/drive/folders/1ZHSPndp_fxwurkL9sL87q8Qqop3lWUF6?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            className="mt-2 flex items-center justify-center gap-2 py-3.5 rounded-2xl theme-gradient-btn font-bold text-sm transition-all"
            style={{ boxShadow: "0 0 25px var(--accent-glow)" }}
          >
            📄 Download My Resume
          </motion.a>
        </motion.div>
      </div>

      {/* Highlight Cards */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {highlights.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -8 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 theme-card-hover transition group cursor-default"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-1)] text-xl mb-5">
              {item.icon}
            </div>
            <h3 className="font-bold text-base mb-2 text-[var(--accent-1)]">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
