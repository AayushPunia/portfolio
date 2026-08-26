"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cvData } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row gap-16 md:gap-24"
        >
          {/* Header Column */}
          <div className="md:w-1/3">
            <motion.h2 variants={fadeInUp} className="text-display-lg font-bold tracking-tight mb-4 text-white">
              About<span className="text-neon">_</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="font-mono text-sm uppercase tracking-widest text-grey">
              The Engine
            </motion.p>
          </div>

          {/* Content Column */}
          <div className="md:w-2/3 flex flex-col gap-12">
            <motion.div variants={fadeInUp} className="prose prose-invert max-w-none">
              <p className="text-2xl md:text-3xl leading-snug text-white font-medium mb-8">
                {cvData.about.summary}
              </p>
            </motion.div>

            {/* Education Sub-section inside About to keep it clean */}
            <motion.div variants={fadeInUp} className="border-t border-white/10 pt-8 mt-8">
              <h3 className="font-mono text-sm uppercase tracking-widest text-grey mb-6">Education</h3>
              {cvData.education.map((edu, i) => (
                <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-white/5 last:border-0">
                  <div>
                    <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                    <p className="text-grey">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xs text-neon bg-neon/10 px-3 py-1 rounded-full">{edu.date}</span>
                    <p className="text-grey text-sm mt-1">{edu.score}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
