
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://storage.googleapis.com/studio-hosting-assets/freelancer-images/fabric_texture_1.jpg"
        >
          <source
            src="https://storage.googleapis.com/studio-hosting-assets/freelancer-images/fabric_texture_1.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-tr from-stone-50/20 via-white/10 to-stone-200/20" />
      </div>
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4 text-foreground drop-shadow-lg">
          Style Redefined, For You
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/80 mb-8 drop-shadow-md">
          Discover the latest trends and timeless classics for men, women, and kids. Quality apparel for every moment of your life.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-200 hover:scale-105" style={{ willChange: "transform" }}>
          <Link href="/shop/featured">Shop Now</Link>
        </Button>
      </div>
    </section>
  );
}
