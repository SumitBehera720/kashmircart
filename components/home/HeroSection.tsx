"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-surface">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-primary-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 -right-20 w-96 h-96 bg-secondary-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6 border border-primary/10"
            >
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-sm font-bold text-primary">Trusted by 50K+ Customers</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-display font-extrabold text-5xl md:text-7xl leading-tight text-primary mb-6"
            >
              Real Wellness, <br />
              <span className="text-secondary relative">
                Straight from Kashmir.
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-accent opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl md:text-2xl text-charcoal-light font-medium mb-10 max-w-xl"
            >
              Delicious & effective premium wellness essentials. 100% natural, lab-tested, and sourced from the valleys of Kashmir.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link 
                href="#shop" 
                className="bg-secondary hover:bg-secondary/90 text-white font-bold py-4 px-10 rounded-full shadow-[0_8px_0_rgb(153,30,30)] hover:shadow-[0_4px_0_rgb(153,30,30)] hover:translate-y-1 transition-all text-center text-lg uppercase tracking-wide flex items-center justify-center gap-2"
              >
                Shop Now <span className="text-xl leading-none">→</span>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex items-center gap-6"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-charcoal">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                Lab Tested Purity
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-charcoal">
                <span className="text-xl">🌿</span>
                100% Natural
              </div>
            </motion.div>
          </div>

          {/* Right Image/Product Focus */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px] flex justify-center items-center">
            {/* Background Shape */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="absolute inset-4 bg-primary rounded-[3rem] transform rotate-3"
            ></motion.div>
            
            {/* Main Product Image */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 w-4/5 h-4/5"
            >
              <img 
                src="/media__1781612294569.jpg" 
                alt="Black Pahadi Honey" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white"
              />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border-2 border-surface"
              >
                <div className="bg-accent/20 p-2 rounded-full">
                  <span className="text-2xl">🍯</span>
                </div>
                <div>
                  <div className="font-bold text-primary">Best Seller</div>
                  <div className="text-xs text-charcoal-light font-bold">Black Pahadi Honey</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
