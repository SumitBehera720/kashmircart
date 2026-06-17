"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ProductFeature() {
  return (
    <section className="py-24 bg-secondary overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative z-10"
            >
              <div className="absolute inset-0 bg-primary rounded-3xl translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="/media__1781612335503.jpg" 
                alt="White Forest Honey" 
                className="rounded-3xl shadow-2xl border-4 border-white object-cover aspect-square"
              />
            </motion.div>
          </div>
          
          <div className="w-full md:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 bg-white/20 rounded-full text-white font-bold tracking-widest uppercase mb-6 backdrop-blur-sm"
            >
              Why Choose Us
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl text-white font-black mb-6 leading-tight"
            >
              The Purest White <br/>Forest Honey
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white/90 text-lg md:text-xl font-medium mb-10 leading-relaxed"
            >
              Our White Honey is carefully harvested from the deep forests of Kashmir. It is celebrated for its creamy texture, mild sweetness, and powerful health benefits.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Raw & Unprocessed", text: "Directly from the Hive" },
                { title: "Wild Harvested", text: "From Deep Forests" },
                { title: "100% Pure", text: "No Added Sugar" },
                { title: "Nutrient Rich", text: "Packed with Antioxidants" }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-sm"
                >
                  <div className="bg-primary/10 p-2 rounded-full mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">{feature.title}</h4>
                    <p className="text-sm font-medium text-charcoal-light">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
