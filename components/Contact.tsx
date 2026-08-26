"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("aayushpunia12@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-electric/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="section-container relative z-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-12"
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-display-lg font-bold text-white mb-6">
              Let&apos;s start <br /> creating together<span className="text-electric">_</span>
            </h2>
            <p className="text-grey text-lg max-w-xl mx-auto">
              I craft bold AI solutions and modern websites with purpose. 
              Each detail balances performance and usability for impact.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col md:flex-row items-center gap-6">
            <button
              onClick={handleCopy}
              className="group relative inline-flex items-center gap-4 border border-white/20 hover:border-electric rounded-full px-10 py-5 transition-all duration-300 hover:shadow-aurora-glow bg-white/5 backdrop-blur-md cursor-none"
            >
              <span className="font-mono text-sm uppercase tracking-widest text-white group-hover:text-electric transition-colors">
                {copied ? "Copied!" : "Copy Email"}
              </span>
              {!copied && (
                <svg
                  className="w-4 h-4 text-white group-hover:text-electric transition-colors transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
