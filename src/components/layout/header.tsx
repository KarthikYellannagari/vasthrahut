
"use client";

import Link from "next/link";
import {
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "../logo";
import { ThemeToggle } from "../theme-toggle";
import { useCart } from "@/context/cart-context";
import { Badge } from "../ui/badge";
import { SearchDialog } from "../search-dialog";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";


const navLinks = [
  { href: "/shop/men", label: "Men" },
  { href: "/shop/women", label: "Women" },
  { href: "/shop/kids", label: "Kids" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { cartCount } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b transition-colors duration-300",
      isScrolled ? "border-border/40 bg-background/80 backdrop-blur-lg" : "border-transparent"
    )}>
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden mr-2"
              aria-label="Toggle Navigation"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4 mt-8">
              <Logo className="mb-4" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        
        <div className="flex items-center justify-between w-full">
            <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
                <Link
                key={link.href}
                href={link.href}
                className="transition-colors text-foreground/60 hover:text-foreground/80"
                >
                {link.label}
                </Link>
            ))}
            </nav>

            <div className="md:hidden">
              <Logo />
            </div>

            <div className="flex items-center gap-1">
              <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Search">
                      <Search className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <SearchDialog onSelectResult={() => setIsSearchOpen(false)} />
              </Dialog>

              <ThemeToggle />
              <Button variant="ghost" size="icon" asChild aria-label="User Account">
                  <Link href="/login">
                      <User className="h-4 w-4" />
                  </Link>
              </Button>
              <Button variant="ghost" size="icon" className="relative" asChild aria-label="Shopping Cart">
                  <Link href="/cart">
                      <ShoppingCart className="h-4 w-4" />
                      {cartCount > 0 && (
                          <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-[10px]">{cartCount}</Badge>
                      )}
                  </Link>
              </Button>
            </div>
        </div>
      </div>
    </header>
  );
}
