"use client";

const messages = [
  "⚡ FAST SHIPPING ON KASHMIR PRODUCTS",
  "⭐ 50,000+ HAPPY CUSTOMERS",
  "✅ 100% PURE & AUTHENTIC",
  "🌿 NO ARTIFICIAL COLORS OR FLAVORS",
  "⚡ FAST SHIPPING ON KASHMIR PRODUCTS",
  "⭐ 50,000+ HAPPY CUSTOMERS",
  "✅ 100% PURE & AUTHENTIC",
  "🌿 NO ARTIFICIAL COLORS OR FLAVORS"
];

export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-surface-light text-xs md:text-sm font-bold tracking-widest uppercase py-3 overflow-hidden relative z-50 flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {messages.map((message, i) => (
          <span key={i} className="mx-8 flex items-center gap-2">
            {message}
            <span className="mx-8 opacity-50">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
