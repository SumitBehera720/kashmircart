import Link from "next/link";
import { Globe, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-surface pt-20 pb-10 border-t-[16px] border-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div>
            <Link href="/" className="block mb-6">
              <img 
                src="/logo.png" 
                alt="KashmirCart Logo" 
                className="h-20 object-contain invert mix-blend-screen opacity-100"
              />
            </Link>
            <p className="text-surface-dark/80 text-sm font-medium leading-relaxed mb-8">
              Delicious & effective premium wellness essentials. 100% natural, lab-tested, and sourced directly from the valleys of Kashmir.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-all shadow-md hover:-translate-y-1">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-all shadow-md hover:-translate-y-1">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-all shadow-md hover:-translate-y-1">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-4 text-surface/90 font-medium text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="#shop" className="hover:text-accent transition-colors">Shop All</Link></li>
              <li><Link href="#story" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-accent">Customer Support</h4>
            <ul className="space-y-4 text-surface/90 font-medium text-sm">
              <li><Link href="#" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xl mb-6 text-accent">Join the Club!</h4>
            <p className="text-surface/80 font-medium text-sm mb-4">
              Get exclusive offers, health tips, and priority access to new products.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white text-charcoal border-2 border-transparent rounded-full px-6 py-4 text-sm focus:outline-none focus:border-secondary w-full shadow-inner font-bold placeholder:font-normal"
              />
              <button 
                type="button"
                className="bg-secondary hover:bg-secondary/90 text-white font-bold py-4 rounded-full shadow-[0_4px_0_rgb(153,30,30)] hover:shadow-[0_2px_0_rgb(153,30,30)] hover:translate-y-0.5 transition-all text-sm uppercase tracking-wider w-full"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-surface/70 text-sm font-bold">
          <p>© {new Date().getFullYear()} KashmirCart Wellness. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
