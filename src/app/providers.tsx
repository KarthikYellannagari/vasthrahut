"use client";

import { CartProvider } from "@/context/cart-context";
import { ThemeProvider } from "@/context/theme-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vasthrahut-theme">
      <CartProvider>{children}</CartProvider>
    </ThemeProvider>
  );
}
