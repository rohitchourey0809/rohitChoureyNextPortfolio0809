"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaDownload,
  FaArrowRight,
  FaPalette,
} from "react-icons/fa";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

const navLinks = [
  { id: "profile", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work-experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-black/60 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-black font-black text-lg shadow-lg group-hover:scale-110 transition"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--accent-1), var(--accent-2), var(--accent-3))",
            }}
          >
            RC
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-bold text-lg leading-tight">Rohit Chourey</h1>
            <p className="text-xs text-gray-400">Full Stack Developer</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "text-[var(--accent-1)] bg-[var(--accent-soft)]"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent-1)]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            {/* Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === "cyber" ? "Obsidian Gold" : "Cyber Cyan"} theme`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:border-[var(--accent-border)] text-xs font-semibold text-gray-200 transition-all cursor-pointer"
            >
              <span
                className="w-3 h-3 rounded-full inline-block shadow-sm"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
                }}
              />
              <FaPalette className="text-[var(--accent-1)]" />
              <span>{theme === "cyber" ? "Cyber" : "Gold"}</span>
            </button>

            <a
              href="https://drive.google.com/drive/folders/1ZHSPndp_fxwurkL9sL87q8Qqop3lWUF6?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/20 text-gray-200 hover:bg-white hover:text-black transition text-sm font-medium"
            >
              <FaDownload className="text-xs" />
              Resume
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl theme-gradient-btn font-semibold hover:scale-105 transition text-sm cursor-pointer"
            >
              Hire Me
              <FaArrowRight />
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Switch color theme"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/15 bg-white/5 text-xs font-semibold text-gray-200"
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
              }}
            />
            {theme === "cyber" ? "Cyber" : "Gold"}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white text-2xl p-2 rounded-xl hover:bg-white/10 transition"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="md:hidden absolute right-0 top-full w-72 min-h-screen bg-[var(--background)]/95 backdrop-blur-xl border-l border-white/10 p-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-2 mb-8">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition ${
                      activeSection === item.id
                        ? "text-[var(--accent-1)] bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                        : "text-gray-300 hover:text-[var(--accent-1)] hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <a
                href="https://drive.google.com/drive/folders/1ZHSPndp_fxwurkL9sL87q8Qqop3lWUF6?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center gap-2 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 transition"
              >
                <FaDownload />
                Resume
              </a>

              <button
                onClick={() => scrollToSection("contact")}
                className="py-3 rounded-xl theme-gradient-btn font-bold hover:scale-105 transition"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavMenu;
