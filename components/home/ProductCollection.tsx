"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import { useCart, Product } from "@/context/CartContext";
import Link from "next/link";
import { Star } from "lucide-react";

export default function ProductCollection() {
  const { addToCart, setIsCartOpen } = useCart();

  const handleAdd = (product: Product) => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <section id="shop" className="py-24 bg-surface-light relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-4xl md:text-5xl text-primary mb-4"
          >
            Our Best Sellers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-charcoal-light font-medium text-lg max-w-2xl mx-auto"
          >
            Premium wellness products packed with nutrients and pure Himalayan goodness.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-surface rounded-3xl p-6 border-2 border-primary/5 shadow-xl hover:shadow-2xl transition-all relative flex flex-col h-full group"
            >
              {idx === 0 && (
                <div className="absolute -top-4 -right-4 bg-secondary text-white font-bold text-xs uppercase tracking-widest py-2 px-4 rounded-full shadow-md z-10 rotate-12">
                  Top Rated
                </div>
              )}
              
              <Link href={`/products/${product.id}`} className="block relative aspect-[4/5] bg-white rounded-2xl p-8 mb-6 group-hover:scale-105 transition-transform">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-md"
                />
              </Link>
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-accent mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    <span className="text-charcoal-light text-xs font-bold ml-1">(4.9/5)</span>
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-display font-bold text-2xl text-primary mb-2 group-hover:text-secondary transition-colors min-h-[4rem]">{product.name}</h3>
                  </Link>
                  <p className="text-charcoal-light text-sm font-medium mb-4 line-clamp-3 min-h-[4.5rem]">
                    {product.description}
                  </p>
                </div>
                
                <div>
                  <div className="font-display font-black text-3xl text-primary mb-4 flex items-baseline gap-2">
                    ₹{product.price}
                    <span className="text-sm font-medium text-charcoal-light line-through">₹{Math.floor(product.price * 1.4)}</span>
                  </div>
                  <button 
                    onClick={() => handleAdd(product)}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-full shadow-[0_6px_0_rgb(110,43,90)] hover:shadow-[0_2px_0_rgb(110,43,90)] hover:translate-y-1 transition-all text-sm uppercase tracking-wider"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
