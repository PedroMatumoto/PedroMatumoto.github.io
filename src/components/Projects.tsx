"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import AnimatedText from "./AnimatedText";
import ProjectRiffle from "./ProjectRiffle";

export default function Projects() {
  const { t: portfolioData } = useLanguage();
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif font-bold text-[#1c1208] mb-16 flex items-center gap-4"
        >
          <span className="text-[#d54230] text-lg font-serif">02.</span>
          <AnimatedText text={portfolioData.ui.projects} />
          <span className="hidden sm:inline text-sm font-normal text-[#b5a48a] ml-auto writing-vertical-rl text-orientation-upright h-8">
            プロジェクト
          </span>
        </motion.h2>

        <ProjectRiffle
          projects={portfolioData.projects}
          viewDetailsLabel={portfolioData.ui.viewDetails}
        />
      </div>
    </section>
  );
}
