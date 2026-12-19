"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaCode,
  FaRocket,
  FaDatabase,
  FaLaptopCode,
  FaUserTie,
  FaGraduationCap,
  FaCertificate,
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaCode />,
    title: "Frontend Architecture",
    description:
      "Building modular, reusable UI components with React.js, Next.js, TypeScript, Tailwind CSS, and Material UI.",
  },
  {
    icon: <FaDatabase />,
    title: "Backend & Databases",
    description:
      "Integrating and building REST APIs with Node.js, Express.js, ASP.NET Core, MongoDB, MySQL, PostgreSQL, and SQL Server.",
  },
  {
    icon: <FaRocket />,
    title: "Performance Focus",
    description:
      "Optimizing rendering, routing, and API workflows for smooth, fast, scalable web applications.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Agile Delivery",
    description:
      "Collaborating with cross-functional Agile teams to deliver reliable, maintainable software solutions.",
  },
];

const quickFacts = [
  { icon: <FaUserTie />, label: "Role", value: "Full Stack Web Developer" },
  { icon: <FaGraduationCap />, label: "Experience", value: "4+ Years" },
  { icon: "📍", label: "Hometown / Base", value: "Itarsi, MP · Working in Hyderabad" },
  { icon: "💼", label: "Availability", value: "Open to Opportunities" },
];

const education = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Bhabha University, Bhopal",
    period: "June 2018 – July 2020",
    score: "65%",
  },
  {
    degree: "B.E. – Mechanical Engineering",
    school: "RGPV University, Bhopal",
    period: "2013 – 2017",
    score: "7.9 CGPA",
  },
];

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Masai School",
  },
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
          Full Stack Web Developer with 4+ years of experience building scalable applications.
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
            Professional Summary
          </h3>

          <p className="text-gray-300 text-base leading-relaxed mb-4">
            Full Stack Web Developer with{" "}
            <span className="text-white font-semibold">4+ years of experience</span>{" "}
            designing and developing scalable, responsive, and high-performance web applications.
          </p>

          <p className="text-gray-400 text-base leading-relaxed mb-4">
            Experienced in{" "}
            <span className="text-[var(--accent-1)] font-medium">React.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Next.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">JavaScript</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">TypeScript</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Node.js</span>,{" "}
            <span className="text-[var(--accent-1)] font-medium">Redux</span>, and REST APIs,
            with strong knowledge of MongoDB, SQL, and modern frontend architecture.
          </p>

          <p className="text-gray-400 text-base leading-relaxed">
            Skilled in building reusable components, optimizing application performance,
            integrating backend services, and collaborating with cross-functional Agile teams
            to deliver high-quality software solutions.
          </p>

          <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap gap-2">
            {["Agile Teams", "Reusable Components", "REST API Integration", "Performance Optimization"].map(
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

          <Link
            href="/resume"
            className="mt-2 flex items-center justify-center gap-2 py-3.5 rounded-2xl theme-gradient-btn font-bold text-sm transition-all hover:scale-[1.03]"
            style={{ boxShadow: "0 0 25px var(--accent-glow)" }}
          >
            📄 View / Download My Resume
          </Link>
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
        className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14"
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

      {/* Education & Certifications */}
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-7 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 theme-card-hover transition"
        >
          <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-1)] flex items-center justify-center">
              <FaGraduationCap />
            </span>
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-black/20 border border-white/5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-white text-sm">{edu.degree}</h4>
                  <span className="px-2.5 py-0.5 rounded-full theme-accent-badge border text-xs font-semibold">
                    {edu.score}
                  </span>
                </div>
                <p className="text-[var(--accent-1)] text-xs font-medium mt-1">
                  {edu.school}
                </p>
                <p className="text-gray-500 text-xs mt-1">{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="p-7 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 theme-card-hover transition"
        >
          <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-1)] flex items-center justify-center">
              <FaCertificate />
            </span>
            Certifications
          </h3>
          <div className="space-y-4">
            {certificates.map((cert, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-black/20 border border-white/5 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-white text-base">{cert.title}</h4>
                  <p className="text-[var(--accent-1)] text-sm font-medium mt-1">
                    {cert.issuer}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold">
                  Certified
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
