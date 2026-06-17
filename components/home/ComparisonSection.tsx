"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

export default function ComparisonSection() {
  return (
    <section className="py-24 bg-primary-light relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-4xl md:text-5xl text-primary mb-4"
          >
            Why We Stand Out
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-primary/10"
        >
          <div className="grid grid-cols-3 bg-surface border-b-2 border-primary/10">
            <div className="p-6 font-bold text-charcoal flex items-center justify-center text-center">Features</div>
            <div className="p-6 font-black text-xl text-primary flex items-center justify-center text-center border-l-2 border-primary/10 bg-primary/5">
              <img src="/logo.png" className="h-8 invert mix-blend-multiply mr-2 hidden sm:block" alt="Logo" />
              KashmirCart
            </div>
            <div className="p-6 font-bold text-charcoal-light flex items-center justify-center text-center border-l-2 border-primary/10">Others</div>
          </div>

          {[
            { feature: "100% Pure & Natural", us: true, them: false },
            { feature: "Lab Tested", us: true, them: false },
            { feature: "Direct from Farms", us: true, them: false },
            { feature: "No Artificial Colors", us: true, them: true },
            { feature: "High Crocin Content", us: true, them: false },
          ].map((row, idx) => (
            <div key={idx} className="grid grid-cols-3 border-b-2 border-primary/5 last:border-0">
              <div className="p-4 md:p-6 text-sm md:text-base font-bold text-primary flex items-center justify-center text-center">{row.feature}</div>
              <div className="p-4 md:p-6 flex items-center justify-center border-l-2 border-primary/10 bg-primary/5">
                {row.us ? (
                  <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center shadow-md">
                    <Check className="w-5 h-5" />
                  </div>
                ) : (
                  <X className="w-6 h-6 text-charcoal-light opacity-50" />
                )}
              </div>
              <div className="p-4 md:p-6 flex items-center justify-center border-l-2 border-primary/10">
                {row.them ? (
                  <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                ) : (
                  <X className="w-6 h-6 text-secondary/50" />
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
