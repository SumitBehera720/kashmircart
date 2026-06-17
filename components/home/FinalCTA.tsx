"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center bg-secondary">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display font-black text-5xl md:text-7xl mb-10 max-w-4xl mx-auto leading-tight">
            Bring the purity of Kashmir into your everyday life
          </h2>
          <Link href="#shop" className="inline-flex items-center gap-3 bg-white hover:bg-surface text-secondary font-bold py-5 px-12 rounded-full shadow-[0_8px_0_rgb(153,30,30)] hover:shadow-[0_4px_0_rgb(153,30,30)] hover:translate-y-1 transition-all uppercase tracking-widest text-lg">
            Explore Collection
            <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
