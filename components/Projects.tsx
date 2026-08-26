"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cvData } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-black overflow-hidden">
      {/* Background Marquee */}
      <div className="absolute top-40 left-0 w-full overflow-hidden whitespace-nowrap pointer-events-none opacity-20 z-0">
        <div className="marquee-track">
          <span className="text-display-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/10 to-white/5 mr-8 px-4">
            Selected Work ✺ Selected Work ✺ Selected Work ✺ Selected Work ✺
          </span>
          <span className="duplicate text-display-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/10 to-white/5 mr-8 px-4">
            Selected Work ✺ Selected Work ✺ Selected Work ✺ Selected Work ✺
          </span>
        </div>
      </div>

      <div className="section-container relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-24"
        >
          {cvData.projects.map((project, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative flex flex-col md:flex-row bg-[#0A0A0A] border border-white/5 rounded-3xl p-8 md:p-12 gap-8 md:gap-16 hover:border-white/10 transition-colors duration-500 overflow-hidden"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Project Info */}
              <div className="flex-1 flex flex-col justify-between z-10">
                <div>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {project.title}<span className="text-neon">_</span>
                  </h3>
                  <p className="text-grey text-lg mb-8 max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs text-white/70 bg-white/5 px-4 py-2 rounded-full border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metrics / Outcomes */}
                <div className="flex flex-col gap-3">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-neon mt-1">✓</span>
                      <span className="text-grey text-sm">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Meta / Links - matching Davies industry style */}
              <div className="md:w-64 flex flex-col items-end gap-6 z-10">
                <div className="flex flex-col items-end gap-2 text-right w-full border-b border-white/10 pb-6">
                  <span className="font-mono text-[0.65rem] text-grey uppercase tracking-widest">Industry</span>
                  <span className="text-white text-sm">AI / Machine Learning</span>
                </div>
                
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 hover:border-neon hover:bg-neon/10 transition-all duration-300 mt-auto"
                  >
                    <svg
                      className="w-5 h-5 text-white group-hover/btn:text-neon transition-colors transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
