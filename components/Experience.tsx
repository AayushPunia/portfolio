"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cvData } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-black text-white relative border-t border-white/5">
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="mb-20">
            <h2 className="text-display-lg font-bold mb-4 tracking-tight">
              Experience<span className="text-neon">_</span>
            </h2>
            <p className="text-grey font-mono text-sm uppercase tracking-widest">
              Professional Journey
            </p>
          </motion.div>

          <div className="flex flex-col">
            {cvData.experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative border-t border-white/10 py-12 flex flex-col md:flex-row gap-8 md:gap-16 hover:bg-white/[0.02] transition-colors -mx-4 px-4 sm:mx-0 sm:px-8 rounded-2xl"
              >
                {/* Meta / Date */}
                <div className="md:w-1/3 flex flex-col gap-2 pt-1">
                  <span className="font-mono text-sm text-neon uppercase tracking-widest">
                    {exp.date}
                  </span>
                  <span className="text-white font-medium text-lg">{exp.company}</span>
                </div>

                {/* Content */}
                <div className="md:w-2/3 flex flex-col gap-4">
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <div className="flex flex-col gap-3">
                    {exp.achievements.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-neon/50 mt-1.5 text-xs">◆</span>
                        <p className="text-grey leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
