"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Work", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#F7F2EA]/95 backdrop-blur-md border-b border-[#D8D2C8]" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#E85D04] flex items-center justify-center font-mono font-bold text-xs text-white shrink-0">
              RS
            </div>
            <span className="font-display font-semibold text-sm text-[#0C0B09] hidden sm:block">
              Ritij Srivastava
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-[#8C8580] hover:text-[#0C0B09] transition-colors font-body"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2.5 font-body text-sm text-[#0C0B09] hover:text-[#E85D04] transition-colors"
            aria-label="Toggle menu"
          >
            <span className="hidden sm:block font-medium">{menuOpen ? "Close" : "Menu"}</span>
            <div className="w-5 h-3.5 flex flex-col justify-between">
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`} />
            </div>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#111110] flex flex-col overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full pt-20 pb-10 flex flex-col min-h-full">
              <nav className="flex flex-col flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 + 0.08 }}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left text-5xl sm:text-6xl font-display font-black text-[#F7F2EA] hover:text-[#E85D04] transition-colors py-4 border-b border-[#2A2926]"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <div className="mt-auto pt-8 flex flex-col gap-2">
                <Link
                  href="https://www.linkedin.com/in/ritij-srivastava/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#8C8580] hover:text-[#F7F2EA] transition-colors font-body"
                >
                  LinkedIn →
                </Link>
                <span className="text-sm text-[#8C8580] font-mono">ritijsrivastava@icloud.com</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
