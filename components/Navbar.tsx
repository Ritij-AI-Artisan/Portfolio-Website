"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EASE, introDelay, ArrowCircle } from "./anim";
import { scrollToId } from "./SmoothScroll";

const navLinks = [
  { label: "Work", href: "#systems" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Book a call", href: "/book" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [base] = useState(introDelay);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    setTimeout(() => scrollToId(href), menuOpen ? 250 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE, delay: base + 0.2 }}
        className="fixed top-0 inset-x-0 z-50 pointer-events-none"
      >
        <div className="px-5 sm:px-8 lg:px-9 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <button onClick={() => go("#top")} className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            <span className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/70">
              <Image src="/profile.jpg" alt="" fill sizes="32px" className="object-cover object-[50%_25%]" />
            </span>
            <span
              className={`font-display font-bold text-[17px] transition-colors duration-300 ${
                scrolled || menuOpen ? "text-[#0C0B09]" : "text-white"
              } ${menuOpen ? "!text-white" : ""}`}
            >
              Ritij
            </span>
          </button>

          {/* Desktop links: sit over the cream card at top, become a centered pill on scroll */}
          <nav
            className={`hidden md:flex pointer-events-auto items-center gap-1 rounded-full transition-all duration-500 ${
              scrolled
                ? "absolute left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] px-1.5 py-1.5"
                : // Hero card is 36% (xl: 34%) of the section's content box with 32px inner padding.
                  "ml-auto lg:absolute lg:right-[44px] lg:w-[calc(0.36*(100vw-24px)-64px)] xl:w-[calc(0.34*(100vw-24px)-64px)] lg:justify-between px-0 py-0"
            }`}
          >
            {navLinks.map((link) => {
              const stack = !scrolled && link.href === "/book";
              return (
                <button
                  key={link.href}
                  onClick={() => go(link.href)}
                  aria-label={link.label}
                  className={`relative py-1.5 rounded-full font-body text-sm font-medium transition-colors ${
                    scrolled
                      ? "px-3.5 text-[#0C0B09] hover:bg-[#EDE8DF]"
                      : "px-3.5 lg:px-0 text-white lg:text-[#0C0B09] hover:text-[#E85D04]"
                  } ${stack ? "lg:text-left lg:leading-[1.15]" : ""}`}
                >
                  {stack ? (
                    <>
                      <span className="lg:block">Book a</span> <span className="lg:block">call</span>
                    </>
                  ) : (
                    link.label
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 pointer-events-auto">
            <AnimatePresence>
              {scrolled && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  onClick={() => go("#contact")}
                  className="group hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1 py-1 bg-[#E85D04] hover:bg-[#C24A00] text-white font-display font-semibold text-sm rounded-full transition-colors"
                >
                  Start a project
                  <span className="w-7 h-7 rounded-full bg-white text-[#E85D04] flex items-center justify-center transition-transform duration-300 group-hover:-rotate-45">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden flex items-center gap-2 px-3.5 py-2 rounded-full font-body text-sm font-medium transition-colors ${
                menuOpen ? "bg-white text-[#0C0B09]" : scrolled ? "bg-[#0C0B09] text-white" : "bg-white text-[#0C0B09]"
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#111110] flex flex-col"
          >
            <div className="px-5 sm:px-8 w-full pt-24 pb-10 flex flex-col flex-1">
              <nav className="flex flex-col">
                {navLinks.map((link, i) => (
                  <div key={link.href} className="overflow-hidden border-b border-[#2A2926]">
                    <motion.button
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.06 }}
                      onClick={() => go(link.href)}
                      className="w-full flex items-baseline justify-between text-left py-4 font-display font-bold text-5xl text-[#F7F2EA] hover:text-[#E85D04] transition-colors"
                    >
                      {link.label}
                      <span className="font-mono text-xs text-[#8C8580]">0{i + 1}</span>
                    </motion.button>
                  </div>
                ))}
              </nav>
              <div className="mt-auto pt-8 flex flex-col gap-3">
                <button onClick={() => go("#contact")} className="group self-start inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-[#E85D04] text-white font-display font-semibold text-sm rounded-full">
                  Start a project <ArrowCircle dark />
                </button>
                <Link href="https://www.linkedin.com/in/ritij-srivastava/" target="_blank" rel="noopener noreferrer" className="text-sm text-[#8C8580] hover:text-[#F7F2EA] transition-colors">
                  LinkedIn →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
