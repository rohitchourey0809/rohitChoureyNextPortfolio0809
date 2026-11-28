"use client";

import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { useState } from "react";

const contactInfo = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "tech.rohitchourey@gmail.com",
    link: "mailto:tech.rohitchourey@gmail.com",
    color: "cyan",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    value: "github.com/rohitchourey0809",
    link: "https://github.com/rohitchourey0809",
    color: "white",
  },
  {
    icon: <FaLinkedin />,
    title: "LinkedIn",
    value: "linkedin.com/in/rohitchourey0809",
    link: "https://www.linkedin.com/in/rohitchourey0809/",
    color: "blue",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Location",
    value: "Hyderabad, India",
    link: null,
    color: "purple",
  },
];

const colorMap = {
  cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "hover:border-cyan-400/40" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "hover:border-blue-400/40" },
  white: { bg: "bg-white/10", text: "text-gray-200", border: "hover:border-white/30" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "hover:border-purple-400/40" },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/myyobnrq", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch {}

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 bg-[#050816] text-white overflow-hidden"
    >
      {/* Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/15 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[100px] rounded-full" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative text-center mb-14"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
          Get In Touch
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          Contact Me
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Have a project, opportunity, or just want to say hi? I&apos;d love to hear from you.
        </p>
      </motion.div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold text-white mb-6">Let&apos;s Connect</h3>

          {contactInfo.map((item, index) => {
            const c = colorMap[item.color] || colorMap.cyan;
            const Wrapper = item.link ? "a" : "div";
            return (
              <Wrapper
                key={index}
                href={item.link}
                target={item.link ? "_blank" : undefined}
                rel={item.link ? "noopener noreferrer" : undefined}
                className={`flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 ${c.border} transition-all duration-300 group ${item.link ? "cursor-pointer" : "cursor-default"}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${c.bg} ${c.text} flex-shrink-0 group-hover:scale-110 transition-transform`}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                  <p className={`${c.text} text-sm truncate mt-0.5`}>{item.value}</p>
                </div>
              </Wrapper>
            );
          })}

          {/* Availability badge */}
          <div className="mt-6 p-5 rounded-2xl bg-green-500/5 border border-green-500/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-400/50 animate-ping" />
              </div>
              <div>
                <p className="text-green-400 font-semibold text-sm">Available for Work</p>
                <p className="text-gray-500 text-xs mt-0.5">Open to full-time & freelance opportunities</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center p-10 rounded-3xl bg-green-500/10 border border-green-500/30 text-center"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-green-400 mb-2">Message Sent!</h3>
              <p className="text-gray-400">Thank you! I&apos;ll get back to you soon.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 px-6 py-2.5 rounded-xl border border-green-500/30 text-green-400 hover:bg-green-500/10 transition text-sm font-medium"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl space-y-5"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Send Me a Message</h3>
              <p className="text-gray-500 text-sm mb-6">
                I typically respond within 24 hours.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 font-medium mb-1.5 uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Rohit Sharma"
                    required
                    className="w-full p-3.5 rounded-xl bg-black/20 border border-white/10 focus:border-cyan-400 focus:bg-black/40 outline-none text-white placeholder:text-gray-600 transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 font-medium mb-1.5 uppercase tracking-wider">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="rohit@example.com"
                    required
                    className="w-full p-3.5 rounded-xl bg-black/20 border border-white/10 focus:border-cyan-400 focus:bg-black/40 outline-none text-white placeholder:text-gray-600 transition text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1.5 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Project collaboration / Job Opportunity"
                  className="w-full p-3.5 rounded-xl bg-black/20 border border-white/10 focus:border-cyan-400 focus:bg-black/40 outline-none text-white placeholder:text-gray-600 transition text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1.5 uppercase tracking-wider">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  className="w-full p-3.5 rounded-xl bg-black/20 border border-white/10 focus:border-cyan-400 focus:bg-black/40 outline-none text-white placeholder:text-gray-600 transition text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex justify-center items-center gap-3 w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
