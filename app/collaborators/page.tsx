"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const collaborators = [
  { src: "/images/collaborators/YNOS326121.webp", alt: "YNOS" },
  { src: "/images/collaborators/f1.webp", alt: "Collaborator" },
  { src: "/images/collaborators/prot-(2).webp", alt: "Collaborator" },
  { src: "/images/collaborators/dot.webp", alt: "Collaborator" },
  { src: "/images/collaborators/images.webp", alt: "Collaborator" },
  { src: "/images/collaborators/images (1).webp", alt: "Collaborator" },
  { src: "/images/collaborators/Whats-App-Image-2026-01-27-at-10-32-33-PM.webp", alt: "Collaborator" },
];

export default function Collaborators() {
  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative min-h-[28vh] sm:h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900 px-4">
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Collaborators
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-display font-bold text-black dark:text-white mb-6">Our Global Network</h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed">
                We actively collaborate with leading researchers and institutions worldwide to advance the frontiers of distributed computing and AI.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {collaborators.map((item) => (
                <div
                  key={item.src}
                  className="flex items-center justify-center p-8 bg-neutral-50 dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800 grayscale hover:grayscale-0 transition-all duration-300 min-h-44"
                >
                  <div className="relative w-full h-28">
                    <Image src={encodeURI(item.src)} alt={item.alt} fill className="object-contain" sizes="220px" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
