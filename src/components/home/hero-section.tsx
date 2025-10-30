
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
          poster="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx3b21hbiUyMGZhc2hpb258ZW58MHx8fHwxNzYxNjU3ODQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
        >
          <source
            src="https://firebasestorage.googleapis.com/v0/b/studio-9513076650-63e37.appspot.com/o/defaults%2Ffashion-video.mp4?alt=media&token=8c626e3c-8735-4340-a1c1-424a66a1d473"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-4 drop-shadow-lg">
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
