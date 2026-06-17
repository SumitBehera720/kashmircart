"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductGallery({ images, name }: { images: string[], name: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="w-full bg-white p-6 md:p-12 rounded-3xl flex flex-col items-center justify-center shadow-xl border-2 border-primary/5 aspect-square relative">
      <div className="absolute top-6 left-6 bg-secondary text-white font-bold text-xs uppercase tracking-widest py-2 px-4 rounded-full shadow-md z-10 rotate-12">
        Best Seller
      </div>
      
      <div className="relative w-full h-full flex-1 flex items-center justify-center mb-4">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${name} - Image ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full max-w-md object-contain mix-blend-multiply drop-shadow-xl"
          />
        </AnimatePresence>
      </div>

      <div className="flex gap-2 overflow-x-auto py-2 px-1 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`relative flex-shrink-0 w-16 h-16 rounded-xl border-2 overflow-hidden transition-all ${
              currentIndex === idx ? "border-primary shadow-md scale-105" : "border-transparent hover:border-primary/30"
            }`}
          >
            <img src={img} alt={`${name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
