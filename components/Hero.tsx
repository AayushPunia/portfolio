"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useState } from "react";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("aayushpunia12@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center section-container pt-32 pb-20 overflow-hidden"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col gap-12 lg:gap-24"
      >
        {/* Top Meta Info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 w-full mt-12">
          <div className="flex flex-col gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-grey">
            <motion.p variants={fadeInUp}>01 / AGENTIC AI</motion.p>
            <motion.p variants={fadeInUp}>02 / MACHINE LEARNING</motion.p>
            <motion.p variants={fadeInUp}>03 / FULL-STACK DEV</motion.p>
          </div>
          
          <motion.div variants={fadeInUp} className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse shadow-aurora-glow"></span>
            <span className="font-mono text-[0.75rem] uppercase tracking-widest text-white">
              AVAILABLE FOR WORK
            </span>
          </motion.div>
        </div>

        {/* Massive Name Display */}
        <motion.div variants={fadeInUp} className="w-full">
          <h1 className="text-display-xxl font-bold text-white tracking-tighter w-full">
            AAYUSH
            <br />
            PUNIA<span className="text-electric animate-cursor-blink">_</span>
          </h1>
        </motion.div>

        {/* Bottom Description & CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 w-full">
          <motion.p variants={fadeInUp} className="max-w-md text-lg text-grey leading-relaxed">
            I craft intelligent agentic systems and modern web applications. 
            Merging AI capabilities with robust engineering to build solutions that scale.
          </motion.p>
          
          <motion.button
            onClick={handleCopy}
            variants={fadeInUp}
            className="group relative inline-flex items-center gap-4 border border-white/20 hover:border-electric rounded-full px-8 py-4 transition-all duration-300 hover:shadow-aurora-glow cursor-none"
          >
            <span className="font-mono text-sm uppercase tracking-widest text-white group-hover:text-electric transition-colors">
              {copied ? "Copied!" : "Start a Project"}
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
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
