"use client";

import { useCart, Product } from "@/context/CartContext";
import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-surface border-2 border-primary/10 rounded-full overflow-hidden">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-4 hover:bg-primary/5 transition-colors text-primary"
          >
            <Minus className="w-5 h-5" />
          </button>
          <span className="w-12 text-center text-lg font-bold text-primary">{quantity}</span>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="p-4 hover:bg-primary/5 transition-colors text-primary"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAdd}
          className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-bold py-4 rounded-full shadow-[0_6px_0_rgb(153,30,30)] hover:shadow-[0_2px_0_rgb(153,30,30)] hover:translate-y-1 transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          Add to Cart
        </motion.button>
      </div>
    </div>
  );
}
