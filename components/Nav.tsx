"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { id: "projects", label: "01 / WORKS", href: "#projects" },
  { id: "experience", label: "02 / EXPERIENCE", href: "#experience" },
  { id: "about", label: "03 / ABOUT", href: "#about" },
  { id: "contact", label: "04 / CONTACT", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#hero"
            aria-label="Home"
            className="text-neon font-bold text-3xl leading-none hover:opacity-80 transition-opacity flex items-center"
          >
            A<span className="text-white">_</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className="font-mono text-[0.75rem] text-grey hover:text-white uppercase tracking-widest transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a href="mailto:aayushpunia@gmail.com" className="font-mono text-[0.75rem] text-white hover:text-neon uppercase tracking-widest transition-colors duration-200">
              AAYUSHPUNIA@GMAIL.COM
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center gap-2 text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="font-mono text-xs uppercase tracking-widest">Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center pt-20"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xl text-white hover:text-neon uppercase tracking-widest transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="mailto:aayushpunia@gmail.com"
                className="mt-8 font-mono text-sm text-neon uppercase tracking-widest border border-neon/30 px-6 py-3 rounded-full"
              >
                Email Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
