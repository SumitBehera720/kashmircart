"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is KashmirCart saffron authentic?",
    a: "Yes, our saffron is 100% authentic Kashmiri Mongra saffron, sourced directly from the fields of Pampore, Kashmir. Every batch is lab-tested for purity, crocin (color), safranal (aroma), and picrocrocin (flavor)."
  },
  {
    q: "Where are your products sourced from?",
    a: "All our products are sourced directly from the farmers and artisans of Jammu & Kashmir. We cut out the middlemen to ensure you get the freshest and purest products while supporting the local economy."
  },
  {
    q: "How should the products be stored?",
    a: "Saffron and Kahwa should be stored in an airtight container in a cool, dark, and dry place. Honey should be kept at room temperature and never refrigerated, as cold temperatures cause it to crystallize."
  },
  {
    q: "How long does delivery take?",
    a: "We offer fast and secure shipping across India. Most orders are delivered within 3-5 business days. You will receive a tracking link as soon as your order is dispatched."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-forest-dark mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-24 bg-gold mx-auto"
          />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-ivory-dark rounded-none overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 bg-ivory/30 hover:bg-ivory/80 transition-colors text-left"
              >
                <span className="font-medium text-lg text-forest-dark">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gold transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 bg-ivory/30 text-charcoal/70 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
