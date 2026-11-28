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
    <footer className="relative bg-[#050816] text-white border-t border-white/10 overflow-hidden">
      {/* Glow */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-72 h-72 bg-blue-500/15 blur-[100px] rounded-full" />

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
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center text-black font-black text-lg">
                RC
              </div>
              <div>
                <h2 className="font-bold text-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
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
                    className="text-gray-500 hover:text-cyan-400 transition text-sm"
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
                className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 hover:text-blue-300 hover:border-blue-400/40 transition"
              >
                <FaLinkedin />
              </a>
            </div>
            <a
              href="mailto:tech.rohitchourey@gmail.com"
              className="text-gray-500 hover:text-cyan-400 transition text-sm"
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
            className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:scale-110 transition"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="text-sm" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
