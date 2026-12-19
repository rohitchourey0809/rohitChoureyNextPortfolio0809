"use client";

import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGit, FaGithub, FaDatabase, FaCode, FaServer,
} from "react-icons/fa";
import {
  SiNextdotjs, SiRedux, SiExpress, SiMongodb,
  SiTailwindcss, SiMui, SiMysql, SiAngular,
  SiTypescript, SiDotnet, SiPostgresql, SiStrapi, SiReactivex,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend Development",
    emoji: "🎨",
    skills: [
      { name: "React.js", icon: <FaReact />, level: 93, color: "#61DAFB" },
      { name: "Next.js", icon: <SiNextdotjs />, level: 88, color: "#FFFFFF" },
      { name: "JavaScript", icon: <FaJs />, level: 90, color: "#F7DF1E" },
      { name: "TypeScript", icon: <SiTypescript />, level: 84, color: "#3178C6" },
      { name: "HTML5", icon: <FaHtml5 />, level: 95, color: "#E34F26" },
      { name: "CSS3", icon: <FaCss3Alt />, level: 92, color: "#1572B6" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90, color: "#06B6D4" },
      { name: "Material UI", icon: <SiMui />, level: 82, color: "#007FFF" },
      { name: "Angular", icon: <SiAngular />, level: 72, color: "#DD0031" },
    ],
  },
  {
    title: "State Management & Reactive",
    emoji: "⚙️",
    skills: [
      { name: "Redux / Toolkit", icon: <SiRedux />, level: 90, color: "#764ABC" },
      { name: "RxJS", icon: <SiReactivex />, level: 76, color: "#B7178C" },
    ],
  },
  {
    title: "Backend & Databases",
    emoji: "🛠️",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, level: 82, color: "#339933" },
      { name: "Express.js", icon: <SiExpress />, level: 80, color: "#FFFFFF" },
      { name: "REST APIs", icon: <FaServer />, level: 90, color: "#22D3EE" },
      { name: "ASP.NET Core", icon: <SiDotnet />, level: 74, color: "#512BD4" },
      { name: "C#", icon: <FaCode />, level: 72, color: "#239120" },
      { name: "Strapi CMS", icon: <SiStrapi />, level: 74, color: "#4945FF" },
      { name: "MongoDB", icon: <SiMongodb />, level: 80, color: "#47A248" },
      { name: "MySQL", icon: <SiMysql />, level: 78, color: "#4479A1" },
      { name: "PostgreSQL", icon: <SiPostgresql />, level: 75, color: "#4169E1" },
      { name: "SQL Server", icon: <FaDatabase />, level: 76, color: "#CC2927" },
    ],
  },
  {
    title: "Tools & Workflow",
    emoji: "🔧",
    skills: [
      { name: "Git", icon: <FaGit />, level: 88, color: "#F05032" },
      { name: "GitHub", icon: <FaGithub />, level: 90, color: "#FFFFFF" },
    ],
  },
];

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 theme-card-hover transition-all duration-300 cursor-default"
    >
      <div
        className="text-4xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: skill.color }}
      >
        {skill.icon}
      </div>

      <p className="text-sm font-medium text-gray-300 text-center leading-tight">
        {skill.name}
      </p>

      <div className="w-full">
        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
          <span>Proficiency</span>
          <span className="text-[var(--accent-1)] font-semibold">{skill.level}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{
              backgroundImage: "linear-gradient(to right, var(--accent-1), var(--accent-2))",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 bg-[var(--background)] text-[var(--foreground)] overflow-hidden"
    >
      {/* Glow */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 blur-[120px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-1)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64 blur-[100px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-2)" }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="inline-block px-4 py-1.5 rounded-full theme-accent-badge border text-sm font-medium mb-4">
          What I Know
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold theme-gradient-text">
          Technical Skills
        </h2>
        <p className="text-gray-400 mt-4">
          Technologies I use to build scalable applications.
        </p>
      </motion.div>

      {/* Skill Groups */}
      <div className="max-w-6xl mx-auto space-y-14">
        {skillGroups.map((group, groupIndex) => (
          <motion.div
            key={groupIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{group.emoji}</span>
              <h3 className="text-xl font-bold text-white">{group.title}</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-2" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {group.skills.map((skill, i) => (
                <SkillCard key={i} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
