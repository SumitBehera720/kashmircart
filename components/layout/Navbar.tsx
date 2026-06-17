"use client";

import { useCart } from "@/context/CartContext";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import AnnouncementBar from "./AnnouncementBar";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`fixed w-full z-40 transition-all duration-300 px-4 md:px-8 top-10 md:top-12 pt-4 ${
          isScrolled ? "-translate-y-4 pt-0" : ""
        }`}
      >
        <div className={`mx-auto w-full transition-all duration-300 ${isScrolled ? "max-w-full rounded-none shadow-sm" : "max-w-7xl rounded-full shadow-lg"} bg-white px-6 py-3 border-2 border-primary/5 flex items-center justify-between`}>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:bg-surface rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6 text-primary" />
          </button>

          {/* Desktop Links Left */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold tracking-wide uppercase text-primary">
            <Link href="#shop" className="hover:text-secondary transition-colors">Shop All</Link>
            <Link href="#kahwa" className="hover:text-secondary transition-colors">Kahwa</Link>
            <Link href="#story" className="hover:text-secondary transition-colors">Our Story</Link>
          </nav>

          {/* Logo Center */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="KashmirCart Logo" 
                className="h-10 md:h-12 object-contain invert mix-blend-multiply"
              />
            </Link>
          </div>

          {/* Desktop Links Right */}
          <div className="flex items-center gap-4 text-primary">
            <button className="hidden md:flex p-2 hover:bg-surface rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:flex p-2 hover:bg-surface rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button 
              className="p-2 hover:bg-surface rounded-full transition-colors relative flex items-center justify-center group"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-white text-xs font-bold flex items-center justify-center rounded-full shadow-md animate-bounce-soft">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-surface-light z-50 p-6 flex flex-col md:hidden border-r-2 border-primary shadow-2xl"
            >
              <div className="flex justify-between items-center mb-12">
                <img src="/logo.png" className="h-10 invert mix-blend-multiply" alt="Logo" />
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-surface rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-primary" />
                </button>
              </div>
              
              <nav className="flex flex-col gap-6 text-xl font-display font-bold text-primary">
                <Link href="#shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-secondary">Shop All</Link>

                <Link href="#kahwa" onClick={() => setMobileMenuOpen(false)} className="hover:text-secondary">Kahwa Green Tea</Link>
                <Link href="#honey" onClick={() => setMobileMenuOpen(false)} className="hover:text-secondary">Himalayan Honey</Link>
                <Link href="#story" onClick={() => setMobileMenuOpen(false)} className="hover:text-secondary mt-8 pt-8 border-t-2 border-primary/10">Our Story</Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
