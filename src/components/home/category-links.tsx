
'use client';

import React from 'react';
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "../ui/card";
import { ArrowRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const categories = [
  {
    name: "Men",
    href: "/shop/men",
    imageId: "men-5",
    imageHint: "man shirt",
  },
  {
    name: "Women",
    href: "/shop/women",
    imageId: "women-5",
    imageHint: "woman coat",
  },
  {
    name: "Kids",
    href: "/shop/kids",
    imageId: "kids-3",
    imageHint: "kid denim",
  },
];

export function CategoryLinks() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Shop by Category</h2>
            <p className="text-muted-foreground mt-2 text-lg">Find what you're looking for, faster.</p>
        </div>
        
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2">
            {categories.map((category, index) => {
                const image = PlaceHolderImages.find(img => img.id === category.imageId);
                return (
                <CarouselItem key={`${category.name}-${index}`} className="basis-full sm:basis-1/2 lg:basis-1/3 pl-2">
                     <div className="p-1">
                        <Link href={category.href} className="group/card block">
                            <Card className="relative overflow-hidden h-96">
                                <Image
                                    src={image?.imageUrl || `https://picsum.photos/seed/${category.imageId}/600/800`}
                                    alt={`Shop ${category.name}`}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover/card:scale-105"
                                    data-ai-hint={category.imageHint}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <h3 className="text-3xl font-bold">{category.name}</h3>
                                    <div className="flex items-center mt-2 text-primary group-hover/card:underline">
                                    Shop Now <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1" />
                                    </div>
                                </div>
                            </Card>
                        </Link>
                     </div>
                </CarouselItem>
                );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
