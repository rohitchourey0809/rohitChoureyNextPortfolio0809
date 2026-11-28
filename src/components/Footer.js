"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaHeart, FaArrowUp } from "react-icons/fa";

const footerLinks = [
  { label: "Home", id: "profile" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "work-experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[var(--background)] text-[var(--foreground)] border-t border-white/10 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-72 h-72 blur-[100px] rounded-full pointer-events-none"
        style={{ backgroundColor: "var(--glow-1)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-7xl mx-auto px-6 py-12"
      >
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-black font-black text-lg"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--accent-1), var(--accent-2), var(--accent-3))",
                }}
              >
                RC
              </div>
              <div>
                <h2 className="font-bold text-lg theme-gradient-text">
                  Rohit Chourey
                </h2>
                <p className="text-xs text-gray-500">Full Stack Developer</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Building scalable, high-performance web applications with React,
              Next.js, Node.js and modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-gray-500 hover:text-[var(--accent-1)] transition text-sm cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://github.com/rohitchourey0809"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/rohitchourey0809/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-1)] hover:opacity-80 transition"
              >
                <FaLinkedin />
              </a>
            </div>
            <a
              href="mailto:tech.rohitchourey@gmail.com"
              className="text-gray-500 hover:text-[var(--accent-1)] transition text-sm"
            >
              tech.rohitchourey@gmail.com
            </a>
            <p className="text-gray-600 text-xs mt-1">Hyderabad, India</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Rohit Chourey. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-600 text-sm">
            Built with <FaHeart className="text-red-500 animate-pulse" /> using Next.js &amp; React
          </p>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-1)] hover:scale-110 transition cursor-pointer"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="text-sm" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
