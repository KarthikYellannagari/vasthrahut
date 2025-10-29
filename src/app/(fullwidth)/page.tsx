'use client';

import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { AboutSummary } from '@/components/home/about-summary';
import { CategoryLinks } from '@/components/home/category-links';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { products } from '@/lib/products';
import { useState, useEffect } from 'react';

function FeaturedProductsSkeleton() {
  return (
    <div className="container py-16 md:py-24">
      <Skeleton className="h-10 w-1/3 mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-5 w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}


export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Simulate fetching data
    const timer = setTimeout(() => {
        const prods = products.filter(p => p.category === 'featured');
        setFeaturedProducts(prods);
        setIsLoading(false);
    }, 500); // Simulate network delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <HeroSection />
      {isLoading ? <FeaturedProductsSkeleton /> : <FeaturedProducts products={featuredProducts || []} />}
      <CategoryLinks />
      <AboutSummary />
    </>
  );
}
