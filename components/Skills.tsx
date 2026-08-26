"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cvData } from "@/lib/data";

export default function Skills() {
  return (
    <section className="py-20 bg-black border-t border-white/5 overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            {/* Header */}
            <div className="md:w-1/3">
              <motion.h2 variants={fadeInUp} className="text-display-sm font-bold tracking-tight mb-4 text-white">
                Core Capabilities<span className="text-neon">_</span>
              </motion.h2>
            </div>

            {/* Skills Grid */}
            <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-8">
              {cvData.skills.map((skillGroup, index) => (
                <motion.div key={index} variants={fadeInUp} className="flex flex-col gap-4">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-grey border-b border-white/10 pb-2">
                    {skillGroup.category}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <li key={i} className="text-white text-sm hover:text-neon transition-colors cursor-default">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
