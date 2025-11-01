
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/products/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-16 md:py-24 bg-muted/40">
      <div className="container">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Trending Outfits
            </h2>
            <Button variant="ghost" asChild>
                <Link href="/shop/featured">
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
        
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2">
            {products.map((product) => (
              <CarouselItem key={product.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 pl-2">
                <div className="p-1">
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden h-8 w-8 sm:flex" />
          <CarouselNext className="hidden h-8 w-8 sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
