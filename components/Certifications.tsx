"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cvData } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-black border-t border-white/5 overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row gap-16 md:gap-24"
        >
          <div className="md:w-1/3">
            <motion.h2 variants={fadeInUp} className="text-display-sm font-bold tracking-tight mb-4 text-white">
              Certifications<span className="text-neon">_</span>
            </motion.h2>
          </div>

          <div className="md:w-2/3 flex flex-col gap-6">
            {cvData.certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-6 border-b border-white/10 last:border-0 hover:bg-white/[0.02] -mx-4 px-4 sm:mx-0 sm:px-8 rounded-2xl transition-colors"
              >
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-neon transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-grey">{cert.issuer}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs text-grey uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">
                    {cert.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
