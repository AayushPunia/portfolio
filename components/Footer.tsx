"use client";

import { cvData } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-8 border-t border-white/5">
      <div className="section-container flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[0.65rem] text-grey uppercase tracking-widest">
          &copy; {currentYear} {cvData.personalInfo.name}. All rights reserved.
        </p>
        <p className="font-mono text-[0.65rem] text-grey uppercase tracking-widest">
          Inspired by Davies Framer Template
        </p>
      </div>
    </footer>
  );
}
