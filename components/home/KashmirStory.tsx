"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function KashmirStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="story" ref={containerRef} className="relative h-[80vh] overflow-hidden flex items-center justify-center bg-surface">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/G.I-TAGGED-KASHMIRI-SAFFRON-1-1-768x1201.webp" 
          alt="Kashmir Valley" 
          className="w-full h-full object-cover scale-125 opacity-30 mix-blend-multiply"
        />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 text-center text-primary">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="bg-white/80 backdrop-blur-xl p-12 md:p-20 rounded-[3rem] border-4 border-white shadow-2xl max-w-4xl mx-auto"
        >
          <span className="text-secondary tracking-[0.2em] font-bold uppercase text-sm mb-6 block">Our Heritage</span>
          <h2 className="font-display font-black text-5xl md:text-7xl mb-8">
            Born in the <br/> valleys of Kashmir
          </h2>
          <p className="text-xl md:text-2xl font-medium text-charcoal-light max-w-3xl mx-auto leading-relaxed">
            Every product carries the purity, culture, and tradition of the Himalayas. We work directly with generational farmers to bring you the finest nature has to offer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
