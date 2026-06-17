"use client";

import { motion } from "framer-motion";

export default function IngredientsSection() {
  return (
    <section className="py-24 bg-primary text-white relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-black mb-6"
          >
            Nothing to Hide, <br/>
            <span className="text-accent">Only the Good Stuff</span>
          </motion.h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto font-medium">
            We believe in complete transparency. Our products contain absolutely no hidden ingredients, artificial flavors, or chemical preservatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Mongra Saffron",
              desc: "Deep red stigmas, highest crocin levels for maximum health benefits.",
              emoji: "🌸",
            },
            {
              title: "Himalayan Honey",
              desc: "Raw, unpasteurized, and ethically sourced from high-altitude bees.",
              emoji: "🍯",
            },
            {
              title: "Kahwa Spices",
              desc: "A pure blend of green tea, cardamom, cinnamon, and rose petals.",
              emoji: "☕",
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center hover:bg-white/20 transition-all"
            >
              <div className="text-5xl mb-6">{item.emoji}</div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/80 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
