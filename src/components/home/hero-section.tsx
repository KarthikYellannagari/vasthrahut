
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0 bg-background/30" />
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4 text-white drop-shadow-lg">
          Style Redefined, For You
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/90 mb-8 drop-shadow-md">
          Discover the latest trends and timeless classics for men, women, and kids. Quality apparel for every moment of your life.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-200 hover:scale-105" style={{ willChange: "transform" }}>
          <Link href="/shop/featured">Shop Now</Link>
        </Button>
      </div>
    </section>
  );
}
