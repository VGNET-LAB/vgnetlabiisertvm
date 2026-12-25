"use client";

import { motion } from "framer-motion";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Opportunities() {
  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative min-h-[28vh] sm:h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900 px-4">
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Opportunities
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}>
            <h2 className="text-3xl font-display font-bold text-black dark:text-white mb-6">Join VGNet Lab</h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed mb-12">
              We are always looking for highly motivated and talented individuals to join our research group.
              If you are passionate about Distributed Systems, Machine Learning, Edge Computing, and Cloud Networks,
              we would love to hear from you.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div className="p-8 bg-neutral-50 dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800">
                <h3 className="text-xl font-display font-bold text-black dark:text-white mb-3">PhD Positions</h3>
                <p className="text-neutral-600 dark:text-neutral-400 font-satoshi mb-4">
                  Openings available for prospective PhD candidates with a strong background in computer science.
                </p>
                <a href="mailto:mainak@iisertvm.ac.in" className="text-black dark:text-white font-medium hover:underline">Apply Now &rarr;</a>
              </div>
              <div className="p-8 bg-neutral-50 dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800">
                <h3 className="text-xl font-display font-bold text-black dark:text-white mb-3">Internships</h3>
                <p className="text-neutral-600 dark:text-neutral-400 font-satoshi mb-4">
                  Short-term project opportunities and internships for BS-MS students.
                </p>
                <a href="mailto:mainak@iisertvm.ac.in" className="text-black dark:text-white font-medium hover:underline">Inquire &rarr;</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
