"use client";

import { CartProvider } from "@/context/CartContext";
import { ReactNode } from "react";
import CartDrawer from "@/components/ui/CartDrawer";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
