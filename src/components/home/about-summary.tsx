import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutSummary() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={aboutImage?.imageUrl || "https://picsum.photos/seed/about-us/1200/800"}
              alt="Our Team"
              width={1200}
              height={800}
              className="object-cover w-full h-full"
              data-ai-hint={aboutImage?.imageHint || "team collaboration"}
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Our Story
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Vasthrahut was born from a passion for fashion and a desire to bring high-quality, stylish clothing to everyone. We believe that what you wear is a form of self-expression, and we're here to provide the canvas.
            </p>
            <Button size="lg" asChild>
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
