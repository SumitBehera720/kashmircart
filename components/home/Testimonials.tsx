"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";

const reviews = [
  {
    name: "Priya S.",
    location: "Mumbai",
    text: "The saffron is incredibly potent! I only need two strands for my entire milk preparation. The color and aroma are just amazing.",
    rating: 5,
    product: "Mongra Saffron",
    verified: true
  },
  {
    name: "Rahul M.",
    location: "Delhi",
    text: "Finally found authentic Kashmiri Kahwa. The spices are perfectly balanced and it feels so soothing after a long day.",
    rating: 5,
    product: "Kahwa Green Tea",
    verified: true
  },
  {
    name: "Anjali K.",
    location: "Bangalore",
    text: "I've tried many honeys, but this one from Kashmir is exceptional. You can literally taste the purity. Highly recommended!",
    rating: 5,
    product: "Himalayan Honey",
    verified: true
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-4xl md:text-5xl text-primary mb-4"
          >
            Customers Speak For Us
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 text-charcoal-light font-bold"
          >
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span>4.9/5 from 5,000+ reviews</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white rounded-3xl p-8 border-2 border-primary/5 shadow-xl hover:-translate-y-2 transition-transform"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex text-accent">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                {review.verified && (
                  <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <CheckCircle className="w-3 h-3" />
                    Verified
                  </div>
                )}
              </div>
              
              <h4 className="font-bold text-lg text-primary mb-2">{review.name}</h4>
              <p className="text-xs text-charcoal-light font-bold uppercase tracking-wider mb-4">{review.product}</p>
              
              <p className="text-charcoal font-medium italic mb-6">
                &quot;{review.text}&quot;
              </p>
              
              <div className="text-xs text-charcoal-light font-bold">
                📍 {review.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
