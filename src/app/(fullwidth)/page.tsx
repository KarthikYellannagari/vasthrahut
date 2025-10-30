
'use client';

import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { AboutSummary } from '@/components/home/about-summary';
import { CategoryLinks } from '@/components/home/category-links';
import { products } from '@/lib/products';
import { useMemo } from 'react';

export default function HomePage() {
  const featuredProducts = useMemo(() => {
    return products.filter(p => p.category === 'featured');
  }, []);

  return (
    <>
      <HeroSection />
      <FeaturedProducts products={featuredProducts} />
      <CategoryLinks />
      <AboutSummary />
    </>
  );
}
