"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Heart, Medal, MapPin } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, title: "Natural Ingredients", desc: "100% pure and unprocessed." },
  { icon: MapPin, title: "Himalayan Origin", desc: "Sourced directly from Kashmir valleys." },
  { icon: Medal, title: "Premium Quality", desc: "Lab-tested for highest purity grades." },
  { icon: Heart, title: "Traditional Wellness", desc: "Ayurvedic benefits for daily health." },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-primary text-white border-y-8 border-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl border-4 border-secondary/20">
                  <Icon className="w-8 h-8 text-secondary" strokeWidth={2.5} />
                </div>
                <h4 className="font-display font-bold text-xl mb-3 tracking-wide">{benefit.title}</h4>
                <p className="text-white/80 font-medium max-w-xs">{benefit.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
