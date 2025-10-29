'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { AboutSummary } from '@/components/home/about-summary';
import { CategoryLinks } from '@/components/home/category-links';
import { collection, query, where } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function FeaturedProductsSkeleton() {
  return (
    <div className="container py-16 md:py-24">
      <Skeleton className="h-10 w-1/3 mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="aspect-[3/4] w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-5 w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}


export default function HomePage() {
  const firestore = useFirestore();

  const productsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'products');
  }, [firestore]);

  const featuredQuery = useMemoFirebase(() => {
    if (!productsRef) return null;
    return query(productsRef, where('category', '==', 'featured'));
  }, [productsRef]);

  const { data: featuredProducts, isLoading } = useCollection<Product>(featuredQuery);


  return (
    <>
      <HeroSection />
      {isLoading ? <FeaturedProductsSkeleton /> : <FeaturedProducts products={featuredProducts || []} />}
      <CategoryLinks />
      <AboutSummary />
    </>
  );
}
